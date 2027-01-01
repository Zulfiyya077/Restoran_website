"use client";

import { motion } from "framer-motion";
import { MapPin, Phone as PhoneIcon, Mail, Clock } from "lucide-react";
import { contact } from "@/lib/contact";
import { useT } from "./LanguageProvider";

export default function Contact() {
  const { t } = useT();
  const items = [
    { icon: MapPin, title: t("contact.address"), content: contact.address.full },
    { icon: PhoneIcon, title: t("contact.phone"), content: contact.phoneDisplay, href: `tel:${contact.phoneTel}` },
    { icon: Mail, title: t("contact.email"), content: contact.email, href: `mailto:${contact.email}` },
    { icon: Clock, title: t("contact.hours"), content: t("contact.hoursValue") },
  ];

  return (
    <section id="contact" className="py-16 md:py-32 px-6 md:px-12 bg-quzetti-green">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-serif font-bold gold-gradient mb-12 md:mb-16 leading-tight text-center">
          {t("contact.title")}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 md:p-12 glass rounded-[3rem] border border-quzetti-gold/10 text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-quzetti-gold/10 rounded-2xl flex items-center justify-center mb-8">
                <item.icon className="text-quzetti-gold" size={28} />
              </div>
              <h3 className="text-quzetti-gold font-serif text-2xl mb-4">{item.title}</h3>
              {item.href ? (
                <a href={item.href} className="inline-block py-2 -my-2 text-white/60 text-lg hover:text-quzetti-gold transition-colors">{item.content}</a>
              ) : (
                <p className="text-white/60 text-lg">{item.content}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
