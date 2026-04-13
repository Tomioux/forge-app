"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Tab = "guide" | "recettes" | "complements";

interface Profile {
  prenom: string;
  poids: number;
  objectif: string;
  experience: string;
}

const RECETTES = [
  { nom: "Bowl protéiné poulet riz", proteines: 45, glucides: 60, lipides: 8, calories: 492, temps: "20 min", tags: ["Masse", "Équilibré"] },
  { nom: "Omelette blanche 4 œufs", proteines: 28, glucides: 2, lipides: 10, calories: 210, temps: "10 min", tags: ["Sèche", "Rapide"] },
  { nom: "Overnight oats protéiné", proteines: 30, glucides: 55, lipides: 7, calories: 403, temps: "5 min", tags: ["Masse", "Petit-déj"] },
  { nom: "Salade thon avocat", proteines: 35, glucides: 8, lipides: 18, calories: 330, temps: "10 min", tags: ["Sèche", "Midi"] },
  { nom: "Wok bœuf légumes", proteines: 38, glucides: 40, lipides: 12, calories: 420, temps: "25 min", tags: ["Masse", "Soir"] },
  { nom: "Smoothie whey banane", proteines: 32, glucides: 35, lipides: 4, calories: 300, temps: "3 min", tags: ["Masse", "Post-séance"] },
];

const COMPLEMENTS = [
  { nom: "Créatine monohydrate", dose: "5g/jour", timing: "Après séance ou matin", pour: ["Masse", "Force"], description: "Améliore la force, la récupération et la composition corporelle. Recommandé pour tous les niveaux.", essentiel: true },
  { nom: "Whey Protéine", dose: "1 scoop (25-30g)", timing: "Post-séance ou entre repas", pour: ["Masse", "Sèche", "Recomposition"], description: "Complète les apports en protéines si difficile d'atteindre les objectifs via l'alimentation.", essentiel: true },
  { nom: "Oméga-3", dose: "2-3g EPA+DHA/jour", timing: "Avec les repas", pour: ["Tous"], description: "Réduit l'inflammation, améliore la récupération et la santé cardiovasculaire.", essentiel: true },
  { nom: "Vitamine D3", dose: "2000-4000 UI/jour", timing: "Matin avec repas gras", pour: ["Tous"], description: "Déficit très courant. Impact direct sur la testostérone, l'immunité et la récupération.", essentiel: false },
  { nom: "Caféine", dose: "3-6mg/kg", timing: "30-60 min avant séance", pour: ["Performance", "Sèche"], description: "Améliore la performance, la concentration et la mobilisation des graisses.", essentiel: false },
  { nom: "Magnésium bisglycinate", dose: "300-400mg", timing: "Soir avant coucher", pour: ["Récupération", "Sommeil"], description: "Améliore la qualité du sommeil et réduit les crampes musculaires.", essentiel: false },
];

function MacroBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-zinc-400 font-medium">{label}</span>
        <span className="text-[var(--fg)] font-bold">{value}g</span>
      </div>
      <div className="h-2.5 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export default function NutritionPage() {
  const [tab, setTab] = useState<Tab>("guide");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { setLoading(false); return; }
      const { data: profiles } = await supabase
        .from("profiles")
        .select("prenom, poids, objectif, experience")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false })
        .limit(1);
      if (profiles?.length) setProfile(profiles[0] as Profile);
      setLoading(false);
    }
    load();
  }, []);

  const poids = profile?.poids ?? 75;
  const objectif = profile?.objectif ?? "remise_forme";
  const calories = objectif === "prise_masse" ? Math.round(poids * 35) : objectif === "seche" ? Math.round(poids * 27) : Math.round(poids * 30);
  const proteines = Math.round(poids * 2);
  const glucides = Math.round((calories * 0.45) / 4);
  const lipides = Math.round((calories * 0.25) / 9);

  const TABS: { id: Tab; label: string }[] = [
    { id: "guide", label: "Guide perso" },
    { id: "recettes", label: "Recettes" },
    { id: "complements", label: "Compléments" },
  ];

  if (loading) return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="w-8 h-8 border-2 border-zinc-700 border-t-[#22C55E] rounded-full animate-spin" />
    </div>
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-[var(--fg)]">Nutrition</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Adapté à ton objectif{" "}
          {objectif === "prise_masse" ? "prise de masse" : objectif === "seche" ? "sèche" : "remise en forme"}
        </p>
      </div>

      {/* Onglets */}
      <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl p-1 mb-6">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
              tab === t.id
                ? "bg-[var(--fg)] text-[var(--bg)]"
                : "text-zinc-400 hover:text-[var(--fg)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Onglet Guide */}
      {tab === "guide" && (
        <div className="space-y-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Calories cibles / jour</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-[var(--fg)]">{calories}</span>
              <span className="text-zinc-400">kcal</span>
            </div>
            <p className="text-xs text-zinc-500 mt-2">
              {objectif === "prise_masse"
                ? "Surplus calorique modéré pour maximiser la prise de muscle"
                : objectif === "seche"
                ? "Déficit modéré pour perdre du gras en préservant le muscle"
                : "Apport d'entretien pour améliorer ta composition corporelle"}
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-4">Répartition des macros</p>
            <div className="space-y-4">
              <MacroBar label="Protéines" value={proteines} max={proteines * 1.2} color="#22C55E" />
              <MacroBar label="Glucides" value={glucides} max={glucides * 1.2} color="#3B82F6" />
              <MacroBar label="Lipides" value={lipides} max={lipides * 1.2} color="#F59E0B" />
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-zinc-800">
              {[
                { label: "Protéines", value: `${proteines}g`, sub: `${Math.round(proteines * 4)} kcal`, color: "text-[#22C55E]" },
                { label: "Glucides", value: `${glucides}g`, sub: `${Math.round(glucides * 4)} kcal`, color: "text-blue-400" },
                { label: "Lipides", value: `${lipides}g`, sub: `${Math.round(lipides * 9)} kcal`, color: "text-yellow-400" },
              ].map((m) => (
                <div key={m.label} className="text-center">
                  <p className={`text-lg font-black ${m.color}`}>{m.value}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{m.label}</p>
                  <p className="text-xs text-zinc-600">{m.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Règles essentielles</p>
            <ul className="space-y-2.5">
              {[
                "Atteins tes apports en protéines en priorité — c'est le levier n°1",
                "Bois 2-3L d'eau par jour, plus les jours d'entraînement",
                "Mange dans les 90 minutes après ta séance",
                objectif === "prise_masse"
                  ? "Vise 3-5 repas par jour avec au moins 30g de protéines chacun"
                  : "Privilégie les aliments rassasiants : œufs, légumineuses, légumes",
              ].map((conseil, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <div className="w-5 h-5 rounded-full bg-[#22C55E]/20 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                  </div>
                  {conseil}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Onglet Recettes */}
      {tab === "recettes" && (
        <div className="space-y-3">
          {RECETTES.map((recette) => (
            <div key={recette.nom} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-[var(--fg)] text-sm">{recette.nom}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-zinc-500">{recette.temps}</span>
                    <span className="text-xs text-zinc-600">·</span>
                    <span className="text-xs font-semibold text-[#22C55E]">{recette.calories} kcal</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  {recette.tags.map((tag) => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 bg-zinc-800 text-zinc-400 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "P", value: `${recette.proteines}g`, color: "text-[#22C55E]" },
                  { label: "G", value: `${recette.glucides}g`, color: "text-blue-400" },
                  { label: "L", value: `${recette.lipides}g`, color: "text-yellow-400" },
                ].map((m) => (
                  <div key={m.label} className="bg-zinc-800 rounded-xl py-2 text-center">
                    <p className={`text-sm font-bold ${m.color}`}>{m.value}</p>
                    <p className="text-[10px] text-zinc-500">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Onglet Compléments */}
      {tab === "complements" && (
        <div className="space-y-3">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 mb-2">
            <p className="text-xs text-zinc-400 leading-relaxed">
              Ces recommandations sont basées sur ton profil. Les compléments essentiels ont un impact prouvé — les autres sont optionnels selon tes besoins.
            </p>
          </div>
          {COMPLEMENTS.map((c) => (
            <div key={c.nom} className={`bg-zinc-900 rounded-2xl p-5 border ${c.essentiel ? "border-[#22C55E]/30" : "border-zinc-800"}`}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-[var(--fg)] text-sm">{c.nom}</h3>
                    {c.essentiel && (
                      <span className="text-[10px] px-2 py-0.5 bg-[#22C55E]/20 text-[#22C55E] rounded-full font-semibold">Essentiel</span>
                    )}
                  </div>
                  <p className="text-xs text-[#22C55E] mt-0.5">{c.dose} · {c.timing}</p>
                </div>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">{c.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
