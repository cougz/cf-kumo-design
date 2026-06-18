# Kumo Page Patterns

> Page-level composition for `cloudflare.com/products/*`. These patterns wire the [components](./components.md) together using the [tokens](./tokens.md). **Kumo-only** - white canvas, `#FF5E1F` accent, `#262626` text. No cream.

## Standard section order

Every product page follows this flow. Sections are stacked in a single flex `<main>` and spaced by `gap`, never margin.

```
<main class="gap-section flex flex-col">
  1. Hero                 - eyebrow, one h1, lead, 2 pill CTAs
  2. Benefits             - 3-col card strip (KUMO-SECTION)
  3. Steps / How it works - vertical StepRow timeline OR ReactFlow diagram
  4. Use cases            - bordered grid: left header + right cards
  5. Architecture diagram - ReactFlow (non-interactive, fitView)
  6. Code examples        - 2/3 tabbed code + 1/3 description (optional)
  7. Pricing              - dashed-border tier table (optional)
  8. Testimonial          - full-width quote (optional)
  9. Product grid         - category columns
 10. CTA                  - orange band (KUMO-CTA)
</main>
<footer> - multi-column links + legal (KUMO-FOOTER)
```

```css
main.gap-section{display:flex;flex-direction:column;gap:48px}
@media(min-width:1024px){main.gap-section{gap:64px}}
@media(min-width:1280px){main.gap-section{gap:80px}}
```

---

## 1. Hero

Eyebrow (mono) → **one** 56px `h1` → muted lead (≤60ch) → two pill CTAs (primary + ghost). Left-aligned, max-width 16ch headline. See `KUMO-HERO`.

Rules: exactly one `h1` per page; headline states an **outcome**, not a feature list; lead adds 2-3 concrete specifics; never center the hero on desktop.

---

## 2. Benefits grid

Mono eyebrow → 40px `h2` lead → 3 elevated cards (`KUMO-SECTION`). Each card: short benefit title (`h3`, 20px) + one-sentence mechanism. Collapses to 1 column under 860px. Keep to 3 (or 6 in two rows) - never odd orphans.

---

## 3. StepRow timeline

A vertical numbered timeline, constrained to 720px, for linear "how it works" flows.

```html
<ol class="k-steps">
  <li class="k-step"><span class="k-step-n">1</span>
    <div><h6>Connect</h6><p>Add the binding to your Worker in one line.</p></div></li>
  <li class="k-step"><span class="k-step-n">2</span>
    <div><h6>Configure</h6><p>Pick a model and set your guardrails.</p></div></li>
  <li class="k-step"><span class="k-step-n">3</span>
    <div><h6>Ship</h6><p>Deploy to 330+ cities with <code>wrangler deploy</code>.</p></div></li>
</ol>
<style>
  .k-steps{list-style:none;margin:0 auto;padding:0;max-width:720px;display:flex;flex-direction:column;gap:0}
  .k-step{display:flex;gap:20px;padding:24px 0;border-bottom:1px solid var(--line);align-items:flex-start}
  .k-step:last-child{border-bottom:0}
  .k-step-n{flex:none;width:32px;height:32px;border-radius:9999px;display:grid;place-items:center;
    font-family:var(--font-mono);font-size:14px;background:var(--accent);color:#fff}
  .k-step h6{font-size:18px;font-weight:500;margin:0 0 4px;color:var(--text)}
  .k-step p{font-size:15px;color:var(--text-muted);margin:0;line-height:1.55}
  .k-step code{font-family:var(--font-mono);font-size:13px;background:var(--recessed);padding:1px 6px;border-radius:6px}
</style>
```

---

## 4. ReactFlow architecture diagram

Kumo product pages render architecture as a **non-interactive** ReactFlow graph (panning/zoom disabled, `fitView`). Nodes use Kumo surfaces; the active/service node is dark.

```tsx
import ReactFlow, { Background, type Node, type Edge } from 'reactflow';
import 'reactflow/dist/style.css';

const nodeStyle = {
  background: 'var(--elevated)', border: '1px solid var(--line)',
  borderRadius: 12, padding: '12px 16px', fontFamily: 'var(--font-mono)',
  fontSize: 13, color: 'var(--text)',
};
const svcStyle = { ...nodeStyle, background: 'var(--text)', color: 'var(--canvas)' };

const nodes: Node[] = [
  { id: 'q',  position: { x: 0,   y: 80 }, data: { label: 'Request' },     style: nodeStyle },
  { id: 'w',  position: { x: 220, y: 80 }, data: { label: 'Worker' },      style: svcStyle },
  { id: 'ai', position: { x: 440, y: 0  }, data: { label: 'Workers AI' },  style: svcStyle },
  { id: 'r2', position: { x: 440, y: 160}, data: { label: 'R2' },          style: svcStyle },
];
const edges: Edge[] = [
  { id: 'e1', source: 'q', target: 'w', animated: true, style: { stroke: 'var(--line)' } },
  { id: 'e2', source: 'w', target: 'ai', style: { stroke: 'var(--line)' } },
  { id: 'e3', source: 'w', target: 'r2', style: { stroke: 'var(--line)' } },
];

export function Architecture() {
  return (
    <div style={{ height: 360, background: 'var(--recessed)', border: '1px solid var(--line)', borderRadius: 16 }}>
      <ReactFlow nodes={nodes} edges={edges} fitView
        nodesDraggable={false} nodesConnectable={false} elementsSelectable={false}
        panOnDrag={false} zoomOnScroll={false} preventScrolling={false} proOptions={{ hideAttribution: true }}>
        <Background color="var(--line)" gap={20} />
      </ReactFlow>
    </div>
  );
}
```

For a no-dependency version, use the inline `KUMO-DIAGRAM` flow from [components.md](./components.md).

