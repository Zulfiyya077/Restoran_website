import type { DishLayer } from '../menu/dish-layer.entity.js';

export type SeedLayer = Pick<
  DishLayer,
  'name' | 'description' | 'image' | 'width' | 'height' | 'bottom'
>;

export type SeedDish = {
  name: string;
  price: string | null;
  category: string;
  image: string;
  /** Bottom to top. */
  layers?: SeedLayer[];
};

// Copied from the site's mock data (`src/components/Menu.tsx` and
// `src/lib/dish-layers.ts`), in the same order.
export const categories = [
  'Başlanğıc',
  'Şorbalar',
  'Salatlar',
  'Kabablar',
  'Əsas yeməklər',
  'Suşi',
  'Desert',
  'Bar',
];

export const dishes: SeedDish[] = [
  // Demo dishes. The layer images, names and descriptions are placeholders until
  // the restaurant confirms them. Hamburger and Tərəvəz salatı have no price yet.
  {
    name: 'Quzu tikə kabab',
    price: '10.50',
    category: 'Kabablar',
    image: '/images/menu/layers/kebab/card.webp',
    layers: [
      {
        name: 'Lavaş',
        description: 'Kababın altına sərilən nazik çörək.',
        image: '/images/menu/layers/kebab/lavas.webp',
        width: 760,
        height: 508,
        bottom: -198,
      },
      {
        name: 'Manqal tərəvəzi',
        description: 'Közdə bişmiş badımcan, bibər və pomidor.',
        image: '/images/menu/layers/kebab/terevez.webp',
        width: 600,
        height: 396,
        bottom: -134,
      },
      {
        name: 'Quzu tikə',
        description: 'Manqalda qızardılmış ət tikələri.',
        image: '/images/menu/layers/kebab/tike-kabab.webp',
        width: 560,
        height: 363,
        bottom: -76,
      },
      {
        name: 'Sumaqlı soğan',
        description: 'Nazik doğranmış, sumaq səpilmiş soğan.',
        image: '/images/menu/layers/kebab/sogan.webp',
        width: 300,
        height: 184,
        bottom: 87,
      },
      {
        name: 'Göyərti',
        description: 'Üstünə səpilən təzə keşniş və şüyüd.',
        image: '/images/menu/layers/kebab/goyerti.webp',
        width: 260,
        height: 153,
        bottom: 127,
      },
    ],
  },
  {
    name: 'Hamburger',
    price: null,
    category: 'Əsas yeməklər',
    image: '/images/menu/layers/hamburger/card.webp',
    layers: [
      {
        name: 'Alt çörək',
        description: 'Üzü qızardılmış yumşaq bulka.',
        image: '/images/menu/layers/hamburger/alt-corek.webp',
        width: 560,
        height: 393,
        bottom: -146,
      },
      {
        name: 'Kahı',
        description: 'Təzə, xırtıldayan yarpaqlar.',
        image: '/images/menu/layers/hamburger/kahi.webp',
        width: 640,
        height: 427,
        bottom: -94,
      },
      {
        name: 'Mal əti kotleti',
        description: 'Qrildə bişmiş qalın kotlet.',
        image: '/images/menu/layers/hamburger/kotlet.webp',
        width: 570,
        height: 395,
        bottom: -48,
      },
      {
        name: 'Çedar pendiri',
        description: 'İsti kotletin üstündə yumşalan dilim.',
        image: '/images/menu/layers/hamburger/pendir.webp',
        width: 565,
        height: 413,
        bottom: 3,
      },
      {
        name: 'Pomidor',
        description: 'Qalın doğranmış təzə dilimlər.',
        image: '/images/menu/layers/hamburger/pomidor.webp',
        width: 520,
        height: 331,
        bottom: 60,
      },
      {
        name: 'Üst çörək',
        description: 'Qızılı rəngdə bişmiş yumşaq bulka.',
        image: '/images/menu/layers/hamburger/ust-corek.webp',
        width: 585,
        height: 428,
        bottom: 83,
      },
    ],
  },
  {
    name: 'Tərəvəz salatı',
    price: null,
    category: 'Salatlar',
    image: '/images/menu/layers/salat/card.webp',
    layers: [
      {
        name: 'Yaşıl yarpaqlar',
        description: 'Qarışıq təzə salat yarpaqları.',
        image: '/images/menu/layers/salat/yasil-yarpaqlar.webp',
        width: 740,
        height: 478,
        bottom: -192,
      },
      {
        name: 'Xiyar',
        description: 'Nazik dairələrlə doğranmış təzə xiyar.',
        image: '/images/menu/layers/salat/xiyar.webp',
        width: 590,
        height: 362,
        bottom: -103,
      },
      {
        name: 'Pomidor',
        description: 'İri və kiçik pomidor dilimləri.',
        image: '/images/menu/layers/salat/pomidor.webp',
        width: 480,
        height: 331,
        bottom: -30,
      },
      {
        name: 'Ağ pendir və zeytun',
        description: 'Kub doğranmış ağ pendir və qara zeytun.',
        image: '/images/menu/layers/salat/pendir-zeytun.webp',
        width: 380,
        height: 244,
        bottom: 51,
      },
    ],
  },

  {
    name: 'Blinçik ət ilə',
    price: '4.50',
    category: 'Başlanğıc',
    image: '/images/menu/blinchik.png',
  },
  {
    name: 'Zeytun çeşidləri',
    price: '4.00',
    category: 'Başlanğıc',
    image: '/images/menu/zeytun.png',
  },
  {
    name: 'Pendir asorti',
    price: '7.00',
    category: 'Başlanğıc',
    image: '/images/menu/pendir.png',
  },
  {
    name: 'Turşu çeşidləri',
    price: '7.00',
    category: 'Başlanğıc',
    image: '/images/menu/pendir.png',
  },
  {
    name: 'Tərəvəz buketi',
    price: '5.00',
    category: 'Başlanğıc',
    image: '/images/menu/zeytun.png',
  },
  {
    name: 'Humus',
    price: '4.50',
    category: 'Başlanğıc',
    image: '/images/menu/blinchik.png',
  },
  {
    name: 'Cacıq',
    price: '3.00',
    category: 'Başlanğıc',
    image: '/images/menu/zeytun.png',
  },
  {
    name: 'Düşbərə',
    price: '6.00',
    category: 'Şorbalar',
    image: '/images/menu/kebab.png',
  },
  {
    name: 'Mərci',
    price: '4.00',
    category: 'Şorbalar',
    image: '/images/menu/kebab.png',
  },
  {
    name: 'Dovğa',
    price: '4.00',
    category: 'Şorbalar',
    image: '/images/menu/kebab.png',
  },
  {
    name: 'Toyuq şorbası',
    price: '5.00',
    category: 'Şorbalar',
    image: '/images/menu/kebab.png',
  },
  {
    name: 'Toyuq ətindən lülə',
    price: '7.50',
    category: 'Kabablar',
    image: '/images/menu/kebab.png',
  },
  {
    name: 'Toyuq flesindən kabab',
    price: '5.50',
    category: 'Kabablar',
    image: '/images/menu/kebab.png',
  },
  {
    name: 'Quzu ətindən lülə',
    price: '10.00',
    category: 'Kabablar',
    image: '/images/menu/kebab.png',
  },
  {
    name: 'Kiyev kotleti',
    price: '8.90',
    category: 'Əsas yeməklər',
    image: '/images/menu/kebab.png',
  },
  {
    name: 'Göbələkli qaymaqlı toyuq',
    price: '9.80',
    category: 'Əsas yeməklər',
    image: '/images/menu/kebab.png',
  },
  {
    name: 'Can əti qaymaqlı sousda',
    price: '18.90',
    category: 'Əsas yeməklər',
    image: '/images/menu/kebab.png',
  },
  {
    name: 'Şabalıqlı can əti',
    price: '18.90',
    category: 'Əsas yeməklər',
    image: '/images/menu/kebab.png',
  },
  {
    name: 'Nar qovurma can əti ilə',
    price: '16.90',
    category: 'Əsas yeməklər',
    image: '/images/menu/kebab.png',
  },
  {
    name: 'Spicy Salmon Roll',
    price: '14.00',
    category: 'Suşi',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Californiya Roll',
    price: '12.00',
    category: 'Suşi',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Hot Salmon Roll',
    price: '14.00',
    category: 'Suşi',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Dragon Roll',
    price: '13.00',
    category: 'Suşi',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Philadelphia Roll',
    price: '13.00',
    category: 'Suşi',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Maguro Nigiri',
    price: '13.00',
    category: 'Suşi',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Dondurma',
    price: '3.50',
    category: 'Desert',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Nağıl tort',
    price: '7.50',
    category: 'Desert',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Ballı tort',
    price: '7.80',
    category: 'Desert',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Abşeron tortu',
    price: '8.00',
    category: 'Desert',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Profitrol',
    price: '8.50',
    category: 'Desert',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Apple cobbler',
    price: '8.90',
    category: 'Desert',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Şokolad Vulkan',
    price: '9.50',
    category: 'Desert',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Bananlı Milkshake',
    price: '6.50',
    category: 'Bar',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Manqo-Marakuya Limonad',
    price: '5.90',
    category: 'Bar',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Manqo-banan Smuzi',
    price: '6.50',
    category: 'Bar',
    image: '/images/menu/dessert.png',
  },
  {
    name: 'Çay armudu stəkanda',
    price: '2.00',
    category: 'Bar',
    image: '/images/menu/dessert.png',
  },
];
