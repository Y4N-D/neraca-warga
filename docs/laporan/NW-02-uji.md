# Laporan Uji NW-02: Aset visual dasar

Tanggal: 4 Desember 2026 · Penguji: agen Jalur C · Acuan: `docs/spek/NW-02.md` (Spesifikasi S0–S15 dan bagian Pembangunan) · Repositori: `main` *commit* `c7366aa`

## Ringkasan

**Lulus.** Semua aset dasar sudah dibuat: logo, Nara dengan enam pose, sebelas ilustrasi, sampul video, *sprite* 48 ikon (39 Lucide, 3 ikon khusus, 6 wajah Cek Perasaan), *favicon*, empat ikon aplikasi, dan huruf Plus Jakarta Sans. Semua berkas jauh di bawah batas berat, kedelapan uji aset (A-01 sampai A-08) lulus, dan semua pasangan warna paling sedikit 3:1 di tema terang dan gelap. `npm run periksa` dan uji Playwright NW-01 tetap lulus. Satu uji tema milik Jalur A kadang gagal di lingkungan agen, tetapi kegagalan yang sama juga terjadi pada `main` tanpa berkas NW-02 (Masalah 7).

Uji tampilan menemukan satu masalah nyata: di mode kontras tinggi, fitur wajah Nara hanya berkontras ±2,2:1 terhadap kepalanya. Masalah ini sudah diperbaiki dengan mengganti token warna wajah (Masalah 1).

Lingkungan uji: Node 22.23.5, Python 3.13.18, Playwright 1.63.0 dengan Chromium 158, `rsvg-convert` 2.58.0, Pillow 13.0.0, fontTools 4.67.0, SVGO 4.1.0 (hanya untuk pengukuran). Firefox dan WebKit tidak tersedia di lingkungan agen.

## Hasil uji aset

| Kode | Hasil | Catatan |
| --- | --- | --- |
| A-01 Berat | ✓ Lulus | 22 berkas di bawah batas dan target. Ilustrasi terberat 7,7 KB (`selidiki.svg`; batas 30 KB, target 15 KB); `404.svg` 2,4 KB (target 10 KB); Nara 3,2 KB (target 6 KB); logo 1,1 KB (target 2 KB); *sprite* 15,1 KB (target 18 KB); huruf 18,2 KB (batas 90 KB); sampul 21,2 KB (batas 40 KB); `ikon-512.png` 5,4 KB (batas 40 KB); lembar pose 96,8 KB (batas 300 KB) |
| A-02 Nara | ✓ Lulus | Lima `data-bagian` dengan nama yang benar, kedua piring di dalam `lengan`; enam `data-wajah` berurutan dan hanya `menyapa` tampil bawaan; tanpa `id`, `<style>`, atribut `style`, `<script>`, `on*`, `url(`; akar `aria-hidden="true"` dan `viewBox="0 0 120 120"` |
| A-03 SVG bersih | ✓ Lulus | 17 berkas SVG lain (11 ilustrasi, logo, *favicon*, *sprite*, 3 induk): XML valid, tanpa elemen dan atribut terlarang, tanpa rujukan ke luar berkas. `id` hanya `gambar` (ilustrasi), lima bagian logo, dan 48 simbol `ikon-*` sesuai S6. Semua nilai cadangan `var()` sama dengan `utama.css`; warna tetap hanya dari palet P1 dan nilai terang token |
| A-04 Tampilan dan kontras | ✓ Lulus setelah perbaikan | 17 pasangan warna dihitung ulang dari berkas akhir (tabel di bawah); terendah 3,07. Tangkapan layar Chromium di tema terang, gelap, dan kontras tinggi (terang dan gelap): semua bentuk utama terlihat. Kontras wajah Nara di mode kontras tinggi diperbaiki dari 2,23 menjadi 9,40 (Masalah 1) |
| A-05 Nara 48 px | ✓ Lulus | `docs/aset/nara-lembar-pose.png`: keenam wajah dapat dibedakan pada 48 px dan 200 px di kedua tema; pada pose `miring` lengan miring 8° dan kedua piring tetap tegak |
| A-06 Huruf | ✓ Lulus | `periksa-huruf.py`: 23 berkas diperiksa (halaman, data, naskah, 02-SPESIFIKASI-KONTEN), semua karakter tersedia. Berat 400, 600, 700, dan 800 tampil benar di etalase |
| A-07 Ikon aplikasi | ✓ Lulus | Ukuran 192, 512, 512, dan 180 px tepat; `apple-touch-icon.png` dan `ikon-maskable-512.png` tanpa kanal transparansi; titik terjauh tanda *maskable* 147,5 px dari pusat (zona aman 204,8 px); sampul WebP 1280 × 720 |
| A-08 Lisensi | ✓ Lulus | `OFL.txt` dan `LISENSI-LUCIDE.txt` utuh; lisensi tercatat di `docs/aset/README.md` §8 dan di komentar setiap SVG buatan Neraca Warga |

