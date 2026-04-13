export interface UserProfile {
  id: string;
  prenom: string;
  sexe: "homme" | "femme";
  age: number;
  taille: number; // cm
  poids: number; // kg
  imc: number; // calculé
  objectif: "prise_masse" | "seche" | "recomposition" | "remise_forme";
  experience: "debutant" | "intermediaire" | "avance" | "expert";
  frequence: number; // jours/semaine (2-6)
  duree_seance: number; // minutes (30, 45, 60, 75, 90)
  equipement: string[];
  blessures: boolean;
  blessure_detail?: string;
  plan: "starter" | "pro" | "elite";
  whatsapp_number?: string;
  created_at: string;
  updated_at: string;
}

// Données collectées pendant l'onboarding (avant calcul IMC et création du profil)
export interface OnboardingData {
  prenom: string;
  sexe: "homme" | "femme" | "";
  age: number | null;
  taille: number | null;
  poids: number | null;
  objectif: UserProfile["objectif"] | "";
  experience: UserProfile["experience"] | "";
  frequence: number | null;
  duree_seance: number | null;
  equipement: string[];
  blessures: boolean | null;
  blessure_detail: string;
}

export const INITIAL_ONBOARDING_DATA: OnboardingData = {
  prenom: "",
  sexe: "",
  age: null,
  taille: null,
  poids: null,
  objectif: "",
  experience: "",
  frequence: null,
  duree_seance: null,
  equipement: [],
  blessures: null,
  blessure_detail: "",
};

export interface StepProps {
  data: OnboardingData;
  onUpdate: (fields: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack?: () => void;
  onShowAuth?: () => void;
}
