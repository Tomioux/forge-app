"use client";

import Link from "next/link";
import Image from "next/image";

interface ProgramCardProps {
  id: string;
  title: string;
  category: string;
  level: string;
  duration_weeks: number;
  sessions_per_week: number;
  equipment: string[];
  cover_image_url?: string | null;
  is_new?: boolean;
}

const LEVEL_LABELS: Record<string, string> = {
  debutant: "Debutant",
  intermediaire: "Intermediaire",
  avance: "Avance",
};

const LEVEL_COLORS: Record<string, string> = {
  debutant: "bg-green-500/20 text-green-400",
  intermediaire: "bg-orange-500/20 text-orange-400",
  avance: "bg-red-500/20 text-red-400",
};

export default function ProgramCard({
  id, title, category, level, duration_weeks, sessions_per_week, equipment, cover_image_url, is_new,
}: ProgramCardProps) {
  return (
    <Link href={`/dashboard/programme/${id}`}>
      <div className="group bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden hover:border-zinc-600 hover:scale-[1.02] transition-all duration-200 cursor-pointer">
        {/* Cover */}
        <div className="relative h-40 bg-gradient-to-br from-green-900/40 to-zinc-900 overflow-hidden">
          {cover_image_url ? (
            <Image src={cover_image_url} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="(max-width: 768px) 100vw, 33vw" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-12 h-12 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>
            </div>
          )}
          {is_new && (
            <span className="absolute top-3 left-3 px-2 py-0.5 text-xs font-bold bg-green-500 text-black rounded-full">Nouveau</span>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400 uppercase tracking-wide">{category}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${LEVEL_COLORS[level] || "bg-zinc-700 text-zinc-300"}`}>
              {LEVEL_LABELS[level] || level}
            </span>
          </div>

          <h3 className="text-white font-semibold text-lg leading-tight">{title}</h3>

          <div className="flex items-center gap-4 text-xs text-zinc-400">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              {duration_weeks} sem.
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              {sessions_per_week}x/sem.
            </span>
          </div>

          {equipment.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {equipment.slice(0, 3).map((eq) => (
                <span key={eq} className="text-[10px] px-2 py-0.5 bg-zinc-800 text-zinc-400 rounded-full">{eq}</span>
              ))}
              {equipment.length > 3 && (
                <span className="text-[10px] px-2 py-0.5 bg-zinc-800 text-zinc-400 rounded-full">+{equipment.length - 3}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
