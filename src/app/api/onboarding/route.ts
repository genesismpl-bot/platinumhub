import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const setting = await prisma.setting.findUnique({
    where: { key: "onboarding_completed" },
  });

  return NextResponse.json({
    completed: setting?.value === "true",
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { completed } = body as { completed: boolean };

  await prisma.setting.upsert({
    where: { key: "onboarding_completed" },
    update: { value: completed ? "true" : "false" },
    create: { key: "onboarding_completed", value: completed ? "true" : "false" },
  });

  return NextResponse.json({ ok: true, completed });
}
