<p align="center">
  <a href="https://fstudio.jessejesse.com">
    <img src="./public/og-card.png" alt="floater.js v3.2.0 by JesseRoper — Zero-dependency floating widget library and visual studio" width="840" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/lightfighter719/floater-studio/actions/workflows/deploy.yml"><img src="https://github.com/lightfighter719/floater-studio/actions/workflows/deploy.yml/badge.svg" alt="Deploy to Cloudflare Workers" /></a>
  <a href="https://www.npmjs.com/package/floater-js"><img src="https://img.shields.io/npm/v/floater-js?color=ff4d1a&label=npm" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/floater-js"><img src="https://img.shields.io/npm/dm/floater-js?color=371a94&label=downloads" alt="npm downloads" /></a>
  <a href="https://cdn.jsdelivr.net/npm/floater-js@3.2.0"><img src="https://img.shields.io/badge/CDN-jsDelivr-22c55e" alt="jsDelivr CDN" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a>
</p>

<p align="center">
  <a href="https://fstudio.jessejesse.com"><strong>Live Visual Studio</strong></a> ·
  <a href="https://fstudio.jessejesse.com/docs"><strong>Interactive Docs &amp; Playground</strong></a> ·
  <a href="https://www.npmjs.com/package/floater-js"><strong>npm Package</strong></a> ·
  <a href="./docs/FLOATER_JS.md"><strong>Architecture Guide</strong></a>
</p>

---

## Quick Start

### 1. Run the Zero-Dependency CLI

```bash
# Interactive wizard (generates ready-to-open floater-test.html + CDN tag)
npx floater-js

# Instant zero-prompt generation or copyable 1-line <script> tag
npx floater-js --yes
npx floater-js --tag | pbcopy

# Full custom one-liner
npx floater-js --url https://fstudio.jessejesse.com/docs --tooltip "JesseJesse.com" --corner bottom-left --bg "#371a94" --idle float --yes
```

Run `npx floater-js --help` for all flags (`--url`, `--tooltip`, `--corner`, `--size`, `--bg`, `--color`, `--idle`, `--image`, `--action`, `--out`, `--yes`, `--tag`).

### 2. Drop-In 1-Line Global CDN (Zero Build)

Auto-mounts immediately with the official Floater.JS vector emblem, drag-and-drop, tooltip, long-press rumble, and modal:

```html
<script src="https://cdn.jsdelivr.net/npm/floater-js@3.2.0" defer></script>
```

Customize directly via HTML `data-*` attributes:

```html
<script
  src="https://cdn.jsdelivr.net/npm/floater-js@3.2.0"
  data-url="https://fstudio.jessejesse.com/docs"
  data-tooltip="JesseJesse.com"
  data-tooltip-bg="#371a94"
  data-tooltip-color="#ffffff"
  data-corner="bottom-right"
  data-size="60"
  data-idle="float"
  defer
></script>
```

### 3. Install via npm (ESM, CommonJS, TypeScript & React)

```bash
npm i floater-js
```

```ts
import Floater from 'floater-js';
import { FloaterLogo } from 'floater-js/logo';

const widget = Floater.create({
  id: 'my-widget',
  url: 'https://fstudio.jessejesse.com/docs',
  tooltip: 'JesseJesse.com',
  tooltipBg: '#371a94',
  tooltipColor: '#ffffff',
  corner: 'bottom-right',
  size: 60,
  draggable: true,
  longPress: true,
  vibrate: true,
  idleAnimation: 'float',
});

widget.on('open', (e) => console.log('Opened:', e.url));
```

---

## Highlights

- **Standalone `floater-js` v3.2.0 Library** (`9 kB` gzipped, zero dependencies): Programmatic `Floater.create(options)` API, instance controller methods, lifecycle events, TypeScript types (`index.d.ts`), dual CJS/ESM exports, React `FloaterLogo` component, and 1-line CDN auto-mount.
- **Collision-Free Scoped CSS**: Every widget isolates its styles under `.btn-<id>-*` so unlimited instances coexist cleanly on any website.
- **Visual Studio (`fstudio.jessejesse.com`)**:
  - **5 Starter Presets**: Classic, Emblem, Portal, Support, and Direct Link.
  - **Artwork Modes**: Image URL, drag-and-drop Base64 upload, 9 built-in SVG icons (including the official Floater.JS emblem), or Text / Emoji.
  - **Surface & Behavior Controls**: Size, corner radius, Tooltip Background / Text / Opacity, drop shadows, border ring, corner anchors, iframe popup modal or direct link, viewport-clamped drag-and-drop, long-press rumble + mobile haptic vibration, and idle micro-motion.
  - **Live Interactive Sandbox**: Desktop / Mobile frame switcher across Dark, Light, and Editorial mock sites.
