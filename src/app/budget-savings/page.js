"use client";

import { useState } from "react";
import { History, Plus, CheckCircle2, Pencil, Trash2 } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import Modal from "@/components/ui/Modal";
import { useCurrency } from "@/lib/currency";

const INITIAL_BUDGET_CATEGORIES = [
  { id: "housing", name: "Housing", spent: 1590, limit: 1590 },
  { id: "dining", name: "Dining Out", spent: 552, limit: 600 },
  { id: "groceries", name: "Groceries", spent: 684, limit: 900 },
  { id: "utilities", name: "Utilities & Tech", spent: 310, limit: 500 },
];

const INITIAL_GOALS = [
  {
    id: "kyoto",
    name: "Kyoto Autumn Trip",
    targetDate: "Dec 15, 2026",
    saved: 4200,
    target: 4200,
    barClass: "bg-light-success dark:bg-dark-success",
    badgeClass:
      "bg-light-success-soft text-light-success dark:bg-dark-success-soft dark:text-dark-success",
    contributions: [
      { date: "Dec 01, 2026", amount: 600, note: "Final milestone deposit" },
      { date: "Nov 15, 2026", amount: 1200, note: "Bonus allocation" },
    ],
  },
  {
    id: "emergency",
    name: "Emergency Reserve",
    targetDate: "Aug 31, 2027",
    saved: 11250,
    target: 15000,
    barClass: "bg-light-primary dark:bg-dark-primary",
    badgeClass:
      "bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container",
    contributions: [
      { date: "Dec 05, 2026", amount: 750, note: "Monthly auto-transfer" },
      { date: "Nov 05, 2026", amount: 750, note: "Monthly auto-transfer" },
    ],
  },
  {
    id: "home",
    name: "Home Down Payment",
    targetDate: "Nov 01, 2028",
    saved: 23000,
    target: 50000,
    barClass: "bg-lavender",
    badgeClass:
      "bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container",
    contributions: [
      { date: "Dec 01, 2026", amount: 1500, note: "December savings" },
    ],
  },
  {
    id: "studio",
    name: "Studio Workstation",
    targetDate: "Mar 30, 2027",
    saved: 2170,
    target: 3500,
    barClass: "bg-charcoal dark:bg-dark-tertiary",
    badgeClass: "bg-pale-yellow text-charcoal",
    contributions: [
      { date: "Dec 03, 2026", amount: 320, note: "Freelance retainer slice" },
    ],
  },
];

const BUDGET_HISTORY = [
  { month: "November 2026", allocated: 5200, spent: 4305.2 },
  { month: "October 2026", allocated: 5000, spent: 4490.0 },
  { month: "September 2026", allocated: 5000, spent: 4120.5 },
];

