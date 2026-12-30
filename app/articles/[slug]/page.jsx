import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getArticles,
  getArticleBySlug,
  getArticlesByCategorySlug,
  getGlossaryTerms,
  matchGlossaryTerms,
  getRelatedArticlesByTermOverlap,
  imageFrom,
} from '../../../lib/strapi';
import BlocksRenderer, {
  blocksToPlainText,
} from '../../../components/BlocksRenderer';
import ArticleCard from '../../../components/ArticleCard';
import NewsletterSignup from '../../../components/NewsletterSignup';
import LeadMagnetForm from '../../../components/LeadMagnetForm';
import KeyTerms from '../../../components/KeyTerms';
import { LEAD_MAGNET_CONFIGS } from '../../../lib/leadMagnetConfigs';
import { RFI_FIELD_CONFIGS } from '../../../lib/rfiFieldConfigs';

// Articles where a relevant tool callout should appear. Add more slugs here
// as new tools ship and more articles become relevant.
const TOOL_CALLOUTS = {
  'wire-gauge-awg-explained-selecting-the-right-conductor-size': {
    href: '/tools/awg-mm2-converter/',
    label: 'Try the AWG to mm² Converter',
    description: 'Convert between AWG sizes and metric cross-sectional area.',
  },
'skin-effect-ac-loss-high-frequency-cables': {

  href: '/tools/skin-effect-calculator/',

  label: 'Try the Skin Effect Calculator',

  description: 'Calculate skin depth for copper and aluminum at any frequency — see how skin effect limits conductor efficiency as frequency increases.',

},
  'what-is-a-wire-harness-complete-guide-for-engineers': {
    href: '/tools/wire-weight-calculator/',
    label: 'Try the Wire Weight Calculator',
    description: 'Estimate wire weight for your harness based on gauge, length, and material.',
  },
  'what-is-raw-cable-bulk-cable-vs-cable-assemblies-explained': {
    href: '/tools/wire-weight-calculator/',
    label: 'Try the Wire Weight Calculator',
    description: 'Estimate wire weight based on gauge, length, and material.',
  },
  'connector-current-voltage-ratings-explained': {
    href: '/tools/voltage-drop-calculator/',
    label: 'Try the Voltage Drop Calculator',
    description: 'Calculate voltage drop for your specific wire gauge, length, and current.',
  },
  'cable-temperature-ratings-current-derating-voltage-drop': {
    href: '/tools/voltage-drop-calculator/',
    label: 'Try the Voltage Drop Calculator',
    description: 'Calculate voltage drop for your specific wire gauge, length, and current.',
  },
  'wire-harness-management-testing-validation': {
    href: '/tools/wire-weight-calculator/',
    label: 'Try the Wire Weight Calculator',
    description: 'Estimate wire weight for your harness based on gauge, length, and material.',
  },
  'connector-current-rating-explained-engineering-guide': {
    href: '/tools/voltage-drop-calculator/',
    label: 'Try the Voltage Drop Calculator',
    description: 'Calculate voltage drop for your specific wire gauge, length, and current.',
  },
  'high-current-wire-to-wire-connections-power': {
    href: '/tools/power-dissipation-calculator/',
    label: 'Try the Power Dissipation Calculator',
    description: 'Calculate heat loss in your wire run using P = I²R.',
  },
  'high-current-wire-to-board-connectors-power': {
    href: '/tools/voltage-drop-calculator/',
    label: 'Try the Voltage Drop Calculator',
    description: 'Calculate voltage drop for your specific wire gauge, length, and current.',
  },
  'connector-contact-resistance-explained-design-guide': {
    href: '/tools/ohms-law-calculator/',
    label: "Try the Ohm's Law Calculator",
    description: 'Solve for voltage, current, or resistance given any two values.',
  },
  'electrical-connector-basics': {
    href: '/tools/ohms-law-calculator/',
    label: "Try the Ohm's Law Calculator",
    description: 'Solve for voltage, current, or resistance given any two values.',
  },
  'custom-cable-harness-manufacturing-design-considerations': {
    href: '/tools/wire-weight-calculator/',
    label: 'Try the Wire Weight Calculator',
    description: 'Estimate wire weight for your harness based on gauge, length, and material.',
  },
  'cable-derating-factor-explained': {
    href: '/tools/cable-derating-calculator/',
    label: 'Try the Cable Derating Factor Calculator',
    description: 'Enter your conductor count, insulation rating and ambient temperature to see the derated current of your cable.',
  },
  'how-to-read-connector-thermal-derating-curves': {
    href: '/tools/connector-derating-calculator/',
    label: 'Try the Connector Derating Calculator',
    description: 'Estimate a connector’s safe current at your real operating temperature.',
  },
  'impedance-matching-in-high-speed-connectors-explained': {
    href: '/tools/return-loss-vswr-converter/',
    label: 'Try the Return Loss / VSWR Converter',
    description: 'Convert between return loss, VSWR and reflected power to see how good an impedance match really is.',
  },
  'demystifying-cable-impedance-50-75-100-ohms': {
    href: '/tools/return-loss-vswr-converter/',
    label: 'Try the Return Loss / VSWR Converter',
    description: 'Convert between return loss, VSWR and reflected power to see how good an impedance match really is.',
  },
  'pcie-power-delivery-slot-power-limits-connectors': {
    href: '/tools/connector-derating-calculator/',
    label: 'Try the Connector Derating Calculator',
    description: 'Estimate a connector’s safe current at your real operating temperature.',
  },
  'what-is-a-cem-slot-pcie-card-electromechanical-connector-explained': {
    href: '/tools/pcie-bandwidth-calculator/',
    label: 'Try the PCIe Bandwidth Calculator',
    description: 'Estimate PCIe throughput by generation and lane count, or find the lanes needed for a target bandwidth.',
  },
  'm-xio-mcio-connectors-dc-mhs-cabled-pcie-explained': {
    href: '/tools/pcie-bandwidth-calculator/',
    label: 'Try the PCIe Bandwidth Calculator',
    description: 'Estimate PCIe throughput by generation and lane count, or find the lanes needed for a target bandwidth.',
  },
  'sff-ta-1002-card-edge-connector-type-1-vs-type-2-sizes': {
    href: '/tools/pcie-bandwidth-calculator/',
    label: 'Try the PCIe Bandwidth Calculator',
    description: 'Estimate PCIe throughput by generation and lane count, or find the lanes needed for a target bandwidth.',
  },
  'usfp-ultra-dense-small-form-factor-pluggable-explained': {
    href: '/tools/insertion-loss-budget-calculator/',
    label: 'Try the Insertion Loss Budget Calculator',
    description: 'Add up trace, connector and cable loss and compare the total with your channel loss budget.',
  },
  'ip-rating-chart-ip65-ip67-ip68-ip69k-explained': {
    href: '/tools/ip-code-decoder/',
    label: 'Try the IP Code Decoder',
    description: 'Enter any IP code, such as IP67 or IP69K, and see what each digit means for dust and water protection.',
  },
  '800v-dc-architecture-power-delivery-shift-beyond-48v': {
    href: '/tools/rack-power-current-calculator/',
    label: 'Try the Rack Power to Current Calculator',
    description: 'Enter your rack power and DC bus voltage to see the busbar current in amps, the current per path and the I²R loss.',
  },
  'orv2-vs-orv3-what-changed-for-power-connectors': {
    href: '/tools/rack-power-current-calculator/',
    label: 'Try the Rack Power to Current Calculator',
    description: 'Enter your rack power and DC bus voltage to see the busbar current in amps, the current per path and the I²R loss.',
  },
  'orv3-power-connectors-by-use-case-shelf-busbar-blind-mate-node': {
    href: '/tools/rack-power-current-calculator/',
    label: 'Try the Rack Power to Current Calculator',
    description: 'Enter your rack power and DC bus voltage to see the busbar current in amps, the current per path and the I²R loss.',
  },
  'ocp-open-rack-busbar-power-connectors-orv2-orv3': {
    href: '/tools/rack-power-current-calculator/',
    label: 'Try the Rack Power to Current Calculator',
    description: 'Enter your rack power and DC bus voltage to see the busbar current in amps, the current per path and the I²R loss.',
  },
  'ocp-dc-connectors-sideband-pins-48v-12v-peripheral-power': {
    href: '/tools/rack-power-current-calculator/',
    label: 'Try the Rack Power to Current Calculator',
    description: 'Enter your rack power and DC bus voltage to see the busbar current in amps, the current per path and the I²R loss.',
  },
  'ocp-orv3-ai-rack-connector-selection-spotlight': {
    href: '/tools/rack-power-current-calculator/',
    label: 'Try the Rack Power to Current Calculator',
    description: 'Enter your rack power and DC bus voltage to see the busbar current in amps, the current per path and the I²R loss.',
  },
  'liquid-cooled-network-switch-connectors-quick-disconnects': {
    href: '/tools/liquid-cooling-flow-rate-calculator/',
    label: 'Try the Liquid Cooling Flow Rate Calculator',
    description: 'Enter your heat load and coolant temperature rise to see the flow in L/min and gpm for water or propylene glycol.',
  },
  'nvidia-vera-rubin-mgx-1-2-blind-mate-liquid-cooled-connectors': {
    href: '/tools/liquid-cooling-flow-rate-calculator/',
    label: 'Try the Liquid Cooling Flow Rate Calculator',
    description: 'Enter your heat load and coolant temperature rise to see the flow in L/min and gpm for water or propylene glycol.',
  },
  'hybrid-orthogonal-edsff-connectors-sff-ta-1044-1045-cable-plug': {
    href: '/tools/edsff-form-factor-finder/',
    label: 'Try the EDSFF Form Factor Finder',
    description: 'Find the E1.S, E1.L, E3.S, E3.L and E2 form factors that fit your system height, thickness and length limits.',
  },
  'liquid-cooled-e3s-ssd-cold-plate-sff-ta-1008-what-changes-connector': {
    href: '/tools/edsff-form-factor-finder/',
    label: 'Try the EDSFF Form Factor Finder',
    description: 'Find the E1.S, E1.L, E3.S, E3.L and E2 form factors that fit your system height, thickness and length limits.',
  },
};

