import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata = { title: 'Kontak — Desa Suru' };

export default function Kontak() {
  return (
    <>
      <Header active="/kontak" />

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <div className="idx">Kontak</div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginTop: 8, maxWidth: '18ch' }}>
            Hubungi Kantor Desa Suru
          </h1>

          <div className="grid-2" style={{ marginTop: 40 }}>
            <div className="card">
              <span className="tag">Alamat</span>
              <h3>Kantor Desa Suru</h3>
              <p>
                Desa Suru, Kecamatan Doko, Kabupaten Blitar, Jawa Timur 66186
                <br />
                <em>(lengkapi alamat jalan/dusun lengkap dari kantor desa)</em>
              </p>
            </div>
            <div className="card">
              <span className="tag">Jam Layanan</span>
              <h3>Senin – Jumat</h3>
              <p>08.00 – 15.00 WIB (lengkapi sesuai jadwal resmi kantor desa)</p>
            </div>
          </div>

          <div className="grid-2" style={{ marginTop: 20 }}>
            <div className="card">
              <span className="tag">WhatsApp / Telepon</span>
              <h3>Layanan Cepat</h3>
              <p>Lengkapi nomor WA/telepon resmi Kantor Desa Suru di sini.</p>
            </div>
            <div className="card">
              <span className="tag">Email</span>
              <h3>desasuru.doko@blitarkab.go.id</h3>
              <p>Ganti dengan alamat email resmi jika berbeda.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
