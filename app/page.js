import Header from './components/Header';
import Footer from './components/Footer';
import TerraceMotif from './components/TerraceMotif';
import Link from 'next/link';
import CountUp from './components/CountUp';

export default function Home() {
  return (
    <>
      <Header active="/" />

      <section className="hero">
        <TerraceMotif />
        <div className="wrap hero-inner">
          <div className="eyebrow">
            <span className="dot" /> Kec. Doko &middot; Kab. Blitar &middot; 66186
          </div>
          <h1>Desa Suru, lereng selatan yang subur dan bersejarah.</h1>
          <p className="lede">
            Dataran rendah persawahan berbatasan dengan Wlingi, ditopang kelompok tani mandiri
            benih, produk UMKM khas, dan Situs Suru — jejak peninggalan kuno di samping Pura
            Ngudi Dharma Suci.
          </p>
          <div className="hero-cta">
            <Link href="/potensi" className="btn btn-primary">Lihat Potensi Desa →</Link>
            <Link href="/profil" className="btn btn-ghost">Profil Desa</Link>
          </div>
        </div>
      </section>

      <section style={{
        position: 'relative',
        height: '400px',
        width: '100%',
        backgroundImage: 'url("/assets/imageputritidur.webp")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.25)'
        }}></div>
        <h2 style={{
          position: 'relative',
          color: '#f4f2e6',
          fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
          fontWeight: 600,
          textAlign: 'center',
          maxWidth: '22ch',
          lineHeight: 1.3,
          textShadow: '0 4px 16px rgba(0,0,0,0.6)'
        }}>
          Menyatu dengan alam di lereng selatan Pegunungan.
        </h2>
      </section>

      <section className="stats">
        <div className="wrap">
          <div className="stat">
            <div className="num mono"><CountUp end={4} /></div>
            <div className="label">Dusun — Suru, Pehdoplang, Brintik, Carangkembang</div>
          </div>
          <div className="stat">
            <div className="num mono"><CountUp end={66186} duration={2500} /></div>
            <div className="label">Kode pos wilayah</div>
          </div>
          <div className="stat">
            <div className="num mono"><CountUp end={5} suffix="+" /></div>
            <div className="label">Produk UMKM unggulan desa</div>
          </div>
          <div className="stat">
            <div className="num mono"><CountUp end={1} /></div>
            <div className="label">Situs cagar budaya — Situs Suru</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="idx">01 — Potensi Unggulan</div>
              <h2>Yang menghidupi Desa Suru</h2>
            </div>
            <Link href="/potensi" className="btn btn-ghost">Semua potensi →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            <div className="card">
              <span className="tag">Pertanian</span>
              <h3>Desa Mandiri Benih</h3>
              <p>
                Kelompok Tani Murah Maju mengelola pembenihan padi non-hibrida dan hibrida,
                didukung Brigade Alsintan untuk pengolahan lahan hingga panen.
              </p>
            </div>
            <div className="card">
              <span className="tag">UMKM</span>
              <h3>Kerajinan &amp; Olahan Warga</h3>
              <p>
                Bonsai, benih padi organik, keripik, gerabah, dan kerajinan tangan menjadi
                produk unggulan program OVOP (One Village One Product) desa.
              </p>
            </div>
            <div className="card">
              <span className="tag">Budaya</span>
              <h3>Situs Suru</h3>
              <p>
                Peninggalan kuno berupa bata, batu andesit, dan lingga bersejarah di samping
                Pura Ngudi Dharma Suci — jejak masa lampau yang masih terjaga.
              </p>
            </div>
            <div className="card">
              <span className="tag">Pariwisata</span>
              <h3>Kolam Renang Pace Ria</h3>
              <p>
                Potensi wisata rekreasi air yang menjadi daya tarik bagi warga lokal dan
                pengunjung, menambah nilai ekonomi pariwisata Desa Suru.
              </p>
            </div>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section className="section">
        <div className="wrap">
          <div className="grid-2">
            <div>
              <div className="section-head" style={{ marginBottom: 20 }}>
                <div>
                  <div className="idx">02 — Wilayah</div>
                  <h2>Dari sawah ke lereng Gunung Kawi</h2>
                </div>
              </div>
              <p style={{ color: 'var(--ink-soft)', maxWidth: '58ch', lineHeight: 1.7 }}>
                Bagian selatan Kecamatan Doko yang berbatasan dengan Kecamatan Wlingi, termasuk
                wilayah Desa Suru, berupa dataran rendah dengan areal persawahan yang luas —
                berbeda dari wilayah utara kecamatan yang menanjak ke arah Gunung Kawi dan
                didominasi perkebunan kopi, cengkeh, jati, dan sengon.
              </p>
              <img src="/assets/gantiberanda.jpg" alt="Pemandangan Desa Suru" className="img-hero" />
            </div>
            <div className="card">
              <span className="tag">Data cepat</span>
              <h3>Batas &amp; Letak</h3>
              <p>
                Kecamatan Doko &middot; Kabupaten Blitar &middot; Jawa Timur<br />
                Berbatasan selatan dengan Kecamatan Wlingi<br />
                Topografi: dataran rendah persawahan
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
