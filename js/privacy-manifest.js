/**
 * Per-page privacy manifest.
 *
 * WHY THIS EXISTS
 * The site used to ship ONE hardcoded privacy list inside the About modal and
 * inject it verbatim on 13 pages. That list was wrong in both directions:
 *
 *   - It claimed "No cookies" on pages that set none, but the same list was
 *     shown on pages that were NOT Calm Sweep -- so the PostHog disclosure
 *     appeared on 13 pages that never used PostHog, and on the ONE page that
 *     does use it, there was no disclosure at all.
 *   - It claimed "All app data stays on your device" on pages that ship
 *     gameplay events to PostHog, embed YouTube players, or request map tiles
 *     that reveal which area of the map you are looking at.
 *
 * A generic banner is not a privacy policy. Each tool does something
 * different, so each tool states its own behaviour.
 *
 * HOW IT WORKS
 * This file is a plain data module -- no fetch, no JSON round-trip, so it
 * works offline and never delays the modal. The modal looks up the current
 * page by route and renders the matching entry. A route with no entry gets an
 * honest "not yet documented" state rather than a wrong claim.
 *
 * scripts/check-privacy.js enforces that every page has an entry, and that
 * the entries still match what the pages actually do.
 *
 * SCHEMA
 *   name      display name of the tool
 *   summary   one line on what the tool does
 *   stores    what the tool writes to your device
 *   sends     what the tool sends off your device, and to whom
 *   loads     third-party resources the page requests (these can see your IP
 *             and user agent, but receive nothing about your use of the tool)
 *   notes     optional caveats that do not fit the lists above
 *
 *   stores[]  { label, detail }
 *   sends[]   { to, what, why }  -- add own: true for a first-party collector
 *   loads[]   { to, what }
 *
 * A first-party collector is this site's OWN server, not an outside company.
 * The pageview counter (/e.js) is served from this same origin and reports to
 * /e here, so it has no external hostname for check-privacy.js to recognise.
 * Declaring it as a send with own: true lets the panel say "we send a pageview
 * to ourselves" instead of the false "this page sends nothing", and lets the
 * check tell a first-party disclosure from an undeclared third party.
 */

