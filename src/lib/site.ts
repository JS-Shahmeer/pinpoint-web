export const siteConfig = {
  name: "Pinpoint Web",
  tagline: "Digital agency",
  description:
    "Pinpoint Web is a digital agency crafting websites, brands and products that hit the mark.",
  email: "hello@pinpointweb.com",
  phone: "+92 300 000 0000",
  nav: [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about" },
    { label: "Works", href: "/portfolio" },
    { label: "Services", href: "/services" },
    { label: "Insights", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & conditions", href: "/terms" },
  ],
  socials: [
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "Behance", href: "https://www.behance.net" },
    { label: "Instagram", href: "https://www.instagram.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
  ],
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