// Anchor articles that should cross-link up to their topical hub page.
const HUB_CALLOUTS = {
  'ocp-interconnect-frameworks-nic3-open-compute': {
    href: '/hubs/ocp-server-interconnects/',
    label: 'Explore the OCP Server Interconnects Hub',
    description: 'The full guide to Open Compute connector architecture — NIC 3.0, DC-SCM, OAM, Open Rack, CRPS, and EDSFF in one place.',
  },
  'ocp-dc-scm-connector-interface-explained': {
    href: '/hubs/ocp-server-interconnects/',
    label: 'Explore the OCP Server Interconnects Hub',
    description: 'The full guide to Open Compute connector architecture — NIC 3.0, DC-SCM, OAM, Open Rack, CRPS, and EDSFF in one place.',
  },
  'ocp-open-rack-busbar-power-connectors-orv2-orv3': {
    href: '/hubs/ocp-server-interconnects/',
    label: 'Explore the OCP Server Interconnects Hub',
    description: 'The full guide to Open Compute connector architecture — NIC 3.0, DC-SCM, OAM, Open Rack, CRPS, and EDSFF in one place.',
  },
  'ocp-oam-connectors-accelerator-module-interconnect-design': {
    href: '/hubs/ocp-server-interconnects/',
    label: 'Explore the OCP Server Interconnects Hub',
    description: 'The full guide to Open Compute connector architecture — NIC 3.0, DC-SCM, OAM, Open Rack, CRPS, and EDSFF in one place.',
  },
  'crps-ocp-common-redundant-power-supply-connector-standard': {
    href: '/hubs/ocp-server-interconnects/',
    label: 'Explore the OCP Server Interconnects Hub',
    description: 'The full guide to Open Compute connector architecture — NIC 3.0, DC-SCM, OAM, Open Rack, CRPS, and EDSFF in one place.',
  },
  'edsff-connectors-explained-e1s-e3s-ocp-server-storage': {
    href: '/hubs/ocp-server-interconnects/',
    label: 'Explore the OCP Server Interconnects Hub',
    description: 'The full guide to Open Compute connector architecture — NIC 3.0, DC-SCM, OAM, Open Rack, CRPS, and EDSFF in one place.',
  },
  'what-is-a-cem-slot-pcie-card-electromechanical-connector-explained': {
    href: '/hubs/pcie-cem-connectors/',
    label: 'Explore the PCIe CEM Connectors Hub',
    description: 'CEM slot mechanics, PCIe generations, and card edge connector specs — the full PCIe interconnect guide.',
  },
  'pcie-connectors-explained-gen4-vs-gen5-vs-gen6': {
    href: '/hubs/pcie-cem-connectors/',
    label: 'Explore the PCIe CEM Connectors Hub',
    description: 'CEM slot mechanics, PCIe generations, and card edge connector specs — the full PCIe interconnect guide.',
  },
};

