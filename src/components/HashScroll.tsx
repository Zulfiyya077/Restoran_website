"use client";

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { scrollToHash } from '@/lib/scroll-to';

function go(behavior?: ScrollBehavior) {
    const hash = window.location.hash;
    const id = hash.slice(1);
    if (id && !document.getElementById(id)) {
        return false;
    }
    scrollToHash(hash, behavior);
    return true;
}

/** After a route change (and on back/forward) land on the hash, or the top of the page. */
export default function HashScroll() {
    const pathname = usePathname();

    useEffect(() => {
        let tries = 0;
        let frame = 0;
        const run = () => {
            if (go(tries === 0 ? "instant" : undefined) || tries++ > 30) {
                return;
            }
            frame = requestAnimationFrame(run);
        };
        frame = requestAnimationFrame(run);
        return () => cancelAnimationFrame(frame);
    }, [pathname]);

    useEffect(() => {
        const onPop = () => go();
        window.addEventListener("popstate", onPop);
        window.addEventListener("hashchange", onPop);
        return () => {
            window.removeEventListener("popstate", onPop);
            window.removeEventListener("hashchange", onPop);
        };
    }, []);

    return null;
}
