import { Button } from "@/components/ui/Button";
import type { StepProps } from "@/types/user";

const GOALS = [
  {
    value: "prise_masse" as const,
    title: "Prise de masse",
    description: "Gagner du muscle et du poids",
    icon: "💪",
  },
  {
    value: "seche" as const,
    title: "Sèche",
    description: "Perdre du gras en gardant le muscle",
    icon: "🔥",
  },
  {
    value: "recomposition" as const,
    title: "Recomposition",
    description: "Transformer le gras en muscle",
    icon: "⚡",
  },
  {
    value: "remise_forme" as const,
    title: "Remise en forme",
    description: "Reprendre une activité physique",
    icon: "🎯",
  },
  {
    value: "autre" as const,
    title: "Autre objectif",
    description: "Mon objectif ne rentre pas dans ces cases",
    icon: "✏️",
  },
];

export function StepGoal({ data, onUpdate, onNext, onBack }: StepProps) {
  const isAutre = data.objectif === "autre";
  const canContinue =
    data.objectif !== "" &&
    (data.objectif !== "autre" || data.objectif_autre.trim() !== "");

  return (
    <div>
      <h2 className="text-2xl font-black tracking-tight mb-1">Ton objectif</h2>
      <p className="text-[var(--fg-muted)] text-sm mb-8">
        Qu&apos;est-ce qui te motive ?
      </p>

      <div className="space-y-3">
        {GOALS.map((goal) => (
          <button
            key={goal.value}
            onClick={() => onUpdate({ objectif: goal.value })}
            className={`w-full text-left p-5 rounded-2xl transition-all ${
              data.objectif === goal.value
                ? "bg-[var(--fg)] text-[var(--bg)] border-2 border-[var(--fg)]"
                : "bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--fg-subtle)]"
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{goal.icon}</span>
              <div>
                <div className="font-bold text-sm">{goal.title}</div>
                <div
                  className={`text-xs mt-0.5 ${
                    data.objectif === goal.value
                      ? "opacity-70"
                      : "text-[var(--fg-muted)]"
                  }`}
                >
                  {goal.description}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {isAutre && (
        <div className="mt-4">
          <textarea
            autoFocus
            value={data.objectif_autre}
            onChange={(e) => onUpdate({ objectif_autre: e.target.value })}
            placeholder="Décris ton objectif en quelques mots..."
            rows={3}
            className="w-full px-4 py-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl text-[var(--fg)] placeholder:text-[var(--fg-subtle)] text-sm outline-none focus:border-[var(--fg-subtle)] transition-colors resize-none"
          />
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
