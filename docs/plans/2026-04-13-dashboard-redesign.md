# Dashboard Redesign + Nutrition + Suivi Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Refondre le dashboard FORGE en 4 pages distinctes (Dashboard home, Programme, Nutrition, Suivi) avec un design premium dark/light cohérent avec la landing page existante.

**Architecture:** Chaque page est un Server/Client Component Next.js App Router sous `app/dashboard/`. Les données viennent de Supabase (profil + programme existants) + 2 nouvelles tables légères (`weight_log`, `workout_log`). Le design utilise les CSS vars existantes (`--bg`, `--fg`, `--bg-card`, `--border`) + accent `#22C55E`.

**Tech Stack:** Next.js 16 App Router, Supabase SSR, Tailwind CSS, TypeScript, CSS custom properties pour le thème.

---

## Conventions de style à respecter PARTOUT

- Fond cartes : `bg-zinc-900 border border-zinc-800` en dark, `bg-[var(--bg-card)] border border-[var(--border)]` pour compatibilité light
- Accent vert : `#22C55E` / `text-green-400` / `bg-green-500/20`
- Typo titres : `font-black tracking-tight`
- Bordures radius : `rounded-2xl` (grandes cartes), `rounded-xl` (petites)
- Texte secondaire : `text-zinc-400` / `text-[var(--fg-muted)]`
- Spinner : `border-2 border-zinc-700 border-t-[#22C55E] rounded-full animate-spin`

---

## Task 1 : Navigation — 4 items sidebar + bottom nav

**Files:**
- Modify: `app/dashboard/layout.tsx`

**Step 1 : Remplacer NAV_ITEMS par 4 entrées**

