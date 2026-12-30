'use client';

import { useState } from 'react';
import { CHASSIS_OPTIONS, findFormFactors } from '../lib/edsffFinder';

export default function EdsffFormFactorFinder() {
  const [chassis, setChassis] = useState('any');
  const [maxThickness, setMaxThickness] = useState('');
  const [maxLength, setMaxLength] = useState('');
  const [minPowerW, setMinPowerW] = useState('');

  const matches = findFormFactors({ chassis, maxThickness, maxLength, minPowerW });

  return (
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
          <label htmlFor="calc_edsff_thickness">Maximum Device Thickness, mm (optional)</label>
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
          <label htmlFor="calc_edsff_length">Maximum Device Length, mm (optional)</label>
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
          <label htmlFor="calc_edsff_power">Minimum Published Power, W (optional)</label>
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
        {matches.length > 0 ? (
          <>
            <div className="cs-calc-result-main">
              <span className="cs-calc-result-number">{matches.length}</span>
              <span className="cs-calc-result-label">{matches.length === 1 ? 'Form Factor Fits' : 'Form Factors Fit'}</span>
            </div>
            {matches.map((f) => (
              <div className="cs-calc-result-row" key={f.id}>
                <span>
                  {f.name} ({f.spec})
                  <br />
                  <small>{f.note}</small>
                </span>
                <strong>
                  {f.face} × {f.length} × {f.thickness} mm
                  {f.powerW !== null ? `, up to ${f.powerW} W` : ''}
                </strong>
              </div>
            ))}
          </>
        ) : (
          <p className="cs-calc-placeholder">
            No form factor in this list fits those limits. Try a larger length or thickness, or clear the power minimum.
          </p>
        )}
      </div>

      <p className="cs-calc-disclaimer">
        Sizes are listed as face × length × thickness. Dimensions follow the SNIA SSD form factor pages
        and the SFF-TA specifications named for each entry. Power figures are the ones SNIA and its
        members publish for the form factor, and a blank means none is listed here; real limits depend
        on the host and the drive. Estimates for general planning purposes — always verify against the
        current SFF-TA specification, the host system documentation and your drive manufacturer&apos;s data.
      </p>
    </div>
  );
}
