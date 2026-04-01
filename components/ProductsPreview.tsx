import Link from 'next/link';
import { catalogue, REGIONS, familiesByRegion } from '../data/cwLasers';

const regionColors: Record<string, string> = {
  'Deep UV': '#8b5cf6', 'UV': '#7c3aed', 'Violet': '#a855f7',
  'Blue': '#22c9ff', 'Green': '#22c55e', 'Yellow': '#eab308',
  'Red': '#ef4444', 'Near-IR': '#991b1b', 'IR': '#78716c',
};

// Pick a few representative wavelengths to highlight
const featured = [405, 473, 488, 532, 561, 635, 785, 1064];

export default function ProductsPreview() {
  const grouped = familiesByRegion();
  const totalVariants = catalogue.reduce((n, f) => n + f.variants.length, 0);
  const featuredFamilies = catalogue.filter(f => featured.includes(f.wavelength));

  return (
    <section id="products" className="section products-preview-section">
      <div className="section-inner">

        {/* Header */}
        <div className="preview-section-head">
          <div>
            <span className="section-label" style={{ color: 'rgba(0,200,224,0.9)' }}>Product Line</span>
            <h2 className="section-title">CW Semiconductor Lasers</h2>
            <p className="section-sub">
              12 wavelengths · 36 variants · 405 – 1064 nm
            </p>
          </div>
          <Link href="/products" className="view-all-link">View all products →</Link>
        </div>

        {/* Spectrum region pills */}
        <div className="preview-region-pills">
          {REGIONS.filter(r => grouped[r]).map((region) => {
            const rc = regionColors[region] ?? '#888';
            const count = grouped[region]!.length;
            return (
              <Link key={region} href={`/products#region-${region.replace(/\s+/g,'-')}`}
                className="prp-pill"
                style={{ '--rc': rc } as React.CSSProperties}>
                <span className="prp-dot" style={{ background: rc, boxShadow: `0 0 6px ${rc}88` }} />
                <span className="prp-label">{region}</span>
                <span className="prp-count">{count}</span>
              </Link>
            );
          })}
        </div>

        {/* Featured wavelength cards */}
        <div className="preview-featured-label">Featured wavelengths</div>
        <div className="preview-laser-grid">
          {featuredFamilies.map((fam, i) => (
            <Link key={fam.wavelength} href={`/products/${fam.wavelength}`}
              className={`preview-laser-card rv rv-delay-${(i % 3) + 1}`}>
              <div className="plc-top-bar" style={{ background: fam.color }} />
              <div className="plc-header">
                <div className="plc-wl-row">
                  <span className="plc-wl" style={{ color: fam.color }}>{fam.wavelength} nm</span>
                  {fam.variants.find(v => v.badge) && (
                    <span className="plc-badge" style={{
                      background: fam.colorLight, color: fam.color, border: `1px solid ${fam.colorBorder}`,
                    }}>{fam.variants.find(v => v.badge)?.badge}</span>
                  )}
                </div>
                <div className="plc-name">{fam.seriesName}</div>
                <div className="plc-tagline">{fam.commonSpecs.laserType}</div>
              </div>
              <div className="plc-specs">
                <div className="plc-spec-row">
                  <span className="plc-spec-label">Variants</span>
                  <span className="plc-spec-val">{fam.variants.length} SKUs</span>
                </div>
                <div className="plc-spec-row">
                  <span className="plc-spec-label">Modulation</span>
                  <span className="plc-spec-val">{fam.commonSpecs.modulation}</span>
                </div>
                <div className="plc-spec-row">
                  <span className="plc-spec-label">Max Power</span>
                  <span className="plc-spec-val">{fam.variants.flatMap(v => v.outputPowers).at(-1)}</span>
                </div>
              </div>
              <div className="plc-footer">
                <span className="plc-learn">View specifications →</span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
