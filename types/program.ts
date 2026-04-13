export interface Program {
  id: string;
  profile_id: string;
  semaine: number;
  type_programme: string;
  resume: string;
  conseil_nutrition: string | null;
  seances: Session[];
  model_used: string;
  generated_at: string;
  created_at: string;
}

export interface Session {
  id: string;
  jour: number;
  nom: string;
  type: string;
  duree_estimee: number;
  exercices: Exercise[];
}

export interface Exercise {
  id: string;
  nom: string;
  groupe_musculaire: string;
  series: number;
  repetitions: string;
  repos: number;
  charge_suggeree?: string;
  notes?: string;
  alternatives?: string[];
}
