import { getBlogPosts } from '../../lib/strapi';
import ArticleCard from '../../components/ArticleCard';
import { SITE_URL, itemListJsonLd } from '../../lib/schema';

export const metadata = {
  title: 'Blog',
  description: 'Industry commentary and updates on connectors and interconnect trends.',
};

async function safe(fn, fallback) {
  try {
    return await fn();
  } catch (e) {
    console.warn('[build] fetch failed:', e.message);
    return fallback;
  }
}

export default async function BlogPage() {
  const posts = await safe(getBlogPosts, []);
  const listLd = itemListJsonLd(
    'Connector Selection blog',
    posts.map((p) => ({ name: p.title, url: `${SITE_URL}/blog/${p.slug}/` }))
  );

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }}
      />

      <section className="cs-band">
        <div className="cs-container">
          <span className="cs-eyebrow">Journal</span>
          <h1>Blog</h1>
          <p>Commentary, industry trends, and updates from the interconnect world.</p>
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-container">
          {posts.length > 0 ? (
            <div className="cs-grid">
              {posts.map((p) => (
                <ArticleCard key={p.id} article={p} basePath="/blog" />
              ))}
            </div>
          ) : (
            <div className="cs-empty">No blog posts published yet.</div>
          )}
        </div>
      </section>
    </>
  );
}
