# Changelog

All notable changes to cf-kumo-design. Token sets are versioned (`kumo-tokens@YYYY.MM`)
so agents can pin to a specific release.

## [1.0.0] - 2026-06-18 · `kumo-tokens@2026.06`

Initial release. A Kumo-only design system, distilled from a previous mixed
(legacy cream + Kumo) reference.

### Added
- `content/tokens.md` - Kumo tokens: OKLCH + hex, typography, spacing, radius, shadows,
  motion, and `light-dark()` usage.
- `content/components.md` - 12 KUMO-* components (HTML/CSS + React/Tailwind v4).
- `content/patterns.md` - page-level patterns (hero → footer, ReactFlow, step timeline).
- `content/templates.md` - single-file HTML template + Astro/React/Tailwind v4 template.
- `content/prompting.md` - prompting guide with no-cream guardrails and self-check gates.
- `llms.txt` + generated `llms-full.txt`.
- `skill/SKILL.md` - installable AI skill.
- Lightweight MCP server (`get_kumo_tokens`, `get_kumo_component`, `get_kumo_template`).
- Hono Worker with **context-aware Copy Markdown** (copies only the active tab).

### Removed (vs. the previous mixed reference)
- All legacy cream tokens: `#FF4801`, `#FFFBF5`, `#521000`, `#19E306`.
- Manual `.dark` class toggles (replaced by `light-dark()`).
- Legacy `workers.cloudflare.com` microsite components and templates.
- "Copy all files" behavior (replaced by per-tab copy).
