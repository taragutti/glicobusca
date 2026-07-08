import { NextRequest, NextResponse } from "next/server";
import { searchAmazon } from "@/lib/marketplaces/amazon";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") || "sensor freestyle libre";
  return NextResponse.json({ marketplace: "amazon", offers: await searchAmazon(q) });
}
