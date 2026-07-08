import { NextRequest, NextResponse } from "next/server";
import { offers, products } from "@/lib/mockData";

function isAuthorized(request: NextRequest) {
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured) return true;
  return request.headers.get("x-admin-password") === configured;
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Senha invalida." }, { status: 401 });
  }

  return NextResponse.json({
    products,
    offers,
    marketplaces: [
      { name: "Shopee", active: true, priority: 1, integration: "Shopee Affiliate/Open API preparada" },
      { name: "Amazon", active: false, priority: 2, integration: "API oficial atual preparada" },
      { name: "Mercado Livre", active: false, priority: 3, integration: "Fallback manual habilitado" },
      { name: "Farmacias online", active: true, priority: 4, integration: "Cadastro manual/parcerias futuras" },
    ],
    recentSearches: [
      { query: "sensor freestyle libre perto de mim", city: "Localizacao do navegador", createdAt: new Date().toISOString() },
      { query: "tiras de glicemia barato online", city: null, createdAt: new Date().toISOString() },
    ],
  });
}
