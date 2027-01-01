import AboutTeaser from "@/components/AboutTeaser";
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
      <AboutTeaser />
      <Contact />
    </>
  );
}
