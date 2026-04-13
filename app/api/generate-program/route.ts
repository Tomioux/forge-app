import { NextRequest, NextResponse } from "next/server";
import getAnthropicClient from "@/lib/claude";
import { supabaseAdmin } from "@/lib/supabase-server";
import { createClient } from "@supabase/supabase-js";
import { SYSTEM_PROMPT_COACHING } from "@/lib/prompts/system-coaching";
import { buildGenerateProgramPrompt } from "@/lib/prompts/generate-program";
import type { OnboardingData } from "@/types/user";
import { calculateIMC } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    // Authentification requise — empêche l'utilisation gratuite des crédits Anthropic
    const authHeader = request.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const token = authHeader.split("Bearer ")[1];
    const supabaseAuth = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const { data: { user }, error: authError } = await supabaseAuth.auth.getUser(token);
    if (authError || !user) {
      return NextResponse.json({ error: "Token invalide" }, { status: 401 });
    }

    const body = await request.json();
    const onboardingData: OnboardingData = body.onboardingData;

    // Validation basique
    if (!onboardingData || !onboardingData.prenom) {
      return NextResponse.json(
        { error: "Données d'onboarding manquantes" },
        { status: 400 }
      );
    }

    // 1. Sauvegarder le profil dans Supabase
    const imc = onboardingData.poids && onboardingData.taille
      ? calculateIMC(onboardingData.poids, onboardingData.taille)
      : 0;

    const { data: profileData, error: profileError } = await supabaseAdmin
      .from("profiles")
      .insert({
        user_id: user.id,
        prenom: onboardingData.prenom,
        sexe: onboardingData.sexe || "homme",
        age: onboardingData.age || 0,
        taille: onboardingData.taille || 0,
        poids: onboardingData.poids || 0,
        imc,
        objectif: onboardingData.objectif || "remise_forme",
        experience: onboardingData.experience || "debutant",
        frequence: onboardingData.frequence || 3,
        duree_seance: onboardingData.duree_seance || 60,
        equipement: onboardingData.equipement || [],
        equipement_autre: onboardingData.equipement_autre || "",
        blessures: onboardingData.blessures || false,
        blessure_detail: onboardingData.blessure_detail || "",
        plan: "starter",
      })
      .select()
      .single();

    if (profileError) {
      console.error("Erreur Supabase profil:", profileError);
      // On continue même si la sauvegarde échoue — l'IA tourne quand même
    }

    const profileId = profileData?.id;

    // 2. Générer le programme avec Claude
    const userPrompt = buildGenerateProgramPrompt(onboardingData);

    const response = await getAnthropicClient().messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 16000,
      system: [
        {
          type: "text",
          text: SYSTEM_PROMPT_COACHING,
          cache_control: { type: "ephemeral" },
        },
      ],
      messages: [
        {
          role: "user",
          content: userPrompt,
        },
      ],
    });

    // Extraire le texte de la réponse
    const content = response.content[0];
    if (content.type !== "text") {
      throw new Error("Réponse inattendue de l'API Claude");
    }

    // Parser le JSON retourné par Claude
    let programData;
    try {
      // Stratégie 1 : nettoyer les balises markdown
      let cleanedText = content.text
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();

      // Stratégie 2 : extraire le JSON entre les premières { } englobantes
      const firstBrace = cleanedText.indexOf("{");
      const lastBrace = cleanedText.lastIndexOf("}");
      if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
        cleanedText = cleanedText.slice(firstBrace, lastBrace + 1);
      }

      programData = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error("Erreur parsing JSON Claude:", content.text.substring(0, 500));
      return NextResponse.json(
        {
          error: "Erreur lors de la génération du programme. Le format de réponse IA est invalide. Réessaie.",
          rawResponse: process.env.NODE_ENV === "development" ? content.text.substring(0, 300) : undefined,
        },
        { status: 500 }
      );
    }

    // 3. Sauvegarder le programme dans Supabase
    let savedProgramId: string | undefined;

    if (profileId) {
      const { data: programRow, error: programError } = await supabaseAdmin
        .from("programs")
        .insert({
          profile_id: profileId,
          semaine: 1,
          type_programme: programData.type_programme || "custom",
          resume: programData.resume || "",
          conseil_nutrition: programData.conseil_nutrition || null,
          seances: programData.seances || [],
          model_used: "claude-sonnet-4-6",
          generated_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (programError) {
        console.error("Erreur Supabase programme:", programError);
      } else {
        savedProgramId = programRow?.id;
      }
    }

    // 4. Retourner le programme enrichi (avec métadonnées pour le frontend)
    const programWithMeta = {
      ...programData,
      id: savedProgramId || `prog_${Date.now()}`,
      profile_id: profileId,
      generated_at: new Date().toISOString(),
      model_used: "claude-sonnet-4-6",
      user_prenom: onboardingData.prenom,
    };

    return NextResponse.json({ program: programWithMeta });
  } catch (error) {
    console.error("generate-program error:", error instanceof Error ? error.message : error);

    if (error instanceof Error) {
      if (error.message.includes("API key") || error.message.includes("auth")) {
        return NextResponse.json(
          { error: "Clé API Anthropic invalide. Vérifie le fichier .env.local." },
          { status: 401 }
        );
      }
      if (error.message.includes("rate limit") || error.message.includes("429")) {
        return NextResponse.json(
          { error: "Limite de l'API atteinte. Réessaie dans quelques secondes." },
          { status: 429 }
        );
      }
      if (error.message.includes("credit") || error.message.includes("balance")) {
        return NextResponse.json(
          { error: "Solde de crédits API insuffisant. Achète des crédits sur console.anthropic.com." },
          { status: 402 }
        );
      }
      if (error.message.includes("Connection error") || error.message.includes("fetch")) {
        return NextResponse.json(
          { error: "Impossible de contacter l'IA. Vérifie ta connexion internet." },
          { status: 503 }
        );
      }
      // Retourner le message d'erreur réel en développement
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Une erreur inattendue est survenue." },
      { status: 500 }
    );
  }
}
