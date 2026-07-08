import { productImage } from "@/lib/normalize";
import { Offer } from "@/lib/types";

export async function searchMercadoLivre(query: string, productId = "prod_glicosimetro"): Promise<Offer[]> {
  return [
    {
      id: `ml-${Buffer.from(query).toString("base64url").slice(0, 10)}`,
      productId,
      marketplace: "mercadolivre",
      title: `${query} no Mercado Livre`,
      price: query.toLowerCase().includes("sensor") ? 304.9 : 59.9,
      imageUrl: productImage("Mercado Livre", "#f1eadf"),
      originalUrl: `https://lista.mercadolivre.com.br/${encodeURIComponent(query)}`,
      affiliateUrl: null,
      sellerName: "Mercado Livre",
      rating: 4.5,
      shippingInfo: "Fallback manual de afiliado disponivel no admin",
      isAffiliate: false,
      conversionMethod: "manual-affiliate-fallback-ready",
      active: true,
      lastCheckedAt: new Date().toISOString(),
    },
  ];
}
