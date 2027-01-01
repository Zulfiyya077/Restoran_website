import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Səhifə tapılmadı | Quzetti" };

export default function NotFound() {
  return (
    <div className="pt-40 pb-24 px-6 min-h-screen text-center">
      <h1 className="text-4xl md:text-6xl font-serif font-bold gold-gradient mb-8 leading-tight">Səhifə tapılmadı</h1>
      <p className="text-white/70 text-lg mb-12">Axtardığınız səhifə mövcud deyil və ya köçürülüb.</p>
      <Link href="/" className="inline-block px-10 py-4 bg-quzetti-gold text-quzetti-green font-black uppercase tracking-[0.2em] text-sm rounded-full">
        Ana Səhifə
      </Link>
    </div>
  );
}
