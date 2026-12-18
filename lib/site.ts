/**
 * Single source of truth for business details and pricing.
 * Every page reads from here so numbers never drift between pages.
 */

export const site = {
  name: "Robinson's Mobile Detailing",
  phoneDisplay: '(408) 333-2639',
  phoneHref: 'tel:4083332639',
  smsHref: 'sms:4083332639',
  address: '6361 Menlo Dr, San Jose, CA 95120',
  googleUrl: 'https://maps.app.goo.gl/vZ7B7iBUKy3J8dF36',
  productBrands: ['CarPro', 'Koch Chemie', "Adam's Polishes", 'Griot’s Garage', 'P&S'],
} as const;

export const navLinks = [
  { href: '/car-detailing', label: 'Detailing' },
  { href: '/paint-correction', label: 'Paint Correction' },
  { href: '/ceramic-coating', label: 'Ceramic Coating' },
  { href: '/results', label: 'Results' },
] as const;

export const serviceAreas = [
  'San Jose',
  'Almaden',
  'Santa Teresa',
  'Willow Glen',
  'Los Gatos',
  'Saratoga',
  'Campbell',
  'Santa Clara',
  'Sunnyvale',
  'Mountain View',
  'Los Altos',
  'Palo Alto',
  'Milpitas',
  'Fremont',
] as const;

export const IMG = '/Car%20Detailing%20Pictures';
export const IMG_INT = `${IMG}/Interior`;
export const IMG_EXT = `${IMG}/Exterior`;

/* ── Detailing ─────────────────────────────────────────────── */

export type DetailCategory = 'full' | 'interior' | 'exterior';

export interface DetailPackage {
  id: string;
  categories: DetailCategory[];
  name: string;
  tag?: string;
  description?: string;
  image: string;
  imagePosition?: string;
  prices: { coupe: string; twoRow: string; threeRow: string };
  features?: string[];
  sections?: { label: string; items: string[] }[];
  featured?: boolean;
}

const interiorStandard = [
  'Full spotless vacuum',
  'Complete disinfection and soap scrub of all surfaces',
  'Dashboard, carpets, console, upholstery, panels, trim, and plastics restoration',
  'Light shampoo & stain treatment',
  'Window and mirror cleaning',
  'Leather or fabric seat cleaning',
  'Floor mat detailing',
];

const exteriorStandard = [
  'Full foam hand wash',
  'Wheel & tire dress & shine',
  'Bug & tar removal',
  'All glass cleaned and streak-free',
  '6-month ceramic wax protection',
];

export const detailPackages: DetailPackage[] = [
  {
    id: 'full',
    categories: ['full'],
    tag: 'Most Popular',
    name: 'Deluxe Detail',
    description: 'A complete interior and exterior reset.',
    image: `${IMG_EXT}/bmw.png`,
    prices: { coupe: '$250', twoRow: '$300', threeRow: '$350' },
    sections: [
      {
        label: 'Interior',
        items: [
          'Full spotless vacuum',
          'Complete disinfection and soap scrub of all surfaces',
          'Dashboard, carpets, console, upholstery, panels, trim, and plastics restoration',
          'Light shampoo & stain treatment',
          'Window and mirror cleaning',
          'Leather or fabric seat cleaning',
          'Odor elimination treatment',
          'Floor mat detailing',
          'Pet hair removal',
        ],
      },
      { label: 'Exterior', items: exteriorStandard },
    ],
  },
  {
    id: 'signature',
    categories: ['full'],
    tag: 'Best Value',
    name: 'Signature Detail',
    description: 'Everything in Deluxe, plus:',
    image: `${IMG}/porsche_signature_detail.jpg`,
    imagePosition: 'center 70%',
    prices: { coupe: '$400', twoRow: '$450', threeRow: '$500' },
    features: [
      'Complete carpet shampoo & heavy stain extraction',
      'Leather conditioner',
      'Clay treatment & paint decontamination',
      'Professional orbital polish for light scratch removal and insane shine',
      '1-year ceramic wax protection',
    ],
    featured: true,
  },
  {
    id: 'interior',
    categories: ['interior'],
    name: 'Standard Interior Detail',
    description: 'A thorough cleaning that brings your car back to new.',
    image: '/interior_detail.png',
    prices: { coupe: '$200', twoRow: '$225', threeRow: '$250' },
    features: interiorStandard,
  },
  {
    id: 'interior-heavy',
    categories: ['interior'],
    name: 'Heavy Interior Detail',
    description: 'Everything in Standard Interior, plus:',
    image: `${IMG_INT}/Screenshot_2026-05-25_at_9.57.40_PM.png`,
    prices: { coupe: '$250', twoRow: '$275', threeRow: '$300' },
    features: [
      'Complete carpet shampoo & heavy stain extraction',
      'Odor elimination treatment',
      'Leather conditioner',
      'Pet hair removal',
    ],
  },
  {
    id: 'exterior',
    categories: ['exterior'],
    name: 'Standard Exterior Detail',
    description: 'Hand-washed, protected, and looking fresh.',
    image: '/exterior_detail.png',
    prices: { coupe: '$150', twoRow: '$175', threeRow: '$200' },
    features: exteriorStandard,
  },
  {
    id: 'exterior-shine',
    categories: ['exterior'],
    name: 'Shine Exterior Detail',
    description: 'Everything in Standard Exterior, plus:',
    image: `${IMG_EXT}/blacksupra.png`,
    imagePosition: 'center top',
    prices: { coupe: '$250', twoRow: '$275', threeRow: '$300' },
    features: [
      'Clay treatment & paint decontamination',
      'Professional orbital polish for light scratch removal and insane shine',
      '1-year ceramic wax protection',
    ],
  },
];

