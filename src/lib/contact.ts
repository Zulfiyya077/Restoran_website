/**
 * Single source of truth for restaurant contact facts.
 *
 * Phone: the footer used +994 50 616 04 05 and the contact page used the
 * placeholder +994 50 123 45 67. Public listings for Quzetti match the footer
 * number, so that value is kept site-wide.
 *
 * Address: the contact page had the only full street address in the repo
 * ("Bakı, Bakıxanov qəsəbəsi, Sülh küçəsi 44"); the footer was shorter.
 * Public listings show a different street, so the owner should confirm.
 */
export const contact = {
  name: "Quzetti",
  phoneDisplay: "+994 50 616 04 05",
  phoneTel: "+994506160405",
  email: "info@quzetti.az",
  address: {
    street: "Sülh küçəsi 44",
    district: "Bakıxanov qəsəbəsi",
    city: "Bakı",
    country: "Azərbaycan",
    full: "Bakı, Bakıxanov qəsəbəsi, Sülh küçəsi 44",
    short: "Bakıxanov qəsəbəsi, Bakı, Azərbaycan",
  },
  hours: {
    display: "Hər gün 09:00 – 23:59",
    open: "09:00",
    close: "23:59",
  },
  mapsUrl: "https://maps.google.com/?q=Bakıxanov+qəsəbəsi+Sülh+küçəsi+44",
} as const;

export type Contact = typeof contact;
