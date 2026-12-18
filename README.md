# Pinpoint Web

Agency website for Pinpoint Web, built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Stack

- **Next.js 16** App Router with Cache Components
- **Tailwind CSS v4** with brand tokens in `src/app/globals.css`
- **Motion** (`motion/react`) for UI animation, **Lenis** for smooth scrolling
- Fonts: Funnel Display (headings) and Funnel Sans (body) via `next/font`

## Brand tokens

| Token | Value | Tailwind |
| --- | --- | --- |
| Orange | `#ff957a` | `bg-orange`, `text-orange` |
| Black | `#1e1d1d` | `bg-ink`, `text-ink` |
| White | `#ffffff` | `bg-paper`, `text-paper` |

Theme-aware tokens (`background`, `surface`, `foreground`, `muted`, `line`) switch with light and dark mode.

## Structure

```
src/
  app/                 routes (layout, pages)
  components/layout/   Header, Footer, menu, smooth scroll
  components/ui/       Button, Logo, ThemeToggle
  lib/site.ts          site name, nav, contact, social links
```

## Workflow

Each page is built on its own branch and merged into `main` through a pull request.
