"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Landmark, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || form.password.length < 6) {
      setError("Please enter your name, email, and a password of at least 6 characters.");
      return;
    }
    setError("");
    router.push("/");
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-lg py-2xl">
      <div className="w-full max-w-md flex flex-col gap-xl">
        <Link href="/landing" className="flex items-center justify-center gap-md">
          <span className="w-10 h-10 rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary flex items-center justify-center">
            <Landmark className="w-5 h-5" />
          </span>
          <span className="font-headline text-headline-md font-bold text-light-on-surface dark:text-dark-on-surface">
            Mela
          </span>
        </Link>

        <article className="bg-light-surface dark:bg-dark-surface rounded-card border border-light-outline-variant dark:border-dark-outline-variant p-2xl flex flex-col gap-lg">
          <header className="flex flex-col gap-xs text-center">
            <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Create your account
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Start tracking your finances with calm clarity.
            </p>
          </header>

          {error && (
            <p className="px-md py-sm rounded-button bg-light-error-container text-light-on-error-container text-label-md">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-md">
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md">Full Name</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Elena Rostova"
                className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
              />
            </label>

            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md">Email Address</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="elena.rostova@mela.app"
                className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
              />
            </label>

            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md">Password</span>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="At least 6 characters"
                className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
              />
            </label>

            <button
              type="submit"
              className="mt-sm w-full inline-flex items-center justify-center gap-sm px-lg py-md rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90"
            >
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-light-primary dark:text-dark-primary hover:underline"
            >
              Sign in
            </Link>
          </p>
        </article>
      </div>
    </div>
  );
}
