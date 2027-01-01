"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { TIME_SLOTS, timeInBaku, todayInBaku } from "@/lib/reservations";
import { cn } from "@/lib/utils";
import { useT } from "@/components/LanguageProvider";

const triggerClass =
    "flex w-full items-center gap-3 rounded-xl border border-quzetti-gold/25 bg-quzetti-green/40 py-3.5 pl-4 pr-4 text-left text-white transition-colors hover:border-quzetti-gold focus:border-quzetti-gold focus:outline-none";

const panelClass =
    "absolute z-30 mt-2 rounded-2xl border border-quzetti-gold/40 bg-quzetti-green p-2 shadow-[0_20px_50px_rgba(0,0,0,0.45)]";

function parseIso(value: string) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
}

function toIso(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function formatDate(value: string, months: readonly string[]) {
    const date = parseIso(value);
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function monthGrid(year: number, month: number) {
    const first = new Date(year, month, 1);
    const startPad = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<number | null> = [
        ...Array.from({ length: startPad }, () => null),
        ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
    ];
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
}

type PickerProps = {
    id: string;
    value: string;
    onChange: (value: string) => void;
    invalid?: boolean;
    describedBy?: string;
};

export function DatePicker({ id, value, onChange, invalid, describedBy }: PickerProps) {
    const { t, list } = useT();
    const weekdays = list("picker.weekdays");
    const months = list("picker.months");
    const rootRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    const min = todayInBaku();
    const selected = value ? parseIso(value) : parseIso(min);
    const [cursor, setCursor] = useState({ year: selected.getFullYear(), month: selected.getMonth() });

    useEffect(() => {
        if (!open) return;
        const onPointer = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        window.addEventListener("mousedown", onPointer);
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("mousedown", onPointer);
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const cells = useMemo(() => monthGrid(cursor.year, cursor.month), [cursor]);

    return (
        <div ref={rootRef} className="relative">
            <button
                id={id}
                type="button"
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-describedby={describedBy}
                data-invalid={invalid || undefined}
                onClick={() => {
                    setCursor({
                        year: selected.getFullYear(),
                        month: selected.getMonth(),
                    });
                    setOpen((current) => !current);
                }}
                className={triggerClass}
            >
                <Calendar className="shrink-0 text-quzetti-gold/70" size={18} />
                <span className={value ? "text-white" : "text-white/35"}>
                    {value ? formatDate(value, months) : t("reserve.pickDate")}
                </span>
            </button>
            {open && (
                <div
                    role="dialog"
                    aria-label={t("reserve.dateDialog")}
                    className={`${panelClass} w-[min(100%,20rem)] p-4`}
                >
                    <div className="mb-3 flex items-center justify-between">
                        <button
                            type="button"
                            aria-label={t("reserve.prevMonth")}
                            className="grid size-9 place-items-center rounded-full text-quzetti-gold hover:bg-white/5"
                            onClick={() =>
                                setCursor((current) => {
                                    const date = new Date(current.year, current.month - 1, 1);
                                    return { year: date.getFullYear(), month: date.getMonth() };
                                })
                            }
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <p className="text-sm font-semibold tracking-wide text-white">
                            {months[cursor.month]} {cursor.year}
                        </p>
                        <button
                            type="button"
                            aria-label={t("reserve.nextMonth")}
                            className="grid size-9 place-items-center rounded-full text-quzetti-gold hover:bg-white/5"
                            onClick={() =>
                                setCursor((current) => {
                                    const date = new Date(current.year, current.month + 1, 1);
                                    return { year: date.getFullYear(), month: date.getMonth() };
                                })
                            }
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                        {weekdays.map((day) => (
                            <span key={day} className="pb-1 text-[10px] font-bold uppercase tracking-wider text-quzetti-gold/70">
                                {day}
                            </span>
                        ))}
                        {cells.map((day, index) => {
                            if (!day) return <span key={`e-${index}`} />;
                            const iso = toIso(new Date(cursor.year, cursor.month, day));
                            const disabled = iso < min;
                            const active = iso === value;
                            return (
                                <button
                                    key={iso}
                                    type="button"
                                    disabled={disabled}
                                    onClick={() => {
                                        onChange(iso);
                                        setOpen(false);
                                    }}
                                    className={cn(
                                        "grid size-9 place-items-center rounded-full text-sm",
                                        disabled && "cursor-not-allowed text-white/20",
                                        !disabled && !active && "text-white/80 hover:bg-quzetti-gold/15 hover:text-quzetti-gold-light",
                                        active && "bg-quzetti-gold font-bold text-quzetti-green",
                                    )}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

export function TimePicker({ id, value, onChange, invalid, describedBy, date }: PickerProps & { date: string }) {
    const { t } = useT();
    const rootRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    const today = todayInBaku();
    const now = timeInBaku();
    const slots = TIME_SLOTS.filter((slot) => date !== today || slot > now);

    useEffect(() => {
        if (!open) return;
        const onPointer = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        window.addEventListener("mousedown", onPointer);
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("mousedown", onPointer);
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    return (
        <div ref={rootRef} className="relative">
            <button
                id={id}
                type="button"
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-describedby={describedBy}
                data-invalid={invalid || undefined}
                onClick={() => setOpen((current) => !current)}
                className={triggerClass}
            >
                <Clock className="shrink-0 text-quzetti-gold/70" size={18} />
                <span className={value ? "text-white" : "text-white/35"}>
                    {value || t("reserve.pickTime")}
                </span>
            </button>
            {open && (
                <div
                    role="listbox"
                    aria-label={t("reserve.timeDialog")}
                    className={`${panelClass} quzetti-scroll max-h-64 w-full overflow-y-auto`}
                >
                    {slots.length === 0 && (
                        <p className="px-3 py-4 text-sm text-white/50">{t("reserve.noSlots")}</p>
                    )}
                    {slots.map((slot) => (
                        <button
                            key={slot}
                            type="button"
                            role="option"
                            aria-selected={slot === value}
                            onClick={() => {
                                onChange(slot);
                                setOpen(false);
                            }}
                            className={cn(
                                "flex w-full items-center rounded-xl px-3 py-2.5 text-sm",
                                slot === value
                                    ? "bg-quzetti-gold font-bold text-quzetti-green"
                                    : "text-white/80 hover:bg-quzetti-gold/15 hover:text-quzetti-gold-light",
                            )}
                        >
                            {slot}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
