import { Button } from "@/components/ui/Button";
import type { StepProps } from "@/types/user";

const OBJECTIF_LABELS: Record<string, string> = {
  prise_masse: "Prise de masse",
  seche: "Sèche",
  recomposition: "Recomposition corporelle",
  remise_forme: "Remise en forme",
};

function getSplitType(frequence: number | null): string {
  if (!frequence) return "—";
  if (frequence <= 3) return "Full Body";
  if (frequence === 4) return "Upper / Lower";
  return "Push / Pull / Legs";
}

function calculateIMC(poids: number, taille: number): number {
  const tailleM = taille / 100;
  return poids / (tailleM * tailleM);
}

function getIMCCategory(imc: number): {
  label: string;
  color: string;
  position: number; // 0-100 pour la barre
} {
  // Position sur la barre : 0 = 15, 100 = 40
  const pos = Math.max(0, Math.min(100, ((imc - 15) / 25) * 100));
  if (imc < 18.5) return { label: "Poids insuffisant", color: "#3B82F6", position: pos };
  if (imc < 25) return { label: "Poids normal", color: "#22C55E", position: pos };
  if (imc < 30) return { label: "Surpoids", color: "#F59E0B", position: pos };
  return { label: "Obésité", color: "#EF4444", position: pos };
}

function getIMCAdvice(imc: number, objectif: string): string {
  if (imc < 18.5) {
    return "Ton poids est en dessous de la moyenne. FORGE va adapter ton programme pour favoriser la prise de masse musculaire en toute sécurité.";
  }
  if (imc < 25) {
    if (objectif === "recomposition") {
      return "Ton poids est dans une zone saine. FORGE va optimiser ta composition corporelle en s'adaptant précisément à ton objectif.";
    }
    return "Ton poids est dans une zone saine. FORGE va construire ton programme sur cette excellente base de départ.";
  }
  if (imc < 30) {
    return "FORGE va adapter l'intensité et le volume de ton programme pour optimiser ta perte de gras tout en préservant ta masse musculaire.";
  }
  return "FORGE va créer un programme progressif et sécurisé, adapté à ton niveau actuel, pour t'accompagner vers tes objectifs.";
}

export function StepSummary({ data, onBack, onShowAuth }: StepProps) {
  const imc =
    data.poids && data.taille ? calculateIMC(data.poids, data.taille) : null;
  const imcInfo = imc ? getIMCCategory(imc) : null;

  const programRows = [
    { label: "Type", value: OBJECTIF_LABELS[data.objectif] || data.objectif },
    { label: "Fréquence", value: `${data.frequence} séances/semaine` },
    { label: "Split", value: getSplitType(data.frequence) },
    { label: "Durée séance", value: `${data.duree_seance} min` },
    {
      label: "Adapté à",
      value: data.blessures ? data.blessure_detail : "Aucune restriction",
    },
  ];

  return (
    <div>
      {/* Checkmark + titre */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto mb-5 rounded-full border-2 border-[#22C55E] flex items-center justify-center">
          <svg
            className="w-8 h-8 text-[#22C55E]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-black tracking-tight">
          {data.prenom}, ton programme est prêt !
        </h2>
        <p className="mt-2 text-[var(--fg-muted)] text-sm">
          L&apos;IA a généré un programme de musculation unique basé sur ton
          profil. Tu vas le recevoir sur WhatsApp dans quelques instants.
        </p>
      </div>

      {/* Résumé du programme */}
      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl overflow-hidden mb-5">
        <div className="px-5 pt-4 pb-2">
          <span className="text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">
            Résumé de ton programme
          </span>
        </div>
        {programRows.map((row, i) => (
          <div
            key={row.label}
            className={`flex items-center justify-between px-5 py-3 ${
              i < programRows.length - 1
                ? "border-b border-[var(--border-light)]"
                : ""
            }`}
          >
            <span className="text-sm text-[var(--fg-muted)]">{row.label}</span>
            <span className="text-sm font-bold text-right">{row.value}</span>
          </div>
        ))}
      </div>

      {/* IMC */}
      {imc && imcInfo && (
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-5 mb-5">
          <div className="mb-4">
            <span className="text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wider">
              Ton indice de masse corporelle
            </span>
          </div>

          {/* Valeur + badge */}
          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-4xl font-black">{imc.toFixed(1)}</span>
            <span
              className="text-sm font-bold"
              style={{ color: imcInfo.color }}
            >
              {imcInfo.label}
            </span>
          </div>

          {/* Barre gradient */}
          <div className="relative mb-2">
            <div className="w-full h-2.5 rounded-full overflow-hidden">
              <div
                className="w-full h-full"
                style={{
                  background:
                    "linear-gradient(to right, #3B82F6 0%, #22C55E 28%, #22C55E 40%, #F59E0B 56%, #F59E0B 68%, #EF4444 100%)",
                }}
              />
            </div>
            {/* Curseur */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 shadow-md"
              style={{
                left: `${imcInfo.position}%`,
                borderColor: imcInfo.color,
                transform: "translate(-50%, -50%)",
              }}
            />
          </div>

          {/* Labels sous la barre */}
          <div className="flex justify-between text-[10px] text-[var(--fg-subtle)] mb-5">
            <span>Maigre</span>
            <span>Normal</span>
            <span>Surpoids</span>
            <span>Obésité</span>
          </div>

          {/* Conseil personnalisé */}
          <div className="bg-[#22C55E]/10 border border-[#22C55E]/20 rounded-xl p-4 mb-4">
            <div className="flex gap-2.5">
              <span className="text-lg shrink-0">💡</span>
              <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                {getIMCAdvice(imc, data.objectif)}
              </p>
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-[var(--fg-subtle)] italic leading-relaxed">
            L&apos;IMC est un indicateur général qui ne tient pas compte de la
            masse musculaire. Un sportif musclé peut avoir un IMC élevé tout en
            étant en excellente santé. FORGE utilise cet indicateur comme point
            de départ, pas comme vérité absolue.
          </p>
        </div>
      )}

      {/* Boutons */}
      <div className="mt-6 flex gap-3">
        {onBack && (
          <Button variant="secondary" onClick={onBack} className="flex-none">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </Button>
        )}
        <Button className="flex-1" onClick={onShowAuth}>
          Voir mon programme complet →
        </Button>
      </div>
    </div>
  );
}
