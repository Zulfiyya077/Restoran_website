import { NextResponse } from "next/server";
import { saveReservation } from "@/lib/reservation-store";
import { validateReservation, type ReservationInput } from "@/lib/reservations";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Sorğu JSON formatında olmalıdır." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, error: "Rezervasiya məlumatı göndərilməyib." },
      { status: 400 },
    );
  }

  const payload = body as Partial<ReservationInput>;
  const validation = validateReservation(payload);

  if (!validation.ok) {
    return NextResponse.json(
      { ok: false, error: validation.error, errors: validation.errors },
      { status: 400 },
    );
  }

  try {
    const reservation = await saveReservation(validation.value);
    return NextResponse.json(
      {
        ok: true,
        id: reservation.id,
        message: "Rezervasiya sorğunuz qeydə alındı.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to persist reservation", error);
    return NextResponse.json(
      { ok: false, error: "Rezervasiya saxlanılmadı. Bir az sonra yenidən cəhd edin." },
      { status: 500 },
    );
  }
}
