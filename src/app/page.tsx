import * as motion from 'framer-motion/client';
import Image from 'next/image';
import Link from 'next/link';
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import Reservation from "@/components/Reservation";
import { contact } from "@/lib/contact";
import { pageMetadata, siteUrl } from "@/lib/site";

const description =
  "Quzetti – Bakıda Azərbaycanın ənənəvi və müasir mətbəxini birləşdirən restoran. Menyuya baxın və onlayn masa rezerv edin.";

export const metadata = pageMetadata({
  title: "Quzetti | Bakıda ənənəvi və müasir mətbəx restoranı",
  description,
  path: "/",
});

// The address and opening hours are left out until the owner confirms them.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: contact.name,
  description,
  url: siteUrl,
  telephone: contact.phoneTel,
  email: contact.email,
  image: `${siteUrl}/images/og.jpg`,
  logo: `${siteUrl}/images/quzetti.png`,
  servesCuisine: "Azərbaycan mətbəxi",
  hasMenu: `${siteUrl}/#menu`,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Menu />
      <Reservation />

      {/* About Section */}
      <section id="about" className="py-16 md:py-32 px-6 md:px-12 relative overflow-hidden">
        {/* Dynamic Background */}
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
                alt="Quzetti restoranının zalı"
                fill
                sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                className="object-cover group-hover:scale-105 transition-transform duration-[2s]"
              />
              <div className="absolute bottom-12 left-12 z-20">
                <div className="bg-quzetti-gold text-quzetti-green px-6 py-2 rounded-full font-black text-xs tracking-widest uppercase">
                  Eksklüziv Məkan
                </div>
              </div>
            </div>
            {/* Decorative Gold Frame */}
            <div className="absolute -inset-4 border border-quzetti-gold/20 rounded-[3.5rem] -z-10 translate-x-4 translate-y-4" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-quzetti-gold uppercase tracking-[0.5em] text-xs font-bold mb-6 block">Bizim Hekayəmiz</span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold gold-gradient mb-10 leading-tight">
              Ənənəvi və Müasir <br /> Mətbəxin Vəhdəti
            </h2>
            <div className="space-y-8 text-white/70 text-lg leading-relaxed font-light mb-12">
              <p>
                Quzetti olaraq biz Azərbaycanın zəngin kulinariya ənənələrini müasir yanaşma ilə birləşdiririk.
                Hər bir təam xüsusi diqqət və sevgi ilə hazırlanır, hər bir müştərimiz isə bizim üçün əziz qonaqdır.
              </p>
              <p>
                Bakıxanov qəsəbəsinin mərkəzində yerləşən restoranımız həm ailəvi şam yeməkləri, həm də özəl tədbirləriniz üçün
                ideal mühit təklif edir. Ramazan ayında xüsusi iftar menyularımızla xidmətinizdəyik.
              </p>
            </div>
            <motion.div whileHover={{ scale: 1.05, x: 10 }} whileTap={{ scale: 0.95 }} className="inline-block">
              <Link
                href="/haqqimizda"
                className="block px-10 py-4 bg-quzetti-gold text-quzetti-green font-black uppercase tracking-[0.2em] text-sm rounded-full shadow-xl hover:shadow-quzetti-gold/20 transition-all"
              >
                Daha Ətraflı
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Contact />
    </>
  );
}
