'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { label: 'Home',         href: '/' },
    { label: 'Products',     href: '/products' },
    { label: 'Applications', href: '/applications' },
    { label: 'About',        href: '/about' },
    { label: 'Contact Us',   href: '/contact' },
  ];

  return (
    <nav className="nav">
      <div className="nav-in">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-name">AIMPEAK</span>
            <span className="logo-sub">Laser &amp; Photonics Systems</span>
          </div>
        </Link>

        <ul className={`nav-links${open ? ' open' : ''}`}>
          {links.map(({ label, href, dropdown }) => {
            const active = href === '/'
              ? pathname === '/'
              : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`${active ? 'active' : ''} ${dropdown ? 'has-dropdown' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          className="hamburger"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
