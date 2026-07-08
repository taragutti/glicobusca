import Link from "next/link";
import { Search, ShieldCheck } from "lucide-react";

const quickSearches = [
  "Sensor FreeStyle Libre",
  "Tiras de glicemia",
  "Lancetas",
  "Glicosímetro",
  "Agulhas para caneta de insulina",
  "Adesivo protetor para sensor",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7faf9]">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-5 py-10">
        <nav className="mb-14 flex items-center justify-between">
          <Link href="/" className="text-xl font-semibold text-[#17212b]">
            GlicoBusca
          </Link>
          <Link
            href="/admin"
            className="rounded-md border border-[#cfd9d4] px-4 py-2 text-sm font-medium text-[#43525f]"
          >
            Admin
          </Link>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-md bg-[#e5f2d9] px-3 py-2 text-sm font-medium text-[#31432d]">
              <ShieldCheck size={16} />
              Buscador comercial, sem orientacao medica
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-tight text-[#17212b] md:text-6xl">
              Busque sensores, insumos e farmácias em um só lugar
            </h1>
            <form action="/buscar" className="mt-10 max-w-3xl">
              <div className="flex flex-col gap-3 rounded-lg border border-[#c9d6d2] bg-white p-3 shadow-sm md:flex-row">
                <label className="sr-only" htmlFor="q">
                  Busca
                </label>
                <input
                  id="q"
                  name="q"
                  required
                  placeholder="Ex: sensor FreeStyle Libre perto de mim"
                  className="min-h-14 flex-1 rounded-md px-4 text-lg outline-none"
                />
                <button className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-[#166a5b] px-6 font-semibold text-white">
                  <Search size={20} />
                  Buscar
                </button>
              </div>
            </form>

            <div className="mt-6 flex flex-wrap gap-2">
              {quickSearches.map((item) => (
                <Link
                  key={item}
                  href={`/buscar?q=${encodeURIComponent(item)}`}
                  className="rounded-md border border-[#d6dfdc] bg-white px-3 py-2 text-sm font-medium text-[#43525f]"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <aside className="rounded-lg border border-[#d6dfdc] bg-white p-6">
            <h2 className="text-lg font-semibold">Como o GlicoBusca responde</h2>
            <div className="mt-5 space-y-4 text-sm text-[#53616d]">
              <p>Interpreta o produto, compara ofertas online e prioriza Shopee na primeira versao.</p>
              <p>Quando voce permite localizacao, mostra farmacias proximas apenas para consulta.</p>
              <p className="rounded-md bg-[#fff7df] p-3 text-[#725c1d]">
                Este site compara produtos e locais de venda. Não substitui orientação médica.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
