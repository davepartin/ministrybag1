/**
 * Growing Together widget iframe host for ENG-003.
 * Guards document readiness, measures content, and disconnects observers.
 * Works in the browser (global GrowingTogetherWidgetIframe) and in Node tests.
 * Keep this file free of credentials and real learner answers.
 */
(function (root, factory) {
    var api = factory();
    if (typeof module === 'object' && module.exports) {
        module.exports = api;
    }
    root.GrowingTogetherWidgetIframe = api;
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    var DEFAULT_TITLE = 'Lesson widget';
    var MIN_MEASURED_HEIGHT = 50;
    var KNOWN_TITLES = {
        'apest-rating.html': 'APEST Self-Rating',
        'armor-of-god.html': 'Put on the Armor of God',
        'baptism-picture.html': 'Baptism',
        'bible-bookshelf.html': 'Bible Bookshelf Widget',
        'biblical-storyline.html': 'The Biblical Storyline',
        'biblical-timeline.html': 'The Biblical Timeline',
        'church-and-parachurch.html': 'Church and Parachurch',
        'climb-down-lift-up.html': 'Title or Towel',
        'cornerstone.html': 'Five Stones of a Life of Faith',
        'cross-the-road.html': 'Cross the Road',
        'deep-roots.html': 'Roots of Discipline',
        'five-gardeners.html': 'Five Farmers, One Field',
        'front-yard-life.html': 'Front Yard Life',
        'fruit-of-spirit.html': 'The Fruit of the Spirit',
        'grace-diagram.html': 'The Grace and Mercy Cycle',
        'go-be-a-light.html': 'Go Be a Light',
        'great-command-v5-203-10.html': 'The Greatest Commandment',
        'great-command.html': 'The Great Command',
        'great-exchange3.html': 'The Great Exchange',
        'guide-spirit2.html': 'The GUIDE of the Holy Spirit',
        'help-someone-up.html': 'Help Someone Up',
        'learning-circle2.html': 'The Learning Circle',
        'lords-prayer.html': "The Lord's Prayer",
        'marks-of-genuine-love.html': 'Marks of a True Christian',
        'one-body.html': 'One Body, Many Parts',
        'oia-method.html': 'Observe, Interpret, Apply',
        'one-another.html': 'One Another',
        'personal-ministry-map.html': 'Personal Ministry Map',
        'read-discover-respond.html': 'Read, Discover, Respond',
        'romans-road.html': 'The Romans Road',
        'stewardship-bridge.html': 'The Generosity Bridge',
        'stewardship-flip.html': 'The Stewardship Flip',
        'stop-turn-walk.html': 'Repentance is 180 Degrees',
        'three-circles-video.html': 'Watch Someone Draw the 3 Circles',
        'three-circles.html': 'The 3 Circles',
        'two-ordinances.html': 'The Doorway and the Table',
        'valley-road.html': 'The Valley Road',
        'worship-is.html': 'Worship Is...'
    };

    function escapeAttr(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function widgetFileName(src) {
        if (!src) return '';
        var path = String(src).split('?')[0].replace(/\\/g, '/');
        var parts = path.split('/');
        return parts[parts.length - 1] || '';
    }

    function humanizeFileName(name) {
        var stem = String(name || '').replace(/\.html?$/i, '').replace(/[-_]+/g, ' ').trim();
        if (!stem) return '';
        return stem.replace(/\b[a-z]/g, function (ch) {
            return ch.toUpperCase();
        });
    }

    function titleForWidget(block) {
        if (block && typeof block.title === 'string' && block.title.trim()) {
            return block.title.trim();
        }
        var file = widgetFileName(block && block.src);
        if (KNOWN_TITLES[file]) return KNOWN_TITLES[file];
        return humanizeFileName(file) || DEFAULT_TITLE;
    }

    function isNode(value) {
        return !!(value && typeof value === 'object' && typeof value.nodeType === 'number' && value.nodeType === 1);
    }

    function getIframeDocument(iframe) {
        if (!iframe) return null;
        try {
            if (iframe.contentDocument) return iframe.contentDocument;
            if (iframe.contentWindow && iframe.contentWindow.document) {
                return iframe.contentWindow.document;
            }
        } catch (err) {
            return null;
        }
        return null;
    }

    function getIframeBody(iframe) {
        var doc = getIframeDocument(iframe);
        return doc ? doc.body : null;
    }

    function stabilizePhoneGestures(doc) {
        if (!doc || !doc.head || doc.getElementById('gt-phone-gestures')) return;
        var style = doc.createElement('style');
        style.id = 'gt-phone-gestures';
        style.textContent = '@media (pointer: coarse) {' +
            'html, body { touch-action: pan-y; overflow-x: clip; overscroll-behavior-x: none; }' +
            '}';
        doc.head.appendChild(style);

        // Safari also exposes pinch zoom through its own gesture events.
        function preventPinch(event) {
            if (doc.defaultView && doc.defaultView.matchMedia('(pointer: coarse)').matches) {
                event.preventDefault();
            }
        }
        doc.addEventListener('gesturestart', preventPinch, { capture: true, passive: false });
        doc.addEventListener('gesturechange', preventPinch, { capture: true, passive: false });
    }

    function numericHeight(value) {
        return typeof value === 'number' && isFinite(value) && value > 0 ? value : 0;
    }

    function measureContentHeight(iframe) {
        var doc = getIframeDocument(iframe);
        if (!doc) return 0;
        var el = doc.documentElement;
        var body = doc.body;
        var heights = [];
        if (el) {
            heights.push(el.scrollHeight, el.offsetHeight, el.clientHeight);
        }
        if (body) {
            heights.push(body.scrollHeight, body.offsetHeight, body.clientHeight);
        }
        var max = 0;
        for (var i = 0; i < heights.length; i++) {
            var n = numericHeight(heights[i]);
            if (n > max) max = n;
        }
        return max;
    }

    var anchorPauses = typeof WeakMap === 'function' ? new WeakMap() : null;
    function pauseScrollAnchoring(hostDoc) {
        if (!anchorPauses || !hostDoc || !hostDoc.documentElement) return;
        var win = hostDoc.defaultView;
        if (!win || typeof win.requestAnimationFrame !== 'function') return;
        if (anchorPauses.has(hostDoc)) return;
        var els = [hostDoc.documentElement, hostDoc.body].filter(function (el) { return el && el.style; });
        var previous = els.map(function (el) { return el.style.overflowAnchor; });
        els.forEach(function (el) { el.style.overflowAnchor = 'none'; });
        anchorPauses.set(hostDoc, true);
        win.requestAnimationFrame(function () {
            win.requestAnimationFrame(function () {
                els.forEach(function (el, i) { el.style.overflowAnchor = previous[i]; });
                anchorPauses.delete(hostDoc);
            });
        });
    }

    function applyHeight(iframe) {
        if (!iframe || !iframe.style || !getIframeDocument(iframe)) {
            return measureContentHeight(iframe);
        }
        // Root scroll/client heights include the current viewport. Remove that
        // floor while measuring, otherwise a once-tall widget can never shrink.
        // Restore tiny/hidden measurements; do not collapse an inactive lesson.
        var previousHeight = iframe.style.height;
        var measured;
        // The brief 0px collapse must not move the page. Browser scroll anchoring
        // otherwise shifts the page by about the widget's height whenever the
        // widget's top is above the screen. Pause anchoring on the host page and
        // resume it after the next frame, without touching the scroll position,
        // so smooth scrolls already underway are never interrupted (L-203-08).
        pauseScrollAnchoring(iframe.ownerDocument);
        iframe.style.height = '0px';
        try {
            measured = measureContentHeight(iframe);
        } finally {
            iframe.style.height = previousHeight;
        }
        if (measured > MIN_MEASURED_HEIGHT) {
            iframe.style.height = Math.ceil(measured) + 'px';
        }
        return measured;
    }

    function titleFromDocument(iframe) {
        var doc = getIframeDocument(iframe);
        if (!doc || typeof doc.title !== 'string') return '';
        return doc.title.trim();
    }

    function bindWidgetIframe(iframe, options) {
        options = options || {};
        var cleaned = false;
        var observer = null;
        var resizeObserver = null;
        var retryTimer = null;
        var retryCount = 0;
        var maxRetries = options.maxRetries == null ? 40 : options.maxRetries;
        var retryMs = options.retryMs == null ? 50 : options.retryMs;
        var win = options.windowObj || (typeof window !== 'undefined' ? window : null);
        var MutationObs = options.MutationObserverCtor ||
            (typeof MutationObserver !== 'undefined' ? MutationObserver : null);
        var ResizeObs = options.ResizeObserverCtor ||
            (typeof ResizeObserver !== 'undefined' ? ResizeObserver : null);

        function clearRetry() {
            if (retryTimer) {
                clearTimeout(retryTimer);
                retryTimer = null;
            }
        }

        function disconnectObservers() {
            if (observer) {
                observer.disconnect();
                observer = null;
            }
            if (resizeObserver) {
                resizeObserver.disconnect();
                resizeObserver = null;
            }
        }

        function refresh() {
            if (cleaned) return 0;
            return applyHeight(iframe);
        }

        // Phone browsers fire resize when their address bar slides in or out as you
        // scroll. Only a width change can change a widget's height, so skip
        // height-only resizes instead of collapsing the frame mid-scroll.
        var lastWidth = win ? win.innerWidth : undefined;
        function onWindowResize() {
            if (win && typeof win.innerWidth === 'number') {
                if (win.innerWidth === lastWidth) return 0;
                lastWidth = win.innerWidth;
            }
            return refresh();
        }

        function attachObservers() {
            disconnectObservers();
            var body = getIframeBody(iframe);
            if (!isNode(body)) {
                return false;
            }
            if (typeof MutationObs === 'function') {
                observer = new MutationObs(refresh);
                observer.observe(body, { childList: true, subtree: true, attributes: true });
            }
            if (typeof ResizeObs === 'function') {
                resizeObserver = new ResizeObs(refresh);
                resizeObserver.observe(body);
                var doc = getIframeDocument(iframe);
                if (doc && isNode(doc.documentElement) && doc.documentElement !== body) {
                    resizeObserver.observe(doc.documentElement);
                }
            }
            return true;
        }

        function applyDocumentTitle() {
            if (options.keepAssignedTitle) return;
            var docTitle = titleFromDocument(iframe);
            if (docTitle && iframe && iframe.setAttribute) {
                iframe.setAttribute('title', docTitle);
            }
        }

        function tryReady() {
            if (cleaned) return;
            refresh();
            if (attachObservers()) {
                stabilizePhoneGestures(getIframeDocument(iframe));
                applyDocumentTitle();
                return;
            }
            if (retryCount >= maxRetries) {
                return;
            }
            retryCount += 1;
            retryTimer = setTimeout(tryReady, retryMs);
        }

        function onLoad() {
            if (cleaned) return;
            retryCount = 0;
            clearRetry();
            tryReady();
        }

        if (win && win.addEventListener) {
            win.addEventListener('resize', onWindowResize);
        }
        if (iframe && iframe.addEventListener) {
            iframe.addEventListener('load', onLoad);
        }
        tryReady();

        return {
            refresh: refresh,
            cleanup: function cleanup() {
                if (cleaned) return;
                cleaned = true;
                clearRetry();
                disconnectObservers();
                if (win && win.removeEventListener) {
                    win.removeEventListener('resize', onWindowResize);
                }
                if (iframe && iframe.removeEventListener) {
                    iframe.removeEventListener('load', onLoad);
                }
            }
        };
    }

    function createHost(options) {
        var bindings = [];
        return {
            bind: function (iframe, bindOptions) {
                var binding = bindWidgetIframe(iframe, bindOptions || options || {});
                bindings.push(binding);
                return binding;
            },
            bindAll: function (root) {
                if (!root || !root.querySelectorAll) return;
                var frames = root.querySelectorAll('iframe.gt-widget-frame');
                for (var i = 0; i < frames.length; i++) {
                    this.bind(frames[i], options);
                }
            },
            refresh: function () {
                for (var i = 0; i < bindings.length; i++) {
                    bindings[i].refresh();
                }
            },
            teardown: function () {
                for (var i = 0; i < bindings.length; i++) {
                    bindings[i].cleanup();
                }
                bindings = [];
            }
        };
    }

    return {
        DEFAULT_TITLE: DEFAULT_TITLE,
        KNOWN_TITLES: KNOWN_TITLES,
        escapeAttr: escapeAttr,
        widgetFileName: widgetFileName,
        humanizeFileName: humanizeFileName,
        titleForWidget: titleForWidget,
        isNode: isNode,
        getIframeDocument: getIframeDocument,
        getIframeBody: getIframeBody,
        measureContentHeight: measureContentHeight,
        applyHeight: applyHeight,
        stabilizePhoneGestures: stabilizePhoneGestures,
        bindWidgetIframe: bindWidgetIframe,
        createHost: createHost
    };
}));
