import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/lib/supabase-server";

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  }
  const token = authHeader.split("Bearer ")[1];
  const supabaseAuth = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data: { user }, error } = await supabaseAuth.auth.getUser(token);
  if (error || !user) return NextResponse.json({ error: "Token invalide" }, { status: 401 });

  const { weight } = await request.json();
  if (!weight || weight < 20 || weight > 300) {
    return NextResponse.json({ error: "Poids invalide" }, { status: 400 });
  }

  const { data, error: dbError } = await supabaseAdmin
    .from("weight_log")
    .insert({ user_id: user.id, weight, logged_at: new Date().toISOString().split("T")[0] })
    .select()
    .single();

  if (dbError) return NextResponse.json({ error: dbError.message }, { status: 500 });
  return NextResponse.json({ entry: data });
}
