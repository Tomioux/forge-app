"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import YouTubeEmbed from "@/components/library/YouTubeEmbed";

interface Article { id: string; title: string; content: string; youtube_id: string | null; }

export default function ComplementDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { router.push("/login"); return; }
      const res = await fetch(`/api/library/articles/${params.id}`, { headers: { Authorization: `Bearer ${session.access_token}` } });
      if (res.ok) { const data = await res.json(); setArticle(data.article); }
      setLoading(false);
    }
    load();
  }, [router, params.id]);

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-8 h-8 border-2 border-[var(--fg)] border-t-transparent rounded-full animate-spin" /></div>;
  if (!article) return <div className="text-center py-20"><p className="text-zinc-400">Article introuvable</p></div>;

  return (
    <div>
      <Link href="/dashboard/nutrition/complements" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-4 transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Retour
      </Link>
      <h1 className="text-2xl font-black text-white mb-6">{article.title}</h1>
      {article.youtube_id && <div className="mb-6"><YouTubeEmbed videoId={article.youtube_id} title={article.title} /></div>}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 prose prose-invert max-w-none">
        <ReactMarkdown>{article.content || ""}</ReactMarkdown>
      </div>
    </div>
  );
}
