import { NextRequest, NextResponse } from "next/server";
import { runSearch } from "@/lib/searchService";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const q = params.get("q") || "";
  const lat = params.get("lat") ? Number(params.get("lat")) : undefined;
  const lng = params.get("lng") ? Number(params.get("lng")) : undefined;

  if (!q.trim()) {
    return NextResponse.json({ error: "Informe uma busca." }, { status: 400 });
  }

  const result = await runSearch(q, lat, lng);
  return NextResponse.json(result);
}
