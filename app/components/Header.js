import Link from 'next/link';

const links = [
  { href: '/', label: 'Beranda' },
  { href: '/profil', label: 'Profil Desa' },
  { href: '/potensi', label: 'Potensi Desa' },
  { href: '/demografi', label: 'Demografi' },
  { href: '/kontak', label: 'Kontak' },
];

export default function Header({ active }) {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand">
          <span className="mark">◈</span> Desa Suru
        </Link>
        <nav className="nav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={active === l.href ? 'active' : ''}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
