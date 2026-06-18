---
name: cf-kumo-design
description: >-
  Build modern Cloudflare product-page UIs with the current "Kumo" design system
  (cloudflare.com/products/*). Load when the user asks for a Cloudflare product
  page, Cloudflare UI/landing page, or mentions "kumo design", "cloudflare ui",
  "cf product page", "cloudflare landing page", or "cloudflare design system".
  Kumo is white-canvas, #FF5E1F accent, #262626 text, OKLCH + light-dark().
  Strictly forbids legacy cream tokens (#FF4801, #FFFBF5, #521000).
license: MIT
version: 1.0.0
---

# Kumo Design System (Cloudflare product pages)

Use this skill to produce UIs that match the **current** `cloudflare.com/products/*`
look ("Kumo", June 2026). It is **white-canvas**, OKLCH-based, and themes with CSS
`light-dark()`.

## Trigger phrases
"kumo design", "cloudflare ui", "cf product page", "cloudflare landing page",
"cloudflare product page", "cloudflare design system".

## Hard rules (never violate)
- Canvas `#FFFFFF` (white). **Never** cream `#FFFBF5`.
- Text `#262626` (near-black). **Never** `#521000`.
- Accent `#FF5E1F` (hover `#FF7038`). **Never** `#FF4801`.
- AI category green `#00BD7D`. **Never** `#19E306`.
- Theme with `light-dark()`. **Never** a `.dark` class or JS toggle.
- Fonts: FT Kunst Grotesk (sans) + Apercu Mono Pro (mono); weights **400/500 only**.
- Pill buttons (`9999px`), 16px cards, hairline `1px` low-alpha borders.
- Code panels are dark (`#1A1A1A` / `#F0E3DE`) on the light page.

## Token block (paste into any page)
```css
:root{
  color-scheme: light dark;
  --accent:light-dark(#FF5E1F,#FF6A2C); --accent-hover:light-dark(#FF7038,#FF7A45); --on-accent:#fff;
  --canvas:light-dark(#fff,#0F0F0F); --elevated:light-dark(#FAFAFA,#171717); --recessed:light-dark(#F5F5F5,#1A1A1A);
  --line:light-dark(rgba(23,23,23,.10),rgba(240,227,222,.13));
  --text:light-dark(#262626,#F0E3DE); --text-muted:light-dark(#666,#9A9390); --text-subtle:#808080; --link:light-dark(#1D4ED8,#93B4FF);
  --cat-ai:#00BD7D; --cat-compute:#0A95FF; --cat-storage:#EE0DDB; --cat-media:#9616FF; --cat-security:#FF5B66; --cat-sase:#2DD4BF;
  --font-sans:"FT Kunst Grotesk",system-ui,sans-serif; --font-mono:"Apercu Mono Pro",ui-monospace,monospace;
  --radius-card:16px; --radius-pill:9999px;
}
```

## Page recipe
Sticky nav → hero (mono eyebrow, ONE 56px h1, muted lead, two pill CTAs) → 3-card
benefits grid → how-it-works (step timeline or ReactFlow) → tabbed dark code → pricing
→ 6-column product grid → orange CTA band (only large orange surface) → footer.
Sections in a flex `<main>` spaced by `gap` (48/64/80px), never margins.

## Where to get more
This skill ships the essentials. For full components, patterns, and templates:
- Website: tabs Design System / Components / Patterns / Templates / Prompting (Copy
  Markdown copies only the active tab).
- `llms.txt` / `llms-full.txt` at the site root.
- MCP server at `/mcp`: `get_kumo_tokens`, `get_kumo_component(name)`, `get_kumo_template(type)`.
- Repos: github.com/cougz/cf-kumo-design · gitlab.cfdata.org/tim.seiffert/cf-kumo-design

## Self-check before returning
Search your output for `FF4801|FFFBF5|521000|19E306` — must be ZERO matches.
Canvas `#FFFFFF`, text `#262626`, accent `#FF5E1F`, theming via `light-dark()`.
