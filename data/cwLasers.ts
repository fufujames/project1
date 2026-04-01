// ─────────────────────────────────────────────────────────────────────────────
// Precision Photonics — CW Laser Product Catalogue
//
// DATA STRUCTURE
// ──────────────
// catalogue: LaserFamily[]
//   Each LaserFamily = one wavelength (e.g. 488 nm)
//     ├─ wavelength, region, laserSource, color helpers
//     ├─ commonSpecs   — specs shared by ALL variants at this wavelength
//     ├─ features[]    — shared feature bullets
//     ├─ applications[]
//     └─ variants[]    — exactly 3 SKUs per wavelength
//          ├─ id            URL slug  (e.g. "488-dlce")
//          ├─ partNumber    (e.g. "DLCE-488")
//          ├─ datasheetFile (e.g. "DLCE-488.pdf")
//          ├─ beamMode      "TEM00" | "Near-TEM00" | "Multimode"
//          ├─ grade         "std" | "ln" | "pro"
//          ├─ outputPowers  string[]
//          ├─ powerStability string
//          ├─ beamQuality?  string   (optional)
//          ├─ linewidth?    string   (optional)
//          ├─ noiseSpec?    string   (optional)
//          └─ description   string
//
// PART NUMBER CONVENTION
// ──────────────────────
//   Format: {CODE}-{wavelength}   e.g. DLCE-488
//
//   Position 1 — Laser source:   D = Diode,  S = DPSS / Semiconductor
//   Position 2 — Spatial mode:   L = Single-mode (TEM₀₀),  M = Multimode / Near-TEM₀₀
//   Position 3 — Type:           C = Continuous wave
//   Position 4 — Grade:          E = Standard,  Z = Low Noise,  P = Pro / Premium
//
//   Examples:
//     DLCE-488  Diode, Single-mode, CW, Standard
//     DLCZ-488  Diode, Single-mode, CW, Low Noise
//     DLCP-488  Diode, Single-mode, CW, Pro
//     SLCE-532  DPSS,  Single-mode, CW, Standard
//     SMCZ-405  DPSS,  Multimode,   CW, Low Noise
//
// HOW TO ADD / EDIT
// ──────────────────
//   New wavelength → append a LaserFamily object to `catalogue` in nm order
//   New variant    → append to the `variants[]` array of the relevant family
//   New spec field → add to CommonSpecs or LaserVariant interfaces below
// ─────────────────────────────────────────────────────────────────────────────

export type SpectrumRegion =
  | 'Deep UV' | 'UV' | 'Violet' | 'Blue' | 'Green'
  | 'Yellow' | 'Red' | 'Near-IR' | 'IR';

export type BeamMode = 'TEM00' | 'Near-TEM00' | 'Multimode';
export type PerformanceGrade = 'std' | 'ln' | 'pro';

// ── Interfaces ────────────────────────────────────────────────────────────────
export interface CommonSpecs {
  laserType: string;
  linewidth?: string;
  polarisation: string;
  beamDiameter: string;
  warmUpTime: string;
  operatingTemp: string;
  modulation: string;
  interface: string;
  dimensions: string;
  powerSupply: string;
}

export interface LaserVariant {
  id: string;
  partNumber: string;
  datasheetFile: string;
  beamMode: BeamMode;
  grade: PerformanceGrade;
  badge?: string;
  outputPowers: string[];
  powerStability: string;
  beamQuality?: string;
  linewidth?: string;
  noiseSpec?: string;
  description: string;
  specOverrides?: Partial<CommonSpecs>; // per-variant overrides for commonSpecs fields
  applications?: string[];             // per-variant applications (overrides family-level list)
}

export interface LaserFamily {
  wavelength: number;
  laserSource: 'DPSS' | 'Diode' | 'Diode / DPSS';
  region: SpectrumRegion;
  color: string;
  colorLight: string;
  colorBorder: string;
  seriesName: string;
  tagline: string;
  commonSpecs: CommonSpecs;
  features: string[];
  applications: string[];
  variants: LaserVariant[];
}

// ── Colour map ────────────────────────────────────────────────────────────────
export function wavelengthColor(nm: number): { color: string; colorLight: string; colorBorder: string } {
  let color: string;
  if      (nm < 320)  color = '#a78bfa';   // Deep UV — bright violet
  else if (nm < 360)  color = '#8b5cf6';   // UV — violet
  else if (nm < 400)  color = '#7c3aed';   // UV — purple
  else if (nm < 420)  color = '#c084fc';   // Violet
  else if (nm < 450)  color = '#818cf8';   // Blue-violet
  else if (nm < 470)  color = '#6366f1';   // Blue-indigo
  else if (nm < 500)  color = '#22c9ff';   // Blue
  else if (nm < 530)  color = '#22c55e';   // Green
  else if (nm < 550)  color = '#4ade80';   // Yellow-green
  else if (nm < 570)  color = '#facc15';   // Yellow
  else if (nm < 590)  color = '#fb923c';   // Yellow-orange
  else if (nm < 620)  color = '#f97316';   // Orange
  else if (nm < 660)  color = '#f87171';   // Red
  else if (nm < 700)  color = '#ef4444';   // Deep red
  else if (nm < 800)  color = '#f87171';   // Near-IR — bright red for legibility
  else if (nm < 900)  color = '#fb923c';   // Near-IR — orange-red for legibility
  else if (nm < 1100) color = '#fbbf24';   // IR — amber for legibility
  else                color = '#a8a29e';   // Far IR — warm grey
  const r = parseInt(color.slice(1,3),16), g = parseInt(color.slice(3,5),16), b = parseInt(color.slice(5,7),16);
  return { color, colorLight: `rgba(${r},${g},${b},0.09)`, colorBorder: `rgba(${r},${g},${b},0.28)` };
}

