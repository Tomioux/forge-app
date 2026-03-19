import { Button } from "@/components/ui/Button";
import type { StepProps } from "@/types/user";

export function StepInjuries({ data, onUpdate, onNext, onBack }: StepProps) {
  return (
    <div>
      <h2 className="text-2xl font-black tracking-tight mb-1">Blessures</h2>
      <p className="text-[var(--fg-muted)] text-sm mb-8">
        As-tu des blessures ou des douleurs à prendre en compte ?
      </p>

      <div className="space-y-3">
        <button
          onClick={() =>
            onUpdate({ blessures: false, blessure_detail: "" })
          }
          className={`w-full text-left p-5 rounded-2xl transition-all ${
            data.blessures === false
              ? "bg-[var(--fg)] text-[var(--bg)] border-2 border-[var(--fg)]"
              : "bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--fg-subtle)]"
          }`}
        >
          <div className="flex items-center gap-4">
            <span className="text-2xl">✅</span>
            <div>
              <div className="font-bold text-sm">Non, aucune blessure</div>
              <div
                className={`text-xs mt-0.5 ${
                  data.blessures === false
                    ? "opacity-70"
                    : "text-[var(--fg-muted)]"
                }`}
              >
                Je suis en pleine forme
              </div>
            </div>
          </div>
        </button>

        <button
          onClick={() => onUpdate({ blessures: true })}
          className={`w-full text-left p-5 rounded-2xl transition-all ${
            data.blessures === true
              ? "bg-[var(--fg)] text-[var(--bg)] border-2 border-[var(--fg)]"
              : "bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--fg-subtle)]"
          }`}
        >
          <div className="flex items-center gap-4">
            <span className="text-2xl">⚠️</span>
            <div>
              <div className="font-bold text-sm">Oui, j&apos;ai des limitations</div>
              <div
                className={`text-xs mt-0.5 ${
                  data.blessures === true
                    ? "opacity-70"
                    : "text-[var(--fg-muted)]"
                }`}
              >
                Blessure, douleur ou zone à éviter
              </div>
            </div>
          </div>
        </button>
      </div>

      {data.blessures === true && (
        <div className="mt-4">
          <label className="block text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wide mb-2">
            Précise tes blessures / limitations
          </label>
          <textarea
            value={data.blessure_detail}
            onChange={(e) => onUpdate({ blessure_detail: e.target.value })}
            placeholder="Ex: douleur épaule gauche, hernie discale L5-S1..."
            rows={3}
            className="w-full bg-[var(--bg-card)] border border-[var(--border)] rounded-xl px-4 py-3 text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--fg)] focus:outline-none transition-colors text-sm resize-none"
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
        <Button
          onClick={onNext}
          disabled={
            data.blessures === null ||
            (data.blessures === true && data.blessure_detail.trim() === "")
          }
          className="flex-1"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
