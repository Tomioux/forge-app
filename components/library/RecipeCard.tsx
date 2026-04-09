"use client";

import Link from "next/link";
import Image from "next/image";

interface RecipeCardProps {
  id: string;
  title: string;
  description?: string | null;
  thumbnail_url?: string | null;
  youtube_id?: string | null;
  prep_time_min?: number | null;
  calories?: number | null;
  proteines?: number | null;
  glucides?: number | null;
  lipides?: number | null;
  tags?: string[];
  meal_type?: string | null;
}

const MEAL_LABELS: Record<string, string> = {
  petit_dejeuner: "Petit-dej",
  dejeuner: "Dejeuner",
  collation: "Collation",
  diner: "Diner",
};

export default function RecipeCard({
  id, title, thumbnail_url, youtube_id, prep_time_min, calories, proteines, glucides, lipides, tags, meal_type,
}: RecipeCardProps) {
  const thumbSrc = thumbnail_url || (youtube_id ? `https://img.youtube.com/vi/${youtube_id}/mqdefault.jpg` : null);

  return (
    <Link href={`/dashboard/nutrition/recettes/${id}`}>
      <div className="group bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden hover:border-zinc-600 hover:scale-[1.02] transition-all duration-200 cursor-pointer">
        {/* Thumbnail */}
        <div className="relative h-36 bg-gradient-to-br from-orange-900/30 to-zinc-900 overflow-hidden">
          {thumbSrc ? (
            <Image src={thumbSrc} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="(max-width: 768px) 100vw, 33vw" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-10 h-10 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.87c1.355 0 2.697.055 4.024.165C17.155 8.51 18 9.473 18 10.608v2.513m-3-4.87v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.38a48.474 48.474 0 00-6-.37c-2.032 0-4.034.126-6 .37m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.17c0 .62-.504 1.124-1.125 1.124H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12M12.265 3.11a.375.375 0 11-.53 0L12 2.845l.265.265zm-3 0a.375.375 0 11-.53 0L9 2.845l.265.265zm6 0a.375.375 0 11-.53 0L15 2.845l.265.265z" /></svg>
            </div>
          )}
          {youtube_id && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-black/60 flex items-center justify-center">
                <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              </div>
            </div>
          )}
          {meal_type && (
            <span className="absolute top-2 right-2 px-2 py-0.5 text-[10px] font-medium bg-black/60 text-white rounded-full">
              {MEAL_LABELS[meal_type] || meal_type}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-3 space-y-2">
          <h3 className="text-white font-semibold text-sm leading-tight">{title}</h3>

          <div className="flex items-center gap-3 text-xs text-zinc-400">
            {prep_time_min && (
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {prep_time_min} min
              </span>
            )}
            {calories && <span>{calories} kcal</span>}
          </div>

          {/* Mini macros bar */}
          {(proteines || glucides || lipides) && (
            <div className="flex gap-2 text-[10px]">
              {proteines && <span className="text-blue-400">P {proteines}g</span>}
              {glucides && <span className="text-orange-400">G {glucides}g</span>}
              {lipides && <span className="text-yellow-400">L {lipides}g</span>}
            </div>
          )}

          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {tags.map((tag) => (
                <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-zinc-800 text-zinc-400 rounded-full">{tag}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
