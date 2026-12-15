import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request, { params }) {
  try {
    const { id } = await params;
    const { amount, note, date } = await request.json();
    const num = Number(amount);
    if (!num || num <= 0) {
      return NextResponse.json(
        { error: "Positive contribution amount is required." },
        { status: 400 }
      );
    }

    const goal = await prisma.goal.findUnique({ where: { id } });
    if (!goal) {
      return NextResponse.json({ error: "Goal not found." }, { status: 404 });
    }

    const nextSaved = Math.min(goal.target, goal.saved + num);
    const updated = await prisma.goal.update({
      where: { id },
      data: {
        saved: nextSaved,
        contributions: {
          create: {
            amount: num,
            note: note || "Manual contribution",
            date: date || "Dec 15, 2026",
          },
        },
      },
      include: { contributions: { orderBy: { createdAt: "desc" } } },
    });

    return NextResponse.json({ goal: updated }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
