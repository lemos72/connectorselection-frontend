// Line-art illustration for a topic hub, chosen by hub slug.
// Pure inline SVG: no image uploads. Unknown slugs get a generic connector drawing.
// Colours follow the site tokens (--blueprint, --copper, --grid, --line).

const INK = 'var(--blueprint, #1a3a5c)';
const COPPER = 'var(--copper, #b8541c)';
const SOFT = 'var(--line, #cfd6de)';

function Frame({ children, label }) {
  return (
    <svg
      viewBox="0 0 320 120"
      width="100%"
      height="100%"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      stroke={INK}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* faint blueprint grid */}
      <g stroke={SOFT} strokeWidth="1" opacity="0.7">
        {[40, 80, 120, 160, 200, 240, 280].map((x) => (
          <line key={`v${x}`} x1={x} y1="0" x2={x} y2="120" />
        ))}
        {[30, 60, 90].map((y) => (
          <line key={`h${y}`} x1="0" y1={y} x2="320" y2={y} />
        ))}
      </g>
      {children}
    </svg>
  );
}

// FFC/FPC: flat cable running into a ZIF connector
function Ffc() {
  return (
    <Frame label="Flat flex cable entering a ZIF connector">
      <rect x="150" y="38" width="120" height="44" rx="3" fill="#fff" />
      <rect x="150" y="38" width="120" height="12" rx="3" />
      <path d="M40 52 H150 M40 68 H150" strokeWidth="2.5" />
      <path d="M40 52 V68" />
      {[166, 180, 194, 208, 222, 236, 250].map((x) => (
        <line key={x} x1={x} y1="58" x2={x} y2="76" stroke={COPPER} />
      ))}
      <path d="M40 60 q-14 0 -22 14 t-10 28" stroke={COPPER} strokeDasharray="1 7" />
    </Frame>
  );
}

// PCIe / CEM: add-in card seating into a slot
function Pcie() {
  return (
    <Frame label="Add-in card seating into a PCIe slot">
      <rect x="40" y="26" width="150" height="50" rx="3" fill="#fff" />
      <rect x="60" y="38" width="40" height="26" rx="2" stroke={COPPER} />
      <path d="M118 36 H176 M118 46 H176 M118 56 H160" />
      <path d="M70 76 V92 M80 76 V92 M90 76 V92 M100 76 V92 M110 76 V92 M120 76 V92 M130 76 V92 M140 76 V92 M150 76 V92 M160 76 V92" stroke={COPPER} />
      <rect x="40" y="92" width="150" height="14" rx="2" fill="#fff" />
      <path d="M215 44 q20 -10 40 0 t40 0 M215 64 q20 -10 40 0 t40 0" stroke={SOFT} strokeWidth="2.5" />
    </Frame>
  );
}

// OCP: rack with blades and a power bus
function Ocp() {
  return (
    <Frame label="Open rack with servers and a power busbar">
      <rect x="110" y="12" width="100" height="98" rx="3" fill="#fff" />
      {[24, 46, 68, 90].map((y) => (
        <g key={y}>
          <rect x="120" y={y} width="62" height="16" rx="2" />
          <circle cx="170" cy={y + 8} r="2" fill={COPPER} stroke={COPPER} />
        </g>
      ))}
      <path d="M194 18 V104" stroke={COPPER} strokeWidth="4" />
      <path d="M194 30 H204 M194 52 H204 M194 74 H204 M194 96 H204" stroke={COPPER} />
    </Frame>
  );
}

// AI / GPU: accelerator package with high-speed lanes
function Ai() {
  return (
    <Frame label="GPU accelerator with high-speed interconnect lanes">
      <rect x="120" y="22" width="80" height="76" rx="4" fill="#fff" />
      <rect x="138" y="40" width="44" height="40" rx="2" stroke={COPPER} />
      <path d="M150 52 H170 M150 60 H170 M150 68 H170" stroke={COPPER} />
      {[34, 50, 66, 82].map((y) => (
        <g key={y}>
          <path d={`M120 ${y} H76 q-10 0 -10 -8`} />
          <path d={`M200 ${y} H244 q10 0 10 8`} />
        </g>
      ))}
    </Frame>
  );
}

