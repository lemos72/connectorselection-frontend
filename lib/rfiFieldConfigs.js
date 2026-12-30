// Per-category field configuration for the RFI (Request for Information) form.
// Only categories with an entry here get the RFI form rendered on their
// category page — see app/categories/[slug]/page.jsx.
//
// Keys MUST match real Strapi category slugs (confirmed Sept 2026):
//   - fpc-ffc-connectors
//   - high-speed-connectors-signal-integrity (covers PCIe/CEM content —
//     there is no standalone "pcie-cem-connectors" category)
//   - ai-server-data-center-connectors (added Dec 2026)
//   - custom-requests is the one exception: it has no Strapi category. Its
//     form is embedded on /custom-connectors/ (the /request-info/custom-requests/
//     route is generated automatically but set to noindex).
//
// Optional per-category keys for the legacy form layout: hideHeader,
// submitLabel, successMessage. Defaults are the original wording.
//
// GUIDED MODE (Nov 2026): a category that defines `needs` + `hero` gets the
// new guided layout (need cards -> only the relevant fields). A category
// without `needs` keeps the original full form, unchanged.

// Country list for the optional Country dropdown. Values are free-form text
// inside the spec_fields JSON, so adding countries needs no Strapi change.
export const COUNTRY_OPTIONS = [
  'United States',
  'Canada',
  'Mexico',
  'United Kingdom',
  'Germany',
  'France',
  'Italy',
  'Netherlands',
  'Poland',
  'Israel',
  'India',
  'China',
  'Hong Kong',
  'Taiwan',
  'South Korea',
  'Japan',
  'Singapore',
  'Australia',
  'Other',
];