Pemeriksa `periksa-aset.mjs` juga dicoba dengan salinan aset yang sengaja dirusak: atribut `style`, nilai cadangan token yang salah, warna di luar palet, XML rusak, wajah Nara kedua yang tampil, tanda *maskable* di luar zona aman, dan `apple-touch-icon` bertransparansi. Ketujuh kesalahan itu tertangkap.

### Kontras (rumus WCAG 2.x, dari `periksa-aset.mjs --rinci`)

| Pasangan | Terang | Gelap |
| --- | --- | --- |
| Tiang dan lengan Nara, logo (seimbang) terhadap kertas | 5,97 | 9,02 |
| Tiang dan lengan Nara, logo (seimbang) terhadap permukaan | 6,32 | 8,14 |
| Piring kanan (hak) terhadap kertas | 7,33 | 8,75 |
| Piring kanan (hak) terhadap permukaan | 7,76 | 7,90 |
| Piring kiri (kewajiban) terhadap kertas | 5,46 | 9,88 |
| Piring kiri (kewajiban) terhadap permukaan | 5,78 | 8,92 |
| Wajah Nara (permukaan) terhadap kepala (seimbang) | 6,32 | 8,14 |
| Garis tepi (tinta) terhadap latar seimbang-muda | 13,59 | 11,49 |
| Garis tepi (tinta) terhadap latar hak-muda | 13,56 | 12,83 |
| Garis tepi (tinta) terhadap latar kewajiban-muda | 13,99 | 12,11 |
| Bentuk berwarna tetap terhadap latar atau garis tepi (terendah: kulit 2) | 5,55 | 4,77 |
| Tanda putih terhadap ubin *favicon* dan ikon aplikasi | 6,32 | 6,32 |
| Piring kiri ikon (`#F6B26B`) terhadap ubin | 3,46 | 3,46 |
| Piring kanan ikon (`#8DB5FF`) terhadap ubin | 3,07 | 3,07 |
| Tombol putar sampul (putih) terhadap latar `#0F1720` | 18,05 | 18,05 |
| Segitiga putar (`#0E6B68`) terhadap tombol putih | 6,32 | 6,32 |
| Tanda neraca sampul (`#5CC8C2`) terhadap latar `#133332` | 6,78 | 6,78 |

Mode kontras tinggi (palet emulasi Chromium): wajah Nara kini memakai `Canvas` di atas kepala `LinkText`, yaitu 9,40 (`#FFFFFF` di `#0000EE`) dan 7,84 (`#121212` di `#9E9EFF`). Sebelum perbaikan, wajah memakai `ButtonText`: 2,23 dan 2,39.

## Uji repositori setelah mengambil ulang `main`

`main` diambil ulang dari GitHub tepat sebelum ZIP dibuat dan masih berada di `c7366aa` (Gerbang 2 NW-02), jadi tidak ada hasil sesi lain yang perlu digabung. Semua uji di bawah dijalankan pada salinan bersih `main` yang ditambah 37 berkas NW-02.

| Kode | Hasil | Catatan |
| --- | --- | --- |
| AU-01 | ✓ Lulus | `html-validate`, 22 halaman, 0 galat |
| AU-02 | ✓ Lulus | 22 halaman, kerangka konsisten, 2 penanda `TODO-YAN` (sama dengan NW-01) |
| AU-03, AU-04, AU-09, AU-11, AU-12 | Dilewati | Pemeriksanya belum ada di `main` |
| Playwright NW-01 (Chromium) | ✓ Lulus | 204 dari 204 uji lulus tanpa pengulangan pada salinan bersih `main` `c7366aa` yang ditambah semua berkas NW-02. Saat diulang 30 kali, uji UJ-G4 "pilihan tersimpan menang sejak bingkai pertama" sesekali gagal, baik dengan maupun tanpa berkas NW-02 (Masalah 7) |

