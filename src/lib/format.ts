/** Libellé de l'auteur d'une excuse dans une carte de la liste. */
export function formatAuteur(auteur: string | null): string {
  if (auteur === null) {
    return "Anonyme";
  }
  return auteur;
}

/** Libellé de l'auteur d'une excuse dans le résultat d'un tirage. */
export function formatPseudo(auteur: string | null): string {
  if (auteur === null) {
    return "Anonyme";
  }
  return auteur;
}
