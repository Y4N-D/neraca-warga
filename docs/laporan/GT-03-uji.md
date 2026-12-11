# Laporan Uji GT-03: Gaya pola C untuk halaman yang sudah jadi

Tanggal: 11 Desember 2026 · Versi situs: 0.1.0 · Penguji: agen Jalur A (satu sesi, izin YAN menyentuh folder semua jalur) · Acuan: `docs/spek/GT-03.md` (Rencana R1–R14, Spesifikasi S1–S10, Catatan Bangun 1–14) · Dasar: `main` `015c047` · Lingkungan: Linux (sama dengan GitHub Actions), Node 22, Playwright dengan Chromium, Firefox, dan WebKit

## Ringkasan

**Lulus** untuk semua kriteria terima K1 s.d. K15.

Sembilan halaman yang sudah jadi kini memakai pola C (*Panggung*), sama dengan contohnya di folder `contoh/`, tanpa pita CONTOH, tanda tiruan, catatan contoh, atau sakelar pola:

- Ruang Baca dan Bagian 1–4: pembuka bergradasi dengan kartu Nara pertama, satu pita per potongan bacaan, pita penutup, dan pita kartu *Bagian Ruang Baca* di akhir;
- Glosarium: kolom cari berbentuk pil di pembuka dan 19 istilah dalam dua kolom seperti kamus;
- Tentang: daftar isi berupa pil, satu pita per bagian, kartu Pendekatan, Pengembang dan Lisensi, serta Privasi, dan pita *Butuh bantuan?* berlatar biru;
- halaman luring dan 404: satu panggung dengan lingkaran berikon luring atau gambar neraca miring.

Dasar pola C ada di `utama.css` (lapisan `pola-c`), sehingga NW-06 s.d. NW-11 cukup memakai kelasnya. Isi materi, naskah Nara, dan cara kerja halaman tidak berubah: teks setiap halaman dibandingkan kata per kata dengan versi sebelumnya. Halaman depan, Beranda, dan sembilan halaman yang belum pindah tidak berubah satu piksel pun.

Ada dua hasil tambahan:

- **Pergeseran saat dimuat hilang.** Sebelum GT-03, kartu Nara yang datang belakangan menggeser isi Ruang Baca dan Bagian 1–4 sampai 0,36 (batas 0,1). Sekarang 0 sampai 0,002.
- **Tujuh temuan GT-02 selesai** (catatan masalah no. 17, 19–24), ditambah no. 8 (teks Ruang Baca masuk 02). Dua temuan baru dicatat (no. 26 dan 27).

## Hasil otomatis

| Pemeriksaan | Hasil |
| --- | --- |
| `npm run periksa` (AU-01 HTML, AU-02 kerangka, AU-03 data, AU-04 kesetiaan modul, AU-11 naskah, AU-12 ritme, aset, huruf) | **Lulus semua.** AU-04: 160 elemen HTML, 280 medan JSON, 0 temuan. AU-11 dan AU-12: 6 halaman berkartu, 0 temuan. A-06: judul `index.html` dan judul 9 halaman pola C tersedia di League Spartan |
| Playwright, semua uji (`CI=1`, tiga peramban) | **557 lulus, 0 gagal**: Chromium 395, Firefox 81, WebKit 81 |
| Uji baru `tests/uji/pola-c.spec.mjs` | 37 uji di Chromium; 20 bertanda `@lintas` juga lulus di Firefox dan WebKit |
| UJ-D1 (kartu Nara di layar pertama HP 360 × 740) | Lulus. Tepi atas gelembung Nara pertama: Ruang Baca 319 px, Bagian 1 dan 2 307 px, Bagian 3 dan 4 341 px (batas 380 px); semua utuh di atas bilah bawah |
| UJ-D3, UJ-D4, AU-07, axe (AU-06), target sentuh, tanpa JavaScript, cetak | Lulus |

