/** Libellé de l'auteur d'une excuse (carte de la liste et résultat d'un tirage). */
export function formatAuteur(auteur: string | null): string {
  if (auteur === null) {
    return "Anonyme";
  }
  return auteur;
}
