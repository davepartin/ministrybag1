'use strict';
/*
 * Shared checks for the house step pattern (widgets/widget.md, "Step Label
 * and Dots"), as applied by widgets/house-step-nav.js:
 *   - the label and small 7px pill dots sit together in .house-step-nav;
 *   - the opening screen reads "Ready" and its dot is hidden;
 *   - later screens read "Step N of M" and the current dot stretches to 18px;
 *   - dots for steps ahead cannot be used.
 *
 * Use with a Playwright page or frame:
 *   const house = require('./house-step-nav-check');
 *   const h = await house.read(page);
 *   check('opening reads Ready', house.ok(h, 0, 4));
 */

async function read(target) {
    return target.evaluate(() => {
        const nav = document.querySelector('.house-step-nav');
        const dots = nav ? Array.from(nav.querySelectorAll('.step-dot, .step-dot-btn')) : [];
        const shown = dots.filter(d => getComputedStyle(d).display !== 'none');
        const countEl = nav && nav.querySelector('.step-count');
        const cur = dots.find(d => d.classList.contains('house-current'));
        const ahead = shown.filter(d => d.getAttribute('aria-disabled') === 'true');
        return {
            inNav: !!nav,
            dotCount: dots.length,
            shownCount: shown.length,
            pills: shown.length > 0 && shown.every(d => Math.round(d.getBoundingClientRect().height) === 7),
            currentWidth: cur ? Math.round(cur.getBoundingClientRect().width) : 0,
            aheadBlocked: ahead.every(d => getComputedStyle(d).pointerEvents === 'none'),
            count: countEl ? countEl.textContent.trim() : ''
        };
    });
}

// step 0 is the opening screen; total is the number of real steps (dots shown).
function ok(h, step, total) {
    if (!h.inNav || !h.pills || !h.aheadBlocked || h.shownCount !== total) return false;
    if (step === 0) return h.count === 'Ready' && h.currentWidth === 0;
    return h.count === 'Step ' + step + ' of ' + total && h.currentWidth === 18;
}

function describe(h) {
    return JSON.stringify(h);
}

module.exports = { read, ok, describe };