Berkas NW-02 tidak dirujuk halaman mana pun, sehingga tidak mengubah perilaku situs. Pemasangan dilakukan Jalur A di fitur berikutnya.

## Pemeriksaan visual

Tangkapan layar etalase dibuat dengan `node docs/aset/alat/lembar-pose.mjs --etalase <folder>` dan diserahkan di balasan (tidak di-*commit*): `etalase-360-terang`, `etalase-360-gelap`, `etalase-1366-terang`, `etalase-1366-gelap`, `etalase-1366-kontras-tinggi-terang`, `etalase-1366-kontras-tinggi-gelap`. Etalase memakai `utama.css` asli dan cuplikan pasang S9.

- [x] **Dua tema.** Semua ilustrasi, logo, Nara, ikon, dan wajah Cek Perasaan berganti tema lewat token. Warna kulit, rambut, kemeja, dan seragam tidak berubah (P1).
- [x] **Kontras tinggi.** Ilustrasi menjadi gambar garis hitam-putih dengan aksen `LinkText`; tokoh tetap berwarna; tidak ada bentuk yang hilang.
- [x] **Tanpa tulisan.** Tidak ada huruf, angka, atau logo di ilustrasi; papan penunjuk, poster, kartu soal, dan layar ponsel hanya berisi garis.
- [x] **Keberagaman (S8.3).** Berjilbab 3 (Mulai, Selidiki, Berkarya); berkacamata 3 (Amati, Selidiki, Berkarya); berkursi roda 1 (Berkarya); kulit 1/2/3/4 = 3/3/2/3; putra/putri = 5/6.
- [x] **Kasus tanpa tokoh.** Keempat ilustrasi kasus hanya menampilkan tempat dan benda, tanpa korban, pelaku, atau kekerasan.
- [x] **Logo dan *favicon*** terbaca pada 36, 32, dan 16 px; ikon *maskable* utuh di dalam topeng lingkaran.
- [~] **Firefox dan WebKit.** Tidak tersedia di lingkungan agen. Variabel CSS di atribut warna SVG didukung keduanya; tampilan perlu dilihat lagi oleh Jalur A di CI saat aset dipasang.

## Optimasi

- Ilustrasi ditulis ringkas oleh `buat-ilustrasi.py` (satu baris per berkas, koordinat bulat, tanpa atribut yang tidak perlu). Sebelas ilustrasi berjumlah 55,1 KB mentah dan 14,3 KB setelah gzip. Enam ilustrasi stasiun di Beranda hanya 8,9 KB setelah gzip.
- **SVGO tidak dipakai.** Uji dengan SVGO 4.1.0 (pengaturan konservatif yang mempertahankan `id`, `viewBox`, dan nilai `var()`) hanya menghemat 9% mentah dan 1,0 KB (7%) setelah gzip untuk sebelas ilustrasi. Penghematan itu terutama berasal dari penghapusan komentar lisensi, sehingga keterbacaan sumber dan catatan lisensi lebih berharga.
- Ikon PNG memakai palet 256 warna (2,2–5,4 KB). Sampul WebP *lossy* kualitas 82 (21,2 KB).
- Huruf dipangkas dari berkas sumber TTF 176,3 KB menjadi WOFF2 18,2 KB. `buat-huruf.py` kini mempertahankan tanggal di tabel `head`, sehingga hasilnya selalu sama persis bila dijalankan ulang.

## Masalah yang ditemukan

