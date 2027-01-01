// Same rules as the site's `src/lib/reservations.ts`. Change both together
// until the form is switched over to this API.

export const MIN_GUESTS = 1;
export const MAX_GUESTS = 20;

export function isValidGuests(value: string): boolean {
  if (value === '10+') return true;
  if (!/^[1-9]\d?$/.test(value)) return false;
  const count = Number(value);
  return count >= MIN_GUESTS && count <= MAX_GUESTS;
}

export function todayInBaku(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Baku',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export function normalizeAzPhone(raw: string): string | null {
  let national = raw.replace(/\D/g, '');
  if (national.startsWith('994') && national.length === 12) {
    national = national.slice(3);
  } else if (national.startsWith('0') && national.length === 10) {
    national = national.slice(1);
  }
  return /^[1-9]\d{8}$/.test(national) ? `+994${national}` : null;
}

export function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}
