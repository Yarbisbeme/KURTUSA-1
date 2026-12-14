export const IMG_BASE = 'https://www.kurtusa.com/wp-content/uploads/2025/09/';

export function formatMoney(n: number): string {
  return '$' + n.toLocaleString('en-US');
}

export interface CategoryItem {
  n: string;
  t: string;
  s: string;
  p: string;
  img: string;
  shot: string;
  go: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    n: '01',
    t: 'Demanet bite suits',
    s: 'PSA · Kimono · Competition · Pants',
    p: 'From $1,495',
    img: 'psa-demanet-suit-1.webp',
    shot: 'PSA suit, studio',
    go: '#lineup',
  },
  {
    n: '02',
    t: 'Arm & leg sleeves',
    s: 'Puppy → Young dog → Intermediate → Adult',
    p: 'Covers from $65',
    img: '',
    shot: 'SHOT: adult sleeve, dog on bite, neutral bg',
    go: '#loadout',
  },
  {
    n: '03',
    t: 'Harnesses & vests',
    s: 'Tactical K-9 Systems (TK9S)',
    p: 'From $525',
    img: '',
    shot: 'SHOT: TK9S vest on dog, 3/4 view',
    go: '#loadout',
  },
  {
    n: '04',
    t: 'Tugs, pillows & bite developers',
    s: 'Jute · Panzon · Balls & rewards',
    p: 'From $18',
    img: 'jute-tug-single-handle.jpg',
    shot: 'Jute tug',
    go: '#loadout',
  },
  {
    n: '05',
    t: 'Muzzles, collars & leads',
    s: 'Agitation muzzles · Leashes · Lines',
    p: '',
    img: '',
    shot: 'SHOT: muzzle flat-lay, top-down',
    go: '#loadout',
  },
  {
    n: '06',
    t: 'Tracking & detection',
    s: 'IGP/IPO articles · Detection gear',
    p: 'From $12',
    img: '',
    shot: 'SHOT: tracking articles on grass',
    go: '#loadout',
  },
];

export interface SuitModel {
  name: string;
  img: string;
  price: string;
  best: string;
  build: string;
}

export const MODELS: SuitModel[] = [
  {
    name: 'Semi-Competition',
    img: 'semi-competition-1.webp',
    price: 'See options',
    best: 'Decoys moving from training into trial work',
    build: 'Made to order',
  },
  {
    name: 'Competition',
    img: 'competition-1.webp',
    price: 'See options',
    best: 'Trial & competition decoys',
    build: 'Made to order',
  },
  {
    name: 'PSA Demanet Suit',
    img: 'psa-demanet-suit-1.webp',
    price: '$1,695',
    best: 'PSA trials and heavy decoy work',
    build: 'Made to order',
  },
  {
    name: 'Demanet Kimono Suit',
    img: 'demanet-kimono-suit-1.webp',
    price: '$1,495 – $1,615',
    best: 'Kimono cut — sizes and options vary',
    build: 'Made to order',
  },
  {
    name: 'Demanet Bite Pants',
    img: 'demanet-pant-1.webp',
    price: 'See options',
    best: 'Leg protection to pair with a jacket',
    build: 'Made to order',
  },
];

export const DISCIPLINES = ['ALL', 'PSA DECOY', 'K9 PATROL', 'IGP / IPO', 'PUPPY'] as const;
export type Discipline = (typeof DISCIPLINES)[number];

export interface CatalogItem {
  id: string;
  name: string;
  price: number;
  from?: boolean;
  tags: Exclude<Discipline, 'ALL'>[];
  img: string;
  kit: Exclude<Discipline, 'ALL'>[];
}

