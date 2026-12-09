(function (global) {
    'use strict';

    var ASSET_BASE = 'images/3-circles-growth/';
    var LAYERS = [
        { role: 'base', file: 'base_0pct.webp' },
        { role: 'c1-seed', file: 'c1_seed.webp' },
        { role: 'c1-roots', file: 'c1_roots.webp' },
        { role: 'c1-sprout', file: 'c1_sprout.webp' },
        { role: 'c2-ground', file: 'c2_ground.webp' },
        { role: 'c2-roots', file: 'c2_roots.webp' },
        { role: 'c2-canopy', file: 'c2_canopy_cloud.webp' },
        { role: 'c2-leaves', file: 'c2_leaves.webp' },
        { role: 'c2-fruit', file: 'c2_fruit.webp' },
        { role: 'c3-inner', file: 'c3_orch_inner.webp' },
        { role: 'c3-outer', file: 'c3_orch_outer.webp' },
        { role: 'c3-fg', file: 'c3_fg_tree.webp' },
        { role: 'final', file: 'final_100pct.webp' }
    ];

    function escapeAttr(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function clamp(v, lo, hi) {
        return Math.max(lo, Math.min(hi, v));
    }

    function seg(p, a, b) {
        if (p <= a) return 0;
        if (p >= b) return 1;
        var t = (p - a) / (b - a);
        return 1 - Math.pow(1 - t, 3);
    }

    function smooth(p, a, b) {
        if (p <= a) return 0;
        if (p >= b) return 1;
        var t = (p - a) / (b - a);
        return t * t * (3 - 2 * t);
    }

    function versionedUrl(file, buildVersion) {
        var url = ASSET_BASE + file;
        if (buildVersion !== undefined && buildVersion !== null && String(buildVersion) !== '') {
            url += '?v=' + encodeURIComponent(String(buildVersion));
        }
        return url;
    }

    function markup(altText, buildVersion) {
        var safeAlt = escapeAttr(altText || 'Growing Together Discipleship Series: Starting in Discipleship, Growing Deep, Growing Up, Growing Out, and Leading in Discipleship.');
        var html = '<div class="three-circles-growth" data-parable-dissolve data-three-circles-growth role="img" aria-label="' + safeAlt + '">';
        LAYERS.forEach(function (layer) {
            var src = escapeAttr(versionedUrl(layer.file, buildVersion));
            var extraClass = layer.role === 'final' ? ' three-circles-layer-final' : '';
            html += '<img class="three-circles-layer' + extraClass + '" data-tc-layer="' + layer.role + '" data-lesson-src="' + src + '" width="1216" height="454" loading="eager" decoding="async" alt="" aria-hidden="true">';
        });
        html += '</div>';
        return html;
    }

    function getLayers(el) {
        if (el._tcLayers) return el._tcLayers;
        var map = {};
        el.querySelectorAll('[data-tc-layer]').forEach(function (img) {
            map[img.getAttribute('data-tc-layer')] = img;
        });
        el._tcLayers = map;
        return map;
    }

    function applyProgress(el, progress) {
        var p = clamp(progress, 0, 1);
        var rounded = Math.round(p * 1000) / 1000;
        if (el._tcLastProgress === rounded) return;
        el._tcLastProgress = rounded;
        el.setAttribute('data-tc-progress', rounded.toFixed(3));

        var L = getLayers(el);
        if (!L.final) return;

        var c1r = seg(p, 0.04, 0.44);
        var c1s = seg(p, 0.20, 0.72);
        var c2r = seg(p, 0.06, 0.46);
        var c2c = seg(p, 0.26, 0.68);
        var c2l = smooth(p, 0.50, 0.80);
        var c2f = seg(p, 0.72, 0.95);
        var c3i = seg(p, 0.18, 0.64);
        var c3o = seg(p, 0.44, 0.92);

        if (L['c1-seed']) {
            var seedAlpha = 1 - smooth(c1r, 0.20, 0.70);
            L['c1-seed'].style.opacity = seedAlpha.toFixed(3);
            L['c1-seed'].style.transform = 'scale(' + (1 - 0.12 * (1 - seedAlpha)).toFixed(3) + ')';
            L['c1-seed'].style.transformOrigin = '18.75% 53%';
        }

        if (L['c1-roots']) {
            var c1RootBottom = 50 - c1r * 28;
            L['c1-roots'].style.opacity = c1r > 0.01 ? '1' : '0';
            L['c1-roots'].style.clipPath = 'inset(49% 0% ' + c1RootBottom.toFixed(2) + '% 0%)';
        }

        if (L['c1-sprout']) {
            var c1SproutTop = 49 - c1s * 26;
            var c1Rise = (1 - c1s) * 2.2;
            L['c1-sprout'].style.opacity = c1s > 0.01 ? Math.min(1, c1s * 1.6).toFixed(3) : '0';
            L['c1-sprout'].style.clipPath = 'inset(' + c1SproutTop.toFixed(2) + '% 0% 50% 0%)';
            L['c1-sprout'].style.transform = 'translateY(' + c1Rise.toFixed(2) + '%)';
        }

        if (L['c2-ground']) {
            L['c2-ground'].style.opacity = (1 - smooth(c2r, 0.15, 0.60)).toFixed(3);
        }

        if (L['c2-roots']) {
            var c2RootRadius = c2r * 13.5;
            L['c2-roots'].style.opacity = c2r > 0.01 ? '1' : '0';
            L['c2-roots'].style.clipPath = 'circle(' + c2RootRadius.toFixed(2) + '% at 50% 75.3%)';
        }

        if (L['c2-canopy']) {
            var c2CanopyScale = 0.42 + 0.58 * c2c;
            L['c2-canopy'].style.opacity = (c2c > 0.01 ? Math.min(1, c2c * 1.35) : 0).toFixed(3);
            L['c2-canopy'].style.transform = 'scale(' + c2CanopyScale.toFixed(4) + ')';
            L['c2-canopy'].style.transformOrigin = '50% 58%';
        }

        if (L['c2-leaves']) {
            L['c2-leaves'].style.opacity = c2l.toFixed(3);
        }

        if (L['c2-fruit']) {
            L['c2-fruit'].style.opacity = c2f.toFixed(3);
            L['c2-fruit'].style.transform = 'scale(' + (0.94 + 0.06 * c2f).toFixed(4) + ')';
            L['c2-fruit'].style.transformOrigin = '50% 42%';
        }

        if (L['c3-inner']) {
            var c3iTop = 76 - c3i * 30;
            var c3iBot = 25 - c3i * 12;
            L['c3-inner'].style.opacity = c3i > 0.01 ? Math.min(1, c3i * 1.4).toFixed(3) : '0';
            L['c3-inner'].style.clipPath = 'inset(' + c3iTop.toFixed(2) + '% 0% ' + c3iBot.toFixed(2) + '% 0%)';
            L['c3-inner'].style.transform = 'translateY(' + ((1 - c3i) * 2.2).toFixed(2) + '%)';
        }

        if (L['c3-outer']) {
            var c3oTop = 76 - c3o * 30;
            var c3oBot = 25 - c3o * 12;
            L['c3-outer'].style.opacity = c3o > 0.01 ? Math.min(1, c3o * 1.4).toFixed(3) : '0';
            L['c3-outer'].style.clipPath = 'inset(' + c3oTop.toFixed(2) + '% 0% ' + c3oBot.toFixed(2) + '% 0%)';
            L['c3-outer'].style.transform = 'translateY(' + ((1 - c3o) * 2.4).toFixed(2) + '%)';
        }

        if (L['c3-fg']) {
            L['c3-fg'].style.opacity = '1';
        }

        L.final.style.opacity = smooth(p, 0.94, 1.0).toFixed(3);
    }

    function setFinal(el) {
        el.classList.add('parable-dissolve-static');
        applyProgress(el, 1);
    }

    function update(el, contentTop, visibleHeight) {
        var rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        var scrollY = window.scrollY || window.pageYOffset || 0;
        var logoCenter = rect.top + (rect.height * 0.5);
        var docCenter = logoCenter + scrollY;
        var startY = Math.min(contentTop + (visibleHeight * 0.82), docCenter);
        var endY = Math.min(contentTop + (visibleHeight * 0.28), startY - Math.max(rect.height * 1.15, 140));
        var range = Math.max(startY - endY, 1);
        var progress = clamp((startY - logoCenter) / range, 0, 1);
        applyProgress(el, progress);
    }

    global.GrowingTogetherThreeCirclesGrowth = {
        LAYERS: LAYERS,
        ASSET_BASE: ASSET_BASE,
        markup: markup,
        applyProgress: applyProgress,
        setFinal: setFinal,
        update: update
    };
})(typeof window !== 'undefined' ? window : globalThis);
