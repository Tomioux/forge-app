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

  async function handleCompleteSeance(seanceNom: string) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;
    await fetch("/api/suivi/workout", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ seance_nom: seanceNom, program_id: program?.id }),
    });
    alert("Séance enregistrée ! 💪");
  }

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
          const seanceKey = seance.id || String(idx);
          const isOpen = openSeance === seanceKey;
          return (
            <div key={seanceKey} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenSeance(isOpen ? null : seanceKey)}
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
                  <div className="pt-3 border-t border-zinc-700 mt-3">
                    <button
                      onClick={() => handleCompleteSeance(seance.nom)}
                      className="w-full py-2.5 bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] text-sm font-bold rounded-xl hover:bg-[#22C55E]/20 transition-colors"
                    >
                      Séance terminée ✓
                    </button>
                  </div>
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
