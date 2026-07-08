import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  ["Sensor FreeStyle Libre", "sensor-freestyle-libre", "sensor de glicose", "FreeStyle"],
  ["Sensor FreeStyle Libre 2", "sensor-freestyle-libre-2", "sensor de glicose", "FreeStyle"],
  ["Tiras de glicemia", "tiras-de-glicemia", "tiras", null],
  ["Lancetas", "lancetas", "lancetas", null],
  ["Glicosímetro", "glicosimetro", "glicosimetro", null],
  ["Agulhas para caneta de insulina", "agulhas-para-caneta-de-insulina", "agulhas", null],
  ["Adesivo protetor para sensor", "adesivo-protetor-para-sensor", "acessorios", null],
  ["Bolsa térmica para insulina", "bolsa-termica-para-insulina", "acessorios", null],
];

async function main() {
  for (const [name, slug, category, brand] of products) {
    await prisma.product.upsert({
      where: { slug },
      update: {},
      create: {
        name,
        slug,
        category,
        brand,
        keywords: JSON.stringify([name, category]),
        normalizedTerms: JSON.stringify([slug.replaceAll("-", " "), category]),
        description: `${name} para comparacao comercial de ofertas e locais de venda.`,
        isMedicalDevice: category !== "acessorios",
      },
    });
  }

  await prisma.affiliateAccount.upsert({
    where: { marketplace_trackingId: { marketplace: "shopee", trackingId: "glicobusca" } },
    update: { active: true },
    create: { marketplace: "shopee", trackingId: "glicobusca", active: true },
  });
}

main().finally(async () => {
  await prisma.$disconnect();
});
