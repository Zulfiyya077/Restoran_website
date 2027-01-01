"use client";

import { Instagram, Facebook, Globe, Phone as PhoneIcon, Mail } from 'lucide-react';
import { contact } from '@/lib/contact';
import Logo from './Logo';
import { useT } from './LanguageProvider';

export default function Footer() {
  const { t } = useT();
  return (
    <footer className="py-24 px-6 relative bg-black/40 border-t border-quzetti-gold/10 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-quzetti-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 items-start mb-20 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Logo width={160} height={160} className="mb-6" />
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              {t('footer.blurb')}
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="text-quzetti-gold font-serif font-bold text-xl uppercase tracking-widest">{t('footer.contact')}</h3>
            <div className="space-y-2">
              <p className="text-white/60 text-sm leading-loose">
                {contact.address.full}
              </p>
              <p className="text-white/40 text-sm">{t('contact.hoursValue')}</p>
              <a href={`tel:${contact.phoneTel}`} className="flex items-center justify-center md:justify-start gap-3 min-h-11 text-white/40 hover:text-quzetti-gold transition-colors group">
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-quzetti-gold/30 transition-colors">
                  <PhoneIcon size={14} className="text-quzetti-gold" />
                </div>
                <span className="text-sm font-bold tracking-widest">{contact.phoneDisplay}</span>
              </a>
              <a href={`mailto:${contact.email}`} className="flex items-center justify-center md:justify-start gap-3 min-h-11 text-white/40 hover:text-quzetti-gold transition-colors group">
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-quzetti-gold/30 transition-colors">
                  <Mail size={14} className="text-quzetti-gold" />
                </div>
                <span className="text-sm font-bold tracking-widest">{contact.email}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="text-quzetti-gold font-serif font-bold text-xl uppercase tracking-widest">{t('footer.social')}</h3>
            <div className="flex justify-center md:justify-start gap-4">
              {/* Not links until the owner provides the profile URLs: href="#" jumped to the top of the page. */}
              {[
                { name: 'Instagram', icon: Instagram },
                { name: 'Facebook', icon: Facebook },
                { name: 'TikTok', icon: Globe }
              ].map((social) => (
                <span
                  key={social.name}
                  role="img"
                  aria-label={social.name}
                  className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center text-quzetti-gold"
                >
                  <social.icon size={20} />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/20 text-[10px] font-bold tracking-[0.3em] uppercase">
            © {new Date().getFullYear()} Quzetti Restaurant. {t('footer.rights')}
          </p>
          <div className="flex gap-8">
            <span className="text-white/20 text-[10px] font-bold">{t('footer.privacy')}</span>
            <span className="text-white/20 text-[10px] font-bold">{t('footer.terms')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
