"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Logo from "./Logo";
import PlexusBackground from "./PlexusBackground";
import { messages } from "@/i18n";
import { useT } from "./LanguageProvider";
import { cn } from "@/lib/utils";

const SLIDES = [
    { image: "/images/about/poster.jpg", showLogo: true },
    { image: "/images/about/kabab.jpg", showLogo: false },
    { image: "/images/about/zal.jpg", showLogo: false },
] as const;

export default function Hero() {
    const { t, locale } = useT();
    const reduceMotion = useReducedMotion();
    const [index, setIndex] = useState(0);
    const touchStart = useRef<number | null>(null);
    const paused = useRef(false);

    const go = useCallback((delta: number) => {
        setIndex((current) => (current + delta + SLIDES.length) % SLIDES.length);
    }, []);

    useEffect(() => {
        if (reduceMotion) return;
        const timer = window.setInterval(() => {
            if (!paused.current) go(1);
        }, 6500);
        return () => window.clearInterval(timer);
    }, [go, index, reduceMotion]);

    const current = SLIDES[index];
    const copy = messages[locale].hero.slides[index];

    return (
        <section
            data-season-hero
            className="relative h-screen overflow-hidden"
            onMouseEnter={() => { paused.current = true; }}
            onMouseLeave={() => { paused.current = false; }}
            onTouchStart={(event) => { touchStart.current = event.changedTouches[0]?.clientX ?? null; }}
            onTouchEnd={(event) => {
                const start = touchStart.current;
                const end = event.changedTouches[0]?.clientX;
                touchStart.current = null;
                if (start == null || end == null) return;
                const delta = end - start;
                if (delta > 50) go(-1);
                if (delta < -50) go(1);
            }}
        >
            <h1 className="sr-only">{t("hero.title")}</h1>
            <AnimatePresence mode="wait">
                <motion.div
                    key={`${locale}-${index}`}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                >
                    <Image
                        src={current.image}
                        alt=""
                        fill
                        priority={index === 0}
                        sizes="100vw"
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-quzetti-green/25 to-quzetti-green" />
                </motion.div>
            </AnimatePresence>
            <PlexusBackground />

            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-24 text-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={`copy-${locale}-${index}`}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.55 }}
                        className="flex flex-col items-center"
                    >
                        {current.showLogo ? (
                            <Logo
                                width={300}
                                height={300}
                                className="mb-6 drop-shadow-[0_0_50px_rgba(203,178,106,0.25)] [&_img]:max-h-[32vh] [&_img]:w-auto"
                            />
                        ) : (
                            <h2 className="mb-4 font-serif text-5xl font-bold text-quzetti-gold md:text-7xl">
                                {copy.title}
                            </h2>
                        )}
                        <div className="mx-auto mb-6 h-px w-24 bg-gradient-to-r from-transparent via-quzetti-gold to-transparent" />
                        <p className="max-w-xl text-sm font-medium uppercase tracking-[0.35em] text-quzetti-gold/90 md:text-base md:tracking-[0.45em]">
                            {copy.text}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="absolute bottom-10 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3">
                <button
                    type="button"
                    aria-label={t("hero.prev")}
                    onClick={() => go(-1)}
                    className="grid size-10 place-items-center rounded-full border border-quzetti-gold/40 text-quzetti-gold hover:bg-quzetti-gold/15"
                >
                    ‹
                </button>
                {SLIDES.map((_, slideIndex) => (
                    <button
                        key={slideIndex}
                        type="button"
                        aria-label={`${slideIndex + 1}`}
                        aria-current={slideIndex === index}
                        onClick={() => setIndex(slideIndex)}
                        className={cn(
                            "h-2.5 rounded-full transition-all",
                            slideIndex === index
                                ? "w-8 bg-quzetti-gold"
                                : "w-2.5 bg-quzetti-gold/35 hover:bg-quzetti-gold/70",
                        )}
                    />
                ))}
                <button
                    type="button"
                    aria-label={t("hero.next")}
                    onClick={() => go(1)}
                    className="grid size-10 place-items-center rounded-full border border-quzetti-gold/40 text-quzetti-gold hover:bg-quzetti-gold/15"
                >
                    ›
                </button>
            </div>
        </section>
    );
}
