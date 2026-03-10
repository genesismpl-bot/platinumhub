import type { Niche, Platform } from "@/types";

interface ProductInfo {
  id: string;
  name: string;
  niche: Niche;
  commission: number | null;
}

interface TemplateInfo {
  id: string;
  name: string;
  niche: Niche;
  platform: Platform;
}

export interface RotationResult {
  productId: string;
  productName: string;
  platform: Platform;
  templateId: string;
  templateName: string;
  niche: Niche;
}

/**
 * Get the day-of-year number for a given date (1-366)
 */
function dayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

/**
 * Deterministic rotation: given a list of products and templates,
 * pick today's product, platform, and template based on the date.
 *
 * - Alternates Pinterest/Reddit each day
 * - Cycles through products round-robin
 * - Cycles through templates for the selected niche+platform combo
 */
export function getRotation(
  products: ProductInfo[],
  templates: TemplateInfo[],
  date: Date = new Date(),
  recentTemplateIds: string[] = []
): RotationResult | null {
  if (products.length === 0) return null;

  const day = dayOfYear(date);

  // Alternate platform by day
  const platform: Platform = day % 2 === 0 ? "pinterest" : "reddit";

  // Cycle through products
  const productIndex = day % products.length;
  const product = products[productIndex];

  // Get templates for this product's niche + platform
  const matchingTemplates = templates.filter(
    (t) => t.niche === product.niche && t.platform === platform
  );

  if (matchingTemplates.length === 0) return null;

  // Pick a template, avoiding recently used ones if possible
  let templateIndex = day % matchingTemplates.length;
  const available = matchingTemplates.filter(
    (t) => !recentTemplateIds.includes(t.id)
  );

  let template: TemplateInfo;
  if (available.length > 0) {
    template = available[day % available.length];
  } else {
    template = matchingTemplates[templateIndex];
  }

  return {
    productId: product.id,
    productName: product.name,
    platform,
    templateId: template.id,
    templateName: template.name,
    niche: product.niche,
  };
}

/**
 * Calculate motivation stats from user's products
 */
export function calculateMotivation(products: ProductInfo[]): {
  avgCommission: number;
  salesPerMonth: number;
  salesPerDay: number;
} {
  const productsWithCommission = products.filter((p) => p.commission && p.commission > 0);
  if (productsWithCommission.length === 0) {
    return { avgCommission: 0, salesPerMonth: 0, salesPerDay: 0 };
  }

  const avgCommission =
    productsWithCommission.reduce((sum, p) => sum + (p.commission ?? 0), 0) /
    productsWithCommission.length;

  const salesPerDay = avgCommission > 0 ? Math.ceil(50 / avgCommission) : 0;
  const salesPerMonth = salesPerDay * 30;

  return {
    avgCommission: Math.round(avgCommission * 100) / 100,
    salesPerMonth,
    salesPerDay,
  };
}
