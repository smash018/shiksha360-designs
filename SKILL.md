---
name: shiksha360-design
description: Use this skill to generate well-branded interfaces and assets for Shiksha360, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick map

- `README.md` — full brand, content, and visual foundations (start here)
- `colors_and_type.css` — drop-in CSS variables and `@font-face`-style Google Fonts imports
- `assets/brand/` — wordmark + monogram SVGs (always lowercase, dark + inverse)
- `assets/illustrations/` — three persona portraits (student / parent / staff)
- `assets/textures/paper-grain.svg` — subtle background tile
- `preview/` — atomic design-system cards (colors, type, spacing, components)
- `ui_kits/marketing/` — landing page with scrollytelling persona sequence
- `ui_kits/student/` — Student dashboard
- `ui_kits/parent/` — Parent dashboard
- `ui_kits/staff/` — Staff/Admin dashboard
- `ui_kits/_kit.css`, `ui_kits/_shared.jsx`, `ui_kits/_dashboard_shell.jsx` — shared kit primitives

## Core rules to honor

1. **No pure black, no pure white.** Use `--ink-900` (#1a1a1d) and `--paper-50` (#fafaf7) instead.
2. **One accent.** `--accent-ink` (#1f3a5f) — that's it. Personas differentiate by surface tone, not hue.
3. **Soft radii.** `--r-md: 10px` default; never 0-radius corners on UI surfaces.
4. **Lowercase wordmark.** Always `shiksha360`, one word, all lowercase. Never SHIKSHA360.
5. **No emoji in product UI.** Use Lucide line icons at 1.5px stroke.
6. **Motion is calm.** `cubic-bezier(0.22, 0.61, 0.36, 1)` ease, 160/240/320/480ms durations. No bounce.
7. **Type pairing.** Plus Jakarta Sans (display + headings) + Inter (body + data). Both from Google Fonts.
8. **Sentence case** everywhere; tone is warm-professional ("good morning, Aanya" not "Welcome, User!").

If you have a fresh design challenge, model your screen on whichever UI kit's surface fits closest, then compose with components from `_shared.jsx` + the kit's `*.jsx` file.
