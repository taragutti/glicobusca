import Link from "next/link";
import { QrCode } from "lucide-react";

export default async function CarryOfferPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; price?: string; marketplace?: string; url?: string }>;
}) {
  const params = await searchParams;
  const url = params.url || "https://glicobusca.local";
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(url)}`;

  return (
    <main className="min-h-screen bg-[#f7faf9] px-5 py-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-semibold text-[#166a5b]">GlicoBusca</Link>
        <section className="mt-8 rounded-lg border border-[#d6dfdc] bg-white p-6 md:p-8">
          <p className="text-sm font-medium text-[#53616d]">Leve este anúncio até a farmácia</p>
          <h1 className="mt-2 text-3xl font-semibold">{params.product || "Produto pesquisado"}</h1>
          <div className="mt-6 grid gap-5 md:grid-cols-[1fr_190px]">
            <div className="space-y-3 text-[#43525f]">
              <p><strong>Preço online encontrado:</strong> {params.price || "Consultar"}</p>
              <p><strong>Marketplace:</strong> {params.marketplace || "Oferta online"}</p>
              <p><strong>Data da consulta:</strong> {new Date().toLocaleDateString("pt-BR")}</p>
              <p className="rounded-md bg-[#eef4f2] p-4">
                Olá, encontrei esta oferta online. Vocês têm este produto disponível? Conseguem chegar neste preço?
              </p>
            </div>
            <div className="rounded-lg border border-[#d6dfdc] p-4 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qr} alt="QR code da oferta online" className="mx-auto h-[180px] w-[180px]" />
              <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold">
                <QrCode size={16} />
                Link da oferta
              </p>
            </div>
          </div>
          <a href={url} target="_blank" className="mt-6 inline-flex min-h-11 items-center rounded-md bg-[#166a5b] px-5 font-semibold text-white">
            Abrir oferta online
          </a>
        </section>
      </div>
    </main>
  );
}
