import { AffiliateResult } from "@/lib/types";

const activeEnv: Record<string, boolean> = {
  shopee: Boolean(process.env.SHOPEE_APP_ID && process.env.SHOPEE_SECRET),
  amazon: Boolean(process.env.AMAZON_ACCESS_KEY && process.env.AMAZON_SECRET_KEY),
  mercadolivre: Boolean(process.env.MERCADOLIVRE_CLIENT_ID),
};

export async function convertToAffiliateUrl(
  originalUrl: string,
  marketplace: string,
): Promise<AffiliateResult> {
  const normalizedMarketplace = marketplace.toLowerCase();

  if (normalizedMarketplace === "shopee") {
    const affiliateId = process.env.SHOPEE_AFFILIATE_ID || "glicobusca";
    const separator = originalUrl.includes("?") ? "&" : "?";
    return {
      originalUrl,
      affiliateUrl: `${originalUrl}${separator}af_siteid=${encodeURIComponent(affiliateId)}`,
      isAffiliate: true,
      marketplace,
      conversionMethod: activeEnv.shopee ? "shopee-open-api" : "mock-shopee-affiliate",
    };
  }

  if (normalizedMarketplace === "amazon" && process.env.AMAZON_PARTNER_TAG) {
    const url = new URL(originalUrl);
    url.searchParams.set("tag", process.env.AMAZON_PARTNER_TAG);
    return {
      originalUrl,
      affiliateUrl: url.toString(),
      isAffiliate: true,
      marketplace,
      conversionMethod: "amazon-official-api-partner-tag",
    };
  }

  return {
    originalUrl,
    affiliateUrl: originalUrl,
    isAffiliate: false,
    marketplace,
    conversionMethod:
      normalizedMarketplace === "mercadolivre"
        ? "manual-affiliate-fallback-required"
        : "common-link-no-active-integration",
  };
}