- **Permanent Global Edge Embeds (Cloudflare Workers KV)**:
  - Publish any design permanently under a custom slug (`https://fstudio.jessejesse.com/b/<id>.js`) with Cloudflare Edge Caching, CORS `*`, SHA-256 edit-token protection, `/?id=<slug>` reloading, and `/?cfg=...` shareable links.
- **Multi-Format Export Deck**: Permanent Embed, Zero-Build CDN Tag, `floater.js` (pretty or minified), `index.html`, `standalone.html`, live-synced `npm / React`, config `.json`, and a 5-file client-generated `.zip` bundle.

---

## CDN Mirrors & Distribution

| Channel | URL |
| --- | --- |
| **npm Registry** | [`https://www.npmjs.com/package/floater-js`](https://www.npmjs.com/package/floater-js) |
| **jsDelivr CDN** | `https://cdn.jsdelivr.net/npm/floater-js@3.2.0` |
| **unpkg CDN** | `https://unpkg.com/floater-js@3.2.0` |
| **Official Edge CDN** | `https://fstudio.jessejesse.com/floater.js` |
| **Official Vector Emblem** | `https://fstudio.jessejesse.com/logo.svg` |
| **Permanent KV Embeds** | `https://fstudio.jessejesse.com/b/<id>.js` |

---

## Local Development & Deployment

```bash
# 1. Install dependencies & start local studio (http://localhost:3456)
npm install
npm run dev

# 2. Build & deploy to Cloudflare Workers (auto-deployed on push to main)
npm run build
npm run deploy
```

Worker configuration lives in [`cloudflare.config.ts`](./cloudflare.config.ts) using [`@cloudflare/vite-plugin`](https://developers.cloudflare.com/workers/vite-plugin/), Workers Static Assets, `FLOATER_KV` binding, custom domain `fstudio.jessejesse.com`, and Workers Logs & Traces observability.

### Worker API Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` / `HEAD` | `/b/:id.js` | Serves a permanent hosted widget script from Cloudflare KV (`application/javascript`, CORS `*`, edge-cached). |
| `POST` | `/api/buttons` | Publishes a new button or updates an existing ID (requires matching SHA-256 `editToken`). |
| `GET` | `/api/buttons/:id` | Returns public button metadata and Studio configuration JSON for `/?id=:id` editing. |
| `GET` | `/healthz` | Health check (`{"status":"ok","storage":"kv"}`). |

---

## Project Structure

```text
├── index.html                        # Floater Studio UI entry (Vite root)
├── public/
│   ├── app.js                        # Live sandbox, code/CDN/React generators, ZIP builder & KV client
│   ├── styles.css                    # Studio obsidian & vermilion workbench stylesheet
│   ├── docs.html                     # Live interactive documentation & playground (/docs)
│   ├── floater.js                    # Official edge-served standalone floater.js v3.2.0 runtime
│   └── logo.svg                      # Official 180×180 Floater.JS vector emblem
├── packages/
│   └── floater-js/                   # Published npm package (npm i floater-js)
│       ├── package.json              # Dual CJS/ESM exports, CDN fields, TypeScript types
│       ├── floater.js                # UMD / CJS / browser runtime
│       ├── floater.mjs               # Native ESM wrapper
│       ├── FloaterLogo.jsx           # Official React SVG logo component
│       ├── index.d.ts                # TypeScript definitions
│       └── README.md                 # npmjs.com package landing page
├── src/
│   └── worker.ts                     # Cloudflare Worker API & KV permanent embed host
├── .github/workflows/
│   ├── deploy.yml                    # Auto-deploy Studio & Docs to Cloudflare Workers on main
│   └── release-npm.yml               # Publish packages/floater-js to npm with provenance
├── server.js                         # Local Node.js dev server (port 3456) with Worker API parity
├── cloudflare.config.ts              # Cloudflare cf CLI Worker, KV & custom domain config
├── vite.config.ts                    # Vite + @cloudflare/vite-plugin build config
└── docs/
    └── FLOATER_JS.md                 # Full library architecture & API guide
```

---
## License

[MIT](https://github.com/lightfighter719/floater-studio/blob/main/LICENSE) — Created by **JesseRoper**.
