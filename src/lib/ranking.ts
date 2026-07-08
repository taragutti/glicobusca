import { Offer, SearchIntent } from "@/lib/types";

const marketplacePriority: Record<string, number> = {
  shopee: 18,
  amazon: 10,
  mercadolivre: 8,
  "farmacia-online": 7,
  manual: 5,
};

export function rankOffers(offers: Offer[], intent: SearchIntent) {
  const prices = offers.map((offer) => offer.price).filter((price): price is number => price !== null);
  const lowest = prices.length ? Math.min(...prices) : 0;

  return offers
    .map((offer) => {
      const title = offer.title.toLowerCase();
      const termScore = intent.terms.reduce((score, term) => score + (title.includes(term) ? 3 : 0), 0);
      const priceScore = offer.price && lowest ? Math.max(0, 16 - (offer.price / lowest - 1) * 8) : 2;
      const score =
        termScore +
        priceScore +
        (marketplacePriority[offer.marketplace] ?? 0) +
        (offer.isAffiliate ? 8 : 0) +
        (offer.imageUrl ? 5 : 0) +
        (offer.rating ? offer.rating : 0) +
        (offer.shippingInfo ? 3 : 0) +
        (offer.validatedManual ? 4 : 0);

      return { ...offer, score: Math.round(score * 10) / 10 };
    })
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
}
