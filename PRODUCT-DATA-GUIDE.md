# Product Data Maintenance Guide
### QuantaLux Website — `data/cwLasers.ts`

This guide explains how to add new products, update specifications, and extend the data structure. **All product information lives in one single file:** `data/cwLasers.ts`. No other file needs to be touched for routine product updates.

---

## Table of Contents

1. [Understanding the Data Structure](#1-understanding-the-data-structure)
2. [How to Edit a Specification](#2-how-to-edit-a-specification)
3. [How to Add a New Output Power Option](#3-how-to-add-a-new-output-power-option)
4. [How to Add a New Variant to an Existing Wavelength](#4-how-to-add-a-new-variant-to-an-existing-wavelength)
5. [How to Add a Completely New Wavelength](#5-how-to-add-a-completely-new-wavelength)
6. [How to Remove a Product or Variant](#6-how-to-remove-a-product-or-variant)
7. [How to Add a New Specification Field](#7-how-to-add-a-new-specification-field)
8. [Field Reference — All Available Fields](#8-field-reference--all-available-fields)
9. [Rules and Conventions](#9-rules-and-conventions)
10. [Checklist Before Deploying](#10-checklist-before-deploying)

---

## 1. Understanding the Data Structure

Every product entry follows a two-level hierarchy:

```
LaserFamily  (one per wavelength, e.g. 488 nm)
│
├── wavelength          → e.g. 488
├── region              → e.g. 'Blue'
├── seriesName          → e.g. 'QL-488 Series'
├── tagline             → one-line description shown on listings
├── commonSpecs         → specs SHARED by all variants at this wavelength
│     ├── laserType
│     ├── linewidth
│     ├── polarisation
│     ├── beamDiameter
│     ├── warmUpTime
│     ├── operatingTemp
│     ├── modTTL
│     ├── modAnalog
│     ├── interface
│     ├── dimensions
│     └── powerSupply
├── features[]          → bullet points shown on the product page
├── applications[]      → use-case tags shown on the product page
└── variants[]          → 2–4 individual SKUs
      ├── id              → URL slug, e.g. 'ql-488-sm-ln'
      ├── partNumber      → e.g. 'QL-488-SM-LN'
      ├── mode            → 'SM' | 'MM' | 'SM-PM'
      ├── noiseGrade      → 'standard' | 'low-noise' | 'ultra-low-noise'
      ├── outputPowers[]  → e.g. ['20 mW', '50 mW', '100 mW']
      ├── powerStability  → e.g. '< 0.1% RMS'
      ├── beamQuality     → e.g. 'M² < 1.05'
      ├── coherenceLength → optional, e.g. '> 5 m'
      ├── noiseSpec       → optional, e.g. 'RIN < −60 dBc/Hz'
      ├── badge           → optional promo label, e.g. 'Most Popular'
      └── description     → one-sentence variant summary
```

**Key rule:** `commonSpecs` holds anything that is the same across all variants of a wavelength (e.g. operating temperature, connector type). `variants` holds anything that differs between SKUs (e.g. output power, beam quality, noise grade).

---

## 2. How to Edit a Specification

Open `data/cwLasers.ts` and find the wavelength you want to update.

**Example: Update the operating temperature range for the 488 nm laser**

Find the 488 nm entry and locate the `commonSpecs` block:

```ts
// BEFORE
commonSpecs: {
  laserType: 'OPSL or Diode',
  linewidth: '< 0.1 nm FWHM',
  operatingTemp: '15 – 40 °C',   // ← change this
  ...
},

// AFTER
commonSpecs: {
  laserType: 'OPSL or Diode',
  linewidth: '< 0.1 nm FWHM',
  operatingTemp: '10 – 45 °C',   // ← updated
  ...
},
```

**Example: Update the beam quality of the 488 nm SM-LN variant**

Find the `variants` array inside the 488 nm entry and locate the correct variant by its `id`:

```ts
// BEFORE
{ id: 'ql-488-sm-ln', partNumber: 'QL-488-SM-LN', mode: 'SM', noiseGrade: 'low-noise',
  outputPowers: ['20 mW', '50 mW', '100 mW'], powerStability: '< 0.05% RMS',
  beamQuality: 'M² < 1.05',   // ← change this
  ...
},

// AFTER
{ id: 'ql-488-sm-ln', partNumber: 'QL-488-SM-LN', mode: 'SM', noiseGrade: 'low-noise',
  outputPowers: ['20 mW', '50 mW', '100 mW'], powerStability: '< 0.05% RMS',
  beamQuality: 'M² < 1.02',   // ← updated
  ...
},
```

Save the file. The website updates automatically — no other files need changing.

---

## 3. How to Add a New Output Power Option

Find the variant and add the new power to its `outputPowers` array. Keep values in ascending order.

```ts
// BEFORE
outputPowers: ['20 mW', '50 mW', '100 mW'],

// AFTER — added 200 mW option
outputPowers: ['20 mW', '50 mW', '100 mW', '200 mW'],
```

The new power chip will appear automatically on the product listing row, the product detail page, and the home page preview card.

---

## 4. How to Add a New Variant to an Existing Wavelength

Say you want to add a new **SM-PM** (polarisation-maintaining) variant to the 532 nm laser.

1. Open `data/cwLasers.ts`
2. Find the 532 nm entry
3. Append a new object to its `variants` array

```ts
variants: [
  // ... existing variants above ...

  // ADD THIS:
  {
    id: 'ql-532-sm-pm',           // Must be globally unique. Use format: ql-{wavelength}-{mode}-{grade}
    partNumber: 'QL-532-SM-PM',   // Part number shown on the website
    mode: 'SM-PM',                // 'SM' | 'MM' | 'SM-PM'
    noiseGrade: 'standard',       // 'standard' | 'low-noise' | 'ultra-low-noise'
    outputPowers: ['10 mW', '50 mW', '100 mW'],
    powerStability: '< 1% RMS',
    beamQuality: 'M² < 1.1',
    coherenceLength: '> 10 m',    // optional — include if relevant
    description: 'PM fibre-coupled output for polarisation-sensitive interferometry and holography.',
  },
],
```

**Important:** The `id` field must be unique across the entire file. A good convention is `ql-{wavelength}-{mode-lowercase}-{grade-abbreviation}`, e.g. `ql-532-sm-pm`.

---

## 5. How to Add a Completely New Wavelength

Copy the block below, fill in all fields, and paste it into the `catalogue` array in `data/cwLasers.ts`. Insert it in wavelength order (the array is sorted 261 nm → 1550 nm).

```ts
{
  // ── Required fields ──────────────────────────────────────────────────────
  wavelength: 515,                          // Wavelength in nm (integer)
  region: 'Green',                          // See region options in §8 below
  ...wavelengthColor(515),                  // Auto-derives the display colour — keep this line as-is

  seriesName: 'QL-515 Series',             // Shown as the product title
  tagline: '515 nm Green CW Diode Laser',  // Short descriptor line

  // ── Common specifications (shared across all variants) ───────────────────
  commonSpecs: {
    laserType: 'Diode (GaN)',
    linewidth: '< 0.5 nm FWHM',
    polarisation: '> 100:1 linear',
    beamDiameter: '0.9 ± 0.1 mm',
    warmUpTime: '< 5 min',
    operatingTemp: '15 – 40 °C',
    modTTL: 'Up to 1 MHz',
    modAnalog: '0 – 5 V',
    interface: 'USB / RS-232',
    dimensions: '25 × 100 mm (Ø × L)',
    powerSupply: '100–240 VAC, 50/60 Hz',
  },

  // ── Features (bullet points on the product page) ─────────────────────────
  features: [
    'Direct green diode — no frequency doubling, compact and power-efficient',
    'TEC-stabilised for < 0.02 nm wavelength drift over operating range',
    'TTL modulation to 1 MHz for time-resolved fluorescence experiments',
  ],

  // ── Application tags (chips shown on product page) ───────────────────────
  applications: [
    'Fluorescence Imaging',
    'Flow Cytometry',
    'Optogenetics',
    'DNA Sequencing',
  ],

  // ── Variants (individual SKUs) ────────────────────────────────────────────
  variants: [
    {
      id: 'ql-515-sm',                // Globally unique URL slug
      partNumber: 'QL-515-SM',
      mode: 'SM',
      noiseGrade: 'standard',
      outputPowers: ['10 mW', '25 mW', '50 mW'],
      powerStability: '< 0.3% RMS',
      beamQuality: 'M² < 1.2',
      description: 'Standard SM green diode for fluorescence microscopy and flow cytometry.',
    },
    {
      id: 'ql-515-mm',
      partNumber: 'QL-515-MM',
      mode: 'MM',
      noiseGrade: 'standard',
      outputPowers: ['100 mW', '200 mW', '500 mW'],
      powerStability: '< 1% RMS',
      beamQuality: 'M² < 4.0',
      description: 'High-power MM for material processing and illumination.',
    },
  ],
},
```

After saving, the new wavelength will automatically appear in:
- The spectrum region section on `/products`
- The correct region's colour-coded pill bar
- The home page preview (if it's one of the 6 featured wavelengths — see note below)

> **Note on featured wavelengths:** The home page preview section highlights 6 specific wavelengths defined in `components/ProductsPreview.tsx` on this line:
> ```ts
> const featured = [405, 488, 532, 635, 785, 1064];
> ```
> Update this array if you want a new wavelength to appear as a featured card on the home page.

---

## 6. How to Remove a Product or Variant

**To remove a single variant:** Delete its object from the `variants` array of the relevant wavelength.

```ts
variants: [
  { id: 'ql-488-sm', ... },
  { id: 'ql-488-sm-ln', ... },  // ← delete this entire object to remove it
  { id: 'ql-488-mm', ... },
],
```

**To remove an entire wavelength:** Delete the full `LaserFamily` object (from the opening `{` to its closing `},`) from the `catalogue` array.

> **Tip:** In VS Code, you can fold the block by clicking the arrow next to the opening `{` to collapse it, then select and delete the whole thing cleanly.

---

## 7. How to Add a New Specification Field

If you need to track a new spec that doesn't exist yet (e.g. `fiberConnector` or `laserClass`), you need to do two things:

**Step 1 — Add the field to the interface** (top of `data/cwLasers.ts`):

```ts
// To add to Common Specs (same value across all variants):
export interface CommonSpecs {
  laserType: string;
  linewidth: string;
  // ... existing fields ...
  laserClass: string;      // ← add your new field here
}

// To add to individual Variant Specs (can differ per SKU):
export interface LaserVariant {
  id: string;
  partNumber: string;
  // ... existing fields ...
  fiberConnector?: string; // ← use ? to make it optional
}
```

**Step 2 — Add the value to each product entry** that should have it:

```ts
commonSpecs: {
  laserType: 'Diode (GaN)',
  ...
  laserClass: 'Class IIIb',   // ← fill in the new field
},
```

**Step 3 — Display it on the website** by adding a row to the spec table in `app/products/[id]/page.tsx`:

```ts
// Find the specRows array and add a new entry:
const specRows = [
  { label: 'Laser Type',    value: fam.commonSpecs.laserType },
  // ... existing rows ...
  { label: 'Laser Class',   value: fam.commonSpecs.laserClass },  // ← add here
];
```

---

## 8. Field Reference — All Available Fields

### LaserFamily (top-level, one per wavelength)

| Field | Type | Description | Example |
|---|---|---|---|
| `wavelength` | `number` | Wavelength in nm | `488` |
| `region` | `SpectrumRegion` | Spectrum group (see options below) | `'Blue'` |
| `seriesName` | `string` | Product series title | `'QL-488 Series'` |
| `tagline` | `string` | One-line description for listings | `'488 nm Blue CW Laser'` |
| `features` | `string[]` | Feature bullet points (2–5 recommended) | `['High stability...']` |
| `applications` | `string[]` | Application tag chips | `['Flow Cytometry', ...]` |

**Valid `region` values:**
`'Deep UV'` · `'UV'` · `'Violet'` · `'Blue'` · `'Green'` · `'Yellow'` · `'Red'` · `'Near-IR'` · `'IR'`

---

### CommonSpecs (shared across all variants)

| Field | Description | Example |
|---|---|---|
| `laserType` | Gain medium / architecture | `'OPSL or Diode'` |
| `linewidth` | Spectral linewidth | `'< 0.1 nm FWHM'` |
| `polarisation` | Polarisation extinction ratio | `'> 500:1 linear'` |
| `beamDiameter` | Output beam diameter | `'0.7 ± 0.05 mm'` |
| `warmUpTime` | Time to stable output | `'< 3 min'` |
| `operatingTemp` | Operating temperature range | `'15 – 40 °C'` |
| `modTTL` | TTL modulation bandwidth | `'Up to 250 MHz'` |
| `modAnalog` | Analogue modulation input | `'0 – 5 V, BW 150 kHz'` |
| `interface` | Control interfaces | `'USB / RS-232 / Ethernet'` |
| `dimensions` | Physical size | `'25 × 110 mm (Ø × L)'` |
| `powerSupply` | Input power requirement | `'100–240 VAC, 50/60 Hz'` |

---

### LaserVariant (per SKU)

| Field | Required | Type | Description | Example |
|---|---|---|---|---|
| `id` | ✅ | `string` | Unique URL slug | `'ql-488-sm-ln'` |
| `partNumber` | ✅ | `string` | Part number | `'QL-488-SM-LN'` |
| `mode` | ✅ | `TransverseMode` | Beam mode | `'SM'` |
| `noiseGrade` | ✅ | `NoiseGrade` | Noise performance tier | `'low-noise'` |
| `outputPowers` | ✅ | `string[]` | Available power options | `['20 mW', '50 mW']` |
| `powerStability` | ✅ | `string` | RMS power stability | `'< 0.05% RMS'` |
| `beamQuality` | ✅ | `string` | M² beam quality factor | `'M² < 1.05'` |
| `description` | ✅ | `string` | One-sentence summary | `'Low-noise for...'` |
| `coherenceLength` | ⬜ optional | `string` | Coherence length | `'> 10 m'` |
| `noiseSpec` | ⬜ optional | `string` | RIN or linewidth | `'RIN < −60 dBc/Hz'` |
| `badge` | ⬜ optional | `string` | Promo label on the card | `'Most Popular'` |

**Valid `mode` values:** `'SM'` (Single-Mode) · `'MM'` (Multi-Mode) · `'SM-PM'` (Polarisation-Maintaining)

**Valid `noiseGrade` values:** `'standard'` · `'low-noise'` · `'ultra-low-noise'`

---

## 9. Rules and Conventions

**IDs must be globally unique.** No two variants anywhere in the file can share the same `id`. The recommended format is:
```
ql-{wavelength}-{mode-lowercase}-{grade-abbreviation}
```
Examples: `ql-488-sm` · `ql-488-sm-ln` · `ql-488-sm-uln` · `ql-488-mm` · `ql-633-sm-pm`

**Keep wavelengths in ascending order.** The `catalogue` array runs from 261 nm to 1550 nm. Insert new entries in the correct position so the spectrum bar on the product page displays in order.

**Keep output powers in ascending order** within each `outputPowers` array. This ensures the power chips display cleanly left-to-right on the website.

**Use consistent formatting for spec values.** Follow the patterns already used in the file:
- Powers: `'50 mW'`, `'1 W'`, `'2 W'` (always include unit with space)
- Stability: `'< 0.1% RMS'`
- Beam quality: `'M² < 1.05'`
- Temperatures: `'15 – 40 °C'` (use an en-dash `–`, not a hyphen `-`)
- Linewidths: `'< 0.1 nm FWHM'`

**Don't change the `...wavelengthColor(nm)` line.** This automatically derives the correct display colour for each wavelength. Override it only if you need a custom colour for a specific product.

---

## 10. Checklist Before Deploying

After making changes to `data/cwLasers.ts`, run through this checklist:

- [ ] **No duplicate `id` values** — search the file for the new id string to confirm it only appears once
- [ ] **TypeScript compiles without errors** — run `npm run build` in the project folder; any field typos or type mismatches will be caught here
- [ ] **New wavelength is in ascending order** in the `catalogue` array
- [ ] **Output powers are in ascending order** within each `outputPowers` array
- [ ] **Optional fields are omitted (not left blank)** — if a field is not applicable, remove the line entirely rather than setting it to `''`
- [ ] **Featured products updated** if needed — check `components/ProductsPreview.tsx` line `const featured = [...]`
- [ ] **Datasheet PDF added** — place the PDF in `public/datasheets/` named `QL-{wavelength}-Datasheet.pdf`, e.g. `QL-515-Datasheet.pdf`

To build and check for errors locally:
```bash
cd quantalux
npm install       # only needed once
npm run build     # catches TypeScript errors
npm run dev       # preview the site at http://localhost:3000
```
