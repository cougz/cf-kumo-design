/**
 * Lightweight MCP (Model Context Protocol) server for cf-kumo-design.
 *
 * Implements the Streamable-HTTP transport with plain JSON responses
 * (no SSE, no SDK dependency) so it runs anywhere on Workers.
 *
 * Tools:
 *   - get_kumo_tokens()                -> the full Kumo token reference (tokens.md)
 *   - get_kumo_component({ name })     -> one KUMO-* component snippet
 *   - get_kumo_template({ type })      -> a full page template ("html" | "astro")
 *
 * All content is read from the static assets (content/*.md) at request time,
 * so the MCP server and the website never drift.
 */

export interface Env {
  ASSETS: Fetcher;
}

const PROTOCOL_VERSION = '2025-06-18';
const SERVER_INFO = { name: 'cf-kumo-design', version: '1.0.0' };

const COMPONENT_IDS = [
  'KUMO-BTN', 'KUMO-HERO', 'KUMO-SECTION', 'KUMO-CODE-TABS', 'KUMO-DIAGRAM',
  'KUMO-PRICING', 'KUMO-RELATED', 'KUMO-CTA', 'KUMO-NAV', 'KUMO-FOOTER',
  'KUMO-CARD', 'KUMO-TAG',
];

const TOOLS = [
  {
    name: 'get_kumo_tokens',
    description:
      'Return the complete current Cloudflare "Kumo" design token reference (colors as OKLCH + hex, typography, spacing, radius, shadows, animation, light-dark() usage). White canvas #FFFFFF, accent #FF5E1F, text #262626. Use this instead of guessing Cloudflare colors. Never use legacy cream tokens (#FF4801, #FFFBF5, #521000).',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'get_kumo_component',
    description:
      'Return one Kumo component snippet (vanilla HTML/CSS and React+Tailwind) by id. Components are for cloudflare.com/products/* pages.',
    inputSchema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          enum: COMPONENT_IDS,
          description: 'Component id, e.g. KUMO-HERO, KUMO-BTN, KUMO-CODE-TABS.',
        },
      },
      required: ['name'],
      additionalProperties: false,
    },
  },
  {
    name: 'get_kumo_template',
    description:
      'Return a full working Kumo product-page template. type="html" for a single-file no-build page; type="astro" for the Astro + React + Tailwind v4 structure used by live cloudflare.com/products/* pages.',
    inputSchema: {
      type: 'object',
      properties: {
        type: { type: 'string', enum: ['html', 'astro'], description: 'Template flavour.' },
      },
      required: ['type'],
      additionalProperties: false,
    },
  },
];

async function readMd(env: Env, origin: string, file: string): Promise<string> {
  const res = await env.ASSETS.fetch(new Request(new URL(`/${file}`, origin)));
  if (!res.ok) throw new Error(`asset ${file} -> ${res.status}`);
  return res.text();
}

/** Slice a markdown section that starts at a given "## <heading>" until the next "## " or "---". */
function sliceSection(md: string, headingStartsWith: string): string | null {
  const lines = md.split('\n');
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('## ') && lines[i].includes(headingStartsWith)) {
      start = i;
      break;
    }
  }
  if (start === -1) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (lines[i].startsWith('## ')) { end = i; break; }
  }
  return lines.slice(start, end).join('\n').trim();
}

async function callTool(name: string, args: Record<string, unknown>, env: Env, origin: string): Promise<string> {
  switch (name) {
    case 'get_kumo_tokens':
      return readMd(env, origin, 'tokens.md');

    case 'get_kumo_component': {
      const id = String(args?.name ?? '').toUpperCase();
      if (!COMPONENT_IDS.includes(id)) {
        throw new Error(`unknown component "${id}". Valid: ${COMPONENT_IDS.join(', ')}`);
      }
      const md = await readMd(env, origin, 'components.md');
      const section = sliceSection(md, id);
      if (!section) throw new Error(`component "${id}" not found in components.md`);
      return section;
    }

    case 'get_kumo_template': {
      const type = String(args?.type ?? 'html').toLowerCase();
      const md = await readMd(env, origin, 'templates.md');
      const heading = type === 'astro' ? 'Template B' : 'Template A';
      const section = sliceSection(md, heading);
      if (!section) throw new Error(`template "${type}" not found`);
      return section;
    }

    default:
      throw new Error(`unknown tool "${name}"`);
  }
}

function rpc(id: unknown, result: unknown) {
  return { jsonrpc: '2.0', id, result };
}
function rpcError(id: unknown, code: number, message: string) {
  return { jsonrpc: '2.0', id, error: { code, message } };
}

/** Handle an MCP request (Streamable HTTP, JSON responses). */
export async function handleMcp(request: Request, env: Env): Promise<Response> {
  const origin = new URL(request.url).origin;
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Mcp-Session-Id, Mcp-Protocol-Version',
  };

  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

  if (request.method === 'GET') {
    return Response.json(
      { server: SERVER_INFO, protocolVersion: PROTOCOL_VERSION, tools: TOOLS.map((t) => t.name),
        transport: 'streamable-http (json)', usage: 'POST JSON-RPC 2.0 to this endpoint' },
      { headers: cors },
    );
  }

  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405, headers: cors });
  }

  let body: any;
  try {
    body = await request.json();
  } catch {
    return Response.json(rpcError(null, -32700, 'Parse error'), { status: 400, headers: cors });
  }

  const handleOne = async (msg: any) => {
    const { id, method, params } = msg ?? {};
    // Notifications (no id) get no response body.
    if (id === undefined || id === null) {
      return null;
    }
    try {
      switch (method) {
        case 'initialize':
          return rpc(id, {
            protocolVersion: PROTOCOL_VERSION,
            capabilities: { tools: { listChanged: false } },
            serverInfo: SERVER_INFO,
            instructions:
              'Kumo is the CURRENT Cloudflare product-page design system: white canvas #FFFFFF, accent #FF5E1F, text #262626, FT Kunst Grotesk, light-dark() theming. Never use legacy cream tokens (#FF4801, #FFFBF5, #521000).',
          });
        case 'ping':
          return rpc(id, {});
        case 'tools/list':
          return rpc(id, { tools: TOOLS });
        case 'tools/call': {
          const text = await callTool(params?.name, params?.arguments ?? {}, env, origin);
          return rpc(id, { content: [{ type: 'text', text }], isError: false });
        }
        default:
          return rpcError(id, -32601, `Method not found: ${method}`);
      }
    } catch (e: any) {
      return rpcError(id, -32603, e?.message ?? 'Internal error');
    }
  };

  if (Array.isArray(body)) {
    const out = (await Promise.all(body.map(handleOne))).filter((x) => x !== null);
    return Response.json(out, { headers: cors });
  }

  const res = await handleOne(body);
  if (res === null) return new Response(null, { status: 202, headers: cors });
  return Response.json(res, { headers: cors });
}

export { TOOLS, COMPONENT_IDS };
