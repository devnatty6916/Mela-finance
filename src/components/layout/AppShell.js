"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Landmark,
  LayoutDashboard,
  ReceiptText,
  PiggyBank,
  Target,
  BarChart3,
  Settings,
  Search,
  Moon,
  Sun,
  User,
  ShieldCheck,
  LogOut,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Transactions", href: "/transactions", icon: ReceiptText },
  { label: "Budget & Savings", href: "/budget-savings", icon: PiggyBank },
  { label: "Goals", href: "/goals", icon: Target },
  { label: "Reports & Analytics", href: "/reports-analytics", icon: BarChart3 },
];

export default function AppShell({ pageTitle = "Dashboard", topActions = null, children }) {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const profileRef = useRef(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sl-theme");
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
        setIsDark(true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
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
    <div className="min-h-screen w-full flex gap-lg p-lg pb-24 lg:pb-lg">
      {/* Floating Sidebar (Desktop, Icons Only) */}
      <aside className="hidden lg:flex sticky top-lg flex-col justify-between shrink-0 w-[68px] h-[calc(100vh-32px)] bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-sidebar p-md shadow-[0_2px_12px_rgba(27,27,30,0.04)]">
        <div className="flex flex-col gap-2xl">
          {/* Brand */}
          <div className="flex items-center justify-center">
            <Link href="/" title="Sage & Ledger" className="flex items-center justify-center">
              <span className="w-9 h-9 rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
                <Landmark className="w-5 h-5" />
              </span>
            </Link>
          </div>

          {/* Primary Navigation */}
          <nav aria-label="Primary navigation" className="flex flex-col gap-xs">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.label}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative flex items-center justify-center px-0 py-md rounded-button transition duration-state-change ${
                    isActive
                      ? "bg-charcoal text-light-surface dark:bg-dark-primary dark:text-dark-on-primary"
                      : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" strokeWidth={isActive ? 2.2 : 1.75} />
                  <span className="pointer-events-none absolute left-full ml-md px-md py-xs rounded-button bg-charcoal text-light-surface text-label-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-state-change z-40 shadow-md">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Settings */}
        <div className="pt-md border-t border-light-outline-variant dark:border-dark-outline-variant">
          <Link
            href="/settings"
            title="Settings"
            aria-current={pathname === "/settings" ? "page" : undefined}
            className={`group relative flex items-center justify-center px-0 py-md rounded-button transition duration-state-change ${
              pathname === "/settings"
                ? "bg-charcoal text-light-surface dark:bg-dark-primary dark:text-dark-on-primary"
                : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low hover:text-light-on-surface dark:hover:text-dark-on-surface"
            }`}
          >
            <Settings className="w-5 h-5 shrink-0" strokeWidth={pathname === "/settings" ? 2.2 : 1.75} />
            <span className="pointer-events-none absolute left-full ml-md px-md py-xs rounded-button bg-charcoal text-light-surface text-label-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-state-change z-40 shadow-md">
              Settings
            </span>
          </Link>
        </div>
      </aside>

      {/* Main Workspace Column */}
      <div className="flex-1 min-w-0 flex flex-col gap-lg">
        {/* Two Independent Top Navigation Containers */}
        <div className="sticky top-lg z-20 flex items-center gap-md">
          {/* Left: Title + Optional Page Actions */}
          <header className="flex-1 min-h-[52px] flex items-center justify-between gap-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-card px-lg lg:px-xl py-2.5 shadow-[0_2px_12px_rgba(27,27,30,0.03)]">
            <span className="shrink-0 font-headline text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface">
              {pageTitle}
            </span>
            {topActions && <div className="flex items-center gap-sm">{topActions}</div>}
          </header>

          {/* Right: Profile Icon Only (No Bar Background) */}
          <div className="relative shrink-0" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-expanded={profileOpen}
              aria-haspopup="true"
              aria-label="Profile menu"
              className="flex items-center justify-center rounded-full hover:opacity-90 transition duration-state-change"
            >
              <span className="w-12 h-12 rounded-full bg-lavender text-charcoal flex items-center justify-center shadow-[0_2px_12px_rgba(27,27,30,0.06)]">
                <span className="font-label text-title-md font-bold">ER</span>
              </span>
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-sm w-52 rounded-dropdown bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-lg py-xs z-30">
                <Link
                  href="/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-sm px-lg py-sm text-body-md whitespace-nowrap text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                >
                  <User className="w-[18px] h-[18px] shrink-0" />
                  <span>View Profile</span>
                </Link>
                <Link
                  href="/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-sm px-lg py-sm text-body-md whitespace-nowrap text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                >
                  <Settings className="w-[18px] h-[18px] shrink-0" />
                  <span>Settings</span>
                </Link>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full flex items-center gap-sm px-lg py-sm text-body-md whitespace-nowrap text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                >
                  {isDark ? <Sun className="w-[18px] h-[18px] shrink-0" /> : <Moon className="w-[18px] h-[18px] shrink-0" />}
                  <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
                </button>
                <Link
                  href="/admin"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-sm px-lg py-sm text-body-md whitespace-nowrap text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                >
                  <ShieldCheck className="w-[18px] h-[18px] shrink-0" />
                  <span>Admin Console</span>
                </Link>
                <div className="my-xs border-t border-light-outline-variant dark:border-dark-outline-variant" />
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="w-full flex items-center gap-sm px-lg py-sm text-body-md whitespace-nowrap text-light-error dark:text-dark-error hover:bg-light-error-container/40 dark:hover:bg-dark-error-container/40"
                >
                  <LogOut className="w-[18px] h-[18px] shrink-0" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Page Content */}
        <main className="flex flex-col gap-lg">{children}</main>
      </div>

      {/* Mobile Floating Bottom Pill Bar */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-sm bg-charcoal text-light-surface px-md py-1.5 rounded-full shadow-[0_8px_24px_rgba(20,25,23,0.28)]"
      >
        {[...NAV_ITEMS, { label: "Settings", href: "/settings", icon: Settings }].map(
          (item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition duration-state-change ${
                  isActive
                    ? "bg-lavender text-charcoal"
                    : "text-light-surface/75 hover:bg-light-surface/15 hover:text-lavender"
                }`}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.2 : 1.75} />
              </Link>
            );
          }
        )}
      </nav>
    </div>
  );
}
