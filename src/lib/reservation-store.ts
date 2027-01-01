import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ReservationInput, ReservationRecord } from "@/lib/reservations";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "reservations.json");

let writeQueue: Promise<void> = Promise.resolve();

async function readReservations(): Promise<ReservationRecord[]> {
  try {
    const raw = await readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as ReservationRecord[]) : [];
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

async function writeReservations(records: ReservationRecord[]): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, `${JSON.stringify(records, null, 2)}\n`, "utf8");
}

export async function saveReservation(input: ReservationInput): Promise<ReservationRecord> {
  const record: ReservationRecord = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  const run = writeQueue.then(async () => {
    const existing = await readReservations();
    existing.push(record);
    await writeReservations(existing);
  });

  writeQueue = run.then(
    () => undefined,
    () => undefined,
  );

  await run;
  return record;
}
