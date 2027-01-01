"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import Logo from './Logo';
import ScrollLink from './ScrollLink';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Ana Səhifə', href: '/' },
        { name: 'Menyu', href: '/#menu' },
        { name: 'Haqqımızda', href: '/#about' },
        { name: 'Əlaqə', href: '/#contact' },
    ];

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
        <nav className={cn(
            "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-3",
            isScrolled ? "bg-quzetti-green/90 backdrop-blur-xl border-b border-quzetti-gold/10 py-2 shadow-2xl" : "bg-transparent"
        )}>
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
                <ScrollLink href="/" aria-label="Quzetti – ana səhifə" onClick={closeMobileMenu}>
                    <Logo width={90} height={90} className="hover:scale-105 transition-transform duration-300" />
                </ScrollLink>

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center gap-12">
                    {navLinks.map((link) => (
                        <ScrollLink
                            key={link.name}
                            href={link.href}
                            className="text-white/70 hover:text-quzetti-gold text-xs font-bold uppercase tracking-[0.3em] transition-all hover:tracking-[0.5em]"
                        >
                            {link.name}
                        </ScrollLink>
                    ))}
                    <ScrollLink
                        href="/#reservation"
                        className="px-8 py-3 bg-quzetti-gold text-quzetti-green text-xs font-black uppercase tracking-widest rounded-full hover:bg-quzetti-gold-light transition-all shadow-lg hover:shadow-quzetti-gold/20"
                    >
                        MASA AYIR
                    </ScrollLink>
                </div>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    aria-label={isMobileMenuOpen ? 'Menyunu bağla' : 'Menyunu aç'}
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="mobile-menu"
                    className="lg:hidden text-quzetti-gold p-2 -mr-2"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        // Fade only: animating height from "auto" makes framer-motion reset the scroll position, which cancels the scroll to the clicked section.
                        exit={{ opacity: 0 }}
                        className="lg:hidden bg-quzetti-green/95 backdrop-blur-3xl overflow-hidden border-b border-quzetti-gold/20"
                    >
                        <div className="px-6 py-10 flex flex-col gap-4 text-center max-h-[calc(100dvh-6rem)] overflow-y-auto">
                            {navLinks.map((link) => (
                                <ScrollLink
                                    key={link.name}
                                    href={link.href}
                                    onClick={closeMobileMenu}
                                    className="py-2 text-white text-lg font-serif font-bold tracking-widest hover:text-quzetti-gold"
                                >
                                    {link.name}
                                </ScrollLink>
                            ))}
                            <ScrollLink
                                href="/#reservation"
                                onClick={closeMobileMenu}
                                className="mt-4 px-8 py-4 bg-quzetti-gold text-quzetti-green font-bold rounded-xl"
                            >
                                MASA AYIR
                            </ScrollLink>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
