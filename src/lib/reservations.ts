export const MIN_GUESTS = 1;
export const MAX_GUESTS = 20;
export const MAX_NOTES = 400;

export const GUEST_PRESETS = [
  { value: "2", label: "2" },
  { value: "4", label: "4" },
  { value: "6", label: "6" },
  { value: "8", label: "8" },
  { value: "10+", label: "VIP 10+" },
] as const;

export type GuestValue = string;

export function isValidGuests(value: string): boolean {
  if (value === "10+") return true;
  if (!/^[1-9]\d?$/.test(value)) return false;
  const count = Number(value);
  return count >= MIN_GUESTS && count <= MAX_GUESTS;
}

export type ReservationInput = {
  name: string;
  phone: string;
  date: string;
  guests: string;
  time: string;
  notes: string;
};

export type ReservationRecord = ReservationInput & {
  id: string;
  createdAt: string;
};

export type ReservationErrorKey =
  | "name"
  | "phone"
  | "dateFormat"
  | "datePast"
  | "guests"
  | "timeFormat"
  | "timeHours"
  | "notes";

export type ReservationFieldErrors = Partial<Record<keyof ReservationInput, ReservationErrorKey>>;

export const TIME_SLOTS = Array.from({ length: 30 }, (_, index) => {
  const minutes = 9 * 60 + index * 30;
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
});

export function todayInBaku(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Baku",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function timeInBaku(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Baku",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function normalizeAzPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");

  let national = digits;
  if (national.startsWith("994") && national.length === 12) {
    national = national.slice(3);
  } else if (national.startsWith("0") && national.length === 10) {
    national = national.slice(1);
  }

  if (!/^[1-9]\d{8}$/.test(national)) {
    return null;
  }

  return `+994${national}`;
}

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function isTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function validateReservation(
  input: Partial<ReservationInput>,
): { ok: true; value: ReservationInput } | { ok: false; errors: ReservationFieldErrors; error: "form" } {
  const errors: ReservationFieldErrors = {};

  const name = typeof input.name === "string" ? input.name.trim().replace(/\s+/g, " ") : "";
  if (name.length < 2 || name.length > 80) {
    errors.name = "name";
  }

  const phoneRaw = typeof input.phone === "string" ? input.phone.trim() : "";
  const phone = normalizeAzPhone(phoneRaw);
  if (!phone) {
    errors.phone = "phone";
  }

  const date = typeof input.date === "string" ? input.date.trim() : "";
  if (!isIsoDate(date)) {
    errors.date = "dateFormat";
  } else if (date < todayInBaku()) {
    errors.date = "datePast";
  }

  const guests = typeof input.guests === "string" ? input.guests.trim() : "";
  if (!isValidGuests(guests)) {
    errors.guests = "guests";
  }

  const time = typeof input.time === "string" ? input.time.trim() : "";
  if (!isTime(time)) {
    errors.time = "timeFormat";
  } else if (time < "09:00" || time > "23:59") {
    errors.time = "timeHours";
  }

  const notes = typeof input.notes === "string" ? input.notes.trim() : "";
  if (notes.length > MAX_NOTES || notes.includes("\0")) {
    errors.notes = "notes";
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      errors,
      error: "form",
    };
  }

  return {
    ok: true,
    value: {
      name,
      phone: phone as string,
      date,
      guests,
      time,
      notes,
    },
  };
}