| No | Uraian | Tingkat | Status |
| --- | --- | --- | --- |
| 1 | Di mode kontras tinggi, `--warna-di-atas-merek` menjadi `ButtonText`, sedangkan kepala Nara menjadi `LinkText`. Kontras fitur wajah hanya 2,23 (terang) dan 2,39 (gelap) | Sedang | Diperbaiki: wajah Nara memakai `--warna-permukaan` (menjadi `Canvas`); kontras normal tetap 6,32 dan 8,14 |
| 2 | Draf pertama Kasus 2 menempatkan kedua gerbang di sisi jalan yang sama, sehingga tidak tampak berhadapan | Rendah | Diperbaiki: gerbang kedua di sisi dekat pembaca, dilihat dari belakang |
| 3 | Draf pertama Kasus 3: isian jalan utama berbentuk segitiga karena jalur SVG salah, dan jalan samping tampak seperti tenda | Rendah | Diperbaiki: jalan utama penuh, jalan samping melintasi bukit |
| 4 | Zebra cross dan marka jalan memakai token permukaan, sehingga gelap di tema gelap | Rendah | Diperbaiki: memakai putih tetap seperti cat jalan |
| 5 | Ujung pensil di `selidiki.svg` dan `uji.svg` memakai `#E8C49A` yang tidak ada di palet | Rendah | Diperbaiki: nilai terang `kewajiban-muda` di atas kertas (`selidiki`) dan token `kewajiban-muda` (`uji`) |
| 6 | Tabel S2.4 Gerbang 2 menyebut bentuk berwarna tetap ≥ 7,28 / 7,16, padahal hanya tiga warna yang dihitung. Perhitungan ulang semua warna tetap memberi nilai terendah kulit 2: 5,55 / 4,77 | Info | Spesifikasi diperbarui; tetap ≥ 3:1 |
| 7 | Uji UJ-G4 "pilihan Gelap/Terang tersimpan menang ... sejak bingkai pertama" (`tests/uji/global.spec.mjs`) kadang gagal di lingkungan agen: 1 dari 30 kali pada salinan dengan berkas NW-02 dan 2 dari 30 kali pada `main` bersih | Info untuk Jalur A | Bukan akibat NW-02. CI mengulang uji yang gagal sekali (`retries: 1`) |
| 8 | Di tema gelap, latar sampul (`#0F1720`) sama dengan warna kertas, sehingga batas sampul tidak terlihat | Info untuk Jalur A | Usulan: bingkai `1px solid var(--warna-garis)` pada tombol video |

Tidak ada temuan di folder milik Jalur A atau Jalur B selain Masalah 7 dan 8, jadi `docs/laporan/catatan-masalah.md` tidak dibuat.

## Usulan perubahan dokumen (tidak diubah oleh Jalur C)

| Dokumen | Usulan | Alasan |
| --- | --- | --- |
| 04 §3 | Tambahkan nama berkas `logo.svg`, 11 ilustrasi (`mulai.svg` sampai `404.svg`), `docs/aset/alat/`, `docs/aset/sumber/`, dan `docs/aset/nara-lembar-pose.png` | Nama berkas aset adalah kontrak bersama (05 §3 butir 1) |
| 03 §2.2 | Catat token `--warna-di-atas-merek` (putih / `#0F1720`) untuk teks di atas warna merek | Sudah ada di `utama.css`; tidak lagi dipakai Nara (Masalah 1) |
| 03 §2.5 | Tambahkan aturan warna tetap (P1), benda di atas kertas putih memakai nilai terang token, cat jalan putih tetap, garis tepi `--warna-tinta`, tanpa tulisan di gambar, dan rasio 3:2 | Hasil Gerbang 1 dan pembangunan |
| 03 §2.6 | Wajah Cek Perasaan dan ikon khusus berada di `sprite.svg`; `id` berawalan `ikon-`; daftar `id` di `docs/aset/README.md` §6 | Hasil Gerbang 1 |
| 03 §2.7 | Ganti "Warna diatur dari `utama.css` lewat `data-bagian`" menjadi "Warna tertanam sebagai variabel token di `nara.svg` (wajah memakai `--warna-permukaan`); `utama.css` mengatur pose dan gerak" | Pemasangan lebih sederhana, lolos CSP, dan aman di mode kontras tinggi |
| 04 §4 | Muat cuplikan `@font-face`, wajah cadangan bermetrik, `font-size-adjust: 0.536`, dan *preload* huruf (S7) | Kontrak huruf |
| 04 §6.2 | `<nw-neraca>` dapat memakai bagian `#logo` dan `#tiang` selain tiga bagian semula | Bagian tambahan di `logo.svg` |
| 04 §9 | Masukkan semua aset yang dimuat situs ke daftar *precache* | `<use>` dan Nara harus tetap tampil saat luring |
| 04 §10 | Beri tombol video bingkai `1px solid var(--warna-garis)` | Masalah 8 |
| 05 §4 NW-02 | Tambahkan `color`, `dark-mode`, `install-web-app` ke *MWG utama* | Panduan yang ternyata relevan |
| 07 §4 | Samakan prompt NW-02 dengan prompt yang dipakai sekarang (batas Nara 15 KB, blok kerja paralel, keputusan K-11) | Prompt di dokumen tertinggal |
| CI (Jalur A) | Jalankan `node docs/aset/alat/periksa-aset.mjs` dan `python3 docs/aset/alat/periksa-huruf.py` di `npm run periksa` | Agar batas berat, aturan SVG, kontras, dan kelengkapan huruf tetap terjaga |
| `.gitignore` (Jalur A) | Tambahkan `__pycache__/` | Mencegah berkas sementara Python ikut ter-*commit* bila alat aset dijalankan sebagai modul |

