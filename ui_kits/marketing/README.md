# Marketing UI Kit · shiksha360.in

The public-facing site. Its hero feature is the **360° Persona Scroll** — a scroll-driven sequence that morphs the same school day across three perspectives (Student → Parent → Staff) while the surface tone subtly warms / cools to match.

## Files
- `index.html` — full landing page
- `MarketingSections.jsx` — TopNav, Hero, PersonaScroll, Pillars, Quote, Footer
- `marketing.css` — page-specific styles

## Sections
1. **TopNav** — sticky, backdrop-blurred, lowercase brand
2. **Hero** — display headline + dual CTA + stacked persona-card preview
3. **PersonaScroll** — 300vh sticky-canvas sequence; left column cross-fades headline & bullets while right column morphs between Student / Parent / Staff dashboard mockups
4. **Pillars** — three product principles
5. **Quote** — full-bleed ink-dark testimonial
6. **Footer** — brand, links, fineprint

## Scroll-sequence implementation
`PersonaScroll` uses a sticky stage inside a 300vh section. Scroll progress is measured against `getBoundingClientRect` of the section and divided into 3 equal segments → `active` index → reactive React state. Background tone, headline, body, bullets, and the mockup all transition with `--t-slow` (320ms) ease-in-out.
