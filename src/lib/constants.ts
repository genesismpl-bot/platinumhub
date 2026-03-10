import type { Niche, Platform, AffiliateNetwork } from "@/types";

export const NICHES: { value: Niche; label: string; color: string }[] = [
  { value: "health", label: "Health", color: "bg-green-500" },
  { value: "wealth", label: "Wealth", color: "bg-amber-500" },
  { value: "spiritual", label: "Spiritual / Manifestation", color: "bg-purple-500" },
];

export const PLATFORMS: { value: Platform; label: string; icon: string }[] = [
  { value: "pinterest", label: "Pinterest", icon: "📌" },
  { value: "reddit", label: "Reddit", icon: "🔗" },
];

export const NETWORKS: { value: AffiliateNetwork; label: string }[] = [
  { value: "digistore", label: "Digistore24" },
  { value: "clickbank", label: "ClickBank" },
];

export function getNicheLabel(niche: Niche): string {
  return NICHES.find((n) => n.value === niche)?.label ?? niche;
}

export function getNicheColor(niche: Niche): string {
  return NICHES.find((n) => n.value === niche)?.color ?? "bg-gray-500";
}
