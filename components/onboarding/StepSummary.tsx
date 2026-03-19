import { Button } from "@/components/ui/Button";
import type { StepProps } from "@/types/user";

const OBJECTIF_LABELS: Record<string, string> = {
  prise_masse: "Prise de masse",
  seche: "Sèche",
  recomposition: "Recomposition",
  remise_forme: "Remise en forme",
};

const LEVEL_LABELS: Record<string, string> = {
  debutant: "Débutant",
  intermediaire: "Intermédiaire",
  avance: "Avancé",
  expert: "Expert",
};

function calculateIMC(poids: number, taille: number): number {
  const tailleM = taille / 100;
  return poids / (tailleM * tailleM);
}

function getIMCCategory(imc: number): { label: string; color: string } {
  if (imc < 18.5) return { label: "Insuffisance pondérale", color: "#3B82F6" };
  if (imc < 25) return { label: "Corpulence normale", color: "#22C55E" };
  if (imc < 30) return { label: "Surpoids", color: "#F59E0B" };
  return { label: "Obésité", color: "#EF4444" };
}

export function StepSummary({ data, onBack }: StepProps) {
  const imc =
    data.poids && data.taille ? calculateIMC(data.poids, data.taille) : null;
  const imcInfo = imc ? getIMCCategory(imc) : null;

  const rows = [
    { label: "Prénom", value: data.prenom },
    { label: "Sexe", value: data.sexe === "homme" ? "Homme" : "Femme" },
    { label: "Âge", value: `${data.age} ans` },
    { label: "Taille", value: `${data.taille} cm` },
    { label: "Poids", value: `${data.poids} kg` },
    { label: "Objectif", value: OBJECTIF_LABELS[data.objectif] || data.objectif },
    { label: "Niveau", value: LEVEL_LABELS[data.experience] || data.experience },
    { label: "Fréquence", value: `${data.frequence}x / semaine` },
    { label: "Durée séance", value: `${data.duree_seance} min` },
    { label: "Équipement", value: data.equipement.join(", ") },
    {
      label: "Blessures",
      value: data.blessures
        ? data.blessure_detail
        : "Aucune",
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-black tracking-tight mb-1">Récapitulatif</h2>
      <p className="text-[var(--fg-muted)] text-sm mb-8">
        Vérifie tes infos avant de générer ton programme.
      </p>

      {/* IMC */}
      {imc && imcInfo && (
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-5 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wide">
              Ton IMC
            </span>
            <span
              className="text-xs font-bold py-0.5 px-2 rounded-full"
              style={{
                backgroundColor: `${imcInfo.color}20`,
                color: imcInfo.color,
              }}
            >
              {imcInfo.label}
            </span>
          </div>
          <div className="text-3xl font-black">{imc.toFixed(1)}</div>
        </div>
      )}

      {/* Infos */}
      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl overflow-hidden">
        {rows.map((row, i) => (
          <div
            key={row.label}
            className={`flex items-center justify-between px-5 py-3.5 ${
              i < rows.length - 1 ? "border-b border-[var(--border-light)]" : ""
            }`}
          >
            <span className="text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wide">
              {row.label}
            </span>
            <span className="text-sm font-semibold text-right max-w-[60%]">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-3">
        {onBack && (
          <Button variant="secondary" onClick={onBack} className="flex-none">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </Button>
        )}
        <Button className="flex-1">
          Générer mon programme
        </Button>
      </div>
    </div>
  );
}
