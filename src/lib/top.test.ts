import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", () => ({ query: vi.fn() }));

import { query } from "./db";

// `listTopExcuses` n'existe pas encore dans le projet de départ : l'import dynamique
// évite une erreur de compilation TypeScript. Une fois la fonction écrite, vous pouvez
// le remplacer par `import { listTopExcuses } from "./excuses";`.
async function listTopExcuses(): Promise<unknown[]> {
  const loaded = (await import("./excuses")) as unknown as {
    listTopExcuses: () => Promise<unknown[]>;
  };
  return loaded.listTopExcuses();
}

const mockedQuery = vi.mocked(query);

/** Récupère le SQL envoyé à la base, en minuscules et sur une seule ligne. */
function sentSql(): string {
  return String(mockedQuery.mock.calls[0][0]).replace(/\s+/g, " ").toLowerCase();
}

// Bonus F4 : retirez le `.skip` une fois `listTopExcuses` écrite dans src/lib/excuses.ts.
describe.skip("listTopExcuses (F4)", () => {
  beforeEach(() => {
    mockedQuery.mockReset();
    mockedQuery.mockResolvedValue([]);
  });

  it("trie par votes décroissants, puis par date croissante, puis par id croissant", async () => {
    await listTopExcuses();
    expect(sentSql()).toContain("order by votes desc, created_at asc, id asc");
  });

  it("limite le résultat à 10 excuses", async () => {
    await listTopExcuses();
    expect(sentSql()).toMatch(/limit 10\b/);
  });

  it("renvoie les lignes lues en base", async () => {
    const rows = [{ id: 4, texte: "Une excuse", votes: 15 }];
    mockedQuery.mockResolvedValue(rows);
    expect(await listTopExcuses()).toEqual(rows);
  });
});
