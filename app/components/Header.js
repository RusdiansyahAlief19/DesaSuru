'use client';
import Link from 'next/link';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Beranda' },
  { href: '/profil', label: 'Profil Desa' },
  { href: '/potensi', label: 'Potensi Desa' },
  { href: '/demografi', label: 'Demografi' },
  { href: '/kontak', label: 'Kontak' },
];

export default function Header({ active }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap" style={{ position: 'relative' }}>
        <Link href="/" className="brand">
          <span className="mark">◈</span> Desa Suru
        </Link>
        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={`nav ${isOpen ? 'open' : ''}`}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={active === l.href ? 'active' : ''} onClick={() => setIsOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
