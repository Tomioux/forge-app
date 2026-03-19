# Design — Landing Page FORGE

## Scope

Initialiser le projet Next.js + Tailwind et construire la landing page complete.

## Approche

Page statique (SSG) avec composants extraits dans `components/landing/`. Pas de CMS, pas d'appels API. Contenu en dur dans le code.

## Structure des fichiers

```
app/page.tsx                    # Landing page (assemblage des sections)
app/layout.tsx                  # Layout global (Inter font, metadata)
components/landing/
  Header.tsx                    # Nav sticky avec logo + menu + CTA
  Hero.tsx                      # Hero avec titre + mockup placeholder
  Features.tsx                  # 4 features cards
  HowItWorks.tsx                # 3 etapes
  Comparison.tsx                # Tableau FORGE vs apps vs coach
  Testimonials.tsx              # Temoignages (placeholders)
  Pricing.tsx                   # 3 plans (Starter/Pro/Elite)
  FAQ.tsx                       # Accordion FAQ
  FinalCTA.tsx                  # Section CTA finale
  Footer.tsx                    # Footer liens legaux
components/ui/
  Button.tsx                    # Bouton reutilisable (primary/secondary)
```

## Sections (ordre sur la page)

1. **Header** — Logo "FORGE" + nav sticky (Fonctionnalites, Tarifs, FAQ) + bouton CTA
2. **Hero** — Titre + sous-titre + CTA + mockup mobile placeholder a droite (desktop)
3. **Features** — 4 cards : Programme IA / Adaptation temps reel / Nutrition / Suivi WhatsApp
4. **How It Works** — 3 etapes : Profil > IA genere > Progresse
5. **Comparison** — Tableau 3 colonnes : Apps classiques vs Coach perso vs FORGE
6. **Testimonials** — 2-3 cartes placeholder
7. **Pricing** — 3 plans, Pro mis en avant
8. **FAQ** — 5-6 questions en accordion
9. **Final CTA** — Section noire plein ecran
10. **Footer** — Liens legaux, copyright

## Design tokens

- Container : max-w-[1120px] mx-auto px-6
- Sections : py-20 md:py-28
- Titres : text-3xl md:text-5xl font-black tracking-tight
- Cards : bg-white border border-gray-200 rounded-2xl p-6 md:p-8
- CTA principal : bg-[#0A0A0A] text-white font-bold py-4 px-8 rounded-xl
- Couleurs : bg #FAFAFA, accent #0A0A0A, vert #22C55E
- Font : Inter

## Responsive

- Mobile-first, breakpoints md: et lg:
- Hero : stack vertical sur mobile, split sur desktop
- Pricing : stack vertical sur mobile, 3 colonnes sur desktop
