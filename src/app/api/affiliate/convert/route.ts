import { NextRequest, NextResponse } from "next/server";
import { convertToAffiliateUrl } from "@/lib/affiliate/router";

export async function POST(request: NextRequest) {
  const body = await request.json();
  if (!body.originalUrl || !body.marketplace) {
    return NextResponse.json({ error: "originalUrl e marketplace sao obrigatorios." }, { status: 400 });
  }

  return NextResponse.json(await convertToAffiliateUrl(body.originalUrl, body.marketplace));
}
