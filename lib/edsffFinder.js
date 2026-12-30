// EDSFF form factor data for the finder tool.
// Dimensions come from the SNIA SSD form factors pages and the SFF-TA specs named in each entry.
// "face" is the larger cross-section dimension (31.5, 33.75, 38.4 or 76 mm), "length" is the insertion
// direction, "thickness" is the device thickness (SNIA lists the E3 thickness as 7.5 mm or 16.8 mm).
// Power: only the figures SNIA or its members publish are listed; null means "not listed here".

export const CHASSIS_OPTIONS = [
  { value: 'any', label: 'Any' },
  { value: '1U', label: 'Designed for 1U (E1 family)' },
  { value: '2U', label: 'Designed for 2U (E3 and E2 families)' },
];

export const EDSFF_FORM_FACTORS = [
  { id: 'e1s-5-9', family: 'E1.S', name: 'E1.S 5.9 mm', face: 31.5, length: 111.49, thickness: 5.9, target: '1U', spec: 'SFF-TA-1006', powerW: null, note: 'Thinnest E1.S. The specification includes four standard mounting holes for heat sinks or carriers.' },
  { id: 'e1s-8', family: 'E1.S', name: 'E1.S 8 mm (heat spreader)', face: 31.5, length: 111.49, thickness: 8.01, target: '1U', spec: 'SFF-TA-1006', powerW: null, note: 'E1.S with a heat spreader.' },
  { id: 'e1s-9-5', family: 'E1.S', name: 'E1.S 9.5 mm (symmetric enclosure)', face: 33.75, length: 118.75, thickness: 9.5, target: '1U', spec: 'SFF-TA-1006', powerW: 20, note: 'SNIA says the symmetric enclosure scales up to 20 W and x8 PCIe if required.' },
  { id: 'e1s-15', family: 'E1.S', name: 'E1.S 15 mm (symmetric enclosure)', face: 33.75, length: 118.75, thickness: 15, target: '1U', spec: 'SFF-TA-1006', powerW: null, note: 'Symmetric enclosure option.' },
  { id: 'e1s-25', family: 'E1.S', name: 'E1.S 25 mm (symmetric enclosure)', face: 33.75, length: 118.75, thickness: 25, target: '1U', spec: 'SFF-TA-1006', powerW: null, note: 'Largest E1.S thickness.' },
  { id: 'e1l-9-5', family: 'E1.L', name: 'E1.L 9.5 mm', face: 38.4, length: 318.75, thickness: 9.5, target: '1U', spec: 'SFF-TA-1007', powerW: null, note: 'Long form factor for high-capacity, dense storage.' },
  { id: 'e1l-18', family: 'E1.L', name: 'E1.L 18 mm', face: 38.4, length: 318.75, thickness: 18, target: '1U', spec: 'SFF-TA-1007', powerW: null, note: 'Long form factor, thicker enclosure.' },
  { id: 'e3s', family: 'E3.S', name: 'E3.S (7.5 mm)', face: 76, length: 112.75, thickness: 7.5, target: '2U', spec: 'SFF-TA-1008', powerW: 25, note: 'Designed to update and replace the 2.5-inch U.2 form factor.' },
  { id: 'e3s-2t', family: 'E3.S', name: 'E3.S 2T (16.8 mm)', face: 76, length: 112.75, thickness: 16.8, target: '2U', spec: 'SFF-TA-1008', powerW: 40, note: 'Double-thickness E3.S.' },
  { id: 'e3l', family: 'E3.L', name: 'E3.L (7.5 mm)', face: 76, length: 142.2, thickness: 7.5, target: '2U', spec: 'SFF-TA-1008', powerW: 40, note: 'Longer E3 for more capacity.' },
  { id: 'e3l-2t', family: 'E3.L', name: 'E3.L 2T (16.8 mm)', face: 76, length: 142.2, thickness: 16.8, target: '2U', spec: 'SFF-TA-1008', powerW: 70, note: 'Double-thickness E3.L.' },
  { id: 'e2', family: 'E2', name: 'E2 (9.5 mm)', face: 76, length: 200, thickness: 9.5, target: '2U', spec: 'SFF-TA-1042', powerW: null, note: 'Developed to support at least 64 NAND packages and fit vertically in a standard 2U system. SNIA lists a July 2026 proposal to add mechanical changes for direct liquid cooling.' },
];

function num(v) {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}

// Returns the form factors that fit the limits entered. Empty inputs mean "no limit".
// minPowerW keeps only entries whose published power figure is at least that value;
// entries with no published figure are left out when a minimum is entered.
export function findFormFactors({ chassis = 'any', maxThickness = '', maxLength = '', minPowerW = '' } = {}) {
  const t = num(maxThickness);
  const l = num(maxLength);
  const p = num(minPowerW);
  return EDSFF_FORM_FACTORS.filter((f) => {
    if (chassis !== 'any' && f.target !== chassis) return false;
    if (t !== null && f.thickness > t) return false;
    if (l !== null && f.length > l) return false;
    if (p !== null && (f.powerW === null || f.powerW < p)) return false;
    return true;
  });
}
