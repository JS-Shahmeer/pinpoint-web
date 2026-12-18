import type { ArtworkVariant } from "@/components/ui/Artwork";

export const hero = {
  title: ["Pinpointing ideas", "into real results"],
  trusted: { label: "Trusted by", value: "120+ brands" },
  avatars: ["AK", "SR", "MH"],
  feature: { text: "Strategy, design and code in one team", cta: { label: "Explore", href: "/services" } },
  intro: "We are a digital agency building websites, brands and products that hit the mark.",
};

export const serviceWords = ["Web Design", "Development", "Branding", "eCommerce", "Mobile Apps", "SEO"];

export const about = {
  text: "Pinpoint Web is a digital agency focused on sharp design and solid engineering. We help businesses stand out online, and every project we ship is built to the highest standard of quality, speed and care.",
  cta: { label: "About us", href: "/about" },
};

export const services: {
  title: string;
  tags: string[];
  text: string;
  art: ArtworkVariant;
}[] = [
  {
    title: "UI/UX and web design",
    tags: ["UI/UX", "Web design", "Prototyping", "Design systems"],
    text: "We design clear, good-looking interfaces that make every visit easy. Your brand looks sharp and your users find what they need.",
    art: "orbs",
  },
  {
    title: "Web development",
    tags: ["Frontend", "Next.js", "Backend", "eCommerce"],
    text: "We build fast, secure websites and web apps on modern technology, ready to scale as your business grows.",
    art: "browser",
  },
  {
    title: "Brand identity",
    tags: ["Strategy", "Logo design", "Guidelines", "Rebranding"],
    text: "From logo to full brand system, we give your business a distinct identity and a consistent voice everywhere it shows up.",
    art: "pin",
  },
  {
    title: "Digital marketing",
    tags: ["SEO", "Social media", "Content", "Paid ads"],
    text: "SEO, content and campaigns that put you in front of the right people and turn visits into customers.",
    art: "rings",
  },
];

export const industryPhrase = "Understanding your industry";

export const projects: {
  name: string;
  rest: string;
  tags: string[];
  art: ArtworkVariant;
  tone: "light" | "dark" | "orange";
  href: string;
}[] = [
  { name: "Northwind", rest: "redesign for a logistics leader", tags: ["UI/UX", "Web design"], art: "browser", tone: "light", href: "/portfolio" },
  { name: "Lumen", rest: "brand identity for a solar startup", tags: ["Branding", "Strategy"], art: "mesh", tone: "dark", href: "/portfolio" },
  { name: "Cartly", rest: "eCommerce store built for speed", tags: ["Development", "eCommerce"], art: "blocks", tone: "orange", href: "/portfolio" },
  { name: "Pulse Health", rest: "patient app for iOS and Android", tags: ["Mobile app", "UI/UX"], art: "dots", tone: "light", href: "/portfolio" },
  { name: "Atlas", rest: "travel platform with live booking", tags: ["Web app", "Backend"], art: "waves", tone: "dark", href: "/portfolio" },
  { name: "Grove", rest: "packaging and illustration set", tags: ["Illustration", "Packaging"], art: "arc", tone: "orange", href: "/portfolio" },
];

export const team: (
  | { kind: "art"; art: ArtworkVariant; tone: "light" | "dark" | "orange" }
  | { kind: "card"; title: string }
)[][] = [
  [
    { kind: "art", art: "orbs", tone: "dark" },
    { kind: "card", title: "Inspiring ideas" },
    { kind: "art", art: "grid", tone: "light" },
    { kind: "art", art: "waves", tone: "orange" },
    { kind: "card", title: "Creative minds" },
    { kind: "art", art: "rings", tone: "dark" },
  ],
  [
    { kind: "art", art: "mesh", tone: "light" },
    { kind: "art", art: "pin", tone: "dark" },
    { kind: "card", title: "Creative minds" },
    { kind: "art", art: "dots", tone: "orange" },
    { kind: "art", art: "blocks", tone: "light" },
    { kind: "card", title: "Inspiring ideas" },
  ],
];

export const insights = {
  title: ["Recent", "insights"],
  text: "Ideas, how-tos and news from our team on design, development and growing online.",
  cta: { label: "All articles", href: "/blog" },
  posts: [
    { title: "How fast websites win more customers", tags: ["Performance", "Web"], art: "rings" as ArtworkVariant, tone: "dark" as const, href: "/blog" },
    { title: "Building a brand that people remember", tags: ["Branding", "Strategy"], art: "pin" as ArtworkVariant, tone: "orange" as const, href: "/blog" },
    { title: "What makes a landing page convert", tags: ["UI/UX", "Marketing"], art: "grid" as ArtworkVariant, tone: "light" as const, href: "/blog" },
  ],
};

export const cta = {
  title: "Let's talk about your project!",
  button: { label: "Contact us", href: "/contact" },
};
