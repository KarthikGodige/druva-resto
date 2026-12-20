# Druva Resto — Wood-Fire Contemporary Dining, Pune

A premium, agency-grade restaurant website built for **Druva Resto** in Koregaon Park, Pune (**CodeNProfit — Mission 01: Premium Restaurant UI/UX Design Challenge**).

![Druva Resto Desktop Preview](./screenshots/desktop.png)

## Design System & Visual Identity
- **Palette:** Warm Obsidian (`#12100E`), Parchment (`#F5EFE6`), Burnished Brass (`#C89B54`), and Terracotta (`#A84A28`) alternating between moody dark and warm editorial bands.
- **Typography:** `Cormorant Garamond` (editorial serif display with italic accents), `Plus Jakarta Sans` (body UI), and `JetBrains Mono` (tracked uppercase eyebrows, timestamps, and prices).

## Key Features
- **Sticky Editorial Navbar:** Frosted glass transition on scroll, live gold scroll-progress bar (`useScroll` + `useSpring`), and a full-screen numbered mobile drawer.
- **Full-Bleed Hero:** Layered vignette photography with staggered motion reveals and clear dual CTAs (`Reserve a Table` & `Explore the Menu`).
- **Interactive Menu & Tasting Modal:** Animated category tabs (`layoutId`), dietary filters (`All`, `Veg`, `Non-Veg`, `Chef's Pick`), and a dish detail modal showing key ingredients and sommelier pairings.
- **Our Story & Interactive Evening Timeline:** Asymmetric editorial storytelling paired with a 3-moment evening atmosphere switcher (`18:30`, `20:00`, `21:30`).
- **2-Step Table Reservation:** Party size, date, IST time slots, atmosphere preference (`Main Hearth`, `Banyan Courtyard`, `Chef's Counter`), guest details validation, and instant booking reference receipt (`DRV-XXXX`).
- **Visit & Dark Koregaon Park Map:** Operating hours, direct call/email links, dark-styled embedded map, and oversized editorial `DRUVA` footer watermark.

## Tech Stack
- React 19 + Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Run Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
