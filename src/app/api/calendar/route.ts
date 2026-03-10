import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const month = searchParams.get("month"); // YYYY-MM

  if (!month || !/^\d{4}-\d{2}$/.test(month)) {
    return NextResponse.json({ error: "Month required in YYYY-MM format" }, { status: 400 });
  }

  const [yearStr, monthStr] = month.split("-");
  const year = parseInt(yearStr, 10);
  const monthNum = parseInt(monthStr, 10) - 1; // 0-indexed

  const startDate = new Date(year, monthNum, 1);
  const endDate = new Date(year, monthNum + 1, 1);

  const posts = await prisma.post.findMany({
    where: {
      createdAt: {
        gte: startDate,
        lt: endDate,
      },
    },
    include: {
      product: { select: { name: true, affiliateLink: true } },
    },
    orderBy: { createdAt: "asc" },
  });

  // Enrich posts with image filenames
  const imageIds = posts.map((p) => p.imageId).filter(Boolean) as string[];
  const images = imageIds.length > 0
    ? await prisma.image.findMany({ where: { id: { in: imageIds } } })
    : [];
  const imageMap = new Map(images.map((i) => [i.id, i.filename]));

  const enrichedPosts = posts.map((p) => ({
    ...p,
    imageFilename: p.imageId ? imageMap.get(p.imageId) ?? null : null,
  }));

  return NextResponse.json(enrichedPosts);
}
