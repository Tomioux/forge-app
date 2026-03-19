const STEPS = [
  {
    number: "01",
    title: "Remplis ton profil",
    description:
      "Objectif, niveau, fréquence, équipement, blessures — on a besoin de tout savoir pour créer TON programme.",
  },
  {
    number: "02",
    title: "L'IA génère ton programme",
    description:
      "En quelques secondes, notre IA crée un programme de musculation et nutrition 100% adapté à toi.",
  },
  {
    number: "03",
    title: "Entraîne-toi et progresse",
    description:
      "Log tes séances, reçois tes bilans hebdo, et regarde ton programme évoluer avec toi.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-[var(--bg-card)]">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            Comment ça marche
          </h2>
          <p className="mt-4 text-lg text-[var(--fg-muted)]">
            3 étapes pour un programme sur-mesure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {STEPS.map((step) => (
            <div key={step.number} className="text-center md:text-left">
              <div className="text-5xl font-black text-[var(--border)] mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-[var(--fg-muted)] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
