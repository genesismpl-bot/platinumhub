import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const platform = searchParams.get("platform");
  const niche = searchParams.get("niche");

  const posts = await prisma.post.findMany({
    where: {
      ...(platform ? { platform } : {}),
      ...(niche ? { niche } : {}),
    },
    include: {
      product: { select: { name: true, affiliateLink: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  // Enrich with image filenames
  const imageIds = posts.map((p) => p.imageId).filter(Boolean) as string[];
  const images = imageIds.length
    ? await prisma.image.findMany({ where: { id: { in: imageIds } } })
    : [];
  const imageMap = new Map(images.map((i) => [i.id, i.filename]));

  const enriched = posts.map((p) => ({
    ...p,
    imageFilename: p.imageId ? imageMap.get(p.imageId) ?? null : null,
  }));

  return NextResponse.json(enriched);
}

export async function POST(req: Request) {
  const body = await req.json();

  const post = await prisma.post.create({
    data: {
      productId: body.productId,
      platform: body.platform,
      niche: body.niche,
      templateId: body.templateId,
      aiEnhanced: body.aiEnhanced ?? false,
      pinTitle: body.pinTitle,
      pinDescription: body.pinDescription,
      pinHashtags: body.pinHashtags ? JSON.stringify(body.pinHashtags) : null,
      pinImagePrompt: body.pinImagePrompt,
      redditTitle: body.redditTitle,
      redditBody: body.redditBody,
      redditSubreddits: body.redditSubreddits ? JSON.stringify(body.redditSubreddits) : null,
      imageId: body.imageId ?? null,
    },
  });

  return NextResponse.json(post, { status: 201 });
}
