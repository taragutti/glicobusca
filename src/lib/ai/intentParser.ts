import { products } from "@/lib/mockData";
import { normalizeText } from "@/lib/normalize";
import { SearchIntent } from "@/lib/types";

const localWords = ["perto", "proxima", "proximo", "farmacia", "drogaria", "local"];
const onlineWords = ["online", "shopee", "amazon", "mercado livre", "barato", "preco", "comprar"];

export function parseSearchIntent(query: string): SearchIntent {
  const normalizedQuery = normalizeText(query || "");
  const matched =
    products
      .map((product) => {
        const score = product.normalizedTerms.reduce(
          (total, term) => total + (normalizedQuery.includes(term) ? 4 : 0),
          0,
        );
        const keywordScore = product.keywords.reduce(
          (total, keyword) => total + (normalizedQuery.includes(normalizeText(keyword)) ? 2 : 0),
          0,
        );
        return { product, score: score + keywordScore };
      })
      .sort((a, b) => b.score - a.score)[0]?.product ?? products[0];

  const wantsLocal = localWords.some((word) => normalizedQuery.includes(word));
  const explicitOnline = onlineWords.some((word) => normalizedQuery.includes(word));

  return {
    originalQuery: query,
    normalizedQuery,
    detectedProduct: matched.name,
    detectedCategory: matched.category,
    intent: normalizedQuery.includes("preco") ? "comparar" : "comprar",
    wantsLocal,
    wantsOnline: explicitOnline || !wantsLocal || normalizedQuery.includes("sensor"),
    terms: normalizedQuery.split(" ").filter(Boolean),
  };
}
