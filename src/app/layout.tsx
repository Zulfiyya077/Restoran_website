import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import Footer from "@/components/Footer";
import HashScroll from "@/components/HashScroll";
import { LanguageProvider } from "@/components/LanguageProvider";
import LogoIntro from "@/components/LogoIntro";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import SeasonalEffects from "@/components/SeasonalEffects";
import { getLocale } from "@/i18n/server";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-playfair",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body className={`${playfair.variable} ${manrope.variable} antialiased`}>
        <style
          dangerouslySetInnerHTML={{
            __html: "html,body{background:#2D4A43;color:#fff}",
          }}
        />
        <MotionProvider>
          <LanguageProvider initialLocale={locale}>
            <LogoIntro />
            <Navbar />
            <HashScroll />
            <SeasonalEffects />
            <main className="relative bg-quzetti-green min-h-screen overflow-x-clip">{children}</main>
            <Footer />
          </LanguageProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
