"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink, MapPin, Navigation, Search } from "lucide-react";
import { formatMoney } from "@/lib/normalize";
import { Offer, Pharmacy, Product, SearchIntent } from "@/lib/types";

type SearchResult = {
  intent: SearchIntent;
  product: Product;
  answer: string;
  offers: Offer[];
  pharmacies: Pharmacy[];
  disclaimer: string;
};

const filters = ["Shopee", "Amazon", "Mercado Livre", "Farmácias online", "Menor preço", "Com afiliado", "Mais relevante"];

export function ResultsClient({ query }: { query: string }) {
  const [data, setData] = useState<SearchResult | null>(null);
  const [activeFilter, setActiveFilter] = useState("Mais relevante");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load(lat?: number, lng?: number) {
      const params = new URLSearchParams({ q: query || "sensor freestyle libre" });
      if (lat && lng) {
        params.set("lat", String(lat));
        params.set("lng", String(lng));
      }
      const response = await fetch(`/api/search?${params.toString()}`);
      const json = await response.json();
      if (!cancelled) {
        setData(json);
        setLoading(false);
      }
    }

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => load(position.coords.latitude, position.coords.longitude),
        () => load(),
        { timeout: 3500 },
      );
    } else {
      load();
    }

    return () => {
      cancelled = true;
    };
  }, [query]);

  const offers = useMemo(() => {
    if (!data) return [];
    let list = [...data.offers];
    if (activeFilter === "Shopee") list = list.filter((offer) => offer.marketplace === "shopee");
    if (activeFilter === "Amazon") list = list.filter((offer) => offer.marketplace === "amazon");
    if (activeFilter === "Mercado Livre") list = list.filter((offer) => offer.marketplace === "mercadolivre");
    if (activeFilter === "Farmácias online") list = list.filter((offer) => offer.marketplace === "farmacia-online");
    if (activeFilter === "Com afiliado") list = list.filter((offer) => offer.isAffiliate);
    if (activeFilter === "Menor preço") list.sort((a, b) => (a.price ?? 999999) - (b.price ?? 999999));
    return list;
  }, [activeFilter, data]);

  if (loading || !data) {
    return <main className="min-h-screen bg-[#f7faf9] p-8">Buscando ofertas e farmacias proximas...</main>;
  }

  return (
    <main className="min-h-screen bg-[#f7faf9] px-5 py-6">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 border-b border-[#d6dfdc] pb-6 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="text-xl font-semibold">
            GlicoBusca
          </Link>
          <form action="/buscar" className="flex max-w-xl flex-1 gap-2">
            <input name="q" defaultValue={query} className="min-h-11 flex-1 rounded-md border border-[#c9d6d2] bg-white px-3 outline-none" />
            <button className="inline-flex items-center gap-2 rounded-md bg-[#166a5b] px-4 font-semibold text-white">
              <Search size={18} />
              Buscar
            </button>
          </form>
        </header>

        <section className="grid gap-5 py-6 lg:grid-cols-[1fr_340px]">
          <div>
            <p className="text-sm font-medium text-[#53616d]">Resumo da busca interpretada</p>
            <h1 className="mt-2 text-3xl font-semibold text-[#17212b]">{data.product.name}</h1>
            <p className="mt-3 max-w-3xl text-[#53616d]">{data.answer}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <span className="rounded-md bg-white px-3 py-2">Categoria: {data.intent.detectedCategory}</span>
              <span className="rounded-md bg-white px-3 py-2">Busca local: {data.intent.wantsLocal ? "sim" : "opcional"}</span>
              <span className="rounded-md bg-white px-3 py-2">Busca online: {data.intent.wantsOnline ? "sim" : "nao"}</span>
            </div>
          </div>
          <div className="rounded-lg border border-[#d6dfdc] bg-white p-5 text-sm text-[#53616d]">{data.disclaimer}</div>
        </section>

        <div className="mb-5 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-md border px-3 py-2 text-sm font-medium ${
                activeFilter === filter ? "border-[#166a5b] bg-[#166a5b] text-white" : "border-[#d6dfdc] bg-white text-[#43525f]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <section>
          <h2 className="mb-4 text-2xl font-semibold">Ofertas online</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {offers.map((offer) => (
              <article key={offer.id} className="overflow-hidden rounded-lg border border-[#d6dfdc] bg-white">
                <Image src={offer.imageUrl} alt="" width={640} height={420} className="h-44 w-full object-cover" unoptimized />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md bg-[#eef4f2] px-2 py-1 text-xs font-semibold uppercase text-[#43525f]">{offer.marketplace}</span>
                    {offer.isAffiliate ? <span className="rounded-md bg-[#e5f2d9] px-2 py-1 text-xs font-semibold text-[#31432d]">Link afiliado</span> : null}
                  </div>
                  <h3 className="mt-3 min-h-14 text-lg font-semibold">{offer.title}</h3>
                  <p className="mt-2 text-2xl font-semibold">{formatMoney(offer.price)}</p>
                  <p className="mt-2 text-sm text-[#53616d]">{offer.sellerName} · {offer.shippingInfo}</p>
                  <div className="mt-5 grid gap-2">
                    <form method="post" action="/api/click">
                      <input type="hidden" name="offerId" value={offer.id} />
                    </form>
                    <button
                      onClick={() => {
                        const target = offer.affiliateUrl || offer.originalUrl;
                        fetch("/api/click", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify(offer),
                        }).finally(() => window.open(target, "_blank", "noopener,noreferrer"));
                      }}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#166a5b] px-4 font-semibold text-white"
                    >
                      <ExternalLink size={18} />
                      Ver oferta
                    </button>
                    <Link
                      href={`/levar-anuncio?offer=${encodeURIComponent(offer.id)}&product=${encodeURIComponent(data.product.name)}&price=${encodeURIComponent(formatMoney(offer.price))}&marketplace=${encodeURIComponent(offer.marketplace)}&url=${encodeURIComponent(offer.affiliateUrl || offer.originalUrl)}`}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#c9d6d2] px-4 font-semibold"
                    >
                      Comparar com farmácia próxima
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Farmácias próximas</h2>
          <p className="mt-2 max-w-4xl text-[#53616d]">
            Essas farmácias estão próximas de você. O site não confirma estoque ou preço físico. Ligue antes ou leve a oferta online para tentar negociar.
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {data.pharmacies.length ? data.pharmacies.map((pharmacy) => (
              <article key={pharmacy.id} className="rounded-lg border border-[#d6dfdc] bg-white p-5">
                <h3 className="font-semibold">{pharmacy.name}</h3>
                <p className="mt-2 text-sm text-[#53616d]">{pharmacy.address}</p>
                <p className="mt-2 text-sm text-[#53616d]">{pharmacy.distanceKm} km · avaliacao {pharmacy.rating ?? "n/d"}</p>
                <a href={pharmacy.mapsUrl} target="_blank" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#166a5b]">
                  <MapPin size={16} />
                  Abrir no Maps
                </a>
              </article>
            )) : (
              <div className="rounded-lg border border-[#d6dfdc] bg-white p-5 text-[#53616d] md:col-span-3">
                <Navigation className="mb-3" />
                Permita a localizacao no navegador para ver farmacias proximas para consultar disponibilidade.
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
