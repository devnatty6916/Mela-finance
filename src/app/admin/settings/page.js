"use client";

import { useState } from "react";
import AdminShell from "@/components/layout/AdminShell";

export default function SystemSettingsPage() {
  const [platformName, setPlatformName] = useState("Sage & Ledger");
  const [supportEmail, setSupportEmail] = useState("support@sageledger.app");
  const [openReg, setOpenReg] = useState(true);
  const [emailVerify, setEmailVerify] = useState(true);
  const [enforce2FA, setEnforce2FA] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [backupNotice, setBackupNotice] = useState(null);

  return (
    <AdminShell pageTitle="System Settings">
      <header>
        <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          System Settings
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Configure platform defaults, registration controls, security policies, and backups.
        </p>
      </header>

      {/* 1. General Settings */}
      <section className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-lg">
        <h2 className="font-headline text-headline-md">General Settings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Platform Name</span>
            <input
              type="text"
              value={platformName}
              onChange={(e) => setPlatformName(e.target.value)}
              className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Support Email</span>
            <input
              type="email"
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
            />
          </label>
        </div>
      </section>

      {/* 2. Registration Controls & 3. Security Policies */}
      <section className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-lg">
        <h2 className="font-headline text-headline-md">Registration &amp; Security Policies</h2>
        <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
          <label className="py-md flex items-center justify-between cursor-pointer">
            <div>
              <p className="font-title text-title-md">Allow New User Registrations</p>
              <p className="text-body-md text-light-on-surface-variant">
                Enable public sign-ups on the landing page
              </p>
            </div>
            <input
              type="checkbox"
              checked={openReg}
              onChange={(e) => setOpenReg(e.target.checked)}
              className="w-5 h-5 rounded-sm text-light-primary"
            />
          </label>

          <label className="py-md flex items-center justify-between cursor-pointer">
            <div>
              <p className="font-title text-title-md">Require Email Verification</p>
              <p className="text-body-md text-light-on-surface-variant">
                Users must verify email before accessing their ledger
              </p>
            </div>
            <input
              type="checkbox"
              checked={emailVerify}
              onChange={(e) => setEmailVerify(e.target.checked)}
              className="w-5 h-5 rounded-sm text-light-primary"
            />
          </label>

          <label className="py-md flex items-center justify-between cursor-pointer">
            <div>
              <p className="font-title text-title-md">Enforce 2FA for All Admins</p>
              <p className="text-body-md text-light-on-surface-variant">
                Require authenticator app verification for admin accounts
              </p>
            </div>
            <input
              type="checkbox"
              checked={enforce2FA}
              onChange={(e) => setEnforce2FA(e.target.checked)}
              className="w-5 h-5 rounded-sm text-light-primary"
            />
          </label>
        </div>
      </section>

      {/* 4. Session Management & 5. Maintenance Mode */}
      <section className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-lg">
        <h2 className="font-headline text-headline-md">Session Management &amp; Maintenance</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Idle Session Timeout</span>
            <select className="px-md py-sm rounded-dropdown border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
              <option>30 minutes</option>
              <option>1 hour</option>
              <option>24 hours</option>
            </select>
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Max Concurrent Sessions</span>
            <select className="px-md py-sm rounded-dropdown border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
              <option>5 devices</option>
              <option>3 devices</option>
              <option>Unlimited</option>
            </select>
          </label>
        </div>

        <label className="flex items-center justify-between p-lg rounded-button bg-light-warning-soft dark:bg-dark-warning-soft text-light-warning dark:text-dark-warning cursor-pointer">
          <div>
            <p className="font-title text-title-md">Maintenance Mode</p>
            <p className="text-body-md">
              Temporarily pause user access during scheduled upgrades
            </p>
          </div>
          <input
            type="checkbox"
            checked={maintenanceMode}
            onChange={(e) => setMaintenanceMode(e.target.checked)}
            className="w-5 h-5 rounded-sm text-light-warning"
          />
        </label>
      </section>

      {/* 6. Backup and Recovery */}
      <section className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md">
          <div>
            <h2 className="font-headline text-headline-md">Backup &amp; Recovery</h2>
            <p className="text-body-md text-light-on-surface-variant">
              Last encrypted snapshot: Dec 11, 2026 at 06:00 UTC
            </p>
          </div>
          <div className="flex items-center gap-md">
            <button
              type="button"
              onClick={() => {
                setBackupNotice("Encrypted snapshot started (demo).");
                setTimeout(() => setBackupNotice(null), 3000);
              }}
              className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary text-label-lg"
            >
              Run Backup Now
            </button>
            <button
              type="button"
              onClick={() => {
                setBackupNotice("Snapshot restore dialog queued (demo).");
                setTimeout(() => setBackupNotice(null), 3000);
              }}
              className="px-lg py-sm rounded-button border border-light-outline-variant text-label-lg"
            >
              Restore Snapshot
            </button>
          </div>
        </div>
        {backupNotice && (
          <p className="font-label text-label-md text-light-success dark:text-dark-success">
            {backupNotice}
          </p>
        )}
      </section>
    </AdminShell>
  );
}
