"use client";

import Link from 'next/link';
import type { ComponentProps, MouseEvent } from 'react';
import { scrollToHash } from '@/lib/scroll-to';

type ScrollLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & { href: string };

function destination(href: string) {
    const url = new URL(href, window.location.origin);
    return { pathname: url.pathname, hash: url.hash };
}

/**
 * next/link does not scroll on same-page hash changes (e.g. /#about → /#menu, or /#about → /).
 * Clicks that stay on the current pathname are handled here; other routes keep App Router navigation
 * and HashScroll picks up the hash after the new page mounts.
 */
export default function ScrollLink({ href, onClick, ...props }: ScrollLinkProps) {
    const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
            return;
        }

        const dest = destination(href);
        if (dest.pathname !== window.location.pathname) {
            return;
        }

        e.preventDefault();
        const next = dest.pathname + dest.hash;
        const current = window.location.pathname + window.location.hash;
        if (next !== current) {
            window.history.pushState(null, '', next);
        }
        scrollToHash(dest.hash);
    };

    return (
        <Link
            {...props}
            href={href}
            scroll={false}
            onClick={handleClick}
        />
    );
}
