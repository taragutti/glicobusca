import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { products, offers } from "@/lib/mockData";
import { formatMoney } from "@/lib/normalize";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const productOffers = offers.filter((offer) => offer.productId === product.id);

  return (
    <main className="min-h-screen bg-[#f7faf9] px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-semibold text-[#166a5b]">GlicoBusca</Link>
        <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div>
            <p className="text-sm font-medium text-[#53616d]">{product.category}</p>
            <h1 className="mt-2 text-4xl font-semibold">{product.name}</h1>
            <p className="mt-4 max-w-3xl text-[#53616d]">{product.description}</p>
            <div className="mt-6 rounded-lg border border-[#d6dfdc] bg-white p-5">
              <h2 className="text-xl font-semibold">Ofertas online</h2>
              <div className="mt-4 grid gap-3">
                {productOffers.map((offer) => (
                  <article key={offer.id} className="grid gap-4 rounded-lg border border-[#edf1ef] p-3 md:grid-cols-[120px_1fr_auto] md:items-center">
                    <Image src={offer.imageUrl} alt="" width={160} height={100} className="h-24 w-full rounded-md object-cover" unoptimized />
                    <div>
                      <h3 className="font-semibold">{offer.title}</h3>
                      <p className="mt-1 text-sm text-[#53616d]">{offer.marketplace} · {offer.sellerName}</p>
                    </div>
                    <div className="text-left md:text-right">
                      <p className="text-lg font-semibold">{formatMoney(offer.price)}</p>
                      <a href={offer.affiliateUrl || offer.originalUrl} className="mt-2 inline-block text-sm font-semibold text-[#166a5b]">Ver oferta</a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
          <aside className="rounded-lg border border-[#d6dfdc] bg-white p-6">
            <ShieldAlert className="text-[#925f22]" />
            <h2 className="mt-4 text-xl font-semibold">Aviso de segurança</h2>
            <p className="mt-3 text-sm text-[#53616d]">
              O GlicoBusca compara links e locais de venda. Nao diagnostica, nao recomenda tratamento, nao sugere doses e nao interpreta glicemia.
            </p>
            <div className="mt-6 rounded-md bg-[#fff7df] p-4 text-sm text-[#725c1d]">
              Em farmacias fisicas, consulte estoque e preco diretamente com o estabelecimento.
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
