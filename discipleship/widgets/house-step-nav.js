/*
 * House step label and dots (widgets/widget.md, "Step Label and Dots").
 *
 * Two ways to use it:
 *
 * 1. Overlay (widgets that still draw a tray of large ringed dots above the
 *    card): load this file after the widget's own script. The tray is moved
 *    under the step label between Back and Next and restyled as 7px pills.
 *    The opening screen says "Ready" and has no dot of its own.
 *
 * 2. Builder (widgets that draw Back / "N of M" / Next with no tray): call
 *    GTHouseStepNav.append(nav, { step, total, go, colors }) instead of
 *    inserting a lone count span.
 *
 * Opening overview: GTHouseStepNav.openingBar or introCard. Always show a
 * greyed-out disabled Back, Ready plus unlit dots, and Begin. Put intro
 * copy in the white card. Do not hide Back or add a See the whole picture
 * button.
 */
(function () {
    'use strict';

    var DOT = '.step-dot, .step-dot-btn, .step-pill, .step-dots > button';
    var STRIP = '.step-strip, #dot-strip, .step-dots';
    var CSS = [
        '.house-step-nav, .gt-step-nav { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; min-width: 0; }',
        '.house-step-nav .step-count, .gt-step-nav .step-count { font: 600 12px/1.2 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #6B6358; white-space: nowrap; text-align: center; }',
        '.house-step-nav .house-dots, .gt-step-nav .dot-nav { display: flex; align-items: center; justify-content: center; gap: 5px; margin: 0; padding: 0; min-height: 0; background: none; border: 0; box-shadow: none; position: static; }',
        '.house-step-nav .house-dots > *, .gt-step-nav .dot, .house-dots .step-dot, .house-dots .step-dot-btn, .house-dots .step-pill, .house-dots .step-dots > button { appearance: none; -webkit-appearance: none; flex: none; width: 7px; height: 7px; min-width: 0; min-height: 0; margin: 0; padding: 0; border: 0; border-radius: 999px; background: #D4CFC4; box-shadow: none; transform: none; cursor: default; font-size: 0; line-height: 0; color: transparent; overflow: hidden; transition: width 0.25s ease, background 0.25s ease; }',
        '.house-dots .step-dot::before, .house-dots .step-dot-btn::before, .house-dots .step-pill::before, .house-dots .step-dots > button::before { content: none; display: none; }',
        '.house-dots .step-dot-fill { display: none; }',
        '.house-dots .house-start, .house-dots .strip-cue, .house-dots .strip-divider { display: none; }',
        '.house-dots .house-seen, .gt-step-nav .dot.seen { background: var(--dot-color, var(--pill-color, var(--color, #1A6B55))); cursor: pointer; }',
        '.house-dots .house-current, .gt-step-nav .dot.current { width: 18px; background: var(--dot-color, var(--pill-color, var(--color, #1A6B55))); }',
        '.house-dots [aria-disabled="true"] { pointer-events: none; }',
        '.nav-bar > .nav-btn:disabled { opacity: 0.36; cursor: default; }',
        '@media (prefers-reduced-motion: reduce) { .house-dots .step-dot, .house-dots .step-dot-btn, .house-dots .step-pill, .gt-step-nav .dot { transition: none; } }'
    ].join('\n');

    function ensureCss() {
        if (document.getElementById('house-step-nav-css')) return;
        var style = document.createElement('style');
        style.id = 'house-step-nav-css';
        style.textContent = CSS;
        document.head.appendChild(style);
    }

    function isCurrent(dot) {
        return dot.classList.contains('active') ||
            dot.classList.contains('is-active') ||
            dot.getAttribute('aria-pressed') === 'true';
    }

    function readyLabel(count) {
        var t = count.textContent.trim();
        if (t === 'Start' || t === 'Blank Paper' || t === 'All 66 Books' || t === 'Moment of Choice') {
            count.textContent = 'Ready';
        }
    }

    function append(nav, opts) {
        ensureCss();
        var step = opts.step;
        var total = opts.total;
        var wrap = document.createElement('div');
        wrap.className = 'gt-step-nav';
        var count = document.createElement('span');
        count.className = 'step-count';
        count.setAttribute('aria-live', 'polite');
        count.textContent = step < 0 ? (opts.readyText || 'Ready') : ('Step ' + (step + 1) + ' of ' + total);
        var dots = document.createElement('div');
        dots.className = 'dot-nav';
        dots.setAttribute('role', 'group');
        dots.setAttribute('aria-label', 'Steps');
        var i;
        for (i = 0; i < total; i++) {
            var d = document.createElement('button');
            d.type = 'button';
            d.className = 'dot' + (i < step ? ' seen' : '') + (i === step ? ' current' : '');
            if (opts.colors && opts.colors[i]) d.style.setProperty('--dot-color', opts.colors[i]);
            d.setAttribute('aria-label', 'Go to step ' + (i + 1));
            if (i === step) d.setAttribute('aria-current', 'step');
            if (i <= step && typeof opts.go === 'function') {
                d.addEventListener('click', (function (idx) {
                    return function () { opts.go(idx); };
                })(i));
            } else {
                d.disabled = true;
            }
            dots.appendChild(d);
        }
        wrap.appendChild(count);
        wrap.appendChild(dots);
        nav.appendChild(wrap);
        return wrap;
    }

    function openingBar(nav, opts) {
        ensureCss();
        var back = document.createElement('button');
        back.type = 'button';
        back.className = 'nav-btn';
        back.setAttribute('data-control', 'back');
        back.textContent = '\u2190 Back';
        back.disabled = true;
        nav.appendChild(back);
        append(nav, {
            step: -1,
            total: opts.total,
            go: opts.go,
            colors: opts.colors,
            readyText: opts.readyText || 'Ready'
        });
        var begin = document.createElement('button');
        begin.type = 'button';
        begin.className = 'nav-btn primary';
        begin.setAttribute('data-control', 'begin');
        begin.textContent = 'Begin \u2192';
        if (opts.beginColor) {
            begin.style.background = opts.beginColor;
            begin.style.borderColor = opts.beginColor;
        }
        if (typeof opts.onBegin === 'function') begin.addEventListener('click', opts.onBegin);
        nav.appendChild(begin);
        return nav;
    }

    function introCard(opts) {
        ensureCss();
        var wrapper = document.createElement('div');
        wrapper.className = 'verse-card-wrapper';
        var card = document.createElement('div');
        card.className = 'verse-card';
        var bar = document.createElement('div');
        bar.className = 'verse-card-bar';
        bar.style.background = opts.color || '#1D6B3F';
        var content = document.createElement('div');
        content.className = 'verse-card-content';
        if (opts.title) {
            var heading = document.createElement('h2');
            heading.className = opts.titleClass || 'card-title';
            heading.textContent = opts.title;
            content.appendChild(heading);
        }
        var text = document.createElement('p');
        text.className = opts.textClass || 'card-text';
        text.textContent = opts.text || '';
        content.appendChild(text);
        if (opts.ref) {
            var ref = document.createElement('p');
            ref.className = opts.refClass || 'card-ref';
            ref.textContent = opts.ref;
            content.appendChild(ref);
        }
        card.appendChild(bar);
        card.appendChild(content);
        wrapper.appendChild(card);
        var nav = document.createElement('div');
        nav.className = 'nav-bar';
        openingBar(nav, opts);
        wrapper.appendChild(nav);
        return wrapper;
    }

    function initOverlay() {
        var strip = document.querySelector(STRIP);
        var count = document.querySelector('.nav-bar .step-count, .nav-bar #step-count, nav.nav-bar #step-count');
        if (!strip || !count) return false;
        if (strip.getAttribute('data-house-nav') === 'skip') return false;
        if (!strip.querySelector(DOT)) return false;
        if (strip.getAttribute('data-house-nav') === 'on') return true;
        strip.setAttribute('data-house-nav', 'on');
        ensureCss();

        var nav = document.createElement('div');
        nav.className = 'step-nav house-step-nav';
        count.parentNode.insertBefore(nav, count);
        nav.appendChild(count);
        nav.appendChild(strip);
        strip.classList.add('house-dots');

        function setClass(el, name, on) {
            if (on) {
                if (!el.classList.contains(name)) el.classList.add(name);
            } else if (el.classList.contains(name)) {
                el.classList.remove(name);
            }
        }
        function setAttr(el, name, value) {
            if (value === null) {
                if (el.hasAttribute(name)) el.removeAttribute(name);
            } else if (el.getAttribute(name) !== value) {
                el.setAttribute(name, value);
            }
        }
        function sync() {
            var dots = Array.prototype.slice.call(strip.querySelectorAll(DOT));
            var cur = -1;
            dots.forEach(function (d, i) { if (cur === -1 && isCurrent(d)) cur = i; });
            dots.forEach(function (d, i) {
                var ahead = i > cur;
                setClass(d, 'house-start', i === 0);
                setClass(d, 'house-current', i > 0 && i === cur);
                setClass(d, 'house-seen', i > 0 && i < cur);
                setAttr(d, 'tabindex', (i === 0 || ahead) ? '-1' : null);
                setAttr(d, 'aria-disabled', ahead ? 'true' : null);
                setAttr(d, 'aria-current', (i === cur && i > 0) ? 'step' : null);
            });
            readyLabel(count);
        }

        new MutationObserver(sync).observe(strip, { subtree: true, attributes: true, attributeFilter: ['class', 'aria-pressed'] });
        new MutationObserver(function () { readyLabel(count); }).observe(count, { childList: true, characterData: true, subtree: true });
        sync();
        return true;
    }

    window.GTHouseStepNav = {
        append: append,
        openingBar: openingBar,
        introCard: introCard,
        ensureCss: ensureCss
    };

    if (!initOverlay()) {
        var watcher = new MutationObserver(function () {
            if (initOverlay()) watcher.disconnect();
        });
        watcher.observe(document.documentElement, { childList: true, subtree: true });
        document.addEventListener('DOMContentLoaded', function () {
            if (initOverlay()) watcher.disconnect();
        });
    }
})();