// ── Label maps ────────────────────────────────────────────────────────────────
export const beamModeLabel: Record<BeamMode, string> = {
  'TEM00':      'TEM₀₀',
  'Near-TEM00': 'Near TEM₀₀',
  'Multimode':  'Multimode',
};

export const gradeLabel: Record<PerformanceGrade, string> = {
  'std': 'High Output Power Stability',
  'ln':  'High Output Power Stability, Low Noise',
  'pro': 'Pro / Premium',
};

export const gradeShort: Record<PerformanceGrade, string> = {
  'std': 'Standard',
  'ln':  'Low Noise',
  'pro': 'Pro',
};

// Backwards-compat aliases
export const modeLabel  = beamModeLabel as unknown as Record<string, string>;
export const noiseLabel = gradeLabel    as unknown as Record<string, string>;

// ── Helper ────────────────────────────────────────────────────────────────────
export function buildPartNumber(
  source: 'DPSS' | 'Diode' | 'Diode / DPSS',
  beamMode: BeamMode,
  grade: PerformanceGrade,
  wavelength: number
): string {
  const s = source.startsWith('DPSS') ? 'S' : 'D';
  const m = beamMode === 'Multimode' ? 'M' : 'L';
  const g = grade === 'std' ? 'E' : grade === 'ln' ? 'Z' : 'P';
  return `${s}${m}C${g}-${wavelength}`;
}

