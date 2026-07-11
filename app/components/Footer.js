export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h4>Pemerintah Desa Suru</h4>
            <p>Kecamatan Doko, Kabupaten Blitar, Jawa Timur 66186</p>
            <p>Dusun Suru &middot; Dusun Pehdoplang &middot; Dusun Brintik</p>
          </div>
          <div>
            <h4>Tautan</h4>
            <a href="/profil">Profil Desa</a>
            <a href="/potensi">Potensi Desa</a>
            <a href="/demografi">Demografi</a>
          </div>
          <div>
            <h4>Kontak</h4>
            <a href="/kontak">Layanan &amp; Pengaduan</a>
            <a href="mailto:desasuru.doko@blitarkab.go.id">desasuru.doko@blitarkab.go.id</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Pemerintah Desa Suru</span>
          <span className="mono">Dibangun dengan Next.js &middot; Di-deploy di Vercel</span>
        </div>
      </div>
    </footer>
  );
}
