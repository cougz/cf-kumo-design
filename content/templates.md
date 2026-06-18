# Kumo Templates

> Full, working page templates for `cloudflare.com/products/*`. **Kumo-only**: white canvas, `#FF5E1F` accent, `#262626` text, `light-dark()` theming. Drop these in and replace the copy.

Two templates:
1. **Single-file HTML** — paste-and-ship, zero build, ideal for a quick product page or LLM output.
2. **Astro + React + Tailwind v4** — the architecture the live `cloudflare.com/products/*` pages use.

---

## Template A — Single-file product page (no build)

A complete, self-contained Kumo product page. Save as `index.html` and open. Theming is automatic via `light-dark()`.

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Workers AI — Cloudflare</title>
<style>
  :root{
    color-scheme: light dark;
    --accent:light-dark(#FF5E1F,#FF6A2C); --accent-hover:light-dark(#FF7038,#FF7A45); --on-accent:#fff;
    --canvas:light-dark(#fff,#0F0F0F); --elevated:light-dark(#FAFAFA,#171717); --recessed:light-dark(#F5F5F5,#1A1A1A);
    --line:light-dark(rgba(23,23,23,.10),rgba(240,227,222,.13));
    --text:light-dark(#262626,#F0E3DE); --text-muted:light-dark(#666,#9A9390); --text-subtle:#808080;
    --link:light-dark(#1D4ED8,#93B4FF);
    --cat-ai:#00BD7D; --cat-compute:#0A95FF; --cat-storage:#EE0DDB; --cat-media:#9616FF; --cat-security:#FF5B66; --cat-sase:#2DD4BF;
    --font-sans:"FT Kunst Grotesk",system-ui,-apple-system,sans-serif;
    --font-mono:"Apercu Mono Pro",ui-monospace,"SF Mono",Menlo,monospace;
    --radius-card:16px; --radius-pill:9999px; --dur:.15s; --ease-out:cubic-bezier(.16,1,.3,1);
  }
  *{box-sizing:border-box} html,body{margin:0}
  body{font-family:var(--font-sans);font-weight:400;background:var(--canvas);color:var(--text);
    -webkit-font-smoothing:antialiased}
  a{color:inherit}
  .container{max-width:1200px;margin:0 auto;padding:0 24px}
  main{display:flex;flex-direction:column;gap:48px}
  @media(min-width:1024px){main{gap:64px}} @media(min-width:1280px){main{gap:80px}}
  h1,h2,h3{font-weight:500;line-height:1;letter-spacing:-.025em;text-wrap:balance;margin:0}
  .eyebrow{font-family:var(--font-mono);font-size:13px;color:var(--text-subtle)}

  /* nav */
  .nav{position:sticky;top:0;z-index:50;border-bottom:1px solid var(--line);
    background:color-mix(in oklch,var(--canvas) 85%,transparent);backdrop-filter:blur(8px)}
  .nav-inner{max-width:1480px;margin:0 auto;padding:14px 24px;display:flex;align-items:center;justify-content:space-between;gap:24px}
  .logo{font-weight:500;font-size:18px;text-decoration:none;color:var(--text)}
  .nav-links{display:flex;gap:24px} .nav-links a{color:var(--text-muted);text-decoration:none;font-size:14px}
  .nav-links a:hover{color:var(--text)} @media(max-width:860px){.nav-links{display:none}}

  /* buttons */
  .btn{display:inline-flex;align-items:center;gap:8px;font-weight:500;font-size:15px;border-radius:var(--radius-pill);
    padding:12px 24px;text-decoration:none;border:0;cursor:pointer;transition:background var(--dur) var(--ease-out)}
  .btn.sm{padding:6px 12px;font-size:14px}
  .btn.primary{background:var(--accent);color:var(--on-accent)} .btn.primary:hover{background:var(--accent-hover)}
  .btn.ghost{background:transparent;color:var(--text);box-shadow:inset 0 0 0 1px var(--line)} .btn.ghost:hover{background:var(--recessed)}

  /* hero */
  .hero{padding:96px 0 32px}
  .hero h1{font-size:56px;max-width:16ch;margin:20px 0} @media(max-width:640px){.hero h1{font-size:40px}}
  .lead{font-size:18px;line-height:1.5;color:var(--text-muted);max-width:60ch;margin:0 0 32px}
  .cta-row{display:flex;gap:12px;flex-wrap:wrap}

  /* cards */
  .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px} @media(max-width:860px){.grid-3{grid-template-columns:1fr}}
  .card{background:var(--elevated);border:1px solid var(--line);border-radius:var(--radius-card);padding:28px}
  .card h3{font-size:20px;margin:0 0 10px} .card p{font-size:15px;line-height:1.55;color:var(--text-muted);margin:0}
  .lead-h{font-size:40px;margin:8px 0 40px} @media(max-width:860px){.lead-h{font-size:30px}}

  /* code tabs */
  .tablist{display:flex;gap:4px;margin-bottom:-1px}
  .tab{font-family:var(--font-sans);font-size:14px;font-weight:500;padding:10px 16px;border:0;background:transparent;
    color:var(--text-muted);border-radius:10px 10px 0 0;cursor:pointer}
  .tab.on{background:#1A1A1A;color:#F0E3DE}
  pre.panel{display:none;margin:0;background:#1A1A1A;color:#F0E3DE;font-family:var(--font-mono);font-size:13px;
    line-height:1.6;padding:20px;border-radius:0 12px 12px 12px;overflow:auto}
  pre.panel.on{display:block}

  /* cta band + footer */
  .cta-band{background:var(--accent);color:#fff;border-radius:24px;padding:80px 32px;text-align:center;max-width:1480px;margin:0 auto}
  .cta-band h2{font-size:56px;color:#fff;margin:0 0 16px} @media(max-width:640px){.cta-band h2{font-size:36px}}
  .cta-band p{font-size:18px;opacity:.9;max-width:56ch;margin:0 auto 32px}
  .cta-band .row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
  .cta-band .btn.primary{background:#fff;color:var(--accent)} .cta-band .btn.ghost{box-shadow:inset 0 0 0 1px rgba(255,255,255,.5);color:#fff}
  footer{background:var(--recessed);border-top:1px solid var(--line);margin-top:48px}
  .foot{max-width:1480px;margin:0 auto;padding:64px 24px 32px}
  .foot-cols{display:flex;gap:64px;flex-wrap:wrap;margin-bottom:48px}
  .foot-col{display:flex;flex-direction:column;gap:10px;min-width:160px}
  .foot-col h5{font-size:13px;font-weight:500;margin:0 0 4px} .foot-col a{font-size:14px;color:var(--text-muted);text-decoration:none}
  .legal{display:flex;gap:24px;padding-top:24px;border-top:1px solid var(--line);font-size:13px;color:var(--text-subtle)}
</style>
</head>
<body>
  <header class="nav"><div class="nav-inner">
    <a class="logo" href="/">Cloudflare</a>
    <nav class="nav-links"><a href="#">Products</a><a href="#">Solutions</a><a href="#">Developers</a><a href="#">Pricing</a></nav>
    <div style="display:flex;gap:8px"><a class="btn ghost sm" href="#">Log in</a><a class="btn primary sm" href="#">Sign up</a></div>
  </div></header>

  <main class="container">
    <!-- HERO -->
    <section class="hero">
      <div class="eyebrow">// AI · Workers AI</div>
      <h1>Run inference on the network, not in a data center.</h1>
      <p class="lead">Serverless GPU inference in 330+ cities. 50+ open models, one binding, pay per request. No cold starts, no infra to manage.</p>
      <div class="cta-row"><a class="btn primary" href="#">Get started</a><a class="btn ghost" href="#">Read the docs</a></div>
    </section>

    <!-- BENEFITS -->
    <section>
      <div class="eyebrow">// why it's different</div>
      <h2 class="lead-h">Inference where your users are</h2>
      <div class="grid-3">
        <article class="card"><h3>Global by default</h3><p>Every request runs in the nearest of 330+ cities — no regions to pick.</p></article>
        <article class="card"><h3>One binding</h3><p>Call any model from a Worker with a single line. REST and agent tools too.</p></article>
        <article class="card"><h3>Pay per request</h3><p>No idle GPU bills. Scale to zero and back instantly.</p></article>
      </div>
    </section>

    <!-- CODE -->
    <section>
      <div class="eyebrow">// for developers</div>
      <h2 class="lead-h">Three lines to production</h2>
      <div data-tabs>
        <div class="tablist" role="tablist">
          <button class="tab on" data-tab="0">Workers Binding</button>
          <button class="tab" data-tab="1">REST API</button>
          <button class="tab" data-tab="2">Agent tool</button>
        </div>
        <pre class="panel on" data-panel="0"><code>export default {
  async fetch(req, env) {
    const r = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
      prompt: "What is Cloudflare Workers AI?"
    });
    return Response.json(r);
  }
};</code></pre>
        <pre class="panel" data-panel="1"><code>curl https://api.cloudflare.com/client/v4/accounts/$ID/ai/run/@cf/meta/llama-3.1-8b-instruct \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"prompt":"What is Cloudflare Workers AI?"}'</code></pre>
        <pre class="panel" data-panel="2"><code>import { Agent } from "agents";
class MyAgent extends Agent {
  async onMessage(m) {
    return this.env.AI.run("@cf/meta/llama-3.1-8b-instruct", { prompt: m.text });
  }
}</code></pre>
      </div>
    </section>

    <!-- CTA -->
    <section style="padding:0">
      <div class="cta-band">
        <h2>Build without boundaries</h2>
        <p>Start free. Scale on the network that runs in 330+ cities.</p>
        <div class="row"><a class="btn primary" href="#">Sign up</a><a class="btn ghost" href="#">Contact sales</a></div>
      </div>
    </section>
  </main>

  <footer><div class="foot">
    <div class="foot-cols">
      <div class="foot-col"><h5>Products</h5><a href="#">Workers</a><a href="#">Workers AI</a><a href="#">R2</a></div>
      <div class="foot-col"><h5>Solutions</h5><a href="#">AI</a><a href="#">SASE</a><a href="#">Dev platform</a></div>
      <div class="foot-col"><h5>Resources</h5><a href="#">Docs</a><a href="#">Blog</a><a href="#">Community</a></div>
    </div>
    <div class="legal"><span>© Cloudflare, Inc.</span><a href="#" style="color:inherit;text-decoration:none">Privacy</a><a href="#" style="color:inherit;text-decoration:none">Terms</a></div>
  </div></footer>

  <script>
    document.querySelectorAll('[data-tabs]').forEach(t=>{
      const tabs=t.querySelectorAll('.tab'),p=t.querySelectorAll('.panel');
      tabs.forEach(tab=>tab.addEventListener('click',()=>{
        tabs.forEach(x=>x.classList.remove('on')); p.forEach(x=>x.classList.remove('on'));
        tab.classList.add('on'); t.querySelector('[data-panel="'+tab.dataset.tab+'"]').classList.add('on');
      }));
    });
  </script>
</body>
</html>
```

---

## Template B — Astro + React + Tailwind v4

The structure the live product pages use. Astro for static shell + islands, React for interactive bits (code tabs, ReactFlow), Tailwind v4 for tokens-as-utilities.

### `src/styles/global.css`
```css
@import "tailwindcss";

@theme {
  --color-canvas:#fff; --color-elevated:#fafafa; --color-recessed:#f5f5f5;
  --color-text:#262626; --color-muted:#666; --color-line:rgba(23,23,23,.10);
  --color-accent:#ff5e1f; --color-accent-hover:#ff7038;
  --color-ai:#00bd7d; --color-compute:#0a95ff; --color-storage:#ee0ddb;
  --color-media:#9616ff; --color-security:#ff5b66; --color-sase:#2dd4bf;
  --radius-card:16px;
  --font-sans:"FT Kunst Grotesk",system-ui,sans-serif;
  --font-mono:"Apercu Mono Pro",ui-monospace,monospace;
}

:root{ color-scheme: light dark; }
@media (prefers-color-scheme: dark){
  :root{ --color-canvas:#0F0F0F; --color-elevated:#171717; --color-recessed:#1A1A1A;
    --color-text:#F0E3DE; --color-muted:#9A9390; --color-line:rgba(240,227,222,.13); --color-accent:#FF6A2C; }
}
body{ @apply bg-canvas text-text font-sans antialiased; font-weight:400; }
h1,h2,h3{ font-weight:500; line-height:1; letter-spacing:-.025em; text-wrap:balance; }
```

### `src/layouts/Product.astro`
```astro
---
import "../styles/global.css";
const { title } = Astro.props;
---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title}</title>
  </head>
  <body>
    <slot name="nav" />
    <main class="mx-auto max-w-[1200px] px-6 flex flex-col gap-12 lg:gap-16 xl:gap-20">
      <slot />
    </main>
    <slot name="footer" />
  </body>
</html>
```

### `src/pages/products/workers-ai.astro`
```astro
---
import Product from "../../layouts/Product.astro";
import { CodeTabs } from "../../components/CodeTabs.tsx";   // 'client:visible' island
---
<Product title="Workers AI — Cloudflare">
  <!-- HERO -->
  <section class="pt-24 pb-8">
    <p class="font-mono text-[13px] text-text/50 mb-5">// AI · Workers AI</p>
    <h1 class="text-[56px] max-sm:text-[40px] max-w-[16ch] mb-5">Run inference on the network, not in a data center.</h1>
    <p class="text-lg leading-relaxed text-muted max-w-[60ch] mb-8">
      Serverless GPU inference in 330+ cities. 50+ open models, one binding, pay per request.
    </p>
    <div class="flex flex-wrap gap-3">
      <a class="inline-flex items-center rounded-full bg-accent text-white font-medium px-6 py-3 hover:bg-accent-hover" href="#">Get started</a>
      <a class="inline-flex items-center rounded-full ring-1 ring-inset ring-line text-text font-medium px-6 py-3 hover:bg-recessed" href="#">Read the docs</a>
    </div>
  </section>

  <!-- BENEFITS -->
  <section>
    <p class="font-mono text-[13px] text-text/50">// why it's different</p>
    <h2 class="text-[40px] max-md:text-[30px] mt-2 mb-10">Inference where your users are</h2>
    <div class="grid grid-cols-3 max-md:grid-cols-1 gap-5">
      <article class="bg-elevated border border-line rounded-card p-7">
        <h3 class="text-xl mb-2.5">Global by default</h3>
        <p class="text-[15px] leading-relaxed text-muted">Every request runs in the nearest of 330+ cities.</p>
      </article>
      <article class="bg-elevated border border-line rounded-card p-7">
        <h3 class="text-xl mb-2.5">One binding</h3>
        <p class="text-[15px] leading-relaxed text-muted">Call any model from a Worker with a single line.</p>
      </article>
      <article class="bg-elevated border border-line rounded-card p-7">
        <h3 class="text-xl mb-2.5">Pay per request</h3>
        <p class="text-[15px] leading-relaxed text-muted">No idle GPU bills. Scale to zero and back instantly.</p>
      </article>
    </div>
  </section>

  <!-- CODE (React island) -->
  <section>
    <p class="font-mono text-[13px] text-text/50">// for developers</p>
    <h2 class="text-[40px] max-md:text-[30px] mt-2 mb-7">Three lines to production</h2>
    <CodeTabs client:visible tabs={[
      { label: "Workers Binding", code: `await env.AI.run("@cf/meta/llama-3.1-8b-instruct", { prompt });` },
      { label: "REST API", code: `curl .../ai/run/@cf/meta/llama-3.1-8b-instruct -d '{"prompt":"..."}'` },
      { label: "Agent tool", code: `this.env.AI.run("@cf/meta/llama-3.1-8b-instruct", { prompt });` },
    ]} />
  </section>

  <!-- CTA -->
  <section>
    <div class="bg-accent text-white rounded-3xl py-20 px-8 text-center">
      <h2 class="text-[56px] max-sm:text-[36px] text-white mb-4">Build without boundaries</h2>
      <p class="text-lg opacity-90 max-w-[56ch] mx-auto mb-8">Start free. Scale on the network that runs in 330+ cities.</p>
      <div class="flex justify-center gap-3 flex-wrap">
        <a class="rounded-full bg-white text-accent font-medium px-6 py-3" href="#">Sign up</a>
        <a class="rounded-full ring-1 ring-inset ring-white/50 text-white font-medium px-6 py-3" href="#">Contact sales</a>
      </div>
    </div>
  </section>
</Product>
```

The `CodeTabs.tsx` island is the React component from [components.md](./components.md) (`KUMO-CODE-TABS`).

---

## Customizing per category

Swap the hero eyebrow and any category tint to match the product:

| Product area | Eyebrow | Category token |
|---|---|---|
| Workers / Workflows | `// Compute · {Product}` | `--cat-compute` `#0A95FF` |
| Workers AI / Agents | `// AI · {Product}` | `--cat-ai` `#00BD7D` |
| R2 / KV / D1 | `// Storage · {Product}` | `--cat-storage` `#EE0DDB` |
| Images / Stream | `// Media · {Product}` | `--cat-media` `#9616FF` |
| WAF / DDoS | `// Security · {Product}` | `--cat-security` `#FF5B66` |
| Access / Gateway | `// SASE · {Product}` | `--cat-sase` `#2DD4BF` |

The **accent stays `#FF5E1F`** for all buttons/CTAs regardless of category — category tokens only tint tags, diagram nodes, and small accents.
