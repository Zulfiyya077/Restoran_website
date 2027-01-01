import type { Metadata } from "next";

export const siteName = "Quzetti";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://restoran-website-lake.vercel.app"
).replace(/\/+$/, "");

const ogImage = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: "Quzetti restoranının zalı",
};

/** Next.js replaces nested openGraph/twitter objects instead of merging them, so each page needs the full set. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "az_AZ",
      siteName,
      title,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
