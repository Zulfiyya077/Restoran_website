import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import SeasonalEffects from "@/components/SeasonalEffects";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Quzetti | Traditional & Modern Cuisine",
  description: "Experience the finest Azerbaijani traditional and modern cuisine in a luxury setting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az">
      <body className={`${playfair.variable} ${outfit.variable} antialiased`}>
        {children}
        <SeasonalEffects />
      </body>
    </html>
  );
}
