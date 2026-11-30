// Adapts the Vercel-style (req, res) handlers in /api to Cloudflare Pages Functions.
export async function run(handler, context) {
  const { request, env } = context;
  if (typeof process !== 'undefined' && process.env) Object.assign(process.env, env);
  const ct = request.headers.get('content-type') || '';
  const text = request.method === 'GET' || request.method === 'HEAD' ? '' : await request.text();
  let body = text;
  if (ct.includes('json')) { try { body = JSON.parse(text); } catch { body = undefined; } }
  const req = { method: request.method, body, headers: Object.fromEntries(request.headers), url: request.url };
  let status = 200;
  const headers = new Headers();
  let out;
  const res = {
    status(c) { status = c; return res; },
    setHeader(k, v) { headers.set(k, v); return res; },
    json(o) { headers.set('content-type', 'application/json'); out = new Response(JSON.stringify(o), { status, headers }); return out; },
    send(s) { out = new Response(s, { status, headers }); return out; },
    end(s) { out = new Response(s || null, { status, headers }); return out; },
  };
  const r = await handler(req, res);
  return out || r || new Response(null, { status });
}
