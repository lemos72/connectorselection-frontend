import Link from 'next/link';
import NewsletterSignup from '../../../components/NewsletterSignup';
import EdsffFormFactorFinder from '../../../components/EdsffFormFactorFinder';
import LeadMagnetForm from '../../../components/LeadMagnetForm';

// Using the bare domain (www.connectorselection.com does not resolve).
const SITE_URL = 'https://connectorselection.com';

const toolJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'EDSFF Form Factor Finder',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any (Web Browser)',
  url: `${SITE_URL}/tools/edsff-form-factor-finder/`,
  description:
    'Find the EDSFF form factors (E1.S, E1.L, E3.S, E3.L and E2) that fit your system height, device thickness and length limits.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

export const metadata = {
  title: 'EDSFF Form Factor Finder: E1.S, E1.L, E3.S, E3.L, E2',
  description:
    'Find which EDSFF form factors (E1.S, E1.L, E3.S, E3.L and E2) fit your system height, thickness and length limits, with sizes and the SFF-TA spec for each. Free tool.',
};

export default function EdsffFormFactorFinderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolJsonLd) }}
      />

      <section className="cs-band">
        <div className="cs-container">
          <span className="cs-eyebrow">Tools</span>
          <h1>EDSFF Form Factor Finder</h1>
          <p>
            Enter your system height and any size limits to see which EDSFF
            form factors fit, with the size and the specification for each.
          </p>
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-container">
          <EdsffFormFactorFinder />
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-container">
          <LeadMagnetForm
            pdfUrl="https://connectorselection.com/downloads/ai-server-connector-standards-map-2026.pdf"
            source="standards_map_edsff_tool"
            title="Get the 2026 AI Server Connector Standards Map"
            description="A free 2-page PDF: which standard covers which connector, where each one stands, and the questions to ask every supplier."
          />
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-container cs-tool-explainer">
          <h2>How This Works</h2>
          <p>
            EDSFF is the Enterprise and Datacenter Standard Form Factor family
            from SNIA. The SNIA SSD form factor pages say the family shares
            the same protocol (NVMe), the same interface (PCIe), the same edge
            connector (SFF-TA-1002) and the same pinout and functions
            (SFF-TA-1009). The form factors differ in size and thickness.
          </p>
          <p>
            This tool filters a list of the published sizes. The E1 family is
            written for 1U systems and E3 and E2 for 2U, although the E3
            specification says E3 devices can be used in 1U, 2U and other
            systems. A blank limit means no limit. If you enter a minimum power, only form factors
            with a published power figure at or above it are shown, and the
            ones with no figure are left out.
          </p>
          <p>
            For how the connector works, see{' '}
            <Link href="/articles/edsff-connectors-explained-e1s-e3s-ocp-server-storage/">
              EDSFF Connectors Explained: E1.S vs E3.S
            </Link>{' '}
            and{' '}
            <Link href="/articles/sff-ta-1002-card-edge-connector-type-1-vs-type-2-sizes/">
              SFF-TA-1002 Card Edge Connectors
            </Link>
            . For the cabled and liquid-cooled variants, see{' '}
            <Link href="/articles/hybrid-orthogonal-edsff-connectors-sff-ta-1044-1045-cable-plug/">
              Hybrid Orthogonal EDSFF Connectors
            </Link>{' '}
            and{' '}
            <Link href="/articles/liquid-cooled-e3s-ssd-cold-plate-sff-ta-1008-what-changes-connector/">
              Liquid-Cooled E3.S SSDs
            </Link>
            . Status for each specification is in the{' '}
            <Link href="/standards-tracker/">Connector Standards Tracker</Link>.
          </p>
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-container">
          <NewsletterSignup source="tool-edsff-form-factor-finder" />
        </div>
      </section>
    </>
  );
}
