import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const goals = await prisma.goal.findMany({
      include: { contributions: { orderBy: { createdAt: "desc" } } },
      orderBy: { createdAt: "asc" },
    });
    return NextResponse.json({ goals });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { name, target, targetDate } = await request.json();
    if (!name || !target || Number(target) <= 0) {
      return NextResponse.json(
        { error: "Valid goal name and positive target are required." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findFirst();
    if (!user) {
      return NextResponse.json({ error: "No user found." }, { status: 404 });
    }

    const goal = await prisma.goal.create({
      data: {
        userId: user.id,
        name,
        target: Number(target),
        targetDate: targetDate || "Dec 31, 2027",
      },
      include: { contributions: true },
    });
    return NextResponse.json({ goal }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
