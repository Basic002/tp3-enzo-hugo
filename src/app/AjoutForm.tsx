"use client";

import { useActionState } from "react";
import { CATEGORIES, CATEGORIE_LABELS } from "@/lib/categories";
import { AUTEUR_MAX, TEXTE_MAX } from "@/lib/validation";
import { type AjoutState, ajouterExcuse } from "./actions";

const INITIAL_STATE: AjoutState = {
  success: false,
  errors: {},
  values: { texte: "", categorie: "", auteur: "" },
};

/** Formulaire de dépôt d'une excuse (F2). La saisie est conservée en cas d'erreur. */
export default function AjoutForm() {
  const [state, formAction, pending] = useActionState(ajouterExcuse, INITIAL_STATE);

  return (
    <form action={formAction} className="panel">
      <h2>Déposer une excuse</h2>

      <label>
        Texte
        <textarea
          name="texte"
          rows={3}
          maxLength={TEXTE_MAX + 50}
          defaultValue={state.values.texte}
          aria-invalid={Boolean(state.errors.texte)}
        />
        {state.errors.texte && <span className="field-error">{state.errors.texte}</span>}
      </label>

      <label>
        Catégorie
        <select name="categorie" defaultValue={state.values.categorie}>
          <option value="">— Choisir —</option>
          {CATEGORIES.map((categorie) => (
            <option key={categorie} value={categorie}>
              {CATEGORIE_LABELS[categorie]}
            </option>
          ))}
        </select>
        {state.errors.categorie && <span className="field-error">{state.errors.categorie}</span>}
      </label>

      <label>
        Pseudo (facultatif)
        <input
          name="auteur"
          type="text"
          maxLength={AUTEUR_MAX + 20}
          defaultValue={state.values.auteur}
        />
        {state.errors.auteur && <span className="field-error">{state.errors.auteur}</span>}
      </label>

      <button type="submit" disabled={pending}>
        {pending ? "Envoi…" : "Ajouter"}
      </button>

      {state.message && (
        <p className={state.success ? "success" : "form-error"} role="status">
          {state.message}
        </p>
      )}
    </form>
  );
}
