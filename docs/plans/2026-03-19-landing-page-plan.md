# Landing Page FORGE — Plan d'Implementation

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Initialiser le projet Next.js/Tailwind et construire la landing page complete de FORGE.

**Architecture:** Page statique SSG avec composants React dans `components/landing/`. Contenu en dur, pas de CMS ni d'API. Mobile-first avec Tailwind CSS.

**Tech Stack:** Next.js 14+ (App Router), TypeScript, Tailwind CSS, Inter font (next/font/google)

---

## Task 1: Initialiser le projet Next.js

**Context:** Le dossier contient deja SKILL.md et docs/. On initialise Next.js par-dessus.

**Step 1: Creer le projet Next.js**

Run:
```bash
cd C:/Users/thoma/Desktop/Forge-app
npx create-next-app@latest . --typescript --tailwind --eslint --app --src=no --import-alias="@/*" --use-npm
```

Repondre "Yes" si on demande d'ecraser des fichiers existants.
Expected: Projet cree avec `app/`, `public/`, `package.json`, `tailwind.config.ts`, etc.

**Step 2: Verifier que ca demarre**

Run: `npm run dev`
Expected: Le serveur demarre sur http://localhost:3000

**Step 3: Nettoyer le contenu par defaut**

Remplacer le contenu de `app/page.tsx` par :
```tsx
export default function Home() {
  return <main>FORGE</main>;
}
```

Remplacer `app/globals.css` pour ne garder que les directives Tailwind + les couleurs custom :
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #FAFAFA;
  --black: #0A0A0A;
  --green: #22C55E;
  --red: #EF4444;
  --amber: #F59E0B;
  --blue: #3B82F6;
}

body {
  background-color: var(--bg);
  color: var(--black);
}
```

**Step 4: Configurer le layout avec la font Inter**

Modifier `app/layout.tsx` :
```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FORGE — Coaching Musculation IA Personnalise",
  description:
    "Programme de musculation et nutrition 100% personnalise par intelligence artificielle. Le programme qui s'adapte a toi, pas l'inverse.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
```

**Step 5: Commit**

```bash
git init
git add -A
git commit -m "feat: init projet Next.js + Tailwind + font Inter"
```

---

## Task 2: Composant Button + Header

**Files:**
- Create: `components/ui/Button.tsx`
- Create: `components/landing/Header.tsx`

**Step 1: Creer le bouton reutilisable**

```tsx
// components/ui/Button.tsx
interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
}: ButtonProps) {
  const base = "inline-flex items-center justify-center font-bold rounded-xl transition-colors";
  const variants = {
    primary: "bg-[#0A0A0A] text-white hover:bg-[#1a1a1a]",
    secondary: "bg-transparent border-[1.5px] border-gray-200 text-gray-700 hover:border-gray-400",
  };
  const sizes = {
    sm: "py-2 px-4 text-sm",
    md: "py-3 px-6 text-base",
    lg: "py-4 px-8 text-lg",
  };

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return <a href={href} className={classes}>{children}</a>;
  }
  return <button className={classes}>{children}</button>;
}
```

**Step 2: Creer le Header**

```tsx
// components/landing/Header.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Fonctionnalites", href: "#features" },
  { label: "Tarifs", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAFA]/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="text-xl font-black tracking-tight">
          FORGE
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-[#0A0A0A] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Button size="sm" href="/onboarding">
            Commencer
          </Button>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="md:hidden border-t border-gray-200 bg-white px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button size="sm" href="/onboarding">
            Commencer
          </Button>
        </nav>
      )}
    </header>
  );
}
```

**Step 3: Commit**

```bash
git add components/
git commit -m "feat: ajout composants Button et Header"
```

---

## Task 3: Hero Section

**Files:**
- Create: `components/landing/Hero.tsx`

**Step 1: Creer le Hero**

```tsx
// components/landing/Hero.tsx
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Texte */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.1]">
            Le programme qui{" "}
            <span className="text-[#22C55E]">s&apos;adapte a toi</span>,
            <br />
            pas l&apos;inverse.
          </h1>
          <p className="mt-6 text-lg text-gray-500 max-w-lg mx-auto md:mx-0">
            Coaching musculation propulse par l&apos;IA. Programme, nutrition,
            suivi — tout est personnalise et s&apos;adapte a tes performances en
            temps reel.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button size="lg" href="/onboarding">
              Commencer gratuitement
            </Button>
            <Button size="lg" variant="secondary" href="#pricing">
              Voir les tarifs
            </Button>
          </div>
        </div>

        {/* Mockup placeholder */}
        <div className="flex-1 flex justify-center">
          <div className="w-[280px] h-[560px] bg-white rounded-[40px] border-[3px] border-gray-200 p-3 shadow-lg">
            <div className="w-full h-full bg-gray-100 rounded-[32px] flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 bg-[#0A0A0A] rounded-2xl flex items-center justify-center">
                <span className="text-white font-black text-xl">F</span>
              </div>
              <span className="text-sm font-semibold text-gray-400">
                Apercu de l&apos;app
              </span>
              <div className="w-3/4 space-y-3 mt-4">
                <div className="h-3 bg-gray-200 rounded-full" />
                <div className="h-3 bg-gray-200 rounded-full w-2/3" />
                <div className="h-8 bg-[#0A0A0A] rounded-lg mt-4" />
                <div className="h-3 bg-gray-200 rounded-full w-1/2 mt-4" />
                <div className="h-3 bg-gray-200 rounded-full w-3/4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Commit**

