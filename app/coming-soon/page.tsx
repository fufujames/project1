import Link from 'next/link';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';

const products: Record<string, { name: string; desc: string; icon: string }> = {
  'laser-modules': {
    name: 'Laser Modules',
    desc: 'Compact, fibre-coupled and free-space laser modules optimised for OEM integration and system-level deployment.',
    icon: '🔦',
  },
  'power-meters': {
    name: 'Power Meters',
    desc: 'Precision optical power and energy measurement instruments covering UV to IR wavelengths for laboratory and production use.',
    icon: '⚡',
  },
  'spectrometers': {
    name: 'Spectrometers',
    desc: 'High-sensitivity spectrometers designed for Raman, fluorescence, and absorption spectroscopy across the visible and NIR range.',
    icon: '🌈',
  },
};

export default function ComingSoonPage({ searchParams }: { searchParams: { product?: string } }) {
  const key = searchParams.product ?? '';
  const product = products[key];

  return (
    <>
      <Nav />
      <main className="coming-soon-page">
        <div className="coming-soon-inner">

          <div className="cs-pulse">
            <div className="cs-pulse-ring" />
            <div className="cs-pulse-ring cs-pulse-ring-2" />
            <div className="cs-icon">{product?.icon ?? '🔬'}</div>
          </div>

          <div className="cs-label">Coming Soon</div>
          <h1 className="cs-title">{product?.name ?? 'New Product'}</h1>
          <p className="cs-desc">
            {product?.desc ?? 'This product is currently in development and will be available shortly.'}
          </p>

          <div className="cs-notify-box">
            <p className="cs-notify-text">
              Be the first to know when this product launches.
              Contact our team to register your interest or discuss your requirements.
            </p>
            <Link href="/contact" className="btn-primary">Contact Us →</Link>
          </div>

          <div className="cs-others">
            <div className="cs-others-label">Also coming soon</div>
            <div className="cs-others-chips">
              {Object.entries(products)
                .filter(([k]) => k !== key)
                .map(([k, p]) => (
                  <Link key={k} href={`/coming-soon?product=${k}`} className="cs-chip">
                    {p.icon} {p.name}
                  </Link>
                ))}
              <Link href="/products" className="cs-chip cs-chip-active">
                ✓ Semiconductor Lasers — Available Now
              </Link>
            </div>
          </div>

          <Link href="/products" className="cs-back">← Back to Products</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
