"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export default function SelectMenu({
  value,
  onChange,
  options,
  ariaLabel,
  buttonLabel,
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const normalized = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );
  const selected = normalized.find((o) => o.value === value) || normalized[0];

  return (
    <div className={`relative ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="h-9 inline-flex items-center justify-between gap-sm px-md rounded-dropdown border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-[13px] text-light-on-surface dark:text-dark-on-surface hover:border-light-outline dark:hover:border-dark-outline transition duration-state-change whitespace-nowrap"
      >
        <span>{buttonLabel || selected?.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant transition-transform duration-state-change ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="mela-modal-enter absolute left-0 lg:left-auto lg:right-0 mt-xs min-w-full w-max rounded-dropdown bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant py-xs z-40"
        >
          {normalized.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-md px-md py-sm text-left text-[13px] transition duration-state-change ${
                  isSelected
                    ? "bg-light-surface-container-low dark:bg-dark-surface-container-low font-semibold text-light-primary dark:text-dark-primary"
                    : "text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
