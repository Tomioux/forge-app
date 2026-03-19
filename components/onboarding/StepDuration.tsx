import { Button } from "@/components/ui/Button";
import type { StepProps } from "@/types/user";

const DURATIONS = [30, 45, 60, 75, 90];

export function StepDuration({ data, onUpdate, onNext, onBack }: StepProps) {
  return (
    <div>
      <h2 className="text-2xl font-black tracking-tight mb-1">
        Durée de séance
      </h2>
      <p className="text-[var(--fg-muted)] text-sm mb-8">
        Combien de temps as-tu par séance ?
      </p>

      <div className="grid grid-cols-2 gap-3">
        {DURATIONS.map((d) => (
          <button
            key={d}
            onClick={() => onUpdate({ duree_seance: d })}
            className={`p-5 rounded-2xl text-center transition-all ${
              data.duree_seance === d
                ? "bg-[var(--fg)] text-[var(--bg)] border-2 border-[var(--fg)]"
                : "bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--fg-subtle)]"
            }`}
          >
            <div className="text-2xl font-black">{d}</div>
            <div
              className={`text-xs font-semibold mt-1 ${
                data.duree_seance === d ? "opacity-70" : "text-[var(--fg-muted)]"
              }`}
            >
              minutes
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
          disabled={data.duree_seance === null}
          className="flex-1"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
