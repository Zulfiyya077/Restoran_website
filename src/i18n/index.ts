import { messages, type Locale } from "./messages";

export { locales, localeLabels, messages, type Locale, type Messages } from "./messages";

export const LANG_COOKIE = "quzetti-lang";
export const defaultLocale: Locale = "az";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "az" || value === "ru" || value === "en";
}

function lookup(tree: unknown, key: string): unknown {
  return key.split(".").reduce<unknown>((node, part) => {
    if (node && typeof node === "object" && part in node) {
      return (node as Record<string, unknown>)[part];
    }
    return undefined;
  }, tree);
}

export function translate(locale: Locale, key: string, vars?: Record<string, string>): string {
  const raw = lookup(messages[locale], key) ?? lookup(messages.az, key);
  if (typeof raw !== "string") return key;
  if (!vars) return raw;
  return Object.entries(vars).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, value),
    raw,
  );
}

export function list(locale: Locale, key: string): readonly string[] {
  const raw = lookup(messages[locale], key) ?? lookup(messages.az, key);
  return Array.isArray(raw) ? raw.map(String) : [];
}