**Keadaan awal** (sebelum perubahan): Playwright Chromium 357 lulus dan 1 gagal karena waktu (uji GT-01 "kartu di layar tampil dalam 1,5 detik", keburaman 0,99996 saat mesin sibuk; lulus tiga kali saat diulang sendiri). Pada uji akhir uji itu lulus.

**Uji yang diubah:**

- `tampilan.spec.mjs`: uji anggaran layar pertama di halaman pola C mengukur gelembung Nara pertama, bukan `.pembuka` (catatan no. 19); uji "1366 px: daftar bagian di samping" diganti "navigasi bagian berupa pita kartu di akhir" (03 §11.5).
- `tests/periksa-kerangka.mjs`: *preload* League Spartan diwajibkan di halaman `<main class="halaman-babak">`.
- `docs/aset/alat/periksa-huruf.py`: memeriksa judul halaman pola C dan nomor layanan *Butuh bantuan?*.

## Kriteria terima (S7)

| No | Kriteria | Hasil |
| --- | --- | --- |
| K1 | Sama dengan contoh, tanpa penanda contoh | Lulus. Tangkapan berdampingan 390 dan 1440 px, terang dan gelap, untuk kesembilan halaman. Perbedaan yang disengaja ada di Catatan Bangun 2, 5, 6, 9 |
| K2 | Beranda dan halaman depan tidak berubah | Lulus. 0 piksel berbeda di 8 tangkapan (390 dan 1440 px, terang dan gelap). Panggung warga halaman depan (diacak setiap dimuat) sama letak, ukuran, dan jumlah elemennya. Sembilan halaman stasiun dan Mode Guru yang belum pindah juga 0 piksel berbeda (36 tangkapan) |
| K3 | Kartu Nara pertama di layar pertama HP | Lulus (lihat UJ-D1 di atas) |
| K4 | CLS ≤ 0,1 | Lulus. Lihat tabel di bawah |
| K5 | Susunan pita, satu `<h1>`, judul berurutan, latar bergantian | Lulus di tiga peramban, tema terang dan gelap |
| K6 | Judul League Spartan dan di-*preload* | Lulus (uji dan AU-02) |
| K7 | Pita belum terbuka menciut, tidak tersembunyi; *Cari di halaman* membukanya | Lulus. Fragmen teks `#:~:text=kewajiban dasar manusia` membuka potongan `rb3-p3` dan pitanya kembali berjarak |
| K8 | Gerak dikurangi tanpa efek muncul | Lulus |
| K9 | Mode kontras tinggi | Lulus: tombol utama satu kotak bergaris 2 px dengan latar `Canvas`; pita bantuan berbatas 2 px; kartu bagian aktif bergaris |
| K10 | 320 px dengan teks 200 % | Lulus di tiga peramban: tidak ada judul, kartu, atau tombol yang keluar layar. Sisa gulir mendatar hanya dari kartu Nara (temuan no. 27) |
| K11 | Glosarium | Lulus: kolom cari di pembuka; menyaring "hakim" memberi 1 istilah dan "1 istilah ditemukan."; uji Glosarium lama lulus tanpa diubah |
| K12 | Ruang Baca | Lulus: status *Sudah dibaca* di kaki kartu, ringkasan berikon, navigasi bagian berupa pita di akhir |
| K13 | AU-04, AU-11, AU-12, UJ-D1, UJ-D3, UJ-D4, AU-07, axe, target sentuh, tanpa JavaScript | Lulus |
| K14 | `utama.css` ≤ 32 KB terkompresi | Lulus: 27,4 KB (sebelumnya 23,4 KB) |
| K15 | Baris hampir penuh menyisakan ≥ 32 px; target sentuh tegas | Lulus untuk elemen GT-03 setelah judul pita diberi `text-wrap: balance` (Catatan Bangun 12). Dua tombol pilihan kartu Nara (komponen NW-04, tidak diubah GT-03) bersisa 26 dan 31 px di 390 dan 360 px; tombol pilihan boleh pindah baris dan tidak ada uji yang bergantung pada jumlah barisnya |

