# Kumo Components

> Copy-paste components for the **current** `cloudflare.com/products/*` system. Every snippet is **Kumo**: white canvas, `#FF5E1F` accent, `#262626` text, FT Kunst Grotesk, pill buttons, hairline borders.
>
> All snippets assume the [Kumo token block](./tokens.md) is in scope (`--accent`, `--canvas`, `--text`, `--text-muted`, `--line`, `--elevated`, `--recessed`, `--radius-card`, `--radius-pill`, `--font-sans`, `--font-mono`).
>
> **Do NOT** introduce cream (`#FF4801`, `#FFFBF5`, `#521000`). There are no legacy variants here - Kumo is the default and only option.

Naming convention: vanilla classes are prefixed `k-` (Kumo). React components are PascalCase. Each component lists a **`KUMO-*` id** so agents and the MCP server can address it.

---

## KUMO-BTN - Buttons (pill)

Primary = solid orange. Ghost = transparent with a hairline. Pill radius, weight 500.

### Vanilla HTML/CSS
```html
<a class="k-btn k-btn--primary" href="#">Get started</a>
<a class="k-btn k-btn--ghost" href="#">Read the docs</a>
<style>
  .k-btn{display:inline-flex;align-items:center;gap:8px;font-family:var(--font-sans);
    font-weight:500;font-size:15px;border-radius:var(--radius-pill);padding:12px 24px;
    text-decoration:none;cursor:pointer;border:0;transition:background var(--dur) var(--ease-out)}
  .k-btn--sm{padding:6px 12px;font-size:14px}
  .k-btn--primary{background:var(--accent);color:var(--on-accent)}
  .k-btn--primary:hover{background:var(--accent-hover)}
  .k-btn--ghost{background:transparent;color:var(--text);box-shadow:inset 0 0 0 1px var(--line)}
  .k-btn--ghost:hover{background:var(--recessed)}
</style>
```

### React + Tailwind v4
```tsx
type BtnProps = React.ComponentProps<'a'> & { variant?: 'primary' | 'ghost'; size?: 'md' | 'sm' };

export function Button({ variant = 'primary', size = 'md', className = '', ...props }: BtnProps) {
  const base = 'inline-flex items-center gap-2 font-medium rounded-full transition-colors';
  const sizes = { md: 'text-[15px] px-6 py-3', sm: 'text-sm px-3 py-1.5' };
  const variants = {
    primary: 'bg-accent text-white hover:bg-accent-hover',
    ghost: 'bg-transparent text-text ring-1 ring-inset ring-line hover:bg-recessed',
  };
  return <a className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props} />;
}
```

---

## KUMO-HERO - Product hero

Mono eyebrow → 56px headline → muted lead → two pill CTAs. One `h1` per page.

### Vanilla HTML/CSS
```html
<section class="k-hero"><div class="k-container">
  <div class="k-eyebrow">// AI · {Product}</div>
  <h1 class="k-h1">{Outcome-focused headline}</h1>
  <p class="k-lead">{One sentence of value, plus 2-3 concrete specifics.}</p>
  <div class="k-cta-row">
    <a class="k-btn k-btn--primary" href="#">Get started</a>
    <a class="k-btn k-btn--ghost" href="#">Read the docs</a>
  </div>
</div></section>
<style>
  .k-container{max-width:1200px;margin:0 auto;padding:0 24px}
  .k-hero{padding:96px 0 64px}
  .k-eyebrow{font-family:var(--font-mono);font-size:13px;color:var(--text-subtle);margin-bottom:20px}
  .k-h1{font-family:var(--font-sans);font-weight:500;font-size:56px;line-height:1;
    letter-spacing:-.025em;color:var(--text);margin:0 0 20px;max-width:16ch;text-wrap:balance}
  .k-lead{font-size:18px;line-height:1.5;color:var(--text-muted);max-width:60ch;margin:0 0 32px}
  .k-cta-row{display:flex;gap:12px;flex-wrap:wrap}
  @media (max-width:640px){.k-h1{font-size:40px}}
</style>
```

