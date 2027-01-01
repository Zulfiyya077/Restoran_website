"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useT } from "./LanguageProvider";

export default function AboutTeaser() {
  const { t } = useT();
  return (
    <section id="about" className="py-16 md:py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-black/10 -z-10" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute -top-64 -left-64 w-[500px] h-[500px] border border-quzetti-gold/5 rounded-full pointer-events-none"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative order-last md:order-none"
        >
          <div className="relative h-[400px] md:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl group">
            <div className="absolute inset-0 bg-gradient-to-t from-quzetti-green/60 to-transparent z-10 transition-opacity group-hover:opacity-40" />
            <Image
              src="/images/hero.png"
              alt={t("about.hallAlt")}
              fill
              sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
              className="object-cover group-hover:scale-105 transition-transform duration-[2s]"
            />
            <div className="absolute bottom-12 left-12 z-20">
              <div className="bg-quzetti-gold text-quzetti-green px-6 py-2 rounded-full font-black text-xs tracking-widest uppercase">
                {t("about.badge")}
              </div>
            </div>
          </div>
          <div className="absolute -inset-4 border border-quzetti-gold/20 rounded-[3.5rem] -z-10 translate-x-4 translate-y-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="text-quzetti-gold uppercase tracking-[0.5em] text-xs font-bold mb-6 block">{t("about.eyebrow")}</span>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold gold-gradient mb-10 leading-tight">
            {t("about.title")}
          </h2>
          <div className="space-y-8 text-white/70 text-lg leading-relaxed font-light mb-12">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
          </div>
          <motion.div whileHover={{ scale: 1.05, x: 10 }} whileTap={{ scale: 0.95 }} className="inline-block">
            <Link
              href="/haqqimizda"
              className="block px-10 py-4 bg-quzetti-gold text-quzetti-green font-black uppercase tracking-[0.2em] text-sm rounded-full shadow-xl hover:shadow-quzetti-gold/20 transition-all"
            >
              {t("about.more")}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
