const CHECK = (
  <svg className="w-5 h-5 text-[#22C55E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const CROSS = (
  <svg className="w-5 h-5 text-[#EF4444]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const PARTIAL = (
  <svg className="w-5 h-5 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
  </svg>
);

const ROWS = [
  { label: "Personnalisation", apps: CROSS, coach: CHECK, forge: CHECK },
  { label: "Adaptation continue", apps: CROSS, coach: PARTIAL, forge: CHECK },
  { label: "Prix accessible", apps: CHECK, coach: CROSS, forge: CHECK },
  { label: "Disponible 24h/24", apps: CHECK, coach: CROSS, forge: CHECK },
  { label: "Nutrition incluse", apps: PARTIAL, coach: CHECK, forge: CHECK },
  { label: "Suivi WhatsApp", apps: CROSS, coach: PARTIAL, forge: CHECK },
];

export function Comparison() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            Pourquoi FORGE ?
          </h2>
          <p className="mt-4 text-lg text-[var(--fg-muted)]">
            Le meilleur des deux mondes : la personnalisation d&apos;un coach, le prix d&apos;une app.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px]">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left py-4 px-4 font-semibold text-[var(--fg-muted)] text-sm"></th>
                <th className="py-4 px-4 font-semibold text-[var(--fg-muted)] text-sm">
                  Apps classiques
                </th>
                <th className="py-4 px-4 font-semibold text-[var(--fg-muted)] text-sm">
                  Coach perso
                </th>
                <th className="py-4 px-4 font-bold text-sm bg-[var(--bg-card)] rounded-t-xl">
                  FORGE
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr
                  key={row.label}
                  className={i < ROWS.length - 1 ? "border-b border-[var(--border-light)]" : ""}
                >
                  <td className="py-4 px-4 font-medium text-sm">
                    {row.label}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex justify-center">{row.apps}</div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex justify-center">{row.coach}</div>
                  </td>
                  <td className="py-4 px-4 text-center bg-[var(--bg-card)]">
                    <div className="flex justify-center">{row.forge}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
