# Asan Digital Karobar — Company Website: Project Plan

Company: Asan Digital Karobar (asandigitalkarobar.com — not yet purchased)
Goal: a modern, dynamic, fast company website with a database-backed admin panel.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Frontend + backend | Next.js (App Router, TypeScript) | One project for public pages + API routes; fast (SSR/ISR + CDN caching) |
| Styling | Tailwind CSS | Fast to build, lean CSS output, fully responsive |
| Database | Supabase (Postgres) | Free tier, real DB you own, built-in Auth for the admin login |
| Hosting (frontend+backend) | Vercel (free `*.vercel.app` subdomain for now) | Free tier, pairs natively with Next.js, auto HTTPS |
| WhatsApp notifications | CallMeBot (free API) | $0 cost; unofficial/community service — fine to start, can swap to Twilio later if it becomes unreliable |
| Domain | Deferred — using the free Vercel subdomain until asandigitalkarobar.com is purchased | No cost today; pointing a real domain at the same project later takes minutes, no rebuild |

## Data model (Supabase tables)

- **services** — id, title, description, icon_or_image_url, display_order, is_active, created_at, updated_at
- **testimonials** — id, client_name, client_title, company, message, rating, avatar_url, display_order, is_active, created_at
- **clients** — id, name, logo_url, project_type, details, project_link, display_order, is_active, created_at
- **site_settings** (singleton row) — about_text, fb_url, insta_url, linkedin_url, youtube_url, contact_email, contact_phone, whatsapp_number, updated_at
- **contact_messages** — id, name, email, phone, message, status (new/read/archived), created_at
- Admin login uses Supabase Auth directly — no extra custom table needed for v1 (single admin account, more can be invited later).

## Public pages

- **Home** — hero, services preview, featured testimonials, featured clients, CTA
- **About** — company story (editable via site_settings.about_text)
- **Services** — full dynamic list
- **Clients / Portfolio** — who you've delivered to, project type, details
- **Testimonials** — full dynamic list
- **Contact Us** — form → saved to DB + triggers a WhatsApp message to you
- **Footer** (every page) — social links (FB/Insta/LinkedIn/YouTube) pulled live from site_settings

## Admin panel (`/admin`, login-protected)

- Dashboard
- Services — add/edit/delete
- Testimonials — add/edit/delete
- Clients/Projects — add/edit/delete
- Site Settings — edit about text, social links, contact info (one screen)
- Contact Messages inbox — view, mark read/archived

---

## 15-Step Development Plan

1. **Project scaffold** — Next.js + TypeScript + Tailwind, repo structure, lint/format config, git init.
2. **Supabase setup** — create project, write schema migration for all 5 tables, wire local `.env` for the Supabase URL/keys.
3. **Design system** — shared layout (Navbar, Footer with dynamic social links), color/typography tokens, base UI components (Button, Card, Section).
4. **Home page** — hero + sections pulling live services/testimonials/clients previews from Supabase.
5. **About page** — dynamic content from `site_settings`.
6. **Services page** — full dynamic list from DB.
7. **Clients / Portfolio page** — full dynamic list, grouped/filterable by project type.
8. **Testimonials page** — full dynamic list with ratings.
9. **Contact Us page** — form UI + client-side validation.
10. **Contact form backend** — API route that validates and inserts into `contact_messages`.
11. **WhatsApp notification** — API route calls CallMeBot right after a successful contact insert.
12. **Admin authentication** — Supabase Auth login page + route protection middleware for everything under `/admin`.
13. **Admin: Services + Testimonials CRUD** screens.
14. **Admin: Clients/Projects CRUD + Site Settings** edit screen (about text, social links, contact info).
15. **Admin: Contact Messages inbox** (list, mark read/archived) + final polish pass: SEO meta tags, mobile responsiveness check, performance/Lighthouse pass, loading & error states.

---

## 5-Step Deployment Plan (fully free — no domain purchase required)

1. **Production Supabase** — create the production project (free tier), run the schema migration, record production keys securely.
2. **Push to GitHub + connect Vercel** — create the repo, connect it to a new Vercel project (free tier), set production environment variables (Supabase URL/key, CallMeBot config) in Vercel's dashboard.
3. **Launch on the free subdomain** — confirm the site is live at `asandigitalkarobar.vercel.app` (or similar), HTTPS automatic, no cost.
4. **Go-live smoke test** — verify every public page loads live data, submit a real test contact message end-to-end (confirm the WhatsApp message arrives AND it appears in the admin inbox), confirm admin login + CRUD all work in production.
5. **(Later, optional)** — once you're ready to buy asandigitalkarobar.com, add it in Vercel's project settings and update DNS at the registrar — a few minutes' work, no rebuild needed, can be done anytime after launch.

---

Once you confirm this plan, we start at Step 1 the same way PharmacyPos was built — one step per message, each step actually built and verified before moving to the next.
