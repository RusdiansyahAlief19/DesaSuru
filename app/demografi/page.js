import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata = { title: 'Demografi — Desa Suru' };

// PENTING: angka di bawah ini CONTOH/placeholder agar layout bisa langsung dipakai.
// Ganti dengan data resmi dari BPS ("Kecamatan Doko Dalam Angka"), Prodeskel Kemendagri,
// atau data dari Kantor Desa Suru sebelum publish.
const pekerjaan = [
  { label: 'Petani', value: 62 },
  { label: 'Pedagang/UMKM', value: 15 },
  { label: 'Buruh Tani', value: 12 },
  { label: 'PNS/Swasta', value: 7 },
  { label: 'Lainnya', value: 4 },
];

const usia = [
  { label: '0–14 tahun', value: 22 },
  { label: '15–64 tahun', value: 65 },
  { label: '65+ tahun', value: 13 },
];

function BarList({ data }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div>
      {data.map((d) => (
        <div className="bar-row" key={d.label}>
          <span>{d.label}</span>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${(d.value / max) * 100}%` }} />
          </div>
          <span className="bar-num">{d.value}%</span>
        </div>
      ))}
    </div>
  );
}

export default function Demografi() {
  return (
    <>
      <Header active="/demografi" />

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <div className="grid-2" style={{ marginBottom: 48, alignItems: 'center' }}>
            <div>
              <div className="idx">Demografi</div>
              <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginTop: 8, maxWidth: '16ch' }}>
                Data kependudukan Desa Suru
              </h1>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.7, marginTop: 24 }}>
                Halaman ini menyajikan ringkasan statistik kependudukan yang ada di wilayah Desa Suru, mencakup profesi utama warga serta distribusi kelompok usia.
              </p>
            </div>
            <div>
              <img src="/assets/geografi.webp" alt="Geografi Desa Suru" className="img-fluid" style={{ objectFit: 'cover', height: '480px', width: '100%', borderRadius: '12px' }} />
            </div>
          </div>

          <div className="card" style={{ marginBottom: 48, borderColor: 'var(--accent)' }}>
            <span className="tag">Perhatian</span>
            <p>
              Angka pada halaman ini adalah <strong>contoh placeholder</strong> untuk
              menunjukkan tata letak. Ganti dengan data resmi dari BPS Kabupaten Blitar
              (publikasi &quot;Kecamatan Doko Dalam Angka&quot;), Prodeskel Kemendagri, atau
              data langsung dari Kantor Desa Suru sebelum website ini dipublikasikan.
            </p>
          </div>

          <div className="grid-2">
            <div>
              <h3>Mata Pencaharian</h3>
              <BarList data={pekerjaan} />
            </div>
            <div>
              <h3>Kelompok Usia</h3>
              <BarList data={usia} />
            </div>
          </div>

          <hr className="divider" style={{ margin: '48px 0' }} />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            <div className="card">
              <span className="tag">Dusun</span>
              <h3>Suru</h3>
              <p>Pusat pemerintahan desa.</p>
            </div>
            <div className="card">
              <span className="tag">Dusun</span>
              <h3>Pehdoplang</h3>
              <p>Data jumlah penduduk: lengkapi dari kantor desa.</p>
            </div>
            <div className="card">
              <span className="tag">Dusun</span>
              <h3>Brintik</h3>
              <p>Data jumlah penduduk: lengkapi dari kantor desa.</p>
            </div>
            <div className="card">
              <span className="tag">Dusun</span>
              <h3>Carangkembang</h3>
              <p>Data jumlah penduduk: lengkapi dari kantor desa.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