export default function BudgetSavingsPage() {
  const { symbol } = useCurrency();
  const [totalBudget, setTotalBudget] = useState(5200);
  const [categories, setCategories] = useState(INITIAL_BUDGET_CATEGORIES);
  const [goals, setGoals] = useState(INITIAL_GOALS);

  // Modals
  const [budgetModalOpen, setBudgetModalOpen] = useState(false);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [deleteBudgetOpen, setDeleteBudgetOpen] = useState(false);
  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [contribGoal, setContribGoal] = useState(null);
  const [historyGoal, setHistoryGoal] = useState(null);
  const [deleteGoal, setDeleteGoal] = useState(null);

  // Forms
  const [budgetDraftTotal, setBudgetDraftTotal] = useState("5200");
  const [contribAmount, setContribAmount] = useState("");
  const [contribNote, setContribNote] = useState("");
  const [goalForm, setGoalForm] = useState({
    name: "",
    target: "",
    targetDate: "Dec 31, 2027",
  });

  const totalSpent = 4185.4;
  const remaining = Math.max(0, totalBudget - totalSpent);
  const usedPct = Math.min(100, (totalSpent / Math.max(1, totalBudget)) * 100);

  const handleSaveBudget = () => {
    const val = parseFloat(budgetDraftTotal);
    if (!Number.isNaN(val) && val > 0) {
      setTotalBudget(val);
    }
    setBudgetModalOpen(false);
  };

  const handleAddContribution = (e) => {
    e.preventDefault();
    const amt = parseFloat(contribAmount);
    if (!contribGoal || Number.isNaN(amt) || amt <= 0) return;
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== contribGoal.id) return g;
        const nextSaved = Math.min(g.target, g.saved + amt);
        return {
          ...g,
          saved: nextSaved,
          contributions: [
            {
              date: "Dec 11, 2026",
              amount: amt,
              note: contribNote.trim() || "Manual contribution",
            },
            ...g.contributions,
          ],
        };
      })
    );
    setContribAmount("");
    setContribNote("");
    setContribGoal(null);
  };

  const handleSaveGoal = (e) => {
    e.preventDefault();
    const targetVal = parseFloat(goalForm.target);
    if (!goalForm.name.trim() || Number.isNaN(targetVal) || targetVal <= 0) return;
    if (editingGoal) {
      setGoals((prev) =>
        prev.map((g) =>
          g.id === editingGoal.id
            ? { ...g, name: goalForm.name.trim(), target: targetVal, targetDate: goalForm.targetDate }
            : g
        )
      );
    } else {
      setGoals((prev) => [
        ...prev,
        {
          id: String(Date.now()),
          name: goalForm.name.trim(),
          targetDate: goalForm.targetDate,
          saved: 0,
          target: targetVal,
          barClass: "bg-light-primary dark:bg-dark-primary",
          badgeClass:
            "bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container",
          contributions: [],
        },
      ]);
    }
    setGoalModalOpen(false);
    setEditingGoal(null);
  };

  return (
    <AppShell
      pageTitle="Budget & Savings"
      topActions={
        <>
          <button
            type="button"
            onClick={() => setHistoryModalOpen(true)}
            className="inline-flex items-center gap-xs px-md py-sm rounded-button border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low transition duration-state-change whitespace-nowrap"
          >
            <History className="w-4 h-4 shrink-0" />
            <span className="font-label text-label-md">Budget History</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setBudgetDraftTotal(String(totalBudget));
              setBudgetModalOpen(true);
            }}
            className="inline-flex items-center gap-xs px-md py-sm rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:opacity-90 transition duration-state-change whitespace-nowrap"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span className="font-label text-label-md">Create Budget</span>
          </button>
        </>
      }
    >

      {/* Monthly Budget Section */}
      <section className="flex flex-col gap-xl">
        <article className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-xl shadow-[0_2px_12px_rgba(27,27,30,0.04)]">
          <header className="flex items-center justify-between gap-md">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                December 2026 Monthly Budget
              </h2>
            </div>
            <div className="flex items-center gap-sm">
              <button
                type="button"
                onClick={() => {
                  setBudgetDraftTotal(String(totalBudget));
                  setBudgetModalOpen(true);
                }}
                className="px-md py-sm rounded-button border border-light-outline-variant dark:border-dark-outline-variant text-label-md font-label text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low"
              >
                Edit Budget
              </button>
              <button
                type="button"
                onClick={() => setDeleteBudgetOpen(true)}
                className="px-md py-sm rounded-button bg-light-error-container text-light-on-error-container dark:bg-dark-error-container dark:text-dark-on-error-container text-label-md font-label hover:opacity-90"
              >
                Delete Budget
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-stretch">
            {/* Left: Main Budget (Total Allocated Only) */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-md p-xl rounded-card bg-pale-yellow text-charcoal">
              <div className="flex flex-col items-start gap-xs">
                <span className="font-metric text-metric-lg text-charcoal tabular-nums">
                  {symbol}{totalBudget.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className="font-label text-label-md px-sm py-xs rounded-full bg-charcoal text-light-surface tabular-nums">
                  {usedPct.toFixed(1)}% used
                </span>
              </div>
              <div className="flex flex-col items-start gap-xs pt-md">
                <span className="font-title text-title-md text-charcoal font-semibold">
                  Total Allocated Budget
                </span>
              </div>
            </div>

            {/* Right: Allocated to Categories (Dashboard Card Arrangement) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-md">
              {categories.map((cat) => {
                const pct = Math.min(100, Math.round((cat.spent / cat.limit) * 100));
                const isMax = pct >= 100;
                const isWarn = pct >= 75 && pct < 100;
                const barStyle = isMax
                  ? "bg-lavender"
                  : isWarn
                  ? "bg-pale-yellow"
                  : "bg-sage";

                return (
                  <article
                    key={cat.id}
                    className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-lg flex flex-col justify-between gap-md"
                  >
                    <div className="flex flex-col gap-xs">
                      <h3 className="font-title text-title-md font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {cat.name}
                      </h3>
                      <div className="flex items-baseline gap-0.5">
                        <span className="font-metric text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                          {pct}
                        </span>
                        <span className="font-title text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          %
                        </span>
                      </div>
                    </div>

                    <div className="relative w-full h-6 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex items-center">
                      <div
                        className={`h-full rounded-full transition-all ${barStyle}`}
                        style={{ width: `${pct}%` }}
                      />
                      <span className="absolute right-md font-label text-[11px] text-charcoal dark:text-dark-on-surface tabular-nums">
                        {pct >= 75 ? "Alert" : "On Track"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-xs">
                      <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {symbol}{cat.spent.toLocaleString()} / {symbol}{cat.limit.toLocaleString()}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Overall Budget Utilization
              </span>
              <span className="font-label text-label-md font-semibold text-light-warning dark:text-dark-warning tabular-nums">
                {usedPct.toFixed(1)}% used
              </span>
            </div>
            <div className="relative w-full h-6 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex items-center">
              <div
                className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-all"
                style={{ width: `${usedPct}%` }}
              />
              <span className="absolute right-md font-label text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                75% Alert Reached
              </span>
            </div>
          </div>
        </article>
      </section>

      {/* Configure Monthly Budget Modal */}
      <Modal
        open={budgetModalOpen}
        onClose={() => setBudgetModalOpen(false)}
        title="Configure Monthly Budget"
        footer={
          <>
            <button
              type="button"
              onClick={() => setBudgetModalOpen(false)}
              className="px-lg py-sm rounded-button border border-light-outline-variant text-label-lg"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveBudget}
              className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary text-label-lg"
            >
              Save Budget
            </button>
          </>
        }
      >
        <div className="p-2xl flex flex-col gap-lg">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Total Monthly Budget ($)</span>
            <input
              type="number"
              value={budgetDraftTotal}
              onChange={(e) => setBudgetDraftTotal(e.target.value)}
              className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low tabular-nums"
            />
          </label>
          <div className="grid grid-cols-2 gap-md">
            {categories.map((c) => (
              <label key={c.id} className="flex flex-col gap-xs">
                <span className="font-label text-label-md">{c.name} ($)</span>
                <input
                  type="number"
                  value={c.limit}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value) || 0;
                    setCategories((prev) =>
                      prev.map((item) => (item.id === c.id ? { ...item, limit: val } : item))
                    );
                  }}
                  className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low tabular-nums"
                />
              </label>
            ))}
          </div>
        </div>
      </Modal>

      {/* Budget History Modal */}
      <Modal
        open={historyModalOpen}
        onClose={() => setHistoryModalOpen(false)}
        title="Budget History"
        maxWidth="max-w-xl"
        footer={
          <button
            type="button"
            onClick={() => setHistoryModalOpen(false)}
            className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary text-label-lg"
          >
            Close
          </button>
        }
      >
        <div className="p-2xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-outline-variant text-label-md text-light-on-surface-variant">
                <th className="py-sm">Month</th>
                <th className="py-sm text-right">Allocated</th>
                <th className="py-sm text-right">Spent</th>
                <th className="py-sm text-right">Remaining</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant text-body-md tabular-nums">
              {BUDGET_HISTORY.map((row) => (
                <tr key={row.month}>
                  <td className="py-md font-medium">{row.month}</td>
                  <td className="py-md text-right">${row.allocated.toFixed(2)}</td>
                  <td className="py-md text-right">${row.spent.toFixed(2)}</td>
                  <td className="py-md text-right text-light-success">
                    +${(row.allocated - row.spent).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>

      {/* Add Contribution Modal */}
      <Modal
        open={Boolean(contribGoal)}
        onClose={() => setContribGoal(null)}
        title={`Add Contribution — ${contribGoal?.name || ""}`}
        maxWidth="max-w-md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setContribGoal(null)}
              className="px-lg py-sm rounded-button border border-light-outline-variant text-label-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="add-contrib-form"
              className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary text-label-lg"
            >
              Add Contribution
            </button>
          </>
        }
      >
        <form id="add-contrib-form" onSubmit={handleAddContribution} className="p-2xl flex flex-col gap-md">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Amount ($)</span>
            <input
              type="number"
              step="0.01"
              value={contribAmount}
              onChange={(e) => setContribAmount(e.target.value)}
              placeholder="250.00"
              className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Note</span>
            <input
              type="text"
              value={contribNote}
              onChange={(e) => setContribNote(e.target.value)}
              placeholder="Optional note"
              className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
            />
          </label>
        </form>
      </Modal>

      {/* Contribution History Modal */}
      <Modal
        open={Boolean(historyGoal)}
        onClose={() => setHistoryGoal(null)}
        title={`Contribution History — ${historyGoal?.name || ""}`}
        maxWidth="max-w-md"
        footer={
          <button
            type="button"
            onClick={() => setHistoryGoal(null)}
            className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary text-label-lg"
          >
            Close
          </button>
        }
      >
        <div className="p-2xl flex flex-col gap-md">
          {historyGoal?.contributions.map((c, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-md rounded-button bg-light-surface-container-low dark:bg-dark-surface-container-low"
            >
              <div>
                <p className="font-body text-body-md font-medium">{c.note}</p>
                <p className="font-label text-label-sm text-light-on-surface-variant">{c.date}</p>
              </div>
              <span className="font-label text-label-lg text-light-success tabular-nums">
                +${c.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </Modal>

      {/* Create / Edit Goal Modal */}
      <Modal
        open={goalModalOpen}
        onClose={() => setGoalModalOpen(false)}
        title={editingGoal ? "Edit Savings Goal" : "Create Savings Goal"}
        maxWidth="max-w-md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setGoalModalOpen(false)}
              className="px-lg py-sm rounded-button border border-light-outline-variant text-label-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="goal-form"
              className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary text-label-lg"
            >
              Save Goal
            </button>
          </>
        }
      >
        <form id="goal-form" onSubmit={handleSaveGoal} className="p-2xl flex flex-col gap-md">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Goal Name</span>
            <input
              type="text"
              value={goalForm.name}
              onChange={(e) => setGoalForm({ ...goalForm, name: e.target.value })}
              placeholder="e.g., Japan Autumn Trip"
              className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Target Amount ($)</span>
            <input
              type="number"
              value={goalForm.target}
              onChange={(e) => setGoalForm({ ...goalForm, target: e.target.value })}
              placeholder="5000"
              className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Target Date</span>
            <input
              type="text"
              value={goalForm.targetDate}
              onChange={(e) => setGoalForm({ ...goalForm, targetDate: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
            />
          </label>
        </form>
      </Modal>

      {/* Delete Budget Confirmation */}
      <Modal
        open={deleteBudgetOpen}
        onClose={() => setDeleteBudgetOpen(false)}
        maxWidth="max-w-md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeleteBudgetOpen(false)}
              className="px-lg py-sm rounded-button border border-light-outline-variant text-label-lg"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setDeleteBudgetOpen(false)}
              className="px-lg py-sm rounded-button bg-light-error text-light-on-error text-label-lg"
            >
              Delete Budget
            </button>
          </>
        }
      >
        <div className="p-2xl">
          <h2 className="font-headline text-headline-md mb-sm">Delete monthly budget?</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            This will remove your December 2026 category limits.
          </p>
        </div>
      </Modal>

      {/* Delete Goal Confirmation */}
      <Modal
        open={Boolean(deleteGoal)}
        onClose={() => setDeleteGoal(null)}
        maxWidth="max-w-md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeleteGoal(null)}
              className="px-lg py-sm rounded-button border border-light-outline-variant text-label-lg"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setGoals((prev) => prev.filter((g) => g.id !== deleteGoal.id));
                setDeleteGoal(null);
              }}
              className="px-lg py-sm rounded-button bg-light-error text-light-on-error text-label-lg"
            >
              Delete Goal
            </button>
          </>
        }
      >
        <div className="p-2xl">
          <h2 className="font-headline text-headline-md mb-sm">Delete savings goal?</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Are you sure you want to remove &ldquo;{deleteGoal?.name}&rdquo;?
          </p>
        </div>
      </Modal>
    </AppShell>
  );
}
