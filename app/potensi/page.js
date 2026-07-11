import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata = { title: 'Potensi Desa - Desa Suru' };

const umkm = [
  { name: 'Bonsai', desc: 'Budidaya dan penataan bonsai oleh pengrajin lokal.' },
  { name: 'Benih Padi Organik', desc: 'Hasil program Desa Mandiri Benih, dikelola Gapoktan Murah Maju.' },
  { name: 'Olahan Keripik', desc: 'Camilan olahan rumahan khas warga desa.' },
  { name: 'Gerabah', desc: 'Kerajinan tanah liat tradisional.' },
  { name: 'Kerajinan Tangan', desc: 'Beragam kerajinan buatan warga, dipasarkan lewat program OVOP.' },
];

export default function Potensi() {
  return (
    <>
      <Header active="/potensi" />

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <div className="idx">Potensi Desa</div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginTop: 8, maxWidth: '22ch' }}>
            Pertanian, kerajinan, dan sejarah yang hidup berdampingan
          </h1>

          <div className="section-head" style={{ marginTop: 56 }}>
            <div>
              <div className="idx">Pertanian</div>
              <h2>Desa Mandiri Benih</h2>
            </div>
          </div>
          <p style={{ color: 'var(--ink-soft)', maxWidth: '68ch', lineHeight: 1.7, marginBottom: 24 }}>
            Desa Suru aktif menjalankan program bantuan subsidi benih padi non-hibrida dan
            hibrida dari Kementerian Pertanian, melalui Kelompok Tani <strong>Murah Maju</strong>.
            Program ini didukung Brigade Alsintan - hand tractor dan pompa diesel - untuk
            mengatasi keterbatasan tenaga kerja pertanian, dengan target menjadikan Desa Suru
            mandiri benih sepenuhnya.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '24px' }}>
            <img src="/assets/viewsuru.jpeg" alt="Pemandangan Pertanian Desa Suru" className="img-fluid" style={{ objectFit: 'cover', height: '300px', width: '100%' }} />
            <img src="/assets/fotokerbau.jpeg" alt="Kerbau Petani Desa Suru" className="img-fluid" style={{ objectFit: 'cover', height: '300px', width: '100%' }} />
          </div>

          <hr className="divider" style={{ margin: '48px 0' }} />

          <div className="section-head">
            <div>
              <div className="idx">UMKM &middot; Program OVOP</div>
              <h2>Produk Unggulan Warga</h2>
            </div>
          </div>
          <div className="grid-3" style={{ marginBottom: 8 }}>
            {umkm.map((u) => (
              <div className="card" key={u.name}>
                <h3>{u.name}</h3>
                <p>{u.desc}</p>
              </div>
            ))}
          </div>
          <p style={{ color: 'var(--stone)', fontSize: '0.85rem', marginTop: 16 }}>
            Ditinjau langsung oleh Bupati Blitar dalam kegiatan Sambang Desa (OVOP), Juni 2023.
          </p>

          <hr className="divider" style={{ margin: '48px 0' }} />

          <div className="section-head">
            <div>
              <div className="idx">Sejarah &amp; Budaya</div>
              <h2>Situs Suru</h2>
            </div>
          </div>
          <div className="grid-2">
            <div>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
                Terletak di area pemakaman kuno di samping Pura Ngudi Dharma Suci, Situs Suru
                menyimpan bata kuno dan batu andesit yang tersebar di sekitar makam, serta
                sebuah lingga - simbol Dewa Siwa dalam ajaran Hindu - yang masih tertancap di
                tanah dengan inskripsi yang telah aus dimakan waktu. Situs ini menjadi bukti
                jejak peradaban lama di wilayah desa dan berpotensi dikembangkan sebagai
                wisata sejarah-religi.
              </p>
              <img src="/assets/lingga-suru.webp" alt="Situs Suru Lingga" className="img-fluid" style={{ marginTop: 24 }} />
            </div>
            <div className="card">
              <span className="tag">Ide pengembangan</span>
              <h3>Wisata Sejarah-Religi</h3>
              <p>
                Situs ini belum banyak dipromosikan secara digital - cocok dijadikan
                halaman tersendiri dengan foto, cerita warga sekitar, dan panduan kunjungan
                singkat.
              </p>
            </div>
          </div>

          <hr className="divider" style={{ margin: '48px 0' }} />

          <div className="section-head">
            <div>
              <div className="idx">Pariwisata</div>
              <h2>Kolam Renang Pace Ria</h2>
            </div>
          </div>
          <div className="grid-2">
            <div>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: 24 }}>
                Potensi wisata rekreasi air yang menjadi daya tarik tersendiri bagi warga lokal 
                serta pengunjung dari luar desa. Kolam Renang Pace Ria menawarkan fasilitas rekreasi 
                yang menyegarkan dan cocok untuk liburan keluarga, sekaligus menambah nilai ekonomi 
                pariwisata di Desa Suru.
              </p>
            </div>
            <div className="card">
              <span className="tag">Wisata Keluarga</span>
              <h3>Daya Tarik Desa</h3>
              <p>
                Pilihan tepat untuk rekreasi anak-anak dan keluarga di akhir pekan dengan 
                suasana lereng pegunungan yang asri.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
