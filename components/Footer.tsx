import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-inner">

        {/* Brand */}
        <div className="footer-brand">
          <div className="logo">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <div className="logo-text">
              <span className="logo-name">AIMPEAK</span>
            </div>
          </div>
          <p>
            Precision CW semiconductor lasers and photonics instruments for
            scientific, medical, and industrial applications.
          </p>
        </div>

        {/* Products */}
        <div className="footer-col">
          <h4>Products</h4>
          <ul>
            <li><Link href="/products">Semiconductor Lasers</Link></li>
            <li><Link href="/coming-soon?product=laser-modules">Laser Modules</Link></li>
            <li><Link href="/coming-soon?product=power-meters">Power Meters</Link></li>
            <li><Link href="/coming-soon?product=spectrometers">Spectrometers</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/applications">Applications</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Downloads</a></li>
            <li><a href="#">Documentation</a></li>
            <li><a href="#">Technical Support</a></li>
            <li><a href="#">Warranty</a></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 AIMPEAK Photonics. All rights reserved.
      </div>
    </footer>
  );
}