export const addons = [
  {
    name: 'Engine Bay Detail',
    price: '$75',
    description: 'Degreased, cleaned, and dressed for a factory-fresh look.',
    image: '/engine_bay_detailing.png',
  },
  {
    name: 'Headlight Restoration',
    price: '$50',
    description: 'Restore clarity and improve nighttime visibility.',
    image: '/headlight-restoration.png',
  },
  {
    name: 'Black Trim Restoration',
    price: '$50',
    description: 'Bring faded exterior plastic trim back to deep black.',
    image: '/black-trim-restoration.png',
  },
];

/* ── Paint correction ──────────────────────────────────────── */

export const correctionPackages = [
  {
    id: 'one-step',
    name: '1-Step Correction',
    price: '$200 – $300',
    tagline: 'For light swirls, water spots & minor oxidation',
    image: `${IMG}/one_stage_paint_correction.jpg`,
    features: [
      'Removes light swirl marks and fine scratches',
      'Eliminates water spots and minor oxidation',
      'One-pass machine polishing with finishing compound',
      'Improves gloss and paint clarity',
      'Followed by spray sealant for protection',
      'Great for vehicles in good-to-fair condition',
    ],
    bestFor: 'Vehicles with light defects that want a dramatic improvement in shine.',
    featured: false,
  },
  {
    id: 'two-step',
    name: '2-Step Correction',
    price: '$350 – $500',
    tagline: 'For deeper scratches, heavy swirls & severe oxidation',
    image: `${IMG}/two_stage_paint_correction.jpg`,
    features: [
      'Everything in 1-step correction',
      'Heavy-cut compound pass to remove deep defects',
      'Refining polish pass to restore full clarity',
      'Removes up to 90%+ of surface defects',
      'Ideal before ceramic coating application',
      'Maximum gloss and paint restoration',
    ],
    bestFor: 'Vehicles with significant swirls, scratches, or dull paint that need full restoration.',
    featured: true,
  },
];

/* ── Ceramic coating ───────────────────────────────────────── */