// ─────────────────────────────────────────────────────────────────────────────
// CATALOGUE
// ─────────────────────────────────────────────────────────────────────────────
export const catalogue: LaserFamily[] = [

  // ── 405 nm ── Diode ──────────────────────────────────────────────────────
  {
    wavelength: 405, region: 'Violet', ...wavelengthColor(405),
    laserSource: 'Diode',
    seriesName: '405 nm', tagline: '405 nm Violet CW Diode Laser',
    commonSpecs: {
      laserType: 'Diode',
      polarisation: '> 50:1 (100:1 optional)', beamDiameter: '< 3 mm at 1/e²', warmUpTime: '< 5 min',
      operatingTemp: '10 – 35 °C', modulation: 'DC – 10 kHz, TTL/Analog',
      interface: 'RS-232', dimensions: '143.5 × 73 × 46.2 mm', powerSupply: '100–240 VAC, 50/60 Hz',
    },
    features: [
      'Diode laser with active power stabilisation for consistent long-term output',
      'Standard and low-noise variants offer multimode high-power output up to 1000 mW',
      'Pro variant delivers TEM₀₀ beam with M² < 1.1 for precision applications',
      'Suitable for BV421 and Pacific Blue fluorophore panels in flow cytometry',
    ],
    applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
    variants: [
      { id: '405-dmce', partNumber: 'DMCE-405', datasheetFile: 'DMCE-405.pdf',
        beamMode: 'Multimode', grade: 'std',
        outputPowers: ['100 mW', '200 mW', '500 mW', '1000 mW'],
        powerStability: '< 1% RMS',
        description: 'Standard: high output power stability, multimode. Up to 1000 mW for flow cytometry, fluorescence imaging, and material processing.' },
      { id: '405-dmcz', partNumber: 'DMCZ-405', datasheetFile: 'DMCZ-405.pdf',
        beamMode: 'Multimode', grade: 'ln',
        outputPowers: ['100 mW', '200 mW', '500 mW', '1000 mW'],
        powerStability: '< 1% RMS',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        description: 'Low noise: high output power stability with reduced amplitude noise, multimode. For quantitative fluorescence and sensitive detection.' },
      { id: '405-dlcp', partNumber: 'DLCP-405', datasheetFile: 'DLCP-405.pdf',
        beamMode: 'TEM00', grade: 'pro', badge: 'Pro',
        outputPowers: ['10 mW', '20 mW', '30 mW'],
        powerStability: '< 1% RMS',
        beamQuality: 'M² < 1.1',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Scientific Measurement', 'Telecommunication', 'Spectroscopy'],
        specOverrides: {
          polarisation: '> 100:1',
          beamDiameter: '~ 1.0 mm at aperture (1/e²)',
          operatingTemp: '10 – 35 °C',
          dimensions: '146 × 58 × 45 mm',
        },
        description: 'Pro: TEM₀₀ beam with M² < 1.1, up to 30 mW. For scientific measurement, spectroscopy, and precision applications requiring highest beam quality.' },
    ],
  },

  // ── 445 nm ── Diode ──────────────────────────────────────────────────────
  {
    wavelength: 445, region: 'Blue', ...wavelengthColor(445),
    laserSource: 'Diode',
    seriesName: '445 nm', tagline: '445 nm Blue CW Diode Laser',
    commonSpecs: {
      laserType: 'Diode',
      polarisation: '> 100:1 linear', beamDiameter: '< 2.5 × 5.2 mm at aperture (1/e²)', warmUpTime: '< 5 min',
      operatingTemp: '10 – 35 °C', modulation: 'DC – 30 kHz, TTL/Analog',
      interface: 'RS-232', dimensions: '143.5 × 73 × 46.2 mm', powerSupply: '100–240 VAC, 50/60 Hz',
    },
    features: [
      'High-power blue diode with active power stabilisation for consistent long-term output',
      'Multimode output up to 500 mW for high-brightness illumination and RGB laser systems',
      'DC – 30 kHz TTL/Analog modulation for time-resolved applications',
      'Compact form factor — fits standard OEM laser mounts',
    ],
    applications: ['Scientific Research', 'Laser Pointing', 'Show & RGB Mixed Laser Systems'],
    variants: [
      { id: '445-dmce', partNumber: 'DMCE-445', datasheetFile: 'DMCE-445.pdf',
        beamMode: 'Multimode', grade: 'std',
        outputPowers: ['100 mW', '200 mW', '500 mW'],
        powerStability: '< 1% RMS',
        applications: ['Scientific Research', 'Laser Pointing', 'Show & RGB Mixed Laser Systems'],
        description: 'Standard: high output power stability, multimode. Up to 500 mW for scientific research, laser displays, and RGB systems.' },
      { id: '445-dmcz', partNumber: 'DMCZ-445', datasheetFile: 'DMCZ-445.pdf',
        beamMode: 'Multimode', grade: 'ln',
        outputPowers: ['100 mW', '200 mW', '500 mW'],
        powerStability: '< 1% RMS',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
        description: 'Low noise: high output power stability with reduced amplitude noise, multimode. For medical imaging, flow cytometry, and fluorescence microscopy.' },
    ],
  },

  // ── 473 nm ── DPSS ───────────────────────────────────────────────────────
  {
    wavelength: 473, region: 'Blue', ...wavelengthColor(473),
    laserSource: 'DPSS',
    seriesName: '473 nm', tagline: '473 nm Blue CW DPSS Laser',
    commonSpecs: {
      laserType: 'DPSS',
      polarisation: '> 100:1', beamDiameter: '< 1 mm at aperture (1/e²)', warmUpTime: '< 5 min',
      operatingTemp: '10 – 35 °C', modulation: 'DC – 30 kHz, TTL/Analog (optional)',
      interface: 'RS-232', dimensions: '142.5 × 60 × 50 mm', powerSupply: '100–240 VAC, 50/60 Hz',
    },
    features: [
      'All-solid-state DPSS 473 nm — TEM₀₀ beam with M² < 1.2 across all variants',
      'Compact unified housing (142.5 × 60 × 50 mm) for all three performance tiers',
      'Solid-state design — no alignment required, long operational lifetime',
    ],
    applications: ['Scientific Experiments', 'Medical Measurements', 'OEM Instruments', 'Spectroscopy', 'Fluorescence Microscopy', 'Flow Cytometry'],
    variants: [
      { id: '473-slce', partNumber: 'SLCE-473', datasheetFile: 'SLCE-473.pdf',
        beamMode: 'TEM00', grade: 'std',
        outputPowers: ['50 mW', '100 mW', '200 mW', '300 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.2',
        applications: ['Scientific Experiments', 'Medical Measurements', 'OEM Instruments', 'Spectroscopy', 'Fluorescence Microscopy', 'Flow Cytometry'],
        description: 'Standard: high output power stability, TEM₀₀ mode. 50–300 mW for scientific experiments, OEM instruments, and fluorescence microscopy.' },
      { id: '473-slcz', partNumber: 'SLCZ-473', datasheetFile: 'SLCZ-473.pdf',
        beamMode: 'TEM00', grade: 'ln',
        outputPowers: ['20 mW', '50 mW', '100 mW', '200 mW', '300 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.2',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Scientific Experiments', 'Medical Measurements', 'OEM Instruments', 'Spectroscopy', 'Fluorescence Microscopy', 'Flow Cytometry'],
        description: 'Low noise: high output power stability with reduced amplitude noise, TEM₀₀ mode. Up to 100 mW for sensitive spectroscopy, flow cytometry, and medical measurements.' },
      { id: '473-slcp', partNumber: 'SLCP-473', datasheetFile: 'SLCP-473.pdf',
        beamMode: 'TEM00', grade: 'pro', badge: 'Pro',
        outputPowers: ['20 mW', '50 mW', '100 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.2',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['DNA Sequencing', 'Flow Cytometry', 'Cell Sorting', 'Optical Instruments', 'Spectroscopy', 'Interferometry', 'Holography', 'Scientific Experiments'],
        description: 'Pro: TEM₀₀ beam with M² < 1.2, up to 100 mW. For DNA sequencing, interferometry, holography, and demanding scientific applications.' },
    ],
  },

  // ── 488 nm ── Diode / DPSS ───────────────────────────────────────────────
  {
    wavelength: 488, region: 'Blue', ...wavelengthColor(488),
    laserSource: 'Diode',
    seriesName: '488 nm', tagline: '488 nm Blue CW Diode Laser',
    commonSpecs: {
      laserType: 'Diode',
      polarisation: '> 50:1 (100:1 optional)', beamDiameter: '< 3 × 3 mm at aperture (1/e²)', warmUpTime: '< 5 min',
      operatingTemp: '10 – 35 °C', modulation: 'DC – 30 kHz, TTL/Analog',
      interface: 'RS-232', dimensions: '143.5 × 73 × 46.2 mm', powerSupply: '100–240 VAC, 50/60 Hz',
    },
    features: [
      'Industry-standard 488 nm — optimal excitation for FITC, GFP, and Alexa Fluor 488',
      'Three performance tiers: Standard, Low Noise, and Pro diode variants',
      'Active power stabilisation on all variants for consistent long-term output',
      'Compatible with Leica, Zeiss, Nikon, and Olympus confocal platforms',
    ],
    applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
    variants: [
      { id: '488-dmce', partNumber: 'DMCE-488', datasheetFile: 'DMCE-488.pdf',
        beamMode: 'Multimode', grade: 'std',
        outputPowers: ['100 mW', '200 mW', '500 mW', '1000 mW', '1500 mW'],
        powerStability: '< 1% RMS',
        applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
        description: 'Standard: high output power stability, multimode. Up to 1500 mW for flow cytometry, fluorescence imaging, and high-throughput screening.' },
      { id: '488-dmcz', partNumber: 'DMCZ-488', datasheetFile: 'DMCZ-488.pdf',
        beamMode: 'Multimode', grade: 'ln',
        outputPowers: ['100 mW', '200 mW', '500 mW', '1000 mW', '1500 mW'],
        powerStability: '< 1% RMS',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
        description: 'Low noise: high output power stability with reduced amplitude noise, multimode. For sensitive fluorescence detection and quantitative imaging.' },
      { id: '488-dlcp', partNumber: 'DLCP-488', datasheetFile: 'DLCP-488.pdf',
        beamMode: 'TEM00', grade: 'pro', badge: 'Pro',
        outputPowers: ['10 mW', '20 mW', '30 mW'],
        powerStability: '< 1% RMS',
        beamQuality: 'M² < 1.1',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Scientific Measurement', 'Telecommunication', 'Spectroscopy'],
        specOverrides: {
          polarisation: '> 100:1',
          beamDiameter: '< 1 mm at aperture (1/e²)',
          dimensions: '146 × 58 × 45 mm',
        },
        description: 'Pro: TEM₀₀ beam with M² < 1.1, up to 30 mW. For scientific measurement, spectroscopy, and precision single-mode applications.' },
    ],
  },

  // ── 520 nm ── Diode ──────────────────────────────────────────────────────
  {
    wavelength: 520, region: 'Green', ...wavelengthColor(520),
    laserSource: 'Diode',
    seriesName: '520 nm', tagline: '520 nm Green CW Diode Laser',
    commonSpecs: {
      laserType: 'Diode',
      polarisation: '> 100:1 linear', beamDiameter: '< 1 × 3 mm at aperture (1/e²)', warmUpTime: '< 5 min',
      operatingTemp: '10 – 35 °C', modulation: 'DC – 30 kHz, TTL/Analog',
      interface: 'RS-232', dimensions: '143.5 × 73 × 46.2 mm', powerSupply: '100–240 VAC, 50/60 Hz',
    },
    features: [
      'Direct green diode — no frequency doubling, compact and power-efficient',
      'Standard and low-noise variants deliver multimode output up to 800 mW',
      'Pro variant provides TEM₀₀ beam with M² < 1.1 for precision applications',
      'Reduced speckle compared to 532 nm DPSS for widefield imaging',
    ],
    applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
    variants: [
      { id: '520-dmce', partNumber: 'DMCE-520', datasheetFile: 'DMCE-520.pdf',
        beamMode: 'Multimode', grade: 'std',
        outputPowers: ['100 mW', '200 mW', '500 mW', '800 mW'],
        powerStability: '< 1% RMS',
        applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
        description: 'Standard: high output power stability, multimode. Up to 800 mW for flow cytometry, fluorescence imaging, and high-throughput screening.' },
      { id: '520-dmcz', partNumber: 'DMCZ-520', datasheetFile: 'DMCZ-520.pdf',
        beamMode: 'Multimode', grade: 'ln',
        outputPowers: ['100 mW', '200 mW', '500 mW', '800 mW'],
        powerStability: '< 1% RMS',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
        description: 'Low noise: high output power stability with reduced amplitude noise, multimode. For quantitative fluorescence and sensitive green-wavelength detection.' },
      { id: '520-dlcp', partNumber: 'DLCP-520', datasheetFile: 'DLCP-520.pdf',
        beamMode: 'TEM00', grade: 'pro', badge: 'Pro',
        outputPowers: ['10 mW', '20 mW', '50 mW'],
        powerStability: '< 1% RMS',
        beamQuality: 'M² < 1.1',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Scientific Measurement', 'Telecommunication', 'Spectroscopy'],
        specOverrides: {
          beamDiameter: '< 1 mm at aperture (1/e²)',
          operatingTemp: '25 ± 3 °C',
          dimensions: '146 × 58 × 45 mm',
        },
        description: 'Pro: TEM₀₀ beam with M² < 1.1, up to 50 mW. For scientific measurement, spectroscopy, and telecommunication applications requiring precision green output.' },
    ],
  },

  // ── 532 nm ── DPSS ───────────────────────────────────────────────────────
  {
    wavelength: 532, region: 'Green', ...wavelengthColor(532),
    laserSource: 'DPSS',
    seriesName: '532 nm', tagline: '532 nm Green CW DPSS Laser',
    commonSpecs: {
      laserType: 'DPSS',
      polarisation: '> 100:1', beamDiameter: '< 1 mm at aperture (1/e²)', warmUpTime: '< 5 min',
      operatingTemp: '10 – 35 °C', modulation: 'DC – 30 kHz, TTL/Analog',
      interface: 'RS-232', dimensions: '142.5 × 60 × 50 mm', powerSupply: '100–240 VAC, 50/60 Hz',
    },
    features: [
      'All-solid-state DPSS green — excellent TEM₀₀ beam quality, no alignment required',
      'TEM₀₀ output with M² < 1.2 and < 1 mm beam diameter across all variants',
      'Optimal excitation for TRITC, Cy3, Alexa Fluor 546, and green fluorescent proteins',
      'Three performance tiers from standard through pro for every application requirement',
    ],
    applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy', 'Scientific Experiments', 'Medical Diagnostics', 'Instrumentation', 'Spectroscopy'],
    variants: [
      { id: '532-slce', partNumber: 'SLCE-532', datasheetFile: 'SLCE-532.pdf',
        beamMode: 'TEM00', grade: 'std',
        outputPowers: ['50 mW', '100 mW', '200 mW', '500 mW', '1000 mW', '1500 mW'],
        powerStability: '< 1% RMS',
        beamQuality: 'M² < 1.2',
        applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy', 'Scientific Experiments', 'Medical Diagnostics', 'Instrumentation', 'Spectroscopy'],
        description: 'Standard: high output power stability, TEM₀₀ mode. Up to 500 mW for fluorescence microscopy, flow cytometry, and scientific instrumentation.' },
      { id: '532-slcz', partNumber: 'SLCZ-532', datasheetFile: 'SLCZ-532.pdf',
        beamMode: 'TEM00', grade: 'ln',
        outputPowers: ['50 mW', '100 mW', '200 mW', '500 mW', '1000 mW', '1500 mW'],
        powerStability: '< 1% RMS',
        beamQuality: 'M² < 1.2',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy', 'Scientific Experiments', 'Medical Diagnostics', 'Instrumentation', 'Spectroscopy'],
        description: 'Low noise: high output power stability with reduced amplitude noise, TEM₀₀ mode. For quantitative fluorescence, diagnostics, and sensitive spectroscopy.' },
      { id: '532-slcp', partNumber: 'SLCP-532', datasheetFile: 'SLCP-532.pdf',
        beamMode: 'TEM00', grade: 'pro', badge: 'Pro',
        outputPowers: ['50 mW', '100 mW', '200 mW', '300 mW'],
        powerStability: '< 1% RMS',
        beamQuality: 'M² < 1.2',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['DNA Sequencing', 'Flow Cytometry', 'Cell Sorting', 'Optical Instruments', 'Spectroscopy', 'Interferometry', 'Scientific Measurement', 'Holography'],
        description: 'Pro: TEM₀₀ beam with M² < 1.2, up to 300 mW. For DNA sequencing, interferometry, holography, and demanding scientific measurement applications.' },
    ],
  },

  // ── 561 nm ── DPSS ───────────────────────────────────────────────────────
  {
    wavelength: 561, region: 'Green', ...wavelengthColor(561),
    laserSource: 'DPSS',
    seriesName: '561 nm', tagline: '561 nm Yellow-Green CW DPSS Laser',
    commonSpecs: {
      laserType: 'DPSS',
      polarisation: '> 100:1', beamDiameter: '< 2 mm at aperture (1/e²)', warmUpTime: '< 5 min',
      operatingTemp: '10 – 35 °C', modulation: 'DC – 30 kHz, TTL/Analog',
      interface: 'RS-232', dimensions: '197 × 70 × 50 mm', powerSupply: '100–240 VAC, 50/60 Hz',
    },
    features: [
      'All-solid-state DPSS design — no alignment required',
      'TEM₀₀ output with M² < 1.5 (standard/LN) and M² < 1.2 (Pro) across all variants',
      'Three performance tiers from high-power standard through precision Pro',
    ],
    applications: ['Laser Medical Treatment', 'Scientific Experiments', 'Optical Instruments', 'Fluorescence Microscopy'],
    variants: [
      { id: '561-slce', partNumber: 'SLCE-561', datasheetFile: 'SLCE-561.pdf',
        beamMode: 'TEM00', grade: 'std',
        outputPowers: ['50 mW', '100 mW', '200 mW', '500 mW', '1000 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.5',
        applications: ['Laser Medical Treatment', 'Scientific Experiments', 'Optical Instruments', 'Fluorescence Microscopy'],
        description: 'Standard: high output power stability, TEM₀₀ mode. Up to 500 mW for fluorescence microscopy, laser medical treatment, and scientific instruments.' },
      { id: '561-slcz', partNumber: 'SLCZ-561', datasheetFile: 'SLCZ-561.pdf',
        beamMode: 'TEM00', grade: 'ln',
        outputPowers: ['50 mW', '100 mW', '200 mW', '500 mW', '1000 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.5',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Laser Medical Treatment', 'Scientific Experiments', 'Optical Instruments', 'Fluorescence Microscopy'],
        description: 'Low noise: high output power stability with reduced amplitude noise, TEM₀₀ mode. For quantitative fluorescence and sensitive optical instrument applications.' },
      { id: '561-slcp', partNumber: 'SLCP-561', datasheetFile: 'SLCP-561.pdf',
        beamMode: 'TEM00', grade: 'pro', badge: 'Pro',
        outputPowers: ['20 mW', '50 mW', '100 mW', '150 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.2',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['DNA Sequencing', 'Flow Cytometry', 'Cell Sorting', 'Optical Instruments', 'Spectroscopy', 'Interferometry', 'Scientific Measurement', 'Holography', 'Physics Experiments'],
        specOverrides: {
          dimensions: '207 × 70 × 50 mm',
        },
        description: 'Pro: TEM₀₀ beam with M² < 1.2, up to 150 mW. For DNA sequencing, interferometry, holography, and demanding physics experiments.' },
    ],
  },

  // ── 589 nm ── DPSS ───────────────────────────────────────────────────────
  {
    wavelength: 589, region: 'Yellow', ...wavelengthColor(589),
    laserSource: 'DPSS',
    seriesName: '589 nm', tagline: '589 nm Yellow CW DPSS Laser',
    commonSpecs: {
      laserType: 'DPSS',
      polarisation: '> 100:1', beamDiameter: '< 1 mm at aperture (1/e²)', warmUpTime: '< 5 min',
      operatingTemp: '10 – 35 °C', modulation: 'DC – 30 kHz, TTL/Analog',
      interface: 'RS-232', dimensions: '142.5 × 60 × 50 mm', powerSupply: '100–240 VAC, 50/60 Hz',
    },
    features: [
      'All-solid-state DPSS yellow laser — solid-state design, no consumables',
      'TEM₀₀ output with M² < 1.2 (standard/LN) and M² < 1.1 (Pro) across all variants',
      'Three performance tiers for scientific, diagnostic, and precision applications',
    ],
    applications: ['Scientific Experiments', 'Medical Diagnostics', 'Instrumentation', 'Spectroscopy'],
    variants: [
      { id: '589-slce', partNumber: 'SLCE-589', datasheetFile: 'SLCE-589.pdf',
        beamMode: 'TEM00', grade: 'std',
        outputPowers: ['50 mW', '100 mW', '200 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.2',
        applications: ['Scientific Experiments', 'Medical Diagnostics', 'Instrumentation', 'Spectroscopy'],
        description: 'Standard: high output power stability, TEM₀₀ mode. Up to 200 mW for scientific experiments, diagnostics, and instrumentation.' },
      { id: '589-slcz', partNumber: 'SLCZ-589', datasheetFile: 'SLCZ-589.pdf',
        beamMode: 'TEM00', grade: 'ln',
        outputPowers: ['50 mW', '100 mW', '200 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.2',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Scientific Experiments', 'Medical Diagnostics', 'Instrumentation', 'Spectroscopy'],
        description: 'Low noise: high output power stability with reduced amplitude noise, TEM₀₀ mode. For quantitative diagnostics and sensitive spectroscopy.' },
      { id: '589-slcp', partNumber: 'SLCP-589', datasheetFile: 'SLCP-589.pdf',
        beamMode: 'TEM00', grade: 'pro', badge: 'Pro',
        outputPowers: ['50 mW', '100 mW', '200 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.1',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['DNA Sequencing', 'Flow Cytometry', 'Cell Sorting', 'Optical Instruments', 'Spectroscopy', 'Interferometry', 'Scientific Measurement', 'Holography', 'Physics Experiments'],
        specOverrides: {
          beamDiameter: '< 2.5 mm at aperture (1/e²)',
          dimensions: '207 × 70 × 50 mm',
        },
        description: 'Pro: TEM₀₀ beam with M² < 1.1, up to 200 mW. For interferometry, holography, cell sorting, and demanding physics experiments.' },
    ],
  },

  // ── 635 nm ── Diode ──────────────────────────────────────────────────────
  {
    wavelength: 635, region: 'Red', ...wavelengthColor(635),
    laserSource: 'Diode',
    seriesName: '635 nm', tagline: '635 nm Red CW Diode Laser',
    commonSpecs: {
      laserType: 'Diode',
      polarisation: '> 100:1', beamDiameter: '~ 5 × 8 mm at aperture (1/e²)', warmUpTime: '< 5 min',
      operatingTemp: '10 – 35 °C', modulation: 'DC – 30 kHz, TTL/Analog',
      interface: 'RS-232', dimensions: '146 × 73 × 46.2 mm', powerSupply: '100–240 VAC, 50/60 Hz',
    },
    features: [
      'High-power red diode with active power stabilisation',
      'Standard and low-noise variants offer multimode output up to 1000 mW',
      'Pro variant delivers TEM₀₀ beam with M² < 1.1 for precision applications',
    ],
    applications: ['Scientific Measurement', 'Spectroscopy', 'Laser Lighting Show'],
    variants: [
      { id: '635-dmce', partNumber: 'DMCE-635', datasheetFile: 'DMCE-635.pdf',
        beamMode: 'Multimode', grade: 'std',
        outputPowers: ['100 mW', '200 mW', '500 mW', '1000 mW'],
        powerStability: '< 1% RMS',
        applications: ['Scientific Measurement', 'Spectroscopy', 'Laser Lighting Show'],
        description: 'Standard: high output power stability, multimode. Up to 1000 mW for scientific measurement, spectroscopy, and laser lighting.' },
      { id: '635-dmcz', partNumber: 'DMCZ-635', datasheetFile: 'DMCZ-635.pdf',
        beamMode: 'Multimode', grade: 'ln',
        outputPowers: ['100 mW', '200 mW', '500 mW', '1000 mW'],
        powerStability: '< 1% RMS',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
        description: 'Low noise: high output power stability with reduced amplitude noise, multimode. For medical imaging, flow cytometry, and fluorescence microscopy.' },
      { id: '635-dlcp', partNumber: 'DLCP-635', datasheetFile: 'DLCP-635.pdf',
        beamMode: 'TEM00', grade: 'pro', badge: 'Pro',
        outputPowers: ['20 mW', '50 mW', '100 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.1',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Scientific Measurement', 'Telecommunication', 'Spectroscopy'],
        specOverrides: {
          beamDiameter: '~ 1 mm at aperture (1/e²)',
          operatingTemp: '22 – 30 °C',
          dimensions: '146 × 58 × 45 mm',
        },
        description: 'Pro: TEM₀₀ beam with M² < 1.1, up to 100 mW. For scientific measurement, telecommunication, and precision spectroscopy.' },
    ],
  },

  // ── 785 nm ── Diode ──────────────────────────────────────────────────────
  {
    wavelength: 785, region: 'Near-IR', ...wavelengthColor(785),
    laserSource: 'Diode',
    seriesName: '785 nm', tagline: '785 nm NIR CW Diode Laser',
    commonSpecs: {
      laserType: 'Diode',
      polarisation: '> 100:1', beamDiameter: '~ 5 × 8 mm at aperture (1/e²)', warmUpTime: '< 5 min',
      operatingTemp: '10 – 35 °C', modulation: 'DC – 30 kHz, TTL/Analog',
      interface: 'RS-232', dimensions: '146 × 73 × 46.2 mm', powerSupply: '100–240 VAC, 50/60 Hz',
    },
    features: [
      'Gold-standard NIR wavelength for Raman excitation and medical imaging',
      'Standard and low-noise variants offer multimode output up to 2500 mW',
      'Pro variant delivers TEM₀₀ beam with M² < 1.1 for precision applications',
    ],
    applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
    variants: [
      { id: '785-dmce', partNumber: 'DMCE-785', datasheetFile: 'DMCE-785.pdf',
        beamMode: 'Multimode', grade: 'std',
        outputPowers: ['200 mW', '500 mW', '1000 mW', '2000 mW', '2500 mW'],
        powerStability: '< 1% RMS',
        applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
        description: 'Standard: high output power stability, multimode. Up to 2500 mW for medical imaging, flow cytometry, and high-power NIR applications.' },
      { id: '785-dmcz', partNumber: 'DMCZ-785', datasheetFile: 'DMCZ-785.pdf',
        beamMode: 'Multimode', grade: 'ln',
        outputPowers: ['200 mW', '500 mW', '1000 mW', '2000 mW', '2500 mW'],
        powerStability: '< 1% RMS',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
        description: 'Low noise: high output power stability with reduced amplitude noise, multimode. For sensitive medical imaging and quantitative fluorescence detection.' },
      { id: '785-dlcp', partNumber: 'DLCP-785', datasheetFile: 'DLCP-785.pdf',
        beamMode: 'TEM00', grade: 'pro', badge: 'Pro',
        outputPowers: ['20 mW', '50 mW', '100 mW', '150 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.1',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Scientific Measurement', 'Telecommunication', 'Spectroscopy'],
        specOverrides: {
          beamDiameter: '~ 1 mm at aperture (1/e²)',
          operatingTemp: '22 – 30 °C',
          dimensions: '146 × 58 × 45 mm',
        },
        description: 'Pro: TEM₀₀ beam with M² < 1.1, up to 150 mW. For scientific measurement, telecommunication, and precision NIR spectroscopy.' },
    ],
  },

  // ── 808 nm ── Diode ──────────────────────────────────────────────────────
  {
    wavelength: 808, region: 'Near-IR', ...wavelengthColor(808),
    laserSource: 'Diode',
    seriesName: '808 nm', tagline: '808 nm NIR CW Diode Laser',
    commonSpecs: {
      laserType: 'Diode',
      polarisation: '> 100:1', beamDiameter: '~ 5 × 8 mm at aperture (1/e²)', warmUpTime: '< 5 min',
      operatingTemp: '10 – 35 °C', modulation: 'DC – 30 kHz, TTL/Analog',
      interface: 'RS-232', dimensions: '146 × 73 × 46.2 mm', powerSupply: '100–240 VAC, 50/60 Hz',
    },
    features: [
      'Peak absorption wavelength for solid-state laser pumping applications',
      'Standard and low-noise variants offer multimode output up to 2500 mW',
      'Pro variant delivers TEM₀₀ beam with M² < 1.1 for precision applications',
    ],
    applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
    variants: [
      { id: '808-dmce', partNumber: 'DMCE-808', datasheetFile: 'DMCE-808.pdf',
        beamMode: 'Multimode', grade: 'std',
        outputPowers: ['200 mW', '500 mW', '1000 mW', '2000 mW', '2500 mW'],
        powerStability: '< 1% RMS',
        applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
        description: 'Standard: high output power stability, multimode. Up to 2500 mW for medical imaging, flow cytometry, and high-power NIR applications.' },
      { id: '808-dmcz', partNumber: 'DMCZ-808', datasheetFile: 'DMCZ-808.pdf',
        beamMode: 'Multimode', grade: 'ln',
        outputPowers: ['200 mW', '500 mW', '1000 mW', '2000 mW', '2500 mW'],
        powerStability: '< 1% RMS',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Medical Imaging', 'Flow Cytometry', 'DNA Sequencing', 'Fluorescence Microscopy'],
        description: 'Low noise: high output power stability with reduced amplitude noise, multimode. For sensitive medical imaging and quantitative fluorescence detection.' },
      { id: '808-dlcp', partNumber: 'DLCP-808', datasheetFile: 'DLCP-808.pdf',
        beamMode: 'TEM00', grade: 'pro', badge: 'Pro',
        outputPowers: ['100 mW', '200 mW', '400 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.1',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Scientific Measurement', 'Telecommunication', 'Spectroscopy'],
        specOverrides: {
          beamDiameter: '~ 1 mm at aperture (1/e²)',
          operatingTemp: '22 – 30 °C',
          dimensions: '146 × 58 × 45 mm',
        },
        description: 'Pro: TEM₀₀ beam with M² < 1.1, up to 400 mW. For scientific measurement, telecommunication, and precision NIR spectroscopy.' },
    ],
  },

  // ── 1064 nm ── DPSS ──────────────────────────────────────────────────────
  {
    wavelength: 1064, region: 'IR', ...wavelengthColor(1064),
    laserSource: 'DPSS',
    seriesName: '1064 nm', tagline: '1064 nm IR CW DPSS Laser',
    commonSpecs: {
      laserType: 'DPSS',
      polarisation: '> 100:1', beamDiameter: '~ 1 mm at aperture (1/e²)', warmUpTime: '< 5 min',
      operatingTemp: '10 – 35 °C', modulation: 'DC – 30 kHz, TTL/Analog',
      interface: 'RS-232', dimensions: '160 × 60 × 50 mm', powerSupply: '100–240 VAC, 50/60 Hz',
    },
    features: [
      'Industry-standard 1064 nm DPSS — TEM₀₀ beam with M² < 1.5 across all variants',
      'Narrow linewidth enables SHG (→532 nm) and THG (→355 nm) frequency conversion',
      'Three power tiers: standard (3–4 W), low noise (1.5–3 W), and pro (700 mW–1 W)',
    ],
    applications: ['Scientific Experiments', 'Optical Instrumentation', 'Optical Sensing', 'Measurement', 'Telecommunication', 'Spectroscopy'],
    variants: [
      { id: '1064-slce', partNumber: 'SLCE-1064', datasheetFile: 'SLCE-1064.pdf',
        beamMode: 'TEM00', grade: 'std',
        outputPowers: ['1000 mW', '2000 mW', '3000 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.5',
        applications: ['Scientific Experiments', 'Optical Instrumentation', 'Optical Sensing', 'Measurement', 'Telecommunication', 'Spectroscopy'],
        description: 'Standard: high output power stability, TEM₀₀ mode. 3–4 W output for scientific experiments, optical sensing, and instrumentation.' },
      { id: '1064-slcz', partNumber: 'SLCZ-1064', datasheetFile: 'SLCZ-1064.pdf',
        beamMode: 'TEM00', grade: 'ln',
        outputPowers: ['1500 mW', '2000 mW', '3000 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.5',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['Scientific Experiments', 'Optical Instrumentation', 'Optical Sensing', 'Measurement', 'Telecommunication', 'Spectroscopy'],
        description: 'Low noise: high output power stability with reduced amplitude noise, TEM₀₀ mode. 1.5–3 W for sensitive optical sensing and spectroscopy.' },
      { id: '1064-slcp', partNumber: 'SLCP-1064', datasheetFile: 'SLCP-1064.pdf',
        beamMode: 'TEM00', grade: 'pro', badge: 'Pro',
        outputPowers: ['700 mW', '800 mW', '1000 mW'],
        powerStability: '< 1% RMS', beamQuality: 'M² < 1.1',
        noiseSpec: 'Amplitude noise (RMS, 20 Hz – 20 MHz) < 1%',
        applications: ['DNA Sequencing', 'Flow Cytometry', 'Cell Sorting', 'Optical Instruments', 'Spectroscopy', 'Interferometry', 'Scientific Measurement', 'Holography', 'Physics Experiments'],
        description: 'Pro: TEM₀₀ beam with M² < 1.1, 700 mW–1 W. For interferometry, holography, cell sorting, and demanding physics experiments.' },
    ],
  },

];

// ── Derived helpers ────────────────────────────────────────────────────────────
export const REGIONS: SpectrumRegion[] = [
  'Deep UV', 'UV', 'Violet', 'Blue', 'Green', 'Yellow', 'Red', 'Near-IR', 'IR',
];

export function familiesByRegion(): Partial<Record<SpectrumRegion, LaserFamily[]>> {
  const out: Partial<Record<SpectrumRegion, LaserFamily[]>> = {};
  for (const fam of catalogue) {
    if (!out[fam.region]) out[fam.region] = [];
    out[fam.region]!.push(fam);
  }
  return out;
}

export function familyByWavelength(nm: number): LaserFamily | undefined {
  return catalogue.find((f) => f.wavelength === nm);
}

export function variantById(id: string): { family: LaserFamily; variant: LaserVariant } | undefined {
  for (const family of catalogue) {
    const variant = family.variants.find((v) => v.id === id);
    if (variant) return { family, variant };
  }
}

export function allVariants(): { family: LaserFamily; variant: LaserVariant }[] {
  return catalogue.flatMap((family) => family.variants.map((variant) => ({ family, variant })));
}

// Backwards-compatible alias
export { catalogue as cwLasers };
