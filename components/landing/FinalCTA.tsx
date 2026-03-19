import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="py-20 md:py-28 bg-[#0A0A0A]">
      <div className="max-w-[720px] mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
          Prêt à transformer ton entraînement ?
        </h2>
        <p className="mt-6 text-lg text-gray-400">
          Rejoins FORGE et obtiens ton programme personnalisé en moins de 2
          minutes. Pas de carte bancaire requise.
        </p>
        <div className="mt-8">
          <Button
            size="lg"
            href="/onboarding"
            className="!bg-white !text-[#0A0A0A] hover:!bg-gray-100"
          >
            Commencer gratuitement
          </Button>
        </div>
      </div>
    </section>
  );
}