// Automotive: vehicle with a sensor on the bumper wired to a control unit
function Auto() {
  return (
    <Frame label="Vehicle with a bumper sensor wired to a control unit">
      <path d="M74 84 V68 q0 -8 8 -10 L106 54 L126 34 H196 L222 54 L246 58 q8 2 8 10 V84 Z" fill="#fff" />
      <path d="M134 54 V40 M174 54 V40 M126 54 H222" />
      <circle cx="110" cy="86" r="12" fill="#fff" />
      <circle cx="214" cy="86" r="12" fill="#fff" />
      <rect x="140" y="64" width="34" height="14" rx="2" stroke={COPPER} />
      {[148, 156, 164].map((x) => (
        <line key={x} x1={x} y1="68" x2={x} y2="74" stroke={COPPER} />
      ))}
      <path d="M174 71 H250" stroke={COPPER} strokeDasharray="1 6" />
      <rect x="250" y="64" width="8" height="12" rx="1.5" stroke={COPPER} fill="#fff" />
      <path d="M264 60 q8 10 0 20 M272 54 q12 16 0 32" stroke={SOFT} strokeWidth="2.5" />
    </Frame>
  );
}

// Custom requests: flat cable with a dimension line and a modified (dashed) end
function Custom() {
  return (
    <Frame label="Flat cable with a dimension line for a custom length">
      <rect x="48" y="38" width="46" height="36" rx="3" fill="#fff" />
      {[58, 68, 78, 88].map((x) => (
        <line key={x} x1={x} y1="46" x2={x} y2="66" stroke={COPPER} />
      ))}
      <path d="M94 48 H236 M94 64 H236" strokeWidth="2.5" />
      <rect x="236" y="44" width="30" height="24" rx="2" fill="#fff" stroke={COPPER} strokeDasharray="4 4" />
      <path d="M94 92 H266 M94 86 V98 M266 86 V98" stroke={COPPER} />
      <path d="M102 88 L94 92 L102 96 M258 88 L266 92 L258 96" stroke={COPPER} />
    </Frame>
  );
}

// High-speed signal integrity: differential pair with a signal wave and an eye
function SignalIntegrity() {
  return (
    <Frame label="Differential signal pair and an eye diagram">
      <path d="M30 40 H120 M30 60 H120" strokeWidth="2.5" />
      <path d="M30 40 q10 -14 20 0 t20 0 t20 0 t20 0" stroke={COPPER} />
      <path d="M30 60 q10 14 20 0 t20 0 t20 0 t20 0" stroke={COPPER} />
      <rect x="170" y="22" width="110" height="76" rx="3" fill="#fff" />
      <path d="M180 60 q22 -34 45 0 q22 34 45 0 M180 60 q22 34 45 0 q22 -34 45 0" />
      <path d="M215 52 l20 0 l8 8 l-8 8 l-20 0 l-8 -8 z" stroke={COPPER} />
    </Frame>
  );
}

// Cables & coax: coaxial cable cross-section beside a bundle of wires
function CableCoax() {
  return (
    <Frame label="Coaxial cable cross-section and a wire bundle">
      <circle cx="96" cy="60" r="38" fill="#fff" />
      <circle cx="96" cy="60" r="28" />
      <circle cx="96" cy="60" r="10" fill={COPPER} stroke={COPPER} />
      <path d="M134 60 H196" strokeWidth="2.5" />
      <path d="M134 50 H196 M134 70 H196" stroke={SOFT} strokeWidth="2.5" />
      <rect x="196" y="40" width="40" height="40" rx="3" fill="#fff" />
      {[208, 224].map((x) => (
        <g key={x}>
          <circle cx={x} cy="52" r="3" stroke={COPPER} />
          <circle cx={x} cy="68" r="3" stroke={COPPER} />
        </g>
      ))}
      <path d="M236 52 H280 M236 68 H280" />
    </Frame>
  );
}

