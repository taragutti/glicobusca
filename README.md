# GlicoBusca

Buscador/comparador comercial para sensores de glicose, tiras, lancetas, glicosimetros, agulhas para caneta de insulina e acessorios relacionados.

O projeto nao e um app medico: nao diagnostica, nao recomenda tratamento, nao sugere dose, nao interpreta glicemia e nao substitui orientacao profissional.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma 7
- Adapters preparados para Shopee, Amazon, Mercado Livre, ofertas manuais e Google Places

## Como rodar

```bash
npm install
npm run build
npm run start -- -p 3001
```

Para desenvolvimento:

```bash
npm run dev
```

Se o macOS mostrar limite de arquivos abertos no watcher, use o modo de producao local acima.

## Variaveis

Copie `.env.example` para `.env` quando for configurar chaves reais.

`DATABASE_URL` pode ficar vazio para a primeira navegacao mockada. Para Prisma local, use:

```bash
DATABASE_URL="file:./dev.db"
```

## Prisma

```bash
npm run prisma:generate
npm run prisma:push
npm run seed
```

## Rotas principais

- `/` home com campo unico de busca
- `/buscar?q=...` resultados interpretados
- `/produto/[slug]` pagina neutra do produto
- `/levar-anuncio` tela para levar oferta ate uma farmacia
- `/admin` painel basico protegido por `ADMIN_PASSWORD`

## APIs

- `GET /api/search?q=...&lat=...&lng=...`
- `GET /api/marketplaces/shopee/search?q=...`
- `GET /api/marketplaces/amazon/search?q=...`
- `GET /api/marketplaces/mercadolivre/search?q=...`
- `GET /api/pharmacies/nearby?lat=...&lng=...&q=...`
- `POST /api/affiliate/convert`
- `POST /api/click`

## Regras de produto

- Sem scraping agressivo
- Sem coleta de dados medicos sensiveis
- Sem pedido de glicemia, diagnostico, laudo ou CPF
- Sem prometer tratamento
- Sem afirmar estoque em farmacia fisica
- Links afiliados sempre identificados
