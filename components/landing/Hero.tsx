import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Texte */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.1]">
            Le programme qui{" "}
            <span className="text-[#22C55E]">s&apos;adapte à toi</span>,
            <br />
            pas l&apos;inverse.
          </h1>
          <p className="mt-6 text-lg text-[var(--fg-muted)] max-w-lg mx-auto md:mx-0">
            Coaching musculation propulsé par l&apos;IA. Programme, nutrition,
            suivi — tout est personnalisé et s&apos;adapte à tes performances en
            temps réel.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button size="lg" href="/onboarding">
              Commencer gratuitement
            </Button>
            <Button size="lg" variant="secondary" href="#pricing">
              Voir les tarifs
            </Button>
          </div>
        </div>

        {/* Mockup placeholder */}
        <div className="flex-1 flex justify-center">
          <div className="w-[280px] h-[560px] bg-[var(--bg-card)] rounded-[40px] border-[3px] border-[var(--border)] p-3 shadow-lg">
            <div className="w-full h-full bg-[var(--border-light)] rounded-[32px] flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 bg-[var(--fg)] rounded-2xl flex items-center justify-center">
                <span className="text-[var(--bg)] font-black text-xl">F</span>
              </div>
              <span className="text-sm font-semibold text-[var(--fg-subtle)]">
                Aperçu de l&apos;app
              </span>
              <div className="w-3/4 space-y-3 mt-4">
                <div className="h-3 bg-[var(--border)] rounded-full" />
                <div className="h-3 bg-[var(--border)] rounded-full w-2/3" />
                <div className="h-8 bg-[var(--fg)] rounded-lg mt-4" />
                <div className="h-3 bg-[var(--border)] rounded-full w-1/2 mt-4" />
                <div className="h-3 bg-[var(--border)] rounded-full w-3/4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
