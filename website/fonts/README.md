# Fonts

Kumo uses two **licensed** typefaces:

- **FT Kunst Grotesk** (sans) — weights 400 and 500
- **Apercu Mono Pro** (mono) — weight 400

These `.woff2` files are **not bundled** in this repo because they are licensed. To match
the live look exactly, self-host them here with a valid licence and add `@font-face`
rules. Otherwise the system falls back gracefully to `system-ui` / `ui-monospace`, which
still reads as Kumo because the scale, weight, and `-0.025em` tracking carry the look.

```css
@font-face{font-family:"FT Kunst Grotesk";src:url(/fonts/KunstGrotesk-Regular.woff2) format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"FT Kunst Grotesk";src:url(/fonts/KunstGrotesk-Medium.woff2) format("woff2");font-weight:500;font-display:swap}
@font-face{font-family:"Apercu Mono Pro";src:url(/fonts/ApercuMonoPro-Regular.woff2) format("woff2");font-weight:400;font-display:swap}
```
