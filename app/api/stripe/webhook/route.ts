import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase-server";
import getAnthropicClient from "@/lib/claude";
import { SYSTEM_PROMPT_COACHING } from "@/lib/prompts/system-coaching";
import { buildGenerateProgramPrompt } from "@/lib/prompts/generate-program";
import { OnboardingData } from "@/types/user";
import {
  sendPaymentConfirmationEmail,
  sendProgramReadyEmail,
  sendPaymentFailedEmail,
} from "@/lib/emails";

export const dynamic = "force-dynamic";

const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const sig = request.headers.get("stripe-signature")!;

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, sig, STRIPE_WEBHOOK_SECRET);
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.user_id;
        const plan = session.metadata?.plan;

        if (!userId || !plan) {
          console.error("Missing metadata in checkout session");
          break;
        }

        // Email confirmation de paiement (envoi immédiat, avant la génération)
        const userEmail = session.customer_details?.email || session.customer_email;
        const period = session.metadata?.period || "monthly";
        if (userEmail) {
          sendPaymentConfirmationEmail(
            userEmail,
            "", // prenom récupéré après le fetch profil
            plan,
            period,
            session.amount_total || 0
          ).catch((e) => console.error("Email confirmation paiement échoué:", e));
        }

        // Update profile with subscription info
        await supabaseAdmin
          .from("profiles")
          .update({
            plan,
            stripe_customer_id: session.customer as string,
            stripe_subscription_id: session.subscription as string,
            subscription_status: session.subscription
              ? "active"
              : "trialing",
            program_status: "generating",
          })
          .eq("user_id", userId);

        // Fetch full profile for program generation
        const { data: profile, error: profileError } = await supabaseAdmin
          .from("profiles")
          .select("*")
          .eq("user_id", userId)
          .single();

        if (profileError || !profile) {
          console.error("Failed to fetch profile:", profileError);
          await supabaseAdmin
            .from("profiles")
            .update({ program_status: "error" })
            .eq("user_id", userId);
          break;
        }

        try {
          const onboardingData: OnboardingData = {
            prenom: profile.prenom,
            sexe: profile.sexe || "homme",
            age: profile.age,
            taille: profile.taille,
            poids: profile.poids,
            objectif: profile.objectif || "remise_forme",
            experience: profile.experience || "debutant",
            frequence: profile.frequence,
            duree_seance: profile.duree_seance,
            equipement: profile.equipement || [],
            equipement_autre: profile.equipement_autre || "",
            blessures: profile.blessures || false,
            blessure_detail: profile.blessure_detail || "",
          };

          const userPrompt = buildGenerateProgramPrompt(onboardingData);

          const response = await getAnthropicClient().messages.create({
            model: "claude-sonnet-4-6",
            max_tokens: 16000,
            system: [
              {
                type: "text",
                text: SYSTEM_PROMPT_COACHING,
                cache_control: { type: "ephemeral" },
              },
            ],
            messages: [{ role: "user", content: userPrompt }],
          });

          const textContent = response.content.find((c) => c.type === "text");
          const rawText = textContent?.type === "text" ? textContent.text : "";

          // Extract JSON between first { and last }
          const firstBrace = rawText.indexOf("{");
          const lastBrace = rawText.lastIndexOf("}");
          const jsonStr = rawText.slice(firstBrace, lastBrace + 1);
          const program = JSON.parse(jsonStr);

          // Save program to Supabase — même structure que /api/generate-program
          await supabaseAdmin.from("programs").insert({
            profile_id: profile.id,
            semaine: 1,
            type_programme: program.type_programme || "custom",
            resume: program.resume || "",
            conseil_nutrition: program.conseil_nutrition || null,
            seances: program.seances || [],
            model_used: "claude-sonnet-4-6",
            generated_at: new Date().toISOString(),
          });

          // Mark program as ready
          await supabaseAdmin
            .from("profiles")
            .update({ program_status: "ready" })
            .eq("user_id", userId);

          // Email programme prêt
          if (userEmail) {
            sendProgramReadyEmail(userEmail, profile.prenom || "", plan)
              .catch((e) => console.error("Email programme prêt échoué:", e));
          }
        } catch (genError) {
          console.error("Program generation error:", genError);
          await supabaseAdmin
            .from("profiles")
            .update({ program_status: "error" })
            .eq("user_id", userId);
        }

        // --- Parrainage ---
        const metadata = session.metadata || {};
        const referralCode = metadata.referral_code;
        if (referralCode && userId) {
          // Trouver le parrain
          const { data: referrer } = await supabaseAdmin
            .from("profiles")
            .select("user_id")
            .eq("referral_code", referralCode)
            .single();

          if (referrer && referrer.user_id !== userId) {
            // Creer le parrainage
            await supabaseAdmin.from("referrals").insert({
              referrer_id: referrer.user_id,
              referred_id: userId,
              referral_code: referralCode,
              status: "active",
              commission_rate: 0.10,
              commission_end_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
            });

            // Stocker referred_by dans le profil du filleul
            await supabaseAdmin
              .from("profiles")
              .update({ referred_by: referralCode })
              .eq("user_id", userId);

            // Ajouter 15 credits au parrain
            const { data: existingCreditsReferrer } = await supabaseAdmin
              .from("credits")
              .select("*")
              .eq("user_id", referrer.user_id)
              .single();

            if (existingCreditsReferrer) {
              await supabaseAdmin.from("credits").update({
                balance: existingCreditsReferrer.balance + 15,
                total_earned: existingCreditsReferrer.total_earned + 15,
                updated_at: new Date().toISOString(),
              }).eq("user_id", referrer.user_id);
            } else {
              await supabaseAdmin.from("credits").insert({
                user_id: referrer.user_id,
                balance: 15,
                total_earned: 15,
              });
            }

            await supabaseAdmin.from("credit_transactions").insert({
              user_id: referrer.user_id,
              amount: 15,
              type: "earned_referral",
              description: "Parrainage: nouveau filleul",
            });

            // Ajouter 5 credits au filleul
            const { data: existingCreditsReferred } = await supabaseAdmin
              .from("credits")
              .select("*")
              .eq("user_id", userId)
              .single();

            if (existingCreditsReferred) {
              await supabaseAdmin.from("credits").update({
                balance: existingCreditsReferred.balance + 5,
                total_earned: existingCreditsReferred.total_earned + 5,
                updated_at: new Date().toISOString(),
              }).eq("user_id", userId);
            } else {
              await supabaseAdmin.from("credits").insert({
                user_id: userId,
                balance: 5,
                total_earned: 5,
              });
            }

            await supabaseAdmin.from("credit_transactions").insert({
              user_id: userId,
              amount: 5,
              type: "bonus",
              description: "Bonus de bienvenue parrainage",
            });
          }
        }

        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        await supabaseAdmin
          .from("profiles")
          .update({ subscription_status: "canceled" })
          .eq("stripe_customer_id", customerId);

        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        const statusMap: Record<string, string> = {
          active: "active",
          trialing: "trialing",
          past_due: "past_due",
          canceled: "canceled",
          unpaid: "unpaid",
        };

        const mappedStatus = statusMap[subscription.status] || subscription.status;

        await supabaseAdmin
          .from("profiles")
          .update({ subscription_status: mappedStatus })
          .eq("stripe_customer_id", customerId);

        break;
      }

      case "invoice.payment_succeeded": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;

        // Renouvellement reussi : s'assurer que le statut est actif
        if (invoice.billing_reason === "subscription_cycle") {
          await supabaseAdmin
            .from("profiles")
            .update({ subscription_status: "active" })
            .eq("stripe_customer_id", customerId);
        }

        // --- Commission parrainage ---
        const { data: payerProfile } = await supabaseAdmin
          .from("profiles")
          .select("user_id, referred_by")
          .eq("stripe_customer_id", customerId)
          .single();

        if (payerProfile?.referred_by) {
          // Verifier si le parrainage est encore actif (< 12 mois)
          const { data: referral } = await supabaseAdmin
            .from("referrals")
            .select("*")
            .eq("referred_id", payerProfile.user_id)
            .eq("status", "active")
            .single();

          if (referral && new Date(referral.commission_end_date) > new Date()) {
            const amountPaid = (invoice.amount_paid || 0) / 100; // cents to euros
            const commission = Math.round(amountPaid * referral.commission_rate * 100) / 100;

            if (commission > 0) {
              // Inserer la commission
              await supabaseAdmin.from("referral_commissions").insert({
                referral_id: referral.id,
                referrer_id: referral.referrer_id,
                amount: commission,
                currency: "eur",
                stripe_invoice_id: invoice.id,
                status: "available",
              });

              // Mettre a jour le solde du parrain
              const { data: referrerProfile } = await supabaseAdmin
                .from("profiles")
                .select("referral_balance")
                .eq("user_id", referral.referrer_id)
                .single();

              await supabaseAdmin
                .from("profiles")
                .update({ referral_balance: (referrerProfile?.referral_balance || 0) + commission })
                .eq("user_id", referral.referrer_id);
            }
          }
        }

        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;

        // Paiement echoue : marquer le profil
        await supabaseAdmin
          .from("profiles")
          .update({ subscription_status: "past_due" })
          .eq("stripe_customer_id", customerId);

        // Email paiement échoué
        const failedEmail = invoice.customer_email;
        if (failedEmail) {
          const { data: failedProfile } = await supabaseAdmin
            .from("profiles")
            .select("prenom")
            .eq("stripe_customer_id", customerId)
            .single();

          sendPaymentFailedEmail(failedEmail, failedProfile?.prenom || "")
            .catch((e) => console.error("Email paiement échoué:", e));
        }

        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
