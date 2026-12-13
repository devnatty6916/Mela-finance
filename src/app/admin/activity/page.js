"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import AdminShell from "@/components/layout/AdminShell";
import SelectMenu from "@/components/ui/SelectMenu";

const ACTIVITY_LOGS = [
  { id: 1, ts: "Dec 11, 2026 11:02:14", cat: "Registration", desc: "New user account created via email verification", actor: "claire.bennett@domain.org", sev: "Info" },
  { id: 2, ts: "Dec 11, 2026 10:48:05", cat: "Failed Login", desc: "3 consecutive failed password attempts (IP 198.51.100.42)", actor: "liam.oc@studio.co", sev: "Warning" },
  { id: 3, ts: "Dec 11, 2026 10:15:39", cat: "Admin Action", desc: "Suspended user account USR-4094 for policy review", actor: "Marcus Vance (Admin)", sev: "Warning" },
  { id: 4, ts: "Dec 11, 2026 09:40:12", cat: "Auth", desc: "User signed in with 2FA authenticator", actor: "elena.rostova@sageledger.app", sev: "Info" },
  { id: 5, ts: "Dec 11, 2026 08:22:01", cat: "Account Change", desc: "Default currency preference updated to USD", actor: "daniel.cho@northstar.io", sev: "Info" },
  { id: 6, ts: "Dec 11, 2026 06:00:04", cat: "App Event", desc: "Scheduled nightly database snapshot completed", actor: "System Scheduler", sev: "Info" },
  { id: 7, ts: "Dec 10, 2026 23:14:51", cat: "System Error", desc: "SMTP relay timeout on batch digest job (retried & succeeded)", actor: "Worker-03", sev: "Error" },
  { id: 8, ts: "Dec 10, 2026 21:05:19", cat: "Auth", desc: "User session logged out cleanly", actor: "priya.nair@fintech.dev", sev: "Info" },
];

const CATEGORIES = [
  "Registration",
  "Auth",
  "Failed Login",
  "Admin Action",
  "Account Change",
  "App Event",
  "System Error",
];

export default function ActivityMonitoringPage() {
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ACTIVITY_LOGS.filter((l) => {
      if (catFilter !== "all" && l.cat !== catFilter) return false;
      if (q && !l.desc.toLowerCase().includes(q) && !l.actor.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [search, catFilter]);

  return (
    <AdminShell pageTitle="Activity Monitoring">
      <header>
        <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          Activity Monitoring
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Audit registration, authentication, administrative, and system error events.
        </p>
      </header>

      <section className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md">
        <div className="relative flex items-center w-full sm:w-80">
          <Search className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-md pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search event description or actor..."
            className="w-full pl-9 pr-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md outline-none"
          />
        </div>
        <SelectMenu
          value={catFilter}
          onChange={setCatFilter}
          ariaLabel="Filter by event category"
          buttonLabel="Event Type"
          options={[
            { value: "all", label: "All Event Types" },
            ...CATEGORIES.map((c) => ({ value: c, label: c })),
          ]}
        />
      </section>

      <section className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shadow-[0_2px_12px_rgba(27,27,30,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant">
                <th className="px-lg py-md font-label text-label-md">Timestamp</th>
                <th className="px-lg py-md font-label text-label-md">Category</th>
                <th className="px-lg py-md font-label text-label-md">Event Description</th>
                <th className="px-lg py-md font-label text-label-md">Actor / Source</th>
                <th className="px-lg py-md font-label text-label-md">Severity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {filtered.map((l) => {
                const sevBadge =
                  l.sev === "Error"
                    ? "bg-light-error-container text-light-on-error-container"
                    : l.sev === "Warning"
                    ? "bg-light-warning-soft text-light-warning"
                    : "bg-light-success-soft text-light-success";
                return (
                  <tr
                    key={l.id}
                    className="hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                  >
                    <td className="px-lg py-md text-light-on-surface-variant tabular-nums">
                      {l.ts}
                    </td>
                    <td className="px-lg py-md">
                      <span className="px-sm py-xs rounded-full bg-light-surface-container dark:bg-dark-surface-container text-label-md">
                        {l.cat}
                      </span>
                    </td>
                    <td className="px-lg py-md font-medium">{l.desc}</td>
                    <td className="px-lg py-md text-light-on-surface-variant">{l.actor}</td>
                    <td className="px-lg py-md">
                      <span className={`px-sm py-xs rounded-full text-label-md ${sevBadge}`}>
                        {l.sev}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </AdminShell>
  );
}
