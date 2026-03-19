---
name: forge
description: "FORGE — Webapp de coaching musculation propulsée par l'IA. Génère des programmes d'entraînement et nutrition 100% personnalisés via Claude API, avec suivi sur WhatsApp. Stack : Next.js, TypeScript, Tailwind, Airtable, Make.com, Wati.io."
---

# FORGE — Coaching Fitness IA Personnalisé

## Vision Produit

FORGE est une webapp de coaching musculation propulsée par l'intelligence artificielle. Elle génère des programmes d'entraînement et de nutrition 100% personnalisés, s'adapte en continu aux performances de l'utilisateur, et communique via WhatsApp.

**Positionnement :** "Le programme qui s'adapte à toi, pas l'inverse." — Un service premium accessible qui combine l'expertise de 12 ans de coaching terrain avec la personnalisation IA. Là où TSE (TrainSweatEat) et les apps classiques donnent le même programme à tout le monde, FORGE génère un programme unique pour chaque utilisateur.

**Cible principale :** Hommes 20-40 ans, musculation/performance, francophones.

**Modèle économique :** SaaS par abonnement, 3 formules :
- Starter : 9,99€/mois — Programme IA + adaptation par séance + 50 messages chat nutrition/mois
- Pro : 19,99€/mois — Tout Starter + nutrition IA complète + bilans hebdo + 100 messages chat/mois
- Elite : 39,99€/mois — Tout Pro + analyse photo + périodisation avancée + chat illimité
- Réduction -40% sur engagement annuel

---

## Stack Technique

