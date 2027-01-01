# floater.js — Complete Library Documentation

**Author:** JesseRoper
**Live Studio:** [https://fstudio.jessejesse.com](https://fstudio.jessejesse.com)
**Live Docs:** [https://fstudio.jessejesse.com/docs](https://fstudio.jessejesse.com/docs)
**Global CDN:** `https://cdn.jsdelivr.net/npm/floater-js@3.1.0` · `https://fstudio.jessejesse.com/floater.js`
**npm Package:** [`floater-js`](https://www.npmjs.com/package/floater-js) (`npm i floater-js`)
**Repository:** [https://github.com/lightfighter719/floater-studio](https://github.com/lightfighter719/floater-studio)

---

## Table of Contents

1. [Overview & Design Philosophy](#1-overview--design-philosophy)
2. [How `Floater.js` Works Under the Hood](#2-how-floaterjs-works-under-the-hood)
3. [Scoped CSS Isolation Architecture](#3-scoped-css-isolation-architecture)
4. [Anatomy of a Generated `Floater.js` Script](#4-anatomy-of-a-generated-floaterjs-script)
5. [Interactive Systems Deep Dive](#5-interactive-systems-deep-dive)
   - [Hover & Touch Tooltip](#51-hover--touch-tooltip)
   - [Drag-and-Drop & Viewport Clamping](#52-drag-and-drop--viewport-clamping)
   - [Long-Press Rumble & Mobile Haptics](#53-long-press-rumble--mobile-haptics)
   - [Iframe Popup Modal vs. Direct Link](#54-iframe-popup-modal-vs-direct-link)
   - [Idle Micro-Motion](#55-idle-micro-motion)
6. [Complete Configuration Reference](#6-complete-configuration-reference)
7. [Embedding Guides (HTML, React, Next.js, Vue, Astro)](#7-embedding-guides)
8. [Multiple Buttons on One Page](#8-multiple-buttons-on-one-page)
9. [Using the `floater-js` npm Package](#9-using-the-floater-js-npm-package)
10. [Permanent Edge Hosting API (Cloudflare Workers KV)](#10-permanent-edge-hosting-api-cloudflare-workers-kv)
11. [Extending & Building Custom Floater Modules](#11-extending--building-custom-floater-modules)

---

## 1. Overview & Design Philosophy

**`Floater.js`** is a zero-dependency, drop-in JavaScript micro-library for adding interactive floating action buttons (FABs) to any website, static HTML page, CMS, or modern JS framework with a single `<script>` tag.

Core principles:
- **Zero runtime dependencies**: No frameworks, no external CSS files, no build step required on the host website.
- **Self-contained IIFE**: Every generated `floater.js` runs inside an Immediately Invoked Function Expression (`(function() { ... })()`), leaking zero global variables onto `window`.
- **Collision-free styling**: Every CSS selector and DOM ID is prefixed with a unique instance ID (`.btn-<id>-*`), allowing any number of independent floating buttons to coexist on the same page without interfering with the host site's CSS.
- **Tactile & mobile-first**: Built-in mouse and touch dragging, viewport bounds clamping, hover/touch tooltips, long-press rumble keyframe animations, mobile vibration feedback (`navigator.vibrate`), and keyboard accessibility (`Enter`, `Space`, `Escape`).

---

## 2. How `Floater.js` Works Under the Hood

When a host webpage loads `floater.js` (either locally via `<script src="floater.js"></script>` or permanently from `https://fstudio.jessejesse.com/b/<id>.js`), the script executes five deterministic steps:

```text
1. Inject Scoped <style>   ──► Appends .btn-<id>-* rules & @keyframes to document.head
2. Mount Floating Button   ──► Appends accessible <div role="button" tabindex="0"> to document.body
3. Attach Tooltip (opt)    ──► Appends .btn-<id>-tooltip child & binds mouse/touch visibility
4. Mount Action Layer      ──► Appends .btn-<id>-backdrop + .btn-<id>-popup (or Direct Link handler)
5. Bind Gesture Engine     ──► Wires Drag (5px threshold), Long-Press (rumble + vibrate), Click & Keyboard
```

Because `floater.js` creates its own `<style>` element and DOM nodes at runtime, you never need to edit your site's CSS or HTML layout structure.

---

## 3. Scoped CSS Isolation Architecture

Every `Floater.js` instance uses a unique `instanceId` (for example `1798781028`, or a custom slug like `support`). All CSS classes, element IDs, and `@keyframes` names are namespaced to `btn-<instanceId>`:

| Selector / Keyframe | Purpose |
| --- | --- |
| `.btn-<id>-floating-button` | Fixed-position floating trigger container |
| `.btn-<id>-floating-button:hover` | Subtle `scale(1.06)` lift (images) or hover tint (icon/text buttons) |
| `.btn-<id>-floating-button.long-press` | Triggers the `.btn-<id>-rumble` shake animation |
| `.btn-<id>-tooltip` | Floating label anchored above (or below for top-corner buttons) |
| `.btn-<id>-tooltip.visible` | Opacity transition state shown on hover/touch |
| `.btn-<id>-backdrop` | Optional blurred scrim overlay behind the modal |
| `.btn-<id>-popup` | Centered iframe modal container (`id="btn-<id>-popup"`) |
| `.btn-<id>-close-button` | Circular top-right modal close button |
| `@keyframes btn-<id>-rumble` | 300ms tactile shake animation for long-press |
| `@keyframes btn-<id>-float` | Optional gentle vertical floating idle loop |
| `@keyframes btn-<id>-pulse` | Optional subtle scale breathing idle loop |

---

## 4. Anatomy of a Generated `Floater.js` Script

Below is the canonical `Floater.js` baseline pattern created by Jesse Roper (with Floater Studio's viewport-clamping, drag-vs-click disambiguation, and keyboard accessibility enhancements):

```js
// Floater.js source code by J.R.
(function () {
  var style = document.createElement('style');
  style.innerHTML = `
    .btn-1798781028-floating-button {
      position: fixed;
      bottom: 20px;
      right: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: grab;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
      transition: background-color 0.3s ease, transform 0.2s ease;
      z-index: 1000;
      border-radius: 50%;
      width: 60px;
      height: 60px;
      background-image: url('https://bimi-svg.netlify.app/apple-touch-icon.png');
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      user-select: none;
      touch-action: none;
    }

    .btn-1798781028-floating-button:hover {
      transform: scale(1.06);
    }

    .btn-1798781028-tooltip {
      position: absolute;
      bottom: 70px;
      left: 50%;
      transform: translateX(-50%);
      background-color: rgba(0, 0, 0, 0.85);
      color: #f8f8f2;
      border-radius: 5px;
      padding: 5px 10px;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 12px;
      white-space: nowrap;
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
      z-index: 1002;
    }

    .btn-1798781028-tooltip.visible {
      opacity: 1;
    }
  `;
  document.head.appendChild(style);

  var button = document.createElement('div');
  button.className = 'btn-1798781028-floating-button';
  button.setAttribute('role', 'button');
  button.setAttribute('tabindex', '0');
  button.setAttribute('aria-label', 'JesseJesse.com');
  document.body.appendChild(button);
})();
```

---

## 5. Interactive Systems Deep Dive

### 5.1 Hover & Touch Tooltip

- Rendered as a child `.btn-<id>-tooltip` inside the floating button so it automatically follows the button whenever the user drags it.
- Automatically flips placement:
  - Bottom anchors (`bottom-left`, `bottom-right`): positioned **above** the button (`bottom: size + 10px`).
  - Top anchors (`top-left`, `top-right`): positioned **below** the button (`top: size + 10px`).
- Background fill uses `rgba(r, g, b, opacity)` derived from `tooltipBg` + `tooltipOpacity`, while text color uses `tooltipColor` — leaving button artwork images completely untinted.

### 5.2 Drag-and-Drop & Viewport Clamping

Floater.js supports unified mouse (`mousedown`/`mousemove`/`mouseup`) and touch (`touchstart`/`touchmove`/`touchend`) dragging:

1. **5px Movement Threshold (`didDrag`)**: A gesture only transitions into a drag once `Math.hypot(dx, dy) > 5`. This guarantees that ordinary clicks and taps trigger the button's action cleanly, while releasing a drag never accidentally opens the modal.
2. **Anchor Reset**: As soon as dragging starts, `button.style.right = 'auto'` and `button.style.bottom = 'auto'` are applied before updating `left` and `top`, preventing CSS stretching across opposite edges.
3. **Viewport Clamping (`clampViewport`)**: Keeps the button within `[8px, window.innerWidth - width - 8px]` and `[8px, window.innerHeight - height - 8px]` so users can never lose the button off-screen.
4. **Long-Press Cancellation**: Moving past the 5px threshold cancels any pending long-press timer.

### 5.3 Long-Press Rumble & Mobile Haptics

- Holding the button for `longPressMs` (default `500ms`) without dragging:
  1. Adds `.long-press` to trigger the 300ms `@keyframes btn-<id>-rumble` micro-shake.
  2. Calls `navigator.vibrate(200)` when `vibrateEnabled` is true and supported by the device.
  3. Invokes `triggerAction()` (opening the iframe modal or navigating to the target URL).

### 5.4 Iframe Popup Modal vs. Direct Link

| Mode | Behavior | Best For |
| --- | --- | --- |
| **`popup`** (Default) | Opens a centered `.btn-<id>-popup` modal containing `<iframe src="targetUrl">` with circular close button, optional blurred backdrop click-to-close, and `Escape` key dismissal. | Embeddable sites, contact forms, booking widgets, dashboards, docs portals. |
| **`link`** | Navigates to `targetUrl` in a new tab (`window.open(url, '_blank', 'noopener,noreferrer')`) or same tab (`window.location.href`). | External links or sites that set `X-Frame-Options: DENY` / `frame-ancestors 'none'`. |

> **Note on `X-Frame-Options`:** Some third-party sites send `X-Frame-Options: DENY` or `Content-Security-Policy: frame-ancestors 'none'`, which prevents browsers from displaying them inside an `<iframe>`. For those URLs, use **Direct Link** mode.

### 5.5 Idle Micro-Motion

Optional opt-in CSS animations on the floating button:
- `none` — Completely still until hovered, dragged, or pressed (classic J.R. look).
- `float` — Smooth 3-second vertical levitation (`translateY(0 → -6px → 0)`).
- `pulse` — Subtle 2.6-second scale breathe (`scale(1 → 1.06 → 1)`).

---

## 6. Complete Configuration Reference

Every button saved in Floater Studio (and exported via **Download Config `.json`** or stored in KV `meta:<id>`) uses this configuration schema:

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| `instanceId` | `string` | `"1798781028"` | Unique alphanumeric/hyphen/underscore ID (`3–48` chars) used for CSS scoping and `/b/<id>.js` slug. |
| `tooltipText` | `string` | `"JesseJesse.com"` | Label displayed inside the hover/touch tooltip and `aria-label`. |
| `sourceType` | `"image" \| "upload" \| "icon" \| "text"` | `"image"` | Visual artwork source for the button face. |
| `imageUrl` | `string` | `"https://bimi-svg.netlify.app/apple-touch-icon.png"` | Remote image URL when `sourceType === "image"`. |
| `uploadedDataUri` | `string` | `""` | Base64 Data URI embedded inline when `sourceType === "upload"`. |
| `imageFit` | `"cover" \| "contain" \| "70%"` | `"cover"` | CSS `background-size` for image artwork. |
| `iconKey` | `string` | `"globe"` | Built-in SVG icon (`globe`, `rocket`, `bolt`, `chat`, `terminal`, `play`, `arrow`, `mail`). |
| `iconColor` | `string` | `"#ffffff"` | Stroke/fill color for built-in SVG icons. |
| `glyphText` | `string` | `"JR"` | Short text or emoji when `sourceType === "text"`. |
| `glyphColor` | `string` | `"#ffffff"` | Text color for `glyphText`. |
| `glyphSize` | `number` | `22` | Font size (`px`) for `glyphText`. |
| `size` | `number` | `60` | Button width and height in `px` (`40–96`). |
| `radius` | `number` | `50` | Border radius in `%` (`50` = circle, `0` = square, `18–28` = squircle). |
| `tooltipBg` | `string` | `"#000000"` | Tooltip background hex color. |
| `tooltipColor` | `string` | `"#f8f8f2"` | Tooltip text hex color. |
| `tooltipOpacity` | `number` | `85` | Tooltip background opacity (`20–100%`). |
| `shadow` | `"classic" \| "elevated" \| "crisp" \| "none"` | `"classic"` | Drop shadow preset on the floating button. |
| `borderWidth` | `number` | `0` | Optional border ring width (`0–5px`). |
| `borderColor` | `string` | `"#ffffff"` | Border ring color when `borderWidth > 0`. |
| `corner` | `"top-left" \| "top-right" \| "bottom-left" \| "bottom-right"` | `"bottom-right"` | Initial viewport corner anchor. |
| `offsetX` | `number` | `20` | Horizontal distance from viewport edge (`px`). |
| `offsetY` | `number` | `20` | Vertical distance from viewport edge (`px`). |
| `zIndex` | `number` | `1000` | CSS stacking layer (`popup` uses `zIndex + 2`). |
| `actionMode` | `"popup" \| "link"` | `"popup"` | Click behavior (`popup` iframe modal or `link` navigation). |
| `targetUrl` | `string` | `"https://fstudio.jessejesse.com/docs"` | Destination URL for iframe `src` or direct link. |
| `linkNewTab` | `boolean` | `true` | Opens `link` mode in a new tab with `noopener,noreferrer`. |
| `showTooltip` | `boolean` | `true` | Enables or disables the hover/touch tooltip. |
| `draggable` | `boolean` | `true` | Enables mouse and touch drag-and-drop repositioning. |
| `clampViewport` | `boolean` | `true` | Constrains dragged position within the visible viewport. |
| `longPressEnabled` | `boolean` | `true` | Enables long-press rumble & action trigger. |
| `longPressMs` | `number` | `500` | Hold duration (`ms`) before long-press triggers. |
| `vibrateEnabled` | `boolean` | `true` | Triggers `navigator.vibrate(200)` on long-press. |
| `idleAnim` | `"none" \| "float" \| "pulse"` | `"none"` | Idle button animation mode. |
| `popupMaxWidth` | `number` | `600` | Modal `max-width` in `px`. |
| `popupHeight` | `number` | `400` | Embedded iframe height in `px`. |
| `popupRadius` | `number` | `8` | Modal border radius in `px`. |
| `popupPadding` | `number` | `20` | Modal inner padding in `px`. |
| `popupBg` | `string` | `"#2d3748"` | Modal container background color. |
| `closeBg` | `string` | `"#e74c3c"` | Circular close button background color. |
| `iframeTitle` | `string` | `"Floater Content"` | Accessible `title` attribute on the `<iframe>`. |
| `useBackdrop` | `boolean` | `true` | Renders blurred backdrop overlay; clicking it closes the modal. |
| `escClose` | `boolean` | `true` | Closes the modal when the user presses `Escape`. |

---

## 7. Embedding Guides

### Static HTML (Permanent Edge URL)

```html
<script src="https://fstudio.jessejesse.com/b/1798781028.js" defer></script>
```

### Static HTML (Self-Hosted `floater.js`)

Place your downloaded `floater.js` in the same folder as `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Test Floater</title>
</head>
<body>
  <h1>Floating Button Test</h1>
  <script src="floater.js" defer></script>
</body>
</html>
```

### React / Next.js (App Router)

```tsx
'use client';
import { useEffect } from 'react';

export function FloaterWidget({ id = '1798781028' }: { id?: string }) {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = `https://fstudio.jessejesse.com/b/${id}.js`;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
      document.querySelectorAll(`[class*="btn-${id}"]`).forEach((el) => el.remove());
    };
  }, [id]);

  return null;
}
```

### Vue 3 / Nuxt

```vue
<script setup>
import { onMounted, onUnmounted } from 'vue';

const props = defineProps({ id: { type: String, default: '1798781028' } });
let scriptEl = null;

onMounted(() => {
  scriptEl = document.createElement('script');
  scriptEl.src = `https://fstudio.jessejesse.com/b/${props.id}.js`;
  scriptEl.async = true;
  document.body.appendChild(scriptEl);
});

onUnmounted(() => {
  scriptEl?.remove();
  document.querySelectorAll(`[class*="btn-${props.id}"]`).forEach((el) => el.remove());
});
</script>
```

### Astro

```astro
---
// Layout.astro
---
<html>
  <body>
    <slot />
    <script is:inline src="https://fstudio.jessejesse.com/b/1798781028.js" defer></script>
  </body>
</html>
```

---

## 8. Multiple Buttons on One Page

Because every button scopes its styles and DOM nodes to `.btn-<id>-*`, you can embed multiple independent buttons on a single site with zero collisions:

```html
<!-- Bottom-right portfolio portal -->
<script src="https://fstudio.jessejesse.com/b/1798781028.js" defer></script>

<!-- Bottom-left live support widget -->
<script src="https://fstudio.jessejesse.com/b/support.js" defer></script>
```

Just give each button its own unique **Button ID / Embed Slug** and corner anchor in Floater Studio before clicking **Publish Embed**.

---

## 9. Using the `floater-js` CLI & npm Package

### Interactive CLI (`npx floater-js`)

Scaffold a ready-to-open `floater-test.html` page or print a 1-line CDN `<script>` tag straight from any terminal with zero dependencies:

```bash
# Interactive prompt wizard
npx floater-js

# Skip prompts and write floater-test.html with defaults
npx floater-js --yes

# Print only the 1-line <script> tag (pipe straight to clipboard on macOS)
npx floater-js --tag | pbcopy

# Full non-interactive one-liner
npx floater-js --url https://fstudio.jessejesse.com/docs --tooltip "JesseJesse.com" --corner bottom-left --bg "#371a94" --idle float --out demo.html --yes
```

| Flag | Default | Description |
| --- | --- | --- |
| `-u, --url <url>` | `https://fstudio.jessejesse.com/docs` | Destination URL for iframe popup or direct link |
| `-t, --tooltip <text>` | `JesseJesse.com` | Hover / touch tooltip label |
| `-c, --corner <pos>` | `bottom-right` | `bottom-right`, `bottom-left`, `top-right`, or `top-left` |
| `-s, --size <px>` | `60` | Widget diameter in pixels |
| `--bg <hex>` / `--color <hex>` | `#371a94` / `#ffffff` | Tooltip background & text colors |
| `--idle <mode>` | `float` | `float`, `pulse`, or `none` |
| `--image <url>` | official SVG emblem | Custom artwork URL |
| `--action <mode>` | `popup` | `popup` or `link` |
| `-o, --out <filename>` | `floater-test.html` | Output HTML filename |
| `-y, --yes` | `false` | Skip prompts and write immediately |
| `--tag` | `false` | Output only the `<script>` tag to stdout |
| `-v, --version` / `-h, --help` | — | Show CLI version or usage help |

### Library Install (`npm i floater-js`)

Install **floater-js** in any Node, Vite, Next.js, React, Vue, or Astro project:

```bash
npm i floater-js
```

```ts
import Floater, { createFloater } from 'floater-js';
import { FloaterLogo } from 'floater-js/logo';

const widget = createFloater({
  id: 'my-widget',
  url: 'https://fstudio.jessejesse.com/docs',
  tooltip: 'JesseJesse.com',
});
```

Includes dual ESM + CommonJS exports, full TypeScript definitions (`index.d.ts`), and zero runtime dependencies.

---

## 10. Permanent Edge Hosting API (Cloudflare Workers KV)

Floater Studio's backend (`src/worker.ts`) is powered by **Cloudflare Workers** + **Workers KV** (`FLOATER_KV`).

### `POST /api/buttons`

Creates a new permanent button or updates an existing button in KV.

**Request Body (`application/json`):**
```json
{
  "id": "my-custom-button",
  "script": "/* Floater.js by J.R. */\n(function(){ ... })();",
  "config": { "...": "Floater Studio state object" },
  "editToken": "optional-uuid-required-only-when-updating-existing-id"
}
```

**Limits & Security:**
- `id`: `3–48` characters matching `^[a-zA-Z0-9_-]{3,48}$` (if omitted, a 10-char CSPRNG slug is generated via `crypto.getRandomValues`).
- `script`: max `512 KB`.
- `config`: max `128 KB`.
- **Ownership protection**: On creation, the Worker generates a random `editToken` (`crypto.randomUUID()`), stores only its SHA-256 hash (`editTokenHash`) in `meta:<id>`, and returns the plaintext `editToken` once to the creator. Updating that ID requires supplying the matching `editToken` (verified with constant-time comparison); otherwise the Worker returns `409 Conflict` or `403 Forbidden`.

**Response (`201 Created` / `200 OK`):**
```json
{
  "id": "my-custom-button",
  "updated": false,
  "scriptUrl": "https://fstudio.jessejesse.com/b/my-custom-button.js",
  "embedTag": "<script src=\"https://fstudio.jessejesse.com/b/my-custom-button.js\" defer></script>",
  "editUrl": "https://fstudio.jessejesse.com/?id=my-custom-button",
  "editToken": "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx",
  "bytes": 6810,
  "createdAt": "2027-01-01T06:00:00.000Z",
  "updatedAt": "2027-01-01T06:00:00.000Z"
}
```

### `GET /b/:id.js`

Serves the raw `Floater.js` script directly from KV (`script:<id>`).

**Response Headers:**
- `Content-Type: application/javascript; charset=utf-8`
- `Access-Control-Allow-Origin: *`
- `Cross-Origin-Resource-Policy: cross-origin`
- `Cache-Control: public, max-age=300, stale-while-revalidate=86400`
- `X-Floater-Id: <id>`

### `GET /api/buttons/:id`

Fetches the public button configuration (`meta:<id>` with `editTokenHash` stripped) so any published button can be opened in Floater Studio via `https://fstudio.jessejesse.com/?id=<id>`.

---

## 11. Extending & Building Custom Floater Modules

Want to build custom behavior on top of `Floater.js`?

- **Custom Click Callbacks**: Replace `triggerAction()` in your exported `floater.js` with any custom JavaScript (e.g., opening an Intercom/Crisp chat drawer, toggling dark mode, scrolling to top, or firing a custom `window.dispatchEvent(new CustomEvent('floater:click'))`).
- **Listening for Button Events from Host Code**:
  ```js
  window.addEventListener('floater:click', (e) => {
    console.log('Floater clicked:', e.detail);
  });
  ```
- **Adding Presets to Floater Studio**: Add a new key to `PRESETS` in [`public/app.js`](../public/app.js) and a corresponding `<button data-preset="...">` chip in [`index.html`](../index.html), then run `npm run deploy`.
- **Adding Built-In Icons**: Add an SVG entry to `BUILTIN_ICONS` in [`public/app.js`](../public/app.js) — it automatically appears in the Design tab icon picker and embeds cleanly into exported `floater.js` files.

---

*Built with precision by **JesseRoper**.*
