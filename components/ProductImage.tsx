'use client';

import { useState } from 'react';

interface Props {
  wavelength: number;
  seriesName: string;
  color: string;
  colorBorder: string;
}

export default function ProductImage({ wavelength, seriesName, color, colorBorder }: Props) {
  // Try PNG first (higher quality), fall back to JPG, then hide entirely
  const [src, setSrc] = useState(`/images/products/${wavelength}.png`);
  const [failed, setFailed] = useState(false);

  function handleError() {
    if (src.endsWith('.png')) {
      // PNG not found — try JPG
      setSrc(`/images/products/${wavelength}.jpg`);
    } else {
      // JPG also not found — hide the component
      setFailed(true);
    }
  }

  if (failed) return null;

  return (
    <div className="product-photo-wrap" style={{ borderColor: colorBorder }}>
      <img
        src={src}
        alt={`${seriesName} — ${wavelength} nm laser`}
        className="product-photo"
        onError={handleError}
      />
      <div className="product-photo-wl" style={{ background: color }}>
        {wavelength} nm
      </div>
    </div>
  );
}
