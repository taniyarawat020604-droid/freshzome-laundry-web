# Freshzone Laundry & Dry Cleaning — Website

A premium marketing site for Freshzone, built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What to update before launch

All business details live in one place: [`src/lib/site-config.ts`](src/lib/site-config.ts). It's commented to show which facts are **verified** (from Instagram and a third-party press mention) versus **placeholder** (needs confirmation from the business owner):

- Exact street addresses for the Rohini and Begumpur outlets
- A business email address, if one exists
- Real customer testimonials (currently shown as clearly-labelled sample placeholders)
- Confirmation of whether doorstep pickup is a standing service

Stock photography lives in [`src/lib/images.ts`](src/lib/images.ts) — these are temporary Unsplash placeholders and should be swapped for Freshzone's own photography.

The contact form (`src/components/ContactForm.tsx`) is a working demo: it validates input and shows a success state, but nothing is actually sent anywhere yet. To go live, connect its submit handler to an email service (e.g. Resend, Formspree) or a serverless API route.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · lucide-react