// Board-to-board: two boards joined by a stacking connector
function BoardToBoard() {
  return (
    <Frame label="Two circuit boards joined by a stacking connector">
      <rect x="70" y="26" width="180" height="10" rx="2" fill="#fff" />
      <rect x="70" y="84" width="180" height="10" rx="2" fill="#fff" />
      <rect x="126" y="36" width="68" height="48" rx="2" fill="#fff" />
      {[138, 150, 162, 174, 186].map((x) => (
        <line key={x} x1={x} y1="42" x2={x} y2="78" stroke={COPPER} />
      ))}
      <path d="M214 36 V84 M208 36 H220 M208 84 H220" stroke={COPPER} />
      <path d="M90 22 h20 M90 98 h20" stroke={SOFT} strokeWidth="2.5" />
    </Frame>
  );
}

// Floating connector: housing free to move inside its frame
function Floating() {
  return (
    <Frame label="Connector housing floating within a mounting frame">
      <rect x="90" y="26" width="140" height="68" rx="4" fill="#fff" />
      <rect x="126" y="44" width="68" height="32" rx="3" fill="#fff" stroke={COPPER} />
      {[140, 152, 164, 176].map((x) => (
        <line key={x} x1={x} y1="52" x2={x} y2="68" stroke={COPPER} />
      ))}
      <path d="M98 60 H120 M222 60 H200" strokeDasharray="1 6" />
      <path d="M108 60 l6 -5 M108 60 l6 5 M212 60 l-6 -5 M212 60 l-6 5" stroke={COPPER} />
      <path d="M160 34 V40 M160 80 V86" stroke={SOFT} strokeWidth="2.5" />
    </Frame>
  );
}

// Fundamentals: a pin row with a pitch dimension line
function Fundamentals() {
  return (
    <Frame label="Connector pin row with a pitch dimension">
      <rect x="70" y="36" width="180" height="40" rx="3" fill="#fff" />
      {[94, 124, 154, 184, 214].map((x) => (
        <circle key={x} cx={x} cy="56" r="5" stroke={COPPER} />
      ))}
      <path d="M124 90 H154 M124 84 V96 M154 84 V96" stroke={COPPER} />
      <path d="M132 86 L124 90 L132 94 M146 86 L154 90 L146 94" stroke={COPPER} />
      <path d="M262 36 V76 M256 36 H268 M256 76 H268" stroke={SOFT} strokeWidth="2.5" />
    </Frame>
  );
}

// Fallback: a generic row of connector pins
function Generic() {
  return (
    <Frame label="Connector with contact pins">
      <rect x="100" y="40" width="120" height="40" rx="3" fill="#fff" />
      {[116, 134, 152, 170, 188, 206].map((x) => (
        <g key={x}>
          <line x1={x} y1="50" x2={x} y2="70" stroke={COPPER} />
          <line x1={x} y1="80" x2={x} y2="98" />
        </g>
      ))}
    </Frame>
  );
}

const BY_SLUG = {
  'fpc-ffc-connector-selection': Ffc,
  'pcie-cem-connectors': Pcie,
  'ocp-server-interconnects': Ocp,
  'automotive-connectors': Auto,
  'ai-data-center-interconnects': Ai,
  'custom-connector-requests': Custom,
  'high-speed-signal-integrity': SignalIntegrity,
  'cables-coax-harness-assemblies': CableCoax,
  'board-to-board-wire-to-board-connectors': BoardToBoard,
  'floating-connectors': Floating,
  'connector-fundamentals': Fundamentals,
};

export default function HubIllustration({ slug }) {
  const Art = BY_SLUG[slug] || Generic;
  return <Art />;
}
