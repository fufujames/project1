import { cwLasers } from '../data/cwLasers';
import LaserCard from './LaserCard';

export default function Products() {
  return (
    <section id="products" className="section products-section">
      <div className="section-inner">

        {/* Section heading */}
        <div className="section-head">
          <span className="section-label">Product Line</span>
          <h2 className="section-title">Our Products</h2>
          <p className="section-sub">
            Precision laser systems engineered for the most demanding scientific,
            medical, and industrial applications.
          </p>
        </div>

        {/* CW Semiconductor Lasers sub-group */}
        <div className="product-group">
          <div className="product-group-header">
            <div className="product-group-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            </div>
            <div>
              <h3 className="product-group-title">CW Semiconductor Lasers</h3>
              <p className="product-group-sub">
                Continuous-wave diode and OPSL sources from 405 – 635 nm. All models feature
                active power stabilisation, TTL/analogue modulation, and USB control.
              </p>
            </div>
          </div>

          <div className="laser-grid">
            {cwLasers.map((laser, i) => (
              <LaserCard key={laser.id} laser={laser} />
            ))}
          </div>
        </div>

        {/* Coming soon band */}
        <div className="more-coming">
          <span>More product families coming soon —</span>
          <a href="#contact">contact us about pulsed lasers, laser modules &amp; optical systems →</a>
        </div>

      </div>
    </section>
  );
}
