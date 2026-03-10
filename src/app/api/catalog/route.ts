import { NextResponse } from "next/server";
import { PRODUCT_CATALOG } from "@/lib/product-catalog";
import type { Niche } from "@/types";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const niche = searchParams.get("niche") as Niche | null;

  const products = niche
    ? PRODUCT_CATALOG.filter((p) => p.niche === niche)
    : PRODUCT_CATALOG;

  return NextResponse.json(products);
}
