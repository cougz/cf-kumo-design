# cf-kumo-design

> ## 🟠 This is the **current Kumo design system** for Cloudflare product pages.
> White canvas `#FFFFFF` · accent `#FF5E1F` · text `#262626` · OKLCH + `light-dark()`.
>
> **For the legacy cream aesthetic** (`#FF4801`, `#FFFBF5`, `#521000`, old `workers.cloudflare.com`
> microsites), use the original mixed reference instead:
> [gitlab.cfdata.org/ndalwadi/cf-workers-design](https://gitlab.cfdata.org/ndalwadi/cf-workers-design).
> This repo is **Kumo-only by design** — there are no cream tokens here.

The authoritative, agent-ready design reference for building modern
`cloudflare.com/products/*` UIs. Single-purpose: strip the legacy/Kumo ambiguity that
caused LLMs to drift toward retired cream tokens, and present **only** the current system.

- **Repos:** [github.com/cougz/cf-kumo-design](https://github.com/cougz/cf-kumo-design) · [gitlab.cfdata.org/tim.seiffert/cf-kumo-design](https://gitlab.cfdata.org/tim.seiffert/cf-kumo-design)
- **Tokens version:** `kumo-tokens@2026.06`

## Why this exists

The original reference shipped **both** the legacy cream system and Kumo in one
~5,000-line bundle, cream first. Its "Copy Markdown" dumped everything, so LLMs latched
onto `#FF4801` and cream canvases even when asked for a *modern* Cloudflare page.
`cf-kumo-design` fixes the root cause: **Kumo-only content** + **context-aware copy**
(one file at a time) + **agent-ready packaging** (`llms.txt`, `SKILL.md`, MCP).

## What's inside

```
content/
  tokens.md       Colors (OKLCH + hex), typography, spacing, radius, shadows, motion, light-dark()
  components.md   KUMO-* components (HTML/CSS + React/Tailwind v4)
  patterns.md     Page patterns: hero, benefits, step timeline, ReactFlow, code, pricing, grid, CTA, footer
  templates.md    Full page templates (single-file HTML; Astro + React + Tailwind v4)
  prompting.md    AI prompting guide + self-check gates
llms.txt          Executive summary for LLMs (self-sufficient)
llms-full.txt     Generated: all content concatenated (Kumo-only)
skill/SKILL.md    Installable AI skill (Claude Code, OpenCode, …)
mcp/src/mcp.ts    MCP server: get_kumo_tokens / get_kumo_component / get_kumo_template
src/index.ts      Hono Worker (SPA + /api/md/:page + /mcp + /llms.txt)
website/          SPA shell (tabs + per-tab Copy Markdown + Prism highlighting)
```

## The Kumo tokens at a glance

| Role | Value | ❌ Never (legacy cream) |
|---|---|---|
| Canvas | `#FFFFFF` | ~~`#FFFBF5`~~ |
| Text | `#262626` | ~~`#521000`~~ |
| Accent | `#FF5E1F` (hover `#FF7038`) | ~~`#FF4801`~~ |
| AI category | `#00BD7D` | ~~`#19E306`~~ |
| Dark mode | `light-dark()` automatic | ~~`.dark` toggle~~ |

## Use it with an AI agent

1. **MCP** — point your IDE at the deployed `/mcp` endpoint; call `get_kumo_tokens`,
   `get_kumo_component("KUMO-HERO")`, `get_kumo_template("html")`.
2. **`llms.txt`** — paste `https://<host>/llms.txt`; ~1 page, enough to build a component.
3. **Skill** — install `skill/SKILL.md`; triggers on "kumo design", "cloudflare ui",
   "cf product page".
4. **Website** — Copy Markdown copies **only the active tab**.

## Develop & deploy

```bash
npm install
npm run build      # content/ + website/ -> public/  (also generates llms-full.txt)
npm run dev        # local Worker at http://localhost:8787
npm run deploy     # wrangler deploy  (or let Workers Builds do it on push)
```

Deployment is wired for **Cloudflare Workers Builds** on the GitHub repo: every push to
`main` runs `npm run build` then `npx wrangler deploy`. See
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) for the optional GitHub
Actions alternative.

## Quality gates

- A blind prompt "Build a Cloudflare product page using cf-kumo-design" yields white
  canvas `#FFFFFF`, `#FF5E1F` accent, `#262626` text — **zero cream, zero `#FF4801`**.
- `llms.txt` alone is sufficient for a capable model to produce a passable Kumo component.
- "Copy Markdown" on the Tokens tab copies **only** `tokens.md`.

## License

MIT © Tim Seiffert. Cloudflare, Workers, and the Cloudflare logo are trademarks of
Cloudflare, Inc.; this is an independent design reference.
