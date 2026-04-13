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