export const coatingPackages = [
  {
    id: 'three-year',
    years: '3',
    name: '3-Year Coating',
    price: '$500',
    image: `${IMG}/3_year_ceramic_coating.jpg`,
    tagline: 'Reliable protection for budget-conscious car owners',
    features: [
      '3-year protection warranty',
      'Hydrophobic self-cleaning surface',
      'UV and oxidation resistance',
      'Enhanced gloss and paint depth',
      'Wash & decontamination included',
      'Clay bar treatment included',
    ],
    bestFor: 'Car owners who want real ceramic protection at an accessible price point.',
    featured: false,
  },
  {
    id: 'five-year',
    years: '5',
    name: '5-Year Coating',
    price: '$700',
    image: `${IMG}/ceramic_coating_5_year.jpeg`,
    tagline: 'Superior protection for daily-driven vehicles',
    features: [
      '5-year protection warranty',
      'Hydrophobic self-cleaning surface',
      'UV and oxidation resistance',
      'Chemical & acid rain resistance',
      'Enhanced gloss and paint depth',
      'Includes full paint correction prep',
      'Wash & decontamination included',
      'Clay bar treatment included',
    ],
    bestFor: 'Daily drivers and vehicles wanting long-lasting protection without the premium price.',
    featured: false,
  },
  {
    id: 'ten-year',
    years: '10',
    name: '10-Year Coating',
    price: '$950',
    image: `${IMG}/ceramic_coating_10_year.webp`,
    tagline: 'Maximum long-term protection for premium vehicles',
    features: [
      '10-year protection warranty',
      'Superior hydrophobic coating layer',
      'Maximum UV and oxidation protection',
      'Resistance to harsh chemicals & bird droppings',
      'Deeper gloss and paint clarity enhancement',
      'Includes full 2-step paint correction prep',
      'Wash & decontamination included',
      'Clay bar treatment included',
      'Post-application curing inspection',
    ],
    bestFor: 'Enthusiasts, collectors, and anyone who wants the absolute best protection money can buy.',
    featured: true,
  },
];

/* ── Results ───────────────────────────────────────────────── */

export const beforeAfter: {
  before: string;
  after: string;
  label: string;
  /** Crop that keeps the before and after shots lined up. */
  aspect: string;
  initialPos?: number;
}[] = [
  { before: `${IMG_INT}/before14.png`, after: `${IMG_INT}/after14.png`, label: 'Interior detail', aspect: 'aspect-[3/4]' },
  { before: `${IMG_INT}/before8.png`, after: `${IMG_INT}/after8.png`, label: 'Interior detail', aspect: 'aspect-[3/4]' },
  { before: `${IMG_INT}/before12.png`, after: `${IMG_INT}/after12.png`, label: 'Interior detail', aspect: 'aspect-[3/4]' },
  { before: `${IMG_INT}/before10.png`, after: `${IMG_INT}/after10.png`, label: 'Interior detail', aspect: 'aspect-[3/4]', initialPos: 95 },
  { before: `${IMG_INT}/before11.png`, after: `${IMG_INT}/after11.png`, label: 'Interior detail', aspect: 'aspect-[4/3]' },
  { before: `${IMG_INT}/before3.png`, after: `${IMG_INT}/after3.png`, label: 'Interior detail', aspect: 'aspect-[4/3]' },
  { before: `${IMG_INT}/before9.png`, after: `${IMG_INT}/after9.png`, label: 'Interior detail', aspect: 'aspect-[3/4]' },
  { before: `${IMG_EXT}/before2.png`, after: `${IMG_EXT}/after2.png`, label: 'Exterior detail', aspect: 'aspect-square' },
  { before: `${IMG_INT}/beforepassengerdoor2.png`, after: `${IMG_INT}/afterpassengerdoor2.png`, label: 'Door panel detail', aspect: 'aspect-[4/3]' },
];

const shot = (dir: string, stamp: string) => `${dir}/Screenshot_2026-05-25_at_${stamp}_PM.png`;

