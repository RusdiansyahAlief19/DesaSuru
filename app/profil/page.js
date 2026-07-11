import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata = { title: 'Profil Desa — Desa Suru' };

export default function Profil() {
  return (
    <>
      <Header active="/profil" />

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <div className="idx">Profil</div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginTop: 8, maxWidth: '20ch' }}>
            Sekilas tentang Desa Suru
          </h1>

          <div className="grid-2" style={{ marginTop: 40 }}>
            <div>
              <h3>Letak Administratif</h3>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: 28 }}>
                Desa Suru merupakan salah satu dari 10 desa di Kecamatan Doko, Kabupaten
                Blitar, Provinsi Jawa Timur, dengan kode pos 66186. Desa ini terletak di
                bagian selatan kecamatan yang berbatasan langsung dengan Kecamatan Wlingi,
                pusat ekonomi Blitar timur.
              </p>

              <h3>Pembagian Wilayah</h3>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: 28 }}>
                Desa Suru terbagi menjadi empat dusun: <strong>Dusun Suru</strong> (pusat
                pemerintahan desa), <strong>Dusun Pehdoplang</strong>, <strong>Dusun Brintik</strong>, dan{' '}
                <strong>Dusun Carangkembang</strong>.
              </p>

              <h3>Topografi</h3>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: 28 }}>
                Berbeda dari wilayah utara Kecamatan Doko yang berbukit menuju Gunung Kawi,
                Desa Suru berada di dataran rendah dengan areal persawahan yang masih luas —
                menjadikan pertanian padi sebagai tulang punggung ekonomi warga.
              </p>

              <h3>Kehidupan Sosial &amp; Toleransi Beragama</h3>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: 28 }}>
                Masyarakat Desa Suru dikenal memiliki tingkat toleransi beragama yang sangat tinggi. 
                Hal ini tercermin dari kerukunan warga yang saling menghargai antarumat beragama, 
                menciptakan lingkungan yang damai dan bersahabat.
              </p>

              <h3>Program Desa &amp; Tanggap Bencana</h3>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
                Pemerintah Desa Suru aktif menjalankan berbagai inisiatif untuk keselamatan warga, 
                seperti Sosialisasi Tanggap Bencana (2024), yang bertujuan meningkatkan 
                kesiapan masyarakat menghadapi potensi keadaan darurat.
              </p>
            </div>

            <div className="card">
              <span className="tag">Perlu dilengkapi kantor desa</span>
              <h3>Bagian ini masih placeholder</h3>
              <p style={{ marginBottom: 14 }}>
                Beberapa bagian profil resmi sebaiknya diminta langsung ke Kantor Desa Suru
                agar akurat:
              </p>
              <ul style={{ color: 'var(--ink-soft)', paddingLeft: 18, lineHeight: 1.9, fontSize: '0.92rem' }}>
                <li>Sejarah &amp; asal-usul nama Desa Suru</li>
                <li>Visi &amp; misi Kepala Desa saat ini</li>
                <li>Struktur organisasi perangkat desa</li>
                <li>Nama Kepala Desa &amp; masa jabatan</li>
                <li>Peta batas wilayah resmi (Perdes/RPJMDes)</li>
              </ul>
            </div>
          </div>

          <hr className="divider" style={{ margin: '48px 0' }} />

          <div className="section-head">
            <div>
              <div className="idx">Galeri</div>
              <h2>Kegiatan &amp; Dokumentasi Desa</h2>
            </div>
          </div>
          <div className="gallery-grid">
            <div>
              <img src="/assets/kantordesa.jpg" alt="Kantor Desa Suru" className="gallery-item" />
              <div className="image-caption">Fasilitas Pelayanan Kantor Desa Suru</div>
            </div>
            <div>
              <img src="/assets/kunjungan%20bupati.jpeg" alt="Kunjungan Bupati" className="gallery-item" />
              <div className="image-caption">Kunjungan Bupati Blitar ke Desa Suru</div>
            </div>
            <div>
              <img src="/assets/ptslblitardesasuru.jpg" alt="Program PTSL" className="gallery-item" />
              <div className="image-caption">Program PTSL (Pendaftaran Tanah Sistematis Lengkap)</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
