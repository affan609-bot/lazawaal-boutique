// ─────────────────────────────────────────────────────────────
// Lazawaal Boutique — product catalogue (DUMMY DATA)
//
// Edit products here: name, price (SAR), sizes, description.
// - `image`: path inside /public, e.g. '/images/product-panel-1.jpg'
//   Leave image as null to show an elegant placeholder panel.
// - `sizes`: available sizes shown in the quick-view.
// - Prices below are demo prices — replace with real prices.
// ─────────────────────────────────────────────────────────────

export const INSTAGRAM_URL = 'https://www.instagram.com/la.zawaal/';
export const REEL_URL = 'https://www.instagram.com/reel/Dgzwy9uCDt3/';

export const CATEGORIES = ['All', 'Formals', 'Casual', 'Luxury Pret'];

export const products = [
  {
    id: 'noor-lavender',
    name: 'Noor Lavender 2-Piece Suit',
    category: 'Luxury Pret',
    price: 1250, // dummy/demo price — real price not published yet
    sizes: ['S'],
    image: '/images/product-panel-1.jpg',
    imageAlt: 'Noor Lavender 2-piece suit with floral embroidery and pearl sleeve detailing',
    brand: 'J. (Junaid Jamshed Collection)',
    description:
      'A graceful lavender 2-piece suit with elegant floral embroidery and pearl detailing on the sleeves. Brand: J. (Junaid Jamshed Collection). Available in size S — DM to order.',
    tone: '#e7ddf0',
  },
  {
    id: 'zeenat-coral',
    name: 'Zeenat Coral Embroidered Formal',
    category: 'Formals',
    price: 1450,
    sizes: ['S', 'M', 'L'],
    image: '/images/product-panel-3.jpg',
    imageAlt: 'Zeenat coral embroidered formal set with gold neckline embroidery',
    description:
      'A radiant coral formal set with intricate gold embroidery at the neckline and delicate motifs throughout — made for festive evenings in Khobar.',
    tone: '#f6ddd2',
  },
  {
    id: 'layl-champagne',
    name: 'Layl Champagne Luxury Pret Set',
    category: 'Luxury Pret',
    price: 1890,
    sizes: ['S', 'M', 'L'],
    image: null,
    description:
      'Champagne-toned luxury pret with hand-finished embellishment and a flowing silhouette, designed in-house for evening elegance.',
    tone: '#f0e4cc',
  },
  {
    id: 'gul-blush',
    name: 'Gul Blush Casual Kurta Set',
    category: 'Casual',
    price: 690,
    sizes: ['S', 'M', 'L', 'XL'],
    image: null,
    description:
      'Soft blush everyday kurta set in breathable fabric with subtle threadwork — effortless grace for day wear.',
    tone: '#f6e0e2',
  },
  {
    id: 'mehr-mint',
    name: 'Mehr Mint Embroidered Pret',
    category: 'Casual',
    price: 780,
    sizes: ['S', 'M', 'L'],
    image: null,
    description:
      'Fresh mint pret with delicate floral embroidery along the hem and sleeves, paired with a matching trouser.',
    tone: '#dcebe0',
  },
  {
    id: 'sana-ivory',
    name: 'Sana Ivory Formal Ensemble',
    category: 'Formals',
    price: 1650,
    sizes: ['S', 'M', 'L'],
    image: null,
    description:
      'An ivory formal ensemble with antique-gold accents and refined embroidery — timeless, modest and luminous.',
    tone: '#f3ecdc',
  },
  {
    id: 'dilkash-rose',
    name: 'Dilkash Rose Luxury Pret',
    category: 'Luxury Pret',
    price: 2100,
    sizes: ['S', 'M'],
    image: null,
    description:
      'Deep rose luxury pret with dense embellishment and pearl touches, crafted in limited pieces for special occasions.',
    tone: '#efd6da',
  },
  {
    id: 'areeba-sand',
    name: 'Areeba Sand Casual Set',
    category: 'Casual',
    price: 620,
    sizes: ['S', 'M', 'L', 'XL'],
    image: null,
    description:
      'Warm sand-toned casual set with minimal embroidery and a relaxed, elegant cut for everyday comfort.',
    tone: '#eee3d0',
  },
  {
    id: 'mahnoor-pearl',
    name: 'Mahnoor Pearl Formal',
    category: 'Formals',
    price: 1980,
    sizes: ['S', 'M', 'L'],
    image: null,
    description:
      'A pearl-detailed formal with hand-applied embellishment at the neckline and cuffs — quiet luxury, made to be remembered.',
    tone: '#ece5da',
  },
];

export const testimonials = [
  {
    quote:
      'The lavender suit is even more beautiful in person — the pearl detailing on the sleeves is exquisite. Ordering through DM was so easy.',
    name: 'Fatima A.',
    place: 'Khobar',
  },
  {
    quote:
      'Finally, Pakistani designer pieces available here in Khobar. The embroidery quality feels truly premium.',
    name: 'Maryam S.',
    place: 'Dammam',
  },
  {
    quote:
      'Elegant, modest and graceful — Lazawaal understands exactly what we look for. My go-to boutique now.',
    name: 'Ayesha K.',
    place: 'Al Khobar',
  },
];
