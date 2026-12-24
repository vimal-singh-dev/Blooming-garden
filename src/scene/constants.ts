export interface PortraitPhoto {
  id: string;
  label: string;
  url: string;
  crop: { sx: number; sy: number; sw: number; sh: number };
  auraHex: number;
  caption: string;
}

export const SORRY_RECIPIENT_NAME = 'Palak';

export const SORRY_PARAGRAPHS = [
  'Meri jaan mein tumse bhut pyar krta hu or mein bss tumhe khush dekhna chahta hu, mujhse anjane me kaafi galtiya huyi hai , jinke liye mein maafi mangta hu , please mujhe maaf kr do...',
  'Mein promise krta hu meri pyari Palak ki mein khud pr or kaam kruga taaki tumhe mere sath axa mehsus ho, or kabhi bhi tumhe duwara nahi rulauga.',
  'Tumhari khushi aur tumhara sukoon mere liye sabse zaroori hai. Main har din behtar banne ki koshish karunga, taaki tum mere saath hamesha safe aur special feel karo.',
];

export const SORRY_MESSAGE = SORRY_PARAGRAPHS[0];

export const PORTRAIT_PHOTOS: PortraitPhoto[] = [
  {
    id: 'crimson',
    label: 'Crimson',
    url: '/assets/aistudio/1791718559420_3f877155.jpg',
    crop: { sx: 0.04, sy: 0.0, sw: 0.92, sh: 0.78 },
    auraHex: 0xff5a8a,
    caption: 'Meri jaan, main tumse bahut pyar karta hu — please mujhe maaf kar do.',
  },
  {
    id: 'golden',
    label: 'Golden',
    url: '/assets/aistudio/1791718435731_5ae56f60.jpg',
    crop: { sx: 0.02, sy: 0.02, sw: 0.9, sh: 0.76 },
    auraHex: 0xffbe63,
    caption: 'I will work on myself every day so you always feel safe with me.',
  },
  {
    id: 'blossom',
    label: 'Blossom',
    url: '/assets/aistudio/1791718731691_cad41ab2.jpg',
    crop: { sx: 0.04, sy: 0.02, sw: 0.9, sh: 0.76 },
    auraHex: 0xff70c2,
    caption: 'Kabhi bhi tumhe dobara nahi rulauga, yeh mera vaada hai.',
  },
  {
    id: 'rose',
    label: 'Rose',
    url: '/assets/aistudio/1791718730990_bd4b82ae.jpg',
    crop: { sx: 0.0, sy: 0.04, sw: 0.9, sh: 0.76 },
    auraHex: 0xf46fa8,
    caption: 'Tumhari muskaan mere liye duniya ki sabse keemti cheez hai.',
  },
  {
    id: 'amber',
    label: 'Amber',
    url: '/assets/aistudio/1791718731220_de490097.jpg',
    crop: { sx: 0.02, sy: 0.04, sw: 0.92, sh: 0.76 },
    auraHex: 0xe6a14c,
    caption: 'Always here to protect your heart and keep you smiling, Palak.',
  },
];

export const TOTAL_DURATION_SECONDS = 26;

export interface GardenChapter {
  id: 'garden' | 'descent' | 'vortex' | 'palak';
  label: string;
  start: number; // normalized 0..1
  end: number;   // normalized 0..1
  targetT: number;
  caption: string;
  subcaption: string;
}

export const GARDEN_CHAPTERS: GardenChapter[] = [
  {
    id: 'garden',
    label: 'Flower Garden',
    start: 0.0,
    end: 0.22,
    targetT: 0.02,
    caption: 'For you, Palak — a quiet garden in bloom.',
    subcaption: 'Where every flower held a wish to make you smile.',
  },
  {
    id: 'descent',
    label: 'Through the Blooms',
    start: 0.22,
    end: 0.48,
    targetT: 0.31,
    caption: 'Butterflies waking from the petals.',
    subcaption: 'Rising softly from daisies, golden roses, and dewy moss.',
  },
  {
    id: 'vortex',
    label: 'Butterfly Flight',
    start: 0.48,
    end: 0.72,
    targetT: 0.57,
    caption: 'Every wing took flight toward the moon.',
    subcaption: 'Gathering to form something meant only for you.',
  },
  {
    id: 'palak',
    label: 'Palak',
    start: 0.72,
    end: 1.0,
    targetT: 0.9,
    caption: 'I am soo sorry for hurting you, Palak.',
    subcaption: 'Palak',
  },
];

// Vibrant natural botanical floral palette
export const FLOWER_PALETTE = [
  0xff4fa3, // vivid rose magenta
  0xff7eb3, // blush sakura pink
  0xff9b54, // warm apricot marigold
  0xffc94d, // sunlit honey gold
  0xffe484, // soft buttercream gold
  0xc86bff, // luminous orchid violet
  0x946dff, // twilight lavender
  0xff4966, // ruby coral rose
  0x59d2ff, // morpho sky blue
  0x7df3e1, // seafoam mint blossom
  0xfff2e8, // creamy pearl ivory
  0xff6b8b, // peony coral pink
];

// Iridescent prism palette for butterflies
export const BUTTERFLY_PALETTE = [
  0xff74c6, // prism pink
  0xffb347, // golden amber
  0x6be5ff, // iridescent cyan
  0xc084fc, // luminous lilac
  0xff6b81, // rose coral
  0xffe066, // champagne yellow
  0x86efac, // jade shimmer
  0xfdf2f8, // pearl opal
];

export const PORTRAIT_CENTER_Y = 26.5;
export const PORTRAIT_CENTER_Z = -4.0;
export const PORTRAIT_WIDTH = 13.8;
export const PORTRAIT_HEIGHT = 17.25;

/**
 * Parametric heart curve scaled to world units (XZ plane).
 * u in [0, 2*PI]
 */
export function sampleHeartContour(u: number, scale = 0.85): { x: number; z: number } {
  const sinU = Math.sin(u);
  const x = 16 * sinU * sinU * sinU;
  const y =
    13 * Math.cos(u) -
    5 * Math.cos(2 * u) -
    2 * Math.cos(3 * u) -
    Math.cos(4 * u);
  return {
    x: x * scale,
    z: -y * scale,
  };
}

/** Deterministic PRNG (Mulberry32) so layouts are rich and reproducible */
export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getActiveChapter(t: number): GardenChapter {
  for (let i = GARDEN_CHAPTERS.length - 1; i >= 0; i--) {
    if (t >= GARDEN_CHAPTERS[i].start) return GARDEN_CHAPTERS[i];
  }
  return GARDEN_CHAPTERS[0];
}
