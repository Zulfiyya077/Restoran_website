"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { locales, localeLabels } from "@/i18n";
import { useT } from "./LanguageProvider";
import { cn } from "@/lib/utils";

export default function LanguageSwitch({ className }: { className?: string }) {
  const { locale, setLocale, t } = useT();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (rootRef.current?.contains(event.target as Node)) return;
      setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const timer = window.setTimeout(() => {
      document.addEventListener("pointerdown", onPointer);
      document.addEventListener("keydown", onKey);
    }, 0);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative z-[60]", className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={t("nav.language")}
        onPointerDown={(event) => event.stopPropagation()}
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-10 min-w-[4.5rem] items-center justify-center gap-1.5 rounded-full border border-quzetti-gold/40 bg-quzetti-gold px-3 text-[10px] font-black tracking-widest text-quzetti-green"
      >
        {localeLabels[locale]}
        <ChevronDown
          size={14}
          aria-hidden
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={t("nav.language")}
          className="absolute right-0 top-[calc(100%+0.4rem)] z-[70] min-w-[7.5rem] overflow-hidden rounded-2xl border border-quzetti-gold/30 bg-quzetti-green py-1 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
        >
          {locales.map((code) => (
            <li key={code} role="none">
              <button
                type="button"
                role="option"
                aria-selected={locale === code}
                onClick={() => {
                  setLocale(code);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full px-4 py-2.5 text-left text-[10px] font-black tracking-widest transition-colors",
                  locale === code
                    ? "bg-quzetti-gold text-quzetti-green"
                    : "text-quzetti-gold/90 hover:bg-white/5 hover:text-quzetti-gold",
                )}
              >
                {localeLabels[code]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
