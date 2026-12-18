import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/excuses", () => ({ pingDatabase: vi.fn() }));

import { pingDatabase } from "@/lib/excuses";
import { GET } from "./route";

const mockedPing = vi.mocked(pingDatabase);

describe("GET /api/health", () => {
  beforeEach(() => {
    mockedPing.mockReset();
  });

  it("renvoie 200 quand la base répond", async () => {
    mockedPing.mockResolvedValue(undefined);
    const response = await GET();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok", database: "ok" });
  });

  it("renvoie 503 sans fuite d'information quand la base ne répond pas", async () => {
    mockedPing.mockRejectedValue(new Error("connect ECONNREFUSED postgres://user:pass@host/db"));
    const response = await GET();
    expect(response.status).toBe(503);
    const body = await response.json();
    expect(body).toEqual({ status: "ko", database: "ko" });
    expect(JSON.stringify(body)).not.toContain("postgres://");
  });
});