export const RFI_FIELD_CONFIGS = {
  'fpc-ffc-connectors': {
    label: 'FPC/FFC Connector RFI',
    // Short, controlled display name for CTA copy and page headings —
    // deliberately NOT the Strapi category's Name/seo_title field, which
    // is a long SEO-oriented string ("FPC & FFC Connectors: Guides,
    // Comparisons & Selection Tools") that reads badly mid-sentence.
    shortLabel: 'FPC/FFC Connectors',

    // Top-of-page copy for the guided layout.
    hero: {
      title: 'Need FFC/FPC cables or connectors? Tell us your specs.',
      sub:
        'Standard, custom length, hard-to-find, low or high volume. Share your specs and an engineer will review your request and follow up by email.',
      steps: [
        {
          icon: 'specs',
          title: 'Tell us your specs',
          text: 'Pick what you need and share the pitch, positions and quantity.',
        },
        {
          icon: 'review',
          title: 'We review your request',
          text: 'An engineer reads your specs and looks at suitable options.',
        },
        {
          icon: 'quote',
          title: 'We follow up by email',
          text: 'You get a reply by email. No obligation.',
        },
      ],
    },

    // The "What do you need?" cards. `core` fields are shown right after the
    // card is chosen; `more` fields go under "More details (optional)".
    // Field names refer to entries in `fields` below.
    needs: [
      {
        key: 'cable',
        title: 'FFC/FPC cable',
        desc: 'Ready-made cable, standard or custom length.',
        example: 'e.g. 0.5 mm pitch, 20 pin, 100 mm',
        core: ['pitch', 'positions', 'length'],
        more: ['contact_type', 'termination', 'flex_cycles'],
      },
      {
        key: 'custom',
        title: 'Custom cable or assembly',
        desc: 'Special length, termination, shielding or flex life.',
        example: 'e.g. 40 pin, contacts on opposite sides',
        core: ['pitch', 'positions', 'length', 'termination'],
        more: ['contact_type', 'stack_height', 'flex_cycles'],
      },
      {
        key: 'connector',
        title: 'Board connector (socket)',
        desc: 'The FFC/FPC connector that mounts on your PCB.',
        example: 'e.g. 0.5 mm pitch, 20 pin, ZIF',
        core: ['pitch', 'positions', 'contact_type'],
        more: ['stack_height', 'flex_cycles'],
      },
      {
        key: 'help',
        title: 'Not sure, help me choose',
        desc: 'Describe your product and we will suggest suitable parts.',
        example: 'e.g. camera module to main board, 60 mm gap',
        core: [],
        more: ['pitch', 'positions', 'contact_type'],
        notesRequired: true,
      },
    ],

    fields: [
      {
        name: 'pitch',
        label: 'Pitch (mm)',
        type: 'select',
        options: ['0.3', '0.4', '0.5', '1.0', 'Other'],
      },
      {
        name: 'positions',
        label: 'Number of Positions',
        type: 'text',
        placeholder: 'e.g. 20',
      },
      {
        name: 'length',
        label: 'Cable Length (mm)',
        type: 'text',
        placeholder: 'e.g. 100, or "not sure yet"',
      },
      {
        name: 'contact_type',
        label: 'Contact Type',
        type: 'select',
        options: ['ZIF', 'Non-ZIF', 'Not sure'],
      },
      {
        name: 'stack_height',
        label: 'Cable Thickness / Stack Height',
        type: 'text',
      },
      {
        name: 'flex_cycles',
        label: 'Flex Life Requirement (cycles)',
        type: 'text',
        placeholder: 'e.g. 100,000 or "static, no flexing"',
      },
      {
        name: 'termination',
        label: 'Termination Style',
        type: 'text',
        placeholder: 'e.g. stiffener on both ends, contacts on same side',
      },
    ],
  },
  'high-speed-connectors-signal-integrity': {
    label: 'High-Speed / PCIe Connector RFI',
    shortLabel: 'High-Speed / PCIe Connectors',
    fields: [
      {
        name: 'pcie_gen',
        label: 'PCIe Generation',
        type: 'select',
        options: ['Gen3', 'Gen4', 'Gen5', 'Gen6', 'Gen7', 'Not sure'],
      },
      { name: 'cem_revision', label: 'CEM Slot Revision', type: 'text' },
      {
        name: 'form_factor',
        label: 'Form Factor',
        type: 'select',
        options: ['Card edge', 'Cable', 'M.2', 'Other'],
      },
      { name: 'lane_count', label: 'Lane Count', type: 'text' },
      {
        name: 'retention',
        label: 'Mechanical Retention Requirement',
        type: 'text',
      },
    ],
  },
  'ai-server-data-center-connectors': {
    label: 'AI Server / Data Center Connector RFI',
    shortLabel: 'AI Server & Data Center Connectors',

    // This category has no FFC/FPC diagrams: the request page shows a short
    // row of related links instead (see app/request-info/[category]/page.jsx).
    learn: 'links',
    learnTitle: 'Not sure what to ask for?',
    learnText: 'These pages help you pick the right standard and size before you send a request.',
    learnLinks: [
      { href: '/standards-tracker/', label: 'Connector Standards Tracker' },
      { href: '/tools/edsff-form-factor-finder/', label: 'EDSFF form factor finder' },
      { href: '/tools/pcie-channel-reach-retimer-checker/', label: 'PCIe channel reach checker' },
      { href: '/categories/ai-server-data-center-connectors/', label: 'All AI server connector guides' },
    ],

    hero: {
      title: 'Sourcing an AI server or data center connector? Tell us your specs.',
      sub:
        'Cable assemblies, card-edge and slot connectors, power connections and liquid cooling couplings. Share what you are building and an engineer will review your request and follow up by email.',
      steps: [
        {
          icon: 'specs',
          title: 'Tell us your specs',
          text: 'Pick what you need and share the interface, size and quantity.',
        },
        {
          icon: 'review',
          title: 'We review your request',
          text: 'An engineer reads your specs and looks at suitable options.',
        },
        {
          icon: 'quote',
          title: 'We follow up by email',
          text: 'You get a reply by email. No obligation.',
        },
      ],
    },

    needs: [
      {
        key: 'cable',
        title: 'High-speed cable assembly',
        desc: 'Internal PCIe, MCIO, SlimSAS or similar cable.',
        example: 'e.g. PCIe Gen5 x8, 500 mm',
        core: ['interface', 'lanes', 'length'],
        more: ['data_rate', 'connector_ends'],
      },
      {
        key: 'edge',
        title: 'Card-edge or slot connector',
        desc: 'EDSFF, OCP NIC, M.2 or PCIe slot connector for your board.',
        example: 'e.g. SFF-TA-1002 x4, right angle',
        core: ['standard', 'lanes', 'orientation'],
        more: ['data_rate'],
      },
      {
        key: 'power',
        title: 'Power connection',
        desc: 'Board, cable or blind-mate power for servers and racks.',
        example: 'e.g. 48 V, 100 A, blind mate',
        core: ['power_type', 'voltage', 'current'],
        more: [],
      },
      {
        key: 'cooling',
        title: 'Liquid cooling coupling',
        desc: 'Quick disconnects for cold plates, manifolds and hoses.',
        example: 'e.g. 1/2 inch, rack manifold, blind mate',
        core: ['qd_size', 'coolant'],
        more: [],
      },
      {
        key: 'help',
        title: 'Not sure, help me choose',
        desc: 'Describe your system and we will suggest suitable parts.',
        example: 'e.g. 2U GPU server, 8 NVMe drives, cabled PCIe',
        core: [],
        more: ['interface', 'lanes', 'data_rate'],
        notesRequired: true,
      },
    ],

    fields: [
      {
        name: 'interface',
        label: 'Interface',
        type: 'select',
        options: ['PCIe', 'CXL', 'MCIO', 'SlimSAS', 'OCuLink', 'Ethernet / QSFP', 'Other', 'Not sure'],
      },
      {
        name: 'standard',
        label: 'Standard or Form Factor',
        type: 'select',
        options: [
          'SFF-TA-1002 (EDSFF, OCP NIC)',
          'PCIe CEM slot',
          'M.2',
          'Other',
          'Not sure',
        ],
      },
      {
        name: 'lanes',
        label: 'Lane Count',
        type: 'text',
        placeholder: 'e.g. 8',
      },
      {
        name: 'data_rate',
        label: 'Data Rate',
        type: 'select',
        options: ['PCIe Gen4', 'PCIe Gen5', 'PCIe Gen6', 'PCIe Gen7', 'Other', 'Not sure'],
      },
      {
        name: 'length',
        label: 'Cable Length (mm)',
        type: 'text',
        placeholder: 'e.g. 500, or "not sure yet"',
      },
      {
        name: 'connector_ends',
        label: 'Connector at Each End',
        type: 'text',
        placeholder: 'e.g. MCIO 8i to MCIO 8i',
      },
      {
        name: 'orientation',
        label: 'Orientation',
        type: 'select',
        options: ['Vertical', 'Right angle', 'Not sure'],
      },
      {
        name: 'power_type',
        label: 'Type of Power Connection',
        type: 'select',
        options: ['Board connector', 'Cable assembly', 'Busbar or blind mate', 'Other', 'Not sure'],
      },
      {
        name: 'voltage',
        label: 'Voltage',
        type: 'text',
        placeholder: 'e.g. 12 V, 48 V',
      },
      {
        name: 'current',
        label: 'Current',
        type: 'text',
        placeholder: 'e.g. 60 A per connector',
      },
      {
        name: 'qd_size',
        label: 'Size or Flow Requirement',
        type: 'text',
        placeholder: 'e.g. 1/2 inch, or flow in L/min',
      },
      {
        name: 'coolant',
        label: 'Coolant',
        type: 'select',
        options: ['Water or water-glycol', 'Dielectric fluid', 'Not sure'],
      },
    ],
  },
  'custom-requests': {
    label: 'Custom / Hard-to-Find Connector Request',
    shortLabel: 'Custom Connectors',
    // Optional overrides used by the legacy (non-guided) form layout. The
    // /custom-connectors/ page supplies its own heading and intro, so the
    // form's built-in header is hidden, and the wording stays non-committal
    // because feasibility is worked out with suppliers.
    hideHeader: true,
    submitLabel: 'Send Request',
    successMessage:
      "Thanks. We'll review your request and reply by email. Details are worked out with suppliers, so it may take a few exchanges.",
    fields: [
      {
        name: 'request_type',
        label: 'What are you looking for?',
        type: 'select',
        options: [
          'Custom-length FFC/FPC cable',
          'Small-batch or low-MOQ connectors',
          'Non-standard or modified connector',
          'Obsolete or discontinued replacement',
          'Prototype or low-volume cable harness',
          'Other / not sure',
        ],
      },
      {
        name: 'part_family',
        label: 'Part number, series or connector family (if known)',
        type: 'text',
      },
      {
        name: 'key_dimensions',
        label: 'Key details (pitch, positions, length, wire gauge, etc.)',
        type: 'text',
      },
      {
        name: 'drawing_link',
        label: 'Link to a drawing or datasheet (optional)',
        type: 'text',
      },
    ],
  },
};

// NOTE: Strapi enumeration values must start with a letter before any
// digit (validation rule enforced in the Content-Type Builder UI) — hence
// "within_1_3_months" rather than "1-3_months". These MUST exactly match
// the enum values configured on the `rfi` content type's `timeline` field
// in Strapi, or submissions will be rejected.
export const TIMELINE_OPTIONS = [
  { value: 'immediate', label: 'Immediate / in-stock now' },
  { value: 'within_1_3_months', label: '1-3 months' },
  { value: 'within_3_6_months', label: '3-6 months' },
  { value: 'exploratory', label: 'Just exploring options' },
];
