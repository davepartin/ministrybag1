/*
 * House step label and dots (widgets/widget.md, "Step Label and Dots").
 *
 * Several older widgets draw a separate tray of large ringed dots above the
 * card and a step label between Back and Next. This script folds that tray
 * into the house pattern without touching the artwork or teaching copy:
 *
 *   - the label and a row of small 7px pill dots sit together, centered,
 *     between Back and Next;
 *   - the opening screen says "Ready" and has no dot of its own;
 *   - the current dot stretches to 18px; seen steps show their step color;
 *     steps ahead are #D4CFC4 and cannot be tapped;
 *   - the widget's own click handlers and state classes keep working,
 *     because the same dot buttons are moved, not rebuilt.
 *
 * Load it after the widget's own script: <script src="house-step-nav.js"></script>
 */
(function () {
    'use strict';

    var DOT = '.step-dot, .step-dot-btn';
    var CSS = [
        '.house-step-nav { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; min-width: 0; }',
        '.house-step-nav .step-count { font: 600 12px/1.2 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #6B6358; white-space: nowrap; text-align: center; }',
        '.house-step-nav .house-dots { display: flex; align-items: center; justify-content: center; gap: 5px; margin: 0; padding: 0; min-height: 0; background: none; border: 0; box-shadow: none; position: static; }',
        '.house-dots .step-dot, .house-dots .step-dot-btn { appearance: none; -webkit-appearance: none; flex: none; width: 7px; height: 7px; min-width: 0; min-height: 0; margin: 0; padding: 0; border: 0; border-radius: 999px; background: #D4CFC4; box-shadow: none; transform: none; cursor: default; transition: width 0.25s ease, background 0.25s ease; }',
        '.house-dots .step-dot-fill { display: none; }',
        '.house-dots .house-start { display: none; }',
        '.house-dots .house-seen { background: var(--dot-color, #1A6B55); cursor: pointer; }',
        '.house-dots .house-current { width: 18px; background: var(--dot-color, #1A6B55); }',
        '.house-dots [aria-disabled="true"] { pointer-events: none; }',
        '@media (prefers-reduced-motion: reduce) { .house-dots .step-dot, .house-dots .step-dot-btn { transition: none; } }'
    ].join('\n');

    function isCurrent(dot) {
        return dot.classList.contains('active') || dot.classList.contains('is-active') || dot.getAttribute('aria-pressed') === 'true';
    }

    function readyLabel(count) {
        var t = count.textContent.trim();
        if (t === 'Start' || t === 'Blank Paper') count.textContent = 'Ready';
    }

    function init() {
        var strip = document.querySelector('.step-strip, #dot-strip');
        var count = document.querySelector('.step-count');
        if (!strip || !count || !strip.querySelector(DOT)) return false;
        if (strip.getAttribute('data-house-nav') === 'on') return true;
        strip.setAttribute('data-house-nav', 'on');

        if (!document.getElementById('house-step-nav-css')) {
            var style = document.createElement('style');
            style.id = 'house-step-nav-css';
            style.textContent = CSS;
            document.head.appendChild(style);
        }

        var nav = document.createElement('div');
        nav.className = 'step-nav house-step-nav';
        count.parentNode.insertBefore(nav, count);
        nav.appendChild(count);
        nav.appendChild(strip);
        strip.classList.add('house-dots');

        function sync() {
            var dots = Array.prototype.slice.call(strip.querySelectorAll(DOT));
            var cur = -1;
            dots.forEach(function (d, i) { if (cur === -1 && isCurrent(d)) cur = i; });
            dots.forEach(function (d, i) {
                // The first dot belongs to the opening screen, which shows "Ready" instead.
                d.classList.toggle('house-start', i === 0);
                d.classList.toggle('house-current', i > 0 && i === cur);
                d.classList.toggle('house-seen', i > 0 && i < cur);
                var ahead = i > cur;
                if (i === 0 || ahead) {
                    d.setAttribute('tabindex', '-1');
                } else {
                    d.removeAttribute('tabindex');
                }
                if (ahead) {
                    d.setAttribute('aria-disabled', 'true');
                } else {
                    d.removeAttribute('aria-disabled');
                }
                if (i === cur && i > 0) {
                    d.setAttribute('aria-current', 'step');
                } else {
                    d.removeAttribute('aria-current');
                }
            });
            readyLabel(count);
        }

        new MutationObserver(sync).observe(strip, { subtree: true, attributes: true, attributeFilter: ['class', 'aria-pressed'] });
        new MutationObserver(function () { readyLabel(count); }).observe(count, { childList: true, characterData: true, subtree: true });
        sync();
        return true;
    }

    if (!init()) {
        var watcher = new MutationObserver(function () {
            if (init()) watcher.disconnect();
        });
        watcher.observe(document.documentElement, { childList: true, subtree: true });
        document.addEventListener('DOMContentLoaded', function () {
            if (init()) watcher.disconnect();
        });
    }
})();