### React + Tailwind v4
```tsx
export function Hero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="pt-24 pb-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <p className="font-mono text-[13px] text-text/50 mb-5">{eyebrow}</p>
        <h1 className="font-medium text-[56px] max-sm:text-[40px] leading-none tracking-[-0.025em] text-text max-w-[16ch] text-balance mb-5">
          {title}
        </h1>
        <p className="text-lg leading-relaxed text-muted max-w-[60ch] mb-8">{lead}</p>
        <div className="flex flex-wrap gap-3">
          <Button>Get started</Button>
          <Button variant="ghost">Read the docs</Button>
        </div>
      </div>
    </section>
  );
}
```

---

## KUMO-SECTION - Section head + 3 benefit cards

Mono eyebrow → 40px lead → 3 elevated cards with hairline borders.

### Vanilla HTML/CSS
```html
<section class="k-block"><div class="k-container">
  <div class="k-eyebrow">// {tagline}</div>
  <h2 class="k-h2">{Section lead}</h2>
  <div class="k-grid-3">
    <article class="k-card"><h3>{Benefit}</h3><p>{Mechanism, one sentence.}</p></article>
    <article class="k-card"><h3>{Benefit}</h3><p>{Mechanism, one sentence.}</p></article>
    <article class="k-card"><h3>{Benefit}</h3><p>{Mechanism, one sentence.}</p></article>
  </div>
</div></section>
<style>
  .k-block{padding:72px 0}
  .k-h2{font-family:var(--font-sans);font-weight:500;font-size:40px;letter-spacing:-.025em;
    color:var(--text);margin:8px 0 40px;text-wrap:balance}
  .k-grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
  .k-card{background:var(--elevated);border:1px solid var(--line);border-radius:var(--radius-card);
    padding:28px;box-shadow:var(--shadow-stack,0 1px 3px rgba(0,0,0,.04),0 4px 12px rgba(0,0,0,.03))}
  .k-card h3{font-size:20px;font-weight:500;margin:0 0 10px;color:var(--text)}
  .k-card p{font-size:15px;line-height:1.55;color:var(--text-muted);margin:0}
  @media (max-width:860px){.k-grid-3{grid-template-columns:1fr}.k-h2{font-size:30px}}
</style>
```

### React + Tailwind v4
```tsx
export function BenefitSection({ tagline, lead, items }:{
  tagline: string; lead: string; items: { title: string; body: string }[];
}) {
  return (
    <section className="py-[72px]">
      <div className="mx-auto max-w-[1200px] px-6">
        <p className="font-mono text-[13px] text-text/50">{tagline}</p>
        <h2 className="font-medium text-[40px] max-md:text-[30px] tracking-[-0.025em] text-text mt-2 mb-10 text-balance">{lead}</h2>
        <div className="grid grid-cols-3 max-md:grid-cols-1 gap-5">
          {items.map((it) => (
            <article key={it.title} className="bg-elevated border border-line rounded-card p-7 shadow-sm">
              <h3 className="text-xl font-medium text-text mb-2.5">{it.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{it.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## KUMO-CODE-TABS - Tabbed code block

Light section, **dark code panels** (`#1A1A1A` bg, `#F0E3DE` text). Active tab is the dark chip.

