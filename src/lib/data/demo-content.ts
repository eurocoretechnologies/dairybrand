import type { PublicSettings } from "./settings";
import type { Banner, Product, Review } from "./types";

/**
 * Demo content mirroring supabase/seed.sql, used only when Supabase is not
 * configured and DEMO_CONTENT=true (local development and design review).
 * Never used when a Supabase project is connected.
 */

export function isDemoContentEnabled(): boolean {
  return process.env.DEMO_CONTENT === "true";
}

const v = (id: string, label: string, rupees: number, isDefault = false) => ({
  id,
  label,
  pricePaise: rupees * 100,
  mrpPaise: null,
  inStock: true,
  isDefault,
});

const LABEL_HIGHLIGHTS = [
  { title: "100%", body: "Pure" },
  { title: "Farm", body: "Fresh" },
  { title: "Zero", body: "Preservatives" },
];
const STORAGE = {
  title: "Storage",
  body: "Keep the lid closed, away from sunlight and moisture. Always use a clean, dry spoon. No refrigeration needed.",
};

export const DEMO_PRODUCTS: Product[] = [
  {
    id: "demo-buffalo-ghee",
    slug: "buffalo-ghee",
    name: "Buffalo Ghee",
    nameHi: "भैंस का शुद्ध घी",
    category: "ghee",
    shortDesc: "Pure buffalo ghee: rich, grainy and aromatic.",
    description:
      "Kisna pure buffalo ghee (शुद्ध म्हशीचे तूप). Rich, grainy and aromatic, with nothing added. 100% pure, farm fresh, no preservatives.",
    highlights: LABEL_HIGHLIGHTS,
    details: [{ title: "Ingredients", body: "Pure buffalo milk ghee. Nothing added." }, STORAGE],
    badge: "Bestseller",
    variants: [v("demo-buffalo-500", "500 ml", 850, true)],
    images: [
      {
        url: "/images/buffalo-ghee-hero.webp",
        alt: "Jar of Kisna pure buffalo ghee on a wooden board",
      },
      {
        url: "/images/buffalo-ghee-table.webp",
        alt: "Kisna buffalo ghee with a brass bowl of grainy ghee",
      },
    ],
  },
  {
    id: "demo-ghee",
    slug: "cow-ghee",
    name: "Cow Ghee",
    nameHi: "गाय का घी",
    category: "ghee",
    shortDesc: "Pure cow ghee, golden and aromatic.",
    description: "Pure cow ghee with nothing added. Golden, aromatic and grainy.",
    highlights: LABEL_HIGHLIGHTS,
    details: [{ title: "Ingredients", body: "Pure cow milk ghee. Nothing added." }, STORAGE],
    badge: null,
    variants: [
      v("demo-ghee-250", "250 ml", 780),
      v("demo-ghee-500", "500 ml", 1450, true),
      v("demo-ghee-1000", "1 L", 2750),
    ],
    images: [],
  },
  {
    id: "demo-milk",
    slug: "fresh-milk",
    name: "Fresh Milk",
    nameHi: "ताज़ा दूध",
    category: "milk",
    shortDesc: "Farm-fresh milk, delivered in the morning.",
    description: null,
    highlights: [],
    details: [],
    badge: null,
    variants: [v("demo-milk-1000", "1 L", 110, true)],
    images: [],
  },
  {
    id: "demo-paneer",
    slug: "malai-paneer",
    name: "Malai Paneer",
    nameHi: "मलाई पनीर",
    category: "paneer",
    shortDesc: "Soft paneer made fresh every day.",
    description: null,
    highlights: [],
    details: [],
    badge: "Made daily",
    variants: [v("demo-paneer-200", "200 g", 140, true)],
    images: [],
  },
  {
    id: "demo-dahi",
    slug: "matka-dahi",
    name: "Matka Dahi",
    nameHi: "मटका दही",
    category: "dahi",
    shortDesc: "Thick, creamy curd.",
    description: null,
    highlights: [],
    details: [],
    badge: null,
    variants: [v("demo-dahi-400", "400 g", 90, true)],
    images: [],
  },
  {
    id: "demo-makhan",
    slug: "white-makhan",
    name: "White Makhan",
    nameHi: "सफ़ेद मक्खन",
    category: "makhan",
    shortDesc: "Fresh white butter.",
    description: null,
    highlights: [],
    details: [],
    badge: null,
    variants: [v("demo-makhan-200", "200 g", 220, true)],
    images: [],
  },
];

export const DEMO_BANNERS: Banner[] = [
  {
    id: "demo-banner-1",
    eyebrow: "Winter ghee festival",
    title: "Flat [10]% off every 1 L jar.",
    body: "Pure buffalo ghee, farm fresh. Use code [WINTER10] when you order.",
    ctaLabel: "Shop ghee",
    ctaHref: "/products/buffalo-ghee",
    variant: "primary",
    imageUrl: null,
  },
  {
    id: "demo-banner-2",
    eyebrow: "Coming soon",
    title: "Fresh milk, every morning.",
    body: "Daily or alternate-day milk subscriptions, delivered fresh.",
    ctaLabel: "Join the waitlist",
    ctaHref: "/order",
    variant: "surface",
    imageUrl: null,
  },
  {
    id: "demo-banner-3",
    eyebrow: "Festive gifting",
    title: "Gift a jar of gold.",
    body: "Pure ghee and white makhan in a festive gift box.",
    ctaLabel: "Order a gift box",
    ctaHref: "/order",
    variant: "accent",
    imageUrl: null,
  },
];

const SAMPLE_REVIEW = "Sample review. Replace with a real customer review shared with permission.";

export const DEMO_REVIEWS: Review[] = [
  {
    id: "demo-review-1",
    customerName: "[Customer name]",
    city: "Ahmedabad",
    productName: "Buffalo Ghee",
    rating: 5,
    body: SAMPLE_REVIEW,
    isFeatured: true,
  },
  {
    id: "demo-review-2",
    customerName: "[Customer name]",
    city: "Pune",
    productName: "Malai Paneer",
    rating: 5,
    body: SAMPLE_REVIEW,
    isFeatured: false,
  },
  {
    id: "demo-review-3",
    customerName: "[Customer name]",
    city: "Mumbai",
    productName: "Fresh Milk",
    rating: 5,
    body: SAMPLE_REVIEW,
    isFeatured: false,
  },
];

export const DEMO_SERVICEABLE_PINCODES = ["411001", "411045"];

export const DEMO_SETTINGS: Omit<PublicSettings, "palette"> = {
  announcement:
    "Now taking orders — every order is confirmed personally on WhatsApp before dispatch.",
  whatsappNumber: "910000000000",
  batch: { number: "014", churnedOn: null },
  contact: { phone: null, email: null, address: null },
  fssaiLicence: null,
  heroImage: null,
  legalName: null,
  story: { body: null, quote: null, quoteBy: null },
  delivery: { areas: null, timeline: null, charges: null },
};
