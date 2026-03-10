import { NextResponse } from "next/server";
import { getTemplates } from "@/lib/templates";
import type { Niche, Platform } from "@/types";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const niche = searchParams.get("niche") as Niche | null;
  const platform = searchParams.get("platform") as Platform | null;

  if (!niche || !platform) {
    return NextResponse.json({ error: "niche and platform are required" }, { status: 400 });
  }

  const templates = getTemplates(niche, platform).map((t) => ({
    id: t.id,
    name: t.name,
    description: t.description,
    niche: t.niche,
    platform: t.platform,
  }));

  return NextResponse.json(templates);
}
