"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

const MAX_WIDTH_MAP = {
  "max-w-md": "448px",
  "max-w-lg": "512px",
  "max-w-xl": "576px",
};

export default function Modal({
  open,
  onClose,
  title,
  maxWidth = "max-w-lg",
  children,
  footer,
}) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 p-lg"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        style={{ width: "92vw", maxWidth: MAX_WIDTH_MAP[maxWidth] || "512px" }}
        className="mela-modal-enter shrink-0 max-h-[85vh] flex flex-col rounded-modal bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden"
      >
        {title && (
          <header className="shrink-0 flex items-center justify-between px-xl py-lg border-b border-light-outline-variant dark:border-dark-outline-variant">
            <h2 className="font-headline text-headline-md">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-sm rounded-button text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low transition duration-state-change"
            >
              <X className="w-5 h-5" />
            </button>
          </header>
        )}
        <div className="flex-1 overflow-y-auto">{children}</div>
        {footer && (
          <footer className="shrink-0 flex justify-end gap-md px-xl py-md border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
            {footer}
          </footer>
        )}
      </div>
    </div>
  );
}
