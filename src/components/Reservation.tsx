"use client";

import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import { Users, Send, CheckCircle2, Phone, User, Minus, Plus, StickyNote } from 'lucide-react';
import Image from 'next/image';
import { GUEST_PRESETS, MAX_GUESTS, MAX_NOTES, MIN_GUESTS, validateReservation, type ReservationFieldErrors } from '@/lib/reservations';
import { DatePicker, TimePicker } from '@/components/ReservationPickers';
import { useT } from '@/components/LanguageProvider';
import { cn } from '@/lib/utils';

const fieldClass =
    "w-full bg-white/5 border border-white/10 rounded-xl pl-14 pr-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-quzetti-gold transition-colors";

const emptyForm = { name: '', phone: '', date: '', guests: '2', time: '', notes: '' };

export default function Reservation() {
    const { t } = useT();
    const reduceMotion = useReducedMotion();
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

    const [formData, setFormData] = useState(emptyForm);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<ReservationFieldErrors>({});

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const local = validateReservation(formData);
        if (!local.ok) {
            setFieldErrors(local.errors);
            setError(t('errors.form'));
            return;
        }

        setIsSubmitting(true);
        setFieldErrors({});

        try {
            const response = await fetch('/api/reservations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const payload = await response.json().catch(() => null) as
                | { ok?: boolean; error?: string; errors?: ReservationFieldErrors }
                | null;

            if (!response.ok || !payload?.ok) {
                setFieldErrors(payload?.errors ?? {});
                setError(t(`errors.${payload?.error === 'form' ? 'form' : 'submit'}`));
                return;
            }

            setIsSuccess(true);
            setFormData(emptyForm);
        } catch {
            setError(t('errors.network'));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section ref={containerRef} id="reservation" className="relative overflow-hidden py-16 md:py-32 px-6 md:px-12 bg-quzetti-green">
            {/* Parallax Background Reveal */}
            <div className="absolute inset-0 z-0">
                <motion.div style={reduceMotion ? undefined : { y }} className="absolute inset-0 h-[120%] -top-[10%]">
                    <Image
                        src="/images/menu/3014609.jpg"
                        alt=""
                        fill
                        sizes="100vw"
                        className="object-cover brightness-[0.2] blur-[2px]"
                    />
                </motion.div>
                {/* Overlays for depth and readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-quzetti-green via-transparent to-quzetti-green" />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-quzetti-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-quzetti-gold/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-4xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-serif font-bold text-quzetti-gold mb-4"
                    >
                        {t('reserve.title')}
                    </motion.h2>
                    <p className="text-white/60 font-medium tracking-widest uppercase text-sm">
                        {t('reserve.subtitle')}
                    </p>
                </div>

                <div className="glass p-6 md:p-12 rounded-[2rem] border border-quzetti-gold/20 shadow-2xl relative">
                    <AnimatePresence mode="wait">
                        {!isSuccess ? (
                            <motion.form
                                key="form"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                onSubmit={handleSubmit}
                                noValidate
                                className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7"
                            >
                                <div className="space-y-2">
                                    <label htmlFor="reservation-name" className="text-quzetti-gold text-xs font-bold uppercase tracking-widest">{t('reserve.name')}</label>
                                    <div className="relative">
                                        <User className="absolute left-6 top-1/2 -translate-y-1/2 text-quzetti-gold/50" size={18} />
                                        <input
                                            id="reservation-name"
                                            type="text"
                                            name="name"
                                            aria-invalid={!!fieldErrors.name}
                                            aria-describedby={fieldErrors.name ? 'reservation-name-error' : undefined}
                                            autoComplete="name"
                                            placeholder={t('reserve.namePh')}
                                            value={formData.name}
                                            onChange={(e) => {
                                                setFormData({ ...formData, name: e.target.value });
                                                if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: undefined });
                                            }}
                                            className={fieldClass}
                                        />
                                    </div>
                                    {fieldErrors.name && <p id="reservation-name-error" className="text-red-300 text-xs">{t(`errors.${fieldErrors.name}`)}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="reservation-phone" className="text-quzetti-gold text-xs font-bold uppercase tracking-widest">{t('reserve.phone')}</label>
                                    <div className="relative">
                                        <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-quzetti-gold/50" size={18} />
                                        <input
                                            id="reservation-phone"
                                            type="tel"
                                            name="phone"
                                            aria-invalid={!!fieldErrors.phone}
                                            aria-describedby={fieldErrors.phone ? 'reservation-phone-error' : undefined}
                                            autoComplete="tel"
                                            placeholder="+994 (__) ___-__-__"
                                            value={formData.phone}
                                            onChange={(e) => {
                                                setFormData({ ...formData, phone: e.target.value });
                                                if (fieldErrors.phone) setFieldErrors({ ...fieldErrors, phone: undefined });
                                            }}
                                            className={fieldClass}
                                        />
                                    </div>
                                    {fieldErrors.phone && <p id="reservation-phone-error" className="text-red-300 text-xs">{t(`errors.${fieldErrors.phone}`)}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="reservation-date" className="text-quzetti-gold text-xs font-bold uppercase tracking-widest">{t('reserve.date')}</label>
                                    <DatePicker
                                        id="reservation-date"
                                        value={formData.date}
                                        invalid={!!fieldErrors.date}
                                        describedBy={fieldErrors.date ? 'reservation-date-error' : undefined}
                                        onChange={(date) => setFormData({ ...formData, date, time: '' })}
                                    />
                                    {fieldErrors.date && <p id="reservation-date-error" className="text-red-300 text-xs">{t(`errors.${fieldErrors.date}`)}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="reservation-time" className="text-quzetti-gold text-xs font-bold uppercase tracking-widest">{t('reserve.time')}</label>
                                    <TimePicker
                                        id="reservation-time"
                                        date={formData.date}
                                        value={formData.time}
                                        invalid={!!fieldErrors.time}
                                        describedBy={fieldErrors.time ? 'reservation-time-error' : undefined}
                                        onChange={(time) => setFormData({ ...formData, time })}
                                    />
                                    {fieldErrors.time && <p id="reservation-time-error" className="text-red-300 text-xs">{t(`errors.${fieldErrors.time}`)}</p>}
                                </div>

                                <div className="space-y-3 md:col-span-2">
                                    <label htmlFor="reservation-guests" className="text-quzetti-gold text-xs font-bold uppercase tracking-widest">{t('reserve.guests')}</label>
                                    <div className="flex flex-wrap gap-2" role="group" aria-label={t('reserve.presets')}>
                                        {GUEST_PRESETS.map((option) => (
                                            <button
                                                key={option.value}
                                                type="button"
                                                aria-pressed={formData.guests === option.value}
                                                onClick={() => setFormData({ ...formData, guests: option.value })}
                                                className={cn(
                                                    "min-h-11 min-w-11 rounded-full border px-4 text-sm font-medium transition-colors",
                                                    formData.guests === option.value
                                                        ? "border-quzetti-gold bg-quzetti-gold text-quzetti-green"
                                                        : "border-white/15 text-white/80 hover:border-quzetti-gold/50"
                                                )}
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Users className="shrink-0 text-quzetti-gold/50" size={18} aria-hidden />
                                        <div className="flex items-center rounded-xl border border-white/10 bg-white/5">
                                            <button
                                                type="button"
                                                aria-label={t('reserve.minus')}
                                                className="grid size-11 place-items-center text-quzetti-gold hover:bg-white/5"
                                                onClick={() => {
                                                    const current = formData.guests === "10+" ? 10 : Number(formData.guests);
                                                    const next = Math.max(MIN_GUESTS, (Number.isFinite(current) ? current : 2) - 1);
                                                    setFormData({ ...formData, guests: String(next) });
                                                }}
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <input
                                                id="reservation-guests"
                                                name="guests"
                                                inputMode="numeric"
                                                aria-invalid={!!fieldErrors.guests}
                                                aria-describedby={fieldErrors.guests ? 'reservation-guests-error' : undefined}
                                                value={formData.guests}
                                                onChange={(e) => {
                                                    const raw = e.target.value.trim();
                                                    if (raw === "" || raw === "10+") {
                                                        setFormData({ ...formData, guests: raw === "" ? "" : "10+" });
                                                        return;
                                                    }
                                                    if (!/^\d{1,2}$/.test(raw)) return;
                                                    setFormData({ ...formData, guests: raw });
                                                }}
                                                className="w-20 bg-transparent py-3 text-center text-lg font-semibold text-white focus:outline-none"
                                            />
                                            <button
                                                type="button"
                                                aria-label={t('reserve.plus')}
                                                className="grid size-11 place-items-center text-quzetti-gold hover:bg-white/5"
                                                onClick={() => {
                                                    if (formData.guests === "10+") return;
                                                    const current = Number(formData.guests);
                                                    const next = Math.min(MAX_GUESTS, (Number.isFinite(current) ? current : 2) + 1);
                                                    setFormData({ ...formData, guests: String(next) });
                                                }}
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                    </div>
                                    {fieldErrors.guests && <p id="reservation-guests-error" className="text-red-300 text-xs">{t(`errors.${fieldErrors.guests}`)}</p>}
                                </div>

                                <div className="space-y-2 md:col-span-2">
                                    <label htmlFor="reservation-notes" className="text-quzetti-gold text-xs font-bold uppercase tracking-widest">{t('reserve.notes')}</label>
                                    <div className="relative">
                                        <StickyNote className="absolute left-6 top-4 text-quzetti-gold/50" size={18} aria-hidden />
                                        <textarea
                                            id="reservation-notes"
                                            name="notes"
                                            rows={3}
                                            maxLength={MAX_NOTES}
                                            aria-invalid={!!fieldErrors.notes}
                                            aria-describedby={fieldErrors.notes ? 'reservation-notes-error' : undefined}
                                            placeholder={t('reserve.notesPh')}
                                            value={formData.notes}
                                            onChange={(e) => {
                                                setFormData({ ...formData, notes: e.target.value });
                                                if (fieldErrors.notes) setFieldErrors({ ...fieldErrors, notes: undefined });
                                            }}
                                            className="w-full resize-y bg-white/5 border border-white/10 rounded-xl pl-14 pr-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-quzetti-gold transition-colors min-h-[6.5rem]"
                                        />
                                    </div>
                                    {fieldErrors.notes && <p id="reservation-notes-error" className="text-red-300 text-xs">{t(`errors.${fieldErrors.notes}`)}</p>}
                                </div>

                                <div className="flex items-end md:col-span-2">
                                    <motion.button
                                        type="submit"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        disabled={isSubmitting}
                                        className="w-full py-4 bg-quzetti-gold text-quzetti-green font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-quzetti-gold-light transition-all disabled:opacity-50"
                                    >
                                        {isSubmitting ? (
                                            <div className="w-6 h-6 border-2 border-quzetti-green/30 border-t-quzetti-green rounded-full animate-spin" />
                                        ) : (
                                            <>
                                                <Send size={18} />
                                                {t('reserve.submit')}
                                            </>
                                        )}
                                    </motion.button>
                                </div>

                                {error && (
                                    <p className="md:col-span-2 text-red-300 text-sm" role="alert">
                                        {error}
                                    </p>
                                )}
                            </motion.form>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-12"
                            >
                                <div className="mb-6 flex justify-center">
                                    <div className="relative">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="w-24 h-24 bg-quzetti-gold rounded-full flex items-center justify-center"
                                        >
                                            <CheckCircle2 className="text-quzetti-green" size={48} />
                                        </motion.div>
                                    </div>
                                </div>
                                <h3 className="text-3xl font-serif font-bold text-white mb-4">{t('reserve.successTitle')}</h3>
                                <p className="text-white/60 mb-8">{t('reserve.successBody')}</p>
                                <button
                                    onClick={() => {
                                        setIsSuccess(false);
                                        setError(null);
                                        setFieldErrors({});
                                    }}
                                    className="px-8 py-3 border border-quzetti-gold text-quzetti-gold rounded-lg hover:bg-quzetti-gold hover:text-quzetti-green transition-all"
                                >
                                    {t('reserve.again')}
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
