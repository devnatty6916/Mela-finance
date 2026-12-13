"use client";

import { useState } from "react";
import { Plus, CheckCircle2, Pencil, Trash2 } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import Modal from "@/components/ui/Modal";
import { useCurrency } from "@/lib/currency";

const INITIAL_GOALS = [
  {
    id: "kyoto",
    name: "Kyoto Autumn Trip",
    targetDate: "Dec 15, 2026",
    saved: 4200,
    target: 4200,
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
    contributions: [
      { date: "Dec 03, 2026", amount: 320, note: "Freelance retainer slice" },
    ],
  },
];

export default function GoalsPage() {
  const { symbol } = useCurrency();
  const [goals, setGoals] = useState(INITIAL_GOALS);

  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [contribGoal, setContribGoal] = useState(null);
  const [historyGoal, setHistoryGoal] = useState(null);
  const [deleteGoal, setDeleteGoal] = useState(null);

  const [contribAmount, setContribAmount] = useState("");
  const [contribNote, setContribNote] = useState("");
  const [goalForm, setGoalForm] = useState({
    name: "",
    target: "",
    targetDate: "Dec 31, 2027",
  });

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
              date: "Dec 12, 2026",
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
          contributions: [],
        },
      ]);
    }
    setGoalModalOpen(false);
    setEditingGoal(null);
  };

  return (
    <AppShell
      pageTitle="Goals"
      topActions={
        <button
          type="button"
          onClick={() => {
            setEditingGoal(null);
            setGoalForm({ name: "", target: "", targetDate: "Dec 31, 2027" });
            setGoalModalOpen(true);
          }}
          className="inline-flex items-center gap-xs px-md py-sm rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:opacity-90 transition duration-state-change"
        >
          <Plus className="w-4 h-4" />
          <span className="font-label text-label-md">Create Goal</span>
        </button>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-xl items-stretch">
        {goals.map((goal) => {
          const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100));
          const completed = pct >= 100;
          const rem = Math.max(0, goal.target - goal.saved);

          return (
            <article
              key={goal.id}
              className={`rounded-card p-2xl flex flex-col justify-between gap-lg shadow-[0_2px_12px_rgba(27,27,30,0.04)] h-full border ${
                completed
                  ? "bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-success dark:border-dark-success"
                  : "bg-light-surface dark:bg-dark-surface border-light-outline-variant dark:border-dark-outline-variant"
              }`}
            >
              <header className="flex flex-col gap-xs">
                <div className="flex items-center justify-between gap-sm">
                  <div className="flex items-center gap-sm">
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface font-semibold">
                      {goal.name}
                    </h3>
                    {completed && (
                      <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-success-soft text-light-success dark:bg-dark-success-soft dark:text-dark-success text-label-sm font-label">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Goal Reached
                      </span>
                    )}
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {goal.targetDate}
                  </span>
                </div>
                <div className="flex items-baseline gap-0.5">
                  <span className="font-metric text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {pct}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    %
                  </span>
                </div>
              </header>

              <div className="flex flex-col gap-sm">
                <div className="relative w-full h-6 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex items-center">
                  <div
                    className={`h-full rounded-full transition-all ${
                      completed ? "bg-sage" : pct >= 70 ? "bg-pale-yellow" : "bg-lavender"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                  <span className="absolute right-md font-label text-[11px] text-charcoal dark:text-dark-on-surface tabular-nums">
                    {symbol}{rem.toLocaleString()} left
                  </span>
                </div>
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {symbol}{goal.saved.toLocaleString()} / {symbol}{goal.target.toLocaleString()}
                </span>
              </div>

              <footer className="flex items-center justify-between gap-sm pt-md border-t border-light-outline-variant dark:border-dark-outline-variant">
                <div className="flex items-center gap-sm">
                  <button
                    type="button"
                    onClick={() => setHistoryGoal(goal)}
                    className="px-md py-xs rounded-button border border-light-outline-variant dark:border-dark-outline-variant text-label-md"
                  >
                    {completed ? "Contribution History" : "History"}
                  </button>
                  {!completed && (
                    <button
                      type="button"
                      onClick={() => setContribGoal(goal)}
                      className="px-md py-xs rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-label-md"
                    >
                      Add Contribution
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingGoal(goal);
                      setGoalForm({
                        name: goal.name,
                        target: String(goal.target),
                        targetDate: goal.targetDate,
                      });
                      setGoalModalOpen(true);
                    }}
                    aria-label="Edit goal"
                    className="p-xs rounded-button text-light-on-surface-variant hover:bg-light-surface-container-low"
                  >
                    <Pencil className="w-[18px] h-[18px]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteGoal(goal)}
                    aria-label="Delete goal"
                    className="p-xs rounded-button text-light-error hover:bg-light-error-container/40"
                  >
                    <Trash2 className="w-[18px] h-[18px]" />
                  </button>
                </div>
              </footer>
            </article>
          );
        })}
      </div>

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
              form="goals-add-contrib-form"
              className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary text-label-lg"
            >
              Add Contribution
            </button>
          </>
        }
      >
        <form id="goals-add-contrib-form" onSubmit={handleAddContribution} className="p-2xl flex flex-col gap-md">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Amount ({symbol.trim()})</span>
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
                +{symbol}{c.amount.toLocaleString()}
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
              form="goals-page-form"
              className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary text-label-lg"
            >
              Save Goal
            </button>
          </>
        }
      >
        <form id="goals-page-form" onSubmit={handleSaveGoal} className="p-2xl flex flex-col gap-md">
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
            <span className="font-label text-label-md">Target Amount ({symbol.trim()})</span>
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
