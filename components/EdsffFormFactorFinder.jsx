'use client';

import { useState } from 'react';
import { CHASSIS_OPTIONS, findFormFactors } from '../lib/edsffFinder';

export default function EdsffFormFactorFinder() {
  const [chassis, setChassis] = useState('any');
  const [maxThickness, setMaxThickness] = useState('');
  const [maxLength, setMaxLength] = useState('');
  const [minPowerW, setMinPowerW] = useState('');

  const matches = findFormFactors({ chassis, maxThickness, maxLength, minPowerW });

  const LIST = { maxWidth: 900, margin: '1.5rem auto 0', display: 'grid', gap: '0.75rem' };
  const CARD = {
    background: '#fff',
    border: '1px solid var(--line, #d9dee6)',
    borderRadius: 10,
    padding: '1rem 1.25rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '0.75rem 1.5rem',
    alignItems: 'start',
  };
  const LABEL = { fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--muted, #5a6b7d)' };
  const VALUE = { fontSize: '1rem', fontWeight: 700, color: 'var(--blueprint, #12355b)', marginTop: 2 };

  return (
    <div>
      <div className="cs-calculator">
        <div className="cs-calc-inputs">
          <div className="cs-calc-field">
            <label htmlFor="calc_edsff_chassis">Designed For</label>
            <select id="calc_edsff_chassis" value={chassis} onChange={(e) => setChassis(e.target.value)}>
              {CHASSIS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          <div className="cs-calc-field">
            <label htmlFor="calc_edsff_thickness">Max Thickness, mm (optional)</label>
            <input
              id="calc_edsff_thickness"
              type="number"
              min="0"
              step="0.1"
              placeholder="e.g. 9.5"
              value={maxThickness}
              onChange={(e) => setMaxThickness(e.target.value)}
            />
          </div>

          <div className="cs-calc-field">
            <label htmlFor="calc_edsff_length">Max Length, mm (optional)</label>
            <input
              id="calc_edsff_length"
              type="number"
              min="0"
              step="0.1"
              placeholder="e.g. 120"
              value={maxLength}
              onChange={(e) => setMaxLength(e.target.value)}
            />
          </div>

          <div className="cs-calc-field">
            <label htmlFor="calc_edsff_power">Min Published Power, W (optional)</label>
            <input
              id="calc_edsff_power"
              type="number"
              min="0"
              step="1"
              placeholder="e.g. 40"
              value={minPowerW}
              onChange={(e) => setMinPowerW(e.target.value)}
            />
          </div>
        </div>

        <div className="cs-calc-results">
          <div className="cs-calc-result-main">
            <span className="cs-calc-result-number">{matches.length}</span>
            <span className="cs-calc-result-label">{matches.length === 1 ? 'Form Factor Fits' : 'Form Factors Fit'}</span>
          </div>
          <p className="cs-calc-placeholder">
            {matches.length > 0
              ? 'The matching form factors are listed below.'
              : 'No form factor in this list fits those limits. Try a larger length or thickness, or clear the power minimum.'}
          </p>
        </div>
      </div>

      {matches.length > 0 && (
        <div style={LIST}>
          {matches.map((f) => (
            <div style={CARD} key={f.id}>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--blueprint, #12355b)' }}>{f.name}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--muted, #5a6b7d)', marginTop: 2 }}>{f.spec}</div>
              </div>
              <div>
                <div style={LABEL}>Size (face × length × thickness)</div>
                <div style={VALUE}>{f.face} × {f.length} × {f.thickness} mm</div>
                <div style={{ ...LABEL, marginTop: 8 }}>Published power</div>
                <div style={VALUE}>{f.powerW !== null ? `Up to ${f.powerW} W` : 'None listed here'}</div>
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--muted, #5a6b7d)', lineHeight: 1.5 }}>{f.note}</div>
            </div>
          ))}
        </div>
      )}

      <p className="cs-calc-disclaimer" style={{ maxWidth: 900, margin: '1.5rem auto 0' }}>
        Dimensions follow the SNIA SSD form factor pages and the SFF-TA specifications named for each
        entry. Power figures are the ones SNIA and its members publish for the form factor, and
        &quot;None listed here&quot; means no figure is given in this list; real limits depend on the
        host and the drive. For general planning purposes only. Always verify against the current
        SFF-TA specification, the host system documentation and your drive manufacturer&apos;s data.
      </p>
    </div>
  );
}
