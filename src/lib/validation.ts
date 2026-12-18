import { type Categorie, isCategorie } from "./categories";

export const TEXTE_MIN = 10;
export const TEXTE_MAX = 200;
export const AUTEUR_MAX = 30;

/** Saisie brute reçue du formulaire (rien n'est garanti sur les types). */
export interface ExcuseInput {
  texte?: unknown;
  categorie?: unknown;
  auteur?: unknown;
}

/** Excuse validée et nettoyée, prête à être enregistrée. */
export interface ExcuseValide {
  texte: string;
  categorie: Categorie;
  auteur: string | null;
}

export type ValidationResult =
  | { ok: true; value: ExcuseValide }
  | { ok: false; errors: Partial<Record<"texte" | "categorie" | "auteur", string>> };

/**
 * Valide la saisie du formulaire d'ajout d'excuse (F2).
 * Le texte et le pseudo sont nettoyés de leurs espaces de début et de fin ;
 * un pseudo vide devient `null`.
 */
export function validateExcuse(input: ExcuseInput): ValidationResult {
  const errors: Partial<Record<"texte" | "categorie" | "auteur", string>> = {};

  const texte = typeof input.texte === "string" ? input.texte.trim() : "";
  if (texte.length < TEXTE_MIN || texte.length > TEXTE_MAX) {
    errors.texte = `Le texte doit faire entre ${TEXTE_MIN} et ${TEXTE_MAX} caractères.`;
  }

  if (!isCategorie(input.categorie)) {
    errors.categorie = "La catégorie choisie n'existe pas.";
  }

  const auteurBrut = typeof input.auteur === "string" ? input.auteur.trim() : "";
  if (auteurBrut.length > AUTEUR_MAX) {
    errors.auteur = `Le pseudo ne doit pas dépasser ${AUTEUR_MAX} caractères.`;
  }

  if (Object.keys(errors).length > 0 || !isCategorie(input.categorie)) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      texte,
      categorie: input.categorie,
      auteur: auteurBrut === "" ? null : auteurBrut,
    },
  };
}
