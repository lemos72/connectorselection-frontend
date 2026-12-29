// Structured data (schema.org JSON-LD) builders shared by the blog and product pages.
export const SITE_URL = 'https://connectorselection.com';

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleJsonLd({ headline, url, image, authorName, published, modified }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    image: image ? [image] : undefined,
    author: {
      '@type': 'Person',
      name: authorName || 'Connector Selection Team',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Connector Selection',
    },
    datePublished: published || undefined,
    dateModified: modified || published || undefined,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}

// ItemList for listing pages (articles, blog, products, categories).
// items: [{ name, url }] with absolute URLs.
export function itemListJsonLd(name, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: item.url,
      name: item.name || undefined,
    })),
  };
}
