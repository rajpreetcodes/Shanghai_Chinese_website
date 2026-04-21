# Shanghai Chinese Cuisine — Website Design Document

**Date:** 2026-04-14
**Client:** Shanghai Chinese Cuisine, Vile Parle (E), Mumbai
**Author:** Claude (Opus 4.6)

## Brand Context

- **Name:** Shanghai Chinese Cuisine
- **Est.:** 2010
- **Address:** Shop No. 6, Hari Leela Premises CHS, Ram Mandir Road, Vile Parle (E), Mumbai — 400057
- **Phone/WhatsApp:** +91 78610 04444
- **Hours:** Mon–Sun · 12:00–15:00 & 19:00–23:30
- **Cuisine:** Chinese · Seafood · Thai (Indo-Chinese)
- **USP:** No MSG, less oil, prepared-to-order
- **Signature dishes:** Shanghai Chicken, Pot Rice, Hakka Noodles, Chilly Chicken Roast, Prawn Mongolian, Triple Schezwan Fried Rice, Chicken Manchurian, Chicken Lollipop

## Color Palette (derived from logo)

| Token | Hex | Role |
|---|---|---|
| `--green-900` | `#0E4A2E` | Primary deep — hero, headers |
| `--green-700` | `#1F6B3F` | Mid-accent |
| `--cream` | `#F5E8C9` | Logo lettering, warm whites |
| `--red-accent` | `#C8372D` | CTAs, "Chinese Cuisine" stamp |
| `--gold` | `#C9A54B` | Luxe dividers, borders |
| `--ink` | `#0B1510` | Body text on cream |

## Typography

- Display serif: **Playfair Display**
- Devanagari display: **Noto Serif Devanagari** (for "शांघाय" accent)
- Body sans: **Inter**
- Menu prices: **Cormorant Garamond** (tabular)

## Design Direction

Mix of **upscale elegance** + **vibrant authenticity**. Deep forest-green base with gold foil dividers, moody food photography, slow parallax motion — accented with punchy red CTAs, tasteful paper-cut dragon/lantern SVG motifs, trilingual micro-typography.

## Site Structure

1. **Home (`/`)** — Hero (moody dish image, trilingual name, "Since 2010" badge), signature-dishes carousel, "No MSG" story strip, testimonial marquee, location teaser, order CTAs
2. **Menu (`/menu`)** — Tabbed categories (Starters, Soups, Noodles, Fried Rice, Main Course, Seafood, Desserts), veg/non-veg filter, search
3. **About (`/about`)** — 15-year story, health promise, chef spotlight
4. **Gallery (`/gallery`)** — Masonry grid of dishes + interior shots
5. **Contact (`/contact`)** — Google Maps embed, phone/WhatsApp/email, hours, aggregator buttons
6. **Reservations (`/reservations`)** — Formspree form (name, phone, date, time, party size, notes)

## Integrations

- Google Maps embed for address
- `tel:` · `https://wa.me/917861004444` · `mailto:`
- Swiggy · Zomato · EazyDiner direct-order buttons
- Formspree for reservation form (env-based endpoint)

## Tech Stack

- Next.js 15 (App Router) · TypeScript
- Tailwind CSS v4
- shadcn/ui components
- Framer Motion for animations
- Lucide icons
- Unsplash stock imagery (food, interiors)
- Vercel deployment

## Architecture

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Home
│   ├── menu/page.tsx
│   ├── about/page.tsx
│   ├── gallery/page.tsx
│   ├── contact/page.tsx
│   ├── reservations/page.tsx
│   └── globals.css         # Tailwind + brand tokens
├── components/
│   ├── layout/Navbar.tsx
│   ├── layout/Footer.tsx
│   ├── sections/Hero.tsx
│   ├── sections/SignatureDishes.tsx
│   ├── sections/NoMsgStory.tsx
│   ├── sections/Testimonials.tsx
│   ├── sections/LocationTeaser.tsx
│   ├── menu/MenuTabs.tsx
│   ├── menu/MenuCard.tsx
│   ├── forms/ReservationForm.tsx
│   └── ui/                 # shadcn primitives
├── data/
│   ├── menu.ts             # Structured menu data
│   ├── testimonials.ts
│   └── site-config.ts      # Phone, address, hours, URLs
└── lib/
    └── utils.ts
```

## Success Criteria

- All 6 pages render with brand palette
- Menu renders 50+ items across categories
- Reservations form submits to Formspree (env-configured)
- Google Maps embeds correctly
- Mobile-responsive (tested 360px / 768px / 1440px)
- Lighthouse performance ≥ 85
- Deployed live on Vercel

## Subagent Execution Plan

| Task group | Model | Rationale |
|---|---|---|
| Scaffold Next.js, install deps, asset fetch | Haiku | Mechanical |
| Global tokens, typography, Tailwind config | Opus | Design-critical |
| Hero + Home page (all sections) | Opus | Hero is the signature moment |
| Menu page (tabs, filter, data structure) | Opus | Complex interaction |
| About / Gallery / Contact pages | Haiku | Simpler layouts |
| Reservations form | Opus | Validation logic |
| Navbar / Footer / motif SVGs | Haiku | Repetitive |
| Vercel deploy | Haiku | Scripted |
