"use client";

import Link from 'next/link';
import type { ComponentProps } from 'react';

type ScrollLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & { href: string };

/**
 * next/link does not scroll when the link points to the current URL (a second click on "/#about"),
 * and the navigation after it then skips its scroll too. Same-URL clicks are handled here instead.
 */
export default function ScrollLink({ href, onClick, ...props }: ScrollLinkProps) {
    return (
        <Link
            {...props}
            href={href}
            onClick={(e) => {
                onClick?.(e);
                const { pathname, hash } = window.location;
                if (href === pathname + hash && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
                    e.preventDefault();
                    (document.getElementById(hash.slice(1)) ?? document.documentElement).scrollIntoView();
                }
            }}
        />
    );
}
