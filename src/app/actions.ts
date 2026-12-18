"use server";

import { revalidatePath } from "next/cache";
import { createExcuse } from "@/lib/excuses";
import { validateExcuse } from "@/lib/validation";

/** État du formulaire d'ajout : erreurs affichées et saisie à conserver. */
export interface AjoutState {
  success: boolean;
  message?: string;
  errors: Partial<Record<"texte" | "categorie" | "auteur", string>>;
  values: { texte: string; categorie: string; auteur: string };
}

function fieldAsString(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

/** F2 : valide côté serveur puis enregistre l'excuse. */
export async function ajouterExcuse(
  _previous: AjoutState,
  formData: FormData,
): Promise<AjoutState> {
  const values = {
    texte: fieldAsString(formData, "texte"),
    categorie: fieldAsString(formData, "categorie"),
    auteur: fieldAsString(formData, "auteur"),
  };

  const result = validateExcuse(values);
  if (!result.ok) {
    return { success: false, errors: result.errors, values };
  }

  try {
    await createExcuse(result.value);
  } catch (error) {
    // Le détail reste dans les logs serveur, jamais dans la réponse.
    console.error("Échec de l'enregistrement d'une excuse", error);
    return {
      success: false,
      message: "Impossible d'enregistrer l'excuse pour le moment. Réessayez plus tard.",
      errors: {},
      values,
    };
  }

  revalidatePath("/");
  revalidatePath("/top");
  return {
    success: true,
    message: "Excuse ajoutée !",
    errors: {},
    values: { texte: "", categorie: "", auteur: "" },
  };
}
