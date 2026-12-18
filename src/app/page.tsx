import Link from "next/link";
import { CATEGORIES, CATEGORIE_LABELS, isCategorie } from "@/lib/categories";
import { listExcuses } from "@/lib/excuses";
import AjoutForm from "./AjoutForm";
import DrawExcuse from "./DrawExcuse";
import ExcuseCard from "./ExcuseCard";

// La page lit la base à chaque requête : elle ne doit pas être générée au build.
export const dynamic = "force-dynamic";

/** Page d'accueil : liste des excuses (F1), filtre par catégorie (F6), ajout (F2), tirage (F5). */
export default async function HomePage({
  searchParams,
}: Readonly<{
  searchParams: Promise<{ categorie?: string | string[] }>;
}>) {
  const { categorie: rawCategorie } = await searchParams;
  // Une catégorie inconnue (ou répétée) dans l'URL est ignorée : on affiche tout.
  const categorie = isCategorie(rawCategorie) ? rawCategorie : undefined;
  const excuses = await listExcuses(categorie);

  return (
    <>
      <h1>Les excuses du moment</h1>

      <DrawExcuse />
      <AjoutForm />

      <nav className="filters" aria-label="Filtrer par catégorie">
        <Link href="/" aria-current={!categorie}>
          Toutes
        </Link>
        {CATEGORIES.map((c) => (
          <Link key={c} href={`/?categorie=${c}`} aria-current={categorie === c}>
            {CATEGORIE_LABELS[c]}
          </Link>
        ))}
      </nav>

      {excuses.length === 0 ? (
        <p className="empty">Aucune excuse pour le moment. Soyez le premier à en déposer une !</p>
      ) : (
        excuses.map((excuse) => <ExcuseCard key={excuse.id} excuse={excuse} />)
      )}
    </>
  );
}
