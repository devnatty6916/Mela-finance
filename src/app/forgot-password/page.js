"use client";

import { useState } from "react";
import Link from "next/link";
import { Landmark, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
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
              Reset your password
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Enter your email and we&apos;ll send you a reset link.
            </p>
          </header>

          {sent ? (
            <div className="p-lg rounded-button bg-light-success-soft text-light-success dark:bg-dark-success-soft dark:text-dark-success flex items-center gap-sm text-body-md">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>If an account exists for {email}, a reset link has been sent (demo).</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md">Email Address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena.rostova@mela.app"
                  className="px-md py-sm rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
                />
              </label>
              <button
                type="submit"
                className="w-full px-lg py-md rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90"
              >
                Send Reset Link
              </button>
            </form>
          )}

          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-xs font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Sign In</span>
          </Link>
        </article>
      </div>
    </div>
  );
}
