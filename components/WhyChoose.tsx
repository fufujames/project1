const cards = [
  {
    title: 'Precision-Grade Performance',
    desc: 'Active closed-loop power stabilisation maintains ±1% RMS output across the full 10–35 °C operating range. TEM₀₀ variants achieve M² < 1.2 with polarisation ratios exceeding 100:1 — meeting the most demanding requirements in spectroscopy, interferometry, and confocal microscopy.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00c8e0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    title: 'Two Architectures, One Platform',
    desc: 'Diode lasers deliver high-power multimode output up to 2500 mW with exceptional wall-plug efficiency for flow cytometry, medical imaging, and OEM integration. DPSS lasers produce narrow-linewidth coherent beams for holography, Raman spectroscopy, and precision single-mode applications. Both share a common control interface and compact enclosure.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00c8e0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    title: 'Built for Long-Term Reliability',
    desc: 'All-solid-state design with no consumables, no gas handling, and no periodic realignment delivers operational lifetimes exceeding 10,000 hours. DC–30 kHz TTL/Analog modulation and RS-232 control enable direct integration with laboratory instruments, PLCs, and OEM systems from day one.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00c8e0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

export default function WhyChoose() {
  return (
    <section id="why" className="section why-section">
      <div className="section-inner">
        <div className="section-head">
          <h2 className="section-title">Why Choose AIMPEAK</h2>
          <p className="section-sub">Precision photonics engineered for research, medical, and industrial demands</p>
        </div>
        <div className="why-grid">
          {cards.map((card, i) => (
            <div key={card.title} className={`why-card rv rv-delay-${i + 1}`}>
              <div className="why-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
