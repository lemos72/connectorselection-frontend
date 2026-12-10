import Link from 'next/link';
import RFIForm from '../../components/RFIForm';

const SITE_URL = 'https://connectorselection.com';

export async function generateMetadata() {
  return {
    title: 'Custom & Hard-to-Find Connector Requests | connectorselection.com',
    description:
      'Need a custom-length cable, small-batch connectors, a non-standard part or an obsolete replacement? Send your requirements and we will look into options.',
    alternates: {
      canonical: `${SITE_URL}/custom-connectors/`,
    },
  };
}

const REQUEST_TYPES = [
  {
    title: 'Custom-length FFC/FPC cables',
    text: 'Lengths, positions, contact sides or terminations outside the usual catalogue range.',
  },
  {
    title: 'Small-batch and low-MOQ connectors',
    text: 'Prototype and pilot quantities of parts that are normally sold in volume.',
  },
  {
    title: 'Non-standard or modified parts',
    text: 'Special sizes, plating, orientation or other variations on a standard series.',
  },
  {
    title: 'Obsolete or discontinued parts',
    text: 'Looking for an alternative, or a supplier that may still be able to make the part.',
  },
  {
    title: 'Prototype and low-volume harnesses',
    text: 'Cable assemblies and harnesses built to your drawing or sample.',
  },
];

const STEPS = [
  {
    title: 'Send your requirements',
    text: 'A rough description is enough. Part numbers, drawings or photos help.',
  },
  {
    title: 'We check what may be possible',
    text: 'We discuss it with suppliers. This can take a few exchanges.',
  },
  {
    title: 'We follow up with you',
    text: 'If it looks workable, we coordinate the details and quotes with you.',
  },
];

const GUIDES = [
  {
    href: '/articles/custom-connector-cable-request-checklist/',
    label: 'What to send with a custom connector or cable request',
  },
  {
    href: '/articles/custom-vs-standard-ffc-fpc-cable-decision-guide/',
    label: 'Custom vs. standard FFC/FPC cable: how to decide',
  },
  {
    href: '/articles/how-to-specify-ffc-fpc-cable-pitch-positions-length-contact-side/',
    label: 'How to specify an FFC/FPC cable',
  },
  {
    href: '/articles/custom-cable-harness-manufacturing-design-considerations/',
    label: 'Custom cable harness design considerations',
  },
  {
    href: '/articles/reverse-engineering-sourcing-obsolete-proprietary-connectors/',
    label: 'Sourcing obsolete and proprietary connectors',
  },
  {
    href: '/articles/how-to-read-connector-eol-notice-pcn/',
    label: 'How to read a connector EOL notice (PCN)',
  },
  {
    href: '/tools/ffc-fpc-pitch-calculator/',
    label: 'FFC/FPC pitch calculator',
  },
  {
    href: '/hubs/custom-connector-requests/',
    label: 'All custom and hard-to-find connector guides (topic hub)',
  },
];

const cardStyle = {
  border: '1px solid var(--line)',
  background: 'var(--card)',
  borderRadius: '8px',
  padding: '16px 20px',
};

export default function CustomConnectorsPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Custom Requests',
        item: `${SITE_URL}/custom-connectors/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="cs-band">
        <div className="cs-container">
          <nav className="cs-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Custom Requests</span>
          </nav>
          <span className="cs-eyebrow">Custom &amp; Hard-to-Find Parts</span>
          <h1>Can&apos;t find the connector or cable you need?</h1>
          <p style={{ maxWidth: '720px' }}>
            If a standard catalogue part does not fit your project, tell us
            what you are looking for. We will check with suppliers whether it
            may be possible and talk through the details with you.
          </p>
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-container">
          <h2>Requests we can look into</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '16px',
              marginBottom: '40px',
            }}
          >
            {REQUEST_TYPES.map((t) => (
              <div key={t.title} style={cardStyle}>
                <strong>{t.title}</strong>
                <p style={{ margin: '6px 0 0' }}>{t.text}</p>
              </div>
            ))}
          </div>

          <h2>How it works</h2>
          <ol
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '16px',
              listStyle: 'none',
              padding: 0,
              margin: '0 0 40px',
            }}
          >
            {STEPS.map((s, i) => (
              <li key={s.title} style={cardStyle}>
                <strong>
                  {i + 1}. {s.title}
                </strong>
                <p style={{ margin: '6px 0 0' }}>{s.text}</p>
              </li>
            ))}
          </ol>

          <div style={{ ...cardStyle, maxWidth: '760px', marginBottom: '40px' }}>
            <strong>What to expect</strong>
            <p style={{ margin: '6px 0 0' }}>
              Feasibility, minimum quantity, pricing and lead time depend on
              the supplier and on your specification. Some requests cannot be
              fulfilled, and we will tell you if that is the case. If a
              standard part is available from a catalogue distributor, that is
              usually the quicker route.
            </p>
          </div>

          <h2 id="request">Submit a request</h2>
          <p style={{ maxWidth: '720px' }}>
            Share what you can. We will follow up if we need more detail.
          </p>
          <RFIForm category="custom-requests" />

          <h2 style={{ marginTop: '48px' }}>Helpful guides</h2>
          <ul>
            {GUIDES.map((g) => (
              <li key={g.href}>
                <Link href={g.href}>{g.label}</Link>
              </li>
            ))}
          </ul>

          <p style={{ marginTop: '32px' }}>
            <em>
              General guidance only. Check the official specification and your
              supplier&apos;s datasheet for your design.
            </em>
          </p>
        </div>
      </section>
    </>
  );
}