### Vanilla HTML/CSS + JS
```html
<section class="k-block"><div class="k-container">
  <div class="k-eyebrow">// {code tagline}</div>
  <h3 class="k-h3">{Code subhead}</h3>
  <div class="k-tabs" data-tabs>
    <div class="k-tablist" role="tablist">
      <button class="k-tab is-active" data-tab="0">Workers Binding</button>
      <button class="k-tab" data-tab="1">REST API</button>
      <button class="k-tab" data-tab="2">Agent tool</button>
    </div>
    <pre class="k-codepanel is-active" data-panel="0"><code>// binding example</code></pre>
    <pre class="k-codepanel" data-panel="1"><code># curl example</code></pre>
    <pre class="k-codepanel" data-panel="2"><code>// agent tool example</code></pre>
  </div>
</div></section>
<style>
  .k-h3{font-family:var(--font-sans);font-weight:500;font-size:32px;letter-spacing:-.025em;margin:8px 0 28px;color:var(--text)}
  .k-tablist{display:flex;gap:4px;margin-bottom:-1px}
  .k-tab{font-family:var(--font-sans);font-size:14px;font-weight:500;padding:10px 16px;border:0;
    background:transparent;color:var(--text-muted);border-radius:10px 10px 0 0;cursor:pointer}
  .k-tab.is-active{background:#1A1A1A;color:#F0E3DE}
  .k-codepanel{display:none;margin:0;background:#1A1A1A;color:#F0E3DE;font-family:var(--font-mono);
    font-size:13px;line-height:1.6;padding:20px;border-radius:0 12px 12px 12px;overflow:auto}
  .k-codepanel.is-active{display:block}
</style>
<script>
  document.querySelectorAll('[data-tabs]').forEach(t=>{
    const tabs=t.querySelectorAll('.k-tab'),p=t.querySelectorAll('.k-codepanel');
    tabs.forEach(tab=>tab.addEventListener('click',()=>{
      tabs.forEach(x=>x.classList.remove('is-active'));
      p.forEach(x=>x.classList.remove('is-active'));
      tab.classList.add('is-active');
      t.querySelector('[data-panel="'+tab.dataset.tab+'"]').classList.add('is-active');
    }));
  });
</script>
```

### React + Tailwind v4
```tsx
import { useState } from 'react';
export function CodeTabs({ tabs }: { tabs: { label: string; code: string }[] }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div role="tablist" className="flex gap-1 -mb-px">
        {tabs.map((t, n) => (
          <button key={t.label} onClick={() => setI(n)}
            className={`font-medium text-sm px-4 py-2.5 rounded-t-[10px] ${
              n === i ? 'bg-[#1A1A1A] text-[#F0E3DE]' : 'text-muted'}`}>
            {t.label}
          </button>
        ))}
      </div>
      <pre className="m-0 bg-[#1A1A1A] text-[#F0E3DE] font-mono text-[13px] leading-relaxed p-5 rounded-b-xl rounded-tr-xl overflow-auto">
        <code>{tabs[i].code}</code>
      </pre>
    </div>
  );
}
```

---

## KUMO-DIAGRAM - How-it-works flow

Recessed container, pill data-nodes, dark service-nodes, subtle arrows. For interactive architecture use ReactFlow (see [patterns.md](./patterns.md)).

### Vanilla HTML/CSS
```html
<div class="k-flow">
  <span class="k-node">Query</span><span class="k-arrow">&rarr;</span>
  <span class="k-node k-node--svc">Web Search</span><span class="k-arrow">&rarr;</span>
  <span class="k-node">URLs + metadata</span><span class="k-arrow">&rarr;</span>
  <span class="k-node k-node--svc">Browser Run</span><span class="k-arrow">&rarr;</span>
  <span class="k-node">Page content</span><span class="k-arrow">&rarr;</span>
  <span class="k-node k-node--svc">Your code</span>
</div>
<style>
  .k-flow{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:var(--recessed);
    border:1px solid var(--line);border-radius:var(--radius-card);padding:28px}
  .k-node{padding:12px 18px;border-radius:9999px;background:var(--elevated);border:1px solid var(--line);
    font-family:var(--font-mono);font-size:13px;color:var(--text)}
  .k-node--svc{border-radius:12px;background:var(--text);color:var(--canvas)}
  .k-arrow{color:var(--text-subtle)}
</style>
```

---

## KUMO-PRICING - Pricing table

Single elevated card, hairline row dividers, muted header. See [patterns.md](./patterns.md) for the dashed-border tier variant.

