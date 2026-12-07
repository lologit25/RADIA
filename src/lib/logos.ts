export interface Logo {
  name: string;
  src: string;
  w: number;
  h: number;
  /** Optical size relative to the row height. */
  scale: number;
}

export const logos: Record<string, Logo> = {
  "Pepsi": { name: "Pepsi", src: "/logos/pepsi.webp", w: 240, h: 240, scale: 1.55 },
  "Pilsen": { name: "Pilsen", src: "/logos/pilsen.webp", w: 1161, h: 240, scale: 0.6 },
  "INAVI": { name: "INAVI", src: "/logos/inavi.webp", w: 999, h: 240, scale: 1.0 },
  "FIAT": { name: "FIAT", src: "/logos/fiat.webp", w: 317, h: 240, scale: 0.95 },
  "Tigo Paraguay": { name: "Tigo Paraguay", src: "/logos/tigo.webp", w: 334, h: 240, scale: 1.15 },
  Sarubbi: { name: "Sarubbi", src: "/logos/sarubbi.webp", w: 640, h: 308, scale: 1.1 },
  Supermatch: { name: "Supermatch", src: "/logos/supermatch.webp", w: 652, h: 240, scale: 1.2 },
};

/** Brands shown in the marquee that have no project of their own. */
export const extraBrands = ["Sarubbi", "Supermatch"];
