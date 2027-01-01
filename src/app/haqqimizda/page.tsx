import * as motion from 'framer-motion/client';
import { ExternalLink, Play, Image as ImageIcon } from 'lucide-react';
import { contact } from '@/lib/contact';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: "Haqqımızda | Quzetti restoranı",
  description: "Quzetti restoranı ilə tanış olun: klassik Azərbaycan elementləri ilə müasir dizaynı birləşdirən interyer, qonaqpərvərlik və Bakıdakı məkanımız.",
  path: "/haqqimizda",
});

export default function AboutPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-6 md:px-12 bg-quzetti-green min-h-screen">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold gold-gradient mb-10 md:mb-16 leading-tight text-center md:text-left">Haqqımızda Ətraflı</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          <div className="space-y-8 text-white/80 text-lg md:text-xl leading-relaxed">
            <p>Quzetti Restoranı olaraq biz qonaqpərvərliyi bir sənətə çeviririk. Hər küncümüzdə incəlik, hər boşqabımızda isə rəngarəng dadlar gizlənir.</p>
            <p>Restoranımızın interyeri həm klassik Azərbaycan elementlərini, həm də müasir dizayn trendlərini özündə birləşdirir. Bakıxanov qəsəbəsində (keçmiş Razin) yerləşən məkanımız sizin üçün unikal bir atmosfer yaradır.</p>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-quzetti-gold/20 flex items-center justify-center bg-black/40 group">
            <div className="text-center">
              <Play className="text-quzetti-gold w-16 h-16 mx-auto mb-4 group-hover:scale-125 transition-transform duration-500" />
              <span className="text-white/40 uppercase tracking-[0.3em] text-xs font-bold">Tanıtım Videosu Gələcək</span>
            </div>
          </div>
        </div>

        <div className="mb-24">
          <h2 className="text-3xl font-serif font-bold text-white mb-10 border-b border-quzetti-gold/20 pb-4">Qalereyamız</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-square bg-white/5 rounded-2xl flex items-center justify-center border border-white/5 hover:border-quzetti-gold/40 transition-colors">
                <ImageIcon className="text-white/10" size={32} />
              </div>
            ))}
          </div>
        </div>

        {/* Google Maps Section */}
        <div className="mt-24 md:mt-32">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
            <div>
              <span className="text-quzetti-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-4 block">Məkanımız</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">Xəritədə Biz</h2>
            </div>
            <motion.a
              whileHover={{ scale: 1.05 }}
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-3 rounded-full border border-quzetti-gold/30 text-quzetti-gold hover:bg-quzetti-gold hover:text-quzetti-green transition-all font-bold text-xs tracking-widest uppercase"
            >
              Google Maps-də Aç <ExternalLink size={16} />
            </motion.a>
          </div>

          <div className="h-[360px] md:h-[500px] w-full rounded-[3rem] overflow-hidden border border-quzetti-gold/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)] transition-all duration-1000">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.2612723!2d49.94!3d40.42!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI1JzEyLjAiTiA0OcKwNTYnMjQuMCJF!5e0!3m2!1sen!2saz!4v1710000000000!5m2!1sen!2saz"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              title="Quzetti restoranı xəritədə"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