**Geser tata letak saat dimuat** (CPU 4 kali lebih lambat, Chromium):

| Halaman | Sebelum, 360 px | Sebelum, 1440 px | Sesudah, 360 px | Sesudah, 1440 px | Siswa kembali, 360 / 1440 px |
| --- | --- | --- | --- | --- | --- |
| Ruang Baca | 0,362 | 0,111 | 0 | 0 | 0 / 0 |
| Bagian 1 | 0,135 | 0,142 | 0 | 0 | 0 / 0 |
| Bagian 2 | 0,054 | 0,098 | 0 | 0 | 0 / 0 |
| Bagian 3 | 0,062 | 0,273 | 0 | 0 | 0,001 / 0 |
| Bagian 4 | 0,322 | 0,337 | 0 | 0 | 0 / 0 |
| Glosarium | 0,087 | 0,026 | 0 | 0 | |
| Tentang, luring | 0 | 0 | 0 | 0 | |
| 404 | 0 | 0 | 0 | 0,002 | |

"Siswa kembali" berarti semua kartu Nara keempat bagian sudah selesai dan dua bagian sudah ditandai dibaca, sehingga semua potongan langsung terbuka dan status *Sudah dibaca* tampil di kartu hub.

**Gulir mendatar di 320 px dengan teks 200 %** (Chromium):

| Halaman | Ruang Baca | Bagian 1 | Bagian 2 | Bagian 3 | Bagian 4 | Glosarium | Tentang | Luring | 404 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sebelum (px) | 158 | 138 | 138 | 138 | 184 | 167 | 224 | 0 | 1 |
| Sesudah (px) | 108 | 75 | 74 | 34 | 134 | 0 | 0 | 0 | 0 |

Sisa di Ruang Baca dan Bagian 1–4 hanya berasal dari kartu Nara (temuan no. 27).

## Pemeriksaan lebar (*skill* `design-taste-frontend`)

*Skill* diambil dari `leonxlnx/taste-skill` (`skills/taste-skill`, versi 2.5.1, *commit* `952435f`) dan dipakai untuk mutu tampilan dan pemeriksaan lebar. Tata letak, palet, dan huruf tidak diundi ulang; tidak ada foto, WebGL, atau *shader*; berkas kerjanya di luar repositori.

Sembilan halaman diperiksa di 1440, 1024, 820, 768, 390, 360, dan 320 px (sentuh di 820 px ke bawah), setelah *Tampilkan semua teks* diketuk:

- **gulir mendatar**: 0 di semua lebar;
- **elemen keluar layar**: tidak ada;
- **tepi kiri judul halaman sejajar logo**: selisih 0 px di semua lebar;
- **target sentuh < 44 px**: tidak ada;
- **baris hampir penuh**: lihat K15. Daftar isi pil Tentang terbaca "sisa 0" oleh alat ukur karena butirnya selebar isinya di baris fleksibel yang membungkus; pil pindah baris utuh, jadi bukan masalah.

## Skenario penerimaan

| Skenario | Hasil |
| --- | --- |
| UJ-D1 kartu Nara di layar pertama (halaman pola C) | Lulus, diukur sampai gelembung |
| UJ-D3 kunjungan pertama Bagian 1, potongan terbuka bertahap | Lulus (Chromium, Firefox, WebKit) |
| UJ-D4 *Tampilkan semua teks* dan `baca-ham.html#peta-pasal` | Lulus |
| UJ-D8 kartu Bagian 2 dengan keyboard saja | Lulus (tiga peramban) |
| UJ-R2 istilah dibuka dan ditutup | Lulus (tiga peramban) |
| UJ-R6 *Tandai sudah dibaca* di keempat bagian, lencana, "4 dari 4" | Lulus (tiga peramban) |
| UJ-G5 hapus data dari Tentang | Lulus (tiga peramban) |

## Uji manual aksesibilitas

