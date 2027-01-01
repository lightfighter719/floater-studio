#!/usr/bin/env node
/**
 * floater-js CLI v3.2.0 — by JesseRoper
 * Usage:
 *   npx floater-js
 *   npx floater-js --yes
 *   npx floater-js --url https://fstudio.jessejesse.com/docs --tooltip "JesseJesse.com" --yes
 *   npx floater-js --tag
 */

'use strict';

const fs = require('node:fs');
const path = require('node:path');
const readline = require('node:readline/promises');

const VERSION = '3.2.1';
const CDN_URL = 'https://cdn.jsdelivr.net/npm/floater-js@3';

const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  orange: '\x1b[38;5;202m',
  purple: '\x1b[38;5;99m',
  green: '\x1b[32m',
  cyan: '\x1b[36m',
};

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function parseArgs(argv) {
  const args = {
    help: false,
    version: false,
    yes: false,
    tagOnly: false,
    url: '',
    tooltip: '',
    tooltipBg: '',
    tooltipColor: '#ffffff',
    corner: '',
    size: '',
    idle: '',
    image: '',
    action: '',
    out: '',
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => (i + 1 < argv.length ? argv[++i] : '');
    if (a === '-h' || a === '--help') args.help = true;
    else if (a === '-v' || a === '--version') args.version = true;
    else if (a === '-y' || a === '--yes') args.yes = true;
    else if (a === '--tag' || a === '--snippet') args.tagOnly = true;
    else if (a === '--url' || a === '-u') args.url = next();
    else if (a === '--tooltip' || a === '-t') args.tooltip = next();
    else if (a === '--bg' || a === '--tooltip-bg') args.tooltipBg = next();
    else if (a === '--color' || a === '--tooltip-color') args.tooltipColor = next();
    else if (a === '--corner' || a === '-c') args.corner = next();
    else if (a === '--size' || a === '-s') args.size = next();
    else if (a === '--idle') args.idle = next();
    else if (a === '--image') args.image = next();
    else if (a === '--action') args.action = next();
    else if (a === '--out' || a === '-o') args.out = next();
  }
  return args;
}

function printHelp() {
  console.log(`
${C.bold}${C.orange}floater.js${C.reset} ${C.dim}v${VERSION} — by JesseRoper${C.reset}
Zero-dependency floating widget generator & library.

${C.bold}Usage:${C.reset}
  npx floater-js                      Interactive wizard (creates a ready-to-open HTML test page)
  npx floater-js --yes                Quick-generate floater-test.html with defaults
  npx floater-js --tag                Print the 1-line CDN <script> tag to stdout

${C.bold}Options:${C.reset}
  -u, --url <url>          Destination URL (default: https://fstudio.jessejesse.com/docs)
  -t, --tooltip <text>     Tooltip label (default: JesseJesse.com)
  -c, --corner <corner>    bottom-right | bottom-left | top-right | top-left
  -s, --size <px>          Button size in pixels (default: 60)
      --bg <hex>           Tooltip background color (default: #371a94)
      --color <hex>        Tooltip text color (default: #ffffff)
      --idle <mode>        none | float | pulse (default: float)
      --image <url>        Custom image URL (omit for official Floater.JS SVG emblem)
      --action <mode>      popup | link (default: popup)
  -o, --out <filename>     Output HTML file (default: floater-test.html)
  -y, --yes                Skip prompts and write immediately
      --tag                Output only the <script> tag (great for piping to pbcopy)
  -v, --version            Show version
  -h, --help               Show this help

${C.dim}Visual Studio: https://fstudio.jessejesse.com
Docs:          https://fstudio.jessejesse.com/docs${C.reset}
`);
}

function buildScriptTag(opts) {
  const attrs = [
    `src="${CDN_URL}"`,
    `data-url="${escapeAttr(opts.url)}"`,
  ];
  if (opts.action && opts.action !== 'popup') attrs.push(`data-action="${escapeAttr(opts.action)}"`);
  if (opts.image) attrs.push(`data-image="${escapeAttr(opts.image)}"`);
  if (opts.tooltip) {
    attrs.push(`data-tooltip="${escapeAttr(opts.tooltip)}"`);
    attrs.push(`data-tooltip-bg="${escapeAttr(opts.tooltipBg)}"`);
    attrs.push(`data-tooltip-color="${escapeAttr(opts.tooltipColor)}"`);
  }
  if (opts.corner && opts.corner !== 'bottom-right') attrs.push(`data-corner="${escapeAttr(opts.corner)}"`);
  if (Number(opts.size) && Number(opts.size) !== 60) attrs.push(`data-size="${Number(opts.size)}"`);
  if (opts.idle && opts.idle !== 'none') attrs.push(`data-idle="${escapeAttr(opts.idle)}"`);
  attrs.push('defer');
  return `<script ${attrs.join(' ')}></script>`;
}

