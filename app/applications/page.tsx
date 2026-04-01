import Link from 'next/link';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';

export const metadata = {
  title: 'Applications — AIMPEAK Photonics',
  description: 'Application notes for Life Sciences, Spectroscopy & Sensing, Precision Measurement, and Industrial & OEM integration.',
};

const applications = [

  // ── 1. Life Sciences & Biophotonics ──────────────────────────────────────
  {
    id: 'life-sciences',
    label: 'Life Sciences & Biophotonics',
    title: 'Life Sciences & Biophotonics',
    subtitle: 'From single-cell analysis to high-throughput clinical diagnostics',
    color: '#22c9ff',
    colorLight: 'rgba(34,201,255,0.08)',
    colorBorder: 'rgba(34,201,255,0.25)',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18"/>
      </svg>
    ),
    intro: 'Life science instrumentation demands laser sources where wavelength accuracy, low intensity noise, and long-term power stability translate directly into measurement reproducibility and assay sensitivity. AIMPEAK CW lasers underpin flow cytometers, confocal microscopes, sequencing platforms, and clinical diagnostic instruments operating in regulated laboratory and hospital environments.',
    sections: [
      {
        title: 'Flow Cytometry',
        body: 'Flow cytometers interrogate cells in a microfluidic stream using tightly focused laser beams. Each fluorescent label requires a specific excitation wavelength — 405 nm for BV421 and Pacific Blue, 488 nm for FITC and GFP, 532/561 nm for PE and mCherry, and 635 nm for APC and Cy5. AIMPEAK multimode diode variants provide the high output powers needed for robust excitation at high cell throughputs, while low-noise variants reduce shot-noise-limited background and improve sensitivity for dim populations.',
        wavelengths: ['405 nm', '488 nm', '532 nm', '561 nm', '635 nm'],
      },
      {
        title: 'Confocal & Fluorescence Microscopy',
        body: 'Confocal laser scanning microscopes require diffraction-limited spot sizes, demanding TEM₀₀ beam quality (M² < 1.2), excellent pointing stability, and amplitude noise below 1% RMS. AIMPEAK Pro-series variants at 473, 488, 532, and 561 nm cover excitation of CFP, GFP, mCherry, and a broad range of Alexa Fluor dyes, with < 1 mm beam diameter and > 100:1 polarisation ratio for efficient coupling into the microscope optical train.',
        wavelengths: ['473 nm', '488 nm', '532 nm', '561 nm'],
      },
      {
        title: 'DNA Sequencing & Genomics',
        body: 'Next-generation sequencing platforms use fluorescently labelled nucleotides excited by 405, 488, or 532 nm lasers as DNA strands are synthesised or translocated. Any laser power fluctuation translates directly into base-calling errors, making amplitude noise the critical specification. AIMPEAK low-noise and Pro variants, rated < 1% RMS across 20 Hz – 20 MHz, are purpose-specified for this application.',
        wavelengths: ['405 nm', '488 nm', '520 nm', '532 nm'],
      },
      {
        title: 'Medical Diagnostics & Laser Treatment',
        body: 'Clinical haematology analysers, ophthalmic imaging systems, and dermatology treatment instruments demand continuous-duty laser sources with minimal maintenance and consistent output over multi-year service lifetimes. AIMPEAK all-solid-state DPSS and diode sources maintain < 1% RMS power stability across the full 10–35 °C operating range, with no consumables and no periodic realignment.',
        wavelengths: ['532 nm', '561 nm', '589 nm', '635 nm', '785 nm', '808 nm'],
      },
      {
        title: 'Cell Sorting & Single-Cell Analysis',
        body: 'Fluorescence-activated cell sorting (FACS) and single-cell RNA sequencing instruments use multiple laser lines simultaneously. AIMPEAK lasers across 405–785 nm provide the spectral coverage needed for multi-parameter panels, with standardised RS-232 control and TTL modulation enabling synchronisation with sort electronics and detection systems.',
        wavelengths: ['405 nm', '488 nm', '532 nm', '561 nm', '635 nm', '785 nm'],
      },
    ],
    products: [
      { wl: 405, label: '405 nm — Violet Diode' },
      { wl: 473, label: '473 nm — Blue DPSS' },
      { wl: 488, label: '488 nm — Blue Diode/DPSS' },
      { wl: 520, label: '520 nm — Green Diode' },
      { wl: 532, label: '532 nm — Green DPSS' },
      { wl: 561, label: '561 nm — Yellow-Green DPSS' },
      { wl: 589, label: '589 nm — Yellow DPSS' },
      { wl: 635, label: '635 nm — Red Diode' },
      { wl: 785, label: '785 nm — NIR Diode' },
      { wl: 808, label: '808 nm — NIR Diode' },
    ],
  },

  // ── 2. Spectroscopy, Sensing & Imaging ────────────────────────────────────
  {
    id: 'spectroscopy-sensing',
    label: 'Spectroscopy, Sensing & Imaging',
    title: 'Spectroscopy, Sensing & Imaging',
    subtitle: 'Precision laser sources for detection, identification, and characterisation',
    color: '#4ade80',
    colorLight: 'rgba(74,222,128,0.08)',
    colorBorder: 'rgba(74,222,128,0.25)',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h2m16 0h2M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
        <circle cx="12" cy="12" r="4"/>
      </svg>
    ),
    intro: 'Spectroscopy and optical sensing instruments rely on laser wavelength stability, narrow linewidth, and low noise to achieve the detection limits and identification accuracy required in pharmaceutical analysis, environmental monitoring, food safety, and chemical research. AIMPEAK DPSS and diode sources across 405–1064 nm are selected for their combination of spectral purity, output stability, and long operational lifetime.',
    sections: [
      {
        title: 'Raman Spectroscopy',
        body: 'Raman spectroscopy requires laser sources with minimal frequency jitter, narrow linewidth, and stable output power to ensure repeatable spectral acquisition. The 532 nm and 785 nm wavelengths are the most widely used — 532 nm for high-sensitivity visible Raman with good detector quantum efficiency, 785 nm for NIR Raman where fluorescence interference is minimised. AIMPEAK DPSS Pro variants at 532 nm and diode Pro variants at 785 nm deliver < 1% RMS amplitude noise with TEM₀₀ output for efficient coupling into spectrometer slits and Raman probes.',
        wavelengths: ['473 nm', '532 nm', '561 nm', '785 nm', '1064 nm'],
      },
      {
        title: 'Fluorescence & Absorption Spectroscopy',
        body: 'Fluorescence excitation spectroscopy across UV-visible wavelengths uses AIMPEAK violet and blue diode sources (405, 445, 473, 488 nm) for dye and label excitation, with green and yellow DPSS sources (532, 561, 589 nm) covering longer-wavelength fluorophores. Amplitude noise below 1% RMS is essential for accurate fluorescence quantification, particularly in trace analyte detection where signal levels are low.',
        wavelengths: ['405 nm', '445 nm', '473 nm', '488 nm', '532 nm', '561 nm', '589 nm'],
      },
      {
        title: 'NIR & Tissue Spectroscopy',
        body: 'Near-infrared spectroscopy in the 785–1064 nm range is widely used for non-invasive tissue characterisation, pharmaceutical blend analysis, and agricultural quality monitoring. AIMPEAK 785 nm and 808 nm diode sources provide high multimode output power for broad-area illumination, while the 1064 nm DPSS range offers narrow-linewidth TEM₀₀ output for fibre-coupled diffuse reflectance spectroscopy.',
        wavelengths: ['785 nm', '808 nm', '1064 nm'],
      },
      {
        title: 'Optical Coherence Tomography & Imaging',
        body: 'OCT and structured illumination imaging systems require laser sources with long coherence length, stable power, and low phase noise. AIMPEAK DPSS sources at 532 nm and 1064 nm provide narrow spectral linewidth and TEM₀₀ beam quality suited for fibre-based OCT systems and widefield laser illumination in microscopy and endoscopy instruments.',
        wavelengths: ['532 nm', '561 nm', '785 nm', '1064 nm'],
      },
    ],
    products: [
      { wl: 405, label: '405 nm — Violet Diode' },
      { wl: 473, label: '473 nm — Blue DPSS' },
      { wl: 488, label: '488 nm — Blue Diode/DPSS' },
      { wl: 532, label: '532 nm — Green DPSS' },
      { wl: 561, label: '561 nm — Yellow-Green DPSS' },
      { wl: 589, label: '589 nm — Yellow DPSS' },
      { wl: 785, label: '785 nm — NIR Diode' },
      { wl: 808, label: '808 nm — NIR Diode' },
      { wl: 1064, label: '1064 nm — IR DPSS' },
    ],
  },

  // ── 3. Precision Measurement & Metrology ─────────────────────────────────
  {
    id: 'precision-measurement',
    label: 'Precision Measurement & Metrology',
    title: 'Precision Measurement & Metrology',
    subtitle: 'High-coherence laser sources for interferometry, LIDAR, and quantum sensing',
    color: '#fbbf24',
    colorLight: 'rgba(251,191,36,0.08)',
    colorBorder: 'rgba(251,191,36,0.25)',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/>
      </svg>
    ),
    intro: 'Precision measurement and metrology applications set the most demanding requirements on laser coherence, linewidth, power stability, and polarisation purity. AIMPEAK DPSS Pro-series sources, with TEM₀₀ beam quality (M² < 1.2), amplitude noise < 1% RMS, and polarisation ratios exceeding 100:1, are the enabling components in interferometers, holographic systems, LIDAR instruments, and quantum sensing platforms.',
    sections: [
      {
        title: 'Interferometry & Wavefront Measurement',
        body: 'Laser interferometers for surface profiling, distance measurement, and wavefront characterisation require high spatial coherence and excellent long-term frequency stability. AIMPEAK DPSS Pro variants at 532 nm and 561 nm provide TEM₀₀ output with M² < 1.2 and amplitude noise < 1% RMS — meeting the coherence and stability requirements of Fizeau, Twyman–Green, and Mach–Zehnder interferometers used in optical fabrication and metrology.',
        wavelengths: ['532 nm', '561 nm', '589 nm', '1064 nm'],
      },
      {
        title: 'Holography',
        body: 'Holographic recording requires a laser with coherence length exceeding the optical path difference in the recording geometry — typically several metres for large-format holograms. AIMPEAK DPSS sources at 532 nm and 561 nm deliver the narrow spectral linewidth and high polarisation purity needed for high-contrast interference fringe formation, while stable output power prevents exposure variation across long recording sessions.',
        wavelengths: ['473 nm', '532 nm', '561 nm', '589 nm'],
      },
      {
        title: 'LIDAR & Optical Distance Measurement',
        body: 'Continuous-wave LIDAR systems for distance measurement, velocity profiling, and atmospheric sensing use the 1064 nm DPSS range for its combination of high output power (up to 4 W), narrow linewidth, and eye-safe adjacent wavelength flexibility. DC–30 kHz modulation enables frequency-modulated continuous-wave (FMCW) ranging with centimetre-level resolution.',
        wavelengths: ['785 nm', '1064 nm'],
      },
      {
        title: 'Quantum Sensing & Atom Optics',
        body: 'Cold atom trapping, atomic clocks, and quantum key distribution experiments demand laser sources with exceptional frequency stability, ultra-low noise, and precise wavelength control. AIMPEAK Pro-series sources at 532 nm (optical trap pump), 589 nm (sodium D-line), and 1064 nm (Nd:YAG equivalent for dipole traps) provide the combination of TEM₀₀ beam quality, narrow linewidth, and amplitude noise < 1% RMS required for quantum optics experiments.',
        wavelengths: ['532 nm', '561 nm', '589 nm', '1064 nm'],
      },
    ],
    products: [
      { wl: 473, label: '473 nm — Blue DPSS' },
      { wl: 532, label: '532 nm — Green DPSS' },
      { wl: 561, label: '561 nm — Yellow-Green DPSS' },
      { wl: 589, label: '589 nm — Yellow DPSS' },
      { wl: 785, label: '785 nm — NIR Diode' },
      { wl: 1064, label: '1064 nm — IR DPSS' },
    ],
  },

  // ── 4. Industrial & OEM Integration ──────────────────────────────────────
  {
    id: 'industrial-oem',
    label: 'Industrial & OEM Integration',
    title: 'Industrial & OEM Integration',
    subtitle: 'Reliable, integration-ready laser sources for production and instrument manufacturing',
    color: '#fb923c',
    colorLight: 'rgba(251,146,60,0.08)',
    colorBorder: 'rgba(251,146,60,0.25)',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
    intro: 'Industrial and OEM applications demand laser sources that combine high output power with continuous-duty reliability, resistance to environmental variation, and straightforward system integration. AIMPEAK CW lasers are built for 24/7 production environments — with active power stabilisation maintaining < 1% RMS across the full operating temperature range, a compact single-enclosure design, and a standardised RS-232 and TTL/Analog interface that integrates directly with PLCs, FPGA controllers, and existing instrument firmware.',
    sections: [
      {
        title: 'Semiconductor & Electronics Inspection',
        body: 'Wafer, flat-panel display, and PCB inspection systems use 405 nm and 488 nm short-wavelength lasers to resolve sub-micron features through scattering and fluorescence contrast. TEM₀₀ beam quality (M² < 1.2) enables diffraction-limited imaging, and active power stabilisation ensures consistent detection threshold across long inspection runs. AIMPEAK Pro-series diode and DPSS variants at 405 nm and 488 nm are specified for integration into automated optical inspection (AOI) platforms operating continuously.',
        wavelengths: ['405 nm', '488 nm'],
      },
      {
        title: 'Laser Marking & Material Processing',
        body: 'High-power AIMPEAK 808 nm and 1064 nm CW sources deliver the output power and beam quality required for laser marking, engraving, surface treatment, and selective laser sintering of polymers. Multimode outputs up to 2500 mW (808 nm diode) and 4000 mW (1064 nm DPSS) provide consistent power density for reliable material modification, while active closed-loop control ensures mark-to-mark repeatability in production environments.',
        wavelengths: ['808 nm', '1064 nm'],
      },
      {
        title: 'Machine Vision, Alignment & Barcode Reading',
        body: 'AIMPEAK 635 nm and 785 nm diode sources power line generators, structured light projectors, and point-source illuminators for machine vision, laser alignment, and barcode reading systems. The compact 146 × 73 × 46.2 mm form factor integrates directly into OEM machine assemblies, and DC–30 kHz TTL modulation synchronises with camera triggers and conveyor timing systems without additional interface electronics.',
        wavelengths: ['635 nm', '785 nm', '808 nm'],
      },
      {
        title: 'OEM Instrument Integration',
        body: 'AIMPEAK lasers are designed from the outset for sub-component integration into OEM instruments. All variants share a common RS-232 command set and TTL/Analog modulation input, standardised mechanical footprint, and active thermal management — reducing integration engineering time and simplifying multi-unit production. Custom power levels, extended burn-in testing, wavelength screening, and application engineering support are available for volume OEM programmes.',
        wavelengths: ['405 nm', '473 nm', '488 nm', '532 nm', '561 nm', '635 nm', '785 nm', '808 nm', '1064 nm'],
      },
    ],
    products: [
      { wl: 405, label: '405 nm — Violet Diode' },
      { wl: 488, label: '488 nm — Blue Diode/DPSS' },
      { wl: 532, label: '532 nm — Green DPSS' },
      { wl: 635, label: '635 nm — Red Diode' },
      { wl: 785, label: '785 nm — NIR Diode' },
      { wl: 808, label: '808 nm — NIR Diode' },
      { wl: 1064, label: '1064 nm — IR DPSS' },
    ],
  },

];

