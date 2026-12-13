"use client";

import { useState } from "react";
import Link from "next/link";
import { Users, ShieldCheck, UserPlus } from "lucide-react";
import AdminShell from "@/components/layout/AdminShell";

const REG_DATA = {
  daily: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    vals: [18, 24, 31, 22, 29, 15, 19],
  },
  weekly: {
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
    vals: [88, 102, 95, 114, 128, 119, 142],
  },
  monthly: {
    labels: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    vals: [310, 345, 360, 390, 410, 385, 428],
  },
};

const RECENT_ACTIVITIES = [
  { title: "New user registered", meta: "claire.bennett@domain.org", time: "4m ago" },
  { title: "Automated DB backup completed", meta: "Snapshot #2026-12-11-01", time: "1h ago" },
  { title: "Account suspended by admin", meta: "Policy violation · User #8841", time: "3h ago" },
  { title: "2FA policy updated", meta: "Admin Marcus Vance", time: "Yesterday" },
];

export default function AdminDashboardPage() {
  const [period, setPeriod] = useState("weekly");
  const d = REG_DATA[period];
  const maxVal = Math.max(...d.vals) * 1.15;

  return (
    <AdminShell pageTitle="Admin Dashboard">
      <header>
        <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          Platform Overview
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          System health, user growth, and operational events (personal financial data is never exposed).
        </p>
      </header>

      {/* 3 User Metrics Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
        <article className="bg-pale-yellow text-charcoal rounded-card p-2xl flex flex-col justify-between gap-lg">
          <header className="flex items-center justify-between">
            <h2 className="font-title text-title-md">Total Registered Users</h2>
            <Users className="w-5 h-5" />
          </header>
          <div className="flex items-baseline justify-between">
            <span className="font-metric text-metric-lg tabular-nums">14,820</span>
            <span className="px-sm py-xs rounded-full bg-charcoal text-light-surface text-label-md tabular-nums">
              +3.1% MoM
            </span>
          </div>
        </article>

        <article className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col justify-between gap-lg">
          <header className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface-variant">
              Active Users (30d)
            </h2>
            <ShieldCheck className="w-5 h-5 text-light-primary" />
          </header>
          <div className="flex items-baseline justify-between">
            <span className="font-metric text-metric-lg tabular-nums">11,340</span>
            <span className="px-sm py-xs rounded-full bg-light-success-soft text-light-success text-label-md tabular-nums">
              76.5% rate
            </span>
          </div>
        </article>

        <article className="bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col justify-between gap-lg">
          <header className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface-variant">
              New Users (This Month)
            </h2>
            <UserPlus className="w-5 h-5 text-light-secondary" />
          </header>
          <div className="flex items-baseline justify-between">
            <span className="font-metric text-metric-lg tabular-nums">+428</span>
            <span className="px-sm py-xs rounded-full bg-light-secondary-container text-light-on-secondary-container text-label-md tabular-nums">
              +14.2%
            </span>
          </div>
        </article>
      </section>

      {/* Registration Chart + Recent System Activities */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
        <article className="lg:col-span-7 bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-xl">
          <header className="flex items-center justify-between gap-md">
            <div>
              <h2 className="font-headline text-headline-md">User Registrations</h2>
            </div>
            <div className="flex items-center gap-xs bg-light-surface-container-low dark:bg-dark-surface-container-low p-1 rounded-button border border-light-outline-variant">
              {["daily", "weekly", "monthly"].map((key) => {
                const active = period === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPeriod(key)}
                    className={`px-md py-1 rounded-sm text-[11px] capitalize ${
                      active
                        ? "bg-charcoal text-light-surface dark:bg-dark-primary dark:text-dark-on-primary"
                        : "text-light-on-surface-variant"
                    }`}
                  >
                    {key}
                  </button>
                );
              })}
            </div>
          </header>

          <svg viewBox="0 0 560 200" className="w-full h-56" role="img" aria-label="User registrations bar chart">
            {d.vals.map((v, i) => {
              const h = Math.round((v / maxVal) * 145);
              const x = 24 + i * 76;
              const y = 165 - h;
              return (
                <g key={d.labels[i]}>
                  <rect x={x} y={y} width="44" height={h} rx="8" fill="#9FB09B" />
                  <text
                    x={x + 22}
                    y={y - 6}
                    textAnchor="middle"
                    className="text-[11px] font-bold fill-current tabular-nums"
                  >
                    {v}
                  </text>
                  <text
                    x={x + 22}
                    y="188"
                    textAnchor="middle"
                    className="text-[11px] fill-current opacity-70"
                  >
                    {d.labels[i]}
                  </text>
                </g>
              );
            })}
          </svg>
        </article>

        <article className="lg:col-span-5 bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col justify-between gap-lg">
          <header className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md">Recent System Activities</h2>
            <Link
              href="/admin/activity"
              className="text-label-md text-light-primary dark:text-dark-primary font-semibold"
            >
              View All
            </Link>
          </header>
          <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {RECENT_ACTIVITIES.map((act) => (
              <div key={act.title} className="py-md flex items-start justify-between gap-sm">
                <div>
                  <p className="font-body text-body-md font-medium">{act.title}</p>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    {act.meta}
                  </p>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  {act.time}
                </span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </AdminShell>
  );
}
