import { NextRequest, NextResponse } from "next/server";
import { searchNearbyPharmacies } from "@/lib/pharmacies/googlePlaces";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const lat = Number(params.get("lat"));
  const lng = Number(params.get("lng"));
  const q = params.get("q") || "farmacia drogaria";

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return NextResponse.json({ pharmacies: [] });
  }

  return NextResponse.json({ pharmacies: await searchNearbyPharmacies(lat, lng, q) });
}
