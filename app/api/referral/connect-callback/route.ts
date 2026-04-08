import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase-server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const accountId = searchParams.get("account_id");

    if (!accountId) {
      return NextResponse.redirect(
        new URL(
          "/dashboard/parametres?tab=parrainage&error=missing_account",
          process.env.NEXT_PUBLIC_APP_URL!
        )
      );
    }

    // Récupérer le compte Stripe pour vérifier l'état et retrouver l'utilisateur
    const account = await stripe.accounts.retrieve(accountId);

    // Retrouver l'utilisateur via les métadonnées Stripe (sauvegardées à la création)
    const userId = account.metadata?.user_id;
    if (!userId) {
      console.error("Connect callback: user_id manquant dans les métadonnées Stripe", accountId);
      return NextResponse.redirect(
        new URL(
          "/dashboard/parametres?tab=parrainage&error=callback_failed",
          process.env.NEXT_PUBLIC_APP_URL!
        )
      );
    }

    if (account.charges_enabled) {
      // Onboarding complété — sauvegarder le stripe_connect_id maintenant
      const { error: updateError } = await supabaseAdmin
        .from("profiles")
        .update({ stripe_connect_id: accountId })
        .eq("user_id", userId);

      if (updateError) {
        console.error("Connect callback: échec mise à jour profil", updateError);
        return NextResponse.redirect(
          new URL(
            "/dashboard/parametres?tab=parrainage&error=callback_failed",
            process.env.NEXT_PUBLIC_APP_URL!
          )
        );
      }
    }
    // Si charges_enabled=false : onboarding non terminé, on redirige sans sauvegarder

    return NextResponse.redirect(
      new URL(
        "/dashboard/parametres?tab=parrainage",
        process.env.NEXT_PUBLIC_APP_URL!
      )
    );
  } catch (error) {
    console.error("Connect callback error:", error);
    return NextResponse.redirect(
      new URL(
        "/dashboard/parametres?tab=parrainage&error=callback_failed",
        process.env.NEXT_PUBLIC_APP_URL!
      )
    );
  }
}
