import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { unlink } from "fs/promises";
import path from "path";

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const image = await prisma.image.findUnique({ where: { id } });
  if (!image) {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }

  // Delete file from disk
  const filePath = path.join(process.cwd(), "public", "uploads", image.filename);
  try {
    await unlink(filePath);
  } catch {
    // File may already be gone — continue with DB cleanup
  }

  // Delete DB record
  await prisma.image.delete({ where: { id } });

  return NextResponse.json({ ok: true });
}
