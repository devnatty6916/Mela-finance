import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const category = searchParams.get("category");
    const q = searchParams.get("q");

    const where = {};
    if (type && type !== "all") where.type = type;
    if (category && category !== "all") where.category = category;
    if (q) {
      where.OR = [
        { name: { contains: q, mode: "insensitive" } },
        { category: { contains: q, mode: "insensitive" } },
      ];
    }

    const transactions = await prisma.transaction.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ transactions });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { userId, name, category, date, isoDate, method, type, amount, note } = body;

    if (!name || !amount || Number(amount) <= 0) {
      return NextResponse.json(
        { error: "Valid transaction name and positive amount are required." },
        { status: 400 }
      );
    }

    const targetUser = userId
      ? await prisma.user.findUnique({ where: { id: userId } })
      : await prisma.user.findFirst();

    if (!targetUser) {
      return NextResponse.json({ error: "No user found." }, { status: 404 });
    }

    const created = await prisma.transaction.create({
      data: {
        userId: targetUser.id,
        name,
        category: category || "Groceries",
        date: date || "Dec 15, 2026",
        isoDate: isoDate || "2026-12-15",
        method: method || "Sapphire Checking •••• 4821",
        type: type || "expense",
        amount: Number(amount),
        note: note || null,
      },
    });

    return NextResponse.json({ transaction: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
