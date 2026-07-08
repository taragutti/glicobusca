import { NextRequest, NextResponse } from "next/server";
import { searchShopee } from "@/lib/marketplaces/shopee";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") || "sensor freestyle libre";
  return NextResponse.json({ marketplace: "shopee", offers: await searchShopee(q) });
}
