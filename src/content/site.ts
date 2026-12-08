/**
 * Site copy that does not change often enough to live in the database.
 * Text in [square brackets] is a placeholder waiting for the client's real
 * details (see the PRD's open questions). Search for "[" before launch.
 */

import type { ProductCategory } from "@/types/database";

export const BRAND = {
  name: "Kisna",
  nameHi: "किसना",
  monogram: "कि",
  tagline: "Milk & milk products",
  taglineHi: "मिल्क & मिल्क प्रॉडक्ट्स",
  legalName: "[Legal business name]",
  foundedYear: "2024",
  /** The brand values from the logo. */
  values: [
    { hindi: "शुद्धता", english: "Purity" },
    { hindi: "गुणवत्ता", english: "Quality" },
    { hindi: "विश्वास", english: "Trust" },
  ],
  logo: {
    /** Name and mark with the Hindi tagline (no "Est." line). Transparent PNG. */
    compact: { src: "/images/kisna-logo-compact.png", width: 600, height: 484 },
    /** The full logo, including "Est. 2024". Transparent PNG. */
    full: { src: "/images/kisna-logo.png", width: 850, height: 753 },
  },
};

export const NAV_LINKS = [
  { href: "/#shop", label: "Shop" },
  { href: "/#promise", label: "Our promise" },
  { href: "/#story", label: "Our story" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const CATEGORIES: { key: ProductCategory; label: string; hindi: string }[] = [
  { key: "ghee", label: "Ghee", hindi: "घी" },
  { key: "milk", label: "Milk", hindi: "दूध" },
  { key: "paneer", label: "Paneer", hindi: "पनीर" },
  { key: "dahi", label: "Dahi", hindi: "दही" },
  { key: "makhan", label: "Makhan", hindi: "मक्खन" },
];

/**
 * Claims here match the product label (100% pure, farm fresh, no
 * preservatives) and the logo (purity, quality, trust). Add anything else
 * (breed, method, packaging) only once the client confirms it.
 */
export const HERO = {
  eyebrow: "Milk & milk products · Est. 2024",
  titleLines: ["Pure ghee.", "Honest dairy."],
  body: "Pure buffalo ghee and fresh dairy from Kisna — farm fresh, with nothing added. Order online and we confirm every order personally on WhatsApp.",
  trustPoints: ["100% pure", "Farm fresh", "No preservatives"],
  /** Default hero photo. Override with the `hero_image` setting. */
  image: {
    src: "/images/buffalo-ghee-hero.webp",
    alt: "A jar of Kisna pure buffalo ghee on a wooden board, with a brass bowl of ghee beside it",
    width: 1086,
    height: 1448,
  },
};

export const PROMISES = [
  {
    title: "Purity",
    hindi: "शुद्धता",
    body: "100% pure, with no preservatives and nothing added. Just what the label says.",
  },
  {
    title: "Farm fresh",
    hindi: "ताज़गी",
    body: "Made fresh in small quantities, so what reaches you hasn't been sitting on a shelf.",
  },
  {
    title: "Quality",
    hindi: "गुणवत्ता",
    body: "Rich, aromatic and grainy, the way ghee from home tastes. [Add how you make it.]",
  },
  {
    title: "Trust",
    hindi: "विश्वास",
    body: "Every order is confirmed personally on WhatsApp before it leaves us. Pay on delivery.",
  },
];

export const STORY = {
  eyebrow: "Our story",
  title: ["Dairy you can trust,", "since 2024."],
  body: "Kisna began in 2024 with a simple idea: milk and milk products as pure as the ones we grew up with. [Add your family and farm story here: where the milk comes from and who makes it.] Because we make in small quantities, we'd rather take your order in advance than keep stock on a shelf.",
  quote: "[A line from the founder about why they started Kisna.]",
  quoteBy: "[Founder name], founder",
  photo: {
    src: "/images/buffalo-ghee-table.webp",
    alt: "Kisna buffalo ghee in warm morning light, with a brass bowl of grainy ghee",
    width: 512,
    height: 512,
  },
};

export const ORDERING_STEPS = [
  { title: "Choose your products", body: "Pick sizes and quantities. No account needed." },
  {
    title: "Share your details",
    body: "Name, phone and delivery address. Takes under a minute.",
  },
  {
    title: "We confirm on WhatsApp",
    body: "We message you to confirm the order, delivery date and payment — UPI or cash on delivery.",
  },
];

export const FAQS = [
  {
    q: "Where do you deliver?",
    a: "Check your pincode on any product page. If we don't deliver there yet, you can still send a request and we'll let you know.",
  },
  {
    q: "How do I pay?",
    a: "You pay after we confirm your order — by UPI or cash on delivery. Nothing is charged when you send the request.",
  },
  {
    q: "How long does ghee keep?",
    a: "Stored airtight and away from moisture, ghee keeps for months at room temperature. Always use a dry spoon.",
  },
  {
    q: "Why is your ghee grainy?",
    a: "Grainy, or danedar, texture is a sign of slow heating in small batches. It is completely normal and prized.",
  },
  {
    q: "Can I change or cancel an order?",
    a: "Yes — reply to our WhatsApp confirmation any time before dispatch and we will update it.",
  },
];

/** Shown in every product's details, after the product's own rows. */
export const DELIVERY_DETAIL = {
  title: "Delivery & returns",
  body: "We confirm every order on WhatsApp before dispatch, including the delivery date. [Delivery timelines and return policy to be added.]",
};

export const POLICIES = {
  shipping: {
    title: "Shipping policy",
    summary: "Where and how we deliver, and what it costs.",
  },
  refunds: {
    title: "Refund & cancellation policy",
    summary: "Changing, cancelling or returning an order.",
  },
  privacy: {
    title: "Privacy policy",
    summary: "What we collect when you order, why, and your rights.",
  },
  terms: {
    title: "Terms of use",
    summary: "The terms for using this website and placing an order request.",
  },
} as const;

export type PolicySlug = keyof typeof POLICIES;
