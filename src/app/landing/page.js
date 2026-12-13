"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Landmark,
  Moon,
  Sun,
  ArrowRight,
  Wallet,
  ArrowDown,
  PiggyBank,
  ShoppingBag,
  ShieldCheck,
  BarChart3,
  ReceiptText,
} from "lucide-react";

export default function LandingPage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sl-theme");
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
        setIsDark(true);
      }
    } catch {}
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("sl-theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Site Navigation */}
      <header className="w-full max-w-[1440px] mx-auto px-lg sm:px-2xl py-lg flex items-center justify-between gap-lg">
        <Link href="/landing" className="flex items-center gap-md">
          <span className="w-9 h-9 rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
            <Landmark className="w-5 h-5" />
          </span>
          <span className="font-headline text-title-md font-bold text-light-on-surface dark:text-dark-on-surface">
            Mela
          </span>
        </Link>

        <nav aria-label="Site navigation" className="hidden md:flex items-center gap-2xl">
          <a
            href="#features"
            className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition duration-state-change"
          >
            Features
          </a>
          <a
            href="#preview"
            className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition duration-state-change"
          >
            Overview
          </a>
          <a
            href="#security"
            className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition duration-state-change"
          >
            Privacy
          </a>
        </nav>

        <div className="flex items-center gap-sm sm:gap-md">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="inline-flex items-center justify-center w-9 h-9 rounded-button bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low transition duration-state-change"
          >
            {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-sm px-md sm:px-lg py-sm rounded-button border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low transition duration-state-change"
          >
            <span className="font-label text-label-lg">Sign In</span>
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center justify-center gap-sm px-md sm:px-lg py-sm rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:opacity-90 transition duration-state-change"
          >
            <span className="font-label text-label-lg">Get Started</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-lg sm:px-2xl py-2xl lg:py-3xl flex flex-col gap-3xl">
        {/* Hero Section */}
        <section id="preview" className="grid grid-cols-1 lg:grid-cols-12 gap-2xl lg:gap-3xl items-center py-lg">
          <div className="lg:col-span-6 flex flex-col gap-xl">
            <h1 className="font-display text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Calm clarity for every birr you earn and save.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              Track daily expenses, organize monthly budgets, and monitor long-term savings goals in one quiet, uncluttered workspace built for personal financial focus.
            </p>

            <div className="flex flex-wrap items-center gap-md">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-sm px-xl py-md rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:opacity-90 transition duration-state-change"
              >
                <span className="font-label text-label-lg">Create Free Account</span>
                <ArrowRight className="w-[18px] h-[18px]" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-sm px-xl py-md rounded-button border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low transition duration-state-change"
              >
                <span className="font-label text-label-lg">Explore Live Demo</span>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-lg pt-lg border-t border-light-outline-variant dark:border-dark-outline-variant max-w-lg">
              <div className="flex flex-col gap-xs">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  256-bit
                </span>
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Encrypted ledger
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  Zero
                </span>
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Ads or upsells
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  1-Click
                </span>
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  CSV &amp; Excel export
                </span>
              </div>
            </div>
          </div>

          {/* Product Preview Bento */}
          <div className="lg:col-span-6 bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-xl sm:p-2xl flex flex-col gap-lg shadow-[0_2px_12px_rgba(27,27,30,0.04)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
              <article className="bg-pale-yellow text-charcoal rounded-card p-xl flex flex-col gap-md">
                <div className="flex items-center justify-between gap-md">
                  <span className="font-title text-title-md text-charcoal">Total Balance</span>
                  <Wallet className="w-5 h-5 text-charcoal" />
                </div>
                <div className="flex items-baseline justify-between gap-md">
                  <span className="font-metric text-metric-lg text-charcoal tabular-nums">
                    Br 48,920.50
                  </span>
                  <span className="font-label text-label-md px-sm py-xs rounded-full bg-charcoal text-light-surface tabular-nums">
                    +6.8%
                  </span>
                </div>
              </article>

              <article className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-xl flex flex-col gap-md">
                <div className="flex items-center justify-between gap-md">
                  <span className="font-title text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Monthly Income
                  </span>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-button bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary">
                    <ArrowDown className="w-5 h-5" />
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-md">
                  <span className="font-metric text-metric-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    Br 8,450.00
                  </span>
                  <span className="font-label text-label-md px-sm py-xs rounded-full bg-light-success-soft text-light-success dark:bg-dark-success-soft dark:text-dark-success tabular-nums">
                    +4.2%
                  </span>
                </div>
              </article>
            </div>

            <article className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-xl flex flex-col gap-md">
              <div className="flex items-center justify-between gap-md">
                <div className="flex items-center gap-md">
                  <span className="w-9 h-9 rounded-button bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                    <PiggyBank className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      Emergency Reserve
                    </p>
                    <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Target: Aug 2027
                    </p>
                  </div>
                </div>
                <span className="font-label text-label-md px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container tabular-nums">
                  75%
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-sage" />
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  Br 11,250 saved
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  Goal Br 15,000
                </span>
              </div>
            </article>

            <article className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant px-xl py-lg flex items-center justify-between gap-md">
              <div className="flex items-center gap-md">
                <span className="w-9 h-9 rounded-button bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                  <ShoppingBag className="w-[18px] h-[18px]" />
                </span>
                <div>
                  <p className="font-body text-body-md font-medium">Trader Joe&apos;s Market</p>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    Groceries · Dec 10, 2026
                  </p>
                </div>
              </div>
              <span className="font-body text-body-md font-semibold tabular-nums">
                -Br 118.40
              </span>
            </article>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          <article className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-md">
            <span className="w-10 h-10 rounded-button bg-light-primary-container text-light-on-primary-container flex items-center justify-center">
              <ReceiptText className="w-5 h-5" />
            </span>
            <h2 className="font-headline text-headline-md">Clean Ledger</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Filter, sort, and audit every income and expense record with instant CSV and Excel export.
            </p>
          </article>

          <article className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-md">
            <span className="w-10 h-10 rounded-button bg-pale-yellow text-charcoal flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </span>
            <h2 className="font-headline text-headline-md">Visual Analytics</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Treemaps, daily spending heatmaps, and cash-flow comparisons that highlight trends at a glance.
            </p>
          </article>

          <article id="security" className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-md">
            <span className="w-10 h-10 rounded-button bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h2 className="font-headline text-headline-md">Private by Design</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Two-factor authentication, session controls, and zero third-party ad tracking.
            </p>
          </article>
        </section>
      </main>
    </div>
  );
}
