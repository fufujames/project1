'use client';
import { useState } from 'react';
import type { CWLaser } from '../data/cwLasers';

type Tab = 'overview' | 'specs' | 'applications';

function WavelengthBar({ laser }: { laser: CWLaser }) {
  return (
    <div className="wl-bar">
      <div
        className="wl-dot"
        style={{ background: laser.color, boxShadow: `0 0 10px ${laser.color}88` }}
      />
      <span className="wl-nm" style={{ color: laser.color }}>
        {laser.wavelength} nm
      </span>
      {laser.badge && (
        <span className="laser-badge" style={{
          background: laser.colorLight,
          color: laser.color,
          border: `1px solid ${laser.colorBorder}`,
        }}>
          {laser.badge}
        </span>
      )}
    </div>
  );
}

export default function LaserCard({ laser }: { laser: CWLaser }) {
  const [tab, setTab] = useState<Tab>('overview');

  return (
    <div
      className="laser-card rv"
      style={{ '--laser-color': laser.color, '--laser-lt': laser.colorLight, '--laser-border': laser.colorBorder } as React.CSSProperties}
    >
      {/* Card header */}
      <div className="laser-card-header" style={{ borderTop: `3px solid ${laser.color}` }}>
        <WavelengthBar laser={laser} />
        <div className="laser-name">{laser.name}</div>
        <div className="laser-tagline">{laser.tagline}</div>

        {/* Power options chips */}
        <div className="power-chips">
          {laser.outputPowers.map((p) => (
            <span key={p} className="power-chip">{p}</span>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="laser-tabs">
        {(['overview', 'specs', 'applications'] as Tab[]).map((t) => (
          <button
            key={t}
            className={`laser-tab${tab === t ? ' on' : ''}`}
            onClick={() => setTab(t)}
            style={tab === t ? { color: laser.color, borderBottomColor: laser.color } : {}}
          >
            {t === 'overview' ? 'Overview' : t === 'specs' ? 'Specifications' : 'Applications'}
          </button>
        ))}
      </div>

      {/* Tab panels */}
      <div className="laser-panel-wrap">
        {/* Overview */}
        {tab === 'overview' && (
          <div className="laser-panel">
            <p className="laser-desc">{laser.description}</p>
            <ul className="laser-features">
              {laser.features.map((f, i) => (
                <li key={i}>
                  <span className="feat-check" style={{ color: laser.color }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Specs */}
        {tab === 'specs' && (
          <div className="laser-panel">
            <table className="laser-spec-tbl">
              <tbody>
                {laser.fullSpecs.map((s, i) => (
                  <tr key={i} className={i < 2 ? 'spec-hi' : ''}>
                    <td className="spec-label">{s.label}</td>
                    <td className="spec-value" style={i < 2 ? { color: laser.color } : {}}>{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Applications */}
        {tab === 'applications' && (
          <div className="laser-panel">
            <div className="app-tag-grid">
              {laser.applications.map((a) => (
                <span key={a} className="app-tag-chip">{a}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer CTAs */}
      <div className="laser-card-footer">
        <a
          href={laser.datasheetFile}
          download
          className="btn-datasheet"
          style={{ background: laser.color }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Datasheet PDF
        </a>
        <a href="#contact" className="btn-quote">Request Quote →</a>
      </div>
    </div>
  );
}
