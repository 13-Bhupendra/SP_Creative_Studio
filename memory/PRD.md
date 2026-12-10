# SP Creative Studio — PRD

## Original Problem Statement
Build a complete, premium, cinematic, fully responsive multi-page website for SP Creative Studio using the uploaded logo exactly as provided (SP monogram, CREATIVE STUDIO typography, 5555 branding). Eight pages (Home, About Us, Services, Projects, Testimonials, Our Process, FAQ, Contact Us), two themes (dark default: #100D18/#211A30/#A78BFA/#FFFFFF/#B7AFC5; light: #FAF8FF/#EEE8F8/#7652B5/#30243D/#877D91) with global toggle, sticky navbar with Let's Talk CTA + mobile hamburger sidebar, six service cards, project portfolio with 3 categories + animated filters + live links where real URLs exist, testimonials + Review Us form, process page, FAQ accordions, premium contact form (name/email/phone/service/budget/details), floating WhatsApp, animated SP logo intro, skeleton loaders everywhere, scroll-triggered reveals, marquee, page transitions, reduced-motion support.

## Architecture
- Frontend: React 19 (CRA + craco), Tailwind (custom --sp-* CSS-var theme system, dark default), framer-motion (reveals, masked line hero, page transitions, lightbox), lenis momentum scroll, react-router-dom 7, sonner toasts.
- Design tokens: /app/frontend/src/index.css (brand --sp-bg/--sp-bg2/--sp-accent/--sp-text/--sp-muted/--sp-border; shadcn compat vars kept separate — do NOT name brand tokens --accent, it collides).
- Editable content: single file /app/frontend/src/data/site.js (services, projects, testimonials, FAQs, process, contact, budgets).
- Backend: FastAPI (server.py) + MongoDB. POST/GET /api/enquiries, POST/GET /api/reviews (+ template status endpoints). Validation at API boundary (pydantic + email regex).
- Logo: uploaded artwork alpha-extracted to white-on-transparent (dark theme) + #30243D variant (light theme) at src/assets/sp-logo-*.png; favicon.png crop + favicon.svg mark in /public.

## Personas
- Prospective client (Pune/remote): browses services, views work, sends enquiry/WhatsApp.
- Studio owner (Shiv): receives enquiries, collects website reviews, edits content in site.js.

## Core Requirements (static)
1. 8 complete pages + sticky navbar + footer + theme toggle + mobile sidebar.
2. Exact brand colors, both themes, dark default, persistence (localStorage sp-theme).
3. Exact contact details with clickable tel:/mailto:/Instagram/WhatsApp links + floating WhatsApp.
4. Animated SP intro, skeletons per page/section, no permanent loading states.
5. Scroll reveals (up/left/right/zoom), marquee, page transitions, parallax hero, reduced-motion respected.

## Implemented (2026-12-09)
- All 8 pages fully built and verified (desktop 1440 + mobile 390).
- Home: cinematic hero (parallax + kenburns + masked line reveal), marquee, intro, services preview, featured projects, why-choose-us bento, testimonials preview, enquiry CTA.
- Services: 6 detailed cards (Video Editing, Social Media Posts, AI Model Videos, Digital Marketing, Web Development, Graphic Design) with images, bullets, hover effects, Enquire CTAs prefilling the contact form (?service=).
- Projects: 3-category animated filters with counts, lightbox preview, DEMO-marked placeholder work, Live Website link renders only when a real URL exists (none invented).
- Testimonials: sample-marked review cards + functional Review Us form (saves to /api/reviews, live list with skeleton).
- Process: 4-step alternating timeline. FAQ: animated accordions. Contact: full form → /api/enquiries with success state + WhatsApp shortcut; info cards with clickable phone/email/Instagram.
- Theme system + toggle verified in both themes; intro loader; per-page skeletons; lenis; grain; toasts.

## Backlog
- P0: Replace demo projects/testimonials with real work in src/data/site.js; add real live URLs.
- P1: Admin panel to read enquiries/reviews; WhatsApp lead notification.
- P2: Real showreel video in hero (video slot with graceful poster fallback), blog/journal, SEO sitemap.