### Vanilla HTML/CSS
```html
<table class="k-pricing">
  <thead><tr><th></th><th>Free</th><th>Paid</th></tr></thead>
  <tbody>
    <tr><th>Included</th><td>1,000 / month</td><td>3,000 / month</td></tr>
    <tr><th>Additional</th><td>-</td><td>$5.00 per 1,000</td></tr>
  </tbody>
</table>
<style>
  .k-pricing{width:100%;border-collapse:collapse;background:var(--elevated);border:1px solid var(--line);
    border-radius:var(--radius-card);overflow:hidden}
  .k-pricing th,.k-pricing td{padding:16px 20px;text-align:left;font-size:15px;
    border-bottom:1px solid var(--line);color:var(--text)}
  .k-pricing thead th{font-weight:500;color:var(--text-muted)}
  .k-pricing tbody th{font-weight:500}
  .k-pricing tr:last-child td,.k-pricing tr:last-child th{border-bottom:0}
</style>
```

---

## KUMO-RELATED - Related products (4-card grid)

Compact link cards. Collapses to 2 columns on small screens.

### Vanilla HTML/CSS
```html
<div class="k-grid-4">
  <a class="k-card k-rel" href="#"><h4>{Product}</h4><p>{≤4-word descriptor}</p></a>
  <a class="k-card k-rel" href="#"><h4>{Product}</h4><p>{≤4-word descriptor}</p></a>
  <a class="k-card k-rel" href="#"><h4>{Product}</h4><p>{≤4-word descriptor}</p></a>
  <a class="k-card k-rel" href="#"><h4>{Product}</h4><p>{≤4-word descriptor}</p></a>
</div>
<style>
  .k-grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
  .k-rel{text-decoration:none;display:block;transition:border-color var(--dur) var(--ease-out)}
  .k-rel:hover{border-color:var(--accent)}
  .k-rel h4{font-size:18px;font-weight:500;margin:0 0 6px;color:var(--text)}
  .k-rel p{font-size:14px;color:var(--text-muted);margin:0}
  @media (max-width:860px){.k-grid-4{grid-template-columns:repeat(2,1fr)}}
</style>
```

---

## KUMO-CTA - Closing call-to-action

Full-bleed orange band, white text, rounded corners. This is the one place `--accent` fills a large surface.

### Vanilla HTML/CSS
```html
<section class="k-cta-outer"><div class="k-cta">
  <h2 class="k-cta-h">Build without boundaries</h2>
  <p class="k-cta-p">Start free. Scale on the network that runs in 330+ cities.</p>
  <div class="k-cta-row">
    <a class="k-btn k-cta-btn" href="#">Sign up</a>
    <a class="k-btn k-cta-btn--ghost" href="#">Contact sales</a>
  </div>
</div></section>
<style>
  .k-cta-outer{max-width:1480px;margin:0 auto;padding:0 24px}
  .k-cta{background:var(--accent);color:#fff;border-radius:24px;padding:80px 32px;text-align:center}
  .k-cta-h{font-family:var(--font-sans);font-weight:500;font-size:56px;line-height:1;
    letter-spacing:-.025em;margin:0 0 16px;color:#fff}
  .k-cta-p{font-size:18px;opacity:.9;margin:0 auto 32px;max-width:56ch}
  .k-cta-row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
  .k-cta-btn{background:#fff;color:var(--accent);border-radius:9999px;padding:12px 24px;font-weight:500;text-decoration:none}
  .k-cta-btn--ghost{background:transparent;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.5);
    border-radius:9999px;padding:12px 24px;font-weight:500;text-decoration:none}
  @media (max-width:640px){.k-cta-h{font-size:36px}}
</style>
```

---

## KUMO-NAV - Product page header

Sticky, transparent-on-canvas, hairline bottom border.

