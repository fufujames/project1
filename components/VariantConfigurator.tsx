'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { LaserFamily, LaserVariant } from '../data/cwLasers';
import { beamModeLabel, gradeLabel, gradeShort } from '../data/cwLasers';

interface Props { family: LaserFamily }

const gradeColors: Record<string, { bg: string; text: string; border: string }> = {
  'std': { bg: '#f1f5f9', text: '#475569', border: '#cbd5e1' },
  'ln':  { bg: '#f0fdf4', text: '#16a34a', border: '#86efac' },
  'pro': { bg: '#fdf4ff', text: '#9333ea', border: '#d8b4fe' },
};

export default function VariantConfigurator({ family }: Props) {
  const [selectedVariant, setSelectedVariant] = useState<LaserVariant>(family.variants[0]);
  const [selectedPower, setSelectedPower]     = useState<string>(family.variants[0].outputPowers[0]);

  function pickVariant(v: LaserVariant) {
    setSelectedVariant(v);
    setSelectedPower(v.outputPowers[0]);
  }

  const gc = gradeColors[selectedVariant.grade] ?? gradeColors['std'];

  // Merge commonSpecs with any per-variant overrides
  const effectiveSpecs = { ...family.commonSpecs, ...selectedVariant.specOverrides };
  const hasOverrides = selectedVariant.specOverrides && Object.keys(selectedVariant.specOverrides).length > 0;

  // Build the live spec rows from the selected variant
  const specRows = [
    { label: 'Part Number',     value: selectedVariant.partNumber },
    { label: 'Beam Mode',       value: beamModeLabel[selectedVariant.beamMode] },
    { label: 'Performance',     value: gradeShort[selectedVariant.grade] },
    { label: 'Power Stability', value: selectedVariant.powerStability },
    ...(selectedVariant.beamQuality
      ? [{ label: 'Beam Quality', value: selectedVariant.beamQuality }]
      : []),
    { label: 'Beam Diameter',   value: effectiveSpecs.beamDiameter },
    { label: 'Dimensions (mm)', value: effectiveSpecs.dimensions },
    ...(selectedVariant.linewidth
      ? [{ label: 'Linewidth', value: selectedVariant.linewidth }]
      : []),
    ...(selectedVariant.noiseSpec
      ? [{ label: 'Noise Spec', value: selectedVariant.noiseSpec }]
      : []),
    { label: 'Selected Power',  value: selectedPower },
  ];

  // Applications to display — use variant-level if defined, otherwise family-level
  const displayApplications = selectedVariant.applications ?? family.applications;

  return (
    <div className="configurator">

      {/* ── STEP 1: Variant selector cards ── */}
      <div className="cfg-step">
        <div className="cfg-step-label">
          <span className="cfg-step-num">1</span>
          Select variant
        </div>

        <div className="variant-cards">
          {family.variants.map((v) => {
            const isActive = v.id === selectedVariant.id;
            const vgc = gradeColors[v.grade] ?? gradeColors['std'];
            return (
              <button
                key={v.id}
                className={`variant-card${isActive ? ' active' : ''}`}
                onClick={() => pickVariant(v)}
                style={isActive ? {
                  borderColor: family.color,
                  boxShadow: `0 0 0 3px ${family.color}22`,
                } : {}}
              >
                <div className="vc-bar" style={{ background: isActive ? family.color : 'transparent' }} />

                <div className="vc-body">
                  {/* Part number + badge */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                    <span className="vc-pn" style={{ color: isActive ? family.color : undefined }}>
                      {v.partNumber}
                    </span>
                    {v.badge && (
                      <span className="vc-badge" style={{
                        background: family.colorLight, color: family.color, border: `1px solid ${family.colorBorder}`,
                      }}>
                        {v.badge}
                      </span>
                    )}
                  </div>

                  {/* Beam mode + grade chips */}
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 6 }}>
                    <span className="vc-mode">{beamModeLabel[v.beamMode]}</span>
                    <span className="vc-noise" style={{ background: vgc.bg, color: vgc.text, border: `1px solid ${vgc.border}` }}>
                      {gradeShort[v.grade]}
                    </span>
                  </div>

                  {/* Key stats */}
                  <div className="vc-stats">
                    <div className="vc-stat">
                      <span className="vc-stat-label">Stability</span>
                      <span className="vc-stat-val">{v.powerStability}</span>
                    </div>
                    {v.beamQuality && (
                      <div className="vc-stat">
                        <span className="vc-stat-label">Beam Quality</span>
                        <span className="vc-stat-val">{v.beamQuality}</span>
                      </div>
                    )}
                    {v.linewidth && (
                      <div className="vc-stat">
                        <span className="vc-stat-label">Linewidth</span>
                        <span className="vc-stat-val">{v.linewidth}</span>
                      </div>
                    )}
                  </div>

                  <p className="vc-desc">{v.description}</p>
                </div>

                {isActive && (
                  <div className="vc-check" style={{ background: family.color }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── STEP 2: Power selector ── */}
      <div className="cfg-step">
        <div className="cfg-step-label">
          <span className="cfg-step-num">2</span>
          Select output power
        </div>
        <div className="power-selector">
          {selectedVariant.outputPowers.map((p) => {
            const isActive = p === selectedPower;
            return (
              <button
                key={p}
                className={`power-btn${isActive ? ' active' : ''}`}
                onClick={() => setSelectedPower(p)}
                style={isActive ? {
                  background: family.color,
                  borderColor: family.color,
                  color: '#fff',
                  boxShadow: `0 0 0 3px ${family.color}22`,
                } : {}}
              >
                {p}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── STEP 3: Configuration summary ── */}
      <div className="cfg-step">
        <div className="cfg-step-label">
          <span className="cfg-step-num">3</span>
          Your configuration
        </div>

        <div className="cfg-summary">
          {/* SKU banner */}
          <div className="cfg-sku-banner" style={{ borderLeftColor: family.color }}>
            <div className="cfg-sku-left">
              <span className="cfg-sku-label">Part Number</span>
              <span className="cfg-sku-pn" style={{ color: family.color }}>{selectedVariant.partNumber}</span>
              <span className="cfg-sku-power">@ {selectedPower}</span>
            </div>
            <div className="cfg-sku-chips">
              <span className="vc-mode">{beamModeLabel[selectedVariant.beamMode]}</span>
              <span className="vc-noise" style={{ background: gc.bg, color: gc.text, border: `1px solid ${gc.border}` }}>
                {gradeShort[selectedVariant.grade]}
              </span>
            </div>
          </div>

          {/* Note when this variant uses a different physical housing */}
          {hasOverrides && (
            <div className="cfg-override-note">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              This variant uses a different housing — dimensions and beam diameter shown below are specific to this model.
            </div>
          )}

          {/* Live spec rows */}
          <div className="cfg-spec-grid">
            {specRows.map((row) => (
              <div key={row.label} className="cfg-spec-row">
                <span className="cfg-spec-label">{row.label}</span>
                <span className="cfg-spec-val">{row.value}</span>
              </div>
            ))}
          </div>

          {/* Applications for this variant */}
          <div className="cfg-applications">
            <div className="cfg-applications-label">Typical Applications</div>
            <div className="cfg-app-chips">
              {displayApplications.map((a) => (
                <span key={a} className="cfg-app-chip">{a}</span>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="cfg-ctas">
            <a href={`/datasheets/${selectedVariant.datasheetFile}`} download
              className="cfg-btn-dl" style={{ background: family.color }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Datasheet (PDF)
            </a>
            <Link href="/contact" className="cfg-btn-quote">Request a Quote →</Link>
            <Link href="/contact" className="cfg-btn-contact">Contact Sales Team</Link>
          </div>
        </div>
      </div>

    </div>
  );
}
