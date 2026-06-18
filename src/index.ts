/**
 * cf-kumo-design Worker.
 *
 * Hono router in front of the static assets binding:
 *   GET  /                 -> SPA shell (index.html)
 *   GET  /api/md/:page     -> raw markdown for ONE page (powers context-aware copy + MCP)
 *   GET  /api/pages        -> list of available pages
 *   GET  /llms.txt         -> agent executive summary (text/plain)
 *   GET  /llms-full.txt    -> full Kumo-only dump (text/plain)
 *   ALL  /mcp              -> lightweight MCP server (JSON-RPC over HTTP)
 *   *                      -> static assets (markdown, fonts, etc.)
 */
import { Hono } from 'hono';
import { handleMcp } from '../mcp/src/mcp';

type Env = { ASSETS: Fetcher };

// Tab id -> served markdown filename. Single source of truth for the SPA + copy.
const PAGES: Record<string, string> = {
  tokens: 'tokens.md',
  components: 'components.md',
  patterns: 'patterns.md',
  templates: 'templates.md',
  prompting: 'prompting.md',
};

const app = new Hono<{ Bindings: Env }>();

const asset = (c: { env: Env; req: { raw: Request } }, path: string) =>
  c.env.ASSETS.fetch(new Request(new URL(path, c.req.raw.url), c.req.raw));

// --- Context-aware copy: exactly one file, never the bundle ---
app.get('/api/pages', (c) =>
  c.json({ pages: Object.keys(PAGES), version: 'kumo-tokens@2026.06' }),
);

app.get('/api/md/:page', async (c) => {
  const page = c.req.param('page').replace(/\.md$/, '');
  const file = PAGES[page];
  if (!file) return c.text(`Unknown page "${page}". Valid: ${Object.keys(PAGES).join(', ')}`, 404);
  const res = await asset(c, `/${file}`);
  if (!res.ok) return c.text('Not found', 404);
  return new Response(await res.text(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=300',
    },
  });
});

// --- Agent-ready plain-text endpoints ---
for (const f of ['llms.txt', 'llms-full.txt']) {
  app.get(`/${f}`, async (c) => {
    const res = await asset(c, `/${f}`);
    if (!res.ok) return c.text('Not found', 404);
    return new Response(await res.text(), {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=300',
      },
    });
  });
}

// --- MCP server ---
app.all('/mcp', (c) => handleMcp(c.req.raw, c.env));

// --- Everything else: static assets (SPA, raw .md, fonts) ---
app.get('*', (c) => c.env.ASSETS.fetch(c.req.raw));

export default app;
