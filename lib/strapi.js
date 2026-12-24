// -----------------------------------------------------------------------------
// Strapi API client
// -----------------------------------------------------------------------------
// All data fetching for the site goes through here. Because the site is a STATIC
// export, these functions run at BUILD TIME (in Node, on your PC), not in the
// visitor's browser. The visitor just gets pre-rendered HTML.
// -----------------------------------------------------------------------------

export const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || 'https://api.connectorselection.com';

const API = `${STRAPI_URL}/api`;

// Low-level fetch wrapper. Throws on non-OK so a bad build fails loudly
// instead of silently shipping empty pages.
async function fetchAPI(path, { revalidate = 60 } = {}) {
  const url = `${API}${path}`;
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    // During `next build`, this controls caching; harmless for static export.
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(
      `Strapi request failed: ${res.status} ${res.statusText} for ${url}`
    );
  }
  return res.json();
}

// Fetches EVERY page of a list endpoint. Strapi silently caps pageSize at 100
// (and returns only 25 when no pagination is given), so one request can never
// return more than 100 entries. Pass the path WITHOUT pagination parameters.
// pageSize defaults to 100; use a smaller one for heavy populate=* queries so
// every response stays under Next's 2 MB data-cache limit (over it, the response
// is re-downloaded for every page during the build and can overload the server).
async function fetchAllPages(path, pageSize = 100) {
  const sep = path.includes('?') ? '&' : '?';
  let all = [];
  let page = 1;
  let pageCount = 1;

  do {
    const data = await fetchAPI(
      `${path}${sep}pagination[page]=${page}&pagination[pageSize]=${pageSize}`
    );
    all = all.concat(data.data || []);
    pageCount = data.meta?.pagination?.pageCount || 1;
    page++;
  } while (page <= pageCount);

  return all;
}

