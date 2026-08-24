# Anumz Beauty Salon — Website

A premium, fully responsive single-page website for **Anumz Beauty Salon**, a ladies
beauty salon in Gulshan-e-Kaneez Fatima, Karachi.

## Stack

- Next.js 16 (App Router, static output)
- React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion (respects `prefers-reduced-motion`)
- Lucide React icons

## Getting started

```bash
npm install
npm run dev      # development at http://localhost:3000
npm run build    # production build
npm run start    # serve production build
```

## Project structure

```
src/
  app/
    layout.tsx        # fonts, SEO metadata, Open Graph, JSON-LD (BeautySalon schema)
    page.tsx          # assembles all sections
    globals.css       # design tokens (ivory/rose/taupe palette), buttons, utilities
  components/
    Navbar, Hero, About, Services, Experience, Bridal, WhyChooseUs,
    Gallery, Testimonials, OpeningHours, AppointmentCTA, Contact,
    AppointmentForm, Footer, FloatingActions, Reveal, SectionHeading
  lib/
    data.ts           # ALL business info: phone, address, services, hours, reviews
```

## Editing business content

Everything the salon may want to change lives in **`src/lib/data.ts`**:

- Phone number (`03312331033`) — used by every call button and the `tel:` links
- Address & Google Maps "Get Directions" link
- Service categories and their sub-services
- Opening hours (preserved exactly as provided, including "Hours might differ" notes)
- Gallery images/categories and testimonials

Photography lives in `public/images/` (sourced from Unsplash, licensed for
commercial use without attribution).

## Connecting the appointment form to a real backend

The form currently validates locally and shows an honest demo notice — **no
appointment is actually booked**. To go live, open
`src/components/AppointmentForm.tsx`, find the `DEMO SUBMISSION` comment inside
`onSubmit`, and POST the `values` object to your endpoint of choice
(a Next.js Route Handler, Formspree, Resend, etc.), then replace the demo
notice with a real confirmation state.

The testimonials section also uses clearly labelled sample content; swap in
genuine client reviews in `src/lib/data.ts`.

## Deployment notes

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.anumzbeauty.com`) before building
so canonical/Open Graph URLs resolve correctly.
