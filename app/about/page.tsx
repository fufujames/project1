import Link from 'next/link';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';

export const metadata = {
  title: 'About — AIMPEAK Photonics',
  description: 'Engineering excellence delivered. Deep-technology instrumentation for research, manufacturing, and discovery.',
};

const pillars = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
      </svg>
    ),
    title: 'Optics & Photonics',
    desc: 'Precision laser sources, beam delivery systems, and optical instruments designed to sub-nanometre tolerances.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18"/>
      </svg>
    ),
    title: 'Microfluidics',
    desc: 'Integrated fluidic architectures enabling precise sample handling, single-cell analysis, and lab-on-chip workflows.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 3l-4 4-4-4"/>
      </svg>
    ),
    title: 'Electronics',
    desc: 'Low-noise analogue and high-speed digital electronics delivering the signal integrity that precision measurement demands.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    title: 'AI-Driven Analytics',
    desc: 'Machine learning pipelines that turn raw instrument data into actionable insight — in real time, at scale.',
  },
];

const values = [
  { label: 'Rigorous Engineering', desc: 'Every specification is validated, every design is reviewed, every shipment is tested.' },
  { label: 'Agile Development', desc: 'We move fast from concept to prototype, iterating with customers through each stage.' },
  { label: 'Real-World Reliability', desc: 'Built for labs that run 24/7 — not just for the datasheet.' },
  { label: 'Long-Term Partnership', desc: 'We support instruments for years, not quarters, with calibration, software, and field service.' },
];

export default function AboutPage() {
  return (
    <>
      <Nav />

      {/* Hero banner */}
      <div className="page-hero about-hero">
        <div className="page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link><span className="bc-sep">›</span><span>About</span>
          </div>
          <h1 className="page-title">Engineering Excellence,<br />Delivered</h1>
          <p className="page-sub">
            Deep-technology instrumentation for research, manufacturing, and discovery.
          </p>
        </div>
      </div>

      <main className="page-main">
        <div className="page-inner">

          {/* Mission statement */}
          <section className="about-mission">
            <div className="about-mission-text">
              <p className="about-lead">
                We are a deep‑technology instrumentation company focused on building the tools
                that power modern research, manufacturing, and discovery.
              </p>
              <p className="about-body">
                Our team brings together experts in optics, microfluidics, electronics, and
                AI-driven analytics to push the boundaries of measurement and detection
                performance. We combine rigorous engineering with an agile development
                approach to deliver systems that are accurate, reliable, and built for
                real‑world use.
              </p>
              <Link href="/contact" className="btn-about-cta">Get in touch →</Link>
            </div>
            <div className="about-mission-stat-col">
              {[
                { value: '31+', label: 'Wavelengths offered' },
                { value: '90+', label: 'Product variants' },
                { value: '3',   label: 'Core technology domains' },
                { value: '24/7', label: 'Technical support' },
              ].map(s => (
                <div key={s.label} className="about-stat">
                  <span className="about-stat-val">{s.value}</span>
                  <span className="about-stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Technology pillars */}
          <section className="about-section">
            <div className="about-section-head">
              <span className="section-label">Expertise</span>
              <h2 className="about-h2">Our Technology Domains</h2>
            </div>
            <div className="about-pillars">
              {pillars.map((p) => (
                <div key={p.title} className="about-pillar rv">
                  <div className="ap-icon">{p.icon}</div>
                  <h3 className="ap-title">{p.title}</h3>
                  <p className="ap-desc">{p.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Values */}
          <section className="about-section">
            <div className="about-section-head">
              <span className="section-label">How We Work</span>
              <h2 className="about-h2">Our Engineering Principles</h2>
            </div>
            <div className="about-values">
              {values.map((v, i) => (
                <div key={v.label} className={`about-value rv rv-delay-${(i % 2) + 1}`}>
                  <div className="av-num">0{i + 1}</div>
                  <div>
                    <h3 className="av-title">{v.label}</h3>
                    <p className="av-desc">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA band */}
          <div className="about-cta-band">
            <div>
              <h3 className="about-cta-h">Ready to work together?</h3>
              <p className="about-cta-p">Explore our product line or reach out directly to our engineering team.</p>
            </div>
            <div className="about-cta-btns">
              <Link href="/products" className="btn-primary">Browse Products</Link>
              <Link href="/contact" className="btn-detail-quote">Contact Us →</Link>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
