import type { Niche, Platform, Template } from "@/types";
import { healthPinterestTemplates } from "./pinterest/health";
import { wealthPinterestTemplates } from "./pinterest/wealth";
import { spiritualPinterestTemplates } from "./pinterest/spiritual";
import { healthRedditTemplates } from "./reddit/health";
import { wealthRedditTemplates } from "./reddit/wealth";
import { spiritualRedditTemplates } from "./reddit/spiritual";

const ALL_TEMPLATES: Template[] = [
  ...healthPinterestTemplates,
  ...wealthPinterestTemplates,
  ...spiritualPinterestTemplates,
  ...healthRedditTemplates,
  ...wealthRedditTemplates,
  ...spiritualRedditTemplates,
];

export function getTemplates(niche: Niche, platform: Platform): Template[] {
  return ALL_TEMPLATES.filter((t) => t.niche === niche && t.platform === platform);
}

export function getTemplateById(id: string): Template | undefined {
  return ALL_TEMPLATES.find((t) => t.id === id);
}

export function getAllTemplates(): Template[] {
  return ALL_TEMPLATES;
}
