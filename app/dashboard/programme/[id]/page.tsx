"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import Image from "next/image";
import YouTubeEmbed from "@/components/library/YouTubeEmbed";

interface LibraryProgram {
  id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  duration_weeks: number;
  sessions_per_week: number;
  equipment: string[];
  cover_image_url: string | null;
  trailer_youtube_id: string | null;
}

interface LibrarySession {
  id: string;
  week_number: number;
  order_index: number;
  title: string;
  youtube_id: string | null;
  duration_min: number | null;
  difficulty: number;
  body_zones: string[];
  equipment: string[];
  thumbnail_url: string | null;
}

const LEVEL_LABELS: Record<string, string> = {
  debutant: "Debutant",
  intermediaire: "Intermediaire",
  avance: "Avance",
};

export default function ProgramDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [program, setProgram] = useState<LibraryProgram | null>(null);
  const [sessions, setSessions] = useState<LibrarySession[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedWeek, setSelectedWeek] = useState(1);

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { router.push("/login"); return; }

      const res = await fetch(`/api/library/programs/${params.id}`, {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (res.ok) {
        const data = await res.json();
        setProgram(data.program);
        setSessions(data.sessions || []);
      }
      setLoading(false);
    }
    load();
  }, [router, params.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-[var(--fg)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!program) {
    return (
      <div className="text-center py-20">
        <p className="text-zinc-400">Programme introuvable</p>
        <Link href="/dashboard/programme/catalogue" className="text-green-500 text-sm mt-2 inline-block">Retour au catalogue</Link>
      </div>
    );
  }

  const weeks = [...new Set(sessions.map((s) => s.week_number))].sort((a, b) => a - b);
  const weekSessions = sessions.filter((s) => s.week_number === selectedWeek);

  return (
    <div>
      {/* Retour */}
      <Link href="/dashboard/programme/catalogue" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-4 transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Retour
      </Link>

      {/* Trailer */}
      {program.trailer_youtube_id && (
        <div className="mb-6">
          <YouTubeEmbed videoId={program.trailer_youtube_id} title={program.title} />
        </div>
      )}

      {/* Infos */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-black text-white">{program.title}</h1>
            <span className="text-xs font-medium text-zinc-400 uppercase tracking-wide">{program.category}</span>
          </div>
          <span className="text-xs px-3 py-1 rounded-full font-medium bg-green-500/20 text-green-400">
            {LEVEL_LABELS[program.level] || program.level}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-zinc-400 mb-4">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {program.duration_weeks} semaines
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            {program.sessions_per_week}x / semaine
          </div>
          {program.equipment.length > 0 && (
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
              {program.equipment.join(", ")}
            </div>
          )}
        </div>

        {program.description && (
          <p className="text-sm text-zinc-300 leading-relaxed">{program.description}</p>
        )}
      </div>

      {/* Semaines */}
      {weeks.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3">Le programme</h2>
          <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
            {weeks.map((w) => (
              <button
                key={w}
                onClick={() => setSelectedWeek(w)}
                className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                  selectedWeek === w
                    ? "bg-green-600 text-white"
                    : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
                }`}
              >
                Semaine {w}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {weekSessions.map((s) => (
              <Link
                key={s.id}
                href={`/dashboard/programme/${program.id}/seance/${s.id}`}
                className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 rounded-xl p-4 hover:border-zinc-600 transition-colors"
              >
                <div className="w-16 h-16 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0 overflow-hidden">
                  {s.thumbnail_url ? (
                    <Image src={s.thumbnail_url} alt={s.title} fill className="object-cover" sizes="64px" />
                  ) : (
                    <svg className="w-6 h-6 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-white">{s.title}</h3>
                  <div className="flex items-center gap-3 mt-1 text-xs text-zinc-400">
                    {s.duration_min && <span>{s.duration_min} min</span>}
                    <span className="flex gap-0.5">
                      {[1, 2, 3, 4].map((d) => (
                        <span key={d} className={`w-1.5 h-1.5 rounded-full ${d <= s.difficulty ? "bg-green-500" : "bg-zinc-700"}`} />
                      ))}
                    </span>
                  </div>
                  {s.body_zones.length > 0 && (
                    <div className="flex gap-1 mt-1.5">
                      {s.body_zones.map((z) => (
                        <span key={z} className="text-[10px] px-2 py-0.5 bg-zinc-800 text-zinc-400 rounded-full">{z}</span>
                      ))}
                    </div>
                  )}
                </div>
                <svg className="w-5 h-5 text-zinc-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
