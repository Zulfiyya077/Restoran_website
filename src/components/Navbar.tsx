"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import Logo from './Logo';
import LanguageSwitch from './LanguageSwitch';
import ScrollLink from './ScrollLink';
import { useT } from './LanguageProvider';

export default function Navbar() {
    const { t } = useT();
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
        { name: t('nav.home'), href: '/' },
        { name: t('nav.menu'), href: '/#menu' },
        { name: t('nav.about'), href: '/#about' },
        { name: t('nav.contact'), href: '/#contact' },
    ];

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
        <nav className={cn(
            "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-3",
            isScrolled ? "bg-quzetti-green/90 backdrop-blur-xl border-b border-quzetti-gold/10 py-2 shadow-2xl" : "bg-transparent"
        )}>
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between overflow-visible">
                <ScrollLink href="/" aria-label={t('nav.homeAria')} onClick={closeMobileMenu}>
                    <Logo width={90} height={90} className="hover:scale-105 transition-transform duration-300" />
                </ScrollLink>

                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <ScrollLink
                            key={link.href}
                            href={link.href}
                            className="text-white/70 hover:text-quzetti-gold text-xs font-bold uppercase tracking-[0.3em] transition-all hover:tracking-[0.5em]"
                        >
                            {link.name}
                        </ScrollLink>
                    ))}
                    <LanguageSwitch />
                    <ScrollLink
                        href="/#reservation"
                        className="px-8 py-3 bg-quzetti-gold text-quzetti-green text-xs font-black uppercase tracking-widest rounded-full hover:bg-quzetti-gold-light transition-all shadow-lg hover:shadow-quzetti-gold/20"
                    >
                        {t('nav.book')}
                    </ScrollLink>
                </div>

                <div className="flex items-center gap-3 lg:hidden">
                    <LanguageSwitch />
                    <button
                        type="button"
                        aria-label={isMobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-menu"
                        className="text-quzetti-gold p-2 -mr-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0 }}
                        className="lg:hidden bg-quzetti-green/95 backdrop-blur-3xl overflow-hidden border-b border-quzetti-gold/20"
                    >
                        <div className="px-6 py-10 flex flex-col gap-4 text-center max-h-[calc(100dvh-6rem)] overflow-y-auto">
                            {navLinks.map((link) => (
                                <ScrollLink
                                    key={link.href}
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
                                {t('nav.book')}
                            </ScrollLink>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