// Automotive articles that should cross-link down to the sealed vs
// unsealed compare page — these are the same four articles the
// automotive lead magnet is built from.
const COMPARE_CALLOUTS = {
  'automotive-connector-standards-a-beginners-guide': {
    href: '/compare/sealed-vs-unsealed-automotive-connectors/',
    label: 'Compare Sealed vs Unsealed Connectors',
    description: 'Sealed or unsealed — see which one fits your application, from IP ratings to where each belongs on the vehicle.',
  },
  'hvil-connector-design-high-voltage-interlock-loop-ev-battery': {
    href: '/compare/sealed-vs-unsealed-automotive-connectors/',
    label: 'Compare Sealed vs Unsealed Connectors',
    description: 'Sealed or unsealed — see which one fits your application, from IP ratings to where each belongs on the vehicle.',
  },
  'high-voltage-ev-connectors-explained': {
    href: '/compare/sealed-vs-unsealed-automotive-connectors/',
    label: 'Compare Sealed vs Unsealed Connectors',
    description: 'Sealed or unsealed — see which one fits your application, from IP ratings to where each belongs on the vehicle.',
  },
  'environmental-sealing-ip-ratings-external-adas-sensors': {
    href: '/compare/sealed-vs-unsealed-automotive-connectors/',
    label: 'Compare Sealed vs Unsealed Connectors',
    description: 'Sealed or unsealed — see which one fits your application, from IP ratings to where each belongs on the vehicle.',
  },
};

