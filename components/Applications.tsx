const apps = [
  {
    id: 'medical',
    title: 'Medical & Life Sciences',
    desc: 'Flow cytometry, DNA sequencing, and diagnostic imaging',
    // Replace with your actual image: /images/app-medical.jpg
    img: null,
    placeholder: '🔬',
    placeholderBg: '#f0ece8',
    href: '#contact',
  },
  {
    id: 'industrial',
    title: 'Industrial Manufacturing',
    desc: 'Material processing, quality control, and metrology',
    img: null,
    placeholder: '⚙️',
    placeholderBg: '#e8ecf0',
    href: '#contact',
  },
  {
    id: 'research',
    title: 'Research & Development',
    desc: 'Spectroscopy, microscopy, and quantum optics',
    img: null,
    placeholder: '⚗️',
    placeholderBg: '#e8eaf0',
    href: '#contact',
  },
];

export default function Applications() {
  return (
    <section id="applications" className="section apps-section">
      <div className="section-inner">
        <div className="section-head">
          <h2 className="section-title">Applications</h2>
          <p className="section-sub">Powering innovation across multiple industries</p>
        </div>

        <div className="apps-grid">
          {apps.map((app, i) => (
            <div key={app.id} className={`app-card rv rv-delay-${i + 1}`}>
              {/* Image area — swap img: null for img: '/images/app-medical.jpg' etc. */}
              <div
                className="app-card-img-placeholder"
                style={{ background: app.placeholderBg, height: '200px' }}
              >
                <span style={{ fontSize: '3.5rem' }}>{app.placeholder}</span>
              </div>

              <div className="app-card-body">
                <h3>{app.title}</h3>
                <p>{app.desc}</p>
                <a href={app.href} className="app-learn-more">
                  Learn more →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
