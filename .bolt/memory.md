# Project memory

## Product intent & audience

- Redesign of desireddumpsters.com (roll-off dumpster rental, West Michigan / Grand Rapids area) — design-only modernization, preview built in Vite + React.
- Content is frozen: existing wording, services, service area, pricing ($375/$400), hours, phone, email, testimonials, Calendly booking, SMS consent language, privacy/terms pages preserved verbatim. No new claims, prices, or reviews.
- Primary conversion: phone call; secondary: Calendly booking. Audience is local residential/commercial customers, largely mobile.

## Brand personality & voice

- Professional, trustworthy, straightforward local-business tone; no marketing fluff or invented claims.
- Direction evolved: started clean industrial, owner asked for bolder — now heavy industrial/brutalist.

## Visual design & UX direction

- Current aesthetic: near-black "ink" industrial sections, orange accent CTAs, sharp squared edges (no rounded cards), hazard-stripe orange/black accents (hero, map, contact).
- Typography: Anton condensed display font for headlines; all-caps section titles 4xl–6xl with tracked-out orange eyebrow labels; hero headline up to ~7rem desktop with an outlined display line.
- Layout patterns: services as wide horizontal rows with giant background numbers + full-width button column; pricing on dark cards with huge numerals; How It Works and Why Choose Us grid cells invert to black on hover; testimonials with orange edge bars and watermark numbers; hero split layout (headline left, framed photo + hazard-stripe shadow block right) with trust points in a divided strip below.
- Mobile-first; sticky tap-to-call "Call Now" bar pinned to bottom on phones only, hidden on desktop; footer needs bottom spacing so the bar doesn't cover content.
- Accessibility: dark text on white form fields with clear focus highlights; maintain contrast in the dark palette.
- SEO-friendly heading hierarchy; fast loading; Lucide icons only (no emoji icons); no gradients or stock-photo backgrounds.
- FAQ is a tap-to-open accordion; answers derived strictly from existing site content.

## Decisions, constraints & rationale

- Preview only — do not deploy, publish, or replace the live site until owner reviews and approves.
- Restrict to existing stack (Tailwind, lucide-react, React hooks); no extra UI/icon/theme packages.
- First redesign (navy/orange, rounded cards) was rejected as "too similar"; second pass is a full visual overhaul — different layout, bigger type, new section styling — with content unchanged. Future iterations should stay bold rather than reverting.
- Fixed pre-existing bugs: contact form light-on-white unreadable text; malformed phone link.
- Left the existing Google Maps embed in Service Areas untouched — it contains an embedded API key and works as-is.
- Removed now-unused Badge component to keep the tree clean.

## Open questions & assumptions

- Owner has not yet approved any redesign for deployment; current bold direction awaits feedback (dial up or tone down).
- Whether to remove or simplify the Google Maps embed (exposed API key) in Service Areas — awaiting owner decision.
- Assumption that FAQ answers built from existing content are acceptable; owner should verify wording.