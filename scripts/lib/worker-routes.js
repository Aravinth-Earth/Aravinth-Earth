/**
 * Paths answered by a Worker route instead of by this repository's asset tree.
 *
 * The site is a static tree, so "does this link resolve?" normally means "is
 * there a file?" -- which is the check that catches a renamed page or a card
 * pointing at a typo. A path served by a Worker has no file here and is still
 * correct, so it has to be named explicitly rather than guessed from the URL
 * shape: a rule like "no extension, so it must be a route" would silently
 * excuse every genuinely broken directory link on the site.
 *
 * Keep this list to paths a Worker really owns, and keep it short. Verifying
 * that the route is live is the deployment check's job, not this file's.
 */

/**
 * Page prefixes, with the trailing slash, exactly as the site links to them.
 *
 * Currently empty. The expense splitter app now runs on its own origin
 * (expense-splitter.332321.xyz). The list stays in place for the next PAGE a
 * Worker does own: a page is discoverable, so it belongs in the sitemap too.
 */
const WORKER_ROUTES = [];

/**
 * Worker-served paths that are not pages: the insights ingest endpoint and
 * the script that calls it. A page is discoverable and belongs in the sitemap;
 * an ingest endpoint and its loader do not. They still have to be named here,
 * or the link check reports them as assets missing from this repository.
 *
 * Both are listed because this check adds a trailing slash before comparing:
 * "/e/" matches /e but not /e.js, while a bare "/e" would also match unrelated
 * paths like /electronics.
 */
const WORKER_ASSETS = ['/e/', '/e.js/'];

/**
 * True when a site path is served by a Worker route or asset.
 *
 * Accepts the slash-less form too, because the Worker also answers it (with a
 * redirect to the slashed form).
 *
 * @param {string} urlPath A site path such as "/w/some-worker-route/".
 * @returns {boolean}
 */
function isWorkerRoute(urlPath) {
    if (!urlPath) return false;
    const withSlash = urlPath.startsWith('/') ? urlPath : '/' + urlPath;
    const normalised = withSlash.endsWith('/') ? withSlash : withSlash + '/';
    return WORKER_ROUTES.concat(WORKER_ASSETS).some(
        (route) => normalised === route || normalised.startsWith(route)
    );
}

module.exports = { WORKER_ROUTES, WORKER_ASSETS, isWorkerRoute };
