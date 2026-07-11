import './globals.css';

export const metadata = {
  title: 'Desa Suru — Kecamatan Doko, Kabupaten Blitar',
  description:
    'Situs resmi Desa Suru, Kecamatan Doko, Kabupaten Blitar: profil desa, demografi, potensi pertanian & UMKM, serta layanan publik.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
