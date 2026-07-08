import { parseSearchIntent } from "@/lib/ai/intentParser";
import { searchAmazon } from "@/lib/marketplaces/amazon";
import { searchManualOffers } from "@/lib/marketplaces/manual";
import { searchMercadoLivre } from "@/lib/marketplaces/mercadolivre";
import { searchShopee } from "@/lib/marketplaces/shopee";
import { products } from "@/lib/mockData";
import { searchNearbyPharmacies } from "@/lib/pharmacies/googlePlaces";
import { rankOffers } from "@/lib/ranking";

export async function runSearch(q: string, lat?: number, lng?: number) {
  const intent = parseSearchIntent(q);
  const product = products.find((item) => item.name === intent.detectedProduct) ?? products[0];

  const [manual, shopee, amazon, mercadoLivre, pharmacies] = await Promise.all([
    searchManualOffers(q),
    searchShopee(product.name, product.id),
    searchAmazon(product.name, product.id),
    searchMercadoLivre(product.name, product.id),
    searchNearbyPharmacies(lat, lng, `${product.name} farmacia drogaria`),
  ]);

  const onlineOffers = rankOffers([...manual, ...shopee, ...amazon, ...mercadoLivre], intent);

  return {
    intent,
    product,
    answer:
      pharmacies.length > 0
        ? `Encontrei ofertas online para ${product.name} e farmacias proximas para voce consultar disponibilidade.`
        : `Encontrei ofertas online para ${product.name}. Para ver farmacias proximas, permita a localizacao do navegador.`,
    offers: onlineOffers,
    pharmacies,
    disclaimer:
      "Este site compara produtos e locais de venda. Nao confirma estoque fisico e nao substitui orientacao medica.",
  };
}
