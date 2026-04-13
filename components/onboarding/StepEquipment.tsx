import { Button } from "@/components/ui/Button";
import type { StepProps } from "@/types/user";

const LIEUX = [
  {
    value: "maison" as const,
    title: "À la maison",
    description: "J'ai un espace pour m'entraîner chez moi",
    icon: "🏠",
  },
  {
    value: "exterieur" as const,
    title: "En extérieur",
    description: "Parc, terrain de sport, plein air",
    icon: "🌳",
  },
  {
    value: "salle" as const,
    title: "En salle de sport",
    description: "Accès à une salle avec équipements",
    icon: "🏋️",
  },
];

const EQUIPEMENT_MAISON = [
  "Haltères",
  "Barre & disques",
  "Kettlebell",
  "Banc de musculation",
  "Élastiques",
  "TRX / sangles",
  "Barre de traction",
  "Poids du corps uniquement",
];

const EQUIPEMENT_EXTERIEUR = [
  "Barres de traction",
  "Barres parallèles / dips",
  "Élastiques",
  "Kettlebell",
  "Poids du corps uniquement",
];

export function StepEquipment({ data, onUpdate, onNext, onBack }: StepProps) {
  const lieu = data.lieu_entrainement;

  const equipementList =
    lieu === "maison"
      ? EQUIPEMENT_MAISON
      : lieu === "exterieur"
      ? EQUIPEMENT_EXTERIEUR
      : [];

  const toggle = (item: string) => {
    const current = data.equipement;
    if (current.includes(item)) {
      onUpdate({ equipement: current.filter((e) => e !== item) });
    } else {
      onUpdate({ equipement: [...current, item] });
    }
  };

  const handleLieuChange = (val: "maison" | "exterieur" | "salle") => {
    if (val === "salle") {
      onUpdate({ lieu_entrainement: val, equipement: ["Salle complète"] });
    } else {
      onUpdate({ lieu_entrainement: val, equipement: [], nom_salle: "" });
    }
  };

  const canContinue =
    lieu !== "" &&
    (lieu === "salle" || data.equipement.length > 0);

  return (
    <div>
      <h2 className="text-2xl font-black tracking-tight mb-1">
        Où veux-tu t&apos;entraîner ?
      </h2>
      <p className="text-[var(--fg-muted)] text-sm mb-8">
        On adaptera ton programme à ton environnement.
      </p>

      {/* Choix du lieu */}
      <div className="space-y-3 mb-6">
        {LIEUX.map((l) => (
          <button
            key={l.value}
            onClick={() => handleLieuChange(l.value)}
            className={`w-full text-left p-5 rounded-2xl transition-all ${
              lieu === l.value
                ? "bg-[var(--fg)] text-[var(--bg)] border-2 border-[var(--fg)]"
                : "bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--fg-subtle)]"
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{l.icon}</span>
              <div>
                <div className="font-bold text-sm">{l.title}</div>
                <div
                  className={`text-xs mt-0.5 ${
                    lieu === l.value ? "opacity-70" : "text-[var(--fg-muted)]"
                  }`}
                >
                  {l.description}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Salle : nom optionnel */}
      {lieu === "salle" && (
        <div className="mb-6">
          <p className="text-sm text-zinc-400 mb-3">
            Si tu précises le nom de ta salle, on pourra adapter le programme aux machines disponibles.
          </p>
          <input
            type="text"
            value={data.nom_salle}
            onChange={(e) => onUpdate({ nom_salle: e.target.value })}
            placeholder="Ex : Basic-Fit, Fitness Park, L'Orange Bleue... (optionnel)"
            className="w-full px-4 py-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none focus:border-[var(--fg-subtle)] transition-colors"
          />
        </div>
      )}

      {/* Maison / Extérieur : checklist matériel */}
      {(lieu === "maison" || lieu === "exterieur") && (
        <div>
          <p className="text-sm font-semibold text-[var(--fg)] mb-3">
            {lieu === "maison"
              ? "Quel matériel as-tu chez toi ?"
              : "Quel matériel apportes-tu ou as-tu accès ?"}
          </p>
          <div className="grid grid-cols-2 gap-3">
            {equipementList.map((item) => {
              const selected = data.equipement.includes(item);
              return (
                <button
                  key={item}
                  onClick={() => toggle(item)}
                  className={`p-4 rounded-2xl text-left text-sm font-semibold transition-all ${
                    selected
                      ? "bg-[var(--fg)] text-[var(--bg)] border-2 border-[var(--fg)]"
                      : "bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--fg-subtle)] text-[var(--fg)]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 ${
                        selected
                          ? "bg-[#22C55E] border-[#22C55E]"
                          : "border-[var(--border)]"
                      }`}
                    >
                      {selected && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    {item}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-8 flex gap-3">
        {onBack && (
          <Button variant="secondary" onClick={onBack} className="flex-none">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </Button>
        )}
        <Button onClick={onNext} disabled={!canContinue} className="flex-1">
          Continuer
        </Button>
      </div>
    </div>
  );
}