| Pemeriksaan | Hasil |
| --- | --- |
| Urutan judul | Satu `<h1>` per halaman; `<h2>` per pita; `<h3>` hanya di dalam bagian (Tujuan, Privasi). Kartu Pengembang dan Lisensi tetap `<h2>` |
| Navigasi bagian | `<nav>` bernama "Bagian Ruang Baca" lewat judul yang terlihat; kartu halaman ini `aria-current="page"` dengan garis tepi lebih tebal (tidak hanya warna) |
| Kolom cari Glosarium | Label "Cari istilah" tetap terhubung ke kolom; ikon kaca pembesar `aria-hidden`; baris hasil `aria-hidden` dan pengumuman tetap lewat `#pengumuman` |
| Tema gelap | Latar pita hanya bertukar token; dua pita bersebelahan tidak pernah sama (diuji) |
| Mode kontras tinggi | Tombol utama satu kotak; pita bantuan, kartu bagian aktif, dan lingkaran luring bergaris warna sistem |
| Gerak dikurangi | Tanpa efek muncul dan tanpa garis judul yang tergambar |
| Keyboard | Fokus berpindah wajar dari pembuka ke kartu Nara, isi pita, kartu bagian, lalu bilah bawah. Isi yang berisi tautan atau tombol tidak bergeser saat difokus atau diketuk (Catatan Bangun 3) |
| Cetak | Pita tanpa latar dan jarak besar; garis hiasan judul, gambar khusus, kolom cari, kartu Nara, tombol, dan navigasi bagian tidak dicetak |
| *Cari di halaman* | Potongan tersembunyi tetap ditemukan; pitanya tidak pernah `display: none` |

## Anggaran kinerja (04 §13)

| Ukuran | Hasil | Batas |
| --- | --- | --- |
| `utama.css` terkompresi | 27,4 KB | 32 KB (keputusan YAN, P1) |
| `inti/muncul.js` terkompresi | 1,0 KB (dimuat hanya di halaman ber-`data-muncul`) | JS per halaman 40 KB |
| HTML terbesar | `tentang.html` 29,8 KB | 30 KB |
| Huruf | 29,2 KB, dua berkas di-*preload* | 90 KB, paling banyak dua |

## Masalah yang ditemukan

| No | Masalah | Tindak lanjut |
| --- | --- | --- |
| 1 | Tombol *Hapus data* dan istilah bertitik bisa meleset diketuk karena efek muncul menggeser isi saat peramban baru menggulir ke sana | Diperbaiki: isi bertautan hanya memudar (Catatan Bangun 3) |
| 2 | `div.alat-percakapan` ber-`hidden` tetap `display: flex` dan menambah jarak 24 px di atas kartu Nara hub | Diperbaiki di halaman pola C; Beranda dicatat sebagai temuan no. 26 |
| 3 | Firefox: judul *Butuh bantuan?* keluar layar pada 320 px dengan teks 200 % | Diperbaiki (Catatan Bangun 13) |
| 4 | Kartu Nara lebih lebar dari kolomnya pada 320 px dengan teks 200 % | Komponen NW-04; dicatat sebagai temuan no. 27 (NW-12) |
| 5 | Judul pita panjang hampir memenuhi baris di 360, 768, dan 820 px | Diperbaiki dengan `text-wrap: balance` (Catatan Bangun 12) |

## Dokumen yang diperbarui

| Dokumen | Perubahan |
| --- | --- |
| `docs/spek/GT-03.md` | Keputusan Gerbang 1 dan 2, Spesifikasi, Catatan Bangun |
| 02 §0.5, §12 | H-RB-04 s.d. H-RB-07 (keputusan P2) |
| `docs/laporan/verifikasi-konten.md` | Empat baris H-RB berstatus Setuju dan catatan tambahan |
| 03 §3, §11.5, §11.11–§11.13 | Dasar pola C, pita menciut dan menunggu kartu, halaman sudah pola C |
| 04 §4, §5, §13 | Huruf judul di halaman pola C, lapisan `pola-c`, batas `utama.css` 32 KB |
| 05 | Status GT-03 |
| 06 §3, §4.10 | Uji pola C dan UJ-D1 yang mengukur gelembung |
| `docs/laporan/catatan-masalah.md` | No. 8, 17, 19–24 selesai; no. 26 dan 27 baru |

