"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Landmark, Eye, EyeOff, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both your email and password.");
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
              Welcome back
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Sign in to access your personal finance workspace.
            </p>
          </header>

          {error && (
            <p className="px-md py-sm rounded-button bg-light-error-container text-light-on-error-container text-label-md">
              {error}
            </p>
          )}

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

            <label className="flex flex-col gap-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md">Password</span>
                <Link
                  href="/forgot-password"
                  className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-md py-sm pr-10 rounded-input border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-md"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-sm text-light-on-surface-variant"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </label>

            <button
              type="submit"
              className="mt-sm w-full inline-flex items-center justify-center gap-sm px-lg py-md rounded-button bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-light-primary dark:text-dark-primary hover:underline"
            >
              Create one
            </Link>
          </p>
        </article>
      </div>
    </div>
  );
}
