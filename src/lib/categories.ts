/** Catégories d'excuses autorisées (identiques au CHECK de la table `excuse`). */
export const CATEGORIES = [
  "PROD",
  "TESTS",
  "GIT",
  "REUNION",
  "CLIENT",
  "MATERIEL",
] as const;

export type Categorie = (typeof CATEGORIES)[number];

/** Libellés affichés à l'écran pour chaque catégorie. */
export const CATEGORIE_LABELS: Record<Categorie, string> = {
  PROD: "Production",
  TESTS: "Tests",
  GIT: "Git",
  REUNION: "Réunion",
  CLIENT: "Client",
  MATERIEL: "Matériel",
};

/** Indique si une valeur quelconque est une catégorie connue. */
export function isCategorie(value: unknown): value is Categorie {
  return typeof value === "string" && (CATEGORIES as readonly string[]).includes(value);
}
