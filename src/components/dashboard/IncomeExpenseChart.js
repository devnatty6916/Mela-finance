"use client";

import { useState } from "react";
import { PERIOD_CHART_DATA } from "@/data/dashboardData";
import { useCurrency } from "@/lib/currency";

const X_COORDS = [60, 180, 300, 420, 540, 650];

export default function IncomeExpenseChart() {
  const { symbol } = useCurrency();
  const [period, setPeriod] = useState("monthly");
  const [tooltip, setTooltip] = useState(null);

  const data = PERIOD_CHART_DATA[period];
  const maxVal = Math.max(...data.income) * 1.15;
  const toY = (v) => Math.round(170 - (v / maxVal) * 145);

  const incomePath = `M ${data.income.map((v, i) => `${X_COORDS[i]},${toY(v)}`).join(" L ")}`;
  const expensePath = `M ${data.expense.map((v, i) => `${X_COORDS[i]},${toY(v)}`).join(" L ")}`;

  return (
    <article className="lg:col-span-7 bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-xl shadow-[0_2px_12px_rgba(27,27,30,0.04)]">
      <header className="flex items-center justify-between gap-md">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Income vs. Expenses
          </h2>
        </div>

        <div className="flex items-center gap-xs bg-light-surface-container-low dark:bg-dark-surface-container-low p-1 rounded-button border border-light-outline-variant dark:border-dark-outline-variant">
          {["weekly", "monthly", "yearly"].map((key) => {
            const active = period === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPeriod(key)}
                className={`px-md py-1 rounded-sm text-[11px] capitalize transition duration-state-change ${
                  active
                    ? "bg-charcoal text-light-surface dark:bg-dark-primary dark:text-dark-on-primary"
                    : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>
      </header>

      {/* Legend & Hover Tooltip */}
      <div className="flex items-center gap-xl min-h-[28px]">
        <div className="flex items-center gap-sm">
          <span className="w-3 h-3 rounded-full bg-light-primary dark:bg-dark-primary" />
          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
            Income
          </span>
        </div>
        <div className="flex items-center gap-sm">
          <span className="w-3 h-3 rounded-full bg-lavender" />
          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
            Expenses
          </span>
        </div>
        {tooltip && (
          <div className="ml-auto px-md py-xs rounded-button bg-charcoal text-light-surface text-label-md tabular-nums">
            {tooltip}
          </div>
        )}
      </div>

      {/* SVG Line Chart */}
      <div className="relative w-full flex-1 min-h-[260px]">
        <svg
          viewBox="0 0 680 220"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible"
          role="img"
          aria-label="Income versus expenses line chart"
        >
          {/* Grid lines */}
          <g
            stroke="currentColor"
            className="text-light-outline-variant dark:text-dark-outline-variant"
            strokeDasharray="4 4"
            strokeWidth="1"
          >
            <line x1="44" y1="20" x2="660" y2="20" />
            <line x1="44" y1="70" x2="660" y2="70" />
            <line x1="44" y1="120" x2="660" y2="120" />
            <line x1="44" y1="170" x2="660" y2="170" />
          </g>

          {/* Y-axis labels */}
          <g
            fill="currentColor"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant text-[11px] font-label tabular-nums"
          >
            <text x="0" y="24">{data.yLabels[0].replace("$", symbol)}</text>
            <text x="0" y="74">{data.yLabels[1].replace("$", symbol)}</text>
            <text x="0" y="124">{data.yLabels[2].replace("$", symbol)}</text>
            <text x="0" y="174">{data.yLabels[3].replace("$", symbol)}</text>
          </g>

          {/* Income Line */}
          <path
            d={incomePath}
            fill="none"
            stroke="#334532"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Expenses Line */}
          <path
            d={expensePath}
            fill="none"
            stroke="#B2AEF8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Interactive Points */}
          <g>
            {data.income.map((inc, i) => {
              const exp = data.expense[i];
              const tip = `${data.labels[i]}: Income ${symbol}${inc.toLocaleString()} · Expenses ${symbol}${exp.toLocaleString()}`;
              return (
                <g key={data.labels[i]}>
                  <circle
                    cx={X_COORDS[i]}
                    cy={toY(inc)}
                    r="5"
                    fill="#334532"
                    className="cursor-pointer"
                    onMouseEnter={() => setTooltip(tip)}
                    onMouseLeave={() => setTooltip(null)}
                  />
                  <circle
                    cx={X_COORDS[i]}
                    cy={toY(exp)}
                    r="5"
                    fill="#B2AEF8"
                    className="cursor-pointer"
                    onMouseEnter={() => setTooltip(tip)}
                    onMouseLeave={() => setTooltip(null)}
                  />
                </g>
              );
            })}
          </g>

          {/* X-axis labels */}
          <g
            fill="currentColor"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant text-[11px] font-label"
          >
            {data.labels.map((lbl, i) => (
              <text key={lbl} x={X_COORDS[i] - 10} y="205">
                {lbl}
              </text>
            ))}
          </g>
        </svg>
      </div>
    </article>
  );
}
