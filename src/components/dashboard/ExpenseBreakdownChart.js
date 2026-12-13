"use client";

import { EXPENSE_BREAKDOWN } from "@/data/dashboardData";
import { useCurrency } from "@/lib/currency";

export default function ExpenseBreakdownChart() {
  const { symbol } = useCurrency();
  return (
    <article className="lg:col-span-4 bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col justify-between gap-lg shadow-[0_2px_12px_rgba(27,27,30,0.04)]">
      <header>
        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Expense Breakdown
        </h2>
      </header>

      {/* Doughnut SVG */}
      <div className="relative flex-1 flex items-center justify-center py-sm">
        <svg
          viewBox="0 0 200 200"
          className="w-56 h-56"
          role="img"
          aria-label="Expense breakdown doughnut chart"
        >
          <circle
            cx="100"
            cy="100"
            r="72"
            fill="none"
            stroke="currentColor"
            className="text-light-surface-container dark:text-dark-surface-container"
            strokeWidth="24"
          />
          {EXPENSE_BREAKDOWN.map((item) => (
            <circle
              key={item.label}
              cx="100"
              cy="100"
              r="72"
              fill="none"
              stroke={item.color}
              strokeWidth="24"
              strokeDasharray={item.dashArray}
              strokeDashoffset={item.dashOffset}
              strokeLinecap="round"
              transform="rotate(-90 100 100)"
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Total Spent
          </span>
          <span className="font-metric text-metric-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {symbol}4,185
          </span>
        </div>
      </div>

      {/* Category Legend */}
      <div className="grid grid-cols-2 gap-md">
        {EXPENSE_BREAKDOWN.map((item) => (
          <div key={item.label} className="flex items-center justify-start gap-sm">
            <div className="flex items-center gap-xs">
              <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.dotClass}`} />
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                {item.label}
              </span>
            </div>
            <span className="font-label text-label-md font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {item.percent}%
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}
