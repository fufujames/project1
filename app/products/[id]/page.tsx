import Link from 'next/link';
import { notFound } from 'next/navigation';
import Nav from '../../../components/Nav';
import Footer from '../../../components/Footer';
import VariantConfigurator from '../../../components/VariantConfigurator';
import ProductImage from '../../../components/ProductImage';
import { catalogue } from '../../../data/cwLasers';

interface Props { params: { id: string } }

export async function generateStaticParams() {
  return catalogue.map((f) => ({ id: String(f.wavelength) }));
}

export async function generateMetadata({ params }: Props) {
  const fam = catalogue.find((f) => String(f.wavelength) === params.id);
  if (!fam) return {};
  return { title: `${fam.seriesName} — AIMPEAK Photonics`, description: fam.tagline };
}

export default function LaserFamilyPage({ params }: Props) {
  const fam = catalogue.find((f) => String(f.wavelength) === params.id);
  if (!fam) notFound();

  // Common spec rows for the 2-col table (static, server-rendered)
  const specRows = [
    { label: 'Laser Type',           value: `${fam.laserSource} Laser` },
    ...(fam.commonSpecs.linewidth
      ? [{ label: 'Linewidth', value: fam.commonSpecs.linewidth }]
      : []),
    { label: 'Polarisation',         value: fam.commonSpecs.polarisation },
    { label: 'Beam Diameter',        value: fam.commonSpecs.beamDiameter },
    { label: 'Start-Up Time',        value: fam.commonSpecs.warmUpTime },
    { label: 'Operating Temp.',      value: fam.commonSpecs.operatingTemp },
    { label: 'Modulation',           value: fam.commonSpecs.modulation },
    { label: 'Interface',            value: fam.commonSpecs.interface },
    { label: 'Dimensions (mm)',      value: fam.commonSpecs.dimensions },
    { label: 'Power Supply',         value: fam.commonSpecs.powerSupply },
  ];
  const half = Math.ceil(specRows.length / 2);
  const leftCol = specRows.slice(0, half);
  const rightCol = specRows.slice(half);

  return (
    <>
      <Nav />

      {/* ── PAGE HERO ── */}
      <div className="page-hero" style={{ borderBottom: `3px solid ${fam.color}` }}>
        <div className="page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link><span className="bc-sep">›</span>
            <Link href="/products">Products</Link><span className="bc-sep">›</span>
            <Link href={`/products#region-${fam.region.replace(/\s+/g, '-')}`}>{fam.region}</Link>
            <span className="bc-sep">›</span>
            <span style={{ color: fam.color }}>{fam.seriesName}</span>
          </div>

          {/* Outer wrapper: existing content left, optional photo right */}
          <div className="detail-hero-outer">
            <div className="detail-hero-row">
              {/* Wavelength circle */}
              <div className="wl-visual">
                <div className="wl-circle" style={{
                  background: `radial-gradient(circle, ${fam.color}22 0%, ${fam.color}06 65%, transparent 100%)`,
                  border: `2px solid ${fam.colorBorder}`,
                }}>
                  <div className="wl-inner">
                    <span className="wl-number" style={{ color: fam.color }}>{fam.wavelength}</span>
                    <span className="wl-unit">nm</span>
                  </div>
                </div>
              </div>

              {/* Title block */}
              <div className="detail-title-block">
                <div className="detail-badges">
                  <span className="detail-part">{fam.region}</span>
                </div>
                <h1 className="detail-title">{fam.seriesName}</h1>
                <p className="detail-tagline">{fam.tagline}</p>
                <p className="detail-desc">{fam.features[0]}</p>
                <div className="detail-meta-row">
                  <span className="detail-meta-item">
                    <span className="detail-meta-num" style={{ color: fam.color }}>{fam.variants.length}</span> variants available
                  </span>
                  <span className="detail-meta-sep">·</span>
                  <span className="detail-meta-item">
                    Up to <span className="detail-meta-num" style={{ color: fam.color }}>
                      {(fam.variants.find(v => v.grade === 'std') ?? fam.variants[0]).outputPowers.at(-1)}
                    </span> output power
                  </span>
                </div>
              </div>
            </div>

            {/* Product photo — right side, only shown when image exists */}
            <ProductImage
              wavelength={fam.wavelength}
              seriesName={fam.seriesName}
              color={fam.color}
              colorBorder={fam.colorBorder}
            />
          </div>
        </div>
      </div>

      <main className="page-main">
        <div className="page-inner detail-layout">

          {/* ── LEFT: Interactive configurator ── */}
          <div className="detail-left">
            <div className="detail-left-label">Configure your order</div>
            <VariantConfigurator family={fam} />
          </div>

          {/* ── RIGHT: Static info ── */}
          <div className="detail-right">

            {/* Common Specifications */}
            <section className="spec-section">
              <div className="spec-section-hdr">
                <h2 className="spec-section-title">Common Specifications</h2>
              </div>
              <div className="spec-table-wrap">
                <table className="spec-2col-table">
                  <tbody>
                    {Array.from({ length: Math.max(leftCol.length, rightCol.length) }).map((_, i) => {
                      const l = leftCol[i], r = rightCol[i];
                      return (
                        <tr key={i}>
                          {l ? <><td className="st-label">{l.label}:</td><td className="st-value">{l.value}</td></> : <><td /><td /></>}
                          <td className="st-divider" />
                          {r ? <><td className="st-label">{r.label}:</td><td className="st-value">{r.value}</td></> : <><td /><td /></>}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Key Features */}
            <section className="features-section">
              <h2 className="sec-h2">Key Features</h2>
              <ul className="feature-list">
                {fam.features.map((feat, i) => (
                  <li key={i}>
                    <span className="feat-dot" style={{ background: fam.color }} />
                    {feat}
                  </li>
                ))}
              </ul>
            </section>

            {/* Applications */}
            <section className="app-tags-section">
              <h2 className="sec-h2">Typical Applications</h2>
              <div className="app-tag-grid">
                {fam.applications.map((a) => (
                  <span key={a} className="app-tag-chip-lg" style={{ borderColor: fam.colorBorder }}>{a}</span>
                ))}
              </div>
            </section>

            {/* Custom config CTA */}
            <div className="detail-bottom-cta">
              <div className="detail-bottom-cta-text">
                <h3>Need a custom configuration?</h3>
                <p>OEM integration, custom power levels, and fibre-coupled variants available on request.</p>
              </div>
              <div className="detail-ctas">
                <Link href="/contact" className="btn-detail-quote">Get in Touch →</Link>
              </div>
            </div>

          </div>
        </div>

        {/* Back link */}
        <div className="page-inner" style={{ paddingTop: 0, paddingBottom: 40 }}>
          <Link href="/products" className="back-link">← Back to all products</Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
