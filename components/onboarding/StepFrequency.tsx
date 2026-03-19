import { Button } from "@/components/ui/Button";
import type { StepProps } from "@/types/user";

const FREQUENCIES = [2, 3, 4, 5, 6];

function getLabel(freq: number): string {
  if (freq === 2) return "2 jours — Full Body";
  if (freq === 3) return "3 jours — Full Body";
  if (freq === 4) return "4 jours — Upper/Lower";
  if (freq === 5) return "5 jours — PPL";
  return "6 jours — PPL+";
}

export function StepFrequency({ data, onUpdate, onNext, onBack }: StepProps) {
  return (
    <div>
      <h2 className="text-2xl font-black tracking-tight mb-1">
        Fréquence d&apos;entraînement
      </h2>
      <p className="text-[var(--fg-muted)] text-sm mb-8">
        Combien de jours par semaine peux-tu t&apos;entraîner ?
      </p>

      <div className="space-y-3">
        {FREQUENCIES.map((freq) => (
          <button
            key={freq}
            onClick={() => onUpdate({ frequence: freq })}
            className={`w-full text-left p-5 rounded-2xl transition-all ${
              data.frequence === freq
                ? "bg-[var(--fg)] text-[var(--bg)] border-2 border-[var(--fg)]"
                : "bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--fg-subtle)]"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="font-bold text-sm">{getLabel(freq)}</div>
              <div
                className={`text-2xl font-black ${
                  data.frequence === freq ? "opacity-70" : "text-[var(--fg-subtle)]"
                }`}
              >
                {freq}x
              </div>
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
          disabled={data.frequence === null}
          className="flex-1"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
