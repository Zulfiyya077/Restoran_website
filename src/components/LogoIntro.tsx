"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";
import Logo from "./Logo";

const KEY = "quzetti-intro";

function subscribe() {
    return () => undefined;
}

export default function LogoIntro() {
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

    const shouldPlay =
        mounted &&
        open &&
        !reduced &&
        (typeof window === "undefined" || sessionStorage.getItem(KEY) !== "1");

    useEffect(() => {
        if (!shouldPlay) return;
        const timer = window.setTimeout(dismiss, 2600);
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") dismiss();
        };
        window.addEventListener("keydown", onKey);
        return () => {
            window.clearTimeout(timer);
            window.removeEventListener("keydown", onKey);
        };
    }, [shouldPlay]);

    return (
        <AnimatePresence>
            {shouldPlay && (
                <motion.button
                    type="button"
                    aria-label="Girişi keç"
                    onClick={dismiss}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55 }}
                    className="fixed inset-0 z-[80] flex cursor-pointer flex-col items-center justify-center bg-[#14110e]"
                >
                    <span className="relative grid size-[min(72vw,22rem)] place-items-center">
                        {[0, 1, 2].map((i) => (
                            <motion.span
                                key={i}
                                aria-hidden
                                className="absolute inset-0 rounded-full border border-quzetti-gold/40"
                                initial={{ scale: 0.45, opacity: 0 }}
                                animate={{ scale: [0.55, 1.35], opacity: [0.55, 0] }}
                                transition={{
                                    duration: 2.1,
                                    delay: 0.18 * i,
                                    repeat: Infinity,
                                    ease: "easeOut",
                                }}
                            />
                        ))}
                        <motion.span
                            className="relative drop-shadow-[0_0_40px_rgba(203,178,106,0.45)]"
                            initial={{ scale: 0.72, opacity: 0, filter: "blur(8px)" }}
                            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <Logo width={280} height={280} className="[&_img]:h-auto [&_img]:w-[min(64vw,18rem)]" />
                        </motion.span>
                    </span>
                    <motion.span
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 0.7, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.5 }}
                        className="mt-8 text-[10px] font-bold uppercase tracking-[0.45em] text-quzetti-gold"
                    >
                        Keçmək üçün toxunun
                    </motion.span>
                </motion.button>
            )}
        </AnimatePresence>
    );
}
