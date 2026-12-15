import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const budget = await prisma.budget.findFirst({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ budget });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { totalLimit, categories, month } = await request.json();
    const existing = await prisma.budget.findFirst({
      orderBy: { createdAt: "desc" },
    });

    if (existing) {
      const updated = await prisma.budget.update({
        where: { id: existing.id },
        data: {
          totalLimit: totalLimit !== undefined ? Number(totalLimit) : existing.totalLimit,
          categories: categories || existing.categories,
          month: month || existing.month,
        },
      });
      return NextResponse.json({ budget: updated });
    }

    const user = await prisma.user.findFirst();
    if (!user) {
      return NextResponse.json({ error: "No user found." }, { status: 404 });
    }

    const created = await prisma.budget.create({
      data: {
        userId: user.id,
        month: month || "December 2026",
        totalLimit: Number(totalLimit) || 5200,
        categories: categories || [],
      },
    });
    return NextResponse.json({ budget: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
