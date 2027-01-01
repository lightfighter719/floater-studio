# floater.js — by JesseRoper

[![Deploy floater.js Studio to Cloudflare Workers](https://github.com/lightfighter719/floater-studio/actions/workflows/deploy.yml/badge.svg)](https://github.com/lightfighter719/floater-studio/actions/workflows/deploy.yml)

> Zero-dependency interactive floating widget library, global edge CDN, visual studio, and permanent Cloudflare KV embed host — created by **JesseRoper**.

**Live Studio:** [https://fstudio.jessejesse.com](https://fstudio.jessejesse.com)
**Interactive Docs:** [https://fstudio.jessejesse.com/docs](https://fstudio.jessejesse.com/docs)
**npm Library:** [`floater-js`](https://www.npmjs.com/package/floater-js) (`npm install floater-js`)
**Global CDN:** `https://cdn.jsdelivr.net/npm/floater-js@3.1.0` · `https://fstudio.jessejesse.com/floater.js`
**npm CLI:** [`floater-xyz`](https://www.npmjs.com/package/floater-xyz) (`npm i floater-xyz`)
**Full Library Docs:** [docs/FLOATER_JS.md](./docs/FLOATER_JS.md)

---

## Features

- **Complete Standalone `floater.js` v3.1.0 Library**: Programmatic `Floater.create(options)` API with controller methods, lifecycle events, TypeScript types (`packages/floater-js/index.d.ts`), dual CJS/ESM exports, React `FloaterLogo`, and 1-line CDN auto-mount.
- **Collision-Free Scoped CSS**: Every instance isolates its CSS under `.btn-<id>-*` so unlimited widgets run safely on any host website worldwide.
- **Full Visual Customization**:
  - Artwork modes: **Image URL**, **drag-and-drop Base64 upload**, **8 built-in SVG icons**, or **Text / Emoji**.
  - Geometry & Surface: Size (`40–96px`), corner radius (`0–50%`), **Tooltip Background**, **Tooltip Text**, **Tooltip Opacity**, drop shadow presets, border ring, corner anchor + X/Y offsets, and z-index.
  - Behavior: **Iframe Popup Modal** or **Direct Link**, hover/touch tooltip, **mouse + touch drag-and-drop** with viewport clamping & 5px drag-vs-click disambiguation, **long-press rumble animation + `navigator.vibrate(200)` haptics**, backdrop scrim, `Escape` dismissal, and idle micro-motion.
- **Live Interactive Sandbox**: Test inside a switchable **Desktop / Mobile** frame across **Dark / Light / Editorial** mock host pages before exporting.
- **Permanent Edge Embeds (Cloudflare Workers KV)**:
  - Click **Publish Embed** to save any button permanently to KV and get a global CORS-enabled `<script>` tag:
    ```html
    <script src="https://fstudio.jessejesse.com/b/1798781028.js" defer></script>
    ```
  - Unlimited buttons (one per unique ID/slug), edit-in-place with per-button SHA-256 edit tokens, and instant reload via `/?id=<slug>`.
- **Multi-Format Export Suite**: Copy or download `floater.js` (pretty or minified), `index.html`, single-file `standalone.html`, React/Next.js snippet, config `.json`, or a client-generated `.zip` bundle.

---

## Quick Start

### 1. Drop a Permanent Embed into Any Website

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Floater Test</title>
</head>
<body>
  <h1>Hello World</h1>
  <script src="https://fstudio.jessejesse.com/b/1798781028.js" defer></script>
</body>
</html>
```

### 2. Use the Official npm CLI

```bash
npm i floater-xyz
npx floater-xyz
```

### 3. Run Floater Studio Locally

```bash
npm install
npm run dev
# Runs on http://localhost:3456 (override with PORT=xxxx)
```

### 4. Deploy to Cloudflare Workers

```bash
npm run build
npm run deploy
```

Configuration lives in [`cloudflare.config.ts`](./cloudflare.config.ts) with [`@cloudflare/vite-plugin`](https://developers.cloudflare.com/workers/vite-plugin/), Workers Static Assets, `FLOATER_KV` binding, custom domain `fstudio.jessejesse.com`, and Workers Logs & Traces observability enabled.

---

## Worker API Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/b/:id.js` | Serves the permanent hosted `floater.js` bundle from Cloudflare KV (`application/javascript`, CORS `*`, edge-cached). |
| `POST` | `/api/buttons` | Publishes a new button or updates an existing ID (requires matching `editToken` to update). |
| `GET` | `/api/buttons/:id` | Returns public button metadata and Studio configuration JSON for `/?id=:id` editing/remixing. |
| `GET` | `/healthz` | Health check (`{"status":"ok","storage":"kv"}`). |

---

## Project Structure

```text
├── index.html             # Floater Studio UI entry (Vite root)
├── public/
│   ├── styles.css         # Industrial studio workbench stylesheet
│   └── app.js             # Live sandbox, Floater.js generator, syntax highlighter & ZIP builder
├── src/
│   └── worker.ts          # Cloudflare Worker API & KV permanent script host
├── server.js              # Local Node.js dev server (port 3456) with API parity
├── cloudflare.config.ts   # Cloudflare CLI (cf) Worker, KV & custom domain config
├── vite.config.ts         # Vite + @cloudflare/vite-plugin build config
└── docs/
    └── FLOATER_JS.md      # Complete Floater.js library & architecture documentation
```

---

## Documentation

Read the complete guide to creating, customizing, embedding, and extending **`Floater.js`** in **[docs/FLOATER_JS.md](./docs/FLOATER_JS.md)**.

## License

MIT — Created by **JesseRoper**.
