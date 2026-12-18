# Home page breakdown

Reference: the Rayo "home-web-agency" layout. We match its structure and feel, with Pinpoint Web's own copy, colors and artwork.

| # | Section | Component | Reusable pieces | Motion |
| --- | --- | --- | --- | --- |
| 1 | Hero: headline, "trusted by" avatars, feature card + large visual card | `home/Hero` | `Artwork`, `Button`, `Reveal` | staggered fade-up on load, floating artwork |
| 2 | Services marquee ("Design ✦ Development ✦ …") | `home/ServicesMarquee` | `Marquee` | infinite CSS marquee |
| 3 | Full-width image divider | `home/ParallaxDivider` | `Parallax`, `Artwork` | scroll parallax |
| 4 | About statement + "About us" button | `home/About` | `ScrollText`, `Button` | words light up on scroll |
| 5 | Pinned services: sticky image, 4 services with tags | `home/PinnedServices` | `Artwork`, `Tag` | sticky media, active item highlight, image swap |
| 6 | "Understanding your industry" marquee | `home/IndustryMarquee` | `Marquee` | infinite CSS marquee |
| 7 | Case studies: title + 2-column staggered grid, rotating badge | `home/CaseStudies` | `ProjectCard`, `RotatingBadge`, `Tag` | fade-up per card, image zoom on hover |
| 8 | Team: two image rows moving in opposite directions | `home/TeamMarquee` | `Marquee`, `Artwork` | infinite marquee, reversed second row |
| 9 | Recent insights: header + 3 article cards | `home/Insights` | `PostCard`, `Tag` | fade-up per card |
| 10 | CTA: dark card "Let's talk about your project!" | `home/ContactCta` | `Button`, `Artwork` | reveal + floating artwork |

Content for every section lives in `src/content/home.ts`, so copy can change without touching components.

Images: until real photos and project shots are ready, sections use the `Artwork` component (brand-colored SVG compositions). Swap in `next/image` with real assets later.
