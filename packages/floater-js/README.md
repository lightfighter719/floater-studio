# floater-js

> **floater.js** by **JesseRoper** — Zero-dependency interactive floating widget library with drag-and-drop, iframe modals, hover tooltips, long-press rumble, and haptic feedback.

- **Visual Studio:** [https://fstudio.jessejesse.com](https://fstudio.jessejesse.com)
- **Interactive Docs & Playground:** [https://fstudio.jessejesse.com/docs](https://fstudio.jessejesse.com/docs)
- **GitHub:** [https://github.com/lightfighter719/floater-studio](https://github.com/lightfighter719/floater-studio)

---

## Quick Start

### 1. Run the Interactive CLI (Zero Setup)

```bash
npx floater-js
```

Or generate a ready-to-open HTML page or copyable `<script>` tag non-interactively:

```bash
npx floater-js --yes
npx floater-js --tag
```

### 2. Install as a Library

```bash
npm i floater-js
```

### 3. Or Drop-In via CDN (Zero Build Required)

```html
<!-- jsDelivr (auto-mounts immediately with official SVG emblem) -->
<script src="https://cdn.jsdelivr.net/npm/floater-js@3.2.0" defer></script>

<!-- unpkg -->
<script src="https://unpkg.com/floater-js@3.2.0" defer></script>
```

---

## Zero-Code Declarative Usage

Customize directly with HTML `data-*` attributes:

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

*(Add `data-manual` to load the library without auto-mounting when you prefer calling `Floater.create()` yourself.)*

---

## Programmatic JavaScript / TypeScript API

```ts
import Floater from 'floater-js';

const widget = Floater.create({
  id: 'my-widget',
  url: 'https://fstudio.jessejesse.com/docs',
  tooltip: 'JesseJesse.com',
  tooltipBg: '#000000',
  tooltipColor: '#f8f8f2',
  corner: 'bottom-right',
  size: 60,
  draggable: true,
  longPress: true,
  vibrate: true,
});

widget.on('open', (e) => console.log('Opened:', e.url));
widget.on('dragend', (e) => console.log('Dragged:', e.id));
```

### Controller Methods
- `widget.open()` / `widget.close()` / `widget.toggle()`
- `widget.rumble()` — triggers tactile shake + optional mobile `navigator.vibrate(200)`
- `widget.setTooltip(text)` / `widget.setUrl(url)`
- `widget.setPosition(x, y)` / `widget.resetPosition()`
- `widget.update(partialOptions)` — hot-updates options & scoped styles live
- `widget.destroy()` — cleanly unmounts DOM, styles, and listeners
- `Floater.get(id)` / `Floater.list()` / `Floater.destroyAll()`

### Official React Logo Component

```jsx
import { FloaterLogo } from 'floater-js/logo';

export default function Brand() {
  return <FloaterLogo size={64} color="#371a94" />;
}
```

---

## Full Documentation

Read the full options table, framework guides (React, Next.js, Vue, Astro), and permanent Cloudflare KV edge-hosting API at **[https://fstudio.jessejesse.com/docs](https://fstudio.jessejesse.com/docs)**.

## License

MIT — Created by **JesseRoper**.
