import { Button } from "@/components/ui/Button";
import type { StepProps } from "@/types/user";

const EQUIPMENT = [
  "Haltères",
  "Barre & disques",
  "Machines guidées",
  "Poulie / câble",
  "Poids du corps",
  "Élastiques",
  "Kettlebell",
  "TRX / sangles",
];

export function StepEquipment({ data, onUpdate, onNext, onBack }: StepProps) {
  const toggle = (item: string) => {
    const current = data.equipement;
    if (current.includes(item)) {
      onUpdate({ equipement: current.filter((e) => e !== item) });
    } else {
      onUpdate({ equipement: [...current, item] });
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-black tracking-tight mb-1">
        Ton équipement
      </h2>
      <p className="text-[var(--fg-muted)] text-sm mb-8">
        Sélectionne tout ce que tu as à disposition. Plusieurs choix possibles.
      </p>

      <div className="grid grid-cols-2 gap-3">
        {EQUIPMENT.map((item) => {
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
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
                {item}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex gap-3">
        {onBack && (
          <Button variant="secondary" onClick={onBack} className="flex-none">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </Button>
        )}
        <Button
          onClick={onNext}
          disabled={data.equipement.length === 0}
          className="flex-1"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
