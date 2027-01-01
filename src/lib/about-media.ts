export const ABOUT_VIDEO = {
  src: "/videos/tanitim-demo.mp4",
  poster: "/images/about/poster.jpg",
  title: "Quzetti tanıtım videosu (demo)",
} as const;

export const ABOUT_GALLERY = [
  {
    src: "/images/about/zal.jpg",
    altKey: "about.zal",
    labelKey: "about.zal",
  },
  {
    src: "/images/about/sufre.jpg",
    altKey: "about.table",
    labelKey: "about.table",
  },
  {
    src: "/images/about/kabab.jpg",
    altKey: "about.kitchen",
    labelKey: "about.kitchen",
  },
  {
    src: "/images/about/lounge.jpg",
    altKey: "about.lounge",
    labelKey: "about.lounge",
  },
] as const;
