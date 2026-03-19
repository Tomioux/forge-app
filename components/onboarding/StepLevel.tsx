import { Button } from "@/components/ui/Button";
import type { StepProps } from "@/types/user";

const LEVELS = [
  {
    value: "debutant" as const,
    title: "Débutant",
    description: "Moins de 6 mois de pratique",
  },
  {
    value: "intermediaire" as const,
    title: "Intermédiaire",
    description: "6 mois à 2 ans de pratique régulière",
  },
  {
    value: "avance" as const,
    title: "Avancé",
    description: "2 à 5 ans de pratique sérieuse",
  },
  {
    value: "expert" as const,
    title: "Expert",
    description: "Plus de 5 ans, maîtrise des techniques avancées",
  },
];

export function StepLevel({ data, onUpdate, onNext, onBack }: StepProps) {
  return (
    <div>
      <h2 className="text-2xl font-black tracking-tight mb-1">Ton niveau</h2>
      <p className="text-[var(--fg-muted)] text-sm mb-8">
        Ça nous permet d&apos;adapter la difficulté.
      </p>

      <div className="space-y-3">
        {LEVELS.map((level) => (
          <button
            key={level.value}
            onClick={() => onUpdate({ experience: level.value })}
            className={`w-full text-left p-5 rounded-2xl transition-all ${
              data.experience === level.value
                ? "bg-[var(--fg)] text-[var(--bg)] border-2 border-[var(--fg)]"
                : "bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--fg-subtle)]"
            }`}
          >
            <div className="font-bold text-sm">{level.title}</div>
            <div
              className={`text-xs mt-0.5 ${
                data.experience === level.value
                  ? "opacity-70"
                  : "text-[var(--fg-muted)]"
              }`}
            >
              {level.description}
            </div>
          </button>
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
        <Button
          onClick={onNext}
          disabled={data.experience === ""}
          className="flex-1"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
