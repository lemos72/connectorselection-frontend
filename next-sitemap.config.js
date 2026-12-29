/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://connectorselection.com',
  generateRobotsTxt: true,
  trailingSlash: true,
  outDir: './out',
  exclude: [
    '/ask-the-engineer/_no-questions-yet*',
    '/request-info/custom-requests*',

    // Not a page: data file used by the site search box (returned 403 with a trailing slash).
    '/search-index.json',
    '/search-index.json/',
    '/search-index.json*',

    // Page is set to noindex, so it should not be in the sitemap.
    '/subscribe',
    '/subscribe/',
    '/subscribe*',

    // Old URLs that now redirect (301) to their new pages.
    '/blog/cable-shielding-explained-foil-braid-and-emi-protection',
    '/blog/cable-shielding-explained-foil-braid-and-emi-protection/',
    '/blog/cable-shielding-explained-foil-braid-and-emi-protection*',
    '/articles/fpc-connectors-vs-ffc-understanding-differences',
    '/articles/fpc-connectors-vs-ffc-understanding-differences/',
    '/articles/fpc-connectors-vs-ffc-understanding-differences*',
  ],
}
