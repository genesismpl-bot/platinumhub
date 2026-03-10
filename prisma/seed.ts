import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Sample products across all niches
  await prisma.product.createMany({
    data: [
      {
        name: "Divine Wealth Code",
        niche: "spiritual",
        affiliateNetwork: "clickbank",
        affiliateLink: "https://example.com/divine-wealth-code",
        description: "A spiritual wealth activation program using ancient manifestation frequencies",
        price: 37,
        commission: 75,
      },
      {
        name: "Angel Number Abundance",
        niche: "spiritual",
        affiliateNetwork: "digistore",
        affiliateLink: "https://example.com/angel-abundance",
        description: "Decode angel number messages to unlock your abundance potential",
        price: 29,
        commission: 70,
      },
      {
        name: "Auto Income System",
        niche: "wealth",
        affiliateNetwork: "clickbank",
        affiliateLink: "https://example.com/auto-income",
        description: "Automated daily payout system using a proprietary online method",
        price: 39,
        commission: 75,
      },
      {
        name: "Daily Profit Blueprint",
        niche: "wealth",
        affiliateNetwork: "digistore",
        affiliateLink: "https://example.com/daily-profit",
        description: "Step-by-step blueprint for generating daily online income",
        price: 27,
        commission: 65,
      },
      {
        name: "NeuroPure",
        niche: "health",
        affiliateNetwork: "clickbank",
        affiliateLink: "https://example.com/neuropure",
        description: "Natural brain health supplement for focus, memory, and mental clarity",
        price: 49,
        commission: 70,
      },
      {
        name: "GutRenew Pro",
        niche: "health",
        affiliateNetwork: "digistore",
        affiliateLink: "https://example.com/gutrenew",
        description: "Advanced gut health formula for digestion, energy, and immune support",
        price: 39,
        commission: 60,
      },
    ],
  });

  console.log("Seeded 6 sample products");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
