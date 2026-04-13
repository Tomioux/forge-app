export function calculateIMC(poids: number, taille: number): number {
  if (!poids || !taille || taille <= 0) return 0;
  const tailleM = taille / 100;
  return Math.round((poids / (tailleM * tailleM)) * 10) / 10;
}
