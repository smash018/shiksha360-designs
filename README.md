# Shiksha360 Design System

A comprehensive design language for **Shiksha360**, an all-in-one web platform delivering school solutions across three personas: **Students**, **Parents**, and **School Staff** (teachers + administration).

The system softens and adapts the structural conventions of [`@cred/neopop-web`](https://github.com/CRED-CLUB/neopop-web) into a calmer, monochrome aesthetic suited for daily classroom use — readable for kids, trustworthy for parents, dense enough for admins.

---

## Sources of truth

| Source | Location | Notes |
|---|---|---|
| `neopop-web/` codebase | mounted local folder (read-only) | CRED's open-source library — used as the **structural reference** for component primitives (Button kinds, elevation, color guides, typography namespaces). We deliberately *soften* its high-contrast neon aesthetic. |
| `uploads/global.ts` | project filesystem | CRED's `GlobalFonts` styled-components snippet (Gilroy + PP Cirka). Treated as a **reference for how a `global.ts` is typically structured**, not as fonts we use. |
| Project brief | conversation | Defines persona model, scrollytelling landing-page intent, "subtle monochrome / low-to-medium contrast / soft & affectionate" tone. |

> No public-facing Shiksha360 site exists yet — every screen in this design system is a **new design** built from the brief.

---

## Index

```
README.md                          ← you are here
SKILL.md                           ← Agent Skill entry point
colors_and_type.css                ← CSS variables: monochrome scale, semantic roles, type scale
                                     (loads Plus Jakarta Sans + Inter from Google Fonts)
assets/
  brand/wordmark.svg               ← primary lockup
  brand/wordmark-inverse.svg       ← on dark backgrounds
  brand/monogram.svg               ← 64×64 favicon mark
  illustrations/persona-*.svg      ← student, parent, staff portraits
  textures/paper-grain.svg         ← subtle background tile
preview/                           ← atomic design-system cards (Design System tab)
  colors-*.html · type-*.html · spacing-*.html
  components-*.html · brand-*.html
ui_kits/
  _kit.css                         ← shared kit primitives + app shell
  _shared.jsx                      ← Icon, BrandLockup, Avatar, Pill, Card
  _dashboard_shell.jsx             ← Sidebar, Topbar, PersonaToggle, SectionHeader
  marketing/                       ← landing page (scrollytelling 360° persona)
    index.html · MarketingSections.jsx · marketing.css
  student/                         ← Student dashboard
    index.html · StudentDashboard.jsx
  parent/                          ← Parent dashboard
    index.html · ParentDashboard.jsx
  staff/                           ← Staff/Admin dashboard
    index.html · StaffDashboard.jsx
```

The four `ui_kits/*/index.html` files link to each other via the **PersonaToggle** in the top bar — click student / parent / staff to jump between the same school day from different angles.

---

## Brand in one paragraph

Shiksha360 is the one window every school family looks through — a student sees today's classes, a parent sees this week's progress, a teacher sees this period's attendance grid. The visual language is **quiet**: warm off-white surfaces, deep charcoal ink (never pure black), soft 10–12px radii, hairline borders, a single accent ink. Headings use a friendly geometric sans (Plus Jakarta Sans) to feel modern-but-academic; body uses Inter for dense data legibility. Motion is **deliberate** — 240–320ms ease-in-out, no bounces, scroll-driven persona transitions on the landing page.

The name *Shiksha* (शिक्षा) means "education" in Hindi/Sanskrit; the *360* is taken literally — three simultaneous perspectives on one school day.

---

## Content Fundamentals

**Voice.** Warm-professional. Talk to families the way a good homeroom teacher does — clear, never condescending, never bureaucratic. We never write "Dear User" — we write to a specific persona ("good morning, Aanya" / "3 things need your attention today, Mr. Rao").

**Casing.** Sentence case everywhere — headings, buttons, labels. The only exception is the wordmark **shiksha360** (always lowercase, one word). Avoid ALL CAPS shouting; small-caps `tc12sb` style is reserved for legal footnotes and tiny metadata labels.

**Pronouns.** *You* for the active persona (the logged-in user). *Your child / your ward* for parents talking about students. Never "the user". Teachers are referred to by name + honorific (Ms. Iyer, Mr. Rao) in student/parent-facing copy.

**Length.** Headlines ≤ 7 words. Subheads ≤ 14 words. CTA buttons ≤ 3 words. Empty-state copy gets 1 short sentence + 1 short action — never a paragraph.

**Numbers & data.** Always show the unit ("82%", "₹12,400", "3 / 5 submitted"). Dates as `Mon, 12 May` — never `12/05/2026` (ambiguous internationally). Times are 12-hour with lowercase am/pm (`8:30am`).

**Tone examples.**
- ✅ "good morning, Aanya — Physics starts in 20 minutes"
- ✅ "3 fee items are due before Friday"
- ✅ "Ms. Iyer left a note on your Hindi essay"
- ❌ "Welcome, User! Please review the items below."
- ❌ "ALERT: Fee payment pending. Action required immediately!"
- ❌ "🎉 Yay! You've got a new message! ✨"

**Emoji.** **No emoji in product UI.** Persona/category iconography is handled with our line-icon set (lucide, softened). Emoji are acceptable in informal teacher-to-student messages composed by humans inside chat threads, never in system copy.

**Numerals in Indian context.** Use Indian numbering for currency (`₹1,24,500` not `₹124,500`). Class numbers as Roman+Arabic when split: `Class IX-B`. Subjects capitalize like proper nouns: Physics, Hindi, Social Studies.

---

## Visual Foundations

### Color
A **monochrome ink scale** plus one calm accent. No pure black, no pure white.

| Token | Hex | Role |
|---|---|---|
| `--ink-900` | `#1a1a1d` | strongest ink — headlines, primary buttons |
| `--ink-700` | `#3a3a40` | body text |
| `--ink-500` | `#6b6b73` | secondary text, captions |
| `--ink-300` | `#a8a8b0` | tertiary text, disabled |
| `--ink-200` | `#d4d4d8` | hairline borders |
| `--ink-100` | `#e8e8ec` | dividers, subtle fills |
| `--paper-50` | `#fafaf7` | page background (warm) |
| `--paper-0` | `#ffffff` | elevated card surface |
| `--accent-ink` | `#1f3a5f` | single accent — links, focus rings, persona highlight |

Semantic colors are **muted** versions of the neopop-web semantic set — error/warning/success/info exist but are desaturated to ~70% so they feel calm in dashboards.

### Type
- **Headings:** *Plus Jakarta Sans* — 500/600/700. Soft geometric sans, modern + warm.
- **Body:** *Inter* — 400/500/600. Optimized for dense tabular data and long reads.
- **Numerals (optional accent):** *Plus Jakarta Sans* with `font-variant-numeric: tabular-nums` for grade matrices and fee tables.

Type scale uses **a 1.2 modular ratio** anchored at 16px body. Letter-spacing is tightened (−0.01em) on display sizes, loosened (+0.06em) on tiny caps labels.

> **Font substitution flag:** the brief mentioned "Merriweather *or* Plus Jakarta Sans" for headings — we chose Plus Jakarta Sans for visual unity with Inter. Both are loaded from Google Fonts CDN. **If you have licensed brand fonts (e.g. an in-house serif), please share `.woff2` files and we'll swap them in.**

### Spacing & radius
- **Spacing scale:** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 — a strict 4-multiple grid.
- **Radii:** `--r-sm: 2px`, `--r-md: 3px` (default for cards/inputs/buttons), `--r-lg: 4px`, `--r-xl: 6px`, `--r-full: 999px` (avatars, pills, persona switcher only).
- **Architectural corners** are core to the brand — sharp, precise, never blob-soft. The only fully-round shapes are pills, avatars, and dots.

### Background grid
A subtle **criss-cross grid** is painted across the page background on every surface — a 40×40px pattern of 1px hairlines at `rgba(26,26,29,0.05)` over the persona surface tone. The grid:
- Reinforces the architectural feel that the small radii already establish
- Gives the eye an implicit alignment reference (helps scanability on dense dashboards)
- Stays subtle enough that it never competes with content
- Is implemented via two `linear-gradient` background-images on `body` (and any opaque section that covers it, like the scrollytelling stage)

### Backgrounds
The system avoids busy backgrounds. Layered ink-on-paper with the grid + one optional motif:
- **Default surface:** flat persona tone + the 40px criss-cross grid described above.
- **Hero/landing:** the grid scales across the full bleed.
- **Persona shift on landing:** background paper tone subtly warms / cools as the persona changes — `#fafaf7` → `#f7f8fa` → `#f6f5f0`. The grid stays constant; only the tone shifts.
- No emoji backgrounds, no hand-drawn illustrations except the persona portraits in `assets/illustrations/`.

### Borders
Single 1px hairline at `--ink-200`. Cards use **either** a hairline border **or** the soft shadow below — never both. Buttons get a 1px border at `--ink-900` in secondary variant.

### Shadow / Elevation
A 3-step soft elevation system. All shadows are *neutral grey, never blue-tinted*.
- `--shadow-1` (resting card): `0 1px 2px rgba(26,26,29,0.04), 0 1px 1px rgba(26,26,29,0.03)`
- `--shadow-2` (hover/dropdown): `0 4px 12px rgba(26,26,29,0.06), 0 2px 4px rgba(26,26,29,0.04)`
- `--shadow-3` (modal): `0 16px 40px rgba(26,26,29,0.10), 0 4px 12px rgba(26,26,29,0.06)`
- **No inner shadows.** This was a deliberate departure from neopop-web's "plunk" edges — we replace its hard 3D edges with soft drop-shadows for a calmer feel.

### Motion
All easing: `cubic-bezier(0.22, 0.61, 0.36, 1)` (smooth ease-in-out). Standard durations:
- **Hover:** 160ms (color/border changes)
- **Press / state shift:** 240ms
- **Layout transitions / persona scroll:** 320ms (scrollytelling segments cross-fade at this duration)
- **Page-level:** 480ms (route changes)

No bounce, no overshoot, no spring physics. Movement is **deliberate** — Shiksha360 should feel like a calm librarian, not an excited app.

### Hover & press states
- **Hover (buttons):** background shifts one ink-step darker (e.g. `--ink-900` → solid `#0d0d10`); cards lift to `--shadow-2`, never scale.
- **Press:** translate down 1px; background −1 step darker.
- **Focus (keyboard):** 2px `--accent-ink` ring at 2px offset. Never remove focus-visible.

### Transparency & blur
Used **sparingly**: only on the sticky top nav (`backdrop-filter: blur(12px)` + `background: rgba(250,250,247,0.85)`) and on modal scrims (`rgba(26,26,29,0.32)` with no blur). Cards are always fully opaque.

### Imagery vibe
Photos (when used) are **warm-neutral**, slightly desaturated, with subtle paper-grain overlay at 4% to unify them with the surface tone. No cool/blue tints, no heavy filters, no duotones. Faces feel real — no cliché stock-photo "everyone laughing at a laptop".

### Layout rules
- Top nav: 64px, sticky, backdrop-blurred.
- Side nav (dashboards): 240px expanded, 64px collapsed.
- Max content width on dashboards: 1320px.
- Marketing/landing has no max-width — scroll sequences are full-bleed.
- Gutters: 24px desktop, 16px tablet, 12px mobile.
- Dashboard grid: 12-column, 24px gutter.

### Cards
Default card: `--paper-0` background, 10px radius, `--shadow-1`, 24px padding. On hover: `--shadow-2`. Information-dense cards (attendance grids, grade matrices) drop padding to 16px and add a 1px hairline header divider.

---

## Iconography

**Primary icon set: [Lucide](https://lucide.dev)** — chosen for its calm 1.5px stroke weight and rounded line caps, which match Shiksha360's softness. Loaded via CDN (`https://unpkg.com/lucide@latest`).

**Why Lucide and not the codebase's own icons:** the `neopop-web/` source ships only ~6 mini SVGs (chevrons, checks) used inside components — not a full icon system. Rather than hand-rolling icons or mixing two libraries, we standardize on Lucide. **Flag:** if Shiksha360 has commissioned brand icons, please drop the SVGs in `assets/icons/` and we'll swap the references.

**Usage rules.**
- **Stroke width:** 1.5px default, 1.75px for icons ≥ 32px.
- **Color:** matches text color — never colored icons except status semantics.
- **Size scale:** 14 / 16 / 20 / 24 / 32. Never odd sizes.
- **No emoji** in product UI (see Content Fundamentals).
- **Unicode characters as icons:** acceptable only for native typographic glyphs like `→` (arrow), `·` (separator), `—` (em dash). We do NOT use Unicode symbols as decorative icons.

**Logos.** The Shiksha360 wordmark + monogram live in `assets/brand/`. Always lowercase. The monogram `s360` is used as the favicon and inside the 64×64 nav corner.

---

## Personas (visual treatment)

| Persona | Surface tone | Accent | Icon | Notes |
|---|---|---|---|---|
| **Student** | `#fafaf7` (warm) | `--accent-ink` | `lucide:graduation-cap` | minimalist, schedule + milestones forward |
| **Parent** | `#f7f8fa` (cool) | `--accent-ink` | `lucide:heart-handshake` | progress tracking + comms + fees |
| **Staff** | `#f6f5f0` (paper) | `--accent-ink` | `lucide:clipboard-list` | dense, utility-driven, grids + workflows |

Persona is communicated through layout density and surface tone — never through hue. There is **one** accent color across all three.
#   s h i k s h a 3 6 0 - d e s i g n s  
 