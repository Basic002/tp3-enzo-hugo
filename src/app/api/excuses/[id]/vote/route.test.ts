import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/excuses", () => ({ voteForExcuse: vi.fn() }));

import { voteForExcuse } from "@/lib/excuses";
import { POST } from "./route";

const mockedVote = vi.mocked(voteForExcuse);

function call(id: string) {
  return POST(new Request("http://localhost/api/excuses/x/vote", { method: "POST" }), {
    params: Promise.resolve({ id }),
  });
}

describe("POST /api/excuses/[id]/vote", () => {
  beforeEach(() => {
    mockedVote.mockReset();
  });

  it("renvoie le nouveau score", async () => {
    mockedVote.mockResolvedValue(13);
    const response = await call("42");
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ votes: 13 });
    expect(mockedVote).toHaveBeenCalledWith(42);
  });

  it("renvoie 404 si l'excuse n'existe pas", async () => {
    mockedVote.mockResolvedValue(null);
    expect((await call("999")).status).toBe(404);
  });

  it.each(["abc", "1.5", "-3", "0", "", "99999999999"])(
    "renvoie 400 pour l'identifiant %j sans toucher à la base",
    async (id) => {
      expect((await call(id)).status).toBe(400);
      expect(mockedVote).not.toHaveBeenCalled();
    },
  );

  it("renvoie 500 sans détail si la base échoue", async () => {
    mockedVote.mockRejectedValue(new Error("secret postgres://user:pass@host/db"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const response = await call("1");
    expect(response.status).toBe(500);
    expect(JSON.stringify(await response.json())).not.toContain("postgres://");
  });
});
