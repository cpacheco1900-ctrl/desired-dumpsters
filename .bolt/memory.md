# Project memory

## Product intent & audience

- Redesign of desireddumpsters.com (roll-off dumpster rental business, West Michigan / Grand Rapids area) — design-only modernization, preview built in Vite + React.
- Content is frozen: existing wording, services, service area, pricing ($375/$400), hours, phone, email, testimonials, Calendly booking, SMS consent language, privacy/terms pages must be preserved verbatim. No new claims, prices, or reviews.
- Primary conversion action: phone call; secondary: booking (Calendly). Audience is local residential/commercial customers, largely mobile.

## Brand personality & voice

- Professional, trustworthy, straightforward local-business tone; no marketing fluff or invented claims.
- Industrial and bold, but clean — not cluttered or gimmicky.

## Visual design & UX direction

- Bold industrial palette: dark navy sections with strong orange accent CTAs, ample white space; avoid gradients and stock-photo backgrounds.
- Sections: hero (dark navy, large orange call CTA + "Book Your Dumpster" button, dumpster photo with accent frame), services, service area, how it works, FAQ, contact.
- Mobile-first; sticky tap-to-call "Call Now" bar pinned to bottom on phones only, hidden on desktop. Footer needs bottom spacing so the bar doesn't cover content.
- Accessibility: dark text on white form fields with clear focus highlights, accessible contrast throughout.
- SEO-friendly heading hierarchy; fast loading; Lucide icons (no emoji icons — replaced map-pin emoji with Lucide pins).
- FAQ is a tap-to-open accordion; answers derived strictly from existing site content.

## Decisions, constraints & rationale

- Preview only — do not deploy, publish, or replace the live site until owner reviews and approves.
- Restrict to existing stack (Tailwind, lucide-react, React hooks); avoid adding UI/icon/theme packages.
- Fixed a pre-existing bug: contact form had light text on white cards (unreadable); also fixed a malformed phone link.
- Left the existing Google Maps embed in Service Areas untouched — it contains an API key embedded in the page and works as-is.

## Open questions & assumptions

- Owner has not yet approved the redesign for deployment.
- Whether to remove or simplify the Google Maps embed (and its exposed API key) in Service Areas — awaiting owner decision.
- Assumption that FAQ answers built from existing content are acceptable; owner should verify wording.