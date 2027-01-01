# ORIZON — website & client platform

The public site and lightweight client platform for ORIZON: AI, software engineering and custom solutions for companies.

Built with Next.js (App Router), React 19, Tailwind CSS v4 and TypeScript. One typeface (Instrument Sans), a night-to-day palette: black space, blue-white light and a warm sunrise.

## Features

- **Pages**: home, solutions (+ one page per division), AI solutions, enterprise / custom solutions, company, careers, resources, contact.
- **AI concierge chat** on every page. Uses Claude when `ANTHROPIC_API_KEY` is set, otherwise a built-in knowledge base. Visitors can hand off to a human at any time.
- **Team inbox** at `/admin` (password-protected): live chats with reply, contact messages, project briefs, booked calls, job applications and newsletter subscribers. Status tracking and CSV export.
- **Project planner** (`/enterprise#brief`): a four-step brief that gives an instant recommended engagement, team and timeline.
- **Call booking** (`/contact#book`): Sun–Thu slots in Algiers time, double-booking protection, `.ics` calendar download.
- **Contact, careers and newsletter forms** with validation, honeypot spam protection and rate limiting.
- **⌘K command menu** for search and quick actions.
- **SEO**: metadata, sitemap, robots, generated Open Graph image and icons.
- **One design system** (`components/design/`): every page is a dark hero that dissolves into daylight sections. Measures are multiples of `--u` (1/786 of the design width, set in `app/globals.css`), so the composition keeps its proportions on every desktop; phones and tablets get their own layout with full-screen banners.

## Getting started

```bash
pnpm install
cp .env.example .env.local   # fill in what you need
pnpm dev
```

Open http://localhost:3000. The inbox lives at http://localhost:3000/admin once `ADMIN_PASSWORD` is set.

## Configuration

See `.env.example`. Everything works without configuration; each variable switches on a production capability:

| Variable | Enables |
| --- | --- |
| `ADMIN_PASSWORD` | The `/admin` inbox |
| `ANTHROPIC_API_KEY` | Claude-powered answers in the chat |
| `SMTP_*`, `NOTIFY_EMAIL` | Email notification for every new lead and chat handoff |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Persistent storage in production (required on Vercel) |

## Editing content

All copy — divisions, AI solutions, offers, industries, values, roles, contact details — lives in `lib/content.ts`. For the landing page:

| Export | Controls |
| --- | --- |
| `menu`, `footerLinks` | Header menus and footer columns |
| `stats` | The four figures beside "A Complete Intelligence Stack" |
| `clients` | Client logos; while empty, the sectors we serve are shown |
| `voices` | The quote carousel |
| `social` | Footer profiles; an icon becomes a link once its URL is set |

The film behind the play buttons is `public/videos/hero*.mp4`. Artwork is in `public/images/landing/` and `public/images/pages/`; `components/design/divisions.ts` maps each division to its pictures.

## The original site

The previous landing page and inner pages are kept complete in `app/(site)/_classic/`, with their own header, footer, UI primitives and sections. Next.js never routes folders that start with `_`, so they are inactive. To restore a page, render its `_classic` version from the matching route; to restore the header and footer, import them in `app/(site)/layout.tsx`.

## Structure

```
app/(site)/        public pages
app/(site)/_classic/  the original site (inactive)
components/design/    design system: primitives, blocks, icons, styles
components/landing/   landing page sections
app/admin/         team inbox
app/api/           leads, chat, slots, admin endpoints
components/        UI primitives, sections, forms, chat, header/footer
lib/content.ts     all site copy
lib/server/        storage, email, auth/rate-limit, AI assistant
```
