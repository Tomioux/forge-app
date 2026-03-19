const TESTIMONIALS = [
  {
    name: "Julien M.",
    situation: "28 ans, intermédiaire",
    quote:
      "En 3 mois avec FORGE, j'ai pris 4kg de muscle sec. Le programme s'adapte vraiment à mes jours off et mes performances. Jamais eu un suivi aussi précis.",
    initials: "JM",
  },
  {
    name: "Thomas R.",
    situation: "35 ans, reprise après blessure",
    quote:
      "Après ma blessure à l'épaule, j'avais peur de reprendre. FORGE a adapté chaque séance à mes limitations. En 2 mois, j'ai retrouvé mon niveau d'avant.",
    initials: "TR",
  },
  {
    name: "Lucas B.",
    situation: "23 ans, débutant",
    quote:
      "Je savais pas par où commencer en salle. FORGE m'a donné un programme clair, des vidéos pour chaque exo, et les résultats sont là. -8kg en 4 mois.",
    initials: "LB",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-[var(--bg-card)]">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            Ils ont testé FORGE
          </h2>
          <p className="mt-4 text-lg text-[var(--fg-muted)]">
            Des résultats concrets, des vrais retours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-[var(--bg)] border border-[var(--border)] rounded-2xl p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[var(--fg)] rounded-full flex items-center justify-center">
                  <span className="text-[var(--bg)] font-bold text-sm">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <div className="font-bold text-sm">{t.name}</div>
                  <div className="text-xs text-[var(--fg-muted)]">{t.situation}</div>
                </div>
              </div>
              <p className="text-[var(--fg-muted)] leading-relaxed text-sm">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