function buildDemoHtml(scriptTag) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Floater Test — floater.js by JesseRoper</title>
  ${scriptTag}

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: #090909;
      color: #f5f5f5;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    .container {
      width: 100%;
      max-width: 560px;
      text-align: center;
    }

    .container h1 {
      font-size: clamp(25px, 5vw, 36px);
      font-weight: 700;
      letter-spacing: -1.2px;
      margin: 0 0 12px;
    }

    .container p {
      color: #888;
      font-size: 14px;
      margin: 0 0 28px;
    }

    .code-card {
      position: relative;
      padding: 22px;
      background: #141414;
      border: 1px solid #292929;
      border-radius: 14px;
      text-align: left;
    }

    .code-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 18px;
    }

    .code-header span {
      color: #888;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    #copyButton {
      border: 1px solid #383838;
      background: #242424;
      color: #fff;
      padding: 9px 15px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s, border-color 0.2s;
    }

    #copyButton:hover {
      background: #333;
      border-color: #555;
    }

    #copyButton.copied {
      background: #173522;
      border-color: #28613b;
      color: #8ee6a7;
    }

    textarea {
      display: block;
      width: 100%;
      min-height: 96px;
      resize: vertical;
      border: none;
      outline: none;
      background: transparent;
      color: #d4d4d4;
      font-family: "SFMono-Regular", Consolas, monospace;
      font-size: 13px;
      line-height: 1.8;
      overflow-wrap: anywhere;
    }

    .footer {
      margin-top: 20px;
      color: #555;
      font-size: 12px;
    }

    .footer a {
      color: #888;
      text-decoration: none;
    }

    .footer a:hover {
      color: #f5f5f5;
    }
  </style>
</head>

<body>
  <main class="container">
    <h1>Just Add This to Your HTML</h1>
    <p>One simple script. That's all it takes.</p>

    <div class="code-card">
      <div class="code-header">
        <span>Floater.js · HTML</span>
        <button id="copyButton" onclick="copyCode()">
          Copy Code
        </button>
      </div>

      <textarea id="code" readonly spellcheck="false">${scriptTag}</textarea>
    </div>

    <div class="footer">
      Powered by <a href="https://fstudio.jessejesse.com" target="_blank" rel="noopener">Floater Studio</a> · by JesseRoper
    </div>
  </main>

  <script>
    async function copyCode() {
      const code = document.getElementById("code").value;
      const button = document.getElementById("copyButton");

      try {
        await navigator.clipboard.writeText(code);
      } catch {
        const textarea = document.getElementById("code");
        textarea.select();
        document.execCommand("copy");
        textarea.setSelectionRange(0, 0);
      }

      button.textContent = "Copied!";
      button.classList.add("copied");

      setTimeout(() => {
        button.textContent = "Copy Code";
        button.classList.remove("copied");
      }, 2000);
    }
  </script>
</body>
</html>
`;
}

async function run() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    printHelp();
    return;
  }

  if (args.version) {
    console.log(`floater-js v${VERSION}`);
    return;
  }

  const defaults = {
    url: args.url || 'https://fstudio.jessejesse.com/docs',
    tooltip: args.tooltip || 'JesseJesse.com',
    tooltipBg: args.tooltipBg || '#371a94',
    tooltipColor: args.tooltipColor || '#ffffff',
    corner: args.corner || 'bottom-right',
    size: args.size || '60',
    idle: args.idle || 'float',
    image: args.image || '',
    action: args.action || 'popup',
    out: args.out || 'floater-test.html',
  };

  if (args.tagOnly) {
    console.log(buildScriptTag(defaults));
    return;
  }

  let opts = { ...defaults };

  if (!args.yes && process.stdin.isTTY) {
    console.log('');
    console.log(`  ${C.bold}${C.orange}floater.js${C.reset} ${C.dim}v${VERSION} — by JesseRoper${C.reset}`);
    console.log(`  ${C.dim}Interactive widget generator · https://fstudio.jessejesse.com${C.reset}`);
    console.log('');

    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    try {
      const ask = async (label, fallback) => {
        const answer = (await rl.question(`  ${C.cyan}?${C.reset} ${label} ${C.dim}(${fallback})${C.reset}: `)).trim();
        return answer || fallback;
      };

      opts.url = await ask('Destination URL', opts.url);
      opts.tooltip = await ask('Tooltip label', opts.tooltip);
      opts.corner = await ask('Corner [bottom-right|bottom-left|top-right|top-left]', opts.corner);
      opts.tooltipBg = await ask('Tooltip background hex', opts.tooltipBg);
      opts.idle = await ask('Idle animation [float|pulse|none]', opts.idle);
      opts.out = await ask('Output HTML filename', opts.out);
    } finally {
      rl.close();
    }
  }

  const scriptTag = buildScriptTag(opts);
  const outPath = path.resolve(process.cwd(), opts.out);
  fs.writeFileSync(outPath, buildDemoHtml(scriptTag), 'utf8');

  console.log('');
  console.log(`  ${C.green}✓${C.reset} Created ${C.bold}${opts.out}${C.reset}`);
  console.log('');
  console.log(`  ${C.dim}Drop this 1-line tag into any webpage:${C.reset}`);
  console.log(`  ${C.purple}${scriptTag}${C.reset}`);
  console.log('');
  console.log(`  ${C.dim}Open preview:${C.reset}  open ${opts.out}`);
  console.log(`  ${C.dim}Visual Studio:${C.reset} https://fstudio.jessejesse.com`);
  console.log('');
}

run().catch((err) => {
  console.error('floater-js error:', err && err.message ? err.message : err);
  process.exit(1);
});
