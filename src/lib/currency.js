"use client";

import { useState, useEffect } from "react";

export const CURRENCY_MAP = {
  "ETB (Br) — Ethiopian Birr": { code: "ETB", symbol: "Br " },
  "USD ($) — US Dollar": { code: "USD", symbol: "$" },
  "EUR (€) — Euro": { code: "EUR", symbol: "€" },
  "GBP (£) — British Pound": { code: "GBP", symbol: "£" },
  "JPY (¥) — Japanese Yen": { code: "JPY", symbol: "¥" },
};

const DEFAULT_CURRENCY = "ETB (Br) — Ethiopian Birr";

export function useCurrency() {
  const [currencyKey, setCurrencyKey] = useState(DEFAULT_CURRENCY);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sl-currency");
      if (saved && CURRENCY_MAP[saved]) {
        setCurrencyKey(saved);
      }
    } catch {}
  }, []);

  const setCurrency = (nextKey) => {
    setCurrencyKey(nextKey);
    try {
      localStorage.setItem("sl-currency", nextKey);
    } catch {}
  };

  const info = CURRENCY_MAP[currencyKey] || CURRENCY_MAP[DEFAULT_CURRENCY];
  return { currencyKey, setCurrency, symbol: info.symbol, code: info.code };
}
