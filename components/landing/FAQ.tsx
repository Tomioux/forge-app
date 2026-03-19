"use client";

import { useState } from "react";

const QUESTIONS = [
  {
    q: "Comment FORGE génère mon programme ?",
    a: "Notre IA analyse ton profil complet (objectif, niveau, fréquence, équipement, blessures) et génère un programme de musculation 100% personnalisé en quelques secondes. Chaque programme est unique et basé sur les principes de programmation validés par 12 ans de coaching terrain.",
  },
  {
    q: "Est-ce adapté aux débutants ?",
    a: "Absolument. FORGE adapte la complexité des exercices, le volume et l'intensité à ton niveau. Les débutants reçoivent des exercices guidés avec focus sur la technique, tandis que les avancés obtiennent des techniques d'intensification et une périodisation plus poussée.",
  },
  {
    q: "Comment fonctionne l'adaptation en temps réel ?",
    a: "Avant chaque séance, tu fais un check-in rapide (sommeil, énergie, douleurs). L'IA adapte ta séance en conséquence : réduction du volume si tu es fatigué, substitution d'exercices si tu as une douleur, augmentation de l'intensité si tu es en forme.",
  },
  {
    q: "Puis-je changer de formule ?",
    a: "Oui, tu peux upgrader ou downgrader ta formule à tout moment. Le changement prend effet au prochain cycle de facturation. Pas de frais de changement.",
  },
  {
    q: "Comment se passe le suivi WhatsApp ?",
    a: "Tu reçois ton programme de la semaine chaque dimanche soir, un rappel avant chaque séance, et un bilan hebdomadaire avec tes progressions. Tout ça directement sur WhatsApp, sans ouvrir d'app supplémentaire.",
  },
  {
    q: "Y a-t-il un engagement ?",
    a: "Aucun engagement minimum. Tu peux annuler à tout moment. On propose -40% sur l'engagement annuel pour ceux qui veulent s'engager sur la durée, mais c'est totalement optionnel.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-28 bg-[var(--bg-card)]">
      <div className="max-w-[720px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            Questions fréquentes
          </h2>
        </div>

        <div className="space-y-3">
          {QUESTIONS.map((item, i) => (
            <div
              key={i}
              className="border border-[var(--border)] rounded-xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-sm hover:bg-[var(--border-light)] transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                {item.q}
                <svg
                  className={`w-5 h-5 shrink-0 text-[var(--fg-subtle)] transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 text-sm text-[var(--fg-muted)] leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
