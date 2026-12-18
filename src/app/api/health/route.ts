import { NextResponse } from "next/server";
import { pingDatabase } from "@/lib/excuses";

export const dynamic = "force-dynamic";

/** F7 : point de santé. Ne renvoie jamais de détail sur l'erreur de la base. */
export async function GET() {
  try {
    await pingDatabase();
    return NextResponse.json({ status: "ok", database: "ok" });
  } catch {
    // Volontairement rien de plus : ni message de la base, ni chaîne de connexion.
    return NextResponse.json({ status: "ko", database: "ko" }, { status: 503 });
  }
}