### Modern Web Guidance

Versi *skill* `2026_12_03-43a3eefc`. Teks panduan disimpan di folder kerja di luar repositori. Delapan belas panduan wajib dari GT-02 S3 di-*retrieve* di awal sesi. Tiga belas pencarian dijalankan di Gerbang 2 (daftar lengkap di `docs/spek/GT-03.md` S1), lalu lima panduan tambahan di-*retrieve*: `style-parent-with-has`, `content-based-styling`, `color`, `optimize-preload-priority`, dan `performance`. Panduan `interactions-in-complex-layouts` dibaca tetapi tidak berlaku. Panduan `custom-text-decorations` dikunci MWG sebagai fitur *volatile*; kunci itu tidak dibuka dan fiturnya (`text-decoration-skip-spaces`) tidak dipakai.

Yang diterapkan, dalam kata-kata sendiri:

- **`css-layout`, `size-aware-styling`, `form-factor-adaptation`**: pita selebar layar tanpa `100vw`; tata letak berganti lewat *container query* pada `main.halaman-babak`; media query hanya untuk preferensi pengguna, mode kontras tinggi, dan jenis penunjuk; urutan dokumen sama dengan urutan tampilan.
- **`search-hidden-content`**: elemen ber-`hidden="until-found"` tidak diberi `display` atau `visibility`, dan jarak antarisinya memakai margin anak; pita yang kosong hanya diciutkan, tidak disembunyikan.
- **`style-parent-with-has`**: pita diberi gaya menurut isinya dengan `:has()` yang pemilihnya sempit; tanpa `:has()` pita tampil biasa.
- **`scroll-entry-exit-effects`, `motion`**: efek muncul tetap cara GT-01 (berbasis waktu, sekali, `IntersectionObserver`), sebagai penyimpangan yang sudah dicatat di GT-02; hanya `opacity` dan `translate`; hanya bila gerak tidak dikurangi; tanpa skrip semua isi langsung tampak.
- **`typography`, `fluid-scaling`, `respect-os-text-scale`**: ukuran judul `clamp()` dalam rem dengan nilai terbesar ≤ 2,5 kali terkecil; teks kapital lewat CSS; akar dokumen tidak diberi ukuran.
- **`visually-stable-font-fallbacks`, `optimize-preload-priority`**: League Spartan di-*preload* dengan `crossorigin`, tanpa `fetchpriority`, dengan cadangan bermetrik GT-01 dan satu cara penstabil per elemen.
- **`visual-effects`**: gradasi pembuka `in oklab` di dalam `@supports`, dengan cadangan biasa.
- **`color`**: di mode kontras tinggi garis dan batas memakai warna sistem; gradasi dan bayangan tidak menjadi satu-satunya pemisah; `forced-color-adjust: none` tidak dipakai.
- **`card`, `content-based-styling`**: kartu bagian dan kartu info menyesuaikan diri menurut ruang dan isinya; kisi kartu `auto-fit` dengan `minmax(min(100%, …), 1fr)`.
- **`responsive-table`**: tabel kunci-nilai Tentang di pembungkus bergulir bernama.
- **`dark-mode`**: latar pita hanya bertukar token, tanpa `color-scheme` per pita.
- **`accessibility`, `html`**: satu `<h1>`; `<nav>` berjudul terlihat; hiasan `aria-hidden`; `<search>` untuk kolom cari.
- **`content-first-noise-reduction`**: halaman baca tanpa ilustrasi; kartu Nara pertama di layar pertama.
- **`performance`**: CLS diukur dan dijaga di bawah 0,1 dengan menahan pita di bawah pembuka sampai kartu Nara pertama tergambar (paling lama 3 detik) dan mencadangkan tempat kolom cari serta status kartu.
