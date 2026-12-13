"use client";

import { useState, useMemo } from "react";
import {
  Download,
  Table2,
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import Modal from "@/components/ui/Modal";
import SelectMenu from "@/components/ui/SelectMenu";
import {
  INITIAL_TRANSACTIONS,
  TRANSACTION_CATEGORIES,
  PAYMENT_METHODS,
} from "@/data/transactionsData";
import { useCurrency } from "@/lib/currency";

const PER_PAGE = 15;

export default function TransactionsPage() {
  const { symbol } = useCurrency();
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [dateRange, setDateRange] = useState("30d");
  const [sortBy, setSortBy] = useState("date-desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [exportNotice, setExportNotice] = useState(null);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);

  // Modals state
  const [addOpen, setAddOpen] = useState(false);
  const [viewTx, setViewTx] = useState(null);
  const [editTx, setEditTx] = useState(null);
  const [deleteTx, setDeleteTx] = useState(null);

  // Add form state
  const [newForm, setNewForm] = useState({
    name: "",
    amount: "",
    type: "expense",
    cat: "Groceries",
    isoDate: "2026-12-11",
    method: PAYMENT_METHODS[0],
    note: "",
  });
  const [formError, setFormError] = useState("");

  // Edit form state
  const [editForm, setEditForm] = useState({
    name: "",
    amount: "",
    cat: "",
  });

  const filteredTransactions = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = transactions.filter((r) => {
      if (activeTab !== "all" && r.type !== activeTab) return false;
      if (categoryFilter !== "all" && r.cat !== categoryFilter) return false;
      if (
        q &&
        !r.name.toLowerCase().includes(q) &&
        !r.cat.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "amount-desc") {
      list = [...list].sort((a, b) => b.amount - a.amount);
    } else if (sortBy === "amount-asc") {
      list = [...list].sort((a, b) => a.amount - b.amount);
    } else if (sortBy === "date-asc") {
      list = [...list].reverse();
    }
    return list;
  }, [transactions, activeTab, categoryFilter, search, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * PER_PAGE;
  const pageSlice = filteredTransactions.slice(startIdx, startIdx + PER_PAGE);

  const handleExport = (format) => {
    setExportNotice(
      `Exported ${filteredTransactions.length} transactions as ${format}.`
    );
    setTimeout(() => setExportNotice(null), 3500);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const parsedAmount = parseFloat(newForm.amount);
    if (!newForm.name.trim() || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setFormError("Please enter a valid transaction name and positive amount.");
      return;
    }
    const dateObj = new Date(newForm.isoDate + "T00:00:00");
    const formattedDate = dateObj.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
    const entry = {
      id: Date.now(),
      name: newForm.name.trim(),
      cat: newForm.cat,
      date: formattedDate,
      isoDate: newForm.isoDate,
      method: newForm.method,
      type: newForm.type,
      amount: parsedAmount,
      note: newForm.note.trim() || "Added manually",
    };
    setTransactions((prev) => [entry, ...prev]);
    setAddOpen(false);
    setFormError("");
    setNewForm({
      name: "",
      amount: "",
      type: "expense",
      cat: "Groceries",
      isoDate: "2026-12-11",
      method: PAYMENT_METHODS[0],
      note: "",
    });
    setCurrentPage(1);
  };

  const openEditModal = (tx) => {
    setEditTx(tx);
    setEditForm({
      name: tx.name,
      amount: String(tx.amount),
      cat: tx.cat,
    });
  };

  const handleEditSave = () => {
    const parsed = parseFloat(editForm.amount);
    if (!editForm.name.trim() || Number.isNaN(parsed) || parsed <= 0) return;
    setTransactions((prev) =>
      prev.map((item) =>
        item.id === editTx.id
          ? {
              ...item,
              name: editForm.name.trim(),
              amount: parsed,
              cat: editForm.cat.trim() || item.cat,
            }
          : item
      )
    );
    setEditTx(null);
  };

  const handleDeleteConfirm = () => {
    if (!deleteTx) return;
    setTransactions((prev) => prev.filter((item) => item.id !== deleteTx.id));
    setDeleteTx(null);
  };

  return (
    <AppShell
      pageTitle="Transactions"
      topActions={
        <>
          <div className="relative">
            <button
              type="button"
              onClick={() => setExportMenuOpen((prev) => !prev)}
              aria-label="Export transactions"
              title="Export transactions"
              className="p-sm rounded-button border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low transition duration-state-change"
            >
              <Download className="w-4 h-4" />
            </button>

            {exportMenuOpen && (
              <div className="absolute right-0 mt-sm w-44 rounded-dropdown bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-lg py-xs z-30">
                <button
                  type="button"
                  onClick={() => {
                    handleExport("CSV");
                    setExportMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-sm px-md py-sm text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                >
                  <Download className="w-4 h-4" />
                  <span>Export as CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleExport("Excel (.xlsx)");
                    setExportMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-sm px-md py-sm text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                >
                  <Table2 className="w-4 h-4" />
                  <span>Export as Excel</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex items-center gap-xs px-md py-sm rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary hover:opacity-90 transition duration-state-change"
          >
            <Plus className="w-4 h-4" />
            <span className="font-label text-label-md">Add Transaction</span>
          </button>
        </>
      }
    >

      {exportNotice && (
        <div className="px-lg py-md rounded-button bg-light-success-soft text-light-success dark:bg-dark-success-soft dark:text-dark-success font-label text-label-md">
          {exportNotice}
        </div>
      )}

      {/* Transaction Table */}
      <section className="w-full lg:w-[95%] mx-auto lg:h-[calc(100vh-110px)] flex flex-col bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shadow-[0_2px_12px_rgba(27,27,30,0.04)]">
        {/* Tabs & Filter Bar */}
        <div className="p-md border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-md">
          {/* Tabs */}
          <div
            className="flex items-center gap-xs bg-light-surface-container-low dark:bg-dark-surface-container-low p-1 rounded-button border border-light-outline-variant dark:border-dark-outline-variant"
            role="tablist"
          >
            {[
              { key: "all", label: "All Transactions" },
              { key: "income", label: "Income" },
              { key: "expense", label: "Expenses" },
            ].map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab.key);
                    setCurrentPage(1);
                  }}
                  className={`px-md py-1 rounded-sm text-[11px] font-label transition duration-state-change ${
                    active
                      ? "bg-charcoal text-light-surface dark:bg-dark-primary dark:text-dark-on-primary"
                      : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Filter & Sort Controls */}
          <div className="flex flex-wrap items-center gap-sm">
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-sm pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Filter by name..."
                className="pl-8 pr-sm py-1.5 rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-label-md text-light-on-surface dark:text-dark-on-surface w-44 focus:border-light-primary outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              />
            </div>

            <SelectMenu
              value={categoryFilter}
              onChange={(val) => {
                setCategoryFilter(val);
                setCurrentPage(1);
              }}
              ariaLabel="Filter by category"
              buttonLabel="Category"
              options={[
                { value: "all", label: "All Categories" },
                ...TRANSACTION_CATEGORIES.map((c) => ({ value: c, label: c })),
              ]}
            />

            <SelectMenu
              value={dateRange}
              onChange={setDateRange}
              ariaLabel="Date range"
              buttonLabel="Date"
              options={[
                { value: "30d", label: "Last 30 Days" },
                { value: "90d", label: "Last 90 Days" },
                { value: "2026", label: "Full Year 2026" },
              ]}
            />

            <SelectMenu
              value={sortBy}
              onChange={setSortBy}
              ariaLabel="Sort transactions"
              buttonLabel="Sort"
              options={[
                { value: "date-desc", label: "Newest First" },
                { value: "date-asc", label: "Oldest First" },
                { value: "amount-desc", label: "Highest Amount" },
                { value: "amount-asc", label: "Lowest Amount" },
              ]}
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10">
              <tr className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <th scope="col" className="px-lg py-md font-label text-label-md">
                  Transaction Name
                </th>
                <th scope="col" className="px-lg py-md font-label text-label-md">
                  Category
                </th>
                <th scope="col" className="px-lg py-md font-label text-label-md">
                  Date
                </th>
                <th scope="col" className="px-lg py-md font-label text-label-md">
                  Payment Method
                </th>
                <th scope="col" className="px-lg py-md font-label text-label-md">
                  Type
                </th>
                <th scope="col" className="px-lg py-md text-right font-label text-label-md">
                  Amount
                </th>
                <th scope="col" className="px-lg py-md text-right font-label text-label-md">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {pageSlice.map((r) => {
                const isInc = r.type === "income";
                return (
                  <tr
                    key={r.id}
                    className="hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low transition duration-state-change"
                  >
                    <td className="px-lg py-md">
                      <span className="font-body text-body-md font-medium text-light-on-surface dark:text-dark-on-surface">
                        {r.name}
                      </span>
                    </td>
                    <td className="px-lg py-md">
                      <span className="font-label text-label-md px-sm py-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface">
                        {r.cat}
                      </span>
                    </td>
                    <td className="px-lg py-md">
                      <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {r.date}
                      </span>
                    </td>
                    <td className="px-lg py-md">
                      <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {r.method}
                      </span>
                    </td>
                    <td className="px-lg py-md">
                      <span
                        className={`font-label text-label-md px-sm py-xs rounded-full ${
                          isInc
                            ? "bg-light-success-soft text-light-success dark:bg-dark-success-soft dark:text-dark-success"
                            : "bg-light-surface-container text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface"
                        }`}
                      >
                        {isInc ? "Income" : "Expense"}
                      </span>
                    </td>
                    <td className="px-lg py-md text-right">
                      <span
                        className={`font-body text-body-md font-semibold tabular-nums ${
                          isInc
                            ? "text-light-success dark:text-dark-success"
                            : "text-light-on-surface dark:text-dark-on-surface"
                        }`}
                      >
                        {isInc ? "+" : "-"}{symbol}{r.amount.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-lg py-md text-right">
                      <div className="inline-flex items-center gap-xs">
                        <button
                          type="button"
                          onClick={() => setViewTx(r)}
                          aria-label="View details"
                          className="p-xs rounded-button text-light-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                        >
                          <Eye className="w-[18px] h-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(r)}
                          aria-label="Edit transaction"
                          className="p-xs rounded-button text-light-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                        >
                          <Pencil className="w-[18px] h-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTx(r)}
                          aria-label="Delete transaction"
                          className="p-xs rounded-button text-light-error dark:text-dark-error hover:bg-light-error-container/40"
                        >
                          <Trash2 className="w-[18px] h-[18px]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {pageSlice.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-lg py-3xl text-center font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    No transactions match your current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="shrink-0 flex items-center justify-end gap-md px-lg py-md border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <div className="flex items-center gap-sm">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-md py-xs rounded-button border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface dark:hover:bg-dark-surface disabled:opacity-40 font-label text-label-md"
            >
              Previous
            </button>
            <span className="font-label text-label-md px-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-md py-xs rounded-button border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface dark:hover:bg-dark-surface disabled:opacity-40 font-label text-label-md"
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Add Transaction Modal */}
      <Modal
        open={addOpen}
        onClose={() => {
          setAddOpen(false);
          setFormError("");
        }}
        title="Add Transaction"
        footer={
          <>
            <button
              type="button"
              onClick={() => {
                setAddOpen(false);
                setFormError("");
              }}
              className="px-lg py-sm rounded-button border border-light-outline-variant dark:border-dark-outline-variant text-label-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="add-tx-form"
              className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-label-lg"
            >
              Save Transaction
            </button>
          </>
        }
      >
        <form
          id="add-tx-form"
          onSubmit={handleAddSubmit}
          className="p-2xl grid grid-cols-2 gap-lg"
        >
          {formError && (
            <p className="col-span-2 text-body-md text-light-error dark:text-dark-error">
              {formError}
            </p>
          )}
          <label className="col-span-2 flex flex-col gap-xs">
            <span className="font-label text-label-md">Transaction Name</span>
            <input
              type="text"
              value={newForm.name}
              onChange={(e) => setNewForm({ ...newForm, name: e.target.value })}
              placeholder="e.g., Whole Foods Market"
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Amount ($)</span>
            <input
              type="number"
              step="0.01"
              value={newForm.amount}
              onChange={(e) => setNewForm({ ...newForm, amount: e.target.value })}
              placeholder="0.00"
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Type</span>
            <select
              value={newForm.type}
              onChange={(e) => setNewForm({ ...newForm, type: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Category</span>
            <select
              value={newForm.cat}
              onChange={(e) => setNewForm({ ...newForm, cat: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            >
              {TRANSACTION_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Date</span>
            <input
              type="date"
              value={newForm.isoDate}
              onChange={(e) => setNewForm({ ...newForm, isoDate: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            />
          </label>
          <label className="col-span-2 flex flex-col gap-xs">
            <span className="font-label text-label-md">Payment Method</span>
            <select
              value={newForm.method}
              onChange={(e) => setNewForm({ ...newForm, method: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            >
              {PAYMENT_METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </label>
          <label className="col-span-2 flex flex-col gap-xs">
            <span className="font-label text-label-md">Description</span>
            <textarea
              rows={2}
              value={newForm.note}
              onChange={(e) => setNewForm({ ...newForm, note: e.target.value })}
              placeholder="Optional note or receipt reference"
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            />
          </label>
        </form>
      </Modal>

      {/* View Transaction Details Modal */}
      <Modal
        open={Boolean(viewTx)}
        onClose={() => setViewTx(null)}
        title="Transaction Details"
        maxWidth="max-w-md"
        footer={
          <button
            type="button"
            onClick={() => setViewTx(null)}
            className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-label-lg"
          >
            Close
          </button>
        }
      >
        {viewTx && (
          <div className="p-2xl flex flex-col gap-md">
            <div className="flex justify-between">
              <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Merchant
              </span>
              <span className="text-body-md font-semibold">{viewTx.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Amount
              </span>
              <span className="text-body-md font-bold tabular-nums">
                {symbol}{viewTx.amount.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Category
              </span>
              <span className="text-body-md">{viewTx.cat}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Date
              </span>
              <span className="text-body-md tabular-nums">{viewTx.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Payment Method
              </span>
              <span className="text-body-md">{viewTx.method}</span>
            </div>
            <div className="pt-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant block mb-xs">
                Notes
              </span>
              <p className="text-body-md">{viewTx.note}</p>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Transaction Modal */}
      <Modal
        open={Boolean(editTx)}
        onClose={() => setEditTx(null)}
        title="Edit Transaction"
        footer={
          <>
            <button
              type="button"
              onClick={() => setEditTx(null)}
              className="px-lg py-sm rounded-button border border-light-outline-variant dark:border-dark-outline-variant text-label-lg"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleEditSave}
              className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-label-lg"
            >
              Save Changes
            </button>
          </>
        }
      >
        <div className="p-2xl grid grid-cols-2 gap-lg">
          <label className="col-span-2 flex flex-col gap-xs">
            <span className="font-label text-label-md">Transaction Name</span>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Amount ($)</span>
            <input
              type="number"
              step="0.01"
              value={editForm.amount}
              onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Category</span>
            <input
              type="text"
              value={editForm.cat}
              onChange={(e) => setEditForm({ ...editForm, cat: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
            />
          </label>
        </div>
      </Modal>

      {/* Delete Confirmation Dialog */}
      <Modal
        open={Boolean(deleteTx)}
        onClose={() => setDeleteTx(null)}
        maxWidth="max-w-md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeleteTx(null)}
              className="px-lg py-sm rounded-button border border-light-outline-variant dark:border-dark-outline-variant text-label-lg"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDeleteConfirm}
              className="px-lg py-sm rounded-button bg-light-error text-light-on-error text-label-lg"
            >
              Delete Entry
            </button>
          </>
        }
      >
        <div className="p-2xl">
          <h2 className="font-headline text-headline-md mb-sm">
            Delete transaction?
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            This entry will be permanently removed from your December ledger and
            reports.
          </p>
        </div>
      </Modal>
    </AppShell>
  );
}
