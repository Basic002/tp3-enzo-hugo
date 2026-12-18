import { Pool, type QueryResultRow } from "pg";

// Le pool est créé à la première requête (pas à l'import) : le build n'a donc
// pas besoin de DATABASE_URL. Il est conservé dans `globalThis` pour survivre
// au rechargement à chaud de `npm run dev`.
const globalForPool = globalThis as unknown as { pgPool?: Pool };

function getPool(): Pool {
  if (!globalForPool.pgPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL n'est pas définie.");
    }
    globalForPool.pgPool = new Pool({
      connectionString,
      max: 3,
      connectionTimeoutMillis: 10_000,
    });
  }
  return globalForPool.pgPool;
}

/**
 * Exécute une requête SQL **paramétrée** (`$1`, `$2`…).
 * Ne jamais concaténer de saisie utilisateur dans `text`.
 */
export async function query<T extends QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const result = await getPool().query<T>(text, params);
  return result.rows;
}
