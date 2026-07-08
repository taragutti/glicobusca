import { NextRequest, NextResponse } from "next/server";

const clickLog: unknown[] = [];

export async function POST(request: NextRequest) {
  const body = await request.json();
  const target = body.affiliateUrl || body.originalUrl;

  if (!target) {
    return NextResponse.json({ error: "Link de destino ausente." }, { status: 400 });
  }

  clickLog.push({
    offerId: body.offerId,
    productId: body.productId,
    marketplace: body.marketplace,
    originalUrl: body.originalUrl,
    affiliateUrl: body.affiliateUrl,
    isAffiliate: Boolean(body.isAffiliate),
    userCity: body.userCity,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.redirect(target, { status: 302 });
}

export async function GET() {
  return NextResponse.json({ clicks: clickLog.slice(-25).reverse() });
}
