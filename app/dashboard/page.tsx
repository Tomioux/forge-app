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
  | { status: "ready"; program: ProgramData; prenom: string; seancesFaites: number; userId: string }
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

          // Séances complétées cette semaine
          const startOfWeek = new Date();
          startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
          const { data: completedWorkouts } = await supabase
            .from("workout_log")
            .select("id")
            .eq("user_id", session.user.id)
            .gte("completed_at", startOfWeek.toISOString().split("T")[0]);

          setState({
            status: "ready",
            program: data.program,
            prenom: onboardingData.prenom || "toi",
            seancesFaites: completedWorkouts?.length ?? 0,
            userId: session.user.id,
          });
        } catch (err) {
          setState({
            status: "error",
            message: err instanceof Error ? err.message : "Erreur inattendue",
          });
        }
      } else {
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

        // Séances complétées cette semaine
        const startOfWeek = new Date();
        startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
        const { data: completedWorkouts } = await supabase
          .from("workout_log")
          .select("id")
          .eq("user_id", session.user.id)
          .gte("completed_at", startOfWeek.toISOString().split("T")[0]);

        setState({
          status: "ready",
          program: programs[0] as ProgramData,
          prenom: profile.prenom,
          seancesFaites: completedWorkouts?.length ?? 0,
          userId: session.user.id,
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

  const { program, prenom, seancesFaites } = state;
  const seancesPrevues = program.seances?.length ?? 0;
  const weekProgress = seancesPrevues > 0 ? seancesFaites / seancesPrevues : 0;

  return (
    <div>
      {/* Anneau de progression semaine */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-4 flex items-center gap-6">
        <div className="relative w-24 h-24 shrink-0">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
            <circle cx="48" cy="48" r="38" fill="none" stroke="#27272a" strokeWidth="8" />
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

      {/* Prochaine séance */}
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
            <a
              href="/dashboard/programme"
              className="bg-[#22C55E] text-black font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-green-400 transition-colors shrink-0"
            >
              Démarrer
            </a>
          </div>
        </div>
      )}

      {/* Vue semaine */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 mb-4">
        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">Programme de la semaine</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {["L", "M", "Me", "J", "V", "S", "D"].map((jour, i) => {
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

      {/* Conseil nutrition */}
      {program.conseil_nutrition && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
          <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Conseil nutrition</p>
          <p className="text-sm text-zinc-300 leading-relaxed">{program.conseil_nutrition}</p>
        </div>
      )}
    </div>
  );
}
