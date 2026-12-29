import { getArticles } from '../../lib/strapi';
import ArticleCard from '../../components/ArticleCard';
import { SITE_URL, itemListJsonLd } from '../../lib/schema';

export const metadata = {
  title: "Connector Engineering Articles: Selection Guides, Signal Integrity & Automotive",
  description: "100+ technical articles on connector selection, signal integrity, automotive/EV and ADAS connectors, data center interconnects (OCP, PCIe, EDSFF), and FPC/FFC design — a working reference for engineers.",
};

async function safe(fn, fallback) {
  try {
    return await fn();
  } catch (e) {
    console.warn('[build] fetch failed:', e.message);
    return fallback;
  }
}

export default async function ArticlesPage() {
  const articles = await safe(getArticles, []);
  const listLd = itemListJsonLd(
    'Connector engineering articles',
    articles.slice(0, 100).map((a) => ({
      name: a.title,
      url: `${SITE_URL}/articles/${a.slug}/`,
    }))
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
          <span className="cs-eyebrow">Knowledge Base</span>
          <h1>Articles</h1>
          <p>
            In-depth guidance on connector technologies, selection criteria, and
            interconnect design for demanding electronic systems.
          </p>
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-container">
          {articles.length > 0 ? (
            <div className="cs-grid">
              {articles.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          ) : (
            <div className="cs-empty">
              No published articles yet. Publish content in Strapi, then rebuild.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
