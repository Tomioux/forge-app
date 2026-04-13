import type { OnboardingData } from "@/types/user";

// Libellés lisibles pour les valeurs enum
const OBJECTIF_LABELS: Record<string, string> = {
  prise_masse: "Prise de masse",
  seche: "Sèche / Perte de gras",
  recomposition: "Recomposition corporelle",
  remise_forme: "Remise en forme générale",
};

const EXPERIENCE_LABELS: Record<string, string> = {
  debutant: "Débutant (0-1 an)",
  intermediaire: "Intermédiaire (1-3 ans)",
  avance: "Avancé (3-5 ans)",
  expert: "Expert (5+ ans)",
};

function calculateIMC(poids: number, taille: number): number {
  const tailleM = taille / 100;
  return Math.round((poids / (tailleM * tailleM)) * 10) / 10;
}

export function buildGenerateProgramPrompt(data: OnboardingData): string {
  const imc =
    data.poids && data.taille
      ? calculateIMC(data.poids, data.taille)
      : "non calculé";

  const objectifStr =
    data.objectif === "autre"
      ? `Autre — ${data.objectif_autre}`
      : OBJECTIF_LABELS[data.objectif] || data.objectif;

  const frequenceStr =
    data.frequence === -1
      ? `Variable — ${data.frequence_autre}`
      : `${data.frequence} séances/semaine`;

  const frequenceNb =
    data.frequence === -1 ? 3 : data.frequence ?? 3; // fallback pour les instructions

  const dureeStr =
    data.duree_seance === -1
      ? `Variable — ${data.duree_seance_autre}`
      : `${data.duree_seance} minutes`;

  const dureeNb =
    data.duree_seance === -1 ? 60 : data.duree_seance ?? 60;

  const lieuLabels: Record<string, string> = {
    maison: "À la maison",
    exterieur: "En extérieur",
    salle: "En salle de sport",
  };

  const lieuStr = data.lieu_entrainement
    ? lieuLabels[data.lieu_entrainement] || data.lieu_entrainement
    : "Non précisé";

  const salleStr =
    data.lieu_entrainement === "salle" && data.nom_salle
      ? ` (${data.nom_salle})`
      : "";

  const equipementStr =
    data.lieu_entrainement === "salle"
      ? `Accès complet à la salle${salleStr}`
      : data.equipement.length > 0
      ? data.equipement.join(", ")
      : "Non précisé";

  const blessureStr = data.blessures
    ? `OUI — ${data.blessure_detail || "Non précisé"}`
    : "Aucune blessure ni restriction";

  return `Génère un programme d'entraînement complet pour ce client.

## Profil du client

- **Prénom** : ${data.prenom}
- **Sexe** : ${data.sexe}
- **Âge** : ${data.age} ans
- **Taille** : ${data.taille} cm
- **Poids** : ${data.poids} kg
- **IMC** : ${imc}
- **Objectif** : ${objectifStr}
- **Niveau d'expérience** : ${EXPERIENCE_LABELS[data.experience] || data.experience}
- **Lieu d'entraînement** : ${lieuStr}
- **Équipement disponible** : ${equipementStr}
- **Fréquence d'entraînement** : ${frequenceStr}
- **Durée par séance** : ${dureeStr}
- **Blessures / Restrictions** : ${blessureStr}

## Instructions

1. Détermine le type de programme optimal selon le niveau et la fréquence (full_body, upper_lower, ppl, ou custom)
2. Crée exactement ${frequenceNb} séances distinctes pour la semaine
3. Chaque séance doit respecter la durée de ${dureeNb} minutes (estimation réaliste avec repos inclus)
4. Adapte le volume et l'intensité au niveau "${data.experience}"
5. Tiens compte de l'objectif dans les fourchettes de répétitions et la logique de progression
6. Adapte TOUS les exercices au lieu d'entraînement et à l'équipement disponible — aucun exercice ne doit nécessiter du matériel absent
7. Si blessure : adapte les exercices en évitant les mouvements à risque et propose des alternatives sûres
8. Équilibre push/pull dans l'ensemble de la semaine
9. Pour chaque exercice, indique la charge suggérée (ex: "60-70% 1RM", "poids du corps", "20-30 kg selon niveau", "ajuster pour atteindre RPE 7-8")

## Format de sortie requis (JSON STRICT)

{
  "type_programme": "full_body" | "upper_lower" | "ppl" | "custom",
  "resume": "1-2 phrases expliquant pourquoi ce type de programme est choisi pour ce profil",
  "conseil_nutrition": "1 phrase de conseil nutrition adapté à l'objectif",
  "seances": [
    {
      "id": "s1",
      "jour": 1,
      "nom": "Nom de la séance (ex: Full Body A, Push, Upper Body)",
      "type": "full" | "push" | "pull" | "legs" | "upper" | "lower",
      "duree_estimee": 60,
      "focus": "Groupes musculaires prioritaires de cette séance",
      "exercices": [
        {
          "id": "e1",
          "nom": "Nom de l'exercice en français",
          "groupe_musculaire": "Groupe musculaire principal",
          "series": 4,
          "repetitions": "8-12",
          "repos": 90,
          "charge_suggeree": "70% 1RM ou description du niveau de charge",
          "notes": "Conseils techniques, tempo, points d'attention (optionnel)",
          "alternatives": ["Alternative 1 si équipement manquant (optionnel)"]
        }
      ]
    }
  ]
}

IMPORTANT : Retourne UNIQUEMENT le JSON, sans texte avant ou après, sans balises markdown.`;
}
