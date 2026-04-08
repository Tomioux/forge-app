import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.json({ error: "Non autorise" }, { status: 401 });
    }

    const supabaseAuth = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const {
      data: { user },
      error: authError,
    } = await supabaseAuth.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json({ error: "Non autorise" }, { status: 401 });
    }

    // Create Stripe Connect Express account
    // On stocke user_id dans les métadonnées Stripe pour pouvoir retrouver
    // l'utilisateur dans le callback SANS session (GET request).
    const account = await stripe.accounts.create({
      type: "express",
      country: "FR",
      email: user.email,
      metadata: { user_id: user.id },
      capabilities: {
        transfers: { requested: true },
      },
    });

    // Ne pas sauvegarder stripe_connect_id maintenant — on attend que l'onboarding
    // Stripe soit complété (charges_enabled=true) dans le callback.

    // Create account onboarding link
    const accountLink = await stripe.accountLinks.create({
      account: account.id,
      refresh_url:
        process.env.NEXT_PUBLIC_APP_URL +
        "/dashboard/parametres?tab=parrainage",
      return_url:
        process.env.NEXT_PUBLIC_APP_URL +
        "/api/referral/connect-callback?account_id=" +
        account.id,
      type: "account_onboarding",
    });

    return NextResponse.json({ url: accountLink.url });
  } catch (error) {
    console.error("Connect account creation error:", error);
    return NextResponse.json(
      { error: "Erreur lors de la creation du compte Connect" },
      { status: 500 }
    );
  }
}
