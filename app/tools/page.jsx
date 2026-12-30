import Link from 'next/link';

export const metadata = {
  title: 'Engineering Tools & Calculators',
  description:
    'Free interactive tools for connector and wire engineering — voltage drop, wire gauge conversion, power dissipation, and more.',
};

const TOOLS = [
  {
    href: '/tools/connector-selector-wizard/',
    name: 'Connector Selector Wizard',
    description: 'Answer a few quick questions to get a tailored connector type recommendation with links to relevant guides.',
  },
  {
    href: '/tools/voltage-drop-calculator/',
    name: 'Voltage Drop Calculator',
    description: 'Calculate voltage drop for a wire run based on gauge, length, and current.',
  },
  {
    href: '/tools/awg-mm2-converter/',
    name: 'AWG to mm² Converter',
    description: 'Convert between American Wire Gauge and metric cross-sectional area.',
  },
  {
    href: '/tools/circular-mils-mm2-converter/',
    name: 'Circular Mils to mm² Converter',
    description: 'Convert wire cross-sectional area between circular mils and mm².',
  },
  {
    href: '/tools/wire-weight-calculator/',
    name: 'Wire Weight Calculator',
    description: 'Estimate wire weight by gauge, length, and conductor material.',
  },
  {
    href: '/tools/power-dissipation-calculator/',
    name: 'Power Dissipation Calculator',
    description: 'Calculate heat loss in a wire run using P = I²R.',
  },
  {
    href: '/tools/connector-derating-calculator/',
    name: 'Connector Derating Calculator',
    description: 'Estimate a connector’s derated current rating for your actual operating ambient temperature.',
  },
  {
    href: '/tools/cable-derating-calculator/',
    name: 'Cable Derating Factor Calculator',
    description: 'Estimate a cable’s derated current from the number of conductors in the bundle, the insulation rating and the ambient temperature.',
  },
  {
    href: '/tools/rack-power-current-calculator/',
    name: 'Rack Power to Current Calculator',
    description: 'Convert rack kW to busbar amps at 12 V, 48 V, 400 V or 800 V DC, and estimate the I²R loss in the power path.',
  },
  {
    href: '/tools/liquid-cooling-flow-rate-calculator/',
    name: 'Liquid Cooling Flow Rate Calculator',
    description: 'Estimate the coolant flow in L/min and gpm needed for a heat load and temperature rise, for water or propylene glycol.',
  },
{
  href: '/tools/skin-effect-calculator/',
  name: 'Skin Effect Calculator',
  description: 'Calculate skin depth for copper and aluminum conductors at any frequency.',
},
  {
    href: '/tools/ohms-law-calculator/',
    name: "Ohm's Law Calculator",
    description: 'Solve for voltage, current, or resistance given any two values.',
  },
  {
    href: '/tools/ip-code-decoder/',
    name: 'IP Code Decoder',
    description: 'Pick the two digits of an IP rating and see what dust and water protection each one means.',
  },
  {
    href: '/tools/pcie-bandwidth-calculator/',
    name: 'PCIe Bandwidth Calculator',
    description: 'Estimate PCIe throughput by generation and lane count, or find the lanes needed for a target bandwidth.',
  },
  {
    href: '/tools/connector-failure-diagnostic/',
    name: 'Why Is My Connector Failing?',
    description: 'Pick a symptom and connector type to see the most likely causes of a failing connector and what to check first.',
  },
  {
    href: '/tools/pcie-channel-reach-retimer-checker/',
    name: 'PCIe Channel Reach & Retimer Checker',
    description: 'Check how much of the PCIe Gen 4, 5 or 6 loss budget your trace and connectors use, and whether a retimer is likely needed.',
  },
  {
    href: '/tools/insertion-loss-budget-calculator/',
    name: 'Insertion Loss Budget Calculator',
    description: 'Add up trace, connector, and cable loss and compare the total with your channel loss budget.',
  },
  {
    href: '/tools/return-loss-vswr-converter/',
    name: 'Return Loss / VSWR Converter',
    description: 'Convert between return loss, VSWR and reflection coefficient, and see reflected power and mismatch loss.',
  },
  {
    href: '/tools/ffc-fpc-pitch-calculator/',
    name: 'FFC/FPC Pitch & Positions Calculator',
    description: 'Get conductor span and nominal width from pitch and number of positions, or find how many positions fit in a given width.',
  },
  {
    href: '/tools/ffc-fpc-design-review-checklist/',
    name: 'FFC/FPC Design Review Checklist (PDF)',
    description: 'A free 3-page checklist for reviewing an FFC or FPC interface before release: cable match, routing, signal integrity, assembly and sourcing.',
  },
  {
    href: '/tools/edsff-form-factor-finder/',
    name: 'EDSFF Form Factor Finder',
    description: 'Find the E1.S, E1.L, E3.S, E3.L and E2 form factors that fit your system height, thickness and length limits.',
  },
];

export default function ToolsIndexPage() {
  return (
    <>
      <section className="cs-band">
        <div className="cs-container">
          <span className="cs-eyebrow">Tools</span>
          <h1>Engineering Tools & Calculators</h1>
          <p>Free interactive tools for wire and connector engineering.</p>
<p>
  Looking for definitions instead? Check the{' '}
  <Link href="/glossary/">Connector & Cable Glossary</Link>.
</p>
        </div>
      </section>

      <section className="cs-section">
        <div className="cs-container">
          <div className="cs-grid cs-tools-grid">
            {TOOLS.map((tool) => (
              <Link key={tool.href} href={tool.href} className="cs-card cs-tool-card">
                <h3>{tool.name}</h3>
                <p>{tool.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
