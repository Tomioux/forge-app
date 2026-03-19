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
          <p className="mt-4 text-lg text-gray-500">
            Le meilleur des deux mondes : la personnalisation d&apos;un coach, le prix d&apos;une app.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px]">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-4 px-4 font-semibold text-gray-500 text-sm"></th>
                <th className="py-4 px-4 font-semibold text-gray-500 text-sm">
                  Apps classiques
                </th>
                <th className="py-4 px-4 font-semibold text-gray-500 text-sm">
                  Coach perso
                </th>
                <th className="py-4 px-4 font-bold text-[#0A0A0A] text-sm bg-gray-50 rounded-t-xl">
                  FORGE
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr
                  key={row.label}
                  className={i < ROWS.length - 1 ? "border-b border-gray-100" : ""}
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
                  <td className="py-4 px-4 text-center bg-gray-50">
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
