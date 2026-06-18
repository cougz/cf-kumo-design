# Kumo Design Tokens

> **This is the CURRENT Cloudflare design system** used on every `cloudflare.com/products/*` page (June 2026). It is **white-canvas**, OKLCH-based, and uses CSS `light-dark()` for automatic theming.
>
> **Do NOT use the legacy "cream" tokens** (`#FF4801`, `#FFFBF5`, `#521000`). Those belong to the retired microsite system. If you see them in generated output, it is wrong — replace them with the values on this page.

`kumo-tokens@2026.06` · verified from live computed styles on `www.cloudflare.com/products/{agents, workers-ai, ai-gateway, ai-search}`.

---

## 0. The one-glance summary

| Role | Kumo value | ❌ Never use (legacy cream) |
|---|---|---|
| **Canvas** | `#FFFFFF` | ~~`#FFFBF5`~~ |
| **Text** | `#262626` | ~~`#521000`~~ |
| **Accent** | `#FF5E1F` (hover `#FF7038`) | ~~`#FF4801`~~ |
| **AI category** | `#00BD7D` | ~~`#19E306`~~ |
| **Dark mode** | `light-dark()` automatic | ~~manual `.dark` toggle~~ |
| **Sans font** | FT Kunst Grotesk | — |
| **Mono font** | Apercu Mono Pro | — |

If you only remember three colors: **white canvas, `#FF5E1F` orange accent, `#262626` near-black text.**

---

## 1. Color tokens (OKLCH-first, hex fallback)

Kumo authors colors in **OKLCH** with hex fallbacks for older engines. The canonical way to ship these is a single `light-dark()` block — no `.dark` class, no JS toggle.

### Drop-in token block (recommended)

```css
:root {
  /* Opt every token into automatic light/dark resolution */
  color-scheme: light dark;

  /* ---- Accent (Cloudflare orange) ---- */
  --accent:        light-dark(oklch(68.7% 0.208 38.8),  oklch(70.3% 0.195 40.6));   /* #FF5E1F / #FF6A2C */
  --accent-hover:  light-dark(oklch(71.1% 0.188 40.4),  oklch(73.5% 0.180 41.0));   /* #FF7038 */
  --on-accent:     #ffffff;

  /* ---- Surfaces ---- */
  --canvas:        light-dark(oklch(100%  0     0),      oklch(16.8% 0 0));          /* #FFFFFF / #0F0F0F */
  --elevated:      light-dark(oklch(98.5% 0     0),      oklch(20.5% 0 0));          /* #FAFAFA / #171717 */
  --recessed:      light-dark(oklch(97.0% 0     0),      oklch(21.8% 0 0));          /* #F5F5F5 / #1A1A1A */
  --line:          light-dark(oklch(0% 0 0 / .10),       oklch(92.5% .016 42.4 / .13)); /* hairline borders */

  /* ---- Text ---- */
  --text:          light-dark(oklch(26.9% 0 0),          oklch(92.5% .016 42.4));    /* #262626 / #F0E3DE */
  --text-strong:   light-dark(oklch(37.1% 0 0),          oklch(100% 0 0));           /* #404040 / #FFFFFF */
  --text-muted:    light-dark(oklch(51.0% 0 0),          oklch(66.8% .009 44.8));    /* #666666 / #9A9390 */
  --text-subtle:   oklch(60.0% 0 0);                                                  /* #808080 */
  --link:          light-dark(oklch(48.8% .217 264.4),   oklch(77.5% .114 265.6));   /* #1D4ED8 / #93B4FF */

  /* ---- Product category accents (6 categories) ---- */
  --cat-ai:        oklch(70.5% 0.159 160.2);  /* #00BD7D  AI / agents */
  --cat-compute:   oklch(66.1% 0.187 250.5);  /* #0A95FF  Compute (Workers) */
  --cat-storage:   oklch(65.7% 0.292 332.9);  /* #EE0DDB  Storage (R2, KV, D1) */
  --cat-media:     oklch(56.2% 0.289 300.6);  /* #9616FF  Media (Images, Stream) */
  --cat-security:  oklch(69.2% 0.199 20.2);   /* #FF5B66  Security (WAF, DDoS) */
  --cat-sase:      oklch(78.5% 0.133 181.9);  /* #2DD4BF  SASE / Zero Trust */

  /* ---- Type ---- */
  --font-sans: "FT Kunst Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "Apercu Mono Pro", ui-monospace, "SF Mono", Menlo, monospace;

  /* ---- Shape ---- */
  --radius-card: 16px;
  --radius-pill: 9999px;

  /* ---- Motion ---- */
  --dur: 0.15s;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}
```

### Hex-only fallback (hand-coded pages / email / older runtimes)

If you cannot use `light-dark()`/OKLCH, use these hex values. Light mode is the default.

