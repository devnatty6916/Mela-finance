"use client";

import { useState, useMemo } from "react";
import { Search, Trash2 } from "lucide-react";
import AdminShell from "@/components/layout/AdminShell";
import Modal from "@/components/ui/Modal";
import SelectMenu from "@/components/ui/SelectMenu";

const INITIAL_USERS = [
  { id: "USR-4091", name: "Elena Rostova", email: "elena.rostova@sageledger.app", role: "User", joined: "Jan 14, 2025", status: "Active" },
  { id: "USR-4092", name: "Daniel Cho", email: "daniel.cho@northstar.io", role: "User", joined: "Mar 02, 2025", status: "Active" },
  { id: "USR-4093", name: "Claire Bennett", email: "claire.bennett@domain.org", role: "User", joined: "Dec 11, 2026", status: "Active" },
  { id: "USR-4094", name: "Liam O'Connor", email: "liam.oc@studio.co", role: "User", joined: "Jul 19, 2025", status: "Suspended" },
  { id: "USR-4095", name: "Marcus Vance", email: "marcus.vance@sageledger.app", role: "Admin", joined: "Nov 01, 2024", status: "Active" },
  { id: "USR-4096", name: "Priya Nair", email: "priya.nair@fintech.dev", role: "User", joined: "Sep 22, 2025", status: "Active" },
];

