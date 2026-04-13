import { Button } from "@/components/ui/Button";
import type { StepProps } from "@/types/user";

const FREQUENCIES = [2, 3, 4, 5, 6];

export function StepFrequency({ data, onUpdate, onNext, onBack }: StepProps) {
  const isAutre = data.frequence === -1;
  const canContinue =
    data.frequence !== null &&
    (data.frequence !== -1 || data.frequence_autre.trim() !== "");

  return (
    <div>
      <h2 className="text-2xl font-black tracking-tight mb-1">
        Fréquence d&apos;entraînement
      </h2>
      <p className="text-[var(--fg-muted)] text-sm mb-8">
        Combien de jours par semaine peux-tu t&apos;entraîner ?
      </p>

      <div className="grid grid-cols-3 gap-3 mb-3">
        {FREQUENCIES.map((freq) => (
          <button
            key={freq}
            onClick={() => onUpdate({ frequence: freq })}
            className={`p-5 rounded-2xl text-center transition-all ${
              data.frequence === freq
                ? "bg-[var(--fg)] text-[var(--bg)] border-2 border-[var(--fg)]"
                : "bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--fg-subtle)]"
            }`}
          >
            <div className="text-2xl font-black">{freq}</div>
            <div
              className={`text-xs font-semibold mt-1 ${
                data.frequence === freq ? "opacity-70" : "text-[var(--fg-muted)]"
              }`}
            >
              jour{freq > 1 ? "s" : ""}
            </div>
          </button>
        ))}
      </div>

      <button
        onClick={() => onUpdate({ frequence: -1 })}
        className={`w-full text-left p-4 rounded-2xl transition-all ${
          isAutre
            ? "bg-[var(--fg)] text-[var(--bg)] border-2 border-[var(--fg)]"
            : "bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--fg-subtle)]"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">✏️</span>
          <div>
            <div className="font-bold text-sm">Autre</div>
            <div className={`text-xs mt-0.5 ${isAutre ? "opacity-70" : "text-[var(--fg-muted)]"}`}>
              Mon rythme ne rentre pas dans ces cases
            </div>
          </div>
        </div>
      </button>

      {isAutre && (
        <div className="mt-4">
          <textarea
            autoFocus
            value={data.frequence_autre}
            onChange={(e) => onUpdate({ frequence_autre: e.target.value })}
            placeholder="Ex : 3 fois par semaine mais avec une semaine à 2 séances certains mois, je travaille en horaires décalés..."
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
