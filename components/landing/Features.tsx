const FEATURES = [
  {
    title: "Programme IA",
    description:
      "Un programme de musculation unique, généré par l'IA à partir de ton profil, tes objectifs et ton équipement.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: "Adaptation temps réel",
    description:
      "Chaque séance s'adapte à ton sommeil, ton énergie et tes performances. Jamais le même programme deux fois.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10" />
        <path d="M18 20V4" />
        <path d="M6 20v-4" />
      </svg>
    ),
  },
  {
    title: "Nutrition personnalisée",
    description:
      "Plan nutritionnel adapté à tes macros, ton objectif et ton mode de vie. Chat nutrition IA illimité.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 010 8h-1" />
        <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
  },
  {
    title: "Suivi WhatsApp",
    description:
      "Reçois ton programme, tes bilans hebdo et tes rappels directement sur WhatsApp. Zéro friction.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-28">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            Tout ce qu&apos;il te faut pour progresser
          </h2>
          <p className="mt-4 text-lg text-[var(--fg-muted)] max-w-2xl mx-auto">
            Un coaching complet propulsé par l&apos;intelligence artificielle,
            accessible 24h/24.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 md:p-8"
            >
              <div className="w-12 h-12 bg-[var(--fg)] rounded-xl flex items-center justify-center text-[var(--bg)] mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-[var(--fg-muted)] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