```bash
git add components/landing/Hero.tsx
git commit -m "feat: ajout Hero section avec mockup"
```

---

## Task 4: Features Section

**Files:**
- Create: `components/landing/Features.tsx`

**Step 1: Creer la section Features**

4 cartes avec icones SVG simples : Programme IA, Adaptation temps reel, Nutrition, Suivi WhatsApp.

Chaque carte = icone + titre + description courte. Grille 1 colonne mobile, 2x2 desktop.

**Step 2: Commit**

```bash
git add components/landing/Features.tsx
git commit -m "feat: ajout section Features"
```

---

## Task 5: How It Works Section

**Files:**
- Create: `components/landing/HowItWorks.tsx`

**Step 1: Creer la section 3 etapes**

3 blocs numerotes : 1) Remplis ton profil / 2) L'IA genere ton programme / 3) Entraine-toi et progresse.

Layout horizontal sur desktop, vertical sur mobile.

**Step 2: Commit**

```bash
git add components/landing/HowItWorks.tsx
git commit -m "feat: ajout section How It Works"
```

---

## Task 6: Comparison Section

**Files:**
- Create: `components/landing/Comparison.tsx`

**Step 1: Creer le tableau comparatif**

Tableau 3 colonnes : Apps classiques / Coach perso / FORGE.
Lignes : Personnalisation, Adaptation, Prix, Disponibilite, Nutrition, Suivi.
FORGE a des check verts partout, les autres ont des check/croix selon le critere.

Scroll horizontal sur mobile.

**Step 2: Commit**

```bash
git add components/landing/Comparison.tsx
git commit -m "feat: ajout section Comparison"
```

---

## Task 7: Testimonials Section

**Files:**
- Create: `components/landing/Testimonials.tsx`

**Step 1: Creer les temoignages placeholder**

3 cartes avec : avatar placeholder (initiales), nom, situation, et une citation.
Contenu fictif mais realiste. Grille 1 col mobile, 3 col desktop.

**Step 2: Commit**

```bash
git add components/landing/Testimonials.tsx
git commit -m "feat: ajout section Testimonials (placeholders)"
```

---

## Task 8: Pricing Section

**Files:**
- Create: `components/landing/Pricing.tsx`

**Step 1: Creer la section tarifs**

3 colonnes : Starter (9,99eur/mois), Pro (19,99eur/mois, badge "Populaire"), Elite (39,99eur/mois).
Chaque plan : nom, prix, liste de features avec check/croix, bouton CTA.
Le plan Pro a un style mis en avant (border noire + badge).

**Step 2: Commit**

```bash
git add components/landing/Pricing.tsx
git commit -m "feat: ajout section Pricing"
```

---

## Task 9: FAQ Section

**Files:**
- Create: `components/landing/FAQ.tsx`

**Step 1: Creer l'accordion FAQ**

6 questions/reponses. Chaque item s'ouvre/ferme au clic (state local). Un seul item ouvert a la fois.

Questions :
1. Comment FORGE genere mon programme ?
2. Est-ce adapte aux debutants ?
3. Comment fonctionne l'adaptation en temps reel ?
4. Puis-je changer de formule ?
5. Comment se passe le suivi WhatsApp ?
6. Y a-t-il un engagement ?

**Step 2: Commit**

```bash
git add components/landing/FAQ.tsx
git commit -m "feat: ajout section FAQ"
```

---

## Task 10: Final CTA + Footer

**Files:**
- Create: `components/landing/FinalCTA.tsx`
- Create: `components/landing/Footer.tsx`

**Step 1: Creer le CTA final**

Section plein largeur fond noir (#0A0A0A), titre blanc, sous-titre, bouton blanc.

**Step 2: Creer le Footer**

Logo, copyright 2026, liens : Mentions legales, Politique de confidentialite, Contact.

**Step 3: Commit**

```bash
git add components/landing/FinalCTA.tsx components/landing/Footer.tsx
git commit -m "feat: ajout FinalCTA et Footer"
```

---

## Task 11: Assembler la landing page

**Files:**
- Modify: `app/page.tsx`

**Step 1: Importer et assembler tous les composants**

```tsx
// app/page.tsx
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Comparison } from "@/components/landing/Comparison";
import { Testimonials } from "@/components/landing/Testimonials";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Comparison />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
```

**Step 2: Verifier visuellement**

Run: `npm run dev` et verifier sur http://localhost:3000 que toutes les sections s'affichent correctement sur mobile et desktop.

**Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: assemblage landing page complete"
```

---

## Task 12: Verification finale

**Step 1: Build de production**

Run: `npm run build`
Expected: Build reussi sans erreurs.

**Step 2: Verification responsive**

Verifier la page en mode mobile (375px) et desktop (1280px).

**Step 3: Commit final**

```bash
git add -A
git commit -m "feat: landing page FORGE complete"
```
