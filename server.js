import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3456;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, 'public');
const ROOT_INDEX = path.join(__dirname, 'index.html');

// In-memory local preview parity store for /api/buttons and /b/:id.js
const localButtons = new Map();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > 700 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || `localhost:${PORT}`}`);
  const { pathname, origin } = urlObj;

  if (pathname === '/healthz') {
    sendJson(res, 200, { status: 'ok', storage: 'local-memory' });
    return;
  }

  if (req.method === 'GET' && pathname.startsWith('/b/')) {
    const id = pathname.slice(3).replace(/\.js$/i, '');
    const record = localButtons.get(id);
    if (!record) {
      res.writeHead(404, { 'Content-Type': 'application/javascript; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
      res.end(`// Floater button "${id}" not found\n`);
      return;
    }
    res.writeHead(200, {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=60',
    });
    res.end(record.script);
    return;
  }

  if (req.method === 'GET' && pathname.startsWith('/api/buttons/')) {
    const id = pathname.slice('/api/buttons/'.length).replace(/\.json$/i, '');
    const record = localButtons.get(id);
    if (!record) {
      sendJson(res, 404, { error: 'Button not found' });
      return;
    }
    const scriptUrl = `${origin}/b/${record.id}.js`;
    sendJson(res, 200, {
      id: record.id,
      config: record.config,
      bytes: record.bytes,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      scriptUrl,
      embedTag: `<script src="${scriptUrl}" defer></script>`,
      editUrl: `${origin}/?id=${encodeURIComponent(record.id)}`,
    });
    return;
  }

  if (req.method === 'POST' && pathname === '/api/buttons') {
    try {
      const body = await readJsonBody(req);
      const script = typeof body.script === 'string' ? body.script : '';
      if (!script.trim()) {
        sendJson(res, 400, { error: 'Missing script payload' });
        return;
      }
      const id = (typeof body.id === 'string' ? body.id.trim().replace(/[^a-zA-Z0-9_-]/g, '') : '') || crypto.randomBytes(5).toString('hex');
      const existing = localButtons.get(id);
      const now = new Date().toISOString();
      let editToken = typeof body.editToken === 'string' ? body.editToken : '';
      if (existing) {
        if (!editToken || editToken !== existing.editToken) {
          sendJson(res, 409, { error: `ID "${id}" already exists. Click "New ID" to publish under a fresh link.` });
          return;
        }
      } else {
        editToken = crypto.randomUUID();
      }
      const bytes = Buffer.byteLength(script, 'utf8');
      localButtons.set(id, {
        id,
        script,
        config: body.config || {},
        bytes,
        createdAt: existing ? existing.createdAt : now,
        updatedAt: now,
        editToken,
      });
      const scriptUrl = `${origin}/b/${id}.js`;
      sendJson(res, existing ? 200 : 201, {
        id,
        updated: Boolean(existing),
        scriptUrl,
        embedTag: `<script src="${scriptUrl}" defer></script>`,
        editUrl: `${origin}/?id=${encodeURIComponent(id)}`,
        editToken,
        bytes,
        createdAt: existing ? existing.createdAt : now,
        updatedAt: now,
      });
    } catch {
      sendJson(res, 400, { error: 'Invalid request body' });
    }
    return;
  }

  let safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  if (safePath === '/docs' || safePath === '/docs/') {
    safePath = '/docs.html';
  }
  if (safePath === '/' || safePath === '') {
    fs.readFile(ROOT_INDEX, (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Internal Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
      res.end(data);
    });
    return;
  }

  let filePath = path.join(PUBLIC_DIR, safePath);
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      filePath = ROOT_INDEX;
    }
    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Internal Server Error');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
      });
      res.end(data);
    });
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Floater Studio running at http://localhost:${PORT}`);
});
