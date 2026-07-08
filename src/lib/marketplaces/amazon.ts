import { convertToAffiliateUrl } from "@/lib/affiliate/router";
import { productImage } from "@/lib/normalize";
import { Offer } from "@/lib/types";

export async function searchAmazon(query: string, productId = "prod_tiras"): Promise<Offer[]> {
  const originalUrl = `https://www.amazon.com.br/s?k=${encodeURIComponent(query)}`;
  const affiliate = await convertToAffiliateUrl(originalUrl, "amazon");

  return [
    {
      id: `amazon-${Buffer.from(query).toString("base64url").slice(0, 10)}`,
      productId,
      marketplace: "amazon",
      title: `${query} na Amazon`,
      price: query.toLowerCase().includes("sensor") ? 319.9 : 74.9,
      imageUrl: productImage("Amazon", "#e8eef8"),
      originalUrl,
      affiliateUrl: affiliate.isAffiliate ? affiliate.affiliateUrl : null,
      sellerName: "Amazon oficial/parceiros",
      rating: 4.4,
      shippingInfo: "Adapter preparado para API oficial atual",
      isAffiliate: affiliate.isAffiliate,
      conversionMethod: affiliate.conversionMethod,
      active: true,
      lastCheckedAt: new Date().toISOString(),
    },
  ];
}
