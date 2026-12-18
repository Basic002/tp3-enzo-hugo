import { NextResponse } from "next/server";
import { voteForExcuse } from "@/lib/excuses";

// Plus grand entier acceptable pour la colonne SERIAL (INTEGER 32 bits).
const MAX_ID = 2_147_483_647;

/** F3 : ajoute un vote. 400 si l'identifiant est invalide, 404 si l'excuse n'existe pas. */
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: rawId } = await params;

  if (!/^\d+$/.test(rawId) || Number(rawId) < 1 || Number(rawId) > MAX_ID) {
    return NextResponse.json({ message: "Identifiant invalide." }, { status: 400 });
  }

  try {
    const votes = await voteForExcuse(Number(rawId));
    if (votes === null) {
      return NextResponse.json({ message: "Excuse introuvable." }, { status: 404 });
    }
    return NextResponse.json({ votes });
  } catch (error) {
    console.error("Échec du vote", error);
    return NextResponse.json({ message: "Erreur interne." }, { status: 500 });
  }
}
