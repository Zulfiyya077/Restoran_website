export const SEASONS = ["qis", "yaz", "yay", "payiz"] as const;

export type Season = (typeof SEASONS)[number];

const LABELS: Record<Season, string> = {
  qis: "Qış",
  yaz: "Yaz",
  yay: "Yay",
  payiz: "Payız",
};

export function isSeason(value: string | null | undefined): value is Season {
  return SEASONS.includes(value as Season);
}

export function seasonFromBakuDate(date = new Date()): Season {
  const month = Number(
    new Intl.DateTimeFormat("en", { timeZone: "Asia/Baku", month: "numeric" }).format(date),
  );
  if (month === 12 || month <= 2) return "qis";
  if (month <= 5) return "yaz";
  if (month <= 8) return "yay";
  return "payiz";
}

export function seasonFromSearch(search: string): Season | null {
  const value = new URLSearchParams(search).get("fesil")?.toLowerCase() ?? "";
  return isSeason(value) ? value : null;
}

export function seasonLabel(season: Season): string {
  return LABELS[season];
}
