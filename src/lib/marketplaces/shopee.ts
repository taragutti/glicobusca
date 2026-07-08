import { convertToAffiliateUrl } from "@/lib/affiliate/router";
import { productImage } from "@/lib/normalize";
import { Offer } from "@/lib/types";

export async function searchShopee(query: string, productId = "prod_libre"): Promise<Offer[]> {
  const originalUrl = `https://shopee.com.br/search?keyword=${encodeURIComponent(query)}`;
  const affiliate = await convertToAffiliateUrl(originalUrl, "shopee");

  return [
    {
      id: `shopee-${Buffer.from(query).toString("base64url").slice(0, 10)}`,
      productId,
      marketplace: "shopee",
      title: `${query} na Shopee`,
      price: query.toLowerCase().includes("libre") ? 289.9 : 39.9,
      imageUrl: productImage("Shopee", "#d6f5ee"),
      originalUrl,
      affiliateUrl: affiliate.affiliateUrl,
      sellerName: "Shopee Affiliate/Open API",
      rating: 4.7,
      shippingInfo: "Resultados via adapter preparado",
      isAffiliate: affiliate.isAffiliate,
      conversionMethod: affiliate.conversionMethod,
      active: true,
      lastCheckedAt: new Date().toISOString(),
    },
  ];
}
