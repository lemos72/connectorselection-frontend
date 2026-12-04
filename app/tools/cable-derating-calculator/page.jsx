import Link from 'next/link';
import NewsletterSignup from '../../../components/NewsletterSignup';
import CableDeratingCalculator from '../../../components/CableDeratingCalculator';
import {
  BUNDLE_BANDS,
  INSULATION_RATINGS,
  temperatureFactor,
  calculateCableDerating,
} from '../../../lib/cableDerating';

const SITE_URL = 'https://connectorselection.com';

const toolJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Cable Derating Factor Calculator',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any (Web Browser)',
  url: `${SITE_URL}/tools/cable-derating-calculator/`,
  description:
    'Estimate the derated current of a cable from the number of conductors in the bundle, the insulation temperature rating, and the ambient temperature.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

export const metadata = {
  title: 'Cable Derating Factor Calculator — Bundle and Ambient Temperature',
  description:
    'Free cable derating factor calculator. Enter the rated current, conductors in the bundle, insulation rating and ambient temperature to get the derated current, with a derating factor table.',
};

const AMBIENTS = [30, 40, 50, 60, 70, 80, 90, 105];

// Worked example, computed with the same functions as the calculator so the
// numbers on the page can never drift from the tool.
const EXAMPLE = calculateCableDerating({
  ratedCurrent: 10,
  conductors: 12,
  insulationRatingC: 105,
  ambientC: 50,
});

const tableStyle = { width: '100%', borderCollapse: 'collapse', margin: '1rem 0' };
const cellStyle = {
  padding: '0.5rem 0.75rem',
  textAlign: 'left',
  borderBottom: '1px solid rgba(128, 128, 128, 0.35)',
};

export default function CableDeratingCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolJsonLd) }}
      />

      <section className="cs-band">
        <div className="cs-container">
          <span className="cs-eyebrow">Tools</span>
          <h1>Cable Derating Factor Calculator</h1>
          <p>
            Enter the rated current, the number of conductors in the bundle,
            the insulation temperature rating, and the ambient temperature to
            see how much current the cable can safely carry.
          </p>
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-container">
          <CableDeratingCalculator />
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-container cs-tool-explainer">
          <h2>How This Is Calculated</h2>
          <p>
            The derating factor of a cable is the fraction of its rated
            current that it can carry safely once bundling and ambient
            temperature are taken into account.
          </p>
          <p>
            Two effects reduce the current a cable can carry. Conductors
            bundled together cannot shed heat as well as a single cable, and a
            warm environment leaves less temperature headroom before the
            insulation reaches its limit. This tool multiplies the two factors:
          </p>
          <p>
            <strong>Derated Current = Rated Current × Bundle Factor × Temperature Factor</strong>
          </p>
          <p>
            The temperature factor is √((T<sub>rating</sub> − T<sub>ambient</sub>) / (T<sub>rating</sub> − 30)),
            because heating in a conductor rises with the square of the
            current. The rated current is assumed to apply at a 30 °C ambient,
            and the factor is not raised above 100% for cooler rooms.
          </p>

          <h2>Cable Derating Factor Table: Bundle Size</h2>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={cellStyle}>Conductors in bundle</th>
                <th style={cellStyle}>Allowed current</th>
              </tr>
            </thead>
            <tbody>
              {BUNDLE_BANDS.map((band) => (
                <tr key={band.label}>
                  <td style={cellStyle}>{band.label}</td>
                  <td style={cellStyle}>{Math.round(band.factor * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Cable Derating Factor Table: Ambient Temperature</h2>
          <p>Allowed current as a percentage of rated current, by insulation rating and ambient temperature.</p>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={cellStyle}>Insulation rating</th>
                {AMBIENTS.map((a) => (
                  <th key={a} style={cellStyle}>{a} °C</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {INSULATION_RATINGS.map((rating) => (
                <tr key={rating}>
                  <td style={cellStyle}>{rating} °C</td>
                  {AMBIENTS.map((a) => (
                    <td key={a} style={cellStyle}>
                      {a >= rating ? '—' : `${Math.round(temperatureFactor(rating, a) * 100)}%`}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Worked Example</h2>
          <p>
            A cable rated 10 A, with 12 conductors in the bundle, 105 °C
            insulation and a 50 °C ambient:
          </p>
          <ul>
            <li>Bundle factor for 12 conductors (10-20 band): {EXAMPLE.bundlePercent}%</li>
            <li>Temperature factor: {EXAMPLE.temperaturePercent}%</li>
            <li>Combined derating factor: {EXAMPLE.combinedPercent}%</li>
            <li>Derated current: 10 A × {EXAMPLE.combinedPercent}% = {EXAMPLE.deratedCurrent} A</li>
          </ul>
          <p>
            Use the calculator above to try your own numbers. These are
            planning estimates, so check your cable datasheet and the
            applicable standard for your design.
          </p>

          <h2>Frequently Asked Questions</h2>
          <h3>What is the derating factor of a cable?</h3>
          <p>
            It is the percentage of the cable&apos;s rated current you can
            actually use. A factor of 50% means a 10 A cable should carry
            about 5 A in those conditions.
          </p>
          <h3>What is the difference between cable rating and derating factor?</h3>
          <p>
            The rating is the current the cable can carry under standard
            reference conditions. The derating factor reduces that rating for
            real conditions, such as many conductors bundled together or a
            hot environment.
          </p>
          <h3>What is a cable derating factor?</h3>
          <p>
            It is a percentage reduction applied to a cable&apos;s rated
            current to account for bundling and ambient temperature.
          </p>
          <h3>How do I derate a multi-conductor cable?</h3>
          <p>
            Find the bundle factor for your conductor count, find the
            temperature factor for your ambient temperature, and multiply both
            by the rated current.
          </p>
          <h3>Does ambient temperature change the current rating?</h3>
          <p>
            Yes. The hotter the surroundings, the less the conductor can heat
            before the insulation reaches its limit, so the allowed current
            falls.
          </p>
          <h3>What should I check after derating?</h3>
          <p>
            Check the voltage drop with the{' '}
            <Link href="/tools/voltage-drop-calculator/">Voltage Drop Calculator</Link>
            . For connectors, use the{' '}
            <Link href="/tools/connector-derating-calculator/">Connector Derating Calculator</Link>
            . For the background, read{' '}
            <Link href="/articles/cable-temperature-ratings-current-derating-voltage-drop/">
              Cable Temperature Ratings, Derating and Voltage Drop Explained
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-container">
          <NewsletterSignup source="tool-cable-derating-calculator" />
        </div>
      </section>
    </>
  );
}
