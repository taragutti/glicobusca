export type Marketplace =
  | "shopee"
  | "amazon"
  | "mercadolivre"
  | "farmacia-online"
  | "manual";

export type SearchIntent = {
  originalQuery: string;
  normalizedQuery: string;
  detectedProduct: string;
  detectedCategory: string;
  intent: "comprar" | "comparar" | "consultar";
  wantsLocal: boolean;
  wantsOnline: boolean;
  terms: string[];
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  brand: string | null;
  keywords: string[];
  normalizedTerms: string[];
  description: string;
  isMedicalDevice: boolean;
};

export type Offer = {
  id: string;
  productId: string;
  marketplace: Marketplace;
  title: string;
  price: number | null;
  imageUrl: string;
  originalUrl: string;
  affiliateUrl: string | null;
  sellerName: string;
  rating: number | null;
  shippingInfo: string | null;
  isAffiliate: boolean;
  conversionMethod: string;
  active: boolean;
  validatedManual?: boolean;
  lastCheckedAt: string;
  score?: number;
};

export type Pharmacy = {
  id: string;
  googlePlaceId?: string;
  name: string;
  address: string;
  phone?: string;
  rating?: number;
  lat: number;
  lng: number;
  mapsUrl: string;
  city?: string;
  state?: string;
  distanceKm?: number;
};

export type AffiliateResult = {
  originalUrl: string;
  affiliateUrl: string;
  isAffiliate: boolean;
  marketplace: string;
  conversionMethod: string;
};
