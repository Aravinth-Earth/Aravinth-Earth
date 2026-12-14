#!/usr/bin/env node
/**
 * Keep js/privacy-manifest.js honest.
 *
 * A per-page privacy manifest is only worth having if it stays TRUE. This
 * script checks three ways it could rot:
 *
 *   1. COVERAGE  -- every page on the site has an entry. A page with no entry
 *      shows "not yet reviewed" to the user, which is honest but not useful.
 *
 *   2. EGRESS    -- the third parties a page's entry claims it contacts must
 *      actually appear in that page's HTML, CSS, and JS. This catches a
 *      manifest that was updated but the page was not (or the reverse).
 *
 *   3. TRACKERS  -- a page that actually loads a tracker must say so in its
 *      entry. This is the check that would have caught the original bug,
 *      where 9 pages ran GoatCounter with no privacy notice at all.
 *
 *   4. FIRST-PARTY -- a same-origin collector (/e.js) has no external host,
 *      so checks 2 and 3 cannot see it and its endpoint is exempt via
 *      isOwnHost(). Require an explicit own: true declaration, and FAIL a page
 *      that loads the collector without one.
 *
 * Usage:  node scripts/check-privacy.js
 * Exit code 1 on any violation.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const { isWorkerRoute } = require('./lib/worker-routes');

/**
 * Resolve a reference found in a page to a file in the repository.
 *
 * A root-relative reference ("/js/pwa.js") is relative to the SITE ROOT,
 * not to the filesystem root. Resolving it against the filesystem root
 * silently skips it, so a page that started calling a third party from a
 * shared script was never checked.
 */
function resolveRef(dir, raw) {
    const clean = raw.split('#')[0].split('?')[0];
    if (clean.startsWith('/')) return path.join(ROOT, clean);
    return path.resolve(dir, clean);
}

const EXCLUDED_DIRS = new Set([
    'node_modules', '.git', 'scripts', 'docs', '.github',
]);

// Hosts that identify a party in the manifest. Keyed by the label the
// manifest uses, matched against the host that actually appears in source.
const PARTY_HOSTS = {
    'GoatCounter': ['gc.zgo.at', 'goatcounter.com'],
    'PostHog': ['posthog.com'],
    'Google Fonts': ['fonts.googleapis.com', 'fonts.gstatic.com'],
    'jsDelivr': ['cdn.jsdelivr.net'],
    'unpkg': ['unpkg.com'],
    'cdnjs': ['cdnjs.cloudflare.com'],
    'YouTube': ['youtube.com', 'youtube-nocookie.com', 'youtu.be'],
    'YouTube News feed': ['ytn-feed.b1d00fb4-3928-4747-8084-a4888fb84876.workers.dev'],
    'CARTO': ['cartocdn.com'],
    'transparenttextures.com': ['transparenttextures.com'],
};

/** Hosts this site owns; a request to one of them is not third-party egress. */
function isOwnHost(host) {
    return host === '332321.xyz' || host.endsWith('.332321.xyz');
}

/** Resolve a host to the party label the manifest uses, if the gate knows it. */
function partyForHost(host) {
    for (const [party, hosts] of Object.entries(PARTY_HOSTS)) {
        for (const known of hosts) {
            if (host === known || host.endsWith('.' + known)) return party;
        }
    }
    return null;
}

/**
 * Same-origin paths that identify a first-party collector.
 *
 * /e.js is served from this site and reports an anonymous pageview to /e on
 * the same origin. It carries no external hostname, so the request scanners
 * below never see it, and its endpoint is on an own host that isOwnHost()
 * exempts. A page that loads it must declare it, or the panel lies by saying
 * the page sends nothing at all.
 */
const FIRST_PARTY_COLLECTORS = ['/e.js'];

/** True when a manifest send/load is an explicitly declared first party. */
function isFirstParty(item) {
    return !!(item && item.own === true);
}

/** True when any of a page's own sources reference a first-party collector. */
function referencesFirstParty(sources) {
    return sources.some((source) =>
        FIRST_PARTY_COLLECTORS.some((p) => source.text.includes(p))
    );
}

