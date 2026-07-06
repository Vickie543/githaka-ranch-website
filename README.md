# Githaka Ranch — Website

A modern, mobile-first, production-ready website for **Githaka Ranch**, a
livestock farm in Kenya (est. 1998) specializing in premium Sahiwal cattle,
dairy cows, Girolando heifers, Doper sheep, and Boer goats.

The site is built to convert visitors into phone calls and WhatsApp
inquiries, with a livestock catalogue, pricing tables, gallery, testimonials,
FAQ, and a validated contact form.

## Tech Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** with a custom Githaka Ranch design system
- **Framer Motion** for scroll-in animations
- **React Hook Form** + **Zod** for the contact form
- **Lucide React** icons
- ESLint + Prettier (with `prettier-plugin-tailwindcss`)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### 3. Build for production

```bash
npm run build
npm run start
```

### 4. Lint & format

```bash
npm run lint
npm run format
```

## Project Structure

```
app/
  layout.tsx        Root layout — fonts, metadata, JSON-LD (LocalBusiness/Farm)
  page.tsx           Home page — assembles every section
  globals.css         Global styles + the "ear-tag" signature price/label motif
  sitemap.ts          Dynamic sitemap.xml
  robots.ts           Dynamic robots.txt
components/
  Navbar.tsx           Sticky nav with mobile menu, Book Farm Visit + Call Now buttons
  Hero.tsx             Full-width hero with headline, location, and CTAs
  LivestockSection.tsx Renders every breed card from data/livestock.ts
  LivestockCard.tsx     Single breed: image, description, pricing table, CTAs, delivery badge
  NationwideDelivery.tsx Delivery feature cards + Request Delivery CTA
  WhyChooseUs.tsx       Six animated feature cards
  AboutSection.tsx      Ranch story, stats, and location
  FarmVisit.tsx         Farm visit appointment policy + booking CTAs
  Gallery.tsx           Responsive masonry gallery with lightbox
  Testimonials.tsx      Customer reviews
  FAQ.tsx               Accordion + FAQPage structured data
  ContactForm.tsx       Zod-validated form with inquiry type, visit date, success state
  ContactSection.tsx    Contact info, Google Maps embed, and the form
  Footer.tsx            Quick links, contact, location, social icons
  FloatingButtons.tsx   Floating WhatsApp + Call buttons (every page)
data/
  livestock.ts         All breeds, pricing tiers, and image references
  testimonials.ts
  faq.ts
lib/
  utils.ts              cn() helper, phone/WhatsApp link builders, site config
types/
  index.ts              Shared TypeScript interfaces
public/images/           Ranch logo + livestock photography
```

## Editing Content

- **Livestock, pricing, breeds** → edit `data/livestock.ts`. Each entry
  automatically renders as a full card with its own pricing table and CTAs —
  no component changes needed.
- **Phone number / WhatsApp number** → edit `SITE_CONFIG` in `lib/utils.ts`.
  This one config drives every `tel:` and `wa.me` link on the site.
- **Business location** → edit `SITE_CONFIG.location` in `lib/utils.ts`. This
  drives the Hero, About, Contact, Footer, JSON-LD address/geo, and the
  Google Maps embed.
- **Appointment policy (fee, days, notice period)** → edit
  `SITE_CONFIG.appointment` in `lib/utils.ts`. This drives the Farm Visit
  section and the contact form's date validation.
- **FAQ** → edit `data/faq.ts`.
- **Testimonials** → edit `data/testimonials.ts`.
- **Images** → replace files in `public/images/` (keep the same filenames,
  or update the paths referenced in `data/livestock.ts`).

## SEO

- Metadata API with dynamic titles, descriptions, Open Graph, and Twitter
  Card tags (`app/layout.tsx`)
- `sitemap.xml` and `robots.txt` generated dynamically
- JSON-LD structured data for `LocalBusiness` / `Farm` (layout) and
  `FAQPage` (FAQ section)
- Canonical URL configuration
- Semantic HTML5 landmarks throughout

Update `SITE_CONFIG.url` in `lib/utils.ts` to your real production domain
before deploying, since it feeds metadata, Open Graph tags, and the sitemap.

## Deployment

The project deploys cleanly to any Next.js-compatible host.

**Vercel (recommended)**

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — no configuration needed.
4. Add your custom domain once deployed.

**Other hosts (Netlify, Render, a VPS, etc.)**

```bash
npm run build
npm run start
```

Serve on port 3000 (or set the `PORT` environment variable), behind your
reverse proxy of choice (Nginx, Caddy, etc.).

## Roadmap / Future Scalability

The codebase is intentionally structured to support, without a rewrite:

- M-Pesa payment integration for deposits/reservations
- Online livestock reservation flow
- Customer accounts
- Admin dashboard for inventory management
- Blog / news section
- Search and filtering by livestock type, age, and price
- CMS integration for non-technical content edits
- Analytics dashboard

## License

© 2026 Githaka Ranch. All Rights Reserved.
