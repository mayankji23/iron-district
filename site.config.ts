/**
 * IRON DISTRICT — site configuration.
 *
 * ⚠️  ALL VALUES BELOW ARE SAMPLE / PLACEHOLDER DATA.
 * Replace every field with the real gym's details before showing this
 * site to customers or deploying it publicly. Nothing here is verified.
 */

export const siteConfig = {
  name: "IRON DISTRICT",
  tagline: "Strength & Performance",
  city: "Mumbai / India",

  // Contact — replace with real ones before launch
  email: "hello@irondistrict.in",
  phoneDisplay: "+91 98765 43210", // display only
  phoneHref: "+919876543210", // digits only, for tel: links
  whatsappNumber: "919876543210", // digits only, no "+", for wa.me links

  address: {
    line1: "Sample Street, Bandra West",
    city: "Mumbai",
    state: "Maharashtra",
    pin: "400050",
    country: "IN",
    mapsQuery: "Bandra West, Mumbai",
  },

  hours: {
    display: "MON–SUN / 05:00–23:00",
    opens: "05:00",
    closes: "23:00",
  },

  // Canonical URL of the deployed site (used for SEO tags). No trailing slash.
  siteUrl: "https://iron-district-mayank-db9f.vercel.app",

  socials: {
    instagram: "", // e.g. "https://instagram.com/irondistrict"
    whatsappChannel: "",
  },
};

export type Program = {
  number: string;
  title: string;
  description: string;
  detail: string;
  priceHint: string;
};

export const programs: Program[] = [
  {
    number: "01",
    title: "PERSONAL TRAINING",
    description:
      "Individual coaching built around your body, your goals and your progression.",
    detail: "1:1 / 60 MIN",
    priceHint: "from ₹2,500 / session",
  },
  {
    number: "02",
    title: "STRENGTH",
    description:
      "Structured programming for athletes who want to become genuinely stronger.",
    detail: "SMALL GROUP / 75 MIN",
    priceHint: "from ₹600 / session",
  },
  {
    number: "03",
    title: "PERFORMANCE",
    description:
      "Power, speed and conditioning designed for people who demand more from themselves.",
    detail: "ATHLETE / 90 MIN",
    priceHint: "from ₹900 / session",
  },
];

export type PricingTier = {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export const pricingTiers: PricingTier[] = [
  {
    name: "DROP-IN",
    price: "₹800",
    period: "per session",
    features: [
      "Full gym floor access",
      "1 group class included",
      "Locker & shower access",
    ],
    cta: "Book a drop-in",
  },
  {
    name: "MONTHLY",
    price: "₹4,500",
    period: "per month",
    features: [
      "Unlimited gym floor access",
      "2 small-group sessions / week",
      "Program template included",
      "WhatsApp coach support",
    ],
    cta: "Start monthly",
    highlighted: true,
  },
  {
    name: "PERSONAL TRAINING",
    price: "₹24,000",
    period: "10 sessions",
    features: [
      "1-on-1 coaching, 60 min",
      "Custom programming",
      "Nutrition guidance",
      "Progress tracking",
    ],
    cta: "Apply for PT",
  },
];

export type Coach = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

export const coaches: Coach[] = [
  {
    name: "ARJUN MEHTA",
    role: "FOUNDER / PERFORMANCE",
    bio: "Strength systems, athletic development and long-term progression.",
    image: "/images/coach-arjun.jpg",
  },
  {
    name: "MAYA SHAH",
    role: "STRENGTH / MOBILITY",
    bio: "Movement quality, resilient bodies and confident lifting mechanics.",
    image: "/images/coach-maya.jpg",
  },
];

export const images = {
  hero: "/images/hero.jpg",
  results: "/images/coach-arjun.jpg",
  ctaBackground: "/images/coach-maya.jpg",
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
