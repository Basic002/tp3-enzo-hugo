import { NextResponse } from "next/server";
import { getRandomExcuse } from "@/lib/excuses";

export const dynamic = "force-dynamic";

/** F5 : tire une excuse au hasard (`{ excuse: null }` s'il n'y en a aucune). */
export async function GET() {
  try {
    const excuse = await getRandomExcuse();
    return NextResponse.json({ excuse });
  } catch (error) {
    console.error("Échec du tirage d'une excuse", error);
    return NextResponse.json({ message: "Erreur interne." }, { status: 500 });
  }
}
