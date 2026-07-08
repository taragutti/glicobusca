"use client";

import { useState } from "react";
import Link from "next/link";
import { Database, KeyRound, LinkIcon, Store, ToggleRight } from "lucide-react";

type Overview = {
  products: { id: string; name: string; category: string }[];
  offers: { id: string; title: string; marketplace: string; isAffiliate: boolean; active: boolean }[];
  marketplaces: { name: string; active: boolean; priority: number; integration: string }[];
  recentSearches: { query: string; city: string | null; createdAt: string }[];
};

export function AdminClient() {
  const [password, setPassword] = useState("");
  const [overview, setOverview] = useState<Overview | null>(null);
  const [error, setError] = useState("");

  async function load() {
    setError("");
    const response = await fetch("/api/admin/overview", { headers: { "x-admin-password": password } });
    const json = await response.json();
    if (!response.ok) {
      setError(json.error || "Nao foi possivel entrar.");
      return;
    }
    setOverview(json);
  }

  return (
    <main className="min-h-screen bg-[#f7faf9] px-5 py-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex items-center justify-between border-b border-[#d6dfdc] pb-5">
          <Link href="/" className="text-xl font-semibold">GlicoBusca</Link>
          <span className="rounded-md bg-[#fff7df] px-3 py-2 text-sm text-[#725c1d]">Painel protegido por ADMIN_PASSWORD</span>
        </header>

        {!overview ? (
          <section className="mt-8 max-w-md rounded-lg border border-[#d6dfdc] bg-white p-6">
            <KeyRound />
            <h1 className="mt-4 text-2xl font-semibold">Entrar no admin</h1>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="ADMIN_PASSWORD"
              className="mt-5 min-h-11 w-full rounded-md border border-[#c9d6d2] px-3 outline-none"
            />
            {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
            <button onClick={load} className="mt-4 min-h-11 rounded-md bg-[#166a5b] px-5 font-semibold text-white">Acessar</button>
          </section>
        ) : (
          <section className="mt-8 grid gap-5 lg:grid-cols-2">
            <Panel title="Produtos cadastrados" icon={<Database size={20} />}>
              {overview.products.map((product) => (
                <div key={product.id} className="flex justify-between border-b border-[#edf1ef] py-3 text-sm">
                  <span>{product.name}</span>
                  <span className="text-[#53616d]">{product.category}</span>
                </div>
              ))}
            </Panel>
            <Panel title="Ofertas manuais e links" icon={<LinkIcon size={20} />}>
              {overview.offers.map((offer) => (
                <div key={offer.id} className="flex justify-between gap-4 border-b border-[#edf1ef] py-3 text-sm">
                  <span>{offer.title}</span>
                  <span className="text-[#53616d]">{offer.marketplace} · {offer.isAffiliate ? "afiliado" : "comum"}</span>
                </div>
              ))}
            </Panel>
            <Panel title="Marketplaces" icon={<ToggleRight size={20} />}>
              {overview.marketplaces.map((item) => (
                <div key={item.name} className="border-b border-[#edf1ef] py-3 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">{item.name}</span>
                    <span>{item.active ? "ativo" : "inativo"}</span>
                  </div>
                  <p className="mt-1 text-[#53616d]">{item.integration}</p>
                </div>
              ))}
            </Panel>
            <Panel title="Buscas recentes" icon={<Store size={20} />}>
              {overview.recentSearches.map((search) => (
                <div key={`${search.query}-${search.createdAt}`} className="border-b border-[#edf1ef] py-3 text-sm">
                  <p>{search.query}</p>
                  <p className="mt-1 text-[#53616d]">{search.city || "Sem cidade"} · {new Date(search.createdAt).toLocaleString("pt-BR")}</p>
                </div>
              ))}
            </Panel>
          </section>
        )}
      </div>
    </main>
  );
}

function Panel({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <article className="rounded-lg border border-[#d6dfdc] bg-white p-5">
      <h2 className="flex items-center gap-2 text-lg font-semibold">{icon}{title}</h2>
      <div className="mt-4">{children}</div>
    </article>
  );
}