// Turn a Strapi media object (or relative path) into an absolute URL.
// Strapi returns image URLs like "/uploads/foo.jpg" — we prepend the host.
export function mediaURL(path) {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${STRAPI_URL}${path}`;
}

// Pick a reasonably-sized image from a Strapi media object.
// Strapi auto-generates thumbnail/small/medium/large formats.
export function imageFrom(media, preferred = 'medium') {
  if (!media) return null;
  const fmt = media.formats || {};
  const chosen =
    fmt[preferred]?.url ||
    fmt.medium?.url ||
    fmt.small?.url ||
    media.url ||
    null;
  return {
    url: mediaURL(chosen),
    alt: media.alternativeText || '',
    width: (fmt[preferred] || media).width || null,
    height: (fmt[preferred] || media).height || null,
  };
}

// -----------------------------------------------------------------------------
// Content fetchers
// -----------------------------------------------------------------------------
// NOTE ON FIELD NAMES: your Strapi returns Category.Name (capital N) but
// Author.name (lowercase n). We normalize where it matters in components.

export async function getArticles() {
  // Small pages (25): the full list with content is over 2 MB at pageSize=100,
  // which exceeds Next's data-cache limit. The id tie-breaker keeps paging stable
  // when several articles share a published_date.
  const all = await fetchAllPages(
    '/articles?populate=*&sort=published_date:desc,id:desc',
    25
  );
  const seen = new Set();
  return all.filter((a) => {
    if (seen.has(a.id)) return false;
    seen.add(a.id);
    return true;
  });
}

export async function getArticleBySlug(slug) {
  const data = await fetchAPI(
    `/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`
  );
  return (data.data && data.data[0]) || null;
}

export async function getComparisons() {
  let allComparisons = [];
  let page = 1;
  let pageCount = 1;

  do {
    const data = await fetchAPI(
      `/comparisons?populate=*&sort=published_date:desc&pagination[page]=${page}&pagination[pageSize]=100`
    );
    allComparisons = allComparisons.concat(data.data || []);
    pageCount = data.meta?.pagination?.pageCount || 1;
    page++;
  } while (page <= pageCount);

  return allComparisons;
}

export async function getComparisonBySlug(slug) {
  const data = await fetchAPI(
    `/comparisons?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`
  );
  return (data.data && data.data[0]) || null;
}
export async function getCategories() {
  // No populate: every caller only needs the category's own fields (id, slug,
  // Name, description, seo_*). populate=* also pulled in every related article
  // and product (~2.8 MB), which is over Next's 2 MB cache limit, so the
  // response was re-downloaded for every page's header during the build.
  const data = await fetchAPI('/categories?sort=Name:asc');
  return data.data || [];
}

export async function getCategoryBySlug(slug) {
  const data = await fetchAPI(
    `/categories?filters[slug][$eq]=${encodeURIComponent(slug)}`
  );
  return (data.data && data.data[0]) || null;
}

export async function getArticlesByCategorySlug(slug) {
  // Paginated: without this, a category with more than 25 articles silently
  // drops the oldest ones from its listing page.
  return fetchAllPages(
    `/articles?filters[category][slug][$eq]=${encodeURIComponent(
      slug
    )}&populate=*&sort=published_date:desc,id:desc`,
    25
  );
}

export async function getBlogPosts() {
  let allPosts = [];
  let page = 1;
  let pageCount = 1;

  do {
    const data = await fetchAPI(
      `/blog-posts?populate=*&sort=published_date:desc&pagination[page]=${page}&pagination[pageSize]=100`
    );
    allPosts = allPosts.concat(data.data || []);
    pageCount = data.meta?.pagination?.pageCount || 1;
    page++;
  } while (page <= pageCount);

  return allPosts;
}
export async function getBlogPostBySlug(slug) {
  const data = await fetchAPI(
    `/blog-posts?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`
  );
  return (data.data && data.data[0]) || null;
}

export async function getProductIntroductions() {
  let allProducts = [];
  let page = 1;
  let pageCount = 1;

  do {
    const data = await fetchAPI(
      `/product-introductions?populate=*&pagination[page]=${page}&pagination[pageSize]=100`
    );
    allProducts = allProducts.concat(data.data || []);
    pageCount = data.meta?.pagination?.pageCount || 1;
    page++;
  } while (page <= pageCount);

  return allProducts;
}
export async function getProductIntroBySlug(slug) {
  const data = await fetchAPI(
    `/product-introductions?filters[slug][$eq]=${encodeURIComponent(
      slug
    )}&populate=*`
  );
  return (data.data && data.data[0]) || null;
}

export async function getNewsItems() {
  // Paginated: pageSize=500 is silently capped at 100 by Strapi.
  return fetchAllPages('/news-items?sort=publishedAt_source:desc');
}

export async function getNewsItemsByCategory(category) {
  return fetchAllPages(
    `/news-items?filters[category][$eq]=${encodeURIComponent(
      category
    )}&sort=publishedAt_source:desc`
  );
}

// -----------------------------------------------------------------------------
// Top Stories (manually curated, homepage)
// -----------------------------------------------------------------------------
// Requires a `featured` (boolean) field added to the Articles and Blog Post
// content types in Strapi. Toggle it on for whichever entries should appear
// in the homepage "Top Stories" block.

export async function getFeaturedArticles() {
  const data = await fetchAPI(
    '/articles?filters[featured][$eq]=true&populate=*&sort=published_date:desc&pagination[pageSize]=20'
  );
  return data.data || [];
}

export async function getFeaturedBlogPosts() {
  const data = await fetchAPI(
    '/blog-posts?filters[featured][$eq]=true&populate=*&sort=published_date:desc&pagination[pageSize]=20'
  );
  return data.data || [];
}

// Merges featured Articles + featured Blog Posts into one list, tagging each
// item with `_type` so the card component knows which URL pattern to use.
export async function getTopStories(limit = 6) {
  const [articles, blogPosts] = await Promise.all([
    getFeaturedArticles(),
    getFeaturedBlogPosts(),
  ]);

  const tagged = [
    ...articles.map((a) => ({ ...a, _type: 'article' })),
    ...blogPosts.map((b) => ({ ...b, _type: 'blogPost' })),
  ];

  tagged.sort((a, b) => {
    const dateA = new Date(a.published_date || a.publishedAt || 0);
    const dateB = new Date(b.published_date || b.publishedAt || 0);
    return dateB - dateA;
  });

  return tagged.slice(0, limit);
}
// -----------------------------------------------------------------------------
// Related Articles for News Items (internal linking / SEO)
// -----------------------------------------------------------------------------
// Maps a news-item's category (enum) to the matching Article category slug,
// so each news item can link back to relevant existing articles.

const NEWS_TO_ARTICLE_CATEGORY = {
  'FFC': 'fpc-ffc-connectors',
  'FPC': 'fpc-ffc-connectors',
  'Board-to-Board': 'board-to-board',
  'EV': 'automotive-connectors',
  'Semiconductor': 'ai-server-data-center-connectors',
  'Data Center': 'ai-server-data-center-connectors',
  'General': 'connector-fundamentals',
};
export async function getRelatedArticlesForNewsItem(newsCategory, limit = 3) {
  const articleCategorySlug =
    NEWS_TO_ARTICLE_CATEGORY[newsCategory] || 'connector-fundamentals';

  const data = await fetchAPI(
    `/articles?filters[category][slug][$eq]=${encodeURIComponent(
      articleCategorySlug
    )}&populate=*&sort=published_date:desc&pagination[pageSize]=${limit}`
  );

  if (data.data && data.data.length > 0) {
    return data.data;
  }

  // Fallback: if the mapped category has no matching articles yet,
  // show Connector Fundamentals articles instead so every news item
  // still contributes internal links.
  if (articleCategorySlug !== 'connector-fundamentals') {
    const fallback = await fetchAPI(
      `/articles?filters[category][slug][$eq]=connector-fundamentals&populate=*&sort=published_date:desc&pagination[pageSize]=${limit}`
    );
    return fallback.data || [];
  }

  return [];
}
export async function getGlossaryTerms() {
  let allTerms = [];
  let page = 1;
  let pageCount = 1;

  do {
    const data = await fetchAPI(
      `/glossary-terms?sort=term:asc&pagination[page]=${page}&pagination[pageSize]=100`
    );
    allTerms = allTerms.concat(data.data || []);
    pageCount = data.meta?.pagination?.pageCount || 1;
    page++;
  } while (page <= pageCount);

  return allTerms;
}
export function matchGlossaryTerms(articleContent, allTerms) {
  if (!articleContent || !allTerms || allTerms.length === 0) return [];

  // Reuse the same plain-text extraction approach as blocksToPlainText,
  // but without truncation — we need the full article text to check
  // every term properly, not just the first ~200 characters.
  let text = '';
  if (typeof articleContent === 'string') {
    text = articleContent.replace(/<[^>]+>/g, ' ');
  } else if (Array.isArray(articleContent)) {
    const walk = (nodes) => {
      for (const n of nodes || []) {
        if (typeof n.text === 'string') text += n.text + ' ';
        if (n.children) walk(n.children);
      }
    };
    walk(articleContent);
  }

  const lowerText = text.toLowerCase();
  const matches = [];
  const isWordBoundary = (ch) => !/[a-z0-9]/i.test(ch);

  for (const t of allTerms) {
    const termLower = t.term.toLowerCase();
    // Word-boundary check via simple substring + boundary chars, avoiding
    // a regex per term for 70+ terms on every article at build time.
    // Every occurrence is checked, not just the first: if the first hit sits
    // inside a longer word (e.g. "PCB" inside "PCBs"), a later standalone
    // "PCB" must still count.
    let idx = lowerText.indexOf(termLower);
    while (idx !== -1) {
      const before = idx === 0 ? ' ' : lowerText[idx - 1];
      const afterIdx = idx + termLower.length;
      const after = afterIdx >= lowerText.length ? ' ' : lowerText[afterIdx];

      if (isWordBoundary(before) && isWordBoundary(after)) {
        matches.push(t);
        break;
      }
      idx = lowerText.indexOf(termLower, idx + 1);
    }
  }

  return matches;
}
// -----------------------------------------------------------------------------
// Cross-category related articles, based on shared glossary term matches
// rather than just same-category filtering. See
// cross-category-related-articles-implementation-plan.md for the full design.
// -----------------------------------------------------------------------------

let _termProfilesCache = null;

// Computes, once per build, every article's matched glossary terms. Cached
// at module scope so this expensive step (fetch all articles + glossary,
// then run matchGlossaryTerms on each) runs exactly once per build, not
// once per article page.
export async function getArticleTermProfiles() {
  if (_termProfilesCache) return _termProfilesCache;

  const [articles, glossaryTerms] = await Promise.all([
    getArticles(),
    getGlossaryTerms(),
  ]);

  _termProfilesCache = articles.map((article) => ({
    slug: article.slug,
    title: article.title,
    category: article.category,
    published_date: article.published_date,
    termSlugs: matchGlossaryTerms(article.content, glossaryTerms).map((t) => t.slug),
  }));

  return _termProfilesCache;
}

export async function getRelatedArticlesByTermOverlap(currentSlug, limit = 4) {
  const profiles = await getArticleTermProfiles();
  const current = profiles.find((p) => p.slug === currentSlug);
  if (!current || current.termSlugs.length === 0) return [];

  const scored = profiles
    .filter((p) => p.slug !== currentSlug)
    .map((p) => ({
      ...p,
      overlap: p.termSlugs.filter((t) => current.termSlugs.includes(t)).length,
    }))
    .filter((p) => p.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap);

  return scored.slice(0, limit);
}

// -----------------------------------------------------------------------------
// Hub Pages — topical landing pages aggregating articles, products, tools,
// and case-study content under one URL. See
// cluster1-hub-pages-strategy.md for the full design.
// -----------------------------------------------------------------------------

export async function getHubPages() {
  const data = await fetchAPI('/hub-pages?populate=*');
  return data.data || [];
}

export async function getHubBySlug(slug) {
  const data = await fetchAPI(
    `/hub-pages?filters[slug][$eq]=${encodeURIComponent(slug)}` +
      `&populate[related_products][populate]=cover_image` +
      `&populate[related_articles][populate][0]=cover_image` +
      `&populate[related_articles][populate][1]=category` +
      `&populate[related_tool_links]=true`
  );
  const hub = (data.data && data.data[0]) || null;

  // Show the newest articles first. Strapi returns a relation in the order the
  // links were created, so new articles would otherwise land at the bottom.
  if (hub && Array.isArray(hub.related_articles)) {
    hub.related_articles.sort(
      (a, b) =>
        new Date(b.published_date || b.publishedAt || 0) -
        new Date(a.published_date || a.publishedAt || 0)
    );
  }
  return hub;
}

// -----------------------------------------------------------------------------
// Ask the Engineer — Q&A feature. See ask-the-engineer-implementation-plan.md
// and ask-the-engineer-strapi-setup.md for the full design and Strapi setup.
// -----------------------------------------------------------------------------
// Public-facing questions only ever come from review_status = "answered".
// The "pending" and "declined" values are internal workflow states and
// should never be queryable by the public API filter below (double-check
// this is also enforced by your Strapi permissions, not just this filter,
// per the setup doc's security note).

export async function getQuestions() {
  let allQuestions = [];
  let page = 1;
  let pageCount = 1;

  do {
    const data = await fetchAPI(
      `/questions?filters[review_status][$eq]=answered&populate=*&sort=answered_date:desc&pagination[page]=${page}&pagination[pageSize]=100`
    );
    allQuestions = allQuestions.concat(data.data || []);
    pageCount = data.meta?.pagination?.pageCount || 1;
    page++;
  } while (page <= pageCount);

  return allQuestions;
}

export async function getQuestionBySlug(slug) {
  const data = await fetchAPI(
    `/questions?filters[slug][$eq]=${encodeURIComponent(
      slug
    )}&filters[review_status][$eq]=answered&populate=*`
  );
  return (data.data && data.data[0]) || null;
}

export async function getQuestionsByCategorySlug(slug, limit = 4) {
  const data = await fetchAPI(
    `/questions?filters[category][slug][$eq]=${encodeURIComponent(
      slug
    )}&filters[review_status][$eq]=answered&populate=*&sort=answered_date:desc&pagination[pageSize]=${limit}`
  );
  return data.data || [];
}
