"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

/** Bouton « +1 » (F3) : appelle l'API puis rafraîchit la page. */
export default function VoteButton({ id, votes }: { id: number; votes: number }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  async function vote() {
    setError(null);
    const response = await fetch(`/api/excuses/${id}/vote`, { method: "POST" });
    if (!response.ok) {
      setError("Le vote a échoué.");
      return;
    }
    startTransition(() => router.refresh());
  }

  return (
    <div>
      <button type="button" className="vote-button" onClick={vote} disabled={pending}>
        {pending ? "Vote…" : error ? "Réessayer" : `+1 · ${votes}`}
      </button>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
