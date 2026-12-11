# Sparkwize website

Marketing site for Sparkwize, a 24/7 emergency electrician serving Oxford and surrounding areas.
Built with Next.js (App Router, Cache Components), TypeScript, Tailwind CSS v4, Framer Motion and Lucide.

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build && pnpm start
```

## Where things live

| Path | Purpose |
| --- | --- |
| `lib/site.ts` | Business details, commitments, testimonials (single source of truth) |
| `lib/services.ts` | The six services: summaries, detail-page content, images, SEO |
| `lib/faqs.ts` | FAQ content (also emitted as FAQPage structured data) |
| `app/api/enquiry/route.ts` | Contact-form endpoint (server-side validation, honeypot, webhook delivery) |
| `public/images/` | Photography (hero image from the original site, others stock) |

## Content rules

All business information comes from the original sparkwize.co.uk. Do not add accreditations,
addresses, statistics or reviews the business has not published.

## Contact form

Set `ENQUIRY_WEBHOOK_URL` (see `.env.example`) so enquiries are delivered. Without it, production
tells visitors to call or WhatsApp rather than pretending the message was sent.
