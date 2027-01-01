/**
 * floater.js v3.2.1 — Zero-Dependency Interactive Widget Library
 * Created by JesseRoper
 * https://fstudio.jessejesse.com
 * https://github.com/lightfighter719/floater-studio
 * License: MIT
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    var api = factory();
    root.Floater = api;
    root.createFloater = api.create;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this, function () {
  'use strict';

  var VERSION = '3.2.1';
  var instances = new Map();

  var DEFAULT_LOGO_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="76%" height="76%" role="img" aria-hidden="true">' +
    '<path fill="#371a94" d="M55.3 53.2c-13.1 13-15.7 16.8-13.4 19.1.9.9 10.4 1.3 32.4 1.7l31.2.5.3 16.4c.3 19.4-.9 24.9-6.5 31.2-3.4 3.7-8 6.9-10.1 6.9-1.8 0-10.2-7.3-12.1-10.6-1.1-1.9-2.6-6.3-3.2-9.9-.9-5.3-1.5-6.6-3.3-7-1.1-.3-8.6-.4-16.6-.3l-14.5.3v6c0 11.1 9.5 25.5 20.1 30.4 5.8 2.8 15 2.8 23.3.1l6.2-2.1 8.5 2.1c9.4 2.4 14.8 1.9 22.4-2 5.4-2.7 14.6-12.2 17.8-18.4l2.7-5.1.3-34.2c.2-23.2-.1-34.9-.8-36.3-1-1.9-1.9-2-36.2-2H68.7L55.3 53.2zm80.5 22.2c.2 24.6 0 30.9-1.3 35.3-1.9 6.6-9.7 16.2-16.3 20-4.1 2.4-5.7 2.8-12.4 2.8-4.2 0-8-.3-8.3-.7-.3-.3 1.6-2.8 4.3-5.5 8.1-8.1 9.2-12.5 9.2-35.8 0-15.5-.3-19.6-1.4-20.8-2-2-11.4-2.6-36.1-2.3-11.5.1-21.8 0-22.8-.2-1.5-.4.5-2.9 9.5-11.9l11.3-11.3 32 .2 32 .3.3 29.9zM68.2 109c.4 1.4 1.3 4.5 1.9 7 .8 3.4 2.6 6 7 10.4 3.3 3.3 5.8 6 5.7 6.1-1 .7-10.3 2.5-13 2.5-4.8 0-13.2-4.5-16.7-8.8-5.8-7.4-10.2-18.5-7.7-19.6.6-.3 5.8-.4 11.6-.3 10.2.2 10.5.3 11.2 2.7z"/>' +
    '</svg>';

  var SHADOW_MAP = {
    classic: '0 4px 8px rgba(0, 0, 0, 0.2)',
    elevated: '0 12px 28px rgba(0, 0, 0, 0.42), 0 2px 6px rgba(0, 0, 0, 0.25)',
    crisp: '0 4px 0 rgba(0, 0, 0, 0.55)',
    none: 'none',
  };

  var DEFAULTS = {
    id: '',
    url: 'https://fstudio.jessejesse.com/docs',
    action: 'popup', // 'popup' | 'link' | 'callback'
    newTab: true,
    onClick: null,
    image: '',
    imageFit: 'cover',
    icon: '', // raw SVG markup
    text: '', // short glyph / emoji
    textColor: '#ffffff',
    textSize: 22,
    backgroundColor: '#ffffff',
    hoverColor: '#f3f4f6',
    size: 60,
    radius: '50%',
    shadow: 'classic',
    borderWidth: 0,
    borderColor: '#ffffff',
    corner: 'bottom-right', // 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
    offsetX: 20,
    offsetY: 20,
    zIndex: 1000,
    tooltip: 'JesseJesse.com',
    tooltipBg: '#000000',
    tooltipColor: '#f8f8f2',
    tooltipOpacity: 0.85,
    draggable: true,
    clampViewport: true,
    longPress: true,
    longPressMs: 500,
    vibrate: true,
    idleAnimation: 'none', // 'none' | 'float' | 'pulse'
    popupMaxWidth: 600,
    popupHeight: 400,
    popupRadius: 8,
    popupPadding: 20,
    popupBg: '#2d3748',
    closeBg: '#e74c3c',
    iframeTitle: 'Floater Content',
    backdrop: true,
    closeOnEscape: true,
    mount: null,
  };

  function generateId() {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      var arr = new Uint32Array(1);
      crypto.getRandomValues(arr);
      return String(1000000000 + (arr[0] % 8999999999));
    }
    return String(Date.now()).slice(-10);
  }

  function sanitizeId(raw) {
    var clean = String(raw || '').replace(/[^a-zA-Z0-9_-]/g, '');
    return clean || generateId();
  }

  function hexToRgba(hex, alpha) {
    var s = String(hex || '#000000').trim();
    if (s.indexOf('rgb') === 0) return s;
    var clean = s.replace('#', '');
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) clean = '000000';
    var r = parseInt(clean.slice(0, 2), 16);
    var g = parseInt(clean.slice(2, 4), 16);
    var b = parseInt(clean.slice(4, 6), 16);
    var a = typeof alpha === 'number' ? Math.max(0, Math.min(1, alpha)) : 0.85;
    return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + Number(a.toFixed(2)) + ')';
  }

  function formatRadius(val) {
    if (typeof val === 'number') return val + '%';
    return String(val || '50%');
  }

  function buildStyles(prefix, cfg) {
    var isTop = cfg.corner.indexOf('top') === 0;
    var isLeft = cfg.corner.indexOf('left') !== -1;
    var posVert = isTop ? 'top: ' + cfg.offsetY + 'px;' : 'bottom: ' + cfg.offsetY + 'px;';
    var posHoriz = isLeft ? 'left: ' + cfg.offsetX + 'px;' : 'right: ' + cfg.offsetX + 'px;';
    var tipPos = isTop ? 'top: ' + (cfg.size + 10) + 'px;' : 'bottom: ' + (cfg.size + 10) + 'px;';
    var shadow = SHADOW_MAP[cfg.shadow] || cfg.shadow || SHADOW_MAP.classic;
    var hasImage = Boolean(cfg.image);
    var borderRule = cfg.borderWidth > 0 ? 'border: ' + cfg.borderWidth + 'px solid ' + cfg.borderColor + ';' : '';

    var bgCss = hasImage
      ? "background-image: url('" + String(cfg.image).replace(/'/g, "\\'") + "'); background-size: " + cfg.imageFit + '; background-position: center; background-repeat: no-repeat;'
      : 'background-color: ' + cfg.backgroundColor + ';';

    var hoverCss = hasImage
      ? 'transform: scale(1.06);'
      : 'background-color: ' + cfg.hoverColor + '; transform: scale(1.04);';

    var idleRule = '';
    var idleKf = '';
    if (cfg.idleAnimation === 'float') {
      idleRule = 'animation: ' + prefix + '-float 3s ease-in-out infinite;';
      idleKf = '@keyframes ' + prefix + '-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }';
    } else if (cfg.idleAnimation === 'pulse') {
      idleRule = 'animation: ' + prefix + '-pulse 2.6s ease-in-out infinite;';
      idleKf = '@keyframes ' + prefix + '-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }';
    }

    return [
      '.' + prefix + '-floating-button {',
      '  position: fixed; ' + posVert + ' ' + posHoriz,
      '  display: flex; justify-content: center; align-items: center;',
      '  cursor: ' + (cfg.draggable ? 'grab' : 'pointer') + ';',
      '  box-shadow: ' + shadow + ';',
      '  transition: background-color 0.25s ease, transform 0.2s ease;',
      '  z-index: ' + cfg.zIndex + ';',
      '  border-radius: ' + formatRadius(cfg.radius) + ';',
      '  width: ' + cfg.size + 'px; height: ' + cfg.size + 'px;',
      '  ' + bgCss + ' ' + borderRule + ' ' + idleRule,
      '  user-select: none; touch-action: none; box-sizing: border-box;',
      '}',
      '.' + prefix + '-floating-button:hover { ' + hoverCss + ' }',
      '.' + prefix + '-floating-button.long-press { animation: ' + prefix + '-rumble 0.3s ease forwards !important; }',
      '@keyframes ' + prefix + '-rumble { 0%, 100% { transform: translate(0); } 25% { transform: translate(-2px, 2px); } 50% { transform: translate(2px, -2px); } 75% { transform: translate(-2px, -2px); } }',
      idleKf,
      '.' + prefix + '-tooltip {',
      '  position: absolute; ' + tipPos + ' left: 50%; transform: translateX(-50%);',
      '  background-color: ' + hexToRgba(cfg.tooltipBg, cfg.tooltipOpacity) + ';',
      '  color: ' + cfg.tooltipColor + ';',
      '  border-radius: 5px; padding: 5px 10px;',
      '  font-family: system-ui, -apple-system, sans-serif; font-size: 12px; font-weight: 500;',
      '  white-space: nowrap; opacity: 0; transition: opacity 0.25s ease; pointer-events: none;',
      '  z-index: ' + (cfg.zIndex + 2) + ';',
      '}',
      '.' + prefix + '-tooltip.visible { opacity: 1; }',
      '.' + prefix + '-backdrop {',
      '  display: none; position: fixed; inset: 0;',
      '  background-color: rgba(0, 0, 0, 0.55); backdrop-filter: blur(3px);',
      '  z-index: ' + (cfg.zIndex + 1) + '; opacity: 0; transition: opacity 0.25s ease;',
      '}',
      '.' + prefix + '-popup {',
      '  display: none; position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);',
      '  width: 85%; max-width: ' + cfg.popupMaxWidth + 'px;',
      '  background-color: ' + cfg.popupBg + '; color: #e5e7eb;',
      '  padding: ' + cfg.popupPadding + 'px; border-radius: ' + cfg.popupRadius + 'px;',
      '  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.4);',
      '  z-index: ' + (cfg.zIndex + 2) + '; opacity: 0; transition: opacity 0.25s ease; box-sizing: border-box;',
      '}',
      '.' + prefix + '-popup iframe { width: 100%; height: ' + cfg.popupHeight + 'px; border: none; border-radius: 4px; display: block; }',
      '.' + prefix + '-close-button {',
      '  position: absolute; top: 10px; right: 10px;',
      '  background-color: ' + cfg.closeBg + '; border: none; color: #ffffff;',
      '  border-radius: 50%; width: 30px; height: 30px; font-size: 18px; line-height: 1;',
      '  display: flex; justify-content: center; align-items: center; cursor: pointer;',
      '}',
    ].join('\n');
  }

  function create(userOptions) {
    if (typeof document === 'undefined') {
      throw new Error('Floater.js requires a browser DOM environment.');
    }

    var cfg = Object.assign({}, DEFAULTS, userOptions || {});
    var id = sanitizeId(cfg.id);
    cfg.id = id;
    var prefix = 'btn-' + id;

    if (instances.has(id)) {
      instances.get(id).destroy();
    }

    var listeners = {};
    function emit(eventName, detail) {
      var list = listeners[eventName];
      if (!list) return;
      list.forEach(function (fn) {
        try {
          fn(detail);
        } catch (err) {
          if (typeof console !== 'undefined' && console.error) console.error(err);
        }
      });
    }

    var mountRoot = cfg.mount || document.body;

    // 1. Scoped <style>
    var styleEl = document.createElement('style');
    styleEl.setAttribute('data-floater-style', id);
    styleEl.textContent = buildStyles(prefix, cfg);
    document.head.appendChild(styleEl);

    // 2. Floating Button
    var button = document.createElement('div');
    button.className = prefix + '-floating-button';
    button.setAttribute('role', 'button');
    button.setAttribute('tabindex', '0');
    button.setAttribute('aria-label', cfg.tooltip || 'Floating Action Button');

    var contentWrap = document.createElement('span');
    contentWrap.style.cssText = 'display:flex;align-items:center;justify-content:center;pointer-events:none;line-height:1;';

    function renderFace() {
      if (cfg.image) {
        contentWrap.innerHTML = '';
      } else if (cfg.icon) {
        contentWrap.style.color = cfg.textColor;
        contentWrap.innerHTML = cfg.icon;
      } else if (cfg.text) {
        contentWrap.innerHTML = '';
        contentWrap.textContent = cfg.text;
        contentWrap.style.color = cfg.textColor;
        contentWrap.style.fontSize = cfg.textSize + 'px';
        contentWrap.style.fontWeight = '700';
        contentWrap.style.fontFamily = 'system-ui, -apple-system, sans-serif';
      } else {
        contentWrap.innerHTML = DEFAULT_LOGO_SVG;
      }
    }
    renderFace();
    button.appendChild(contentWrap);

    // 3. Tooltip
    var tooltip = document.createElement('div');
    tooltip.className = prefix + '-tooltip';
    tooltip.textContent = cfg.tooltip || '';
    tooltip.style.display = cfg.tooltip ? 'block' : 'none';
    button.appendChild(tooltip);
    mountRoot.appendChild(button);

    // 4. Popup + Backdrop
    var backdrop = document.createElement('div');
    backdrop.className = prefix + '-backdrop';
    mountRoot.appendChild(backdrop);

    var popup = document.createElement('div');
    popup.id = prefix + '-popup';
    popup.className = prefix + '-popup';
    popup.setAttribute('role', 'dialog');
    popup.setAttribute('aria-modal', 'true');

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = prefix + '-close-button';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.innerHTML = '&times;';

    var iframe = document.createElement('iframe');
    iframe.title = cfg.iframeTitle || 'Floater Content';

    popup.appendChild(closeBtn);
    popup.appendChild(iframe);
    mountRoot.appendChild(popup);

    var isOpen = false;
    var destroyed = false;

    function open() {
      if (destroyed) return;
      if (cfg.action === 'callback' && typeof cfg.onClick === 'function') {
        cfg.onClick(controller);
        emit('click', { id: id, action: 'callback' });
        return;
      }
      if (cfg.action === 'link') {
        if (cfg.newTab) {
          window.open(cfg.url, '_blank', 'noopener,noreferrer');
        } else {
          window.location.href = cfg.url;
        }
        emit('click', { id: id, action: 'link', url: cfg.url });
        return;
      }
      if (iframe.getAttribute('src') !== cfg.url) {
        iframe.src = cfg.url;
      }
      isOpen = true;
      if (cfg.backdrop) {
        backdrop.style.display = 'block';
        requestAnimationFrame(function () {
          backdrop.style.opacity = '1';
        });
      }
      popup.style.display = 'block';
      requestAnimationFrame(function () {
        popup.style.opacity = '1';
      });
      emit('open', { id: id, url: cfg.url });
    }

    function close() {
      if (destroyed || !isOpen) return;
      isOpen = false;
      backdrop.style.opacity = '0';
      popup.style.opacity = '0';
      setTimeout(function () {
        if (!isOpen) {
          popup.style.display = 'none';
          backdrop.style.display = 'none';
        }
      }, 260);
      emit('close', { id: id });
    }

    function rumble() {
      if (destroyed) return;
      button.classList.remove('long-press');
      void button.offsetWidth;
      button.classList.add('long-press');
      if (cfg.vibrate && typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(200);
      }
      setTimeout(function () {
        button.classList.remove('long-press');
      }, 320);
    }

    // Tooltip events
    function showTip() {
      if (cfg.tooltip) tooltip.classList.add('visible');
    }
    function hideTip() {
      tooltip.classList.remove('visible');
    }

    // Long-press & Drag engine
    var longPressTimer = null;
    var isDragging = false;
    var didDrag = false;
    var startX = 0;
    var startY = 0;
    var offsetX = 0;
    var offsetY = 0;

    function clearLongPress() {
      clearTimeout(longPressTimer);
      button.classList.remove('long-press');
    }

    function onPointerDown(e) {
      var pt = e.touches ? e.touches[0] : e;
      var rect = button.getBoundingClientRect();
      startX = pt.clientX;
      startY = pt.clientY;
      offsetX = pt.clientX - rect.left;
      offsetY = pt.clientY - rect.top;
      didDrag = false;

      if (e.touches) showTip();

      if (cfg.longPress) {
        clearLongPress();
        longPressTimer = setTimeout(function () {
          if (!didDrag) {
            rumble();
            emit('longpress', { id: id });
            open();
          }
        }, cfg.longPressMs);
      }

      if (cfg.draggable) {
        isDragging = true;
        document.addEventListener('mousemove', onPointerMove);
        document.addEventListener('mouseup', onPointerUp);
        document.addEventListener('touchmove', onPointerMove, { passive: false });
        document.addEventListener('touchend', onPointerUp);
      }
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      var pt = e.touches ? e.touches[0] : e;
      if (Math.hypot(pt.clientX - startX, pt.clientY - startY) > 5) {
        if (!didDrag) emit('dragstart', { id: id });
        didDrag = true;
        clearLongPress();
        if (e.cancelable) e.preventDefault();
        var nextLeft = pt.clientX - offsetX;
        var nextTop = pt.clientY - offsetY;
        if (cfg.clampViewport) {
          nextLeft = Math.max(8, Math.min(window.innerWidth - button.offsetWidth - 8, nextLeft));
          nextTop = Math.max(8, Math.min(window.innerHeight - button.offsetHeight - 8, nextTop));
        }
        button.style.right = 'auto';
        button.style.bottom = 'auto';
        button.style.left = nextLeft + 'px';
        button.style.top = nextTop + 'px';
        emit('drag', { id: id, x: nextLeft, y: nextTop });
      }
    }

    function onPointerUp() {
      var wasDrag = didDrag;
      isDragging = false;
      clearLongPress();
      hideTip();
      document.removeEventListener('mousemove', onPointerMove);
      document.removeEventListener('mouseup', onPointerUp);
      document.removeEventListener('touchmove', onPointerMove);
      document.removeEventListener('touchend', onPointerUp);
      if (wasDrag) emit('dragend', { id: id });
    }

    function onButtonClick() {
      if (didDrag) {
        didDrag = false;
        return;
      }
      if (typeof cfg.onClick === 'function' && cfg.action !== 'callback') {
        cfg.onClick(controller);
      }
      open();
    }

    function onButtonKeydown(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    }

    function onDocumentKeydown(e) {
      if (e.key === 'Escape' && isOpen && cfg.closeOnEscape) {
        close();
      }
    }

    button.addEventListener('mouseover', showTip);
    button.addEventListener('mouseout', hideTip);
    button.addEventListener('mousedown', onPointerDown);
    button.addEventListener('touchstart', onPointerDown, { passive: true });
    button.addEventListener('mouseup', clearLongPress);
    button.addEventListener('mouseleave', clearLongPress);
    button.addEventListener('click', onButtonClick);
    button.addEventListener('keydown', onButtonKeydown);
    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', close);
    document.addEventListener('keydown', onDocumentKeydown);

    var controller = {
      id: id,
      element: button,
      popupElement: popup,
      open: open,
      close: close,
      toggle: function () {
        if (isOpen) close();
        else open();
      },
      rumble: rumble,
      showTooltip: showTip,
      hideTooltip: hideTip,
      setTooltip: function (text) {
        cfg.tooltip = String(text || '');
        tooltip.textContent = cfg.tooltip;
        tooltip.style.display = cfg.tooltip ? 'block' : 'none';
        button.setAttribute('aria-label', cfg.tooltip || 'Floating Action Button');
      },
      setUrl: function (url) {
        cfg.url = String(url || '');
        if (isOpen) iframe.src = cfg.url;
      },
      setPosition: function (x, y) {
        button.style.right = 'auto';
        button.style.bottom = 'auto';
        button.style.left = Number(x) + 'px';
        button.style.top = Number(y) + 'px';
      },
      resetPosition: function () {
        button.style.left = '';
        button.style.top = '';
        button.style.right = '';
        button.style.bottom = '';
      },
      update: function (partial) {
        Object.assign(cfg, partial || {});
        styleEl.textContent = buildStyles(prefix, cfg);
        renderFace();
        this.setTooltip(cfg.tooltip);
        if (partial && partial.url && isOpen) iframe.src = cfg.url;
      },
      on: function (eventName, fn) {
        if (!listeners[eventName]) listeners[eventName] = [];
        listeners[eventName].push(fn);
        return controller;
      },
      off: function (eventName, fn) {
        if (!listeners[eventName]) return controller;
        listeners[eventName] = listeners[eventName].filter(function (f) {
          return f !== fn;
        });
        return controller;
      },
      destroy: function () {
        if (destroyed) return;
        destroyed = true;
        clearLongPress();
        document.removeEventListener('mousemove', onPointerMove);
        document.removeEventListener('mouseup', onPointerUp);
        document.removeEventListener('touchmove', onPointerMove);
        document.removeEventListener('touchend', onPointerUp);
        document.removeEventListener('keydown', onDocumentKeydown);
        styleEl.remove();
        button.remove();
        backdrop.remove();
        popup.remove();
        instances.delete(id);
        emit('destroy', { id: id });
      },
    };

    instances.set(id, controller);
    return controller;
  }

  function extractDatasetOptions(s) {
    var opts = {};
    if (s.dataset.id) opts.id = s.dataset.id;
    if (s.dataset.url) opts.url = s.dataset.url;
    if (s.dataset.action) opts.action = s.dataset.action;
    if (s.dataset.image) opts.image = s.dataset.image;
    if (s.dataset.text) opts.text = s.dataset.text;
    if (s.dataset.tooltip !== undefined) opts.tooltip = s.dataset.tooltip;
    if (s.dataset.tooltipBg) opts.tooltipBg = s.dataset.tooltipBg;
    if (s.dataset.tooltipColor) opts.tooltipColor = s.dataset.tooltipColor;
    if (s.dataset.corner) opts.corner = s.dataset.corner;
    if (s.dataset.size) opts.size = Number(s.dataset.size);
    if (s.dataset.radius) opts.radius = s.dataset.radius;
    if (s.dataset.bg) opts.backgroundColor = s.dataset.bg;
    if (s.dataset.hover) opts.hoverColor = s.dataset.hover;
    if (s.dataset.draggable === 'false') opts.draggable = false;
    if (s.dataset.longPress === 'false') opts.longPress = false;
    if (s.dataset.idle) opts.idleAnimation = s.dataset.idle;
    return opts;
  }

  function autoInitFromScriptTag() {
    if (typeof document === 'undefined') return;
    var explicit = document.querySelectorAll(
      'script[data-floater], script[src*="floater.js"][data-url], script[src*="floater.js"][data-image], script[src*="floater.js"][data-tooltip], script[src*="floater.js"][data-text], script[src*="floater-js"][data-url], script[src*="floater-js"][data-image], script[src*="floater-js"][data-tooltip], script[src*="floater-js"][data-text]'
    );
    var mountedAny = false;
    explicit.forEach(function (s) {
      if (s.hasAttribute('data-manual') || s.getAttribute('data-floater-mounted')) return;
      s.setAttribute('data-floater-mounted', '1');
      create(extractDatasetOptions(s));
      mountedAny = true;
    });

    if (!mountedAny) {
      var bare = document.querySelector(
        'script[src*="floater.js"]:not([data-manual]):not([data-floater-mounted]), script[src*="floater-js"]:not([data-manual]):not([data-floater-mounted])'
      );
      if (bare) {
        setTimeout(function () {
          if (instances.size === 0 && !bare.hasAttribute('data-manual') && !bare.getAttribute('data-floater-mounted')) {
            bare.setAttribute('data-floater-mounted', '1');
            create(extractDatasetOptions(bare));
          }
        }, 0);
      }
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', autoInitFromScriptTag);
    } else {
      autoInitFromScriptTag();
    }
  }

  return {
    version: VERSION,
    create: create,
    createFloater: create,
    get: function (id) {
      return instances.get(String(id));
    },
    list: function () {
      return Array.from(instances.values());
    },
    destroy: function (id) {
      var inst = instances.get(String(id));
      if (inst) inst.destroy();
    },
    destroyAll: function () {
      Array.from(instances.values()).forEach(function (inst) {
        inst.destroy();
      });
    },
  };
});
