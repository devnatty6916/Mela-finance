"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import SelectMenu from "@/components/ui/SelectMenu";
import { useCurrency } from "@/lib/currency";

const PERIOD_OPTIONS = ["Daily", "Weekly", "Monthly", "Yearly", "Custom Range"];

const HEATMAP_DAYS = Array.from({ length: 31 }, (_, i) => {
  const day = i + 1;
  const levels = [
    { bg: "bg-light-surface-container dark:bg-dark-surface-container", amount: 18 },
    { bg: "bg-sage-soft", amount: 54 },
    { bg: "bg-sage", amount: 112 },
    { bg: "bg-light-primary text-light-on-primary", amount: 185 },
  ];
  const level = levels[(day * 7) % 4];
  return { day, ...level };
});

export default function ReportsAnalyticsPage() {
  const { symbol } = useCurrency();
  const [period, setPeriod] = useState("Monthly");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [comparison, setComparison] = useState("Compare: Month vs. Month");
  const [hoverTip, setHoverTip] = useState(null);

  const showTip = (text, e) => {
    setHoverTip({ text, x: e.clientX, y: e.clientY });
  };
  const hideTip = () => setHoverTip(null);

  return (
    <AppShell pageTitle="Reports & Analytics">
      {/* Controls */}
      <section className="flex flex-col gap-lg">

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-md">
          <div className="flex items-center gap-xs bg-light-surface-container-low dark:bg-dark-surface-container-low p-1 rounded-button border border-light-outline-variant dark:border-dark-outline-variant overflow-x-auto max-w-full">
            {PERIOD_OPTIONS.map((opt) => {
              const active = period === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPeriod(opt)}
                  className={`px-sm py-1 rounded-sm text-[11px] transition duration-state-change ${active
                    ? "bg-charcoal text-light-surface dark:bg-dark-primary dark:text-dark-on-primary"
                    : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface"
                    }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-sm">
            <SelectMenu
              value={categoryFilter}
              onChange={setCategoryFilter}
              ariaLabel="Category filter"
              buttonLabel="Category"
              options={["All Categories", "Housing", "Groceries", "Dining", "Utilities"]}
            />
            <SelectMenu
              value={comparison}
              onChange={setComparison}
              ariaLabel="Period comparison"
              buttonLabel="Compare"
              options={[
                "Month vs. Month",
                "Week vs. Week",
                "Year vs. Year",
                "Custom Date Ranges",
              ]}
            />
          </div>
        </div>
      </section>

      {hoverTip && (
        <div
          style={{ left: hoverTip.x + 12, top: hoverTip.y - 36 }}
          className="fixed z-50 pointer-events-none px-md py-xs rounded-button bg-charcoal text-light-surface text-label-md shadow-lg whitespace-nowrap"
        >
          {hoverTip.text}
        </div>
      )}

      {/* Row 1: Expense Analysis (Treemap) + Daily Spending (Calendar Heatmap) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
        <article className="lg:col-span-7 lg:min-h-[calc(100vh-190px)] bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-lg">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Expense Analysis — Distribution Treemap
              </h2>
            </div>
            <span className="font-label text-label-md font-semibold tabular-nums">{symbol}4,185.40 total</span>
          </header>

          <div className="grid grid-cols-12 grid-rows-6 gap-sm flex-1 min-h-[360px]">
            <button
              type="button"
              onMouseMove={(e) =>
                showTip("Housing: $1,590.00 (38% of total) — Oakwood Residence Rent", e)
              }
              onMouseLeave={hideTip}
              className="col-span-6 row-span-6 rounded-card bg-lavender text-charcoal p-lg flex flex-col justify-between text-left hover:opacity-90 transition cursor-pointer"
            >
              <span className="font-title text-title-md font-semibold">Housing</span>
              <div>
                <span className="font-metric text-metric-lg block tabular-nums">{symbol}1,590</span>
                <span className="font-label text-label-md tabular-nums">38%</span>
              </div>
            </button>
            <button
              type="button"
              onMouseMove={(e) =>
                showTip(`Groceries: ${symbol}920.80 (22% of total) — Trader Joe's, Whole Foods, Bi-Rite`, e)
              }
              onMouseLeave={hideTip}
              className="col-span-6 row-span-3 rounded-card bg-sage-soft text-charcoal p-lg flex flex-col justify-between text-left hover:opacity-90 transition cursor-pointer"
            >
              <span className="font-title text-title-md font-semibold">Groceries</span>
              <span className="font-label text-label-lg font-bold tabular-nums">{symbol}920.80 · 22%</span>
            </button>
            <button
              type="button"
              onMouseMove={(e) =>
                showTip(`Utilities & Tech: ${symbol}669.60 (16% of total) — PG&E, Sonic Fiber, Cloud`, e)
              }
              onMouseLeave={hideTip}
              className="col-span-3 row-span-3 rounded-card bg-pale-yellow text-charcoal p-md flex flex-col justify-between text-left hover:opacity-90 transition cursor-pointer"
            >
              <span className="font-label text-label-lg font-semibold">Utilities</span>
              <span className="font-label text-label-md font-bold tabular-nums">{symbol}669 · 16%</span>
            </button>
            <button
              type="button"
              onMouseMove={(e) =>
                showTip(`Dining & Transport: ${symbol}1,005.00 (24% of total) — Nori Ramen, BART, Coffee`, e)
              }
              onMouseLeave={hideTip}
              className="col-span-3 row-span-3 rounded-card bg-charcoal text-light-surface p-md flex flex-col justify-between text-left hover:opacity-90 transition cursor-pointer"
            >
              <span className="font-label text-label-lg font-semibold">Dining</span>
              <span className="font-label text-label-md font-bold tabular-nums">{symbol}1,005 · 24%</span>
            </button>
          </div>
        </article>

        {/* Right Column: Calendar Heatmap + Income & Expense Comparison */}
        <div className="lg:col-span-5 flex flex-col gap-md">
          <article className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-lg flex flex-col justify-between gap-sm">
          <header>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Daily Spending Heatmap
            </h2>
          </header>

          <div className="flex flex-col gap-xs">
            <div className="grid grid-cols-7 gap-xs text-center">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, idx) => (
                <span key={idx} className="text-label-sm text-light-on-surface-variant">
                  {d}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-xs">
              {HEATMAP_DAYS.map((d) => (
                <button
                  key={d.day}
                  type="button"
                  onMouseMove={(e) =>
                    showTip(`Dec ${d.day}, 2026: $${d.amount}.00 total daily spending`, e)
                  }
                  onMouseLeave={hideTip}
                  className={`h-6 rounded-sm text-[11px] font-label tabular-nums flex items-center justify-center hover:ring-2 hover:ring-charcoal transition ${d.bg}`}
                >
                  {d.day}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-label-sm text-light-on-surface-variant">
            <span>Low ($0–$30)</span>
            <div className="flex items-center gap-xs">
              <span className="w-3 h-3 rounded-sm bg-light-surface-container dark:bg-dark-surface-container" />
              <span className="w-3 h-3 rounded-sm bg-sage-soft" />
              <span className="w-3 h-3 rounded-sm bg-sage" />
              <span className="w-3 h-3 rounded-sm bg-light-primary" />
            </div>
            <span>High ($150+)</span>
          </div>
        </article>

          {/* Income & Expense Comparison Grouped Bar Chart */}
          <article className="flex-1 bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-lg flex flex-col gap-sm">
            <header className="flex items-center justify-between gap-sm">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  Income vs. Expenses
                </h2>
              </div>
              <div className="flex items-center gap-md text-label-sm">
                <span className="inline-flex items-center gap-xs">
                  <span className="w-2.5 h-2.5 rounded-sm bg-light-primary dark:bg-dark-primary" />
                  Income
                </span>
                <span className="inline-flex items-center gap-xs">
                  <span className="w-2.5 h-2.5 rounded-sm bg-lavender" />
                  Expenses
                </span>
              </div>
            </header>

            <svg viewBox="0 0 460 220" preserveAspectRatio="none" className="w-full flex-1 min-h-[192px] overflow-visible" role="img" aria-label="Income versus expenses grouped bar chart">
              {/* Grid lines & Y-axis */}
              {[
                { y: 20, label: `${symbol}10k` },
                { y: 60, label: `${symbol}7.5k` },
                { y: 100, label: `${symbol}5k` },
                { y: 140, label: `${symbol}2.5k` },
                { y: 180, label: `${symbol}0` },
              ].map((g) => (
                <g key={g.label}>
                  <line
                    x1="38"
                    y1={g.y}
                    x2="450"
                    y2={g.y}
                    stroke="currentColor"
                    className="text-light-outline-variant dark:text-dark-outline-variant"
                    strokeWidth="1"
                  />
                  <text
                    x="32"
                    y={g.y + 4}
                    textAnchor="end"
                    fill="currentColor"
                    className="text-light-on-surface-variant dark:text-dark-on-surface-variant text-[10px] font-label tabular-nums"
                  >
                    {g.label}
                  </text>
                </g>
              ))}

              {/* Grouped Vertical Bars */}
              {[
                { label: "Jul", inc: 7600, exp: 4350 },
                { label: "Aug", inc: 7950, exp: 4620 },
                { label: "Sep", inc: 8100, exp: 4120 },
                { label: "Oct", inc: 8200, exp: 4490 },
                { label: "Nov", inc: 8110, exp: 4305 },
                { label: "Dec", inc: 8450, exp: 4185 },
              ].map((d, i) => {
                const groupX = 54 + i * 66;
                const incH = Math.round((d.inc / 10000) * 160);
                const expH = Math.round((d.exp / 10000) * 160);
                return (
                  <g key={d.label}>
                    <rect
                      x={groupX}
                      y={180 - incH}
                      width="18"
                      height={incH}
                      rx="3"
                      fill="#334532"
                      className="cursor-pointer hover:opacity-85 transition"
                      onMouseMove={(e) => showTip(`${d.label} Income: ${symbol}${d.inc.toLocaleString()}`, e)}
                      onMouseLeave={hideTip}
                    />
                    <rect
                      x={groupX + 21}
                      y={180 - expH}
                      width="18"
                      height={expH}
                      rx="3"
                      fill="#B2AEF8"
                      className="cursor-pointer hover:opacity-85 transition"
                      onMouseMove={(e) => showTip(`${d.label} Expenses: ${symbol}${d.exp.toLocaleString()}`, e)}
                      onMouseLeave={hideTip}
                    />
                    <text
                      x={groupX + 19}
                      y="198"
                      textAnchor="middle"
                      fill="currentColor"
                      className="text-light-on-surface-variant dark:text-dark-on-surface-variant text-[10px] font-label"
                    >
                      {d.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </article>
        </div>
      </section>
    </AppShell>
  );
}
