"use client";

import Link from "next/link";
import Image from "next/image";

interface ArticleCardProps {
  id: string;
  title: string;
  content?: string | null;
  category: string;
  thumbnail_url?: string | null;
  youtube_id?: string | null;
  href: string; // Will be either /dashboard/nutrition/guide/[id] or /dashboard/nutrition/complements/[id]
}

const CATEGORY_LABELS: Record<string, string> = {
  nutrition: "Nutrition",
  complements: "Complements",
};

const CATEGORY_COLORS: Record<string, string> = {
  nutrition: "bg-green-500/20 text-green-400",
  complements: "bg-purple-500/20 text-purple-400",
};

export default function ArticleCard({ id, title, content, category, thumbnail_url, youtube_id, href }: ArticleCardProps) {
  const preview = content ? content.replace(/[#*\[\]]/g, "").substring(0, 80) + "..." : "";

  return (
    <Link href={href}>
      <div className="group bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden hover:border-zinc-600 hover:scale-[1.02] transition-all duration-200 cursor-pointer flex">
        {/* Thumbnail */}
        <div className="relative w-24 sm:w-32 flex-shrink-0 bg-gradient-to-br from-zinc-800 to-zinc-900">
          {thumbnail_url ? (
            <Image src={thumbnail_url} alt={title} fill className="object-cover" sizes="128px" />
          ) : youtube_id ? (
            <Image src={`https://img.youtube.com/vi/${youtube_id}/mqdefault.jpg`} alt={title} fill className="object-cover" sizes="128px" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-8 h-8 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
            </div>
          )}
          {youtube_id && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-black/60 flex items-center justify-center">
                <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-3 flex flex-col justify-center gap-1.5 min-w-0">
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium w-fit ${CATEGORY_COLORS[category] || "bg-zinc-700 text-zinc-300"}`}>
            {CATEGORY_LABELS[category] || category}
          </span>
          <h3 className="text-white font-semibold text-sm leading-tight truncate">{title}</h3>
          {preview && <p className="text-zinc-500 text-xs line-clamp-2">{preview}</p>}
        </div>
      </div>
    </Link>
  );
}
