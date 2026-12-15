"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShieldCheck,
  LayoutGrid,
  Users,
  Activity,
  SlidersHorizontal,
  Search,
  Moon,
  Sun,
  User,
  LogOut,
} from "lucide-react";

const ADMIN_NAV = [
  { label: "Admin Dashboard", href: "/admin", icon: LayoutGrid },
  { label: "User Management", href: "/admin/users", icon: Users },
  { label: "Activity Monitoring", href: "/admin/activity", icon: Activity },
];

export default function AdminShell({ pageTitle = "Admin Dashboard", children }) {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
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
      {/* Floating Sidebar (Admin, Icons Only) */}
      <aside className="hidden lg:flex sticky top-lg flex-col justify-between shrink-0 w-[68px] h-[calc(100vh-32px)] bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-sidebar p-md shadow-[0_2px_12px_rgba(27,27,30,0.04)]">
        <div className="flex flex-col gap-2xl">
          <div className="flex items-center justify-center">
            <Link href="/admin" title="Admin Console" className="flex items-center justify-center">
              <span className="w-9 h-9 rounded-button bg-charcoal text-light-surface dark:bg-dark-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </span>
            </Link>
          </div>

          <nav aria-label="Admin navigation" className="flex flex-col gap-xs">
            {ADMIN_NAV.map((item) => {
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
                      : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" strokeWidth={isActive ? 2.2 : 1.75} />
                  <span className="pointer-events-none absolute left-full ml-md px-md py-xs rounded-button bg-charcoal text-light-surface text-label-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-40 shadow-md">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-md border-t border-light-outline-variant dark:border-dark-outline-variant">
          <Link
            href="/admin/settings"
            title="System Settings"
            aria-current={pathname === "/admin/settings" ? "page" : undefined}
            className={`group relative flex items-center justify-center px-0 py-md rounded-button transition duration-state-change ${
              pathname === "/admin/settings"
                ? "bg-charcoal text-light-surface dark:bg-dark-primary dark:text-dark-on-primary"
                : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
            }`}
          >
            <SlidersHorizontal className="w-5 h-5 shrink-0" strokeWidth={pathname === "/admin/settings" ? 2.2 : 1.75} />
            <span className="pointer-events-none absolute left-full ml-md px-md py-xs rounded-button bg-charcoal text-light-surface text-label-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-40 shadow-md">
              System Settings
            </span>
          </Link>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col gap-lg">
        <div className="sticky top-lg z-20 flex items-center gap-md">
          <header className="flex-1 min-h-[52px] flex items-center bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-card px-lg lg:px-xl py-2.5 shadow-[0_2px_12px_rgba(27,27,30,0.03)]">
            <span className="shrink-0 font-headline text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface">
              {pageTitle}
            </span>
          </header>

          <div className="relative shrink-0" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-label="Profile menu"
              className="flex items-center justify-center rounded-full hover:opacity-90 transition duration-state-change"
            >
              <span className="w-12 h-12 rounded-full bg-sage-soft text-charcoal flex items-center justify-center shadow-[0_2px_12px_rgba(27,27,30,0.06)]">
                <span className="font-label text-title-md font-bold">MV</span>
              </span>
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-sm w-52 rounded-dropdown bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-lg py-xs z-30">
                <Link
                  href="/admin/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-sm px-lg py-sm text-body-md whitespace-nowrap hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                >
                  <SlidersHorizontal className="w-[18px] h-[18px] shrink-0" />
                  <span>System Settings</span>
                </Link>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full flex items-center gap-sm px-lg py-sm text-body-md whitespace-nowrap hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                >
                  {isDark ? <Sun className="w-[18px] h-[18px] shrink-0" /> : <Moon className="w-[18px] h-[18px] shrink-0" />}
                  <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
                </button>
                <Link
                  href="/"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-sm px-lg py-sm text-body-md whitespace-nowrap hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                >
                  <User className="w-[18px] h-[18px] shrink-0" />
                  <span>User App View</span>
                </Link>
                <div className="my-xs border-t border-light-outline-variant dark:border-dark-outline-variant" />
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="w-full flex items-center gap-sm px-lg py-sm text-body-md whitespace-nowrap text-light-error"
                >
                  <LogOut className="w-[18px] h-[18px] shrink-0" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <main className="flex flex-col gap-lg">{children}</main>
      </div>

      {/* Mobile Floating Bottom Pill Bar */}
      <nav
        aria-label="Mobile admin navigation"
        className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-sm bg-charcoal text-light-surface px-md py-1.5 rounded-full shadow-[0_8px_24px_rgba(20,25,23,0.28)]"
      >
        {[
          ...ADMIN_NAV,
          { label: "System Settings", href: "/admin/settings", icon: SlidersHorizontal },
        ].map((item) => {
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
        })}
      </nav>
    </div>
  );
}
