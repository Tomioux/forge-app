"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

const PLANS = [
  {
    name: "Starter",
    monthlyPrice: 9.99,
    description: "L'essentiel pour bien s'entraîner.",
    features: [
      { label: "Programme IA personnalisé", included: true },
      { label: "Adaptation par séance", included: true },
      { label: "50 messages chat nutrition/mois", included: true },
      { label: "Nutrition IA complète", included: false },
      { label: "Bilans hebdomadaires", included: false },
      { label: "Analyse photo", included: false },
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    monthlyPrice: 19.99,
    description: "Le coaching complet, sans compromis.",
    features: [
      { label: "Programme IA personnalisé", included: true },
      { label: "Adaptation par séance", included: true },
      { label: "100 messages chat nutrition/mois", included: true },
      { label: "Nutrition IA complète", included: true },
      { label: "Bilans hebdomadaires", included: true },
      { label: "Analyse photo", included: false },
    ],
    highlighted: true,
  },
  {
    name: "Elite",
    monthlyPrice: 39.99,
    description: "Pour ceux qui veulent tout, sans limites.",
    features: [
      { label: "Programme IA personnalisé", included: true },
      { label: "Adaptation par séance", included: true },
      { label: "Chat nutrition illimité", included: true },
      { label: "Nutrition IA complète", included: true },
      { label: "Bilans hebdomadaires", included: true },
      { label: "Analyse photo progression", included: true },
    ],
    highlighted: false,
  },
];

function formatPrice(price: number): string {
  return price.toFixed(2).replace(".", ",");
}

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            Des tarifs simples
          </h2>
          <p className="mt-4 text-lg text-[var(--fg-muted)]">
            Pas de frais cachés. Économise 40% avec l&apos;abonnement annuel.
          </p>

          {/* Toggle mensuel / annuel */}
          <div className="mt-8 inline-flex items-center gap-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-full p-1">
            <button
              onClick={() => setIsAnnual(false)}
              className={`py-2 px-5 rounded-full text-sm font-semibold transition-all ${
                !isAnnual
                  ? "bg-[var(--fg)] text-[var(--bg)]"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              Mensuel
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`py-2 px-5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
                isAnnual
                  ? "bg-[var(--fg)] text-[var(--bg)]"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              Annuel
              <span
                className={`text-xs font-bold py-0.5 px-2 rounded-full ${
                  isAnnual
                    ? "bg-[#22C55E] text-white"
                    : "bg-[#22C55E]/10 text-[#22C55E]"
                }`}
              >
                -40%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PLANS.map((plan) => {
            const displayPrice = isAnnual
              ? plan.monthlyPrice * 0.6
              : plan.monthlyPrice;

            return (
              <div
                key={plan.name}
                className={`rounded-2xl p-6 md:p-8 ${
                  plan.highlighted
                    ? "bg-[#0A0A0A] text-white border-2 border-[#0A0A0A] relative"
                    : "bg-[var(--bg-card)] border border-[var(--border)]"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#22C55E] text-white text-xs font-bold py-1 px-3 rounded-full">
                    Populaire
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p
                    className={`text-sm mt-1 ${
                      plan.highlighted ? "text-gray-300" : "text-[var(--fg-muted)]"
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black">
                      {formatPrice(displayPrice)}€
                    </span>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-gray-300" : "text-[var(--fg-muted)]"
                      }`}
                    >
                      /mois
                    </span>
                  </div>
                  {isAnnual && (
                    <div className="mt-1 flex items-center gap-2">
                      <span
                        className={`text-sm line-through ${
                          plan.highlighted ? "text-gray-500" : "text-[var(--fg-subtle)]"
                        }`}
                      >
                        {formatPrice(plan.monthlyPrice)}€
                      </span>
                      <span className="text-xs font-bold text-[#22C55E]">
                        -{formatPrice(plan.monthlyPrice * 0.4 * 12)}€/an
                      </span>
                    </div>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li
                      key={f.label}
                      className="flex items-center gap-2 text-sm"
                    >
                      {f.included ? (
                        <svg
                          className="w-4 h-4 shrink-0 text-[#22C55E]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      ) : (
                        <svg
                          className={`w-4 h-4 shrink-0 ${
                            plan.highlighted ? "text-gray-500" : "text-[var(--border)]"
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      )}
                      <span
                        className={
                          f.included
                            ? ""
                            : plan.highlighted
                            ? "text-gray-500"
                            : "text-gray-400"
                        }
                      >
                        {f.label}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  href="/onboarding"
                  variant={plan.highlighted ? "secondary" : "primary"}
                  className={`w-full ${
                    plan.highlighted
                      ? "!bg-white !text-[#0A0A0A] !border-white hover:!bg-gray-100"
                      : ""
                  }`}
                >
                  Commencer
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
