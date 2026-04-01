import Link from 'next/link';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-eyebrow">Precision Photonics Instrumentation</div>

        <h1 className="hero-title">
          <span style={{ fontWeight: 300, color: 'rgba(255,255,255,0.85)' }}>Where Photons</span>
          <em className="hero-title-accent">Meet Precision.</em>
        </h1>

        <p className="hero-sub">
          High-performance CW semiconductor laser systems — diode and DPSS — engineered for
          demanding research, medical diagnostics, and industrial applications.
        </p>

        <div className="hero-btns">
          <Link href="/products" className="btn-primary">
            Explore Products →
          </Link>
          <Link href="/applications" className="btn-secondary">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
            Application Notes
          </Link>
        </div>

        {/* Credibility stat bar */}
        <div className="hero-stats">
          <div className="hero-stat-item">
            <span className="hero-stat-num">12<span></span></span>
            <span className="hero-stat-label">Wavelengths</span>
          </div>
          <div className="hero-stat-sep" />
          <div className="hero-stat-item">
            <span className="hero-stat-num">405<span>–</span>1064<span style={{ fontSize: '1rem' }}> nm</span></span>
            <span className="hero-stat-label">Spectral Range</span>
          </div>
          <div className="hero-stat-sep" />
          <div className="hero-stat-item">
            <span className="hero-stat-num">±<span>1</span>%</span>
            <span className="hero-stat-label">Power Stability</span>
          </div>
          <div className="hero-stat-sep" />
          <div className="hero-stat-item">
            <span className="hero-stat-num">3</span>
            <span className="hero-stat-label">Performance Tiers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
