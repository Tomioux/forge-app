import { Button } from "@/components/ui/Button";
import type { StepProps } from "@/types/user";

export function StepWelcome({ onNext }: Pick<StepProps, "onNext">) {
  return (
    <div className="flex flex-col items-center justify-center text-center min-h-[60vh]">
      <div className="w-20 h-20 bg-[var(--fg)] rounded-2xl flex items-center justify-center mb-8">
        <span className="text-[var(--bg)] font-black text-3xl">F</span>
      </div>

      <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
        Bienvenue sur{" "}
        <span className="text-[#22C55E]">FORGE</span>
      </h1>

      <p className="mt-4 text-[var(--fg-muted)] text-lg max-w-sm">
        On va créer ton programme de musculation personnalisé en moins de 2
        minutes.
      </p>

      <p className="mt-2 text-[var(--fg-subtle)] text-sm">
        9 questions rapides, et ton programme est prêt.
      </p>

      <div className="mt-10 w-full max-w-xs">
        <Button size="lg" onClick={onNext} className="w-full">
          C&apos;est parti
        </Button>
      </div>
    </div>
  );
}