### Frontend
- **Framework :** Next.js 14+ (App Router)
- **Langage :** TypeScript
- **Styling :** Tailwind CSS
- **Design :** Clean minimal — fond blanc/gris clair (#FAFAFA), accents noirs (#0A0A0A), vert succès (#22C55E)
- **Mobile-first :** Toute l'app est conçue pour le mobile en priorité (container max 520px pour les flows, 1120px pour la landing)
- **Fonts :** Inter (via Google Fonts ou next/font)

### Backend & Services
- **API IA :** Anthropic Claude API (Sonnet 4.6 pour le lancement, routing vers Haiku 4.5 prévu en phase d'optimisation)
- **Base de données :** Airtable (profils utilisateurs, programmes, logs de séances, historique nutritionnel)
- **Automatisation :** Make.com (workflows entre Claude API, Airtable, WhatsApp)
- **WhatsApp :** Wati.io (WhatsApp Business API — envoi de programmes, bilans, notifications)
- **Hébergement :** Vercel (Next.js)
- **Authentification :** À définir (NextAuth.js recommandé)
- **Paiement :** Stripe (abonnements récurrents)

### Stratégie IA / API
- Utiliser le **prompt caching** sur le system prompt (expertise coaching, règles de programmation muscu) pour réduire les coûts de 90% sur les tokens répétés
- Plafonner les réponses avec **max_tokens** par type d'interaction :
  - Check-in quotidien : max 200 tokens
  - Adaptation séance : max 500 tokens
  - Bilan hebdomadaire : max 1000 tokens
  - Chat nutrition : max 300 tokens
- Pré-générer les programmes en **batch** (dimanche soir pour la semaine)
- Limiter les messages chat nutrition par plan (Starter: 50/mois, Pro: 100/mois, Elite: illimité)
- Coût API estimé : 0,15€ à 1,20€ par utilisateur par mois selon la formule

---

## Architecture du Projet

```
forge-app/
├── app/
│   ├── layout.tsx                 # Layout principal (fonts, metadata)
│   ├── page.tsx                   # Landing page
│   ├── onboarding/
│   │   └── page.tsx               # Flow d'onboarding (formulaire multi-étapes)
│   ├── dashboard/
│   │   ├── page.tsx               # Dashboard principal utilisateur
│   │   ├── programme/
│   │   │   └── page.tsx           # Affichage du programme de la semaine
│   │   ├── seance/
│   │   │   └── [id]/page.tsx      # Séance du jour avec log des performances
│   │   ├── nutrition/
│   │   │   └── page.tsx           # Plan nutrition + chat IA
│   │   ├── bilan/
│   │   │   └── page.tsx           # Bilans hebdomadaires
│   │   └── profil/
│   │       └── page.tsx           # Profil utilisateur + paramètres
│   └── api/
│       ├── generate-program/
│       │   └── route.ts           # Appel Claude API pour génération programme
│       ├── chat-nutrition/
│       │   └── route.ts           # Appel Claude API pour chat nutrition
│       ├── weekly-report/
│       │   └── route.ts           # Génération bilan hebdomadaire
│       ├── adapt-session/
│       │   └── route.ts           # Adaptation séance selon check-in
│       └── webhook/
│           └── whatsapp/
│               └── route.ts       # Webhook Wati.io pour messages entrants
├── components/
│   ├── ui/                        # Composants UI réutilisables (Button, Card, Input, etc.)
│   ├── onboarding/                # Composants spécifiques à l'onboarding
│   ├── dashboard/                 # Composants du dashboard
│   └── landing/                   # Composants de la landing page
├── lib/
│   ├── claude.ts                  # Client Claude API (appels, prompt caching, gestion tokens)
│   ├── airtable.ts                # Client Airtable (CRUD profils, programmes, logs)
│   ├── whatsapp.ts                # Client Wati.io (envoi messages, templates)
│   ├── stripe.ts                  # Client Stripe (abonnements, webhooks)
│   ├── utils.ts                   # Utilitaires (calcul IMC, formatage, etc.)
│   └── prompts/
│       ├── system-coaching.ts     # System prompt principal (expertise muscu, nutrition, règles)
│       ├── generate-program.ts    # Prompt génération de programme
│       ├── adapt-session.ts       # Prompt adaptation de séance
│       ├── nutrition-chat.ts      # Prompt chat nutrition
│       └── weekly-report.ts       # Prompt bilan hebdomadaire
├── types/
│   ├── user.ts                    # Types profil utilisateur
│   ├── program.ts                 # Types programme, séance, exercice
│   ├── nutrition.ts               # Types plan nutrition, repas, macros
│   └── log.ts                     # Types logs séances, check-ins
├── SKILL.md                       # Ce fichier
└── .env.local                     # Variables d'environnement (clés API)
```

---

## Modèle de Données

### Profil Utilisateur
```typescript
interface UserProfile {
  id: string;
  prenom: string;
  sexe: "homme" | "femme";
  age: number;
  taille: number;          // cm
  poids: number;           // kg
  imc: number;             // calculé
  objectif: "prise_masse" | "seche" | "recomposition" | "remise_forme";
  experience: "debutant" | "intermediaire" | "avance" | "expert";
  frequence: number;       // jours/semaine (2-6)
  duree_seance: number;    // minutes (30, 45, 60, 75, 90)
  equipement: string[];    // liste d'équipements disponibles
  blessures: boolean;
  blessure_detail?: string;
  plan: "starter" | "pro" | "elite";
  whatsapp_number?: string;
  created_at: string;
  updated_at: string;
}
```

### Programme
```typescript
interface Program {
  id: string;
  user_id: string;
  semaine: number;
  type: "full_body" | "upper_lower" | "ppl" | "custom";
  seances: Session[];
  nutrition?: NutritionPlan;
  generated_at: string;
  model_used: string;      // "sonnet-4.6" ou "haiku-4.5"
}

interface Session {
  id: string;
  jour: number;            // 1-7
  nom: string;             // "Push A", "Legs", "Full Body 1"
  type: string;            // "push", "pull", "legs", "upper", "lower", "full"
  duree_estimee: number;   // minutes
  exercices: Exercise[];
}

interface Exercise {
  id: string;
  nom: string;
  groupe_musculaire: string;
  series: number;
  repetitions: string;     // "8-12" ou "5x5" ou "AMRAP"
  repos: number;           // secondes
  charge_suggeree?: string;
  notes?: string;          // "Tempo 3-1-2", "Superset avec...", etc.
  alternatives?: string[]; // Exercices de substitution
}
```

### Log de Séance
```typescript
interface SessionLog {
  id: string;
  user_id: string;
  session_id: string;
  date: string;
  check_in: {
    sommeil: number;       // 1-5
    energie: number;       // 1-5
    douleurs: boolean;
    douleur_detail?: string;
  };
  exercices: ExerciseLog[];
  duree_reelle: number;    // minutes
  rpe_global: number;      // 1-10
  notes?: string;
}

interface ExerciseLog {
  exercise_id: string;
  series: SerieLog[];
  skipped: boolean;
  substitue_par?: string;
}

interface SerieLog {
  poids: number;
  repetitions: number;
  rpe?: number;            // 1-10
}
```

---

## Fonctionnalités MVP (Deadline : 31 mars 2026)

### Phase 1 — Semaine 1 (19-25 mars)
1. **Landing page** — Page de présentation FORGE avec pricing et CTA
2. **Onboarding** — Formulaire multi-étapes (9 étapes) :
   - Bienvenue → Profil (prénom, sexe, âge, taille, poids) → Objectif → Niveau → Fréquence → Durée séance → Équipement → Blessures → Récapitulatif + IMC
3. **Génération de programme** — Appel Claude API pour créer le programme personnalisé basé sur le profil complet
4. **Stockage Airtable** — Sauvegarde du profil et du programme généré
5. **Notification WhatsApp** — Envoi du programme via Wati.io après génération

### Phase 2 — Semaine 2 (26-31 mars)
6. **Affichage programme** — Page dashboard avec la semaine d'entraînement
7. **Log de séance** — Interface pour enregistrer poids, reps, RPE par exercice
8. **Check-in pré-séance** — Sommeil, énergie, douleurs → adaptation de la séance
9. **Bilan hebdomadaire** — Génération automatique (batch dimanche soir) + envoi WhatsApp

### Hors MVP (V2+)
- Chat nutrition IA
- Substitution d'exercices en temps réel
- Système de paiement Stripe
- Analyse photo progression
- Intégration wearables
- App native iOS/Android
- Célébration milestones
- Détection de décrochage
- Historique et graphiques de progression

---

## Prompts IA

### System Prompt Principal (lib/prompts/system-coaching.ts)

Le system prompt doit incarner l'expertise de 12 ans de coaching terrain. Il doit :
- Connaître les principes de programmation muscu (surcharge progressive, périodisation, gestion de la fatigue, RPE, volume landmarks)
- Adapter les exercices aux blessures et à l'équipement
- Raisonner en termes de groupes musculaires et d'équilibre (ratio push/pull, chaîne antérieure/postérieure)
- Fournir des réponses concises et actionnables (pas de blabla)
- Utiliser un ton direct et motivant, jamais condescendant
- Toujours prioriser la sécurité (ne jamais pousser au-delà des limites si douleur signalée)

### Règles de Génération de Programme
- **Débutant :** Full Body ou Upper/Lower, exercices guidés, charges modérées, focus technique
- **Intermédiaire :** Upper/Lower ou PPL, introduction des variantes, progression structurée
- **Avancé/Expert :** PPL ou split spécialisé, techniques d'intensification, périodisation ondulante
- **Fréquence 2-3 :** Full Body obligatoire
- **Fréquence 4 :** Upper/Lower recommandé
- **Fréquence 5-6 :** PPL recommandé
- Toujours inclure : échauffement, exercices composés en premier, isolation en fin
- Adapter le volume à la durée de séance choisie
- Si blessure : exclure les exercices qui sollicitent la zone et proposer des alternatives

---

## Design System

### Couleurs
```
--bg: #FAFAFA
--white: #FFFFFF
--black: #0A0A0A (accent principal)
--gray-100: #F0F0F0
--gray-200: #E0E0E0
--gray-400: #999999
--gray-500: #777777
--gray-600: #555555
--gray-700: #404040
--green: #22C55E (succès, positif)
--red: #EF4444 (erreur, alerte)
--amber: #F59E0B (warning)
--blue: #3B82F6 (info)
```

### Typographie
- Font : Inter (via next/font/google)
- Titres : font-weight 800-900, letter-spacing négatif (-0.5 à -2px)
- Corps : font-weight 400-500, taille 14-16px
- Labels : font-weight 600, taille 12-13px, uppercase avec letter-spacing

### Composants
- Border radius : 10-16px (cards), 8-12px (boutons), 100px (pills/badges)
- Borders : 1.5px solid gray-200
- Shadows : minimales, réservées aux éléments flottants (nav sticky, bottom bar)
- Bouton principal : fond noir, texte blanc, font-weight 700
- Bouton secondaire : fond transparent, border gray-200, texte gray-700
- Cards : fond blanc, border gray-200, padding 20-32px

### Mobile-first
- Container principal : max-width 520px pour les flows (onboarding, séance)
- Container large : max-width 1120px pour la landing page et le dashboard
- Bottom navigation : fixed, avec padding safe-area pour iPhone
- Touch targets : minimum 44px de hauteur
- Sticky header avec backdrop-filter blur

---

## Variables d'Environnement (.env.local)

```
# Claude API
ANTHROPIC_API_KEY=sk-ant-...

# Airtable
AIRTABLE_API_KEY=pat...
AIRTABLE_BASE_ID=app...

# Wati.io (WhatsApp)
WATI_API_URL=https://live-server-XXXXX.wati.io
WATI_API_TOKEN=...

# Stripe
STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...

# App
NEXT_PUBLIC_APP_URL=https://forge-app.vercel.app
```

---

## Conventions de Code

- **Langue du code :** Anglais (noms de variables, fonctions, composants)
- **Langue du contenu :** Français (tout le texte visible par l'utilisateur)
- **Composants :** Functional components avec hooks, pas de class components
- **State management :** React state local + context si nécessaire, pas de Redux
- **API calls :** Server Actions ou Route Handlers (App Router)
- **Validation :** Zod pour la validation des données entrantes
- **Error handling :** Try/catch systématique sur les appels API, messages d'erreur user-friendly en français
- **Commentaires :** En français, concis, uniquement quand la logique n'est pas évidente
- **Commits :** Messages en français, format : "feat: ajout onboarding", "fix: correction calcul IMC"

---

## Contexte Business

- Le fondateur est un personal trainer avec 12 ans d'expérience, basé dans la région Lyon/Ain
- Il a actuellement 2 clients en coaching fitness
- Le projet utilise déjà Make.com, Claude API et Airtable pour un prototype de coaching WhatsApp
- L'objectif Phase 1 est d'avoir un MVP testable avec ces 2 clients d'ici le 31 mars 2026
- L'objectif Phase 2 est d'atteindre 20 clients payants via prospection LinkedIn/Instagram
- L'objectif long terme est de scaler à 500-1000 utilisateurs pour atteindre 7 500-15 000€/mois de revenus récurrents
- Les influenceurs fitness dans le réseau du fondateur seront activés une fois la preuve sociale établie (10-20 clients avec résultats)