export const ITEMS: CatalogItem[] = [
  {
    id: 'psa',
    name: 'PSA Demanet Suit',
    price: 1695,
    tags: ['PSA DECOY'],
    img: 'psa-demanet-suit-1.webp',
    kit: ['PSA DECOY'],
  },
  {
    id: 'kim',
    name: 'Demanet Kimono Suit',
    price: 1495,
    from: true,
    tags: ['PSA DECOY'],
    img: 'demanet-kimono-suit-1.webp',
    kit: [],
  },
  {
    id: 'tk9',
    name: 'Tactical K-9 Systems Vest (TK9S)',
    price: 525,
    from: true,
    tags: ['K9 PATROL'],
    img: '',
    kit: ['K9 PATROL'],
  },
  {
    id: 'pcs',
    name: 'Plastic Cover Set — Forearm & Leg',
    price: 135,
    tags: ['PSA DECOY', 'K9 PATROL'],
    img: '',
    kit: ['PSA DECOY', 'K9 PATROL'],
  },
  {
    id: 'pcf',
    name: 'Plastic Cover — Forearm',
    price: 65,
    tags: ['IGP / IPO', 'K9 PATROL'],
    img: '',
    kit: ['IGP / IPO'],
  },
  {
    id: 'bng',
    name: 'Bicep Neoprene Gauntlet',
    price: 26,
    tags: ['PSA DECOY', 'IGP / IPO'],
    img: '',
    kit: ['PSA DECOY'],
  },
  {
    id: 'pnz',
    name: 'The Panzon Bite Pillow',
    price: 44,
    tags: ['PUPPY', 'IGP / IPO'],
    img: '',
    kit: ['PUPPY'],
  },
  {
    id: 'tug',
    name: 'Two-Handle Tug 8" × 3"',
    price: 18,
    tags: ['PUPPY', 'K9 PATROL'],
    img: 'jute-tug-single-handle.jpg',
    kit: ['PUPPY', 'K9 PATROL'],
  },
  {
    id: 'bal',
    name: 'KurtUSA Rubber Ball',
    price: 20,
    tags: ['PUPPY', 'IGP / IPO', 'K9 PATROL'],
    img: '',
    kit: ['PUPPY', 'IGP / IPO'],
  },
  {
    id: 'trk',
    name: 'IGP-IPO Tracking Articles Set',
    price: 12,
    tags: ['IGP / IPO'],
    img: '',
    kit: ['IGP / IPO'],
  },
];

export const FIELD_PHOTOS = [
  'IMG_2856-1.webp',
  'IMG_2683-1-1.webp',
  'IMG_2630-1.webp',
  'IMG_2158-1.webp',
  'IMG_1707-1.webp',
  'IMG_6288-1-1.jpeg',
];

export interface Swatch {
  c: string;
  n: string;
  tint: number;
}

export const SWATCHES: Swatch[] = [
  { c: '#121311', n: 'Black', tint: 0 },
  { c: '#7B694E', n: 'Coyote', tint: 0.55 },
  { c: '#9E2A1C', n: 'Red', tint: 0.5 },
  { c: '#253242', n: 'Navy', tint: 0.55 },
  { c: '#5B5A45', n: 'Drab', tint: 0.5 },
];

export const MARQUEE_WORDS = [
  'Built to take the bite',
  'Handmade in Texas',
  'Veteran-owned',
  'Since 2003',
  'Demanet bite suits',
];

export interface ProtectionLayer {
  index: string;
  sheetLabel: string;
  sheetClass: string;
  title: string;
  description: string;
  todo: string;
}

export const PROTECTION_LAYERS: ProtectionLayer[] = [
  {
    index: '01',
    sheetLabel: '01 · OUTER SHELL',
    sheetClass: 's1',
    title: 'Outer shell',
    description:
      'Bite-resistant fabric chosen for grip and durability, closed with reinforced, multi-row seams.',
    todo: 'SPEC TO CONFIRM WITH KURT: fabric + weight',
  },
  {
    index: '02',
    sheetLabel: '02 · IMPACT PADDING',
    sheetClass: 's2',
    title: 'Impact padding',
    description:
      'Spreads the force of the bite so the decoy can keep working the dog, rep after rep.',
    todo: 'SPEC TO CONFIRM: material + thickness',
  },
  {
    index: '03',
    sheetLabel: '03 · INNER LINER',
    sheetClass: 's3',
    title: 'Inner liner',
    description:
      'Keeps the suit comfortable and mobile through long sessions in Texas heat.',
    todo: 'SPEC TO CONFIRM',
  },
];