### Vanilla HTML/CSS
```html
<header class="k-nav"><div class="k-nav-inner">
  <a class="k-logo" href="/">Cloudflare</a>
  <nav class="k-nav-links">
    <a href="#">Products</a><a href="#">Solutions</a><a href="#">Developers</a><a href="#">Pricing</a>
  </nav>
  <div class="k-nav-cta">
    <a class="k-btn k-btn--ghost k-btn--sm" href="#">Log in</a>
    <a class="k-btn k-btn--primary k-btn--sm" href="#">Sign up</a>
  </div>
</div></header>
<style>
  .k-nav{position:sticky;top:0;z-index:50;background:color-mix(in oklch,var(--canvas) 85%,transparent);
    backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
  .k-nav-inner{max-width:1480px;margin:0 auto;padding:14px 24px;display:flex;align-items:center;justify-content:space-between;gap:24px}
  .k-logo{font-weight:500;color:var(--text);text-decoration:none;font-size:18px}
  .k-nav-links{display:flex;gap:24px}
  .k-nav-links a{color:var(--text-muted);text-decoration:none;font-size:14px}
  .k-nav-links a:hover{color:var(--text)}
  .k-nav-cta{display:flex;gap:8px}
  @media (max-width:860px){.k-nav-links{display:none}}
</style>
```

---

## KUMO-FOOTER - Footer

Recessed surface, multi-column link groups, legal row.

### Vanilla HTML/CSS
```html
<footer class="k-footer"><div class="k-footer-inner">
  <div class="k-footer-cols">
    <div class="k-footer-col"><h5>Products</h5><a href="#">Workers</a><a href="#">R2</a><a href="#">Workers AI</a></div>
    <div class="k-footer-col"><h5>Solutions</h5><a href="#">AI</a><a href="#">SASE</a><a href="#">Developer platform</a></div>
    <div class="k-footer-col"><h5>Resources</h5><a href="#">Docs</a><a href="#">Blog</a><a href="#">Community</a></div>
  </div>
  <div class="k-footer-legal"><span>© Cloudflare, Inc.</span><a href="#">Privacy</a><a href="#">Terms</a></div>
</div></footer>
<style>
  .k-footer{background:var(--recessed);border-top:1px solid var(--line)}
  .k-footer-inner{max-width:1480px;margin:0 auto;padding:64px 24px 32px}
  .k-footer-cols{display:flex;gap:64px;flex-wrap:wrap;margin-bottom:48px}
  .k-footer-col{display:flex;flex-direction:column;gap:10px;min-width:160px}
  .k-footer-col h5{font-size:13px;font-weight:500;color:var(--text);margin:0 0 4px}
  .k-footer-col a{font-size:14px;color:var(--text-muted);text-decoration:none}
  .k-footer-col a:hover{color:var(--text)}
  .k-footer-legal{display:flex;gap:24px;align-items:center;padding-top:24px;border-top:1px solid var(--line);
    font-size:13px;color:var(--text-subtle)}
  .k-footer-legal a{color:var(--text-subtle);text-decoration:none}
</style>
```

---

## KUMO-CARD - Generic surface card

The base surface used everywhere. Elevated bg, hairline border, 16px radius.

```html
<article class="k-card">
  <h3>Card title</h3>
  <p>Supporting copy in muted text.</p>
</article>
<style>
  .k-card{background:var(--elevated);border:1px solid var(--line);border-radius:var(--radius-card);padding:28px}
  .k-card h3{font-size:20px;font-weight:500;margin:0 0 10px;color:var(--text)}
  .k-card p{font-size:15px;line-height:1.55;color:var(--text-muted);margin:0}
</style>
```

---

## KUMO-TAG - Category tag / pill

Tiny mono pill tinted by product category color.

```html
<span class="k-tag" style="--c:var(--cat-ai)">AI</span>
<span class="k-tag" style="--c:var(--cat-compute)">Compute</span>
<style>
  .k-tag{display:inline-flex;align-items:center;font-family:var(--font-mono);font-size:12px;
    padding:4px 10px;border-radius:9999px;color:var(--c);
    background:color-mix(in oklch,var(--c) 12%,transparent);
    border:1px solid color-mix(in oklch,var(--c) 30%,transparent)}
</style>
```

---

_Component set verified June 2026 against `www.cloudflare.com/products/{agents, workers-ai, ai-gateway, ai-search}`. Kumo-only. No legacy cream snippets included by design._