export default function UserManagementPage() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");

  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [deleteUser, setDeleteUser] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", email: "", role: "User" });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      if (statusFilter !== "all" && u.status !== statusFilter) return false;
      if (roleFilter !== "all" && u.role !== roleFilter) return false;
      if (q && !u.name.toLowerCase().includes(q) && !u.email.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [users, search, statusFilter, roleFilter]);

  const toggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "Suspended" ? "Active" : "Suspended" }
          : u
      )
    );
  };

  const openEdit = (u) => {
    setEditUser(u);
    setEditForm({ name: u.name, email: u.email, role: u.role });
  };

  const handleSaveEdit = () => {
    if (!editForm.name.trim() || !editForm.email.trim()) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === editUser.id
          ? { ...u, name: editForm.name.trim(), email: editForm.email.trim(), role: editForm.role }
          : u
      )
    );
    setEditUser(null);
  };

  return (
    <AdminShell pageTitle="User Management">
      <header className="flex items-center justify-between gap-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            User Management
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Manage platform accounts, roles, and access status.
          </p>
        </div>
      </header>

      {/* Search & Filters */}
      <section className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md">
        <div className="relative flex items-center w-full sm:w-72">
          <Search className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-md pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-9 pr-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md outline-none"
          />
        </div>
        <div className="flex items-center gap-md">
          <SelectMenu
            value={statusFilter}
            onChange={setStatusFilter}
            ariaLabel="Filter by status"
            buttonLabel="Status"
            options={[
              { value: "all", label: "All Statuses" },
              { value: "Active", label: "Active" },
              { value: "Suspended", label: "Suspended" },
            ]}
          />
          <SelectMenu
            value={roleFilter}
            onChange={setRoleFilter}
            ariaLabel="Filter by role"
            buttonLabel="Role"
            options={[
              { value: "all", label: "All Roles" },
              { value: "User", label: "User" },
              { value: "Admin", label: "Admin" },
            ]}
          />
        </div>
      </section>

      {/* User Table */}
      <section className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shadow-[0_2px_12px_rgba(27,27,30,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant">
                <th className="px-lg py-md font-label text-label-md">User</th>
                <th className="px-lg py-md font-label text-label-md">Email</th>
                <th className="px-lg py-md font-label text-label-md">Role</th>
                <th className="px-lg py-md font-label text-label-md">Joined</th>
                <th className="px-lg py-md font-label text-label-md">Status</th>
                <th className="px-lg py-md text-right font-label text-label-md">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {filtered.map((u) => {
                const isSusp = u.status === "Suspended";
                const badge = isSusp
                  ? "bg-light-error-container text-light-on-error-container"
                  : "bg-light-success-soft text-light-success";
                return (
                  <tr
                    key={u.id}
                    className="hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                  >
                    <td className="px-lg py-md font-medium">{u.name}</td>
                    <td className="px-lg py-md text-light-on-surface-variant">{u.email}</td>
                    <td className="px-lg py-md">
                      <span className="px-sm py-xs rounded-full bg-light-surface-container dark:bg-dark-surface-container text-label-md">
                        {u.role}
                      </span>
                    </td>
                    <td className="px-lg py-md text-light-on-surface-variant tabular-nums">
                      {u.joined}
                    </td>
                    <td className="px-lg py-md">
                      <span className={`px-sm py-xs rounded-full text-label-md ${badge}`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="px-lg py-md text-right">
                      <div className="inline-flex items-center gap-xs">
                        <button
                          type="button"
                          onClick={() => setViewUser(u)}
                          className="px-sm py-xs rounded-button border border-light-outline-variant text-label-sm"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(u)}
                          className="px-sm py-xs rounded-button border border-light-outline-variant text-label-sm"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleStatus(u.id)}
                          className="px-sm py-xs rounded-button border border-light-outline-variant text-label-sm"
                        >
                          {isSusp ? "Reactivate" : "Suspend"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteUser(u)}
                          aria-label="Delete user"
                          className="p-xs rounded-button text-light-error hover:bg-light-error-container/40"
                        >
                          <Trash2 className="w-[18px] h-[18px]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* User Details Modal */}
      <Modal
        open={Boolean(viewUser)}
        onClose={() => setViewUser(null)}
        title="User Details"
        maxWidth="max-w-md"
        footer={
          <button
            type="button"
            onClick={() => setViewUser(null)}
            className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary"
          >
            Close
          </button>
        }
      >
        {viewUser && (
          <div className="p-2xl flex flex-col gap-md text-body-md">
            <div className="flex justify-between">
              <span className="text-light-on-surface-variant">User ID</span>
              <span className="font-semibold tabular-nums">{viewUser.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-light-on-surface-variant">Full Name</span>
              <span className="font-semibold">{viewUser.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-light-on-surface-variant">Email</span>
              <span>{viewUser.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-light-on-surface-variant">Role</span>
              <span>{viewUser.role}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-light-on-surface-variant">Joined</span>
              <span className="tabular-nums">{viewUser.joined}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-light-on-surface-variant">Status</span>
              <span>{viewUser.status}</span>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit User Modal */}
      <Modal
        open={Boolean(editUser)}
        onClose={() => setEditUser(null)}
        title="Edit User"
        maxWidth="max-w-md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setEditUser(null)}
              className="px-lg py-sm rounded-button border border-light-outline-variant"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveEdit}
              className="px-lg py-sm rounded-button bg-light-primary text-light-on-primary"
            >
              Save Changes
            </button>
          </>
        }
      >
        <div className="p-2xl flex flex-col gap-md">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Full Name</span>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Email</span>
            <input
              type="email"
              value={editForm.email}
              onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
              className="px-md py-sm rounded-input border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md">Role</span>
            <select
              value={editForm.role}
              onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
              className="px-md py-sm rounded-dropdown border border-light-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
            >
              <option>User</option>
              <option>Admin</option>
            </select>
          </label>
        </div>
      </Modal>

      {/* Delete User Confirmation */}
      <Modal
        open={Boolean(deleteUser)}
        onClose={() => setDeleteUser(null)}
        maxWidth="max-w-md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeleteUser(null)}
              className="px-lg py-sm rounded-button border border-light-outline-variant"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setUsers((prev) => prev.filter((u) => u.id !== deleteUser.id));
                setDeleteUser(null);
              }}
              className="px-lg py-sm rounded-button bg-light-error text-light-on-error"
            >
              Delete Account
            </button>
          </>
        }
      >
        <div className="p-2xl">
          <h2 className="font-headline text-headline-md text-light-error mb-sm">
            Delete user account?
          </h2>
          <p className="text-body-md text-light-on-surface-variant">
            This permanently removes the user account and revokes all active sessions.
          </p>
        </div>
      </Modal>
    </AdminShell>
  );
}
