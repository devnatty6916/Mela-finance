"use client";

import { useState } from "react";
import { Sun, Moon, Contrast } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import Modal from "@/components/ui/Modal";
import { useCurrency } from "@/lib/currency";

export default function SettingsPage() {
  const { currencyKey, setCurrency } = useCurrency();
  const [profile, setProfile] = useState({
    name: "Elena Rostova",
    email: "elena.rostova@sageledger.app",
    phone: "+1 (415) 890-3321",
    timezone: "America/Los_Angeles (PST)",
  });
  const [savedNotice, setSavedNotice] = useState(false);
  const [themeMode, setThemeMode] = useState("light");
  const [twoFactor, setTwoFactor] = useState(true);
  const [sessions, setSessions] = useState([
    {
      id: "mac",
      device: "MacBook Pro · San Francisco, US",
      meta: "Current session · Chrome 131",
      active: true,
    },
    {
      id: "iphone",
      device: "iPhone 16 Pro · San Francisco, US",
      meta: "Last seen Dec 10, 2026 at 8:14 PM",
      active: false,
    },
  ]);

  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [deleteAcctOpen, setDeleteAcctOpen] = useState(false);

  const handleSetTheme = (mode) => {
    setThemeMode(mode);
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else if (mode === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      const prefersDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.classList.toggle("dark", prefersDark);
    }
    try {
      localStorage.setItem("sl-theme", mode);
    } catch {}
  };

  const handleSaveProfile = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <AppShell pageTitle="Settings">
      {/* 1. Account Settings */}
      <section className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-lg">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Account Settings
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Full Name</span>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Email Address</span>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Phone Number</span>
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Timezone</span>
            <select
              value={profile.timezone}
              onChange={(e) => setProfile({ ...profile, timezone: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            >
              <option>America/Los_Angeles (PST)</option>
              <option>America/New_York (EST)</option>
              <option>Europe/London (GMT)</option>
            </select>
          </label>
        </div>

        <div className="flex items-center justify-between">
          {savedNotice ? (
            <span className="font-label text-label-md text-light-success dark:text-dark-success">
              Profile changes saved (demo).
            </span>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={handleSaveProfile}
            className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-label-lg font-label"
          >
            Save Profile
          </button>
        </div>
      </section>

      {/* 2. Appearance */}
      <section className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-lg">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Appearance
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
          <button
            type="button"
            onClick={() => handleSetTheme("light")}
            className={`p-lg rounded-card bg-light-surface-container-low text-charcoal flex flex-col gap-sm text-left cursor-pointer border-2 ${
              themeMode === "light"
                ? "border-light-primary"
                : "border-light-outline-variant"
            }`}
          >
            <Sun className="w-[22px] h-[22px]" />
            <span className="font-title text-title-md font-semibold">Light Mode</span>
            <span className="font-body text-label-md text-light-on-surface-variant">
              Warm cream &amp; sage
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSetTheme("dark")}
            className={`p-lg rounded-card bg-charcoal text-light-surface flex flex-col gap-sm text-left cursor-pointer border-2 ${
              themeMode === "dark"
                ? "border-dark-primary"
                : "border-light-outline-variant dark:border-dark-outline-variant"
            }`}
          >
            <Moon className="w-[22px] h-[22px]" />
            <span className="font-title text-title-md font-semibold">Dark Mode</span>
            <span className="font-body text-label-md opacity-80">
              Deep charcoal surfaces
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSetTheme("system")}
            className={`p-lg rounded-card bg-light-surface dark:bg-dark-surface-container-low flex flex-col gap-sm text-left cursor-pointer border-2 ${
              themeMode === "system"
                ? "border-light-primary dark:border-dark-primary"
                : "border-light-outline-variant dark:border-dark-outline-variant"
            }`}
          >
            <Contrast className="w-[22px] h-[22px]" />
            <span className="font-title text-title-md font-semibold">System Default</span>
            <span className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Matches OS preference
            </span>
          </button>
        </div>
      </section>

      {/* 3. Financial Preferences */}
      <section className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-lg">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Financial Preferences
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Default Currency</span>
            <select
              value={currencyKey}
              onChange={(e) => setCurrency(e.target.value)}
              className="px-md py-sm rounded-dropdown border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            >
              <option>ETB (Br) — Ethiopian Birr</option>
              <option>USD ($) — US Dollar</option>
              <option>EUR (€) — Euro</option>
              <option>GBP (£) — British Pound</option>
              <option>JPY (¥) — Japanese Yen</option>
            </select>
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Date Format</span>
            <select className="px-md py-sm rounded-dropdown border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md">
              <option>MMM DD, YYYY (Dec 11, 2026)</option>
              <option>DD/MM/YYYY (11/12/2026)</option>
              <option>YYYY-MM-DD (2026-12-11)</option>
            </select>
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Number Format</span>
            <select className="px-md py-sm rounded-dropdown border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md">
              <option>1,234.56 (US/UK)</option>
              <option>1.234,56 (EU)</option>
            </select>
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">First Day of the Week</span>
            <select className="px-md py-sm rounded-dropdown border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md">
              <option>Monday</option>
              <option>Sunday</option>
            </select>
          </label>
        </div>
      </section>

      {/* 4. Privacy & Security */}
      <section className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-xl">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Privacy &amp; Security
          </h2>
        </div>

        <div className="flex items-center justify-between py-md border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <p className="font-title text-title-md">Password</p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Last updated 42 days ago
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPasswordModalOpen(true)}
            className="px-md py-sm rounded-button border border-light-outline-variant dark:border-dark-outline-variant text-label-md font-label"
          >
            Change Password
          </button>
        </div>

        <div className="flex items-center justify-between py-md border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <p className="font-title text-title-md">Two-Factor Authentication (2FA)</p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Authenticator app verification {twoFactor ? "enabled" : "disabled"}
            </p>
          </div>
          <input
            type="checkbox"
            checked={twoFactor}
            onChange={(e) => setTwoFactor(e.target.checked)}
            aria-label="Toggle Two-Factor Authentication"
            className="w-5 h-5 rounded-sm text-light-primary focus:ring-light-primary"
          />
        </div>

        <div className="flex flex-col gap-md">
          <h3 className="font-title text-title-md">Active Sessions &amp; Login Activity</h3>
          {sessions.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between p-md rounded-button bg-light-surface-container-low dark:bg-dark-surface-container-low"
            >
              <div>
                <p className="font-body text-body-md font-medium">{s.device}</p>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  {s.meta}
                </p>
              </div>
              {s.active ? (
                <span className="px-sm py-xs rounded-full bg-light-success-soft text-light-success text-label-sm">
                  Active
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setSessions((prev) => prev.filter((item) => item.id !== s.id))
                  }
                  className="px-md py-xs rounded-button border border-light-outline-variant text-label-sm"
                >
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="pt-lg border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-md">
          <div>
            <p className="font-title text-title-md text-light-error dark:text-dark-error">
              Delete Account
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Permanently erase your account and all financial history.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDeleteAcctOpen(true)}
            className="px-lg py-sm rounded-button bg-light-error-container text-light-on-error-container dark:bg-dark-error-container dark:text-dark-on-error-container text-label-lg font-label whitespace-nowrap shrink-0"
          >
            Delete Account
          </button>
        </div>
      </section>

      {/* Change Password Modal */}
      <Modal
        open={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        title="Change Password"
        maxWidth="max-w-md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setPasswordModalOpen(false)}
              className="px-lg py-sm rounded-button border border-light-outline-variant"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setPasswordModalOpen(false)}
              className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary"
            >
              Update Password
            </button>
          </>
        }
      >
        <div className="p-2xl flex flex-col gap-md">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Current Password</span>
            <input
              type="password"
              className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">New Password</span>
            <input
              type="password"
              className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
            />
          </label>
        </div>
      </Modal>

      {/* Delete Account Modal */}
      <Modal
        open={deleteAcctOpen}
        onClose={() => setDeleteAcctOpen(false)}
        maxWidth="max-w-md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeleteAcctOpen(false)}
              className="px-lg py-sm rounded-button border border-light-outline-variant"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setDeleteAcctOpen(false)}
              className="px-lg py-sm rounded-button bg-light-error text-light-on-error"
            >
              Confirm Deletion
            </button>
          </>
        }
      >
        <div className="p-2xl">
          <h2 className="font-headline text-headline-md text-light-error mb-sm">
            Delete account permanently?
          </h2>
          <p className="text-body-md text-light-on-surface-variant">
            This action cannot be undone. All transactions, budgets, and savings goals will be deleted.
          </p>
        </div>
      </Modal>
    </AppShell>
  );
}