(function (global) {
    'use strict';

    var STORAGE_LOCAL = 'localStorage';
    var STORAGE_SESSION = 'sessionStorage';
    var STORAGE_INDEXEDDB = 'IndexedDB';

    var manifest = {
        '/': {
            name: 'Home',
            summary: 'The home page: one Android app, eleven web products and sixteen browser tools.',
            stores: [
                {
                    label: 'Your language choice',
                    detail: 'English or தமிழ், in ' + STORAGE_LOCAL + ' (key "site-lang").',
                },
            ],
            sends: [
                {
                    to: 'this site',
                    what: 'an anonymous pageview (this page and the time it was opened) to this site\'s own counter, /e.js.',
                    why: 'so the owner can see aggregate visit counts — no cookie, no identifier, and no record tied to you; the request stays on this site\'s own server',
                    own: true,
                },
            ],
            loads: [],
            notes: [
                'The language choice stays in this browser. Clearing your browser\'s site data returns the page to your browser language.',
                'On a first visit the language follows the browser: Tamil when it starts with "ta", English otherwise. The EN / தமிழ் toggle on the page stores your choice.',
                'The pageview counter runs on this site\'s own origin (/e.js, reporting to /e); no third-party company receives it. For this page the count also includes the open time and the site-link click time (in milliseconds), the time spent reading (milliseconds) and the viewport width × height, as anonymous numbers.',
            ],
        },

        '/404.html': {
            name: 'Page not found',
            summary: 'Shown when a URL does not match anything on the site.',
            stores: [],
            sends: [
                {
                    to: 'this site',
                    what: 'an anonymous pageview (this page and the time it was opened) to this site\'s own counter, /e.js.',
                    why: 'so the owner can see aggregate visit counts — no cookie, no identifier, and no record tied to you; the request stays on this site\'s own server',
                    own: true,
                },
            ],
            loads: [],
            notes: [
                'The pageview counter runs on this site\'s own origin (/e.js, reporting to /e); no third-party company receives it.',
            ],
        },

        // ---- The New Year 2027 wish: /new-year/ -------------------------
        //
        // One standalone page; the text follows the device language, and the
        // page loads the site's own page counter (/e.js, reporting to /e).
        '/new-year/': {
            name: 'New Year 2027 wish',
            summary: 'A New Year 2027 greeting, shown in English, or in Tamil on a Tamil device.',
            stores: [],
            sends: [
                {
                    to: 'this site',
                    what: 'an anonymous count of this visit (the page path, the language shown, the viewport size, the primary browser language, the open time and the time spent reading) to this site\'s own counter, /e.js.',
                    why: 'so the owner can see how many people opened the wish and on which screens and languages, to design the next one — no cookie, no identifier, and no record tied to you; the request stays on this site\'s own server',
                    own: true,
                },
            ],
            loads: [],
            notes: [
                'The greeting is shown in English, or in Tamil when your browser\'s own language list starts with Tamil. The page stores nothing on your device.',
                'The pageview counter runs on this site\'s own origin (/e.js, reporting to /e); no third-party company receives it.',
            ],
        },
    };

    global.SITE_PRIVACY = manifest;

    // ---- Route resolution ------------------------------------------------
    //
    // The manifest is keyed by the route as the site publishes it, but a
    // browser reports the pathname the visitor actually typed, and the
    // homepage can link to the FILE form ("w/foo/index.html") while the
    // manifest uses the DIRECTORY form ("/w/foo/").
    //
    // Both must resolve. The canonical form is: a directory route keeps its
    // trailing slash, a plain file keeps its name, and a directory index
    // collapses to its directory. Everything else is derived from that.

    /** Collapse "/w/foo/index.html" to "/w/foo/" and normalise the rest. */
    global.SITE_PRIVACY.canonical = function (pathname) {
        var p = pathname || '/';
        if (p.charAt(0) !== '/') p = '/' + p;
        if (p.length > 'index.html'.length && p.slice(-'index.html'.length) === 'index.html') {
            p = p.slice(0, p.length - 'index.html'.length);
        }
        return p;
    };

    /** The current page's canonical route. */
    global.SITE_PRIVACY.route = function () {
        // `global` IS `window` in a browser, so global.location is correct
        // there. The fallback keeps it working when the module is loaded in
        // a non-browser context (the check script).
        var loc = global.location || (typeof location !== 'undefined' ? location : null);
        return global.SITE_PRIVACY.canonical((loc && loc.pathname) || '/');
    };

    /**
     * The manifest entry for the current page, or null.
     *
     * Tries the canonical form first, then the equivalent spellings, so a
     * page reached by either URL finds its facts.
     */
    global.SITE_PRIVACY.lookup = function () {
        var route = global.SITE_PRIVACY.route();
        if (manifest[route]) return manifest[route];

        // "/w/foo/" -> "/w/foo" (a manifest keyed without the slash).
        var trimmed = route.length > 1 ? route.replace(/\/$/, '') : route;
        if (manifest[trimmed]) return manifest[trimmed];

        // "/w/foo" -> "/w/foo/" (a manifest keyed with the slash).
        if (trimmed !== '/' && manifest[trimmed + '/']) return manifest[trimmed + '/'];

        // "/w/foo" -> "/w/foo/index.html".
        if (trimmed !== '/' && manifest[trimmed + '/index.html']) return manifest[trimmed + '/index.html'];

        return null;
    };

    // Tell the modal the facts are ready. It may have been waiting, since
    // script execution order depends on how the page loaded them.
    if (typeof global.dispatchEvent === 'function') {
        global.dispatchEvent(new global.Event('site-privacy-ready'));
    }
})(typeof window !== 'undefined' ? window : globalThis);