const rawGallery = [
  { src: `${IMG_EXT}/blacksupra.png`, alt: 'Black Toyota Supra after an exterior detail' },
  { src: shot(IMG_EXT, '9.24.56'), alt: 'Exterior detail' },
  { src: `${IMG_EXT}/bmw.png`, alt: 'BMW sedan after an exterior detail' },
  { src: shot(IMG_EXT, '9.25.25'), alt: 'Exterior detail' },
  { src: shot(IMG_EXT, '9.25.59'), alt: 'Exterior detail' },
  { src: shot(IMG_INT, '9.39.44'), alt: 'Interior detail' },
  { src: shot(IMG_EXT, '9.26.09'), alt: 'Exterior detail' },
  { src: shot(IMG_INT, '9.39.55'), alt: 'Interior detail' },
  { src: shot(IMG_EXT, '9.26.23'), alt: 'Exterior detail' },
  { src: shot(IMG_INT, '9.40.16'), alt: 'Interior detail' },
  { src: shot(IMG_EXT, '9.39.35'), alt: 'Exterior detail' },
  { src: shot(IMG_EXT, '9.43.59'), alt: 'Exterior detail' },
  { src: shot(IMG_INT, '9.43.14'), alt: 'Interior detail' },
  { src: shot(IMG_EXT, '9.46.32'), alt: 'Exterior detail' },
  { src: shot(IMG_INT, '9.43.27'), alt: 'Interior detail' },
  { src: shot(IMG_EXT, '9.47.50'), alt: 'Exterior detail' },
  { src: shot(IMG_INT, '9.48.19'), alt: 'Interior detail' },
  { src: shot(IMG_EXT, '9.52.37'), alt: 'Foam hand wash in progress' },
  { src: shot(IMG_INT, '9.50.41'), alt: 'Interior detail' },
  { src: shot(IMG_EXT, '9.57.53'), alt: 'Foam hand wash in progress' },
  { src: shot(IMG_EXT, '10.52.07'), alt: 'Exterior detail' },
  { src: shot(IMG_INT, '9.57.28'), alt: 'Interior detail' },
  { src: shot(IMG_EXT, '10.52.15'), alt: 'Exterior detail' },
  { src: shot(IMG_INT, '9.57.40'), alt: 'Interior detail' },
  { src: shot(IMG_EXT, '10.53.51'), alt: 'Exterior detail' },
  { src: shot(IMG_INT, '10.05.54'), alt: 'Interior detail' },
  { src: shot(IMG_INT, '10.06.19'), alt: 'Interior detail' },
  { src: shot(IMG_INT, '10.29.30'), alt: 'Interior detail' },
  { src: shot(IMG_INT, '10.33.38'), alt: 'Interior detail' },
  { src: shot(IMG_INT, '10.51.37'), alt: 'Interior detail' },
  { src: shot(IMG_INT, '10.51.54'), alt: 'Interior detail' },
  { src: shot(IMG_INT, '10.52.45'), alt: 'Interior detail' },
];

export const galleryPhotos = rawGallery.map((photo) => ({
  ...photo,
  category: photo.src.includes('/Exterior/') ? ('exterior' as const) : ('interior' as const),
}));

/* ── Reviews (excerpts quoted word-for-word from Google) ───── */

export const reviews: { name: string; text: string; context?: string }[] = [
  {
    name: 'Aaron Blumenshine',
    context: 'Audi A7',
    text: 'After a long road trip with three kids, my Audi A7 desperately needed some love. Robinson’s Detailing absolutely delivered. The car looks incredible — honestly, the pictures speak for themselves. Every surface feels brand new again. He was meticulous, thorough, and clearly takes pride in his work.',
  },
  {
    name: 'Russel Lindsay',
    context: '2023 Tahoe · Interior detail',
    text: 'Robinson was fantastic. Did an interior detail on our 23 Tahoe and it’s immaculate. He was prompt in communication and service. If anything he did too good a job because my wife won’t let the kids back in the car.',
  },
  {
    name: 'Jen',
    context: 'Volvo · Inside & out',
    text: 'Robinson came to my home on time. He detailed and washed my Volvo. He spent hours meticulously cleaning every inch of the car inside and out. When he was finished it was like having a new car all over again. As a mom of a toddler it was very convenient to have him come to my home to provide this service. I highly recommend him!',
  },
  {
    name: 'Brady Tse',
    context: 'Exterior detail',
    text: 'Just got an exterior detail done and I couldn’t be happier with the results. The wash used premium-grade soap that left the paint looking glossy and refreshed. What really stood out was the care and knowledge that went into the process. Everything was explained step-by-step, from what each product did to how it helped protect and enhance the finish.',
  },
  {
    name: 'Kathleen Berryessa',
    text: 'Absolutely outstanding detail service! Robinson does amazing work — his attention to detail is next-level! He transformed my car right in my driveway while I was able to get things done around the house — talk about convenience and quality all in one!',
  },
  {
    name: 'Hima Arani',
    text: 'Robinson did an amazing job of cleaning up my car which had been through a road trip and a coffee spill in the passenger seat. He paid attention to every single area, the leather seats, floor, carpets and the glass exteriors were thoroughly cleaned. Very happy with his work and his quotes. Highly recommend his services!',
  },
];
