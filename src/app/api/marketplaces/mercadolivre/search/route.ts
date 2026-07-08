import { NextRequest, NextResponse } from "next/server";
import { searchMercadoLivre } from "@/lib/marketplaces/mercadolivre";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") || "sensor freestyle libre";
  return NextResponse.json({ marketplace: "mercadolivre", offers: await searchMercadoLivre(q) });
}
