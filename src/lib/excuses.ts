import type { Categorie } from "./categories";
import { query } from "./db";
import type { ExcuseValide } from "./validation";

/** Une excuse telle qu'elle est lue en base. */
export interface Excuse {
  id: number;
  texte: string;
  categorie: Categorie;
  auteur: string | null;
  votes: number;
  created_at: Date;
}

const COLUMNS = "id, texte, categorie, auteur, votes, created_at";

/** F1 et F6 : liste des excuses, les plus récentes d'abord, filtrable par catégorie. */
export async function listExcuses(categorie?: Categorie): Promise<Excuse[]> {
  if (categorie) {
    return query<Excuse>(
      `SELECT ${COLUMNS} FROM excuse WHERE categorie = $1 ORDER BY created_at DESC, id DESC`,
      [categorie],
    );
  }
  return query<Excuse>(`SELECT ${COLUMNS} FROM excuse ORDER BY created_at DESC, id DESC`);
}

/** F2 : enregistre une excuse déjà validée. */
export async function createExcuse(excuse: ExcuseValide): Promise<Excuse> {
  const rows = await query<Excuse>(
    `INSERT INTO excuse (texte, categorie, auteur) VALUES ($1, $2, $3) RETURNING ${COLUMNS}`,
    [excuse.texte, excuse.categorie, excuse.auteur],
  );
  return rows[0];
}

/**
 * F3 : ajoute un vote. L'incrément est fait dans la requête SQL pour ne perdre
 * aucun vote en cas de clics simultanés.
 * Retourne le nouveau score, ou `null` si l'excuse n'existe pas.
 */
export async function voteForExcuse(id: number): Promise<number | null> {
  const rows = await query<{ votes: number }>(
    "UPDATE excuse SET votes = votes + 1 WHERE id = $1 RETURNING votes",
    [id],
  );
  return rows.length > 0 ? rows[0].votes : null;
}

/** F5 : une excuse tirée au hasard par la base, ou `null` si la table est vide. */
export async function getRandomExcuse(): Promise<Excuse | null> {
  const rows = await query<Excuse>(`SELECT ${COLUMNS} FROM excuse ORDER BY random() LIMIT 1`);
  let excuse: Excuse | null = null;
  excuse = rows[0] ?? null;
  return excuse;
}

/** F7 : vérifie que la base répond. */
export async function pingDatabase(): Promise<void> {
  await query("SELECT 1");
}