```typescript
const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Accueil",
    icon: (active: boolean) => (
      <svg className={`w-5 h-5 ${active ? "text-[#22C55E]" : "text-zinc-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    href: "/dashboard/programme",
    label: "Programme",
    icon: (active: boolean) => (
      <svg className={`w-5 h-5 ${active ? "text-[#22C55E]" : "text-zinc-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    href: "/dashboard/nutrition",
    label: "Nutrition",
    icon: (active: boolean) => (
      <svg className={`w-5 h-5 ${active ? "text-[#22C55E]" : "text-zinc-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    href: "/dashboard/suivi",
    label: "Suivi",
    icon: (active: boolean) => (
      <svg className={`w-5 h-5 ${active ? "text-[#22C55E]" : "text-zinc-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];
```

**Step 2 : Vérifier visuellement** — naviguer sur `/dashboard`, la sidebar doit afficher 4 items.

**Step 3 : Commit**
```bash
git add app/dashboard/layout.tsx
git commit -m "feat: nav dashboard 4 items (accueil/programme/nutrition/suivi)"
```

---

## Task 2 : Dashboard home — Hero progression + Prochaine séance + Semaine

**Files:**
- Modify: `app/dashboard/page.tsx`

**Step 1 : Remplacer le contenu de l'état `ready` par le nouveau layout**

Le composant doit afficher 3 zones quand `state.status === "ready"` :

### Zone 1 — Hero progression (anneau SVG)

```tsx
{/* Anneau de progression semaine */}
<div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-4 flex items-center gap-6">
  {/* Anneau SVG */}
  <div className="relative w-24 h-24 shrink-0">
    <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
      {/* Track */}
      <circle cx="48" cy="48" r="38" fill="none" stroke="#27272a" strokeWidth="8" />
      {/* Progress — calculé depuis séances faites / séances prévues */}
      <circle
        cx="48" cy="48" r="38" fill="none"
        stroke="#22C55E" strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${2 * Math.PI * 38}`}
        strokeDashoffset={`${2 * Math.PI * 38 * (1 - weekProgress)}`}
        className="transition-all duration-700"
      />
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <span className="text-2xl font-black text-white">{seancesFaites}</span>
      <span className="text-xs text-zinc-500">/{seancesPrevues}</span>
    </div>
  </div>
  <div>
    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Cette semaine</p>
    <p className="text-xl font-black text-white">
      {seancesFaites === 0
        ? "C'est parti !"
        : seancesFaites >= seancesPrevues
        ? "Semaine complète"
        : `${seancesPrevues - seancesFaites} séance${seancesPrevues - seancesFaites > 1 ? "s" : ""} restante${seancesPrevues - seancesFaites > 1 ? "s" : ""}`}
    </p>
    <p className="text-sm text-zinc-400 mt-1">Bonjour {prenom}</p>
  </div>
</div>
```

**Note :** Pour le MVP, `seancesFaites = 0` (pas encore de log), `seancesPrevues = program.seances.length`. On affiche le ring vide. La fonctionnalité de log sera ajoutée dans Task 5.

### Zone 2 — Prochaine séance

```tsx
{program.seances && program.seances.length > 0 && (
  <div className="bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-2xl p-5 mb-4">
    <p className="text-xs font-semibold text-[#22C55E] uppercase tracking-wider mb-2">Prochaine séance</p>
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-lg font-black text-white">{program.seances[0].nom}</h2>
        <p className="text-sm text-zinc-400 mt-0.5">
          {program.seances[0].exercices.length} exercices · {program.seances[0].duree_estimee} min
        </p>
      </div>
      <button className="bg-[#22C55E] text-black font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-green-400 transition-colors shrink-0">
        Démarrer
      </button>
    </div>
  </div>
)}
```

### Zone 3 — Vue semaine (pastilles jours)

```tsx
{/* Jours de la semaine */}
<div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 mb-4">
  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Programme de la semaine</p>
  <div className="flex gap-2 overflow-x-auto pb-1">
    {["L", "M", "Me", "J", "V", "S", "D"].map((jour, i) => {
      // Trouver si une séance est prévue ce jour (jour 1 = lundi)
      const seance = program.seances.find((s) => s.jour === i + 1);
      const isToday = new Date().getDay() === (i === 6 ? 0 : i + 1);
      return (
        <div key={jour} className="flex flex-col items-center gap-1.5 min-w-[36px]">
          <span className={`text-xs font-medium ${isToday ? "text-white" : "text-zinc-500"}`}>{jour}</span>
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
            seance
              ? isToday
                ? "bg-[#22C55E] text-black"
                : "bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/30"
              : isToday
              ? "bg-zinc-700 text-white"
              : "bg-zinc-800/50 text-zinc-600"
          }`}>
            {seance ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            ) : "·"}
          </div>
          {seance && (
            <span className="text-[9px] text-zinc-500 text-center leading-tight max-w-[36px] truncate">
              {seance.nom.split(" ")[0]}
            </span>
          )}
        </div>
      );
    })}
  </div>
</div>
```

### Zone 4 — Conseil nutrition (si présent)

```tsx
{program.conseil_nutrition && (
  <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Conseil nutrition</p>
    <p className="text-sm text-zinc-300 leading-relaxed">{program.conseil_nutrition}</p>
  </div>
)}
```

**Step 2 : Déclarer les variables calculées** en haut du bloc `ready` :
```typescript
const seancesPrevues = program.seances?.length ?? 0;
const seancesFaites = 0; // sera dynamique en Task 5
const weekProgress = seancesPrevues > 0 ? seancesFaites / seancesPrevues : 0;
```

**Step 3 : Vérifier** — naviguer sur `/dashboard` en étant connecté avec un programme existant. L'anneau, la carte prochaine séance et la vue semaine doivent s'afficher.

**Step 4 : Commit**
```bash
git add app/dashboard/page.tsx
git commit -m "feat: dashboard home redesign - anneau progression, prochaine séance, vue semaine"
```

---

## Task 3 : Page Programme — `/dashboard/programme`

**Files:**
- Create: `app/dashboard/programme/page.tsx`

**Step 1 : Créer la page avec accordéon séances**

```tsx
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Session, Exercise } from "@/types/program";

interface ProgramData {
  id: string;
  type_programme: string;
  resume: string;
  conseil_nutrition: string | null;
  seances: Session[];
}

export default function ProgrammePage() {
  const [program, setProgram] = useState<ProgramData | null>(null);
  const [loading, setLoading] = useState(true);
  const [openSeance, setOpenSeance] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { data: profiles } = await supabase
        .from("profiles")
        .select("id")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false })
        .limit(1);

      if (!profiles?.length) { setLoading(false); return; }

      const { data: programs } = await supabase
        .from("programs")
        .select("*")
        .eq("profile_id", profiles[0].id)
        .order("created_at", { ascending: false })
        .limit(1);

      if (programs?.length) setProgram(programs[0] as ProgramData);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="w-8 h-8 border-2 border-zinc-700 border-t-[#22C55E] rounded-full animate-spin" />
    </div>
  );

  if (!program) return (
    <div className="text-center py-20">
      <p className="text-zinc-400 mb-4">Aucun programme généré.</p>
      <a href="/onboarding" className="text-[#22C55E] text-sm hover:underline">Créer mon programme</a>
    </div>
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-[var(--fg)]">Mon programme</h1>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs px-3 py-1 rounded-full bg-green-500/20 text-green-400 font-medium capitalize">
            {program.type_programme?.replace("_", " ")}
          </span>
        </div>
      </div>

      {/* Résumé IA */}
      {program.resume && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 mb-6">
          <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Pourquoi ce programme ?</p>
          <p className="text-sm text-zinc-300 leading-relaxed italic">{program.resume}</p>
        </div>
      )}

      {/* Séances accordéon */}
      <div className="space-y-3 mb-6">
        {program.seances?.map((seance, idx) => {
          const isOpen = openSeance === seance.id;
          return (
            <div key={seance.id || idx} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenSeance(isOpen ? null : (seance.id || String(idx)))}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-zinc-800/50 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#22C55E]/20 flex items-center justify-center">
                      <span className="text-xs font-black text-[#22C55E]">{idx + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-[var(--fg)] text-sm">{seance.nom}</h3>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {seance.exercices?.length} exercices · {seance.duree_estimee} min
                      </p>
                    </div>
                  </div>
                </div>
                <svg
                  className={`w-5 h-5 text-zinc-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isOpen && (
                <div className="border-t border-zinc-800 px-5 py-4 space-y-3">
                  {seance.exercices?.map((ex: Exercise, i: number) => (
                    <div key={ex.id || i} className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[var(--fg)]">{ex.nom}</p>
                        <p className="text-xs text-zinc-500 mt-0.5">{ex.groupe_musculaire}</p>
                        {ex.charge_suggeree && (
                          <p className="text-xs text-[#22C55E] mt-0.5">{ex.charge_suggeree}</p>
                        )}
                        {ex.notes && (
                          <p className="text-xs text-zinc-400 mt-1 italic">{ex.notes}</p>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-[var(--fg)]">{ex.series}×{ex.repetitions}</p>
                        <p className="text-xs text-zinc-500">{ex.repos}s repos</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Conseil nutrition */}
      {program.conseil_nutrition && (
        <div className="bg-[#22C55E]/10 border border-[#22C55E]/20 rounded-2xl p-5">
          <p className="text-xs font-semibold text-[#22C55E] uppercase tracking-wider mb-2">Conseil nutrition</p>
          <p className="text-sm text-zinc-300 leading-relaxed">{program.conseil_nutrition}</p>
        </div>
      )}

      {/* Bouton régénérer */}
      <div className="mt-6">
        <a
          href="/onboarding"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-zinc-700 text-sm text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Régénérer mon programme
        </a>
      </div>
    </div>
  );
}
```

**Step 2 : Vérifier** — naviguer sur `/dashboard/programme`, les séances s'affichent en accordéon, cliquer ouvre les exercices.

**Step 3 : Commit**
```bash
git add app/dashboard/programme/page.tsx
git commit -m "feat: page programme avec accordéon séances et exercices détaillés"
```

---

## Task 4 : Page Nutrition — `/dashboard/nutrition`

**Files:**
- Modify: `app/dashboard/nutrition/page.tsx` (ou créer si inexistant)

**Step 1 : Créer la page avec 3 onglets**

Les macros sont calculées depuis le profil utilisateur :
- **Protéines** : `poids * 2` g (standard musculation)
- **Calories** : objectif prise_masse → `poids * 35`, sèche → `poids * 27`, autres → `poids * 30`
- **Glucides** : `(calories * 0.45) / 4` g
- **Lipides** : `(calories * 0.25) / 9` g

```tsx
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
      if (!session) return;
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

  // Calcul macros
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

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-[var(--fg)]">Nutrition</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Adapté à ton objectif {objectif === "prise_masse" ? "prise de masse" : objectif === "seche" ? "sèche" : "remise en forme"}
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
          {/* Calories cibles */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Calories cibles / jour</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-[var(--fg)]">{calories}</span>
              <span className="text-zinc-400">kcal</span>
            </div>
            <p className="text-xs text-zinc-500 mt-2">
              {objectif === "prise_masse" ? "Surplus calorique modéré pour maximiser la prise de muscle" :
               objectif === "seche" ? "Déficit modéré pour perdre du gras en préservant le muscle" :
               "Apport d'entretien pour améliorer ta composition corporelle"}
            </p>
          </div>

          {/* Macros */}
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

          {/* Conseils clés */}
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
```

**Step 2 : Vérifier** — les 3 onglets fonctionnent, les macros sont calculées, les recettes et compléments s'affichent.

**Step 3 : Commit**
```bash
git add app/dashboard/nutrition/page.tsx
git commit -m "feat: page nutrition avec guide macros, recettes et compléments"
```

---

## Task 5 : Tables DB pour le suivi

**Step 1 : Exécuter ce SQL dans Supabase Dashboard > SQL Editor**

```sql
-- Table de log des poids
CREATE TABLE IF NOT EXISTS weight_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  weight DECIMAL(5,2) NOT NULL,
  logged_at DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table de log des séances complétées
CREATE TABLE IF NOT EXISTS workout_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  program_id TEXT,
  seance_nom TEXT NOT NULL,
  completed_at DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table photos de progression
CREATE TABLE IF NOT EXISTS progress_photos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  label TEXT, -- "Avant", "Pendant", "Après"
  taken_at DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS
ALTER TABLE weight_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "weight_log_own" ON weight_log FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "workout_log_own" ON workout_log FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "progress_photos_own" ON progress_photos FOR ALL USING (auth.uid() = user_id);
```

**Step 2 : Activer Supabase Storage** — dans Supabase Dashboard > Storage, créer un bucket nommé `progress-photos` en mode **private**.

**Step 3 : Commit** (aucun fichier code, juste noter dans un fichier)
```bash
git commit --allow-empty -m "chore: tables weight_log, workout_log, progress_photos créées en DB"
```

---

## Task 6 : Page Suivi — `/dashboard/suivi`

**Files:**
- Create: `app/dashboard/suivi/page.tsx`
- Create: `app/api/suivi/weight/route.ts`

**Step 1 : Créer l'API route pour le log de poids**

```typescript
// app/api/suivi/weight/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/lib/supabase-server";

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }
  const token = authHeader.split("Bearer ")[1];
  const supabaseAuth = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data: { user }, error } = await supabaseAuth.auth.getUser(token);
  if (error || !user) return NextResponse.json({ error: "Token invalide" }, { status: 401 });

  const { weight } = await request.json();
  if (!weight || weight < 20 || weight > 300) {
    return NextResponse.json({ error: "Poids invalide" }, { status: 400 });
  }

  const { data, error: dbError } = await supabaseAdmin
    .from("weight_log")
    .insert({ user_id: user.id, weight, logged_at: new Date().toISOString().split("T")[0] })
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  return NextResponse.json({ entry: data });
}
```

**Step 2 : Créer la page suivi**

```tsx
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface WeightEntry { id: string; weight: number; logged_at: string; }
interface WorkoutEntry { id: string; seance_nom: string; completed_at: string; }

export default function SuiviPage() {
  const [weightLog, setWeightLog] = useState<WeightEntry[]>([]);
  const [workoutLog, setWorkoutLog] = useState<WorkoutEntry[]>([]);
  const [profilePoids, setProfilePoids] = useState<number | null>(null);
  const [newWeight, setNewWeight] = useState("");
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState<"stats" | "photos">("stats");

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const [{ data: profiles }, { data: weights }, { data: workouts }] = await Promise.all([
        supabase.from("profiles").select("poids").eq("user_id", session.user.id).order("created_at", { ascending: false }).limit(1),
        supabase.from("weight_log").select("*").eq("user_id", session.user.id).order("logged_at", { ascending: false }).limit(30),
        supabase.from("workout_log").select("*").eq("user_id", session.user.id).order("completed_at", { ascending: false }).limit(20),
      ]);

      if (profiles?.length) setProfilePoids(profiles[0].poids);
      if (weights) setWeightLog(weights);
      if (workouts) setWorkoutLog(workouts);
    }
    load();
  }, []);

  async function handleLogWeight() {
    const val = parseFloat(newWeight.replace(",", "."));
    if (!val || val < 20 || val > 300) return;
    setSaving(true);
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { setSaving(false); return; }

    const res = await fetch("/api/suivi/weight", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ weight: val }),
    });

    if (res.ok) {
      const { entry } = await res.json();
      setWeightLog((prev) => [entry, ...prev]);
      setNewWeight("");
    }
    setSaving(false);
  }

  // Calculs
  const lastWeight = weightLog[0]?.weight ?? profilePoids;
  const prevWeight = weightLog[1]?.weight ?? profilePoids;
  const weightDiff = lastWeight && prevWeight ? lastWeight - prevWeight : null;
  const seancesCesMois = workoutLog.filter((w) => {
    const d = new Date(w.completed_at);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  const TABS = [
    { id: "stats" as const, label: "Mes stats" },
    { id: "photos" as const, label: "Photos" },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-[var(--fg)]">Mon suivi</h1>
        <p className="text-sm text-zinc-400 mt-1">Visualise ta progression</p>
      </div>

      {/* Onglets */}
      <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl p-1 mb-6">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
              tab === t.id ? "bg-[var(--fg)] text-[var(--bg)]" : "text-zinc-400 hover:text-[var(--fg)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "stats" && (
        <div className="space-y-4">
          {/* Stats rapides */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
              <p className="text-xs text-zinc-500 mb-1">Poids actuel</p>
              <p className="text-2xl font-black text-[var(--fg)]">
                {lastWeight ? `${lastWeight} kg` : "—"}
              </p>
              {weightDiff !== null && weightDiff !== 0 && (
                <p className={`text-xs mt-1 font-semibold ${weightDiff < 0 ? "text-[#22C55E]" : "text-orange-400"}`}>
                  {weightDiff > 0 ? "+" : ""}{weightDiff.toFixed(1)} kg
                </p>
              )}
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
              <p className="text-xs text-zinc-500 mb-1">Séances ce mois</p>
              <p className="text-2xl font-black text-[var(--fg)]">{seancesCesMois}</p>
              <p className="text-xs text-zinc-500 mt-1">séances complétées</p>
            </div>
          </div>

          {/* Log poids */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Enregistrer mon poids</p>
            <div className="flex gap-2">
              <input
                type="number"
                value={newWeight}
                onChange={(e) => setNewWeight(e.target.value)}
                placeholder="Ex: 78.5"
                className="flex-1 px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-xl text-[var(--fg)] text-sm outline-none focus:border-zinc-500 transition-colors"
              />
              <button
                onClick={handleLogWeight}
                disabled={saving || !newWeight}
                className="px-4 py-2.5 bg-[#22C55E] text-black font-bold text-sm rounded-xl hover:bg-green-400 transition-colors disabled:opacity-50"
              >
                {saving ? "..." : "Ajouter"}
              </button>
            </div>

            {/* Historique poids */}
            {weightLog.length > 0 && (
              <div className="mt-4 space-y-2">
                {weightLog.slice(0, 5).map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between text-sm">
                    <span className="text-zinc-500 text-xs">
                      {new Date(entry.logged_at).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}
                    </span>
                    <span className="font-semibold text-[var(--fg)]">{entry.weight} kg</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Historique séances */}
          {workoutLog.length > 0 && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Dernières séances</p>
              <div className="space-y-2">
                {workoutLog.slice(0, 5).map((w) => (
                  <div key={w.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
                      <span className="text-sm text-[var(--fg)]">{w.seance_nom}</span>
                    </div>
                    <span className="text-xs text-zinc-500">
                      {new Date(w.completed_at).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {workoutLog.length === 0 && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-center">
              <p className="text-zinc-500 text-sm">Aucune séance enregistrée pour l&apos;instant.</p>
              <p className="text-zinc-600 text-xs mt-1">Complète ta première séance depuis la page Programme.</p>
            </div>
          )}
        </div>
      )}

      {tab === "photos" && (
        <div className="space-y-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-zinc-800 flex items-center justify-center mx-auto mb-3">
              <svg className="w-7 h-7 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <p className="text-sm font-semibold text-[var(--fg)] mb-1">Photos de progression</p>
            <p className="text-xs text-zinc-500 leading-relaxed mb-4">
              Documente ta transformation avec des photos avant / pendant / après.
            </p>
            <button className="px-5 py-2.5 bg-zinc-800 border border-zinc-700 text-sm font-semibold text-[var(--fg)] rounded-xl hover:bg-zinc-700 transition-colors">
              Ajouter une photo
            </button>
            <p className="text-xs text-zinc-600 mt-3">Fonctionnalité disponible prochainement</p>
          </div>
        </div>
      )}
    </div>
  );
}
```

**Step 3 : Vérifier** — la page `/dashboard/suivi` s'affiche avec les stats et le formulaire de log de poids.

**Step 4 : Commit**
```bash
git add app/dashboard/suivi/page.tsx app/api/suivi/weight/route.ts
git commit -m "feat: page suivi avec log poids, historique séances, photos placeholder"
```

---

## Task 7 : Mettre à jour le dashboard home avec données réelles de workout_log

**Files:**
- Modify: `app/dashboard/page.tsx`

**Step 1 : Charger les séances complétées cette semaine depuis `workout_log`**

Dans le `useEffect`, après avoir chargé le programme, ajouter :
```typescript
// Séances complétées cette semaine
const startOfWeek = new Date();
startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
const { data: completedWorkouts } = await supabase
  .from("workout_log")
  .select("id")
  .eq("user_id", session.user.id)
  .gte("completed_at", startOfWeek.toISOString().split("T")[0]);

// Ajouter seancesFaites au state
setState({
  status: "ready",
  program: ...,
  prenom: ...,
  seancesFaites: completedWorkouts?.length ?? 0, // ← ajouter ce champ
});
```

**Step 2 : Mettre à jour l'interface `PageState`**

```typescript
| { status: "ready"; program: ProgramData; prenom: string; seancesFaites: number }
```

**Step 3 : Utiliser `state.seancesFaites`** dans le calcul de `weekProgress` au lieu de la constante `0`.

**Step 4 : Commit**
```bash
git add app/dashboard/page.tsx
git commit -m "feat: dashboard - progression hebdo basée sur workout_log réel"
```

---

## Task 8 : Bouton "Séance terminée" sur la page Programme

**Files:**
- Modify: `app/dashboard/programme/page.tsx`
- Create: `app/api/suivi/workout/route.ts`

**Step 1 : Créer l'API route**

```typescript
// app/api/suivi/workout/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/lib/supabase-server";

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  const token = authHeader.split("Bearer ")[1];
  const supabaseAuth = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const { data: { user }, error } = await supabaseAuth.auth.getUser(token);
  if (error || !user) return NextResponse.json({ error: "Token invalide" }, { status: 401 });

  const { seance_nom, program_id } = await request.json();
  if (!seance_nom) return NextResponse.json({ error: "Nom séance requis" }, { status: 400 });

  const { data, error: dbError } = await supabaseAdmin
    .from("workout_log")
    .insert({ user_id: user.id, seance_nom, program_id: program_id || null, completed_at: new Date().toISOString().split("T")[0] })
    .select().single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  return NextResponse.json({ entry: data });
}
```

**Step 2 : Ajouter le bouton "Séance terminée" dans l'accordéon ouvert**

Dans `app/dashboard/programme/page.tsx`, dans la section `{isOpen && ...}`, ajouter en bas de chaque séance :

```tsx
<div className="pt-3 border-t border-zinc-700 mt-3">
  <button
    onClick={() => handleCompleteSeance(seance.nom)}
    className="w-full py-2.5 bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] text-sm font-bold rounded-xl hover:bg-[#22C55E]/20 transition-colors"
  >
    Séance terminée ✓
  </button>
</div>
```

Et ajouter la fonction `handleCompleteSeance` :

```typescript
async function handleCompleteSeance(seanceNom: string) {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return;
  await fetch("/api/suivi/workout", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
    body: JSON.stringify({ seance_nom: seanceNom, program_id: program?.id }),
  });
  // Feedback visuel simple
  alert("Séance enregistrée ! 💪");
}
```

**Step 3 : Commit**
```bash
git add app/dashboard/programme/page.tsx app/api/suivi/workout/route.ts
git commit -m "feat: bouton séance terminée - log dans workout_log"
```

---

## Notes finales

**SQL à exécuter manuellement (Task 5)** — les tables ne peuvent pas être créées par le code Next.js, elles doivent être créées dans Supabase Dashboard > SQL Editor.

**Photos de progression** — la Task 6 affiche un placeholder. L'implémentation complète (upload Supabase Storage) peut être faite dans une prochaine itération.

**Comparaison amis** — fonctionnalité reportée (nécessite système d'amis/invitations). Placeholder dans la page Suivi possible.
