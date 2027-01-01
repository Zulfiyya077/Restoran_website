import type { Locale } from "@/i18n";
import catalog from "@/lib/menu-catalog.json";

export const menuCategories = [
  "newYear",
  "breakfast",
  "hotStarters",
  "coldStarters",
  "soups",
  "kebabs",
  "pilafs",
  "saj",
  "fish",
  "mains",
  "salads",
  "pizza",
  "pasta",
  "burgers",
  "desserts",
  "dough",
  "sides",
  "sauces",
  "banquet",
  "drinks",
] as const;

export type MenuCategory = (typeof menuCategories)[number];
export type MenuDrinkFX = "tea" | "cola" | "sparkle" | "foam";

export type MenuDish = {
  id: number;
  name: string;
  price: string;
  category: MenuCategory;
  image: string;
  descAz: string | null;
  descRu: string | null;
  descEn: string | null;
  group?: string;
  fx?: MenuDrinkFX;
};

export const menuItems = catalog as MenuDish[];

/** Mohito, cola and a few house drinks float to the top of İçkilər. */
const FEATURED_DRINK_IDS = [218, 221, 175, 179, 262, 234, 249, 191, 189];

export const drinkGroups: string[] = [
  ...new Set(
    menuItems
      .filter((item) => item.category === "drinks" && item.group)
      .map((item) => item.group as string),
  ),
];

export function dishesInCategory(category: MenuCategory): MenuDish[] {
  const items = menuItems.filter((item) => item.category === category);
  if (category !== "drinks") return items;
  return [...items].sort((a, b) => {
    const ai = FEATURED_DRINK_IDS.indexOf(a.id);
    const bi = FEATURED_DRINK_IDS.indexOf(b.id);
    const aRank = ai === -1 ? FEATURED_DRINK_IDS.length : ai;
    const bRank = bi === -1 ? FEATURED_DRINK_IDS.length : bi;
    return aRank - bRank;
  });
}

export function dishBlurb(
  item: MenuDish,
  locale: Locale,
  fallback: string,
): string {
  const text =
    locale === "ru" ? item.descRu : locale === "en" ? item.descEn : item.descAz;
  return text || fallback;
}

const CYR_LATIN: Record<string, string> = {
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ё: "e",
  ж: "zh",
  з: "z",
  и: "i",
  й: "y",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "h",
  ц: "c",
  ч: "ch",
  ш: "sh",
  щ: "sh",
  ъ: "",
  ы: "i",
  ь: "",
  э: "e",
  ю: "yu",
  я: "ya",
};

/** Fold AZ/RU letters so "lule" matches "Lülə", "плов" matches "Plov", and "i" matches "İ/ı". */
export function foldSearch(text: string): string {
  return text
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .replace(/ı/g, "i")
    .toLowerCase()
    .replace(/[а-яё]/g, (ch) => CYR_LATIN[ch] ?? ch)
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ə/g, "e")
    .replace(/\s+/g, " ")
    .trim();
}

/** Search the whole catalog. Every query token must prefix a word in name, group, or description. */
export function searchDishes(query: string): MenuDish[] {
  const tokens = foldSearch(query)
    .split(" ")
    .filter((token) => token.length >= 2);
  if (tokens.length === 0) return [];
  return menuItems.filter((item) => {
    const words = foldSearch(
      [item.name, item.descAz, item.descRu, item.descEn, item.group]
        .filter(Boolean)
        .join(" "),
    ).split(" ");
    return tokens.every((token) => words.some((word) => word.startsWith(token)));
  });
}
