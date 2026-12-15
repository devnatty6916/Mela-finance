import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const prisma = new PrismaClient();

function hashPassword(pw) {
  return crypto.createHash("sha256").update(pw).digest("hex");
}

async function main() {
  const elena = await prisma.user.upsert({
    where: { email: "elena.rostova@sageledger.app" },
    update: {},
    create: {
      name: "Elena Rostova",
      email: "elena.rostova@sageledger.app",
      passwordHash: hashPassword("password123"),
      phone: "+1 (415) 890-3321",
      role: "User",
      status: "Active",
    },
  });

  await prisma.user.upsert({
    where: { email: "marcus.vance@sageledger.app" },
    update: {},
    create: {
      name: "Marcus Vance",
      email: "marcus.vance@sageledger.app",
      passwordHash: hashPassword("admin123"),
      role: "Admin",
      status: "Active",
    },
  });

  const existingTx = await prisma.transaction.count({ where: { userId: elena.id } });
  if (existingTx === 0) {
    await prisma.transaction.createMany({
      data: [
        { userId: elena.id, name: "Trader Joe's Market", category: "Groceries", date: "Dec 10, 2026", isoDate: "2026-12-10", method: "Amex Everyday •••• 9012", type: "expense", amount: 118.4, note: "Weekly produce and pantry essentials" },
        { userId: elena.id, name: "Atelier Design Retainer", category: "Freelance", date: "Dec 09, 2026", isoDate: "2026-12-09", method: "Direct Deposit", type: "income", amount: 1850.0, note: "December product design milestone" },
        { userId: elena.id, name: "Nori Ramen House", category: "Dining", date: "Dec 08, 2026", isoDate: "2026-12-08", method: "Apple Pay", type: "expense", amount: 46.2, note: "Dinner with Sam" },
        { userId: elena.id, name: "Pacific Gas & Electric", category: "Utilities", date: "Dec 06, 2026", isoDate: "2026-12-06", method: "Sapphire Checking •••• 4821", type: "expense", amount: 142.8, note: "Monthly electricity and gas bill" },
        { userId: elena.id, name: "Northstar Payroll Deposit", category: "Salary", date: "Dec 01, 2026", isoDate: "2026-12-01", method: "Direct Deposit", type: "income", amount: 6600.0, note: "December 1st payroll" },
        { userId: elena.id, name: "Oakwood Residence Rent", category: "Housing", date: "Dec 01, 2026", isoDate: "2026-12-01", method: "Sapphire Checking •••• 4821", type: "expense", amount: 1590.0, note: "December apartment lease" },
      ],
    });
  }

  const existingBudget = await prisma.budget.count({ where: { userId: elena.id } });
  if (existingBudget === 0) {
    await prisma.budget.create({
      data: {
        userId: elena.id,
        month: "December 2026",
        totalLimit: 5200,
        categories: [
          { id: "housing", name: "Housing", spent: 1590, limit: 1590 },
          { id: "dining", name: "Dining Out", spent: 552, limit: 600 },
          { id: "groceries", name: "Groceries", spent: 684, limit: 900 },
          { id: "utilities", name: "Utilities & Tech", spent: 310, limit: 500 },
        ],
      },
    });
  }

  const existingGoals = await prisma.goal.count({ where: { userId: elena.id } });
  if (existingGoals === 0) {
    await prisma.goal.create({
      data: {
        userId: elena.id,
        name: "Emergency Reserve",
        targetDate: "Aug 31, 2027",
        saved: 11250,
        target: 15000,
        contributions: {
          create: [
            { amount: 750, note: "Monthly auto-transfer", date: "Dec 05, 2026" },
            { amount: 750, note: "Monthly auto-transfer", date: "Nov 05, 2026" },
          ],
        },
      },
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
