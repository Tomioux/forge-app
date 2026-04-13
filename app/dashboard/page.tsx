"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Session } from "@/types/program";

const STORAGE_KEY = "forge_pending_onboarding";

interface ProgramData {
  id: string;
  resume: string;
  type_programme: string;
  conseil_nutrition: string | null;
  seances: Session[];
  user_prenom?: string;
}

type PageState =
  | { status: "loading" }
  | { status: "generating" }
  | { status: "ready"; program: ProgramData; prenom: string }
  | { status: "empty" }
  | { status: "error"; message: string };

export default function DashboardPage() {
  const [state, setState] = useState<PageState>({ status: "loading" });

  useEffect(() => {
    async function init() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const pending = localStorage.getItem(STORAGE_KEY);

      if (pending) {
        setState({ status: "generating" });
        try {
          const onboardingData = JSON.parse(pending);
          const res = await fetch("/api/generate-program", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({ onboardingData }),
          });

          if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error || "Erreur génération");
          }

          const data = await res.json();
          localStorage.removeItem(STORAGE_KEY);
          setState({
            status: "ready",
            program: data.program,
            prenom: onboardingData.prenom || "toi",
          });
        } catch (err) {
          setState({
            status: "error",
            message: err instanceof Error ? err.message : "Erreur inattendue",
          });
        }
      } else {
        // Utilisateur existant — charger depuis Supabase
        const { data: profiles } = await supabase
          .from("profiles")
          .select("id, prenom")
          .eq("user_id", session.user.id)
          .order("created_at", { ascending: false })
          .limit(1);

        if (!profiles || profiles.length === 0) {
          setState({ status: "empty" });
          return;
        }

        const profile = profiles[0];
        const { data: programs } = await supabase
          .from("programs")
          .select("*")
          .eq("profile_id", profile.id)
          .order("created_at", { ascending: false })
          .limit(1);

        if (!programs || programs.length === 0) {
          setState({ status: "empty" });
          return;
        }

        setState({
          status: "ready",
          program: programs[0] as ProgramData,
          prenom: profile.prenom,
        });
      }
    }

    init();
  }, []);

  if (state.status === "loading" || state.status === "generating") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <div className="w-10 h-10 border-2 border-zinc-700 border-t-[#22C55E] rounded-full animate-spin" />
        <p className="text-sm text-zinc-400">
          {state.status === "generating"
            ? "Génération de ton programme personnalisé..."
            : "Chargement..."}
        </p>
        {state.status === "generating" && (
          <p className="text-xs text-zinc-600">Cela peut prendre 15-30 secondes</p>
        )}
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="text-center py-20">
        <p className="text-red-400 mb-4">{state.message}</p>
        <a href="/onboarding" className="text-sm text-[#22C55E] hover:underline">
          Recommencer l&apos;onboarding
        </a>
      </div>
    );
  }

  if (state.status === "empty") {
    return (
      <div className="text-center py-20">
        <p className="text-zinc-400 mb-4">Aucun programme trouvé.</p>
        <a href="/onboarding" className="text-sm text-[#22C55E] hover:underline">
          Créer mon programme
        </a>
      </div>
    );
  }

  const { program, prenom } = state;

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white">Bonjour {prenom}</h1>
        <p className="text-sm text-zinc-400 mt-1">Ton programme personnalisé est prêt</p>
      </div>

      {/* Résumé */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-white">Programme</h2>
          <span className="text-xs px-3 py-1 rounded-full bg-green-500/20 text-green-400 font-medium">
            {program.type_programme || "Personnalisé"}
          </span>
        </div>
        {program.resume && (
          <p className="text-sm text-zinc-300 leading-relaxed">{program.resume}</p>
        )}
      </div>

      {/* Séances */}
      {program.seances && program.seances.length > 0 && (
        <div className="mb-6">
          <h2 className="font-bold text-white mb-3">
            Séances ({program.seances.length}/semaine)
          </h2>
          <div className="space-y-3">
            {program.seances.map((seance, idx) => (
              <div
                key={seance.id || idx}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-white text-sm">{seance.nom}</h3>
                  {seance.duree_estimee > 0 && (
                    <span className="text-xs text-zinc-500">{seance.duree_estimee} min</span>
                  )}
                </div>
                {seance.exercices && seance.exercices.length > 0 && (
                  <div className="space-y-1.5">
                    {seance.exercices.map((ex, i) => (
                      <div key={ex.id || i} className="flex items-center justify-between text-xs">
                        <span className="text-zinc-300">{ex.nom}</span>
                        <span className="text-zinc-500 ml-4 shrink-0">
                          {ex.series}×{ex.repetitions}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Conseil nutrition */}
      {program.conseil_nutrition && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <h2 className="font-bold text-white mb-3">Conseil nutrition</h2>
          <p className="text-sm text-zinc-300 leading-relaxed">{program.conseil_nutrition}</p>
        </div>
      )}
    </div>
  );
}