// Update if the canonical (indexed) domain form differs, e.g. non-www.
const SITE_URL = 'https://connectorselection.com';

// Static export needs the full list of slugs to pre-render at build time.
export async function generateStaticParams() {
  try {
    const articles = await getArticles();
    return articles.map((a) => ({ slug: a.slug }));
  } catch (e) {
    console.warn('[build] generateStaticParams (articles) failed:', e.message);
    return [];
  }
}

// Optional site-wide fallback image for link cards (Teams, LinkedIn, Slack...)
// when an article has no cover image. Put a 1200x630 image in /public and set
// this to its path, e.g. '/og-default.png'. Leave null to send no image.
const DEFAULT_OG_IMAGE = null;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug).catch(() => null);
  if (!article) return { title: 'Article not found' };

  const title = article.seo_title || article.title;
  const description =
    article.seo_description ||
    article.excerpt ||
    blocksToPlainText(article.content, 155);
  const url = `${SITE_URL}/articles/${article.slug}/`;

  const cover = imageFrom(article.cover_image, 'large');
  const imageUrl = cover?.url || DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    // Open Graph + Twitter tags: used for the preview card when a link is
    // shared in Teams, LinkedIn, Slack, etc. (og:site_name is already set in
    // app/layout.jsx, so it is not repeated here.)
    openGraph: {
      type: 'article',
      url,
      title,
      description,
      ...(imageUrl ? { images: [{ url: imageUrl }] } : {}),
    },
    twitter: {
      card: imageUrl ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

function fmtDate(d) {
  if (!d) return '';
  try {
    return new Date(d)
      .toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
      .toUpperCase();
  } catch {
    return '';
  }
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug).catch(() => null);
  if (!article) notFound();

  const cover = imageFrom(article.cover_image, 'large');
  const category = article.category;
  const author = article.author;
  const date = fmtDate(article.published_date || article.publishedAt);
  const toolCallout = TOOL_CALLOUTS[article.slug];
  const hubCallout = HUB_CALLOUTS[article.slug];
  const compareCallout = COMPARE_CALLOUTS[article.slug];

  // RFI callout — unlike the three lookups above, this isn't a manually
  // curated per-slug map. Any article whose category is one of the two
  // RFI-pilot categories (fpc-ffc-connectors, high-speed-connectors-signal-
  // integrity) gets the callout automatically, since relevance here is
  // just "is this article in an RFI category," not a per-article judgment
  // call. Covers new articles in those categories with no code change.
  // The control pages (FROZEN_RELATED, defined just below) stay unchanged until the
  // comparison is finished, so they do not get the AI server request callout.
  const FROZEN_RELATED = [
    'pcie-add-in-card-bracket-form-factor-guide',
    'pcie-power-delivery-slot-power-limits-connectors',
    'usfp-ultra-dense-small-form-factor-pluggable-explained',
    'crps-ocp-common-redundant-power-supply-connector-standard',
    'what-is-a-cem-slot-pcie-card-electromechanical-connector-explained',
    'uqd-uqdb-quick-disconnects-ocp-v2-liquid-cooled-ai-racks',
    'meta-icepack-icecube-liquid-cooled-102t-network-rack',
  ];
  const FROZEN_RELATED_CUTOFF = '2026-11-17';
  const rfiConfig =
    category?.slug &&
    !(category.slug === 'ai-server-data-center-connectors' && FROZEN_RELATED.includes(article.slug))
      ? RFI_FIELD_CONFIGS[category.slug]
      : null;

  // Which gated PDF guide (if any) this article is source material for —
  // checked against every entry's articleSlugs list in
  // lib/leadMagnetConfigs.js. Adding a new guide's articles to that config
  // is enough to make them start using the lead magnet form here; no
  // change needed in this file.
  const leadMagnet = Object.values(LEAD_MAGNET_CONFIGS).find((cfg) =>
    cfg.articleSlugs.includes(article.slug)
  );

  // ---- Key Terms (auto-matched glossary terms mentioned in this article) ----
  const allGlossaryTerms = await getGlossaryTerms().catch(() => []);
  const matchedTerms = matchGlossaryTerms(article.content, allGlossaryTerms);

  // ---- Related Articles: term-overlap first, same-category as fallback ----
  // The grid is 3 columns wide, so aim for 6 cards (two full rows). Start with
  // term-overlap matches, top up from the same category, then trim to a
  // multiple of 3 so the last row is never left with an empty block.
  //
  // The control pages listed in FROZEN_RELATED are kept out of the new-content
  // experiment: their grid ignores articles published on or after
  // FROZEN_RELATED_CUTOFF, so new articles do not add links to them.
  // Remove the slug (or the whole block) once the comparison is finished.

  const isFrozen = FROZEN_RELATED.includes(article.slug);
  const allowRelated = (a) =>
    !isFrozen || !a.published_date || String(a.published_date).slice(0, 10) < FROZEN_RELATED_CUTOFF;

  let relatedArticles = (
    await getRelatedArticlesByTermOverlap(article.slug, isFrozen ? 200 : 6).catch(() => [])
  )
    .filter(allowRelated)
    .slice(0, 6);

  if (relatedArticles.length < 6 && category?.slug) {
    const have = new Set([article.slug, ...relatedArticles.map((a) => a.slug)]);
    const fill = (await getArticlesByCategorySlug(category.slug).catch(() => []))
      .filter((a) => !have.has(a.slug) && allowRelated(a))
      .slice(0, 6 - relatedArticles.length);
    relatedArticles = relatedArticles.concat(fill);
  }

  if (relatedArticles.length > 3) {
    relatedArticles = relatedArticles.slice(0, Math.floor(relatedArticles.length / 3) * 3);
  }

  // ---- Breadcrumb structured data (schema.org BreadcrumbList) ----
  const breadcrumbItems = [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Articles', url: `${SITE_URL}/articles/` },
  ];
  if (category?.slug) {
    breadcrumbItems.push({
      name: category.Name || category.name,
      url: `${SITE_URL}/categories/${category.slug}/`,
    });
  }
  breadcrumbItems.push({
    name: article.title,
    url: `${SITE_URL}/articles/${article.slug}/`,
  });

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    image: cover?.url ? [cover.url] : undefined,
    author: {
      '@type': 'Person',
      name: author?.name || 'Connector Selection Team',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Connector Selection',
    },
    datePublished: article.published_date || article.publishedAt,
    dateModified: article.updatedAt || article.published_date,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/articles/${article.slug}/`,
    },
  };

  return (
    <article className="cs-article">
      {/* Structured data: helps Google understand site hierarchy and can
          surface breadcrumb rich results in search. */}
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="cs-container">
        <div className="cs-article-header">
          <nav className="cs-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/articles/">Articles</Link>
            {category && (
              <>
                <span>/</span>
                <Link href={`/categories/${category.slug}/`}>
                  {category.Name || category.name}
                </Link>
              </>
            )}
          </nav>

          <h1>{article.title}</h1>

          <div className="cs-article-meta">
            {(category?.Name || category?.name) && (
              <span>{category.Name || category.name}</span>
            )}
            {author?.name && <span>By {author.name}</span>}
            {date && <span>{date}</span>}
          </div>
        </div>

        {cover?.url && (
          <div className="cs-article-cover">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cover.url} alt={cover.alt || article.title} />
          </div>
        )}

        <div className="cs-article-body">
          <BlocksRenderer content={article.content} />

          {author && (author.bio || author.name) && (
            <div className="cs-author">
              <div>
                <div className="cs-author-label">Author</div>
                <h4>{author.name}</h4>
                {author.bio && (
                  <BlocksRenderer content={author.bio} />
                )}
              </div>
            </div>
          )}
        </div>

        <KeyTerms terms={matchedTerms} />

        {toolCallout && (
          <div className="cs-tool-callout">
            <p>{toolCallout.description}</p>
            <Link href={toolCallout.href} className="cs-btn">
              {toolCallout.label} →
            </Link>
          </div>
        )}

        {hubCallout && (
          <div className="cs-tool-callout">
            <p>{hubCallout.description}</p>
            <Link href={hubCallout.href} className="cs-btn">
              {hubCallout.label} →
            </Link>
          </div>
        )}

        {compareCallout && (
          <div className="cs-tool-callout">
            <p>{compareCallout.description}</p>
            <Link href={compareCallout.href} className="cs-btn">
              {compareCallout.label} →
            </Link>
          </div>
        )}

        {rfiConfig && (
          <div className="cs-tool-callout">
            <p>
              Need pricing or availability for {rfiConfig.shortLabel}? Tell us
              your specs and we&rsquo;ll follow up directly.
            </p>
            <Link href={`/request-info/${category.slug}/`} className="cs-btn">
              Request Info &amp; Pricing →
            </Link>
          </div>
        )}

        {!toolCallout && !hubCallout && !compareCallout && !rfiConfig && (
          <div className="cs-tool-callout">
            <p>
              Have a question about this topic? Browse answers from working
              engineers, or ask your own.
            </p>
            <Link href="/ask-the-engineer/" className="cs-btn">
              Ask the Engineer →
            </Link>
          </div>
        )}

        {leadMagnet ? (
          <div id="free-guide" style={{ scrollMarginTop: '90px' }}>
            <LeadMagnetForm
              pdfUrl={leadMagnet.pdfUrl}
              source={leadMagnet.source}
              title={leadMagnet.title}
              description={leadMagnet.description}
            />
          </div>
        ) : (
          <NewsletterSignup source="article-footer" />
        )}

        {relatedArticles.length > 0 && (
          <section className="cs-section cs-related">
            <div className="cs-section-head">
              <h2>Related Articles</h2>
              {category?.slug && (
                <Link href={`/categories/${category.slug}/`}>
                  More in {category.Name || category.name} →
                </Link>
              )}
            </div>
            <div className="cs-grid">
              {relatedArticles.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
