"use client";

import { useState } from "react";
import { CATEGORIE_LABELS } from "@/lib/categories";
import type { Excuse } from "@/lib/excuses";
import { formatPseudo } from "@/lib/format";

type Drawn = { excuse: Excuse | null } | "error" | null;

/** Bouton « Dégaine une excuse » (F5) : le tirage est fait côté serveur. */
export default function DrawExcuse() {
  const [drawn, setDrawn] = useState<Drawn>(null);
  const [pending, setPending] = useState(false);

  async function draw() {
    setPending(true);
    try {
      const response = await fetch("/api/excuses/random", { cache: "no-store" });
      setDrawn(response.ok ? await response.json() : "error");
    } catch {
      setDrawn("error");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="panel">
      <button type="button" onClick={draw} disabled={pending}>
        {pending ? "Tirage…" : "Dégaine une excuse"}
      </button>
      {drawn === "error" && <p className="form-error">Impossible de tirer une excuse.</p>}
      {drawn && drawn !== "error" && (
        <div className="drawn" role="status">
          {drawn.excuse ? (
            <>
              <p className="excuse-text">« {drawn.excuse.texte} »</p>
              <p className="excuse-meta">
                <span className="badge">{CATEGORIE_LABELS[drawn.excuse.categorie]}</span> par{" "}
                {formatPseudo(drawn.excuse.auteur)}
              </p>
            </>
          ) : (
            <p className="empty">Aucune excuse pour le moment.</p>
          )}
        </div>
      )}
    </section>
  );
}