function hostFrom(value) {
    const raw = String(value || '').trim();
    if (!raw) return null;
    const candidate = raw.startsWith('//') ? 'https:' + raw : raw;
    if (!/^(?:https?|wss?):\/\//i.test(candidate)) return null;
    try {
        return new URL(candidate).hostname.toLowerCase();
    } catch {
        return null;
    }
}

/** Hosts referenced by CSS url()/@import declarations. */
function cssRequestHosts(text) {
    const hosts = new Set();
    for (const match of text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
        const host = hostFrom(match[1]);
        if (host) hosts.add(host);
    }
    for (const match of text.matchAll(/@import\s+(?:url\()?["']([^"']+)["']/gi)) {
        const host = hostFrom(match[1]);
        if (host) hosts.add(host);
    }
    return hosts;
}

/** Hosts a script actually requests, without treating ordinary links as egress. */
function jsRequestHosts(text) {
    const hosts = new Set();
    const patterns = [
        /(?:fetch|importScripts|sendBeacon)\s*\(\s*["'`]([^"'`\s]+)/gi,
        /\.(?:src|href)\s*=\s*["'`]([^"'`\s]+)/gi,
        /\.open\s*\(\s*["'][A-Z]+["']\s*,\s*["'`]([^"'`\s]+)/gi,
        /new\s+(?:WebSocket|EventSource)\s*\(\s*["'`]([^"'`\s]+)/gi,
        /import\s*\(\s*["'`]([^"'`\s]+)/gi,
    ];
    for (const pattern of patterns) {
        for (const match of text.matchAll(pattern)) {
            const host = hostFrom(match[1]);
            if (host) hosts.add(host);
        }
    }
    return hosts;
}

/**
 * Hosts an HTML document actually requests.
 *
 * Only attributes that fetch something count: a link a visitor can follow is
 * not egress. <a href> is deliberately excluded; <link> is included only for
 * the relations that load a resource.
 */
function htmlRequestHosts(html) {
    const hosts = new Set();
    const add = (value) => {
        const host = hostFrom(value);
        if (host) hosts.add(host);
    };
    const addSrcset = (value) => {
        for (const part of String(value).split(',')) {
            const url = part.trim().split(/\s+/)[0];
            add(url);
        }
    };

    for (const tag of html.matchAll(/<(?:script|img|iframe|video|audio|source|embed|track|input|object)\b[^>]*>/gi)) {
        const markup = tag[0];
        for (const attr of markup.matchAll(/\b(?:src|poster|data)\s*=\s*["']([^"']+)["']/gi)) add(attr[1]);
        for (const attr of markup.matchAll(/\bsrcset\s*=\s*["']([^"']+)["']/gi)) addSrcset(attr[1]);
    }

    for (const tag of html.matchAll(/<link\b[^>]*>/gi)) {
        const markup = tag[0];
        const rel = (markup.match(/\brel\s*=\s*["']([^"']+)["']/i) || [])[1] || '';
        if (!/\b(?:stylesheet|icon|apple-touch-icon|manifest|preload|modulepreload|preconnect|dns-prefetch|prerender)\b/i.test(rel)) continue;
        const href = (markup.match(/\bhref\s*=\s*["']([^"']+)["']/i) || [])[1];
        if (href) add(href);
    }

    for (const block of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
        for (const host of cssRequestHosts(block[1])) hosts.add(host);
    }
    for (const style of html.matchAll(/\bstyle\s*=\s*["']([^"']*)["']/gi)) {
        for (const host of cssRequestHosts(style[1])) hosts.add(host);
    }
    for (const host of jsRequestHosts(html)) hosts.add(host);

    return hosts;
}

function walk(dir, out = [], exts = null) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name.startsWith('.')) continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            if (EXCLUDED_DIRS.has(entry.name)) continue;
            walk(full, out, exts);
        } else if (entry.isFile()) {
            if (!exts || exts.has(path.extname(entry.name).toLowerCase())) out.push(full);
        }
    }
    return out;
}

const htmlFiles = walk(ROOT, [], new Set(['.html']));
const textFiles = walk(ROOT, [], new Set(['.js', '.css', '.html']));

/** Route as the site serves it: "/w/foo/index.html" -> "/w/foo/" */
function routeFor(abs) {
    let rel = path.relative(ROOT, abs).split(path.sep).join('/');
    if (rel === 'index.html') return '/';
    if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
    return '/' + rel;
}

// --- Load the manifest (it is a browser module; shim the globals it wants).
const MANIFEST_PATH = path.join(ROOT, 'js/privacy-manifest.js');
const manifestSource = fs.readFileSync(MANIFEST_PATH, 'utf8');
const sandbox = { window: {}, location: { pathname: '/' } };
sandbox.window.window = sandbox.window;
new Function('window', 'location', 'globalThis', manifestSource)(
    sandbox.window,
    sandbox.location,
    sandbox.window
);
const manifest = sandbox.window.SITE_PRIVACY;

if (!manifest) {
    console.error('Could not load SITE_PRIVACY from js/privacy-manifest.js');
    process.exit(1);
}

// The panel renderer is a browser IIFE with a CommonJS export at the end;
// requiring it here exercises the same copy the visitor reads.
const panelCopy = require(path.join(ROOT, 'js/about-privacy.js'));

// The manifest object carries helper functions alongside its route keys.
// Only the route keys are entries.
delete manifest.route;
delete manifest.lookup;
delete manifest.canonical;

/**
 * The canonical route for a pathname -- the same normalisation the browser
 * side uses. A directory index collapses to its directory, so
 * "/w/foo/index.html" and "/w/foo/" are the same page.
 */
function canonical(pathname) {
    let p = pathname || '/';
    if (p.charAt(0) !== '/') p = '/' + p;
    if (p.length > 'index.html'.length && p.endsWith('index.html')) {
        p = p.slice(0, p.length - 'index.html'.length);
    }
    return p;
}

const problems = [];
const warnings = [];

// --- The panel may not contradict itself ---------------------------------
//
// A party can legitimately appear in both sends and loads (GoatCounter is
// the sitewide counter). When it does, the load line must not also say the
// party "receive[s] nothing about how you use this page". Render the same
// function the browser uses and look for that contradiction.
for (const [route, entry] of Object.entries(manifest)) {
    const sends = entry.sends || [];
    const loads = entry.loads || [];
    const sentTo = new Set(sends.map((s) => s && s.to).filter(Boolean));
    if (!sentTo.size || !loads.length) continue;

    const rendered = panelCopy.listOfLoads(loads, sends);
    for (const load of loads) {
        if (!load || !sentTo.has(load.to)) continue;
        const item = rendered.split('<li>').find((part) => part.includes('>' + load.to + '</span>'));
        if (item && item.includes('receive nothing about how you use this page')) {
            problems.push(
                `${route}  ->  ${load.to} is in sends and loads, but the load copy says it receives nothing`
            );
        }
    }
}

// --- 0. The lookup function must resolve every page ----------------------
//
// This is the check that was missing. The manifest was keyed by the
// DIRECTORY form ("/w/secret-share/") while the homepage links to the FILE
// form ("w/secret-share/index.html"). A visitor following a homepage link
// landed on a page whose privacy panel said "not reviewed yet" -- a false
// statement on 13 of 37 pages, including the one that ships gameplay data
// to PostHog.
//
// So: exercise the manifest's own lookup against BOTH spellings of every
// route, using the module exactly as the browser loads it.
{
    const src = fs.readFileSync(path.join(ROOT, 'js/privacy-manifest.js'), 'utf8');
    for (const file of htmlFiles) {
        const rel = path.relative(ROOT, file).split(path.sep).join('/');
        const dirRoute = routeFor(file);

        // The file form: "/w/foo/index.html" and "/w/foo/calc.html".
        const fileRoute = '/' + rel;

        // The directory form: "/w/foo/".
        const dirForm = dirRoute.endsWith('/') ? dirRoute : dirRoute + '/';

        for (const candidate of new Set([fileRoute, dirForm])) {
            const box = { window: { location: { pathname: candidate } }, location: { pathname: candidate } };
            box.window.window = box.window;
            new Function('window', 'location', 'globalThis', src)(box.window, box.location, box.window);
            const m = box.window.SITE_PRIVACY;
            if (!m || typeof m.lookup !== 'function') {
                problems.push(`${candidate}  ->  js/privacy-manifest.js does not expose a lookup() function`);
                break;
            }
            const entry = m.lookup();
            if (!entry) {
                problems.push(
                    `${candidate}  ->  the privacy manifest has no entry (the page would say "not reviewed yet")`
                );
                break;
            }
        }
    }
}

// --- 1. Coverage ---------------------------------------------------------
for (const file of htmlFiles) {
    const route = routeFor(file);
    if (!manifest[route]) {
        problems.push(`${route}  ->  no entry in js/privacy-manifest.js`);
    }
}
for (const route of Object.keys(manifest)) {
    const candidate = route === '/' ? 'index.html' : route.replace(/^\//, '');
    const abs = path.join(ROOT, candidate);
    const exists =
        fs.existsSync(abs) ||
        fs.existsSync(path.join(abs, 'index.html'));
    if (!exists) {
        problems.push(`${route}  ->  manifest entry points at a page that does not exist`);
    }
}

// --- 1b. The manifest must resolve for every URL the site actually links to.
//
// This is the check that was missing. The homepage links to the FILE form
// ("w/secret-share/index.html") while the manifest is keyed by the DIRECTORY
// form ("/w/secret-share/"). A visitor following a homepage link landed on a
// page whose privacy panel said "not reviewed yet" -- a false statement on 13
// of 37 pages, including the one that ships gameplay data to PostHog.
//
// So: take every internal link in the site, resolve it the way the browser
// would, and require the manifest to have an entry for it.
const linkTargets = new Set();
for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const dir = path.dirname(file);
    const re = /href\s*=\s*["']([^"']+)["']/gi;
    let m;
    while ((m = re.exec(html)) !== null) {
        const raw = m[1].trim();
        if (!raw) continue;
        if (/^(https?:)?\/\//i.test(raw)) continue;
        if (/^(mailto:|tel:|data:|javascript:|#)/i.test(raw)) continue;

        // Resolve to a site path, exactly as the browser would.
        let sitePath;
        if (raw.startsWith('/')) {
            sitePath = raw;
        } else {
            const resolved = resolveRef(dir, raw);
            sitePath = '/' + path.relative(ROOT, resolved).split(path.sep).join('/');
        }

        // A Worker-served app brings its own page and its own privacy
        // statement; this manifest does not describe it.
        if (isWorkerRoute(sitePath)) continue;

        // Only PAGE links matter. An <a href> to a stylesheet or script is
        // not a navigation, and pages do not have privacy entries for them.
        if (!sitePath.endsWith('.html') && !sitePath.endsWith('/')) continue;

        linkTargets.add(sitePath);
    }
}

for (const target of linkTargets) {
    // The root and the 404 are covered by the coverage check above.
    if (target === '/' || target === '/404.html') continue;

    const key = canonical(target);
    const trimmed = key.length > 1 ? key.replace(/\/$/, '') : key;
    const found =
        manifest[key] ||
        manifest[trimmed] ||
        (trimmed !== '/' && manifest[trimmed + '/']) ||
        (trimmed !== '/' && manifest[trimmed + '/index.html']);

    if (!found) {
        problems.push(
            `${target}  ->  the site links to this URL but the privacy manifest has no entry for it`
        );
    }
}

// --- 2 & 3. Egress and tracker truth --------------------------------------
// For each page, gather the hosts it actually references. Page-local assets
// (sibling .js/.css) count too, since a page's behaviour lives in its scripts.
for (const file of htmlFiles) {
    const route = routeFor(file);
    const entry = manifest[route];
    if (!entry) continue;

    const html = fs.readFileSync(file, 'utf8');
    const dir = path.dirname(file);

    // Collect candidate local sources: the page plus scripts/stylesheets it
    // references that live beside it.
    const localSources = [{ text: html, ext: '.html' }];
    const refRe = /(?:src|href)\s*=\s*["']([^"']+)["']/gi;
    let m;
    while ((m = refRe.exec(html)) !== null) {
        const ref = m[1];
        if (/^(https?:)?\/\//i.test(ref)) continue;
        const resolved = resolveRef(dir, ref);
        if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
            const ext = path.extname(resolved).toLowerCase();
            if (ext === '.js' || ext === '.css') {
                // The manifest itself is a list of third parties, so it
                // contains every host name by definition. Following a page
                // reference into it would make every page look like it
                // contacts every third party on the site.
                if (path.resolve(resolved) === MANIFEST_PATH) continue;
                localSources.push({ text: fs.readFileSync(resolved, 'utf8'), ext });
            }
        }
    }

    const haystack = localSources.map(source => source.text).join('\n');

    // Which parties does this page actually contact?
    const actual = new Set();
    for (const [party, hosts] of Object.entries(PARTY_HOSTS)) {
        for (const host of hosts) {
            if (haystack.includes(host)) {
                actual.add(party);
                break;
            }
        }
    }

    // Known parties are only half the question. A host the gate has never
    // heard of must also be a mismatch, or an undeclared third party is
    // invisible precisely because nobody listed it. Scan the hosts the page
    // actually requests, not every URL it mentions: a <a href> is a
    // destination, not egress.
    const requestedHosts = new Set();
    for (const source of localSources) {
        let found;
        if (source.ext === '.html') found = htmlRequestHosts(source.text);
        else if (source.ext === '.css') found = cssRequestHosts(source.text);
        else if (source.ext === '.js') found = jsRequestHosts(source.text);
        else found = new Set();
        for (const host of found) requestedHosts.add(host);
    }
    for (const host of requestedHosts) {
        if (isOwnHost(host)) continue;
        if (!partyForHost(host)) {
            problems.push(
                `${route}  ->  contacts ${host} but no manifest entry names it (privacy notice is incomplete)`
            );
        }
    }

    // Which parties does the manifest claim? First-party entries (own: true)
    // are handled separately below: they are satisfied by a same-origin path,
    // not by an external host, so they must not go through the host-based
    // comparison that produced "manifest mentions X but the page does not
    // reference it" for the first-party probe.
    const claimed = new Set();
    const firstPartyDeclared = [];
    for (const s of entry.sends || []) {
        if (!s || !s.to) continue;
        if (isFirstParty(s)) firstPartyDeclared.push(s);
        else claimed.add(s.to);
    }
    for (const l of entry.loads || []) {
        if (!l || !l.to) continue;
        if (isFirstParty(l)) firstPartyDeclared.push(l);
        else claimed.add(l.to);
    }

    // First-party collection. A same-origin collector is invisible to the
    // host scanners (no external hostname) and isOwnHost() exempts its
    // endpoint, so this is the only place the lie "this page sends nothing"
    // can be caught. Require the page and the manifest to agree: loading
    // /e.js without declaring it fails, and declaring it without /e.js fails
    // just as the over-claims above do.
    const collectorPresent = referencesFirstParty(localSources);
    if (collectorPresent && !firstPartyDeclared.length) {
        problems.push(
            `${route}  ->  loads first-party collector ${FIRST_PARTY_COLLECTORS.join(', ')} but the manifest does not declare it (privacy notice is incomplete)`
        );
    }
    for (const fp of firstPartyDeclared) {
        if (!collectorPresent) {
            problems.push(
                `${route}  ->  manifest declares ${fp.to} as a first-party collector but the page does not reference ${FIRST_PARTY_COLLECTORS.join(' or ')}`
            );
        }
    }

    for (const party of actual) {
        if (!claimed.has(party)) {
            problems.push(
                `${route}  ->  contacts ${party} but the manifest does not mention it (privacy notice is incomplete)`
            );
        }
    }
    for (const party of claimed) {
        if (!actual.has(party)) {
            // An ERROR, not a warning. A manifest that names a third party
            // the page never contacts is making a claim that is untrue, and
            // a reader who believes it is being misled about their data.
            problems.push(`${route}  ->  manifest mentions ${party} but the page does not reference it`);
        }
    }
}

console.log(`Checked ${htmlFiles.length} pages against ${Object.keys(manifest).length} manifest entries.`);

if (warnings.length) {
    console.warn(`\n${warnings.length} warning(s) — manifest may be stale:`);
    for (const w of warnings) console.warn('  ' + w);
    console.warn('');
}

if (problems.length) {
    console.error(`${problems.length} problem(s):\n`);
    for (const p of problems) console.error('  ' + p);
    process.exit(1);
}

console.log('Every page has a manifest entry, and every entry matches the page\'s actual behaviour.');