export default function ApplicationsPage() {
  return (
    <>
      <Nav />

      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="bc-sep">›</span>
            <span>Applications</span>
          </div>
          <h1 className="page-title">Application Notes</h1>
          <p className="page-sub">
            Technical guides covering how AIMPEAK CW laser systems are deployed across
            life sciences, spectroscopy, precision measurement, and industrial applications.
          </p>
          <div className="app-jump-pills">
            {applications.map((app) => (
              <a key={app.id} href={`#${app.id}`} className="app-jump-pill"
                style={{ '--ac': app.color } as React.CSSProperties}>
                {app.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <main className="page-main">
        <div className="page-inner">

          {applications.map((app, ai) => (
            <section key={app.id} id={app.id} className="app-note-section"
              style={{ borderTop: ai > 0 ? '1px solid var(--border)' : 'none', paddingTop: ai > 0 ? 64 : 0 }}>

              <div className="app-note-header">
                <div className="app-note-icon"
                  style={{ background: app.colorLight, border: `1px solid ${app.colorBorder}`, color: app.color }}>
                  {app.icon}
                </div>
                <div>
                  <span className="app-note-label" style={{ color: app.color }}>{app.label}</span>
                  <h2 className="app-note-title">{app.title}</h2>
                  <p className="app-note-subtitle">{app.subtitle}</p>
                </div>
              </div>

              <p className="app-note-intro">{app.intro}</p>

              <div className="app-note-sections">
                {app.sections.map((sec, si) => (
                  <div key={si} className="app-note-subsection">
                    <div className="ans-accent" style={{ background: app.color }} />
                    <div className="ans-body">
                      <h3 className="ans-title">{sec.title}</h3>
                      <p className="ans-text">{sec.body}</p>
                      <div className="ans-wavelengths">
                        {sec.wavelengths.map((wl) => (
                          <span key={wl} className="ans-wl-chip"
                            style={{ borderColor: app.colorBorder, color: app.color }}>
                            {wl}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="app-note-products">
                <div className="anp-label">Relevant products</div>
                <div className="anp-chips">
                  {app.products.map((p) => (
                    <Link key={p.wl} href={`/products/${p.wl}`} className="anp-chip"
                      style={{ '--ac': app.color, borderColor: app.colorBorder } as React.CSSProperties}>
                      {p.label} →
                    </Link>
                  ))}
                </div>
              </div>

            </section>
          ))}

          <div className="app-note-cta">
            <h3>Need application-specific guidance?</h3>
            <p>
              Our applications engineers can help you select the right wavelength, power level,
              and performance tier for your specific measurement or instrument.
            </p>
            <Link href="/contact" className="btn-detail-quote" style={{ display: 'inline-block' }}>
              Contact Applications Team →
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
