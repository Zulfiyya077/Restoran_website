import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import Footer from "@/components/Footer";
import HashScroll from "@/components/HashScroll";
import LogoIntro from "@/components/LogoIntro";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import SeasonalEffects from "@/components/SeasonalEffects";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
});

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az" data-scroll-behavior="smooth">
      <body className={`${playfair.variable} ${outfit.variable} antialiased`}>
        <style
          dangerouslySetInnerHTML={{
            __html: "html,body{background:#2D4A43;color:#fff}",
          }}
        />
        <MotionProvider>
          <LogoIntro />
          <Navbar />
          <HashScroll />
          <SeasonalEffects />
          <main className="relative bg-quzetti-green min-h-screen overflow-x-hidden">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
