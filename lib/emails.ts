import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.FROM_EMAIL || "onboarding@resend.dev";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// ─── 1. Programme prêt ───────────────────────────────────────────────────────

export async function sendProgramReadyEmail(to: string, prenom: string, plan: string) {
  const planLabel: Record<string, string> = {
    starter: "Starter",
    pro: "Pro",
    elite: "Elite",
  };

  await resend.emails.send({
    from: FROM,
    to,
    subject: `${prenom}, ton programme est prêt 💪`,
    html: `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#111;border-radius:16px;border:1px solid #222;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="background:#22C55E;padding:32px;text-align:center;">
              <h1 style="margin:0;color:#fff;font-size:28px;font-weight:900;letter-spacing:-1px;">FORGE</h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.8);font-size:14px;">Coaching IA Musculation</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 32px;">
              <h2 style="margin:0 0 16px;color:#fff;font-size:22px;font-weight:800;">Salut ${prenom} 👋</h2>
              <p style="margin:0 0 24px;color:#aaa;font-size:15px;line-height:1.6;">
                Ton programme personnalisé plan <strong style="color:#fff;">${planLabel[plan] || plan}</strong> a été généré par l'IA. Il est calibré précisément pour toi, tes objectifs et ton niveau.
              </p>
              <p style="margin:0 0 32px;color:#aaa;font-size:15px;line-height:1.6;">
                Accède à ton dashboard pour découvrir ton programme complet, tes séances détaillées et tes conseils nutrition.
              </p>

              <!-- CTA -->
              <table cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="${APP_URL}/dashboard/programme/mon-programme"
                       style="display:inline-block;background:#22C55E;color:#fff;font-weight:700;font-size:15px;padding:16px 40px;border-radius:12px;text-decoration:none;letter-spacing:0.3px;">
                      Voir mon programme →
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 32px;border-top:1px solid #222;text-align:center;">
              <p style="margin:0;color:#555;font-size:12px;">
                Tu reçois cet email car tu viens de souscrire à FORGE.<br>
                <a href="${APP_URL}" style="color:#555;">forge-app.fr</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
  });
}

// ─── 2. Confirmation de paiement ─────────────────────────────────────────────

export async function sendPaymentConfirmationEmail(
  to: string,
  prenom: string,
  plan: string,
  period: string,
  amount: number
) {
  const planLabel: Record<string, string> = {
    starter: "Starter",
    pro: "Pro",
    elite: "Elite",
  };
  const periodLabel = period === "yearly" ? "annuel" : "mensuel";
  const amountStr = (amount / 100).toFixed(2).replace(".", ",");

  await resend.emails.send({
    from: FROM,
    to,
    subject: `Confirmation de paiement — FORGE ${planLabel[plan] || plan}`,
    html: `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#111;border-radius:16px;border:1px solid #222;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="background:#22C55E;padding:32px;text-align:center;">
              <h1 style="margin:0;color:#fff;font-size:28px;font-weight:900;letter-spacing:-1px;">FORGE</h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.8);font-size:14px;">Confirmation de paiement</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 32px;">
              <h2 style="margin:0 0 16px;color:#fff;font-size:22px;font-weight:800;">Merci ${prenom} ✅</h2>
              <p style="margin:0 0 32px;color:#aaa;font-size:15px;line-height:1.6;">
                Ton paiement a bien été reçu. Voici le récapitulatif de ton abonnement :
              </p>

              <!-- Recap box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#1a1a1a;border-radius:12px;border:1px solid #222;margin-bottom:32px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="color:#aaa;font-size:14px;padding-bottom:12px;">Plan</td>
                        <td style="color:#fff;font-size:14px;font-weight:700;text-align:right;padding-bottom:12px;">
                          FORGE ${planLabel[plan] || plan}
                        </td>
                      </tr>
                      <tr>
                        <td style="color:#aaa;font-size:14px;padding-bottom:12px;">Période</td>
                        <td style="color:#fff;font-size:14px;font-weight:700;text-align:right;padding-bottom:12px;">
                          ${periodLabel}
                        </td>
                      </tr>
                      <tr>
                        <td style="color:#aaa;font-size:14px;border-top:1px solid #333;padding-top:12px;">Montant débité</td>
                        <td style="color:#22C55E;font-size:16px;font-weight:900;text-align:right;border-top:1px solid #333;padding-top:12px;">
                          ${amountStr} €
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- CTA -->
              <table cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="${APP_URL}/dashboard"
                       style="display:inline-block;background:#22C55E;color:#fff;font-weight:700;font-size:15px;padding:16px 40px;border-radius:12px;text-decoration:none;">
                      Accéder à mon espace →
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 32px;border-top:1px solid #222;text-align:center;">
              <p style="margin:0;color:#555;font-size:12px;">
                Conserve cet email comme preuve de paiement.<br>
                <a href="${APP_URL}" style="color:#555;">forge-app.fr</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
  });
}

// ─── 3. Paiement échoué ───────────────────────────────────────────────────────

export async function sendPaymentFailedEmail(to: string, prenom: string) {
  await resend.emails.send({
    from: FROM,
    to,
    subject: `Action requise — Problème de paiement FORGE`,
    html: `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#111;border-radius:16px;border:1px solid #222;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="background:#EF4444;padding:32px;text-align:center;">
              <h1 style="margin:0;color:#fff;font-size:28px;font-weight:900;letter-spacing:-1px;">FORGE</h1>
              <p style="margin:8px 0 0;color:rgba(255,255,255,0.8);font-size:14px;">Problème de paiement</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px 32px;">
              <h2 style="margin:0 0 16px;color:#fff;font-size:22px;font-weight:800;">Salut ${prenom},</h2>
              <p style="margin:0 0 16px;color:#aaa;font-size:15px;line-height:1.6;">
                Nous n'avons pas pu renouveler ton abonnement FORGE. Ton accès à ton programme et à ton espace pourrait être suspendu prochainement.
              </p>
              <p style="margin:0 0 32px;color:#aaa;font-size:15px;line-height:1.6;">
                Pour éviter l'interruption, mets à jour ta méthode de paiement depuis tes paramètres.
              </p>

              <!-- CTA -->
              <table cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="${APP_URL}/dashboard/parametres"
                       style="display:inline-block;background:#EF4444;color:#fff;font-weight:700;font-size:15px;padding:16px 40px;border-radius:12px;text-decoration:none;">
                      Mettre à jour mon paiement →
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 32px;border-top:1px solid #222;text-align:center;">
              <p style="margin:0;color:#555;font-size:12px;">
                Un problème ? Réponds directement à cet email.<br>
                <a href="${APP_URL}" style="color:#555;">forge-app.fr</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
  });
}
