import * as motion from 'framer-motion/client';
import { MapPin, Phone as PhoneIcon, Mail, Clock } from 'lucide-react';
import { contact } from '@/lib/contact';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: "Əlaqə | Quzetti restoranı",
  description: `Quzetti restoranı ilə əlaqə: telefon ${contact.phoneDisplay}, e-poçt ${contact.email}. Masa rezerv etmək və suallarınız üçün bizə yazın və ya zəng edin.`,
  path: "/elaqe",
});

export default function ContactPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 md:pb-32 px-6 md:px-12 bg-quzetti-green min-h-screen">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl sm:text-7xl md:text-9xl font-serif font-bold gold-gradient mb-12 md:mb-20 leading-tight">Bizimlə <br /> Əlaqə</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {([
            { icon: MapPin, title: "Ünvan", content: contact.address.full },
            { icon: PhoneIcon, title: "Telefon", content: contact.phoneDisplay, href: `tel:${contact.phoneTel}` },
            { icon: Mail, title: "E-poçt", content: contact.email, href: `mailto:${contact.email}` },
            { icon: Clock, title: "İş saatları", content: contact.hours.display },
          ] as Array<{ icon: typeof MapPin; title: string; content: string; href?: string }>).map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 md:p-12 glass rounded-[3rem] border border-quzetti-gold/10 text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-quzetti-gold/10 rounded-2xl flex items-center justify-center mb-8">
                <item.icon className="text-quzetti-gold" size={28} />
              </div>
              <h2 className="text-quzetti-gold font-serif text-2xl mb-4">{item.title}</h2>
              {item.href ? (
                <a href={item.href} className="inline-block py-2 -my-2 text-white/60 text-lg hover:text-quzetti-gold transition-colors">{item.content}</a>
              ) : (
                <p className="text-white/60 text-lg">{item.content}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
