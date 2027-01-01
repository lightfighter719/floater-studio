export interface Env {
  FLOATER_KV: KVNamespace;
  ASSETS?: Fetcher;
}

interface StoredButtonMeta {
  id: string;
  config: Record<string, unknown>;
  bytes: number;
  createdAt: string;
  updatedAt: string;
  editTokenHash: string;
}

const MAX_SCRIPT_BYTES = 512 * 1024;
const MAX_CONFIG_BYTES = 128 * 1024;
const ID_REGEX = /^[a-zA-Z0-9_-]{3,48}$/;

function jsonResponse(data: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function generateSecureSlug(length = 10): string {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < length; i++) {
    out += alphabet[bytes[i] % alphabet.length];
  }
  return out;
}

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function corsHeaders(): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    if (request.method === 'OPTIONS' && (pathname.startsWith('/api/') || pathname.startsWith('/b/'))) {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    if (pathname === '/healthz') {
      return jsonResponse({ status: 'ok', storage: 'kv' });
    }

    // Permanent Hosted Button Script: GET/HEAD /b/<id>.js (or /b/<id>)
    if ((request.method === 'GET' || request.method === 'HEAD') && pathname.startsWith('/b/')) {
      const raw = pathname.slice(3).replace(/\.js$/i, '');
      if (!ID_REGEX.test(raw)) {
        return new Response('// Invalid floater.js widget ID\n', {
          status: 400,
          headers: {
            'Content-Type': 'application/javascript; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
          },
        });
      }

      const cache = caches.default;
      const cacheKey = new Request(`${url.origin}/b/${raw}.js`, { method: 'GET' });
      const cached = await cache.match(cacheKey);
      if (cached) {
        console.log(JSON.stringify({ event: 'embed_cache_hit', id: raw }));
        return request.method === 'HEAD'
          ? new Response(null, { status: cached.status, headers: cached.headers })
          : cached;
      }

      const script = await env.FLOATER_KV.get(`script:${raw}`, 'text');
      if (!script) {
        console.log(JSON.stringify({ event: 'embed_miss', id: raw }));
        return new Response(`// floater.js widget "${raw}" not found\n`, {
          status: 404,
          headers: {
            'Content-Type': 'application/javascript; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'no-cache',
          },
        });
      }

      console.log(JSON.stringify({ event: 'embed_kv_hit', id: raw }));
      const response = new Response(script, {
        status: 200,
        headers: {
          'Content-Type': 'application/javascript; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'Cross-Origin-Resource-Policy': 'cross-origin',
          'Cache-Control': 'public, max-age=300, s-maxage=86400, stale-while-revalidate=86400',
          'X-Floater-Id': raw,
        },
      });

      ctx.waitUntil(cache.put(cacheKey, response.clone()));
      return request.method === 'HEAD'
        ? new Response(null, { status: 200, headers: response.headers })
        : response;
    }

    // Load saved button config: GET /api/buttons/<id>
    if (request.method === 'GET' && pathname.startsWith('/api/buttons/')) {
      const id = pathname.slice('/api/buttons/'.length).replace(/\.json$/i, '');
      if (!ID_REGEX.test(id)) {
        return jsonResponse({ error: 'Invalid button ID' }, 400, corsHeaders());
      }

      const meta = await env.FLOATER_KV.get<StoredButtonMeta>(`meta:${id}`, 'json');
      if (!meta) {
        return jsonResponse({ error: 'Button not found' }, 404, corsHeaders());
      }

      const origin = url.origin;
      const scriptUrl = `${origin}/b/${meta.id}.js`;
      return jsonResponse(
        {
          id: meta.id,
          config: meta.config,
          bytes: meta.bytes,
          createdAt: meta.createdAt,
          updatedAt: meta.updatedAt,
          scriptUrl,
          embedTag: `<script src="${scriptUrl}" defer></script>`,
          editUrl: `${origin}/?id=${encodeURIComponent(meta.id)}`,
        },
        200,
        corsHeaders()
      );
    }

    // Publish or update a permanent button in KV: POST /api/buttons
    if (request.method === 'POST' && pathname === '/api/buttons') {
      try {
        const body = (await request.json()) as {
          id?: string;
          script?: string;
          config?: Record<string, unknown>;
          editToken?: string;
        };

        const script = typeof body.script === 'string' ? body.script : '';
        if (!script.trim()) {
          return jsonResponse({ error: 'Missing script payload' }, 400, corsHeaders());
        }

        const scriptBytes = new TextEncoder().encode(script).byteLength;
        if (scriptBytes > MAX_SCRIPT_BYTES) {
          return jsonResponse(
            { error: `Script exceeds maximum size (${Math.round(MAX_SCRIPT_BYTES / 1024)} KB). Try a smaller image or URL.` },
            413,
            corsHeaders()
          );
        }

        const config = body.config && typeof body.config === 'object' ? body.config : {};
        const configBytes = new TextEncoder().encode(JSON.stringify(config)).byteLength;
        if (configBytes > MAX_CONFIG_BYTES) {
          return jsonResponse({ error: 'Button configuration payload is too large' }, 413, corsHeaders());
        }

        let requestedId = typeof body.id === 'string' ? body.id.trim().replace(/[^a-zA-Z0-9_-]/g, '') : '';
        if (requestedId && !ID_REGEX.test(requestedId)) {
          return jsonResponse(
            { error: 'Button ID must be 3–48 characters (letters, numbers, hyphens, underscores)' },
            400,
            corsHeaders()
          );
        }
        if (!requestedId) {
          requestedId = generateSecureSlug(10);
        }

        const existingMeta = await env.FLOATER_KV.get<StoredButtonMeta>(`meta:${requestedId}`, 'json');
        const now = new Date().toISOString();
        let editToken = typeof body.editToken === 'string' ? body.editToken.trim() : '';
        let editTokenHash = '';
        let createdAt = now;
        let updatedExisting = false;

        if (existingMeta) {
          if (!editToken) {
            return jsonResponse(
              {
                error: `ID "${requestedId}" is already published. Generate a new ID or update from the browser that published it.`,
                code: 'ID_TAKEN',
              },
              409,
              corsHeaders()
            );
          }
          const suppliedHash = await sha256Hex(editToken);
          if (!timingSafeEqualHex(suppliedHash, existingMeta.editTokenHash)) {
            return jsonResponse(
              {
                error: `ID "${requestedId}" is owned by another edit token. Click "New ID" to publish under a fresh permanent link.`,
                code: 'INVALID_EDIT_TOKEN',
              },
              403,
              corsHeaders()
            );
          }
          editTokenHash = existingMeta.editTokenHash;
          createdAt = existingMeta.createdAt;
          updatedExisting = true;
        } else {
          editToken = crypto.randomUUID();
          editTokenHash = await sha256Hex(editToken);
        }

        const nextMeta: StoredButtonMeta = {
          id: requestedId,
          config,
          bytes: scriptBytes,
          createdAt,
          updatedAt: now,
          editTokenHash,
        };

        await Promise.all([
          env.FLOATER_KV.put(`script:${requestedId}`, script),
          env.FLOATER_KV.put(`meta:${requestedId}`, JSON.stringify(nextMeta)),
        ]);

        const origin = url.origin;
        const scriptUrl = `${origin}/b/${requestedId}.js`;
        ctx.waitUntil(caches.default.delete(new Request(scriptUrl, { method: 'GET' })));

        console.log(
          JSON.stringify({
            event: updatedExisting ? 'button_updated' : 'button_published',
            id: requestedId,
            bytes: scriptBytes,
          })
        );

        return jsonResponse(
          {
            id: requestedId,
            updated: updatedExisting,
            scriptUrl,
            embedTag: `<script src="${scriptUrl}" defer></script>`,
            editUrl: `${origin}/?id=${encodeURIComponent(requestedId)}`,
            editToken,
            bytes: scriptBytes,
            createdAt,
            updatedAt: now,
          },
          updatedExisting ? 200 : 201,
          corsHeaders()
        );
      } catch (err) {
        console.error(
          JSON.stringify({
            event: 'publish_error',
            error: err instanceof Error ? err.message : String(err),
          })
        );
        return jsonResponse({ error: 'Failed to save button to KV' }, 500, corsHeaders());
      }
    }

    // Fallback to static assets binding if invoked directly
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  },
} satisfies ExportedHandler<Env>;
