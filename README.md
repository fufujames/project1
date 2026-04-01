# QuantaLux Photonics — Next.js Website (v2)

Redesigned website matching the PhotonTech reference layout:
**Hero → Why Choose Us → Applications → CTA → Footer**

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

```bash
npx vercel
```

---

## Page Flow

| Section | Component | Description |
|---|---|---|
| 1 | `Nav` | Dark sticky nav with logo + Home / Products / Applications / Resources |
| 2 | `Hero` | Full-width photo hero with overlay, large headline + teal accent + 2 buttons |
| 3 | `WhyChoose` | 3-card section — High Power / Precision Engineering / Reliable Performance |
| 4 | `Applications` | 3 image cards — Medical, Industrial, R&D with "Learn more →" links |
| 5 | `CTA` | "Ready to Get Started?" band with consultation button |
| 6 | `Footer` | Dark 4-column footer — Products / Company / Support + copyright |

---

## Customisation

### Company Name
Replace every instance of `QuantaLux` in:
- `components/Nav.tsx` — logo text
- `components/Footer.tsx` — logo + copyright
- `app/layout.tsx` — page title & meta description

### Hero Background Photo
1. Add your instrument photo to `/public/hero-bg.jpg`
2. That's it — the CSS already references `/hero-bg.jpg`

The overlay gradient automatically dims and tints the photo to keep text readable.

### Application Cards with Real Photos
In `components/Applications.tsx`, each card has `img: null` and a placeholder.
To add real photos:
1. Add images to `/public/images/` (e.g., `app-medical.jpg`)
2. In the component, change `img: null` to `img: '/images/app-medical.jpg'`
3. The card will render `<img>` instead of the placeholder emoji

### Navigation Links
Edit `components/Nav.tsx` — the `nav-links` list.

### Why Choose Us Cards
Edit `components/WhyChoose.tsx` — the `cards` array (title, desc, icon).

### Footer Columns
Edit `components/Footer.tsx` — the four column sections.

### Colors
All colors are CSS variables in `styles/globals.css` (`:root` block):
- `--navy` — nav + footer background
- `--teal` — accent / CTA color
- `--off-white` — section backgrounds

---

## Project Structure

```
quantalux/
├── app/
│   ├── layout.tsx        # Root layout, fonts, metadata
│   └── page.tsx          # Main page (section order)
├── components/
│   ├── Nav.tsx           # Sticky dark nav
│   ├── Hero.tsx          # Full-width photo hero
│   ├── WhyChoose.tsx     # 3-card why section
│   ├── Applications.tsx  # 3 image-card application section
│   ├── CTA.tsx           # "Ready to Get Started?" band
│   ├── Footer.tsx        # Dark 4-column footer
│   └── ScrollReveal.tsx  # Scroll animation client component
├── hooks/
│   └── useScrollReveal.ts
├── styles/
│   └── globals.css       # All CSS + design tokens
└── public/
    ├── hero-bg.jpg       ← ADD YOUR HERO PHOTO HERE
    └── images/           ← ADD APP CARD PHOTOS HERE
```
