/* ==========================================================================
   Floater Studio — Interactive Engine, Code Generator & ZIP Exporter
   ========================================================================== */

(function () {
  'use strict';

  const BUILTIN_ICONS = {
    floater: {
      label: 'Floater.JS',
      svg: '<svg viewBox="0 0 180 180" width="38" height="38" fill="currentColor" aria-hidden="true"><path d="M55.3 53.2c-13.1 13-15.7 16.8-13.4 19.1.9.9 10.4 1.3 32.4 1.7l31.2.5.3 16.4c.3 19.4-.9 24.9-6.5 31.2-3.4 3.7-8 6.9-10.1 6.9-1.8 0-10.2-7.3-12.1-10.6-1.1-1.9-2.6-6.3-3.2-9.9-.9-5.3-1.5-6.6-3.3-7-1.1-.3-8.6-.4-16.6-.3l-14.5.3v6c0 11.1 9.5 25.5 20.1 30.4 5.8 2.8 15 2.8 23.3.1l6.2-2.1 8.5 2.1c9.4 2.4 14.8 1.9 22.4-2 5.4-2.7 14.6-12.2 17.8-18.4l2.7-5.1.3-34.2c.2-23.2-.1-34.9-.8-36.3-1-1.9-1.9-2-36.2-2H68.7L55.3 53.2zm80.5 22.2c.2 24.6 0 30.9-1.3 35.3-1.9 6.6-9.7 16.2-16.3 20-4.1 2.4-5.7 2.8-12.4 2.8-4.2 0-8-.3-8.3-.7-.3-.3 1.6-2.8 4.3-5.5 8.1-8.1 9.2-12.5 9.2-35.8 0-15.5-.3-19.6-1.4-20.8-2-2-11.4-2.6-36.1-2.3-11.5.1-21.8 0-22.8-.2-1.5-.4.5-2.9 9.5-11.9l11.3-11.3 32 .2 32 .3.3 29.9zM68.2 109c.4 1.4 1.3 4.5 1.9 7 .8 3.4 2.6 6 7 10.4 3.3 3.3 5.8 6 5.7 6.1-1 .7-10.3 2.5-13 2.5-4.8 0-13.2-4.5-16.7-8.8-5.8-7.4-10.2-18.5-7.7-19.6.6-.3 5.8-.4 11.6-.3 10.2.2 10.5.3 11.2 2.7z"/></svg>',
    },
    globe: {
      label: 'Globe',
      svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    },
    rocket: {
      label: 'Launch',
      svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
    },
    bolt: {
      label: 'Bolt',
      svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    },
    chat: {
      label: 'Chat',
      svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    },
    terminal: {
      label: 'Terminal',
      svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    },
    play: {
      label: 'Play',
      svg: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    },
    arrow: {
      label: 'External',
      svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>',
    },
    mail: {
      label: 'Mail',
      svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    },
  };

  const SHADOW_PRESETS = {
    classic: '0 4px 8px rgba(0, 0, 0, 0.2)',
    elevated: '0 12px 28px rgba(0, 0, 0, 0.42), 0 2px 6px rgba(0, 0, 0, 0.25)',
    crisp: '0 4px 0 rgba(0, 0, 0, 0.55)',
    none: 'none',
  };

  const PRESETS = {
    'jr-classic': {
      instanceId: '1798781028',
      tooltipText: 'JesseJesse.com',
      sourceType: 'image',
      imageUrl: 'https://bimi-svg.netlify.app/apple-touch-icon.png',
      uploadedDataUri: '',
      imageFit: 'cover',
      iconKey: 'floater',
      iconColor: '#371a94',
      glyphText: 'JR',
      glyphColor: '#ffffff',
      glyphSize: 22,
      size: 60,
      radius: 50,
      bgColor: '#181a1f',
      hoverColor: '#4b0082',
      hoverOpacity: 80,
      shadow: 'classic',
      borderWidth: 0,
      borderColor: '#ffffff',
      corner: 'bottom-right',
      offsetX: 20,
      offsetY: 20,
      zIndex: 1000,
      actionMode: 'popup',
      targetUrl: 'https://jessejesse.com',
      linkNewTab: true,
      showTooltip: true,
      tooltipBg: '#000000',
      tooltipColor: '#f8f8f2',
      draggable: true,
      clampViewport: true,
      longPressEnabled: true,
      longPressMs: 500,
      vibrateEnabled: true,
      idleAnim: 'none',
      popupMaxWidth: 600,
      popupHeight: 400,
      popupRadius: 8,
      popupPadding: 20,
      popupBg: '#2d3748',
      closeBg: '#e74c3c',
      iframeTitle: 'Floater Content',
      useBackdrop: true,
      escClose: true,
    },
    'floater-emblem': {
      instanceId: 'floater-emblem',
      tooltipText: 'floater.js by JesseRoper',
      sourceType: 'icon',
      imageUrl: '',
      uploadedDataUri: '',
      imageFit: 'cover',
      iconKey: 'floater',
      iconColor: '#371a94',
      glyphText: 'JR',
      glyphColor: '#ffffff',
      glyphSize: 22,
      size: 64,
      radius: 50,
      bgColor: '#ffffff',
      hoverColor: '#f3f0ff',
      hoverOpacity: 95,
      shadow: 'elevated',
      borderWidth: 2,
      borderColor: '#371a94',
      corner: 'bottom-right',
      offsetX: 24,
      offsetY: 24,
      zIndex: 1000,
      actionMode: 'popup',
      targetUrl: 'https://jessejesse.com',
      linkNewTab: true,
      showTooltip: true,
      tooltipBg: '#371a94',
      tooltipColor: '#ffffff',
      draggable: true,
      clampViewport: true,
      longPressEnabled: true,
      longPressMs: 500,
      vibrateEnabled: true,
      idleAnim: 'float',
      popupMaxWidth: 640,
      popupHeight: 440,
      popupRadius: 12,
      popupPadding: 16,
      popupBg: '#161426',
      closeBg: '#ff4d1a',
      iframeTitle: 'Floater.JS by JesseRoper',
      useBackdrop: true,
      escClose: true,
    },
    'obsidian-portal': {
      instanceId: '9042188310',
      tooltipText: 'Open Portal',
      sourceType: 'icon',
      imageUrl: 'https://bimi-svg.netlify.app/apple-touch-icon.png',
      uploadedDataUri: '',
      imageFit: 'cover',
      iconKey: 'terminal',
      iconColor: '#f2f4f8',
      glyphText: 'JR',
      glyphColor: '#ffffff',
      glyphSize: 22,
      size: 58,
      radius: 26,
      bgColor: '#14171d',
      hoverColor: '#ff4d1a',
      hoverOpacity: 100,
      shadow: 'elevated',
      borderWidth: 1,
      borderColor: '#3a4150',
      corner: 'bottom-right',
      offsetX: 24,
      offsetY: 24,
      zIndex: 1000,
      actionMode: 'popup',
      targetUrl: 'https://jessejesse.com',
      linkNewTab: true,
      showTooltip: true,
      tooltipBg: '#111318',
      tooltipColor: '#f2f4f8',
      draggable: true,
      clampViewport: true,
      longPressEnabled: true,
      longPressMs: 450,
      vibrateEnabled: true,
      idleAnim: 'float',
      popupMaxWidth: 680,
      popupHeight: 440,
      popupRadius: 14,
      popupPadding: 16,
      popupBg: '#14161b',
      closeBg: '#ff4d1a',
      iframeTitle: 'Floater Portal',
      useBackdrop: true,
      escClose: true,
    },
    'support-beacon': {
      instanceId: '4481203914',
      tooltipText: 'Need help? Chat live',
      sourceType: 'icon',
      imageUrl: '',
      uploadedDataUri: '',
      imageFit: 'cover',
      iconKey: 'chat',
      iconColor: '#ffffff',
      glyphText: '?',
      glyphColor: '#ffffff',
      glyphSize: 24,
      size: 62,
      radius: 50,
      bgColor: '#0f766e',
      hoverColor: '#14b8a6',
      hoverOpacity: 100,
      shadow: 'elevated',
      borderWidth: 2,
      borderColor: '#5eead4',
      corner: 'bottom-right',
      offsetX: 24,
      offsetY: 24,
      zIndex: 1200,
      actionMode: 'popup',
      targetUrl: 'https://jessejesse.com',
      linkNewTab: true,
      showTooltip: true,
      tooltipBg: '#0f172a',
      tooltipColor: '#f8fafc',
      draggable: true,
      clampViewport: true,
      longPressEnabled: true,
      longPressMs: 500,
      vibrateEnabled: true,
      idleAnim: 'pulse',
      popupMaxWidth: 440,
      popupHeight: 500,
      popupRadius: 16,
      popupPadding: 14,
      popupBg: '#111827',
      closeBg: '#ef4444',
      iframeTitle: 'Support Desk',
      useBackdrop: true,
      escClose: true,
    },
    'cli-link': {
      instanceId: '7720194421',
      tooltipText: 'Visit JesseJesse.com ↗',
      sourceType: 'icon',
      imageUrl: '',
      uploadedDataUri: '',
      imageFit: 'cover',
      iconKey: 'arrow',
      iconColor: '#ffffff',
      glyphText: '↗',
      glyphColor: '#ffffff',
      glyphSize: 24,
      size: 56,
      radius: 50,
      bgColor: '#ff4d1a',
      hoverColor: '#111318',
      hoverOpacity: 95,
      shadow: 'elevated',
      borderWidth: 0,
      borderColor: '#ffffff',
      corner: 'bottom-left',
      offsetX: 22,
      offsetY: 22,
      zIndex: 1000,
      actionMode: 'link',
      targetUrl: 'https://jessejesse.com',
      linkNewTab: true,
      showTooltip: true,
      tooltipBg: '#111318',
      tooltipColor: '#ffffff',
      draggable: true,
      clampViewport: true,
      longPressEnabled: false,
      longPressMs: 500,
      vibrateEnabled: false,
      idleAnim: 'none',
      popupMaxWidth: 600,
      popupHeight: 400,
      popupRadius: 8,
      popupPadding: 20,
      popupBg: '#2d3748',
      closeBg: '#e74c3c',
      iframeTitle: 'Floater Content',
      useBackdrop: true,
      escClose: true,
    },
  };

  // Live Application State
  let state = { ...PRESETS['jr-classic'] };
  let activeCodeTab = 'js';
  let minifyJs = false;
  let customDragPos = null; // { left, top } in preview coordinates
  let popupIsOpen = false;
  let useDemoEmbed = false;

  // DOM References
  const el = {
    // Inspector inputs
    instanceId: document.getElementById('input-instance-id'),
    tooltipText: document.getElementById('input-tooltip-text'),
    imageUrl: document.getElementById('input-image-url'),
    imageFit: document.getElementById('select-image-fit'),
    imageFile: document.getElementById('input-image-file'),
    uploadDropzone: document.getElementById('upload-dropzone'),
    uploadStatus: document.getElementById('upload-status'),
    iconGrid: document.getElementById('icon-picker-grid'),
    iconColor: document.getElementById('input-icon-color'),
    iconColorHex: document.getElementById('input-icon-color-hex'),
    glyphText: document.getElementById('input-glyph-text'),
    glyphColor: document.getElementById('input-glyph-color'),
    glyphColorHex: document.getElementById('input-glyph-color-hex'),
    glyphSize: document.getElementById('range-glyph-size'),
    valGlyphSize: document.getElementById('val-glyph-size'),
    size: document.getElementById('range-size'),
    valSize: document.getElementById('val-size'),
    radius: document.getElementById('range-radius'),
    valRadius: document.getElementById('val-radius'),
    tooltipBg: document.getElementById('input-tooltip-bg'),
    tooltipBgHex: document.getElementById('input-tooltip-bg-hex'),
    tooltipColor: document.getElementById('input-tooltip-color'),
    tooltipColorHex: document.getElementById('input-tooltip-color-hex'),
    tooltipOpacity: document.getElementById('range-tooltip-opacity'),
    valTooltipOpacity: document.getElementById('val-tooltip-opacity'),
    shadow: document.getElementById('select-shadow'),
    borderWidth: document.getElementById('range-border-width'),
    valBorderWidth: document.getElementById('val-border-width'),
    borderColor: document.getElementById('input-border-color'),
    offsetX: document.getElementById('range-offset-x'),
    valOffsetX: document.getElementById('val-offset-x'),
    offsetY: document.getElementById('range-offset-y'),
    valOffsetY: document.getElementById('val-offset-y'),
    zIndex: document.getElementById('input-zindex'),
    targetUrl: document.getElementById('input-target-url'),
    rowLinkNewTab: document.getElementById('row-link-newtab'),
    toggleLinkNewTab: document.getElementById('toggle-link-newtab'),
    toggleTooltip: document.getElementById('toggle-tooltip'),
    toggleDraggable: document.getElementById('toggle-draggable'),
    toggleClamp: document.getElementById('toggle-clamp'),
    toggleLongpress: document.getElementById('toggle-longpress'),
    longpressMs: document.getElementById('range-longpress-ms'),
    valLongpressMs: document.getElementById('val-longpress-ms'),
    toggleVibrate: document.getElementById('toggle-vibrate'),
    idleAnim: document.getElementById('select-idle-anim'),
    popupMaxW: document.getElementById('range-popup-maxw'),
    valPopupMaxW: document.getElementById('val-popup-maxw'),
    popupHeight: document.getElementById('range-popup-height'),
    valPopupHeight: document.getElementById('val-popup-height'),
    popupRadius: document.getElementById('range-popup-radius'),
    valPopupRadius: document.getElementById('val-popup-radius'),
    popupPadding: document.getElementById('range-popup-padding'),
    valPopupPadding: document.getElementById('val-popup-padding'),
    popupBg: document.getElementById('input-popup-bg'),
    popupBgHex: document.getElementById('input-popup-bg-hex'),
    closeBg: document.getElementById('input-close-bg'),
    closeBgHex: document.getElementById('input-close-bg-hex'),
    iframeTitle: document.getElementById('input-iframe-title'),
    toggleBackdrop: document.getElementById('toggle-backdrop'),
    toggleEscClose: document.getElementById('toggle-esc-close'),

    // Stage & Sandbox
    workspaceBody: document.getElementById('workspace-body'),
    browserFrame: document.getElementById('browser-frame'),
    hostViewport: document.getElementById('host-viewport'),
    telemetry: document.getElementById('stage-telemetry'),
    previewBtn: document.getElementById('preview-floater-btn'),
    previewInner: document.getElementById('preview-floater-inner'),
    previewTooltip: document.getElementById('preview-tooltip'),
    previewBackdrop: document.getElementById('preview-backdrop'),
    previewPopup: document.getElementById('preview-popup'),
    previewCloseBtn: document.getElementById('preview-close-btn'),
    previewIframeWrap: document.getElementById('preview-iframe-wrap'),
    previewIframe: document.getElementById('preview-iframe'),
    previewPopupUrlLabel: document.getElementById('preview-popup-url-label'),
    btnToggleFallback: document.getElementById('btn-toggle-fallback-frame'),
    stageToast: document.getElementById('stage-toast'),

    // Code Deck & Permanent Embed
    codeOutput: document.getElementById('code-output'),
    codeViewerWrap: document.getElementById('code-viewer-wrap'),
    embedPanel: document.getElementById('embed-panel'),
    embedLiveDot: document.getElementById('embed-live-dot'),
    embedStatusBadge: document.getElementById('embed-status-badge'),
    embedMetaText: document.getElementById('embed-meta-text'),
    embedScriptTag: document.getElementById('embed-script-tag'),
    embedUrlRow: document.getElementById('embed-url-row'),
    embedDirectLink: document.getElementById('embed-direct-link'),
    btnCopyEmbedTag: document.getElementById('btn-copy-embed-tag'),
    btnCopyEditUrl: document.getElementById('btn-copy-edit-url'),
    btnPublishPanel: document.getElementById('btn-publish-panel'),
    btnPublishTop: document.getElementById('btn-publish-top'),
    btnPublishTopLabel: document.getElementById('btn-publish-top-label'),
    btnPublishDeck: document.getElementById('btn-publish-deck'),
    savedButtonsList: document.getElementById('saved-buttons-list'),
    savedCountBadge: document.getElementById('saved-count-badge'),
    sizeBadgeJs: document.getElementById('size-badge-js'),
    toggleMinify: document.getElementById('toggle-minify'),
    minifyWrap: document.getElementById('minify-toggle-wrap'),
    btnCopyCode: document.getElementById('btn-copy-code'),
    btnDownloadActive: document.getElementById('btn-download-active'),
    globalToast: document.getElementById('global-toast'),
  };

  const SAVED_STORAGE_KEY = 'floater_studio_saved_v1';
  let publishedRecord = null;
  let isPublishing = false;

  // =========================================================================
  // Helpers
  // =========================================================================

  function sanitizeId(raw) {
    const cleaned = String(raw || '').replace(/[^a-zA-Z0-9_-]/g, '');
    return cleaned || '1798781028';
  }

  function hexToRgba(hex, opacityPct) {
    let clean = String(hex || '#000000').replace('#', '').trim();
    if (clean.length === 3) {
      clean = clean.split('').map((c) => c + c).join('');
    }
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
      clean = '000000';
    }
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    const a = Math.max(0, Math.min(1, Number(opacityPct) / 100));
    return `rgba(${r}, ${g}, ${b}, ${Number(a.toFixed(2))})`;
  }

  function escapeJsString(str) {
    return String(str || '')
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\r?\n/g, ' ');
  }

  function escapeHtmlAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  let globalToastTimer = null;
  function showGlobalToast(msg) {
    el.globalToast.textContent = msg;
    el.globalToast.classList.add('show');
    clearTimeout(globalToastTimer);
    globalToastTimer = setTimeout(() => {
      el.globalToast.classList.remove('show');
    }, 2200);
  }

  let stageToastTimer = null;
  function showStageToast(msg) {
    el.stageToast.textContent = msg;
    el.stageToast.classList.add('show');
    clearTimeout(stageToastTimer);
    stageToastTimer = setTimeout(() => {
      el.stageToast.classList.remove('show');
    }, 2100);
  }

  async function copyToClipboard(text, message) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showGlobalToast(message || 'Copied to clipboard');
    } catch {
      showGlobalToast('Clipboard blocked — select and copy manually');
    }
  }

  function triggerDownload(filename, content, mimeType) {
    const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function getActiveImageSrc() {
    if (state.sourceType === 'upload' && state.uploadedDataUri) {
      return state.uploadedDataUri;
    }
    if (state.sourceType === 'image' && state.imageUrl.trim()) {
      return state.imageUrl.trim();
    }
    return '';
  }

  // =========================================================================
  // Built-in Icon Picker
  // =========================================================================

  function renderIconPicker() {
    el.iconGrid.innerHTML = '';
    Object.entries(BUILTIN_ICONS).forEach(([key, item]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `icon-tile${state.iconKey === key ? ' active' : ''}`;
      btn.title = item.label;
      btn.dataset.iconKey = key;
      btn.innerHTML = item.svg;
      btn.addEventListener('click', () => {
        state.iconKey = key;
        renderIconPicker();
        updateAll();
      });
      el.iconGrid.appendChild(btn);
    });
  }

  // =========================================================================
  // Code Generators (floater.js, index.html, standalone.html, frameworks)
  // =========================================================================

  function generateFloaterJs(minified) {
    const id = sanitizeId(state.instanceId);
    const prefix = `btn-${id}`;
    const hoverRgba = hexToRgba(state.hoverColor, state.hoverOpacity);
    const tooltipBgRgba = hexToRgba(state.tooltipBg, state.tooltipOpacity ?? 85);
    const isImageSource = (state.sourceType === 'image' || state.sourceType === 'upload') && Boolean(getActiveImageSrc());
    const shadowVal = SHADOW_PRESETS[state.shadow] || SHADOW_PRESETS.classic;
    const isTop = state.corner.startsWith('top');
    const isLeft = state.corner.endsWith('left');
    const posVert = isTop ? `top: ${state.offsetY}px;` : `bottom: ${state.offsetY}px;`;
    const posHoriz = isLeft ? `left: ${state.offsetX}px;` : `right: ${state.offsetX}px;`;
    const tooltipPosCss = isTop
      ? `top: ${state.size + 10}px;`
      : `bottom: ${state.size + 10}px;`;

    const imgSrc = getActiveImageSrc();
    const borderCss = state.borderWidth > 0 ? `border: ${state.borderWidth}px solid ${state.borderColor};` : '';

    let bgImageCss = '';
    if ((state.sourceType === 'image' || state.sourceType === 'upload') && imgSrc) {
      bgImageCss = `
       background-image: url('${escapeJsString(imgSrc)}');
       background-size: ${state.imageFit};
       background-position: center;
       background-repeat: no-repeat;`;
    }

    let idleKeyframesCss = '';
    let idleAnimCss = '';
    if (state.idleAnim === 'float') {
      idleAnimCss = `\n       animation: ${prefix}-float 3s ease-in-out infinite;`;
      idleKeyframesCss = `
     @keyframes ${prefix}-float {
       0%, 100% { transform: translateY(0); }
       50% { transform: translateY(-6px); }
     }`;
    } else if (state.idleAnim === 'pulse') {
      idleAnimCss = `\n       animation: ${prefix}-pulse 2.6s ease-in-out infinite;`;
      idleKeyframesCss = `
     @keyframes ${prefix}-pulse {
       0%, 100% { transform: scale(1); }
       50% { transform: scale(1.06); }
     }`;
    }

    let buttonContentJs = '';
    if (state.sourceType === 'icon') {
      const svgMarkup = (BUILTIN_ICONS[state.iconKey] || BUILTIN_ICONS.globe).svg;
      buttonContentJs = `
   var iconWrap = document.createElement('span');
   iconWrap.style.cssText = 'display:flex;align-items:center;justify-content:center;color:${escapeJsString(state.iconColor)};pointer-events:none;';
   iconWrap.innerHTML = '${escapeJsString(svgMarkup)}';
   button.appendChild(iconWrap);`;
    } else if (state.sourceType === 'text') {
      buttonContentJs = `
   var labelSpan = document.createElement('span');
   labelSpan.textContent = '${escapeJsString(state.glyphText || 'JR')}';
   labelSpan.style.cssText = 'color:${escapeJsString(state.glyphColor)};font-size:${state.glyphSize}px;font-weight:700;font-family:system-ui,sans-serif;pointer-events:none;line-height:1;';
   button.appendChild(labelSpan);`;
    }

    const tooltipCss = state.showTooltip
      ? `
     .${prefix}-tooltip {
       position: absolute;
       ${tooltipPosCss}
       left: 50%;
       transform: translateX(-50%);
       background-color: ${tooltipBgRgba};
       color: ${state.tooltipColor};
       border-radius: 5px;
       padding: 5px 10px;
       font-family: system-ui, -apple-system, sans-serif;
       font-size: 12px;
       white-space: nowrap;
       opacity: 0;
       transition: opacity 0.3s ease;
       pointer-events: none;
       z-index: ${state.zIndex + 2};
     }

     .${prefix}-tooltip.visible {
       opacity: 1;
     }`
      : '';

    const rumbleCss = state.longPressEnabled
      ? `
     .${prefix}-floating-button.long-press {
       animation: ${prefix}-rumble 0.3s ease forwards;
     }

     @keyframes ${prefix}-rumble {
       0%, 100% { transform: translate(0); }
       25% { transform: translate(-2px, 2px); }
       50% { transform: translate(2px, -2px); }
       75% { transform: translate(-2px, -2px); }
     }`
      : '';

    const popupCss =
      state.actionMode === 'popup'
        ? `${
            state.useBackdrop
              ? `
     .${prefix}-backdrop {
       display: none;
       position: fixed;
       inset: 0;
       background-color: rgba(0, 0, 0, 0.55);
       backdrop-filter: blur(3px);
       z-index: ${state.zIndex + 1};
       opacity: 0;
       transition: opacity 0.3s ease;
     }`
              : ''
          }

     .${prefix}-popup {
       display: none;
       position: fixed;
       top: 50%;
       left: 50%;
       transform: translate(-50%, -50%);
       width: 85%;
       max-width: ${state.popupMaxWidth}px;
       background-color: ${state.popupBg};
       color: #e5e7eb;
       padding: ${state.popupPadding}px;
       border-radius: ${state.popupRadius}px;
       box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
       z-index: ${state.zIndex + 2};
       opacity: 0;
       transition: opacity 0.3s ease;
       box-sizing: border-box;
     }

     .${prefix}-popup iframe {
       width: 100%;
       height: ${state.popupHeight}px;
       border: none;
       border-radius: 4px;
       display: block;
     }

     .${prefix}-close-button {
       position: absolute;
       top: 10px;
       right: 10px;
       background-color: ${state.closeBg};
       border: none;
       color: #ffffff;
       border-radius: 50%;
       width: 30px;
       height: 30px;
       font-size: 18px;
       line-height: 1;
       display: flex;
       justify-content: center;
       align-items: center;
       cursor: pointer;
     }`
        : '';

    const tooltipJs = state.showTooltip
      ? `
   var tooltip = document.createElement('div');
   tooltip.className = '${prefix}-tooltip';
   tooltip.textContent = '${escapeJsString(state.tooltipText)}';
   button.appendChild(tooltip);

   button.addEventListener('mouseover', function() {
     tooltip.classList.add('visible');
   });
   button.addEventListener('mouseout', function() {
     tooltip.classList.remove('visible');
   });
   button.addEventListener('touchstart', function() {
     tooltip.classList.add('visible');
   }, { passive: true });
   button.addEventListener('touchend', function() {
     tooltip.classList.remove('visible');
   });`
      : '';

    const actionJs =
      state.actionMode === 'popup'
        ? `${
            state.useBackdrop
              ? `
   var backdrop = document.createElement('div');
   backdrop.className = '${prefix}-backdrop';
   document.body.appendChild(backdrop);`
              : ''
          }

   var popup = document.createElement('div');
   popup.id = '${prefix}-popup';
   popup.className = '${prefix}-popup';
   popup.innerHTML =
     '<button type="button" class="${prefix}-close-button" aria-label="Close">&times;</button>' +
     '<iframe src="${escapeJsString(escapeHtmlAttr(state.targetUrl))}" title="${escapeJsString(escapeHtmlAttr(state.iframeTitle))}"></iframe>';
   document.body.appendChild(popup);

   function triggerAction() {${
     state.useBackdrop
       ? `
     backdrop.style.display = 'block';
     requestAnimationFrame(function() { backdrop.style.opacity = '1'; });`
       : ''
   }
     popup.style.display = 'block';
     requestAnimationFrame(function() { popup.style.opacity = '1'; });
   }

   function closePopup() {${
     state.useBackdrop
       ? `
     backdrop.style.opacity = '0';`
       : ''
   }
     popup.style.opacity = '0';
     setTimeout(function() {
       popup.style.display = 'none';${
         state.useBackdrop
           ? `
       backdrop.style.display = 'none';`
           : ''
       }
     }, 300);
   }

   var closeButton = popup.querySelector('.${prefix}-close-button');
   closeButton.addEventListener('click', closePopup);${
     state.useBackdrop
       ? `
   backdrop.addEventListener('click', closePopup);`
       : ''
   }${
     state.escClose
       ? `
   document.addEventListener('keydown', function(e) {
     if (e.key === 'Escape' && popup.style.display === 'block') closePopup();
   });`
       : ''
   }`
        : `
   function triggerAction() {
     ${
       state.linkNewTab
         ? `window.open('${escapeJsString(state.targetUrl)}', '_blank', 'noopener,noreferrer');`
         : `window.location.href = '${escapeJsString(state.targetUrl)}';`
     }
   }`;

    const longPressJs = state.longPressEnabled
      ? `
   var longPressTimeout;
   function startLongPress() {
     clearTimeout(longPressTimeout);
     longPressTimeout = setTimeout(function() {
       button.classList.add('long-press');${
         state.vibrateEnabled
           ? `
       if (navigator.vibrate) navigator.vibrate(200);`
           : ''
       }
       triggerAction();
     }, ${state.longPressMs});
   }
   function endLongPress() {
     clearTimeout(longPressTimeout);
     button.classList.remove('long-press');
   }
   button.addEventListener('mousedown', startLongPress);
   button.addEventListener('mouseup', endLongPress);
   button.addEventListener('mouseleave', endLongPress);
   button.addEventListener('touchstart', startLongPress, { passive: true });
   button.addEventListener('touchend', endLongPress);`
      : '';

    const dragJs = state.draggable
      ? `
   var isDragging = false;
   var didDrag = false;
   var startX = 0, startY = 0, offsetX = 0, offsetY = 0;

   function startDrag(e) {
     var point = e.touches ? e.touches[0] : e;
     var rect = button.getBoundingClientRect();
     isDragging = true;
     didDrag = false;
     startX = point.clientX;
     startY = point.clientY;
     offsetX = point.clientX - rect.left;
     offsetY = point.clientY - rect.top;
     document.addEventListener('mousemove', onDragMove);
     document.addEventListener('mouseup', onDragEnd);
     document.addEventListener('touchmove', onDragMove, { passive: false });
     document.addEventListener('touchend', onDragEnd);
   }

   function onDragMove(e) {
     if (!isDragging) return;
     var point = e.touches ? e.touches[0] : e;
     if (Math.hypot(point.clientX - startX, point.clientY - startY) > 5) {
       didDrag = true;${state.longPressEnabled ? '\n       endLongPress();' : ''}
       if (e.cancelable) e.preventDefault();
       var newLeft = point.clientX - offsetX;
       var newTop = point.clientY - offsetY;${
         state.clampViewport
           ? `
       newLeft = Math.max(8, Math.min(window.innerWidth - button.offsetWidth - 8, newLeft));
       newTop = Math.max(8, Math.min(window.innerHeight - button.offsetHeight - 8, newTop));`
           : ''
       }
       button.style.right = 'auto';
       button.style.bottom = 'auto';
       button.style.left = newLeft + 'px';
       button.style.top = newTop + 'px';
     }
   }

   function onDragEnd() {
     isDragging = false;
     document.removeEventListener('mousemove', onDragMove);
     document.removeEventListener('mouseup', onDragEnd);
     document.removeEventListener('touchmove', onDragMove);
     document.removeEventListener('touchend', onDragEnd);
   }

   button.addEventListener('mousedown', startDrag);
   button.addEventListener('touchstart', startDrag, { passive: true });

   button.addEventListener('click', function() {
     if (didDrag) {
       didDrag = false;
       return;
     }
     triggerAction();
   });`
      : `
   button.addEventListener('click', triggerAction);`;

    const fullCode = `// floater.js by JesseRoper — https://fstudio.jessejesse.com
(function() {
   var style = document.createElement('style');
   style.innerHTML = \`
     .${prefix}-floating-button {
       position: fixed;
       ${posVert}
       ${posHoriz}
       display: flex;
       justify-content: center;
       align-items: center;
       cursor: ${state.draggable ? 'grab' : 'pointer'};
       box-shadow: ${shadowVal};
       transition: background-color 0.3s ease, transform 0.2s ease;
       z-index: ${state.zIndex};
       border-radius: ${state.radius}%;
       width: ${state.size}px;
       height: ${state.size}px;${isImageSource ? '' : `\n       background-color: ${state.bgColor};`}${borderCss ? `\n       ${borderCss}` : ''}${bgImageCss}${idleAnimCss}
       user-select: none;
       touch-action: none;
     }

     .${prefix}-floating-button:hover {
       ${isImageSource ? 'transform: scale(1.06);' : `background-color: ${hoverRgba};`}
     }${popupCss}${tooltipCss}${rumbleCss}${idleKeyframesCss}
   \`;
   document.head.appendChild(style);

   var button = document.createElement('div');
   button.className = '${prefix}-floating-button';
   button.setAttribute('role', 'button');
   button.setAttribute('tabindex', '0');
   button.setAttribute('aria-label', '${escapeJsString(state.tooltipText || 'Open floater.js widget')}');${buttonContentJs}
   document.body.appendChild(button);
${tooltipJs}
${actionJs}
${longPressJs}
${dragJs}

   button.addEventListener('keydown', function(e) {
     if (e.key === 'Enter' || e.key === ' ') {
       e.preventDefault();
       triggerAction();
     }
   });
})();
`;

    if (!minified) {
      return fullCode;
    }

    // Safe minifier: strips only full-line comments and indentation without touching URLs or strings
    return (
      '/* floater.js by JesseRoper */\n' +
      fullCode
        .replace(/^\s*\/\/[^\n]*$/gm, '')
        .replace(/^[ \t]+/gm, '')
        .replace(/\n{2,}/g, '\n')
        .trim()
    );
  }

  function getActiveScriptSrc() {
    if (publishedRecord && publishedRecord.id === sanitizeId(state.instanceId)) {
      return publishedRecord.scriptUrl;
    }
    return 'floater.js';
  }

  function generateTestHtml() {
    const src = getActiveScriptSrc();
    const isRemote = src.startsWith('http');
    const scriptTag = `<script src="${src}" defer></script>`;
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
      min-height: 90px;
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
    <p>${isRemote ? "One simple script. That's all it takes." : "Keep floater.js in the same folder — one simple script, that's all it takes."}</p>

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

  function generateStandaloneHtml() {
    const js = generateFloaterJs(false).replace(/<\/script>/gi, '<\\/script>');
    const src = getActiveScriptSrc();
    const displayTag = src.startsWith('http')
      ? `<script src="${src}" defer></script>`
      : `<script src="https://cdn.jsdelivr.net/npm/floater-js@3.1.0" defer></script>`;
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Floater Standalone — floater.js by JesseRoper</title>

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
      min-height: 90px;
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
    <p>Standalone preview with your custom floater.js embedded inline.</p>

    <div class="code-card">
      <div class="code-header">
        <span>Floater.js · HTML</span>
        <button id="copyButton" onclick="copyCode()">
          Copy Code
        </button>
      </div>

      <textarea id="code" readonly spellcheck="false">${displayTag}</textarea>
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
  <script>
${js}
  </script>
</body>
</html>
`;
  }

  function generateCdnTagSnippet() {
    const id = sanitizeId(state.instanceId);
    const attrs = [
      `  src="https://cdn.jsdelivr.net/npm/floater-js@3.1.0"`,
      `  data-id="${escapeHtml(id)}"`,
      `  data-url="${escapeHtml(state.targetUrl || 'https://jessejesse.com')}"`,
    ];
    if (state.actionMode === 'link') attrs.push(`  data-action="link"`);
    if (state.sourceType === 'image' && state.imageUrl) {
      attrs.push(`  data-image="${escapeHtml(state.imageUrl)}"`);
    } else if (state.sourceType === 'text' && state.glyphText) {
      attrs.push(`  data-text="${escapeHtml(state.glyphText)}"`);
    }
    if (state.showTooltip) {
      attrs.push(`  data-tooltip="${escapeHtml(state.tooltipText || '')}"`);
      attrs.push(`  data-tooltip-bg="${escapeHtml(state.tooltipBg)}"`);
      attrs.push(`  data-tooltip-color="${escapeHtml(state.tooltipColor)}"`);
    } else {
      attrs.push(`  data-tooltip=""`);
    }
    if (state.corner !== 'bottom-right') attrs.push(`  data-corner="${escapeHtml(state.corner)}"`);
    if (Number(state.size) !== 60) attrs.push(`  data-size="${Number(state.size)}"`);
    if (Number(state.radius) !== 50) attrs.push(`  data-radius="${Number(state.radius)}%"`);
    if (!state.draggable) attrs.push(`  data-draggable="false"`);
    if (!state.longPressEnabled) attrs.push(`  data-long-press="false"`);
    if (state.idleAnim && state.idleAnim !== 'none') attrs.push(`  data-idle="${escapeHtml(state.idleAnim)}"`);
    attrs.push(`  defer`);

    const tag = `<script\n${attrs.join('\n')}\n></script>`;
    return `<!-- 1. Zero-Build jsDelivr Global CDN (floater-js@3.1.0 by JesseRoper) -->\n${tag}\n\n<!-- 2. unpkg CDN Mirror -->\n<script src="https://unpkg.com/floater-js@3.1.0" data-url="${escapeHtml(state.targetUrl || 'https://jessejesse.com')}" data-tooltip="${escapeHtml(state.tooltipText || 'JesseJesse.com')}" defer></script>\n\n<!-- 3. Official Edge CDN (fstudio.jessejesse.com) -->\n<script src="https://fstudio.jessejesse.com/floater.js" defer></script>\n`;
  }

  function generateFrameworksSnippet() {
    const id = sanitizeId(state.instanceId);
    const scriptSrc = getActiveScriptSrc();
    const isHosted = scriptSrc.startsWith('http');
    const configLines = [
      `  id: '${escapeJsString(id)}',`,
      `  url: '${escapeJsString(state.targetUrl || 'https://jessejesse.com')}',`,
      `  action: '${escapeJsString(state.actionMode)}',`,
    ];
    if (state.sourceType === 'image' && state.imageUrl) {
      configLines.push(`  image: '${escapeJsString(state.imageUrl)}',`);
    } else if (state.sourceType === 'text' && state.glyphText) {
      configLines.push(`  text: '${escapeJsString(state.glyphText)}',`);
    }
    configLines.push(
      `  tooltip: '${escapeJsString(state.showTooltip ? state.tooltipText : '')}',`,
      `  tooltipBg: '${escapeJsString(state.tooltipBg)}',`,
      `  tooltipColor: '${escapeJsString(state.tooltipColor)}',`,
      `  tooltipOpacity: ${Math.round((Number(state.hoverOpacity) || 85)) / 100},`,
      `  corner: '${escapeJsString(state.corner)}',`,
      `  size: ${Number(state.size)},`,
      `  radius: '${Number(state.radius)}%',`,
      `  draggable: ${Boolean(state.draggable)},`,
      `  longPress: ${Boolean(state.longPressEnabled)},`,
      `  vibrate: ${Boolean(state.vibrateEnabled)},`,
      `  idleAnimation: '${escapeJsString(state.idleAnim || 'none')}',`
    );

    return `// =========================================================================
// 1. Install floater-js from npm (ESM + CJS + TypeScript + React Logo)
// =========================================================================
//   npm install floater-js
//
// Package: https://www.npmjs.com/package/floater-js
// Docs:    https://fstudio.jessejesse.com/docs
// GitHub:  https://github.com/lightfighter719/floater-studio

import Floater from 'floater-js';

const widget = Floater.create({
${configLines.join('\n')}
});

widget.on('open', (e) => console.log('Opened:', e.url));


// =========================================================================
// 2. React / Next.js Client Component (Zero-Leak Lifecycle)
// =========================================================================
'use client';
import { useEffect } from 'react';
import Floater from 'floater-js';
import { FloaterLogo } from 'floater-js/logo';

export function FloaterWidget() {
  useEffect(() => {
    const instance = Floater.create({
${configLines.map((l) => '    ' + l).join('\n')}
    });
    return () => instance.destroy();
  }, []);

  return null;
}

export function BrandBadge() {
  return <FloaterLogo size={40} color="#371a94" />;
}


// =========================================================================
// 3. Permanent Global Edge Embed & jsDelivr CDN
// =========================================================================
// ${isHosted ? 'Your widget is live globally:' : 'Click "Publish Embed" to host permanently on Cloudflare KV:'}
//   <script src="${isHosted ? scriptSrc : `${window.location.origin}/b/${id}.js`}" defer></script>
//
// Zero-Build CDN:
//   <script src="https://cdn.jsdelivr.net/npm/floater-js@3.1.0" defer></script>
`;
  }

  // =========================================================================
  // Lightweight Syntax Highlighter
  // =========================================================================

  function highlightCode(raw, mode) {
    const escaped = escapeHtml(raw);
    if (mode === 'html') {
      return escaped
        .replace(/(&lt;\/?[a-zA-Z0-9!-]+)/g, '<span class="tok-tag">$1</span>')
        .replace(/([a-zA-Z-]+)=(&quot;[^&]*&quot;)/g, '<span class="tok-atr">$1</span>=<span class="tok-str">$2</span>');
    }

    // JS / TS highlighting via single-pass token regex to avoid nested span corruption
    const tokenRe =
      /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|'[^'\\]*(?:\\.[^'\\]*)*'|`[^`]*`|\b(?:var|let|const|function|return|if|else|new|import|from|export|true|false|null)\b|\b\d+(?:\.\d+)?\b)/g;

    return escaped.replace(tokenRe, (match) => {
      if (match.startsWith('//') || match.startsWith('/*')) {
        return `<span class="tok-com">${match}</span>`;
      }
      if (match.startsWith("'") || match.startsWith('`')) {
        return `<span class="tok-str">${match}</span>`;
      }
      if (/^\d/.test(match)) {
        return `<span class="tok-num">${match}</span>`;
      }
      return `<span class="tok-kw">${match}</span>`;
    });
  }

  // =========================================================================
  // Zero-Dependency Pure-JS ZIP Writer (Store Mode + CRC32)
  // =========================================================================

  const crcTable = (function () {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function buildZipBlob(files) {
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    files.forEach((file) => {
      const nameBytes = encoder.encode(file.name);
      const dataBytes = encoder.encode(file.content);
      const crc = crc32(dataBytes);

      const localHeader = new ArrayBuffer(30);
      const lv = new DataView(localHeader);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);

      localParts.push(new Uint8Array(localHeader), nameBytes, dataBytes);

      const centralHeader = new ArrayBuffer(46);
      const cv = new DataView(centralHeader);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);

      centralParts.push(new Uint8Array(centralHeader), nameBytes);
      offset += 30 + nameBytes.length + dataBytes.length;
    });

    let centralSize = 0;
    centralParts.forEach((p) => {
      centralSize += p.length;
    });

    const eocd = new ArrayBuffer(22);
    const ev = new DataView(eocd);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, new Uint8Array(eocd)], {
      type: 'application/zip',
    });
  }

  function downloadBundleZip() {
    const js = generateFloaterJs(minifyJs);
    const html = generateTestHtml();
    const standalone = generateStandaloneHtml();
    const cdnHtml = generateCdnTagSnippet();
    const readme = `floater.js Export Bundle — by JesseRoper
=========================================

Files included:
- floater.js      : Self-contained floater.js widget script
- index.html      : Ready-to-run host page loading floater.js
- standalone.html : Single-file HTML with floater.js embedded inline
- cdn-tag.html    : Zero-build jsDelivr / unpkg / edge CDN embed tags

Docs & Visual Studio:
  https://fstudio.jessejesse.com
  https://fstudio.jessejesse.com/docs

npm Package:
  npm i floater-js
  https://www.npmjs.com/package/floater-js
`;
    const zipBlob = buildZipBlob([
      { name: 'floater.js', content: js },
      { name: 'index.html', content: html },
      { name: 'standalone.html', content: standalone },
      { name: 'cdn-tag.html', content: cdnHtml },
      { name: 'README.txt', content: readme },
    ]);
    triggerDownload(`floater-${sanitizeId(state.instanceId)}.zip`, zipBlob, 'application/zip');
    showGlobalToast('Downloaded floater-bundle .ZIP (5 files)');
  }

  // =========================================================================
  // Live Stage Renderer
  // =========================================================================

  function renderDemoIframeSrcdoc() {
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  body {
    margin: 0;
    height: 100vh;
    overflow: hidden;
    background: #14171f;
    color: #eef1f6;
    font-family: system-ui, -apple-system, sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 24px;
    box-sizing: border-box;
    text-align: center;
  }
  .tag {
    font-family: ui-monospace, monospace;
    font-size: 11px;
    color: #ff6436;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 10px;
  }
  h2 { margin: 0 0 8px 0; font-size: 20px; }
  p { margin: 0 0 18px 0; color: #9aa1b0; font-size: 13px; max-width: 380px; line-height: 1.5; }
  .url {
    font-family: ui-monospace, monospace;
    font-size: 12px;
    background: #0d0f14;
    border: 1px solid rgba(255,255,255,0.12);
    padding: 8px 12px;
    border-radius: 6px;
    color: #86efac;
    word-break: break-all;
  }
</style>
</head>
<body>
  <div class="tag">Floater.js Modal Preview</div>
  <h2>${escapeHtml(state.iframeTitle || 'Floater Content')}</h2>
  <p>Your exported script embeds this URL live inside an iframe. Switch back to Live URL anytime to load the remote page directly.</p>
  <div class="url">${escapeHtml(state.targetUrl)}</div>
</body>
</html>`;
  }

  function renderPreviewButton() {
    const btn = el.previewBtn;
    const inner = el.previewInner;
    const tip = el.previewTooltip;
    const shadowVal = SHADOW_PRESETS[state.shadow] || SHADOW_PRESETS.classic;
    const imgSrc = getActiveImageSrc();
    const isImageSource = (state.sourceType === 'image' || state.sourceType === 'upload') && Boolean(imgSrc);

    btn.style.width = `${state.size}px`;
    btn.style.height = `${state.size}px`;
    btn.style.borderRadius = `${state.radius}%`;
    btn.style.boxShadow = shadowVal;
    btn.style.backgroundColor = isImageSource ? 'transparent' : state.bgColor;
    btn.style.border = state.borderWidth > 0 ? `${state.borderWidth}px solid ${state.borderColor}` : 'none';
    btn.style.cursor = state.draggable ? 'grab' : 'pointer';

    if (isImageSource) {
      btn.style.backgroundImage = `url('${imgSrc.replace(/'/g, "\\'")}')`;
      btn.style.backgroundSize = state.imageFit;
      btn.style.backgroundPosition = 'center';
      btn.style.backgroundRepeat = 'no-repeat';
      inner.innerHTML = '';
    } else if (state.sourceType === 'icon') {
      btn.style.backgroundImage = 'none';
      const iconObj = BUILTIN_ICONS[state.iconKey] || BUILTIN_ICONS.globe;
      inner.innerHTML = iconObj.svg;
      inner.style.color = state.iconColor;
    } else {
      btn.style.backgroundImage = 'none';
      inner.textContent = state.glyphText || 'JR';
      inner.style.color = state.glyphColor;
      inner.style.fontSize = `${state.glyphSize}px`;
    }

    // Idle animation class
    btn.classList.remove('anim-float', 'anim-pulse');
    if (state.idleAnim === 'float') btn.classList.add('anim-float');
    if (state.idleAnim === 'pulse') btn.classList.add('anim-pulse');

    // Position: either custom dragged coords or anchor corner
    const isTop = state.corner.startsWith('top');
    const isLeft = state.corner.endsWith('left');

    if (customDragPos) {
      btn.style.top = `${customDragPos.top}px`;
      btn.style.left = `${customDragPos.left}px`;
      btn.style.bottom = 'auto';
      btn.style.right = 'auto';
      el.telemetry.textContent = `DRAGGED: ${Math.round(customDragPos.left)}px, ${Math.round(customDragPos.top)}px`;
    } else {
      btn.style.top = isTop ? `${state.offsetY}px` : 'auto';
      btn.style.bottom = !isTop ? `${state.offsetY}px` : 'auto';
      btn.style.left = isLeft ? `${state.offsetX}px` : 'auto';
      btn.style.right = !isLeft ? `${state.offsetX}px` : 'auto';
      el.telemetry.textContent = `ANCHOR: ${state.corner} (${state.offsetX}×${state.offsetY})`;
    }

    // Tooltip styling
    tip.textContent = state.tooltipText;
    tip.style.display = state.showTooltip && state.tooltipText.trim() ? 'block' : 'none';
    tip.style.backgroundColor = hexToRgba(state.tooltipBg, state.tooltipOpacity ?? 85);
    tip.style.color = state.tooltipColor;
    const tipBelow = customDragPos ? customDragPos.top < 56 : isTop;
    tip.classList.toggle('below', tipBelow);

    // Popup styling
    el.previewPopup.style.maxWidth = `${state.popupMaxWidth}px`;
    el.previewPopup.style.backgroundColor = state.popupBg;
    el.previewPopup.style.padding = `${state.popupPadding}px`;
    el.previewPopup.style.borderRadius = `${state.popupRadius}px`;
    el.previewCloseBtn.style.backgroundColor = state.closeBg;
    el.previewIframeWrap.style.height = `${Math.min(state.popupHeight, 340)}px`;
    el.previewPopupUrlLabel.textContent = state.targetUrl || 'about:blank';

    if (popupIsOpen) {
      syncPreviewIframeSource();
    }
  }

  let tooltipFlashTimer = null;
  function flashTooltipPreview() {
    if (!state.showTooltip || !state.tooltipText.trim()) return;
    el.previewTooltip.classList.add('visible');
    clearTimeout(tooltipFlashTimer);
    tooltipFlashTimer = setTimeout(() => {
      el.previewTooltip.classList.remove('visible');
    }, 1800);
  }

  function syncPreviewIframeSource() {
    if (useDemoEmbed) {
      el.previewIframe.removeAttribute('src');
      el.previewIframe.srcdoc = renderDemoIframeSrcdoc();
      el.btnToggleFallback.textContent = 'Load Live URL';
    } else {
      el.previewIframe.removeAttribute('srcdoc');
      el.previewIframe.src = state.targetUrl || 'about:blank';
      el.btnToggleFallback.textContent = 'Use Demo Card';
    }
  }

  function openPreviewPopup() {
    if (state.actionMode === 'link') {
      showStageToast(`Opens ${state.targetUrl}${state.linkNewTab ? ' in a new tab' : ''}`);
      return;
    }
    popupIsOpen = true;
    syncPreviewIframeSource();
    if (state.useBackdrop) {
      el.previewBackdrop.classList.add('open');
    } else {
      el.previewBackdrop.classList.remove('open');
    }
    el.previewPopup.style.display = 'flex';
    requestAnimationFrame(() => {
      el.previewPopup.classList.add('open');
    });
  }

  function closePreviewPopup() {
    popupIsOpen = false;
    el.previewBackdrop.classList.remove('open');
    el.previewPopup.classList.remove('open');
    setTimeout(() => {
      if (!popupIsOpen) {
        el.previewPopup.style.display = 'none';
      }
    }, 240);
  }

  function triggerPreviewRumble(withOpen) {
    el.previewBtn.classList.remove('long-press');
    void el.previewBtn.offsetWidth;
    el.previewBtn.classList.add('long-press');
    if (state.vibrateEnabled && navigator.vibrate) {
      navigator.vibrate(200);
    }
    showStageToast(
      state.vibrateEnabled
        ? `RUMBLE + VIBRATE(200ms) after ${state.longPressMs}ms`
        : `RUMBLE triggered (${state.longPressMs}ms)`
    );
    setTimeout(() => {
      el.previewBtn.classList.remove('long-press');
      if (withOpen) openPreviewPopup();
    }, 320);
  }

  // =========================================================================
  // KV Permanent Embed Storage & Saved Buttons
  // =========================================================================

  function getSavedButtons() {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function setSavedButtons(list) {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(list.slice(0, 30)));
    } catch {
      // Ignore storage quota issues
    }
  }

  function getStoredEditToken(id) {
    const found = getSavedButtons().find((item) => item.id === id);
    return found ? found.editToken || '' : '';
  }

  function upsertSavedButton(record) {
    const list = getSavedButtons().filter((item) => item.id !== record.id);
    list.unshift({
      id: record.id,
      label: state.tooltipText || record.id,
      scriptUrl: record.scriptUrl,
      embedTag: record.embedTag,
      editUrl: record.editUrl,
      editToken: record.editToken,
      updatedAt: record.updatedAt,
    });
    setSavedButtons(list);
    renderSavedButtons();
  }

  function renderSavedButtons() {
    const list = getSavedButtons();
    el.savedCountBadge.textContent = String(list.length);
    if (!list.length) {
      el.savedButtonsList.innerHTML =
        '<div class="saved-empty">No published buttons yet. Click <strong>Publish Embed</strong> in the top bar to save your first permanent link.</div>';
      return;
    }

    el.savedButtonsList.innerHTML = '';
    list.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'saved-item';

      const info = document.createElement('div');
      info.className = 'saved-item-info';

      const title = document.createElement('span');
      title.className = 'saved-item-title';
      title.textContent = item.label || item.id;

      const sub = document.createElement('span');
      sub.className = 'saved-item-id mono';
      sub.textContent = `/b/${item.id}.js`;

      info.appendChild(title);
      info.appendChild(sub);

      const actions = document.createElement('div');
      actions.className = 'saved-item-actions';

      const loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'micro-btn';
      loadBtn.textContent = 'Load';
      loadBtn.addEventListener('click', () => loadButtonFromServer(item.id));

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'micro-btn';
      copyBtn.textContent = 'Copy Tag';
      copyBtn.addEventListener('click', () => {
        copyToClipboard(item.embedTag, `Copied embed tag for ${item.id}`);
      });

      actions.appendChild(loadBtn);
      actions.appendChild(copyBtn);
      row.appendChild(info);
      row.appendChild(actions);
      el.savedButtonsList.appendChild(row);
    });
  }

  function renderEmbedPanel() {
    const currentId = sanitizeId(state.instanceId);
    const matchesCurrent = publishedRecord && publishedRecord.id === currentId;

    el.embedLiveDot.classList.toggle('published', Boolean(matchesCurrent));

    if (matchesCurrent) {
      el.embedStatusBadge.textContent = 'LIVE IN KV';
      el.embedStatusBadge.classList.add('live');
      el.embedMetaText.textContent = `Permanent ID: ${publishedRecord.id} • ${formatBytes(publishedRecord.bytes)}`;
      el.embedScriptTag.textContent = publishedRecord.embedTag;
      el.btnCopyEmbedTag.disabled = false;
      el.btnCopyEditUrl.style.display = 'inline-flex';
      el.embedUrlRow.style.display = 'flex';
      el.embedDirectLink.href = publishedRecord.scriptUrl;
      el.embedDirectLink.textContent = publishedRecord.scriptUrl;
      el.btnPublishPanel.textContent = isPublishing ? 'Updating...' : 'Update Live Embed';
      el.btnPublishTopLabel.textContent = isPublishing ? 'Saving...' : 'Update Embed';
      el.btnPublishDeck.textContent = isPublishing ? 'Saving...' : 'Update Embed';
    } else {
      el.embedStatusBadge.textContent = 'NOT PUBLISHED';
      el.embedStatusBadge.classList.remove('live');
      el.embedMetaText.textContent = `Will publish to ${window.location.origin}/b/${currentId}.js`;
      el.embedScriptTag.textContent = `<!-- Click "Publish Permanent Embed" to host /b/${currentId}.js -->`;
      el.btnCopyEmbedTag.disabled = true;
      el.btnCopyEditUrl.style.display = 'none';
      el.embedUrlRow.style.display = 'none';
      el.btnPublishPanel.textContent = isPublishing ? 'Publishing...' : 'Publish Permanent Embed';
      el.btnPublishTopLabel.textContent = isPublishing ? 'Saving...' : 'Publish Embed';
      el.btnPublishDeck.textContent = isPublishing ? 'Saving...' : 'Publish Embed';
    }
  }

  function activateCodeTab(tabName) {
    activeCodeTab = tabName;
    document.querySelectorAll('[data-code-tab]').forEach((b) => {
      const act = b.dataset.codeTab === tabName;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', String(act));
    });
    renderCodeDeck();
  }

  async function publishCurrentButton() {
    if (isPublishing) return;
    isPublishing = true;
    renderEmbedPanel();

    try {
      const id = sanitizeId(state.instanceId);
      const editToken = getStoredEditToken(id);
      const script = generateFloaterJs(true);

      const res = await fetch('/api/buttons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id,
          script,
          config: state,
          editToken: editToken || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        showGlobalToast(data.error || 'Could not publish button');
        isPublishing = false;
        renderEmbedPanel();
        return;
      }

      publishedRecord = data;
      upsertSavedButton(data);

      try {
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set('id', data.id);
        window.history.replaceState({}, '', nextUrl.toString());
      } catch {
        // Ignore history restriction
      }

      activateCodeTab('embed');
      showGlobalToast(data.updated ? `Updated live embed /b/${data.id}.js` : `Published permanent embed /b/${data.id}.js`);
    } catch {
      showGlobalToast('Network error while saving to KV');
    } finally {
      isPublishing = false;
      renderEmbedPanel();
      renderCodeDeck();
    }
  }

  async function loadButtonFromServer(id) {
    try {
      const res = await fetch(`/api/buttons/${encodeURIComponent(id)}`);
      if (!res.ok) {
        showGlobalToast(`Saved button "${id}" not found`);
        return;
      }
      const data = await res.json();
      if (data.config && typeof data.config === 'object') {
        state = { ...PRESETS['jr-classic'], ...data.config, instanceId: data.id };
      }
      publishedRecord = data;
      customDragPos = null;
      syncControlsFromState();
      activateCodeTab('embed');
      showGlobalToast(`Loaded published button: ${data.id}`);
    } catch {
      showGlobalToast('Could not load saved button');
    }
  }

  // =========================================================================
  // Code Deck Renderer
  // =========================================================================

  function getActiveCodePayload() {
    if (activeCodeTab === 'embed') {
      const currentId = sanitizeId(state.instanceId);
      const tag =
        publishedRecord && publishedRecord.id === currentId
          ? publishedRecord.embedTag
          : `<script src="${window.location.origin}/b/${currentId}.js" defer></script>`;
      return {
        filename: `floater-${currentId}-embed.html`,
        mime: 'text/html;charset=utf-8',
        mode: 'html',
        code: tag,
      };
    }
    if (activeCodeTab === 'cdn') {
      return {
        filename: 'floater-cdn.html',
        mime: 'text/html;charset=utf-8',
        mode: 'html',
        code: generateCdnTagSnippet(),
      };
    }
    if (activeCodeTab === 'js') {
      return {
        filename: 'floater.js',
        mime: 'application/javascript;charset=utf-8',
        mode: 'js',
        code: generateFloaterJs(minifyJs),
      };
    }
    if (activeCodeTab === 'html') {
      return {
        filename: 'index.html',
        mime: 'text/html;charset=utf-8',
        mode: 'html',
        code: generateTestHtml(),
      };
    }
    if (activeCodeTab === 'standalone') {
      return {
        filename: 'standalone.html',
        mime: 'text/html;charset=utf-8',
        mode: 'html',
        code: generateStandaloneHtml(),
      };
    }
    return {
      filename: 'floater-integration.jsx',
      mime: 'text/plain;charset=utf-8',
      mode: 'js',
      code: generateFrameworksSnippet(),
    };
  }

  function renderCodeDeck() {
    const jsCode = generateFloaterJs(minifyJs);
    const bytes = new TextEncoder().encode(jsCode).length;
    el.sizeBadgeJs.textContent = formatBytes(bytes);

    el.minifyWrap.style.display = activeCodeTab === 'js' ? 'inline-flex' : 'none';

    const isEmbedTab = activeCodeTab === 'embed';
    el.embedPanel.style.display = isEmbedTab ? 'block' : 'none';
    el.codeViewerWrap.style.display = isEmbedTab ? 'none' : 'block';
    renderEmbedPanel();

    if (!isEmbedTab) {
      const payload = getActiveCodePayload();
      el.codeOutput.innerHTML = highlightCode(payload.code, payload.mode);
    }
  }

  function updateAll() {
    renderPreviewButton();
    renderCodeDeck();
  }

  // =========================================================================
  // Sync UI Controls From State (used on init, presets, JSON import)
  // =========================================================================

  function syncControlsFromState() {
    el.instanceId.value = state.instanceId;
    el.tooltipText.value = state.tooltipText;
    el.imageUrl.value = state.imageUrl;
    el.imageFit.value = state.imageFit;
    el.iconColor.value = state.iconColor;
    el.iconColorHex.value = state.iconColor;
    el.glyphText.value = state.glyphText;
    el.glyphColor.value = state.glyphColor;
    el.glyphColorHex.value = state.glyphColor;
    el.glyphSize.value = state.glyphSize;
    el.valGlyphSize.textContent = `${state.glyphSize}px`;

    el.size.value = state.size;
    el.valSize.textContent = `${state.size}px`;
    el.radius.value = state.radius;
    el.valRadius.textContent = `${state.radius}%`;

    const tipOpacity = state.tooltipOpacity ?? 85;
    el.tooltipBg.value = state.tooltipBg;
    el.tooltipBgHex.value = state.tooltipBg;
    el.tooltipColor.value = state.tooltipColor;
    el.tooltipColorHex.value = state.tooltipColor;
    el.tooltipOpacity.value = tipOpacity;
    el.valTooltipOpacity.textContent = `${tipOpacity}%`;

    el.shadow.value = state.shadow;
    el.borderWidth.value = state.borderWidth;
    el.valBorderWidth.textContent = `${state.borderWidth}px`;
    el.borderColor.value = state.borderColor;

    el.offsetX.value = state.offsetX;
    el.valOffsetX.textContent = `${state.offsetX}px`;
    el.offsetY.value = state.offsetY;
    el.valOffsetY.textContent = `${state.offsetY}px`;
    el.zIndex.value = state.zIndex;

    el.targetUrl.value = state.targetUrl;
    el.toggleLinkNewTab.checked = state.linkNewTab;
    el.rowLinkNewTab.style.display = state.actionMode === 'link' ? 'flex' : 'none';

    el.toggleTooltip.checked = state.showTooltip;

    el.toggleDraggable.checked = state.draggable;
    el.toggleClamp.checked = state.clampViewport;
    el.toggleLongpress.checked = state.longPressEnabled;
    el.longpressMs.value = state.longPressMs;
    el.valLongpressMs.textContent = `${state.longPressMs}ms`;
    el.toggleVibrate.checked = state.vibrateEnabled;
    el.idleAnim.value = state.idleAnim;

    el.popupMaxW.value = state.popupMaxWidth;
    el.valPopupMaxW.textContent = `${state.popupMaxWidth}px`;
    el.popupHeight.value = state.popupHeight;
    el.valPopupHeight.textContent = `${state.popupHeight}px`;
    el.popupRadius.value = state.popupRadius;
    el.valPopupRadius.textContent = `${state.popupRadius}px`;
    el.popupPadding.value = state.popupPadding;
    el.valPopupPadding.textContent = `${state.popupPadding}px`;
    el.popupBg.value = state.popupBg;
    el.popupBgHex.value = state.popupBg;
    el.closeBg.value = state.closeBg;
    el.closeBgHex.value = state.closeBg;
    el.iframeTitle.value = state.iframeTitle;
    el.toggleBackdrop.checked = state.useBackdrop;
    el.toggleEscClose.checked = state.escClose;

    // Source tabs
    document.querySelectorAll('[data-source]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.source === state.sourceType);
    });
    document.querySelectorAll('.source-pane').forEach((pane) => {
      pane.classList.toggle('active', pane.id === `source-pane-${state.sourceType}`);
    });

    // Action tabs
    document.querySelectorAll('[data-action]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.action === state.actionMode);
    });

    // Corner buttons
    document.querySelectorAll('[data-corner]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.corner === state.corner);
    });

    renderIconPicker();
    updateAll();
  }

  // =========================================================================
  // Bind Inspector & Stage Events
  // =========================================================================

  function bindColorPair(colorInput, hexInput, stateKey, afterChange) {
    colorInput.addEventListener('input', () => {
      state[stateKey] = colorInput.value;
      hexInput.value = colorInput.value;
      updateAll();
      if (afterChange) afterChange();
    });
    hexInput.addEventListener('input', () => {
      const val = hexInput.value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(val)) {
        state[stateKey] = val;
        colorInput.value = val;
        updateAll();
        if (afterChange) afterChange();
      }
    });
  }

  function bindRange(rangeInput, badgeEl, unit, stateKey, afterChange) {
    rangeInput.addEventListener('input', () => {
      state[stateKey] = Number(rangeInput.value);
      badgeEl.textContent = `${state[stateKey]}${unit}`;
      updateAll();
      if (afterChange) afterChange();
    });
  }

  function bindEvents() {
    // Inspector main tabs
    document.querySelectorAll('.inspector-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.inspector-tabs .tab-btn').forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });
        document.querySelectorAll('.tab-panel').forEach((p) => {
          p.classList.toggle('active', p.id === `panel-${target}`);
        });
      });
    });

    // Topbar presets
    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.preset;
        if (!PRESETS[key]) return;
        document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('active', b === btn));
        state = { ...PRESETS[key] };
        customDragPos = null;
        closePreviewPopup();
        syncControlsFromState();
        showGlobalToast(`Loaded "${btn.textContent}" preset`);
      });
    });

    // Topbar actions
    document.getElementById('copy-npm-top').addEventListener('click', () => {
      copyToClipboard('npm i floater-js', 'Copied: npm i floater-js');
    });
    document.getElementById('btn-export-zip-top').addEventListener('click', downloadBundleZip);
    el.btnPublishTop.addEventListener('click', publishCurrentButton);
    el.btnPublishDeck.addEventListener('click', publishCurrentButton);
    el.btnPublishPanel.addEventListener('click', publishCurrentButton);

    el.btnCopyEmbedTag.addEventListener('click', () => {
      if (publishedRecord) {
        copyToClipboard(publishedRecord.embedTag, 'Copied permanent <script> embed tag');
      }
    });
    el.btnCopyEditUrl.addEventListener('click', () => {
      if (publishedRecord) {
        copyToClipboard(publishedRecord.editUrl, 'Copied studio edit link');
      }
    });

    // Inline copy buttons (Saved / CLI tab)
    document.querySelectorAll('.copy-inline').forEach((btn) => {
      btn.addEventListener('click', () => {
        const txt = btn.dataset.copy;
        copyToClipboard(txt, `Copied: ${txt}`);
      });
    });

    // Regenerate Scoped ID
    document.getElementById('btn-regen-id').addEventListener('click', () => {
      const rand = String(Math.floor(1000000000 + Math.random() * 8999999999));
      state.instanceId = rand;
      el.instanceId.value = rand;
      updateAll();
      showGlobalToast(`Generated new ID: ${rand}`);
    });

    // Text & URL inputs
    el.instanceId.addEventListener('input', () => {
      state.instanceId = sanitizeId(el.instanceId.value);
      updateAll();
    });
    el.tooltipText.addEventListener('input', () => {
      state.tooltipText = el.tooltipText.value;
      updateAll();
      flashTooltipPreview();
    });
    el.imageUrl.addEventListener('input', () => {
      state.imageUrl = el.imageUrl.value;
      updateAll();
    });
    el.imageFit.addEventListener('change', () => {
      state.imageFit = el.imageFit.value;
      updateAll();
    });
    el.glyphText.addEventListener('input', () => {
      state.glyphText = el.glyphText.value;
      updateAll();
    });
    el.shadow.addEventListener('change', () => {
      state.shadow = el.shadow.value;
      updateAll();
    });
    el.borderColor.addEventListener('input', () => {
      state.borderColor = el.borderColor.value;
      updateAll();
    });
    el.zIndex.addEventListener('input', () => {
      state.zIndex = Math.max(1, Number(el.zIndex.value) || 1000);
      updateAll();
    });
    el.targetUrl.addEventListener('input', () => {
      state.targetUrl = el.targetUrl.value.trim() || 'https://jessejesse.com';
      updateAll();
    });
    el.iframeTitle.addEventListener('input', () => {
      state.iframeTitle = el.iframeTitle.value;
      updateAll();
    });
    el.idleAnim.addEventListener('change', () => {
      state.idleAnim = el.idleAnim.value;
      updateAll();
    });

    // Color pairs (Tooltip Background & Tooltip Text flash the live tooltip immediately)
    bindColorPair(el.tooltipBg, el.tooltipBgHex, 'tooltipBg', flashTooltipPreview);
    bindColorPair(el.tooltipColor, el.tooltipColorHex, 'tooltipColor', flashTooltipPreview);
    bindColorPair(el.iconColor, el.iconColorHex, 'iconColor');
    bindColorPair(el.glyphColor, el.glyphColorHex, 'glyphColor');
    bindColorPair(el.popupBg, el.popupBgHex, 'popupBg');
    bindColorPair(el.closeBg, el.closeBgHex, 'closeBg');

    // Ranges
    bindRange(el.size, el.valSize, 'px', 'size');
    bindRange(el.radius, el.valRadius, '%', 'radius');
    bindRange(el.tooltipOpacity, el.valTooltipOpacity, '%', 'tooltipOpacity', flashTooltipPreview);
    bindRange(el.borderWidth, el.valBorderWidth, 'px', 'borderWidth');
    bindRange(el.glyphSize, el.valGlyphSize, 'px', 'glyphSize');
    bindRange(el.offsetX, el.valOffsetX, 'px', 'offsetX');
    bindRange(el.offsetY, el.valOffsetY, 'px', 'offsetY');
    bindRange(el.longpressMs, el.valLongpressMs, 'ms', 'longPressMs');
    bindRange(el.popupMaxW, el.valPopupMaxW, 'px', 'popupMaxWidth');
    bindRange(el.popupHeight, el.valPopupHeight, 'px', 'popupHeight');
    bindRange(el.popupRadius, el.valPopupRadius, 'px', 'popupRadius');
    bindRange(el.popupPadding, el.valPopupPadding, 'px', 'popupPadding');

    // Visual source switcher
    document.querySelectorAll('[data-source]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sourceType = btn.dataset.source;
        document.querySelectorAll('[data-source]').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.source-pane').forEach((p) => {
          p.classList.toggle('active', p.id === `source-pane-${state.sourceType}`);
        });
        updateAll();
      });
    });

    // Image file upload -> Base64 data URI
    function handleImageFile(file) {
      if (!file || !file.type.startsWith('image/')) {
        showGlobalToast('Please select an image file (PNG, SVG, JPG, WebP)');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        state.uploadedDataUri = String(reader.result || '');
        state.sourceType = 'upload';
        el.uploadStatus.textContent = `Embedded: ${file.name} (${formatBytes(file.size)})`;
        syncControlsFromState();
        showGlobalToast(`Embedded ${file.name} as Base64`);
      };
      reader.readAsDataURL(file);
    }

    el.imageFile.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleImageFile(e.target.files[0]);
      }
    });

    el.uploadDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      el.uploadDropzone.classList.add('dragover');
    });
    el.uploadDropzone.addEventListener('dragleave', () => {
      el.uploadDropzone.classList.remove('dragover');
    });
    el.uploadDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      el.uploadDropzone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleImageFile(e.dataTransfer.files[0]);
      }
    });

    // Corner anchor buttons
    document.querySelectorAll('[data-corner]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.corner = btn.dataset.corner;
        customDragPos = null;
        document.querySelectorAll('[data-corner]').forEach((b) => b.classList.toggle('active', b === btn));
        updateAll();
      });
    });

    // Click action switcher
    document.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.actionMode = btn.dataset.action;
        document.querySelectorAll('[data-action]').forEach((b) => b.classList.toggle('active', b === btn));
        el.rowLinkNewTab.style.display = state.actionMode === 'link' ? 'flex' : 'none';
        if (state.actionMode === 'link') closePreviewPopup();
        updateAll();
      });
    });

    // Toggles
    const toggleMap = [
      [el.toggleLinkNewTab, 'linkNewTab'],
      [el.toggleTooltip, 'showTooltip'],
      [el.toggleDraggable, 'draggable'],
      [el.toggleClamp, 'clampViewport'],
      [el.toggleLongpress, 'longPressEnabled'],
      [el.toggleVibrate, 'vibrateEnabled'],
      [el.toggleBackdrop, 'useBackdrop'],
      [el.toggleEscClose, 'escClose'],
    ];
    toggleMap.forEach(([input, key]) => {
      input.addEventListener('change', () => {
        state[key] = input.checked;
        updateAll();
      });
    });

    // Stage toolbar controls
    document.querySelectorAll('[data-viewport]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-viewport]').forEach((b) => b.classList.toggle('active', b === btn));
        el.browserFrame.classList.toggle('viewport-mobile', btn.dataset.viewport === 'mobile');
        el.browserFrame.classList.toggle('viewport-desktop', btn.dataset.viewport !== 'mobile');
        customDragPos = null;
        renderPreviewButton();
      });
    });

    document.querySelectorAll('[data-host-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-host-theme]').forEach((b) => b.classList.toggle('active', b === btn));
        el.hostViewport.classList.remove('theme-dark', 'theme-light', 'theme-paper');
        el.hostViewport.classList.add(`theme-${btn.dataset.hostTheme}`);
      });
    });

    document.querySelectorAll('[data-layout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-layout]').forEach((b) => b.classList.toggle('active', b === btn));
        el.workspaceBody.classList.remove('layout-split', 'layout-stage', 'layout-code');
        el.workspaceBody.classList.add(`layout-${btn.dataset.layout}`);
      });
    });

    document.getElementById('btn-test-popup').addEventListener('click', () => {
      if (popupIsOpen) {
        closePreviewPopup();
      } else {
        openPreviewPopup();
      }
    });

    document.getElementById('btn-test-rumble').addEventListener('click', () => {
      triggerPreviewRumble(false);
    });

    document.getElementById('btn-reset-pos').addEventListener('click', () => {
      customDragPos = null;
      renderPreviewButton();
      showStageToast(`Position reset to ${state.corner}`);
    });

    el.btnToggleFallback.addEventListener('click', () => {
      useDemoEmbed = !useDemoEmbed;
      syncPreviewIframeSource();
    });

    // Live Preview Button interactions (Hover, Drag, Long-Press, Click)
    el.previewBtn.addEventListener('mouseenter', () => {
      const isImageSource = (state.sourceType === 'image' || state.sourceType === 'upload') && Boolean(getActiveImageSrc());
      if (isImageSource) {
        el.previewBtn.style.transform = 'scale(1.06)';
      } else {
        el.previewBtn.style.backgroundColor = hexToRgba(state.hoverColor, state.hoverOpacity);
      }
      if (state.showTooltip) el.previewTooltip.classList.add('visible');
    });
    el.previewBtn.addEventListener('mouseleave', () => {
      const isImageSource = (state.sourceType === 'image' || state.sourceType === 'upload') && Boolean(getActiveImageSrc());
      el.previewBtn.style.transform = '';
      el.previewBtn.style.backgroundColor = isImageSource ? 'transparent' : state.bgColor;
      el.previewTooltip.classList.remove('visible');
    });

    let isDragging = false;
    let didDrag = false;
    let startX = 0;
    let startY = 0;
    let offsetX = 0;
    let offsetY = 0;
    let longPressTimer = null;

    function clearLongPress() {
      clearTimeout(longPressTimer);
      el.previewBtn.classList.remove('long-press');
    }

    function onStart(e) {
      const point = e.touches ? e.touches[0] : e;
      const btnRect = el.previewBtn.getBoundingClientRect();
      startX = point.clientX;
      startY = point.clientY;
      offsetX = point.clientX - btnRect.left;
      offsetY = point.clientY - btnRect.top;
      didDrag = false;

      if (state.showTooltip && e.touches) {
        el.previewTooltip.classList.add('visible');
      }

      if (state.longPressEnabled) {
        clearLongPress();
        longPressTimer = setTimeout(() => {
          if (!didDrag) {
            triggerPreviewRumble(true);
          }
        }, state.longPressMs);
      }

      if (state.draggable) {
        isDragging = true;
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onEnd);
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('touchend', onEnd);
      }
    }

    function onMove(e) {
      if (!isDragging) return;
      const point = e.touches ? e.touches[0] : e;
      if (Math.hypot(point.clientX - startX, point.clientY - startY) > 5) {
        didDrag = true;
        clearLongPress();
        if (e.cancelable) e.preventDefault();

        const hostRect = el.hostViewport.getBoundingClientRect();
        let nextLeft = point.clientX - hostRect.left - offsetX;
        let nextTop = point.clientY - hostRect.top - offsetY;

        if (state.clampViewport) {
          nextLeft = Math.max(8, Math.min(hostRect.width - state.size - 8, nextLeft));
          nextTop = Math.max(8, Math.min(hostRect.height - state.size - 8, nextTop));
        }

        customDragPos = { left: nextLeft, top: nextTop };
        renderPreviewButton();
      }
    }

    function onEnd() {
      isDragging = false;
      clearLongPress();
      el.previewTooltip.classList.remove('visible');
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onEnd);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onEnd);
    }

    el.previewBtn.addEventListener('mousedown', onStart);
    el.previewBtn.addEventListener('touchstart', onStart, { passive: true });
    el.previewBtn.addEventListener('mouseup', clearLongPress);
    el.previewBtn.addEventListener('mouseleave', clearLongPress);

    el.previewBtn.addEventListener('click', () => {
      if (didDrag) {
        didDrag = false;
        return;
      }
      openPreviewPopup();
    });

    el.previewBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPreviewPopup();
      }
    });

    el.previewCloseBtn.addEventListener('click', closePreviewPopup);
    el.previewBackdrop.addEventListener('click', () => {
      if (state.useBackdrop) closePreviewPopup();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && popupIsOpen && state.escClose) {
        closePreviewPopup();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        publishCurrentButton();
      }
    });

    // Code Deck Tabs & Exports
    document.querySelectorAll('[data-code-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activateCodeTab(btn.dataset.codeTab);
      });
    });

    el.toggleMinify.addEventListener('change', () => {
      minifyJs = el.toggleMinify.checked;
      renderCodeDeck();
    });

    el.btnCopyCode.addEventListener('click', () => {
      const payload = getActiveCodePayload();
      copyToClipboard(payload.code, `Copied ${payload.filename}`);
    });

    el.btnDownloadActive.addEventListener('click', () => {
      const payload = getActiveCodePayload();
      triggerDownload(payload.filename, payload.code, payload.mime);
      showGlobalToast(`Downloaded ${payload.filename}`);
    });

    // Shareable Studio Config URL
    const shareLinkBtn = document.getElementById('btn-copy-share-link');
    if (shareLinkBtn) {
      shareLinkBtn.addEventListener('click', () => {
        try {
          const shareable = { ...state, uploadedDataUri: '' };
          const json = JSON.stringify(shareable);
          const bytes = new TextEncoder().encode(json);
          let bin = '';
          for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
          const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
          const url = `${window.location.origin}/?cfg=${b64}`;
          copyToClipboard(url, 'Copied shareable Studio link');
        } catch {
          showGlobalToast('Could not encode shareable link');
        }
      });
    }

    // Config JSON export / import / reset
    document.getElementById('btn-export-json').addEventListener('click', () => {
      triggerDownload(
        `floater-config-${sanitizeId(state.instanceId)}.json`,
        JSON.stringify(state, null, 2),
        'application/json;charset=utf-8'
      );
      showGlobalToast('Exported config JSON');
    });

    document.getElementById('input-import-json').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          state = { ...PRESETS['jr-classic'], ...parsed };
          customDragPos = null;
          syncControlsFromState();
          showGlobalToast(`Imported ${file.name}`);
        } catch {
          showGlobalToast('Invalid JSON configuration file');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('btn-reset-defaults').addEventListener('click', () => {
      state = { ...PRESETS['jr-classic'] };
      customDragPos = null;
      closePreviewPopup();
      document.querySelectorAll('[data-preset]').forEach((b) => {
        b.classList.toggle('active', b.dataset.preset === 'jr-classic');
      });
      syncControlsFromState();
      showGlobalToast('Reset to floater.js Classic defaults');
    });
  }

  // Boot
  bindEvents();
  renderSavedButtons();

  const urlParams = new URLSearchParams(window.location.search);
  const initialCfg = urlParams.get('cfg');
  if (initialCfg) {
    try {
      const padded = initialCfg.replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(padded);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const parsed = JSON.parse(new TextDecoder().decode(bytes));
      state = { ...PRESETS['jr-classic'], ...parsed };
      showGlobalToast('Loaded shared Studio configuration');
    } catch {
      // Ignore malformed share parameter
    }
  }

  syncControlsFromState();

  const initialId = urlParams.get('id');
  if (initialId) {
    loadButtonFromServer(initialId);
  }
})();
