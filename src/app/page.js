"use client";

import Link from "next/link";
import {
  Plus,
  Wallet,
  ArrowDown,
  ArrowUp,
  PiggyBank,
  ArrowRight,
  ShoppingBag,
  Banknote,
  Utensils,
  Zap,
  Landmark,
  Home,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import IncomeExpenseChart from "@/components/dashboard/IncomeExpenseChart";
import ExpenseBreakdownChart from "@/components/dashboard/ExpenseBreakdownChart";
import WelcomeGreeting from "@/components/dashboard/WelcomeGreeting";
import { SUMMARY_CARDS, RECENT_TRANSACTIONS } from "@/data/dashboardData";
import { useCurrency } from "@/lib/currency";

const CARD_ICONS = {
  wallet: Wallet,
  arrowDown: ArrowDown,
  arrowUp: ArrowUp,
  savings: PiggyBank,
};

const TX_ICONS = {
  shopping: ShoppingBag,
  payments: Banknote,
  dining: Utensils,
  utilities: Zap,
  bank: Landmark,
  home: Home,
};

export default function DashboardPage() {
  const { symbol } = useCurrency();
  const fmt = (val) => val.replace(/\$/g, symbol);

  return (
    <AppShell pageTitle="Dashboard">
      {/* Welcome Header */}
      <section className="flex items-end justify-between gap-md">
        <WelcomeGreeting />
      </section>

      {/* Top Row: 2x2 Summary Cards (5 cols) + Income vs. Expenses Chart (7 cols) */}
      <section aria-label="Financial summary and cash flow" className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch">
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-md items-stretch">
        {SUMMARY_CARDS.map((card) => {
          const Icon = CARD_ICONS[card.icon];
          if (card.variant === "yellow") {
            return (
              <article
                key={card.id}
                className="bg-pale-yellow text-charcoal rounded-card p-xl flex flex-col justify-between gap-md shadow-[0_2px_12px_rgba(27,27,30,0.04)] h-full"
              >
                <div className="flex flex-col items-start gap-xs">
                  <span className="font-metric text-metric-lg text-charcoal tabular-nums">
                    {fmt(card.amount)}
                  </span>
                  <span className="font-label text-label-md px-sm py-xs rounded-full bg-charcoal text-light-surface tabular-nums">
                    {card.badge}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-sm pt-sm">
                  <h2 className="font-title text-title-md text-charcoal">{card.title}</h2>
                  <span className="w-16 h-16 rounded-button bg-charcoal/10 flex items-center justify-center text-charcoal shrink-0">
                    <Icon className="w-8 h-8" />
                  </span>
                </div>
              </article>
            );
          }

          if (card.variant === "savings") {
            return (
              <article
                key={card.id}
                className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-xl flex flex-col justify-between gap-md shadow-[0_2px_12px_rgba(27,27,30,0.04)] h-full"
              >
                <div className="flex flex-col items-start gap-xs">
                  <span className="font-metric text-metric-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {fmt(card.amount)}
                  </span>
                  <span className="font-label text-label-md px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container tabular-nums">
                    {card.badge}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-sm pt-sm">
                  <h2 className="font-title text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {card.title}
                  </h2>
                  <span className="w-16 h-16 rounded-button bg-light-primary-container dark:bg-dark-primary-container flex items-center justify-center text-light-on-primary-container dark:text-dark-on-primary-container shrink-0">
                    <Icon className="w-8 h-8" />
                  </span>
                </div>
              </article>
            );
          }

          const isIncome = card.variant === "income";
          return (
            <article
              key={card.id}
              className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-xl flex flex-col justify-between gap-md shadow-[0_2px_12px_rgba(27,27,30,0.04)] h-full"
            >
              <div className="flex flex-col items-start gap-xs">
                <span className="font-metric text-metric-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {fmt(card.amount)}
                </span>
                <span
                  className={`font-label text-label-md px-sm py-xs rounded-full tabular-nums ${
                    isIncome
                      ? "bg-light-success-soft text-light-success dark:bg-dark-success-soft dark:text-dark-success"
                      : "bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  }`}
                >
                  {card.badge}
                </span>
              </div>
              <div className="flex items-end justify-between gap-sm pt-sm">
                <h2 className="font-title text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {card.title}
                </h2>
                <span
                  className={`w-16 h-16 rounded-button flex items-center justify-center shrink-0 ${
                    isIncome
                      ? "bg-light-success-soft dark:bg-dark-success-soft text-light-success dark:text-dark-success"
                      : "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
                  }`}
                >
                  <Icon className="w-8 h-8" />
                </span>
              </div>
            </article>
          );
        })}
        </div>
        <IncomeExpenseChart />
      </section>

      {/* Bottom Row: Expense Breakdown (4 cols) + Recent Transactions (5 cols) + Monthly Summary (3 cols) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch">
        <ExpenseBreakdownChart />

        {/* Recent Transactions (5 cols) */}
        <article className="lg:col-span-5 bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-xl flex flex-col gap-lg shadow-[0_2px_12px_rgba(27,27,30,0.04)]">
          <header className="flex items-center justify-between gap-md">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Recent Transactions
            </h2>
            <Link
              href="/transactions"
              className="inline-flex items-center gap-xs px-md py-sm rounded-button border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low transition duration-state-change"
            >
              <span className="font-label text-label-md">View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </header>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <th scope="col" className="py-md pr-md font-label text-label-md">
                    Transaction
                  </th>
                  <th scope="col" className="py-md px-md font-label text-label-md">
                    Category
                  </th>
                  <th scope="col" className="py-md px-md font-label text-label-md">
                    Date
                  </th>
                  <th scope="col" className="py-md pl-md text-left font-label text-label-md">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {RECENT_TRANSACTIONS.map((tx) => {
                  const Icon = TX_ICONS[tx.icon];
                  const isIncome = tx.type === "income";
                  return (
                    <tr
                      key={tx.id}
                      className="hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low transition duration-state-change"
                    >
                      <td className="py-md pr-md">
                        <div className="flex items-center gap-md">
                          <span
                            className={`w-8 h-8 rounded-button flex items-center justify-center ${
                              isIncome
                                ? "bg-light-success-soft dark:bg-dark-success-soft text-light-success dark:text-dark-success"
                                : "bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface"
                            }`}
                          >
                            <Icon className="w-[18px] h-[18px]" />
                          </span>
                          <span className="font-body text-body-md font-medium text-light-on-surface dark:text-dark-on-surface">
                            {tx.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-md px-md">
                        <span
                          className={`font-label text-label-md px-sm py-xs rounded-full ${
                            isIncome
                              ? "bg-light-success-soft dark:bg-dark-success-soft text-light-success dark:text-dark-success"
                              : "bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface"
                          }`}
                        >
                          {tx.category}
                        </span>
                      </td>
                      <td className="py-md px-md">
                        <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                          {tx.date}
                        </span>
                      </td>
                      <td className="py-md pl-md text-left">
                        <span
                          className={`font-body text-body-md font-semibold tabular-nums ${
                            isIncome
                              ? "text-light-success dark:text-dark-success"
                              : "text-light-on-surface dark:text-dark-on-surface"
                          }`}
                        >
                          {fmt(tx.amount)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </article>

        {/* Monthly Financial Summary (3 cols) */}
        <article className="lg:col-span-3 bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-xl flex flex-col justify-between gap-lg shadow-[0_2px_12px_rgba(27,27,30,0.04)]">
          <header>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Monthly Summary
            </h2>
          </header>

          <div className="flex flex-col gap-md">
            <div className="flex items-center justify-between p-lg rounded-button bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant">
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Monthly Income
              </span>
              <span className="font-title text-title-md font-bold text-light-success dark:text-dark-success tabular-nums">
                +{symbol}8,450.00
              </span>
            </div>
            <div className="flex items-center justify-between p-lg rounded-button bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant">
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Monthly Expenses
              </span>
              <span className="font-title text-title-md font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                -{symbol}4,185.40
              </span>
            </div>
            <div className="flex items-center justify-between p-lg rounded-button bg-charcoal text-light-surface">
              <span className="font-body text-body-md">Net Difference</span>
              <span className="font-title text-title-md font-bold tabular-nums">
                +{symbol}4,264.60
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-md border-t border-light-outline-variant dark:border-dark-outline-variant">
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              vs. Previous Month
            </span>
            <span className="font-label text-label-lg px-md py-xs rounded-full bg-light-success-soft text-light-success dark:bg-dark-success-soft dark:text-dark-success tabular-nums">
              +8.4% net gain
            </span>
          </div>
        </article>
      </section>
    </AppShell>
  );
}
