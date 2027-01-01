"use client";

import { locales, localeLabels } from "@/i18n";
import { useT } from "./LanguageProvider";
import { cn } from "@/lib/utils";

export default function LanguageSwitch({ className }: { className?: string }) {
  const { locale, setLocale } = useT();

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn("flex items-center gap-1 rounded-full border border-quzetti-gold/30 px-1.5 py-1", className)}
    >
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
          className={cn(
            "min-h-8 min-w-8 rounded-full px-2 text-[10px] font-black tracking-widest transition-colors",
            locale === code
              ? "bg-quzetti-gold text-quzetti-green"
              : "text-quzetti-gold/80 hover:text-quzetti-gold",
          )}
        >
          {localeLabels[code]}
        </button>
      ))}
    </div>
  );
}
