"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useT } from "./LanguageProvider";

const KEY = "quzetti-intro";

function subscribe() {
    return () => undefined;
}

function introAlreadySeen(): boolean {
    try {
        return sessionStorage.getItem(KEY) === "1";
    } catch {
        return false;
    }
}

export default function LogoIntro() {
    const { t } = useT();
    const mounted = useSyncExternalStore(subscribe, () => true, () => false);
    const reduced = useReducedMotion();
    const [open, setOpen] = useState(true);

    const dismiss = () => {
        try {
            sessionStorage.setItem(KEY, "1");
        } catch {
            /* ignore */
        }
        setOpen(false);
    };

    const shouldPlay = mounted && open && !introAlreadySeen();

    useEffect(() => {
        if (!shouldPlay) return;
        const timer = window.setTimeout(dismiss, reduced ? 2000 : 3400);
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") dismiss();
        };
        window.addEventListener("keydown", onKey);
        return () => {
            window.clearTimeout(timer);
            window.removeEventListener("keydown", onKey);
        };
    }, [shouldPlay, reduced]);

    return (
        <AnimatePresence>
            {shouldPlay && (
                <motion.div
                    role="dialog"
                    aria-label={t("intro.aria")}
                    aria-modal="true"
                    onClick={dismiss}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55 }}
                    className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center overflow-hidden bg-quzetti-green"
                >
                    <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(203,178,106,0.22)_0%,rgba(45,74,67,0)_62%)]"
                    />
                    <span className="relative grid size-[min(78vw,24rem)] place-items-center [perspective:1400px]">
                        {[0, 1, 2].map((i) => (
                            <motion.span
                                key={i}
                                aria-hidden
                                className="absolute left-1/2 top-[7%] size-[46%] -translate-x-1/2 rounded-full border border-quzetti-gold/50"
                                initial={{ scale: 0.7, opacity: 0 }}
                                animate={{ scale: [0.78, 1.55], opacity: [0.55, 0] }}
                                transition={{
                                    duration: 2.4,
                                    delay: 0.22 * i,
                                    repeat: Infinity,
                                    ease: "easeOut",
                                }}
                            />
                        ))}
                        <motion.span
                            aria-hidden
                            className="absolute left-1/2 top-[7%] size-[46%] -translate-x-1/2 rounded-full bg-quzetti-gold/15 blur-2xl"
                            animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.45, 0.8, 0.45] }}
                            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                            className="relative will-change-transform"
                            style={{ transformStyle: "preserve-3d" }}
                            initial={{
                                rotateY: -82,
                                rotateX: 22,
                                z: -320,
                                scale: 0.52,
                                opacity: 0,
                            }}
                            animate={{
                                rotateY: [-82, 16, -5, 8, 0],
                                rotateX: [22, 8, 2, 4, 0],
                                z: [-320, 48, 0],
                                scale: [0.52, 1.08, 1],
                                opacity: 1,
                            }}
                            transition={{ duration: 2.05, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <motion.div
                                animate={{
                                    rotateY: [0, 7, 0, -7, 0],
                                    rotateX: [0, 3, 0, -2, 0],
                                }}
                                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                                style={{ transformStyle: "preserve-3d" }}
                                className="drop-shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
                            >
                                <Image
                                    src="/images/quzetti.png"
                                    alt={t("intro.logo")}
                                    width={420}
                                    height={420}
                                    priority
                                    className="h-auto w-[min(68vw,20rem)] object-contain"
                                />
                            </motion.div>
                        </motion.div>
                    </span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
