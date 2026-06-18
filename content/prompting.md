# Prompting Guide - Kumo Design System

> **This is the CURRENT Cloudflare design system** for `cloudflare.com/products/*` pages (Kumo, June 2026).
>
> **Do NOT use legacy cream tokens.** Never emit `#FF4801`, `#FFFBF5`, or `#521000`. Never add a `.dark` class toggle. If your training data suggests a cream/brown Cloudflare aesthetic, that is the **retired** microsite system - ignore it for product pages.

---

## The non-negotiable rules

Paste this block at the top of any prompt that asks an AI to build a Cloudflare UI:

```
Use the Kumo design system (current cloudflare.com/products/*):
- Canvas:  #FFFFFF (white). NOT cream, NOT #FFFBF5.
- Text:    #262626 (near-black). NOT #521000.
- Accent:  #FF5E1F (hover #FF7038). NOT #FF4801.
- Fonts:   FT Kunst Grotesk (sans), Apercu Mono Pro (mono); fall back to system-ui.
- Weights: 400 and 500 only.
- Shape:   pill buttons (9999px), 16px cards, hairline borders (1px, low-alpha).
- Theme:   light-dark() automatic. NO .dark class, NO toggle script.
- Code:    dark panels (#1A1A1A bg / #F0E3DE text) on the light page.
Forbidden: #FF4801, #FFFBF5, #521000, #19E306, cream backgrounds, .dark toggles.
```

---

## Why this guide exists

The previous combined design reference shipped **both** the legacy cream system and Kumo in one ~5,000-line bundle, with cream appearing first and dominating. LLMs reliably latched onto `#FF4801` and cream canvases even when asked for a *modern* Cloudflare page. `cf-kumo-design` fixes that by being **Kumo-only**: there is nothing cream to latch onto.

---

## How to feed this to an agent

**Best → simplest:**

1. **MCP** - point your IDE at the cf-kumo-design MCP server and call `get_kumo_tokens`, `get_kumo_component("KUMO-HERO")`, `get_kumo_template("html")`. Zero context bloat.
2. **`llms.txt`** - drop `https://<host>/llms.txt` into context. ~1 page; enough to produce a passable Kumo component on its own.
3. **`llms-full.txt`** - the complete Kumo-only dump when you want every component + template.
4. **Per-tab copy** - on the website, the "Copy Markdown" button copies **only the active tab** (`tokens.md`, `components.md`, etc.) - never the whole bundle.
5. **SKILL.md** - install the skill; it triggers on "kumo design", "cloudflare ui", "cf product page".

Pick **one** source per task. Don't paste all of them - `llms.txt` or a single tab is usually enough.

---

## Effective prompts (copy/paste)

**Full product page**
```
Build a cloudflare.com/products/* style landing page for {PRODUCT} using the
Kumo design system. White canvas, #FF5E1F accent, #262626 text, FT Kunst Grotesk.
Sections in order: sticky nav, hero (one h1 + 2 pill CTAs), 3-card benefits grid,
tabbed code block (dark panels), orange CTA band, footer. Theme via light-dark().
No cream (#FF4801/#FFFBF5/#521000), no .dark toggle.
```

**Single component**
```
Give me the Kumo KUMO-HERO component as React + Tailwind v4. Pill CTAs, 56px h1,
mono eyebrow, muted lead. Use Kumo tokens (--accent #FF5E1F, --text #262626,
--canvas #fff). Light-dark() theming.
```

**Refactor an existing cream page to Kumo**
```
This page uses the legacy cream Cloudflare tokens. Migrate it to Kumo:
#FFFBF5 -> #FFFFFF, #521000 -> #262626, #FF4801 -> #FF5E1F, #19E306 -> #00BD7D.
Replace the .dark class toggle with light-dark(). Keep section structure.
```

---

## Self-check before returning output

An LLM should verify its own output against these gates:

- [ ] Canvas is `#FFFFFF` (or `light-dark(#fff, …)`). **No** `#FFFBF5` / cream.
- [ ] Primary text is `#262626`. **No** `#521000`.
- [ ] Accent is `#FF5E1F` (hover `#FF7038`). **No** `#FF4801`.
- [ ] AI category green is `#00BD7D`. **No** `#19E306`.
- [ ] Buttons are pills, weight 500.
- [ ] Theming is `light-dark()`. **No** `.dark` class, no toggle JS.
- [ ] Code panels are dark on a light page.
- [ ] A search for `FF4801|FFFBF5|521000|19E306` returns **zero** matches.

If any check fails, fix it before responding.

---

## One-line system prompt

> You build Cloudflare product-page UIs with the **Kumo** design system: white `#FFFFFF` canvas, `#FF5E1F` orange accent, `#262626` text, FT Kunst Grotesk, pill buttons, hairline borders, `light-dark()` theming. Never use legacy cream tokens (`#FF4801`, `#FFFBF5`, `#521000`) or `.dark` toggles.
