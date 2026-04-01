import Link from 'next/link';

const apps = [
  {
    id: 'life-sciences',
    title: 'Life Sciences & Biophotonics',
    desc: 'Flow cytometry, confocal microscopy, DNA sequencing, cell sorting, and clinical diagnostics.',
    placeholder: '🔬',
    placeholderBg: '#e8f4fb',
    tags: ['Flow Cytometry', 'Confocal Microscopy', 'DNA Sequencing'],
  },
  {
    id: 'spectroscopy-sensing',
    title: 'Spectroscopy, Sensing & Imaging',
    desc: 'Raman spectroscopy, fluorescence sensing, NIR tissue imaging, and optical coherence tomography.',
    placeholder: '💡',
    placeholderBg: '#eafaf0',
    tags: ['Raman Spectroscopy', 'Fluorescence Sensing', 'NIR Imaging'],
  },
  {
    id: 'precision-measurement',
    title: 'Precision Measurement & Metrology',
    desc: 'Interferometry, holography, LIDAR, wavefront measurement, and quantum sensing.',
    placeholder: '📐',
    placeholderBg: '#fdf9ec',
    tags: ['Interferometry', 'Holography', 'Quantum Sensing'],
  },
  {
    id: 'industrial-oem',
    title: 'Industrial & OEM Integration',
    desc: 'Semiconductor inspection, laser marking, machine vision, and OEM instrument manufacturing.',
    placeholder: '⚙️',
    placeholderBg: '#fef3eb',
    tags: ['Semiconductor Inspection', 'Machine Vision', 'OEM Integration'],
  },
];

export default function ApplicationsPreview() {
  return (
    <section id="applications" className="section apps-preview-section">
      <div className="section-inner">

        <div className="preview-section-head">
          <div>
            <span className="section-label">Use Cases</span>
            <h2 className="section-title">Applications</h2>
            <p className="section-sub">
              Powering precision instruments across life sciences, analytical sensing, metrology, and industrial production.
            </p>
          </div>
          <Link href="/applications" className="view-all-link">
            View all application notes →
          </Link>
        </div>

        <div className="apps-preview-grid">
          {apps.map((app, i) => (
            <Link
              key={app.id}
              href={`/applications#${app.id}`}
              className={`app-preview-card rv rv-delay-${(i % 3) + 1}`}
            >
              <div className="apc-img" style={{ background: app.placeholderBg }}>
                <span style={{ fontSize: '3rem' }}>{app.placeholder}</span>
              </div>
              <div className="apc-body">
                <h3 className="apc-title">{app.title}</h3>
                <p className="apc-desc">{app.desc}</p>
                <div className="apc-tags">
                  {app.tags.map((t) => (
                    <span key={t} className="apc-tag">{t}</span>
                  ))}
                </div>
                <span className="apc-learn">Read application note →</span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
