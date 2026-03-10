import type { CatalogProduct } from "@/types";

function calcSales(price: number, commissionPercent: number): { commissionAmount: number; salesForFiftyPerDay: number } {
  const commissionAmount = Math.round(price * (commissionPercent / 100) * 100) / 100;
  const salesForFiftyPerDay = Math.ceil(50 / commissionAmount);
  return { commissionAmount, salesForFiftyPerDay };
}

function product(
  name: string,
  niche: CatalogProduct["niche"],
  network: CatalogProduct["affiliateNetwork"],
  link: string,
  description: string,
  price: number,
  commissionPercent: number
): CatalogProduct {
  const { commissionAmount, salesForFiftyPerDay } = calcSales(price, commissionPercent);
  return { name, niche, affiliateNetwork: network, affiliateLink: link, description, price, commissionPercent, commissionAmount, salesForFiftyPerDay };
}

export const PRODUCT_CATALOG: CatalogProduct[] = [
  // ── Health Niche ──────────────────────────────────────────────
  product(
    "NeuroPure",
    "health", "clickbank",
    "https://www.clickbank.net/neuropure?affiliate={AFFILIATE_ID}",
    "Advanced cognitive support formula that helps improve focus, memory, and mental clarity using natural nootropic ingredients.",
    49, 70
  ),
  product(
    "GutRenew Pro",
    "health", "digistore",
    "https://www.digistore24.com/redir/gutrenew?affiliate={AFFILIATE_ID}",
    "Probiotic gut health system that restores digestive balance, reduces bloating, and boosts energy levels naturally.",
    39, 60
  ),
  product(
    "MetaBoost Connection",
    "health", "clickbank",
    "https://www.clickbank.net/metaboost?affiliate={AFFILIATE_ID}",
    "Metabolism-boosting program combining superfoods and targeted exercises for natural weight management over 40.",
    29, 75
  ),
  product(
    "Joint Genesis",
    "health", "clickbank",
    "https://www.clickbank.net/jointgenesis?affiliate={AFFILIATE_ID}",
    "Doctor-formulated joint support supplement that targets the root cause of age-related joint decay.",
    59, 65
  ),
  product(
    "SleepSync Method",
    "health", "digistore",
    "https://www.digistore24.com/redir/sleepsync?affiliate={AFFILIATE_ID}",
    "Natural sleep optimization system using sound frequency technology and relaxation techniques for deeper rest.",
    34, 70
  ),
  product(
    "Vision Clarity Pro",
    "health", "clickbank",
    "https://www.clickbank.net/visionclarity?affiliate={AFFILIATE_ID}",
    "Eye health supplement combining 12 research-backed nutrients to support clear, sharp vision naturally.",
    69, 60
  ),

  // ── Wealth Niche ──────────────────────────────────────────────
  product(
    "Auto Income System",
    "wealth", "clickbank",
    "https://www.clickbank.net/autoincome?affiliate={AFFILIATE_ID}",
    "Step-by-step system for building automated income streams using simple online tools. No tech skills needed.",
    39, 75
  ),
  product(
    "Daily Profit Blueprint",
    "wealth", "digistore",
    "https://www.digistore24.com/redir/dailyprofit?affiliate={AFFILIATE_ID}",
    "Beginner-friendly blueprint for earning daily commissions through proven affiliate marketing strategies.",
    27, 65
  ),
  product(
    "Side Hustle Accelerator",
    "wealth", "clickbank",
    "https://www.clickbank.net/sidehustle?affiliate={AFFILIATE_ID}",
    "Comprehensive course teaching 5 proven side income methods that can be started with zero upfront investment.",
    47, 70
  ),
  product(
    "Passive Cash Code",
    "wealth", "digistore",
    "https://www.digistore24.com/redir/passivecash?affiliate={AFFILIATE_ID}",
    "Learn the exact method used to generate $100+/day in passive income using free traffic sources.",
    37, 75
  ),
  product(
    "Freedom Funnel System",
    "wealth", "clickbank",
    "https://www.clickbank.net/freedomfunnel?affiliate={AFFILIATE_ID}",
    "Done-for-you sales funnel templates that convert cold traffic into paying customers on autopilot.",
    97, 50
  ),
  product(
    "Digital ATM Method",
    "wealth", "digistore",
    "https://www.digistore24.com/redir/digitalatm?affiliate={AFFILIATE_ID}",
    "Simple 3-step method to earn daily commissions by promoting digital products to targeted audiences.",
    19, 80
  ),

  // ── Spiritual / Manifestation Niche ───────────────────────────
  product(
    "Divine Wealth Code",
    "spiritual", "clickbank",
    "https://www.clickbank.net/divinewealthcode?affiliate={AFFILIATE_ID}",
    "Ancient sound frequency program that activates your wealth DNA using sacred audio tracks and meditation.",
    37, 75
  ),
  product(
    "Angel Number Abundance",
    "spiritual", "digistore",
    "https://www.digistore24.com/redir/angelnumber?affiliate={AFFILIATE_ID}",
    "Discover how angel number sequences can unlock abundance, love, and spiritual alignment in your life.",
    29, 70
  ),
  product(
    "Manifestation Magic",
    "spiritual", "clickbank",
    "https://www.clickbank.net/manifestmagic?affiliate={AFFILIATE_ID}",
    "Powerful audio tracks with embedded brainwave frequencies designed to reprogram your subconscious for abundance.",
    47, 65
  ),
  product(
    "Soul Purpose Awakening",
    "spiritual", "digistore",
    "https://www.digistore24.com/redir/soulpurpose?affiliate={AFFILIATE_ID}",
    "Guided spiritual journey that helps you discover your true calling and align with your highest self.",
    33, 70
  ),
  product(
    "Chakra Wealth Activation",
    "spiritual", "clickbank",
    "https://www.clickbank.net/chakrawealth?affiliate={AFFILIATE_ID}",
    "7-step chakra balancing system that removes energy blocks preventing financial and spiritual abundance.",
    39, 70
  ),
  product(
    "Third Eye Awakening",
    "spiritual", "digistore",
    "https://www.digistore24.com/redir/thirdeye?affiliate={AFFILIATE_ID}",
    "Complete program to safely open and develop your third eye for enhanced intuition and spiritual clarity.",
    27, 75
  ),
];

export function getCatalogByNiche(niche: CatalogProduct["niche"]): CatalogProduct[] {
  return PRODUCT_CATALOG.filter((p) => p.niche === niche);
}
