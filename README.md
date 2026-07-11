# Website Desa Suru — Kecamatan Doko, Kabupaten Blitar

Starter project Next.js untuk website Desa Suru, siap di-deploy gratis di **Vercel**.

## Struktur halaman
- `/` — Beranda
- `/profil` — Profil Desa
- `/potensi` — Potensi Desa (pertanian, UMKM, Situs Suru)
- `/demografi` — Demografi (⚠️ masih data contoh, ganti sebelum publish)
- `/kontak` — Kontak & layanan

## 1. Jalankan di komputer sendiri (opsional, untuk cek dulu)
```bash
npm install
npm run dev
```
Buka http://localhost:3000

## 2. Deploy gratis ke Vercel (tanpa install apa pun di komputer)

**Cara termudah — lewat GitHub:**

1. Buat repo baru di GitHub, misalnya `desa-suru`.
2. Upload semua file folder ini ke repo tersebut (bisa lewat GitHub Desktop, `git push`, atau upload manual lewat web GitHub).
3. Buka https://vercel.com dan daftar/login pakai akun GitHub (gratis, tidak perlu kartu kredit untuk tier Hobby).
4. Klik **"Add New... > Project"**, pilih repo `desa-suru` yang tadi dibuat.
5. Vercel otomatis mendeteksi ini project Next.js — biarkan semua setting default, klik **Deploy**.
6. Tunggu ±1 menit, website langsung online di domain gratis seperti `desa-suru.vercel.app`.

**Setiap kali kamu push perubahan ke GitHub, Vercel otomatis re-deploy versi terbaru.** Tidak perlu upload manual lagi.

### Domain sendiri (opsional, nanti)
Kalau desa punya domain sendiri (mis. `desasuru.id`), tinggal tambahkan di menu **Settings > Domains** pada project Vercel — gratis, cuma perlu domain yang sudah dibeli sendiri (domain berbayar terpisah dari hosting Vercel yang gratis).

## 3. Yang wajib diganti sebelum go-live
- [ ] Data demografi di `app/demografi/page.js` — masih contoh/placeholder
- [ ] Alamat, nomor WA, dan email di `app/kontak/page.js`
- [ ] Nama Kepala Desa, sejarah, visi-misi di `app/profil/page.js`
- [ ] Tambahkan foto asli (taruh di folder `public/`, lalu panggil dengan `<img src="/nama-foto.jpg" />` atau komponen `next/image`)

## Batas gratis Vercel (tier Hobby) yang perlu diketahui
- 100 GB bandwidth/bulan — sangat cukup untuk website profil desa
- Cocok untuk pemakaian non-komersial/personal (website desa termasuk aman di sini)
- Kalau nanti butuh fitur lebih (form submit, database), bisa tambah gratis juga lewat Vercel Postgres/KV tier gratis atau layanan pihak ketiga seperti Google Form untuk pengaduan masyarakat