```css
:root{
  --accent:#FF5E1F; --accent-hover:#FF7038; --on-accent:#fff;
  --canvas:#fff; --elevated:#FAFAFA; --recessed:#F5F5F5; --line:rgba(23,23,23,.10);
  --text:#262626; --text-strong:#404040; --text-muted:#666; --text-subtle:#808080; --link:#1D4ED8;
  --cat-ai:#00BD7D; --cat-compute:#0A95FF; --cat-storage:#EE0DDB;
  --cat-media:#9616FF; --cat-security:#FF5B66; --cat-sase:#2DD4BF;
  --font-sans:"FT Kunst Grotesk",system-ui,-apple-system,sans-serif;
  --font-mono:"Apercu Mono Pro",ui-monospace,"SF Mono",Menlo,monospace;
  --radius-card:16px; --radius-pill:9999px;
  --dur:.15s; --ease-out:cubic-bezier(.16,1,.3,1);
}
/* Only if you cannot use light-dark(): manual dark fallback */
@media (prefers-color-scheme: dark){
  :root{
    --canvas:#0F0F0F; --elevated:#171717; --recessed:#1A1A1A;
    --line:rgba(240,227,222,.13); --text:#F0E3DE; --text-strong:#fff;
    --text-muted:#9A9390; --accent:#FF6A2C; --link:#93B4FF;
  }
}
```

### Color reference table

| Token | Light hex | Light OKLCH | Dark hex |
|---|---|---|---|
| `--accent` | `#FF5E1F` | `oklch(68.7% 0.208 38.8)` | `#FF6A2C` |
| `--accent-hover` | `#FF7038` | `oklch(71.1% 0.188 40.4)` | `#FF7A45` |
| `--canvas` | `#FFFFFF` | `oklch(100% 0 0)` | `#0F0F0F` |
| `--elevated` | `#FAFAFA` | `oklch(98.5% 0 0)` | `#171717` |
| `--recessed` | `#F5F5F5` | `oklch(97.0% 0 0)` | `#1A1A1A` |
| `--text` | `#262626` | `oklch(26.9% 0 0)` | `#F0E3DE` |
| `--text-strong` | `#404040` | `oklch(37.1% 0 0)` | `#FFFFFF` |
| `--text-muted` | `#666666` | `oklch(51.0% 0 0)` | `#9A9390` |
| `--text-subtle` | `#808080` | `oklch(60.0% 0 0)` | `#808080` |
| `--link` | `#1D4ED8` | `oklch(48.8% 0.217 264.4)` | `#93B4FF` |
| `--cat-ai` | `#00BD7D` | `oklch(70.5% 0.159 160.2)` | same |
| `--cat-compute` | `#0A95FF` | `oklch(66.1% 0.187 250.5)` | same |
| `--cat-storage` | `#EE0DDB` | `oklch(65.7% 0.292 332.9)` | same |
| `--cat-media` | `#9616FF` | `oklch(56.2% 0.289 300.6)` | same |
| `--cat-security` | `#FF5B66` | `oklch(69.2% 0.199 20.2)` | same |
| `--cat-sase` | `#2DD4BF` | `oklch(78.5% 0.133 181.9)` | same |

---

## 2. `light-dark()` usage (the Kumo way)

Kumo does **not** ship a `.dark` class or a theme-toggle script. Instead:

1. Set `color-scheme: light dark;` on `:root` (this also themes form controls, scrollbars).
2. Define every color token with `light-dark(<light>, <dark>)`.
3. The browser resolves to the user's OS/browser preference automatically.

```css
:root { color-scheme: light dark; }
body  { background: var(--canvas); color: var(--text); }
```

**Optional user override** (only if you must offer an in-page switch) — set `color-scheme` on the root, never re-define every token:

```css
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"]  { color-scheme: dark; }
```

```js
// the ENTIRE theme toggle — no token re-assignment needed
document.documentElement.dataset.theme = wantDark ? 'dark' : 'light';
```

> ❌ Anti-pattern (legacy): `:root.dark { --canvas:#0F0F0F; ... }` toggled by JS. Don't reach for this in Kumo — `light-dark()` already did the work.

---

## 3. Typography

| Token | Value |
|---|---|
| Sans | **FT Kunst Grotesk** → `system-ui` fallback |
| Mono | **Apercu Mono Pro** → `ui-monospace` fallback |
| Weights | **400 and 500 only** (no 600/700) |
| Tracking | `letter-spacing: -0.025em` on display text |
| Line-height | `1` for headings, `1.5–1.55` for body |

> Both faces are **licensed** — do not bundle the `.woff2`. Self-host with a valid licence or fall back to `system-ui` / `ui-monospace`. The fallback still reads as Kumo because the scale, weight, and tracking carry the look.

### Type scale