---

## 5. Code examples (2/3 + 1/3)

Two-thirds tabbed code (`KUMO-CODE-TABS`, dark panels) beside a one-third description column. Stacks on mobile.

```html
<div class="k-code-layout">
  <div class="k-code-desc">
    <div class="k-eyebrow">// for developers</div>
    <h3 class="k-h3">Three lines to production</h3>
    <p>Call it from a Worker binding, the REST API, or as an agent tool.</p>
  </div>
  <div class="k-code-main"><!-- KUMO-CODE-TABS here --></div>
</div>
<style>
  .k-code-layout{display:grid;grid-template-columns:1fr 2fr;gap:40px;align-items:start}
  @media(max-width:860px){.k-code-layout{grid-template-columns:1fr}}
</style>
```

---

## 6. Use cases (left header + right cards)

A bordered container split into a sticky left header and a right grid of cards.

```html
<section class="k-usecases">
  <div class="k-uc-head"><div class="k-eyebrow">// use cases</div><h3 class="k-h3">Built for real workloads</h3></div>
  <div class="k-uc-grid">
    <article class="k-card"><h6>RAG pipelines</h6><p>Vectorize + Workers AI at the edge.</p></article>
    <article class="k-card"><h6>Agents</h6><p>Durable, stateful tool-callers.</p></article>
    <article class="k-card"><h6>Realtime APIs</h6><p>Sub-50ms in 330+ cities.</p></article>
    <article class="k-card"><h6>Batch inference</h6><p>Queue-backed, cost-aware.</p></article>
  </div>
</section>
<style>
  .k-usecases{display:grid;grid-template-columns:1fr 2fr;gap:40px;border:1px solid var(--line);
    border-radius:var(--radius-card);padding:40px;background:var(--canvas)}
  .k-uc-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
  @media(max-width:860px){.k-usecases,.k-uc-grid{grid-template-columns:1fr}}
</style>
```

---

## 7. Pricing table

Single elevated table (`KUMO-PRICING`) for usage rows, or a dashed-border tier layout for plan comparison:

```html
<div class="k-tiers">
  <div class="k-tier"><h4>Free</h4><p class="k-price">$0</p><ul><li>1,000 req / mo</li><li>Community support</li></ul>
    <a class="k-btn k-btn--ghost" href="#">Start free</a></div>
  <div class="k-tier k-tier--featured"><h4>Paid</h4><p class="k-price">$5<span>/mo</span></p><ul><li>Unlimited req</li><li>SLA + support</li></ul>
    <a class="k-btn k-btn--primary" href="#">Upgrade</a></div>
</div>
<style>
  .k-tiers{display:grid;grid-template-columns:1fr 1fr;gap:20px}
  .k-tier{border:1px dashed var(--line);border-radius:var(--radius-card);padding:32px;display:flex;flex-direction:column;gap:16px}
  .k-tier--featured{border-style:solid;border-color:var(--accent)}
  .k-price{font-family:var(--font-sans);font-weight:500;font-size:40px;color:var(--text);margin:0}
  .k-price span{font-size:16px;color:var(--text-muted)}
  .k-tier ul{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px;color:var(--text-muted);font-size:14px}
  @media(max-width:640px){.k-tiers{grid-template-columns:1fr}}
</style>
```

---

## 8. Product grid (category columns)

Six columns, one per product category, each tinted by its category token. Use `KUMO-TAG` for the category label and link cards for products.

```html
<div class="k-products">
  <div class="k-prod-col"><span class="k-tag" style="--c:var(--cat-compute)">Compute</span>
    <a href="#">Workers</a><a href="#">Workflows</a><a href="#">Durable Objects</a></div>
  <div class="k-prod-col"><span class="k-tag" style="--c:var(--cat-ai)">AI</span>
    <a href="#">Workers AI</a><a href="#">AI Gateway</a><a href="#">Vectorize</a></div>
  <!-- Storage, Media, Security, SASE … -->
</div>
<style>
  .k-products{display:grid;grid-template-columns:repeat(6,1fr);gap:24px;max-width:1200px;margin:0 auto}
  .k-prod-col{display:flex;flex-direction:column;gap:8px}
  .k-prod-col a{font-size:14px;color:var(--text-muted);text-decoration:none}
  .k-prod-col a:hover{color:var(--text)}
  @media(max-width:1024px){.k-products{grid-template-columns:repeat(3,1fr)}}
  @media(max-width:640px){.k-products{grid-template-columns:repeat(2,1fr)}}
</style>
```

The 6 categories and their tokens: **Compute** `--cat-compute` · **AI** `--cat-ai` · **Storage** `--cat-storage` · **Media** `--cat-media` · **Security** `--cat-security` · **SASE** `--cat-sase`.

---

## 9. CTA + 10. Footer

Close with the orange `KUMO-CTA` band, then `KUMO-FOOTER`. The CTA is the **only** large orange surface on the page - keep the rest white-canvas with orange used sparingly for buttons, links, and the step badges.

---

## Composition checklist

- [ ] One `h1` (hero). Section titles are `h3`; card titles `h6`.
- [ ] White `#FFFFFF` canvas everywhere except the single orange CTA band.
- [ ] Sections spaced by `gap`, padded by `px-section` - no inter-section margins.
- [ ] Buttons are pills (`9999px`), weight 500, primary orange / ghost hairline.
- [ ] Cards: `--elevated` bg, `1px var(--line)` border, `16px` radius.
- [ ] Code panels are dark (`#1A1A1A` / `#F0E3DE`) on the otherwise light page.
- [ ] Theming via `light-dark()` - no `.dark` class, no toggle script.
- [ ] Zero cream: no `#FF4801`, `#FFFBF5`, `#521000`.