## Lisensi

| Aset | Lisensi |
| --- | --- |
| Ilustrasi, Nara, logo, *favicon*, ikon aplikasi, sampul video, ikon khusus, wajah Cek Perasaan | CC BY-NC-SA 4.0 (K-10), Neraca Warga 2026, pengembang media I Wayan Gede Griyawana; dibuat bersama Claude (agen Jalur C) |
| Skrip di `docs/aset/alat/` | MIT |
| Plus Jakarta Sans 2.071 | SIL OFL 1.1, The Plus Jakarta Sans Project Authors (Tokotype); salinan utuh `assets/font/OFL.txt` |
| Lucide 1.87.0 | ISC (Lucide Icons and Contributors); 14 ikon turunan Feather juga MIT (Cole Bemis); salinan utuh `assets/ikon/LISENSI-LUCIDE.txt` |

### Modern Web Guidance

Alur 04 §12 dijalankan dengan `--skill-version 2026_11_26-0b45137d`: enam kueri *search* dan sepuluh panduan *retrieve* di Gerbang 2 (daftar lengkap di `docs/spek/NW-02.md` S13). Saat pembangunan, empat panduan wajib diambil ulang dan dicocokkan dengan hasil akhir.

- **`icons`**: *sprite* satu berkas dengan 48 `<symbol>` yang membawa `viewBox` dan atribut gayanya sendiri, karena panduan mencatat bahwa `viewBox` harus berada di simbol dan gaya tidak menyeberang batas `<use>`. Warna lewat `currentColor`; ilustrasi memakai variabel token di atribut `fill` dan `stroke`, sesuai contoh `fill="var(--icon-accent, currentColor)"` di panduan. `id` diberi awalan `ikon-` agar tidak bentrok bila *sprite* disisipkan. Ikon dekoratif `aria-hidden="true"`; tombol ikon wajib bernama. Rujukan `<use>` ke berkas lain hanya dari asal yang sama (dicatat untuk Jalur A).
- **`deliver-optimized-decorative-images`**: panduan ini untuk gambar latar CSS dengan `image-set()`. Tidak ada aset NW-02 yang dipasang sebagai latar CSS. Sampul video tetap `<img>` di dalam tombol karena panduan memperingatkan bahwa gambar di CSS tidak terlihat oleh *preload scanner*. Prinsip "kirim berkas terkecil" diterapkan lewat WebP, PNG berpalet, dan SVG ringkas.
- **`visually-stable-font-fallbacks`**: `font-size-adjust: 0.536` (sama dengan tinggi-x huruf, sehingga tetap berlaku sebelum huruf termuat) ditambah wajah cadangan bermetrik (`size-adjust`, `ascent-override`, `descent-override`) untuk peramban tanpa `font-size-adjust`, sesuai strategi cadangan panduan.
- **`accessibility`**: semua gambar dekoratif memakai `aria-hidden="true"` atau `alt=""`; teks alternatif untuk pemakaian informatif tersedia di README §2; nama berkas memakai tanda hubung.
- **`color`**, **`dark-mode`**: kontras dihitung di kedua tema; *forced colors* diuji dengan emulasi Chromium dan mengungkap Masalah 1; tidak ada `forced-color-adjust: none`.
- **`install-web-app`**, **`performance`**, **`optimize-image-priority`**, **`optimize-preload-priority`**: ikon 192 dan 512 (`any` dan `maskable`) serta `apple-touch-icon` tanpa transparansi; satu *preload* huruf dengan `crossorigin`; sampul dengan `width`, `height`, dan `loading="lazy"`.
- Diperiksa tetapi tidak dipakai: `image-set()` untuk sampul (alasan di atas) dan sistem ikon *mask* CSS dari panduan `icons`, karena ikon situs dipasang lewat `<use>` sesuai kontrak 03 §2.6.
