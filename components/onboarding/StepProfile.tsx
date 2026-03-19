import { Button } from "@/components/ui/Button";
import type { StepProps } from "@/types/user";

export function StepProfile({ data, onUpdate, onNext, onBack }: StepProps) {
  const canContinue =
    data.prenom.trim() !== "" &&
    data.sexe !== "" &&
    data.age !== null &&
    data.taille !== null &&
    data.poids !== null;

  return (
    <div>
      <h2 className="text-2xl font-black tracking-tight mb-1">Ton profil</h2>
      <p className="text-[var(--fg-muted)] text-sm mb-8">
        Ces infos nous permettent de personnaliser ton programme.
      </p>

      <div className="space-y-5">
        {/* Prénom */}
        <div>
          <label className="block text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wide mb-2">
            Prénom
          </label>
          <input
            type="text"
            value={data.prenom}
            onChange={(e) => onUpdate({ prenom: e.target.value })}
            placeholder="Ton prénom"
            className="w-full h-12 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl px-4 text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--fg)] focus:outline-none transition-colors"
          />
        </div>

        {/* Sexe */}
        <div>
          <label className="block text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wide mb-2">
            Sexe
          </label>
          <div className="grid grid-cols-2 gap-3">
            {(["homme", "femme"] as const).map((s) => (
              <button
                key={s}
                onClick={() => onUpdate({ sexe: s })}
                className={`h-12 rounded-xl font-semibold text-sm transition-all ${
                  data.sexe === s
                    ? "bg-[var(--fg)] text-[var(--bg)] border-2 border-[var(--fg)]"
                    : "bg-[var(--bg-card)] border border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--fg-subtle)]"
                }`}
              >
                {s === "homme" ? "Homme" : "Femme"}
              </button>
            ))}
          </div>
        </div>

        {/* Âge, Taille, Poids */}
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wide mb-2">
              Âge
            </label>
            <input
              type="number"
              value={data.age ?? ""}
              onChange={(e) =>
                onUpdate({ age: e.target.value ? Number(e.target.value) : null })
              }
              placeholder="25"
              min={14}
              max={80}
              className="w-full h-12 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl px-4 text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--fg)] focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wide mb-2">
              Taille (cm)
            </label>
            <input
              type="number"
              value={data.taille ?? ""}
              onChange={(e) =>
                onUpdate({
                  taille: e.target.value ? Number(e.target.value) : null,
                })
              }
              placeholder="178"
              min={100}
              max={250}
              className="w-full h-12 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl px-4 text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--fg)] focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-wide mb-2">
              Poids (kg)
            </label>
            <input
              type="number"
              value={data.poids ?? ""}
              onChange={(e) =>
                onUpdate({
                  poids: e.target.value ? Number(e.target.value) : null,
                })
              }
              placeholder="75"
              min={30}
              max={250}
              className="w-full h-12 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl px-4 text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--fg)] focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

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
