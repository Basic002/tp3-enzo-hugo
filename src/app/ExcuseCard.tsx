import { CATEGORIE_LABELS } from "@/lib/categories";
import type { Excuse } from "@/lib/excuses";
import { formatAuteur } from "@/lib/format";
import VoteButton from "./VoteButton";

/** Une excuse avec sa catégorie, son auteur et son bouton de vote. `rank` est optionnel (Top 10). */
export default function ExcuseCard({ excuse, rank }: Readonly<{ excuse: Excuse; rank?: number }>) {
  return (
    <article className="excuse">
      {rank !== undefined && <span className="rank">#{rank}</span>}
      <div style={{ flex: 1 }}>
        <p className="excuse-text">{excuse.texte}</p>
        <p className="excuse-meta">
          <span className="badge">{CATEGORIE_LABELS[excuse.categorie]}</span> par{" "}
          {formatAuteur(excuse.auteur)}
        </p>
      </div>
      <VoteButton id={excuse.id} votes={excuse.votes} />
    </article>
  );
}
