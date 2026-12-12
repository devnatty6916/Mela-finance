"use client";

import { useState, useEffect } from "react";

export default function WelcomeGreeting() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("mela-welcome-seen") === "true") {
        setVisible(false);
        return;
      }
      return () => {
        try {
          sessionStorage.setItem("mela-welcome-seen", "true");
        } catch {}
      };
    } catch {}
  }, []);

  if (!visible) return <div />;

  return (
    <div>
      <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
        Welcome back, Elena
      </h1>
      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        Here is your financial overview for December 11, 2026.
      </p>
    </div>
  );
}
