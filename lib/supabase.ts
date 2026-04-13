import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Client côté navigateur — createBrowserClient (@supabase/ssr) persiste la session
// dans des cookies HTTP lisibles par middleware.ts, en plus de localStorage.
// L'API est identique à createClient, aucun autre fichier à modifier.
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey);

// Types des tables Supabase
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          prenom: string;
          sexe: string;
          age: number;
          taille: number;
          poids: number;
          imc: number;
          objectif: string;
          experience: string;
          frequence: number;
          duree_seance: number;
          equipement: string[];
          equipement_autre: string;
          blessures: boolean;
          blessure_detail: string;
          plan: string;
          whatsapp_number: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["profiles"]["Row"], "created_at" | "updated_at">;
      };
      programs: {
        Row: {
          id: string;
          profile_id: string;
          semaine: number;
          type_programme: string;
          resume: string;
          conseil_nutrition: string | null;
          seances: Record<string, unknown>[];
          model_used: string;
          generated_at: string;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["programs"]["Row"], "created_at">;
      };
    };
  };
};
