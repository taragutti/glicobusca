import { offers, products } from "@/lib/mockData";
import { normalizeText } from "@/lib/normalize";
import { Offer } from "@/lib/types";

export async function searchManualOffers(query: string): Promise<Offer[]> {
  const normalized = normalizeText(query);
  const productMatches = products.filter((product) =>
    [product.name, product.category, ...product.keywords, ...product.normalizedTerms]
      .map(normalizeText)
      .some((term) => normalized.includes(term) || term.includes(normalized)),
  );
  const ids = new Set(productMatches.map((product) => product.id));

  if (!ids.size) return offers.filter((offer) => offer.active);
  return offers.filter((offer) => offer.active && ids.has(offer.productId));
}
