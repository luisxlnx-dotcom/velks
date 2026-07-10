# Aegis Social

A modern, premium dark-themed marketing site for a social media account support product —
verification guidance, account recovery assistance, security hardening, and growth strategy
across Instagram, WhatsApp, Telegram, Facebook, TikTok, YouTube, X, and Discord.

Built with **Next.js 15** (App Router), **React 19**, **TypeScript**, **Tailwind CSS**,
**Framer Motion**, and **Lucide React**. All copy, layout, iconography, and the "verification
console" signature visual are original — no branding, logos, or code copied from any existing
company or website.

## Design system

- **Palette** — near-black blue-charcoal base (`ink` scale) with a violet + cyan "verification
  beam" duotone accent, plus emerald for success/verified states.
- **Type** — Space Grotesk (display), Inter (body), JetBrains Mono (status/case data).
- **Signature element** — an animated glassmorphic "verification console" card with a sweeping
  scan beam, used in the hero and echoed as a hover scan-line on service cards.

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  page.tsx                 Home
  services/page.tsx         Services index
  services/[platform]/      Platform category pages (8 platforms)
  sign-in/, sign-up/        Auth pages
  pricing/, faq/, contact/  Marketing pages
  privacy/, terms/          Legal pages
  blog/, blog/[slug]/       Blog index + posts
components/                 Reusable UI (header, footer, cards, forms, auth shell)
lib/                        Content data (platforms, pricing, testimonials, FAQ, blog)
```

## Notes

- Auth forms are UI-only (no backend wired up) — the Google button, CAPTCHA placeholder, and
  submit handlers are ready for you to connect to your auth provider of choice.
- The contact form simulates a network request client-side; wire `handleSubmit` in
  `components/contact-form.tsx` to your API route or email provider.
- Update `metadataBase` in `app/layout.tsx` and the URLs in `app/sitemap.ts` once you have a
  production domain.