| Tag | Mobile | Desktop (≥768px) | Weight | Tracking | Usage |
|---|---|---|---|---|---|
| `h1` | 40px | 56px | 500 | -0.025em | Hero / CTA headline (one per page) |
| `h2` | 32px | 40–56px | 500 | -0.025em | Section lead |
| `h3` | 28px | 32–48px | 500 | -0.025em | Sub-section / code section title |
| `h4`–`h6` | 18–20px | 18–20px | 500 | 0 | Card & step titles |
| body | 14–15px | 14–15px | 400/500 | -0.01em | Paragraphs |
| eyebrow | 13px | 13px | 500 mono | 0 | `// AI · Product` kicker |

```css
body { font-family: var(--font-sans); font-weight: 400; color: var(--text);
       background: var(--canvas); -webkit-font-smoothing: antialiased; }
h1,h2,h3 { font-weight: 500; line-height: 1; letter-spacing: -0.025em;
           text-wrap: balance; color: var(--text); }
.eyebrow { font-family: var(--font-mono); font-size: 13px; color: var(--text-subtle); }
```

---

## 4. Spacing & layout

Kumo uses an **8px base grid**. Sections are spaced by the parent flex `gap`, never by margins.

```css
--space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
--space-5: 20px; --space-6: 24px; --space-8: 32px; --space-10: 40px;
--space-12: 48px; --space-16: 64px; --space-20: 80px; --space-24: 96px;
```

### Section rhythm (responsive gap, not margin)

```css
main { display: flex; flex-direction: column; gap: 48px; }
@media (min-width:1024px){ main { gap: 64px; } }
@media (min-width:1280px){ main { gap: 80px; } }
```

### Section horizontal padding

```css
.px-section { padding-inline: 8px; }
@media (min-width:768px){ .px-section { padding-inline:16px; } }
@media (min-width:1024px){ .px-section { padding-inline:24px; } }
@media (min-width:1280px){ .px-section { padding-inline:32px; } }
```

### Container widths

| Width | Usage |
|---|---|
| `1480px` | Nav, CTA outer, footer (full-bleed) |
| `1200px` | Content grids, diagrams, product grid (standard) |
| `1080px` | Section + hero headings (centered text) |
| `896px` | CTA content block |
| `800px` | Hero subtitle |
| `720px` | Step timeline, code snippets |

---

## 5. Radius, borders & shadows

```css
--radius-card: 16px;   /* cards, code panels, tables, diagrams */
--radius-md:   12px;   /* inputs, small panels, service nodes */
--radius-pill: 9999px; /* buttons, tags, value-pills */
```

- **Borders are hairlines:** `1px solid var(--line)` — never heavy. `--line` is a low-alpha black in light mode, low-alpha warm-white in dark.
- **Shadows are barely-there** and double-stacked. Kumo leans on borders + surface elevation, not drop shadows.

```css
--shadow-stack: 0 1px 3px rgba(0,0,0,.04), 0 4px 12px rgba(0,0,0,.03);
--shadow-pop:   0 4px 16px rgba(0,0,0,.08);  /* hover / popovers only */
```

---

## 6. Motion

Fast, subtle, eased-out. Kumo never bounces or over-animates.

```css
--dur: 0.15s;                         /* default transition */
--dur-slow: 0.3s;                     /* layout / reveal */
--ease-out: cubic-bezier(0.16,1,0.3,1);

.transition { transition: background var(--dur) var(--ease-out),
                          color var(--dur) var(--ease-out),
                          border-color var(--dur) var(--ease-out); }

@media (prefers-reduced-motion: reduce){
  * { animation-duration:.01ms!important; transition-duration:.01ms!important; }
}
```

---

## 7. Tailwind v4 mapping

In Tailwind v4 expose the tokens via `@theme` so utilities like `bg-canvas`, `text-muted`, `rounded-card` resolve to Kumo values.

```css
@import "tailwindcss";

@theme {
  --color-canvas:   #ffffff;
  --color-elevated: #fafafa;
  --color-recessed: #f5f5f5;
  --color-text:     #262626;
  --color-muted:    #666666;
  --color-accent:   #ff5e1f;
  --color-accent-hover: #ff7038;
  --color-line:     rgba(23,23,23,.10);

  --color-ai:       #00bd7d;
  --color-compute:  #0a95ff;
  --color-storage:  #ee0ddb;
  --color-media:    #9616ff;
  --color-security: #ff5b66;
  --color-sase:     #2dd4bf;

  --radius-card: 16px;
  --font-sans: "FT Kunst Grotesk", system-ui, sans-serif;
  --font-mono: "Apercu Mono Pro", ui-monospace, monospace;
}
```

---

## Forbidden values (will fail review)

```
#FF4801   ❌ legacy accent      → use #FF5E1F
#FFFBF5   ❌ legacy cream canvas → use #FFFFFF
#521000   ❌ legacy brown text   → use #262626
#19E306   ❌ legacy AI green      → use #00BD7D
.dark { ... } class toggle      → use light-dark()
--color-background-100..300     → use --canvas / --elevated / --recessed
--color-foreground-100..200     → use --text / --text-strong
```
