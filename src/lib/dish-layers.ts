/**
 * Layers of the dishes that can be taken apart in DishExplorer.
 *
 * Demo mətn: tərkibi restoran təsdiqləməlidir. The images are generated and the
 * names and descriptions are placeholders until the restaurant confirms them,
 * so they make no allergen, origin or health claims.
 *
 * Keys match POS dish names in `menuItems` for kebab, burger and salad explorers.
 * Layers go from bottom to top. Sizes
 * are stage units; `bottom` is measured up from the centre of the plate.
 */
export type DishLayer = {
  name: string;
  description: string;
  image: string;
  width: number;
  height: number;
  bottom: number;
};

const dir = "/images/menu/layers";

export const plate = { image: `${dir}/plate.webp`, width: 960, height: 549 };

export const dishLayers: Record<string, DishLayer[]> = {
  "Klassic Dana Pendirli Burger": [
    { name: "Alt çörək", description: "Üzü qızardılmış yumşaq bulka.", image: `${dir}/hamburger/alt-corek.webp`, width: 560, height: 393, bottom: -146 },
    { name: "Kahı", description: "Təzə, xırtıldayan yarpaqlar.", image: `${dir}/hamburger/kahi.webp`, width: 640, height: 427, bottom: -94 },
    { name: "Mal əti kotleti", description: "Qrildə bişmiş qalın kotlet.", image: `${dir}/hamburger/kotlet.webp`, width: 570, height: 395, bottom: -48 },
    { name: "Çedar pendiri", description: "İsti kotletin üstündə yumşalan dilim.", image: `${dir}/hamburger/pendir.webp`, width: 565, height: 413, bottom: 3 },
    { name: "Pomidor", description: "Qalın doğranmış təzə dilimlər.", image: `${dir}/hamburger/pomidor.webp`, width: 520, height: 331, bottom: 60 },
    { name: "Üst çörək", description: "Qızılı rəngdə bişmiş yumşaq bulka.", image: `${dir}/hamburger/ust-corek.webp`, width: 585, height: 428, bottom: 83 },
  ],
  "Tikə Kabab Quzu Əti İlə": [
    { name: "Lavaş", description: "Kababın altına sərilən nazik çörək.", image: `${dir}/kebab/lavas.webp`, width: 760, height: 508, bottom: -198 },
    { name: "Manqal tərəvəzi", description: "Közdə bişmiş badımcan, bibər və pomidor.", image: `${dir}/kebab/terevez.webp`, width: 600, height: 396, bottom: -134 },
    { name: "Quzu tikə", description: "Manqalda qızardılmış ət tikələri.", image: `${dir}/kebab/tike-kabab.webp`, width: 560, height: 363, bottom: -76 },
    { name: "Sumaqlı soğan", description: "Nazik doğranmış, sumaq səpilmiş soğan.", image: `${dir}/kebab/sogan.webp`, width: 300, height: 184, bottom: 87 },
    { name: "Göyərti", description: "Üstünə səpilən təzə keşniş və şüyüd.", image: `${dir}/kebab/goyerti.webp`, width: 260, height: 153, bottom: 127 },
  ],
  "Çoban Salatı": [
    { name: "Yaşıl yarpaqlar", description: "Qarışıq təzə salat yarpaqları.", image: `${dir}/salat/yasil-yarpaqlar.webp`, width: 740, height: 478, bottom: -192 },
    { name: "Xiyar", description: "Nazik dairələrlə doğranmış təzə xiyar.", image: `${dir}/salat/xiyar.webp`, width: 590, height: 362, bottom: -103 },
    { name: "Pomidor", description: "İri və kiçik pomidor dilimləri.", image: `${dir}/salat/pomidor.webp`, width: 480, height: 331, bottom: -30 },
    { name: "Ağ pendir və zeytun", description: "Kub doğranmış ağ pendir və qara zeytun.", image: `${dir}/salat/pendir-zeytun.webp`, width: 380, height: 244, bottom: 51 },
  ],
};
