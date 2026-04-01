import Link from 'next/link';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import { catalogue, REGIONS, familiesByRegion } from '../../data/cwLasers';
import type { SpectrumRegion } from '../../data/cwLasers';

export const metadata = {
  title: 'Products — AIMPEAK Photonics',
  description: 'AIMPEAK CW semiconductor lasers — Diode and DPSS — 405 to 1064 nm. Browse by wavelength or spectrum region.',
};

const regionColors: Record<string, string> = {
  'Deep UV': '#8b5cf6', 'UV': '#7c3aed', 'Violet': '#a855f7',
  'Blue': '#22c9ff', 'Green': '#22c55e', 'Yellow': '#eab308',
  'Red': '#ef4444', 'Near-IR': '#991b1b', 'IR': '#78716c',
};

export default function ProductsPage() {
  const grouped = familiesByRegion();
  const totalVariants = catalogue.reduce((n, f) => n + f.variants.length, 0);

  return (
    <>
      <Nav />

      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link><span className="bc-sep">›</span><span>Products</span>
          </div>
          <h1 className="page-title">CW Semiconductor Lasers</h1>
          <p className="page-sub">
            {catalogue.length} wavelengths · {totalVariants} variants · 405 – 1064 nm
          </p>

          {/* Family summary */}
          <div className="products-summary">
            <p className="products-summary-text">
              AIMPEAK continuous wave semiconductor laser systems deliver stable, high-quality
              coherent output spanning ultraviolet, visible, and near-infrared wavelengths —
              engineered for laboratory, clinical, and OEM environments where wavelength accuracy,
              beam quality, and long-term reliability are essential.
            </p>
            <p className="products-summary-text">
              The AIMPEAK family encompasses two complementary laser architectures.{' '}
              <strong>Diode laser</strong> models employ direct-emission semiconductor gain media
              to produce high-power output with exceptional wall-plug efficiency, compact thermal
              footprint, and no consumables or optical pumping requirements — making them the
              preferred choice for high-brightness illumination, multimode power delivery, and
              cost-sensitive OEM integration.{' '}
              <strong>DPSS</strong> models use a diode-pumped solid-state gain medium to generate
              highly coherent TEM₀₀ beams with narrow spectral linewidth, polarisation ratios
              exceeding 100:1, and diffraction-limited focusability — the defining requirements for
              spectroscopy, interferometry, holography, and precision single-mode applications.
              Across both architectures, active closed-loop power stabilisation maintains output
              within ±1% RMS across the full operating temperature range, and the laser source,
              drive electronics, and thermal management are integrated into a single compact enclosure.
            </p>
          </div>
        </div>
      </div>

      <main className="page-main">
        <div className="page-inner">

          {/* Spectrum quick-jump bar */}
          <div className="spectrum-bar">
            {REGIONS.filter(r => grouped[r]).map((region) => (
              <a key={region} href={`#region-${region.replace(/\s+/g,'-')}`}
                className="sb-pill"
                style={{ '--rc': regionColors[region] ?? '#888' } as React.CSSProperties}>
                <span className="sb-dot" />
                {region}
                <span className="sb-count">({grouped[region]!.length})</span>
              </a>
            ))}
          </div>

          {/* One section per region */}
          {REGIONS.filter(r => grouped[r]).map((region) => {
            const families = grouped[region]!;
            const rc = regionColors[region] ?? '#888';
            return (
              <div key={region} id={`region-${region.replace(/\s+/g,'-')}`} className="region-section">
                {/* Region header */}
                <div className="region-hdr" style={{ borderLeftColor: rc }}>
                  <span className="region-swatch" style={{ background: rc, boxShadow: `0 0 10px ${rc}55` }} />
                  <h2 className="region-title">{region}</h2>
                  <span className="region-range">
                    {families[0].wavelength} – {families[families.length-1].wavelength} nm
                  </span>
                  <span className="region-count">{families.length} wavelength{families.length > 1 ? 's' : ''}</span>
                </div>

                {/* Wavelength rows */}
                <div className="wl-table">
                  {/* Table header */}
                  <div className="wlt-head">
                    <span>Wavelength</span>
                    <span>Series</span>
                    <span className="wlt-hide-sm">Laser Type</span>
                    <span className="wlt-hide-sm">Variants</span>
                    <span className="wlt-hide-md">Top Power</span>
                    <span></span>
                  </div>

                  {families.map((fam) => {
                    const maxPower = fam.variants.flatMap(v => v.outputPowers).at(-1) ?? '—';
                    return (
                      <Link key={fam.wavelength}
                        href={`/products/${fam.wavelength}`}
                        className="wlt-row">
                        {/* Wavelength */}
                        <div className="wlt-wl">
                          <span className="wlt-dot" style={{ background: fam.color, boxShadow: `0 0 8px ${fam.color}66` }} />
                          <span className="wlt-nm" style={{ color: fam.color }}>{fam.wavelength}</span>
                          <span className="wlt-unit">nm</span>
                        </div>

                        {/* Series name + tagline */}
                        <div className="wlt-info">
                          <span className="wlt-series">{fam.seriesName}</span>
                          <span className="wlt-tagline">{fam.tagline.replace(/^\d+ nm [A-Za-z-]+ CW /, '')}</span>
                        </div>

                        {/* Laser type */}
                        <div className="wlt-type wlt-hide-sm">
                          {fam.laserSource} Laser
                        </div>

                        {/* Variant chips */}
                        <div className="wlt-variants wlt-hide-sm">
                          {fam.variants.map(v => (
                            <span key={v.id} className="variant-chip"
                              style={{ background: fam.colorLight, borderColor: fam.colorBorder, color: fam.color }}>
                              {v.partNumber.split('-').slice(2).join('-') || 'SM'}
                            </span>
                          ))}
                        </div>

                        {/* Highest power option */}
                        <div className="wlt-power wlt-hide-md">
                          <span className="power-chip">up to {maxPower}</span>
                        </div>

                        {/* Arrow */}
                        <div className="wlt-arrow">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                          </svg>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="more-coming">
            <span>More product families coming soon —</span>
            <Link href="/#contact">contact us about pulsed lasers, laser modules &amp; optical systems →</Link>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
