# Aset visual Neraca Warga

Dokumen ini adalah buku pegangan semua aset visual situs: logo, pemandu Nara, ilustrasi, ikon, huruf, ikon aplikasi, dan sampul video. Folder `assets/gambar/`, `assets/ikon/`, `assets/font/`, dan `docs/aset/` dimiliki Jalur C (05 §3). Rincian keputusan ada di `docs/spek/NW-02.md`, sedangkan hasil uji ada di `docs/laporan/NW-02-uji.md`.

## 1. Cara membaca daftar aset

- **Berat** adalah ukuran berkas akhir (1 KB = 1000 bait). Batas dan targetnya ada di `docs/spek/NW-02.md` S1.
- **Peran** menunjukkan cara aset dibaca pembaca layar. *Dekoratif* berarti disembunyikan (`aria-hidden="true"` atau `alt=""`) karena teks di dekatnya sudah menjelaskan isinya.
- **Teks alternatif** dipakai hanya bila suatu saat gambar menjadi informatif (`role="img"` dan `aria-label`, atau `alt` pada `<img>`).
- Folder `contoh-gaya/` menyimpan contoh Gerbang 1 dan pratinjau Gerbang 2 sebagai riwayat. Isinya bukan aset situs.

## 2. Daftar berkas

| Berkas | Dimensi | Berat | Peran | Teks alternatif bila informatif |
| --- | --- | --- | --- | --- |
| `assets/gambar/logo.svg` | `viewBox` 120 × 120 | 1,1 KB | Dekoratif di dalam tautan bernama "Neraca Warga" | Tidak perlu |
| `assets/gambar/nara/nara.svg` | `viewBox` 120 × 120 | 3,2 KB | Dekoratif; isi percakapan ada di balon teks | Tidak perlu |
| `assets/gambar/mulai.svg` | `viewBox` 360 × 240 | 6,5 KB | Dekoratif | Tiga siswa dilihat dari belakang mengangkat tangan: tangan kiri untuk kewajiban, tangan kanan untuk hak, dan kedua tangan untuk keduanya. |
| `assets/gambar/amati.svg` | `viewBox` 360 × 240 | 3,6 KB | Dekoratif | Seorang siswa mengamati grafik batang yang naik melalui kaca pembesar. |
| `assets/gambar/selidiki.svg` | `viewBox` 360 × 240 | 7,7 KB | Dekoratif | Tiga siswa berdiskusi di meja sambil mengisi LKPD. |
| `assets/gambar/uji.svg` | `viewBox` 360 × 240 | 4,6 KB | Dekoratif | Kartu soal dengan satu pilihan bertanda centang. |
| `assets/gambar/renungkan.svg` | `viewBox` 360 × 240 | 4,5 KB | Dekoratif | Seorang siswi duduk tenang dengan mata terpejam. |
| `assets/gambar/berkarya.svg` | `viewBox` 360 × 240 | 6,8 KB | Dekoratif | Dua siswa, salah satunya berkursi roda, memasang poster kampanye bergambar hati, dua orang bergandengan tangan, dan pengeras suara. |
| `assets/gambar/kasus-1.svg` | `viewBox` 360 × 240 | 3,3 KB | Dekoratif | Ponsel dengan beberapa gelembung komentar. |
| `assets/gambar/kasus-2.svg` | `viewBox` 360 × 240 | 5,3 KB | Dekoratif | Dua gerbang sekolah yang berhadapan dengan bola futsal di jalan di antaranya. |
| `assets/gambar/kasus-3.svg` | `viewBox` 360 × 240 | 6,0 KB | Dekoratif | Persimpangan jalan dengan zebra cross dan helm di atas sepeda motor yang diparkir. |
| `assets/gambar/kasus-4.svg` | `viewBox` 360 × 240 | 4,3 KB | Dekoratif | Bukit berhutan dengan mata air yang mengalir menjadi sungai menuju desa. |
| `assets/gambar/404.svg` | `viewBox` 360 × 240 | 2,4 KB | Dekoratif | Neraca yang miring di samping papan penunjuk arah kosong. |
| `assets/gambar/kerumunan.svg` | Akar `viewBox` 100 × 100 berisi delapan `<svg data-tokoh>`: siswa, siswi, guru, petani, nakes, lansia, kursi-roda, ibu | 21,9 KB | Dekoratif (panggung halaman depan `aria-hidden`); diambil sekali dan disalin per warga oleh `sambut.js` (GT-01) | Tidak perlu |
| `assets/gambar/sampul-video.webp` | 1280 × 720 px | 21,2 KB | Dekoratif (`alt=""`) di dalam tombol bernama "Putar video: …" | Tidak perlu |
| `assets/ikon/sprite.svg` | 49 simbol, `viewBox` 24 × 24 | 15,5 KB | Dekoratif; tombol yang hanya berisi ikon wajib punya nama | Tidak perlu |
| `assets/ikon/favicon.svg` | `viewBox` 32 × 32 | 0,6 KB | Ikon tab peramban | Tidak perlu |
| `assets/ikon/ikon-192.png` | 192 × 192 px | 2,6 KB | Ikon aplikasi (`purpose: any`) | Tidak perlu |
| `assets/ikon/ikon-512.png` | 512 × 512 px | 5,4 KB | Ikon aplikasi (`purpose: any`) | Tidak perlu |
| `assets/ikon/ikon-maskable-512.png` | 512 × 512 px | 4,8 KB | Ikon aplikasi (`purpose: maskable`) | Tidak perlu |
| `assets/ikon/apple-touch-icon.png` | 180 × 180 px, tanpa transparansi | 2,2 KB | Ikon layar utama iPhone dan iPad | Tidak perlu |
| `assets/font/plus-jakarta-sans-var-latin.woff2` | Berat 400–800 | 18,2 KB | Huruf seluruh situs | Tidak perlu |
| `assets/font/league-spartan-judul-latin.woff2` | Berat 700 (statis) | 10,9 KB | Huruf judul `index.html` (halaman depan dan Beranda, GT-01) | Tidak perlu |
| `assets/font/OFL.txt`, `assets/font/OFL-league-spartan.txt`, `assets/ikon/LISENSI-LUCIDE.txt` | Teks | 4,4 KB; 4,4 KB; 3,2 KB | Salinan utuh lisensi | Tidak perlu |
| `docs/aset/nara-lembar-pose.png` | 1400 × 800 px | 96,8 KB | Dokumentasi enam pose Nara (200 px dan 48 px, tema terang dan gelap) | Tidak dimuat situs |
| `docs/aset/sumber/` | Tiga SVG induk | Tidak dibatasi | Induk ikon aplikasi, ikon khusus, dan sampul | Tidak dimuat situs |
| `docs/aset/alat/` | Delapan skrip | Tidak dibatasi | Pembuat dan pemeriksa aset (bagian 9) | Tidak dimuat situs |

## 3. Aturan warna

1. **Token** dari 03 §2.2 ditulis di atribut warna SVG dengan nilai cadangan tema terang, misalnya `fill="var(--warna-hak, #1F4FA3)"`. Ilustrasi yang dipasang dengan `<use>` dan Nara yang dimasukkan ke halaman ikut berganti tema secara otomatis. Nilai cadangan dipakai bila berkas dibuka sebagai `<img>`.
2. **Warna tetap** (keputusan P1) hanya untuk empat warna kulit (`#F1C8A4`, `#C98C5A`, `#8F5A36`, `#6B4428`), rambut `#2A201B`, putih `#FFFFFF` (kemeja, jilbab, kertas), biru tua seragam `#1E3354`, detail wajah `#1F2328`, dan garis tulisan di kertas `#57606A`. Warna kulit tokoh tidak boleh berubah hanya karena tema.
3. **Benda di atas kertas putih** memakai nilai tema terang dari token, karena kertasnya tetap putih di kedua tema.
4. **Cat jalan dan bola futsal** (zebra cross, marka, bola) memakai putih tetap dan detail gelap tetap, karena warna aslinya memang begitu.
5. **Gambar raster dan *favicon*** tidak bisa ikut tema, sehingga memakai nilai tetap: ubin `#0E6B68`, tanda putih, piring `#F6B26B` dan `#8DB5FF`. Sampul video memakai nilai tema gelap.
6. **Ikon *sprite*** memakai `currentColor`, sehingga warnanya mengikuti teks di sekitarnya.
7. **Wajah Nara** memakai token `--warna-permukaan`. Di mode kontras tinggi token ini menjadi warna sistem `Canvas`, sehingga fitur wajah tetap kontras terhadap kepala (`LinkText`).
8. **Kerumunan warga** (GT-01): warna kulit memakai `var(--kulit, <salah satu dari empat warna kulit>)`. Kelas `kulit-1` s.d. `kulit-4` di `utama.css` mengisi `--kulit` per warga dengan empat warna kulit tetap yang sama, sehingga satu tokoh bisa tampil dengan warna kulit berbeda tanpa berkas baru. Warna lain mengikuti aturan 1 dan 2.
9. **Mode kontras tinggi**: jangan memakai `forced-color-adjust: none` demi tampilan. Token di `utama.css` sudah dipetakan ke warna sistem, sehingga ilustrasi menjadi gambar garis yang tetap terbaca.

Kontras setiap pasangan warna dihitung oleh `periksa-aset.mjs --rinci` dan dicatat di laporan uji. Semua pasangan bernilai paling sedikit 3:1.

## 4. Cara pasang

Cuplikan ini sama dengan `docs/spek/NW-02.md` S9 dan sudah lolos `html-validate` dengan aturan repositori.

**Ilustrasi** (ikut tema otomatis):

```html
<svg class="ilustrasi" viewBox="0 0 360 240" aria-hidden="true"><use href="assets/gambar/selidiki.svg#gambar"></use></svg>
<!-- bila informatif -->
<svg class="ilustrasi" viewBox="0 0 360 240" role="img" aria-label="Tiga siswa berdiskusi di meja sambil mengisi LKPD."><use href="assets/gambar/selidiki.svg#gambar"></use></svg>
```

```css
.ilustrasi { display: block; inline-size: 100%; block-size: auto; }
```

**Nara**: `<nw-nara>` mengambil `nara.svg` sekali, mengurainya dengan `DOMParser` sebagai `image/svg+xml`, lalu memasukkannya dengan `document.importNode`.

```css
nw-nara svg { display: block; inline-size: 100%; block-size: auto; }
nw-nara [data-wajah] { display: none; }
nw-nara[pose="menyapa"] [data-wajah="menyapa"],
nw-nara[pose="bertanya"] [data-wajah="bertanya"],
nw-nara[pose="berpikir"] [data-wajah="berpikir"],
nw-nara[pose="seimbang"] [data-wajah="seimbang"],
nw-nara[pose="miring"] [data-wajah="miring"],
nw-nara[pose="empati"] [data-wajah="empati"] { display: inline; }
nw-nara [data-bagian="lengan"] { transform-origin: 60px 61.5px; }
nw-nara :is([data-bagian="piring-kiri"], [data-bagian="piring-kanan"]) { transform-box: fill-box; transform-origin: 50% 0; }
/* contoh: lengan miring dan piring tetap tegak */
nw-nara[pose="miring"] [data-bagian="lengan"] { rotate: 8deg; }
nw-nara[pose="miring"] :is([data-bagian="piring-kiri"], [data-bagian="piring-kanan"]) { rotate: -8deg; }
```

**Kerumunan** (GT-01): `halaman/sambut.js` mengambil `kerumunan.svg` sekali dengan `fetch`, mengurainya dengan `DOMParser`, lalu menyalin `<svg data-tokoh>` yang dipilih ke setiap warga dengan `importNode`. Langkah dan perjalanan memakai animasi CSS; letak, kecepatan, kedalaman, dan warna kulit diisi lewat variabel dan kelas CSS (`docs/spek/GT-01.md` R5.3).

**Logo** di kepala halaman:

```html
<a class="logo" href="index.html"><svg class="logo-gambar" viewBox="0 0 120 120" aria-hidden="true"><use href="assets/gambar/logo.svg#logo"></use></svg>Neraca Warga</a>
```

**Ikon**:

```html
<svg class="ikon" aria-hidden="true"><use href="assets/ikon/sprite.svg#ikon-salin"></use></svg>
```

```css
.ikon { inline-size: 1.25em; block-size: 1.25em; flex: none; }
```

**Sampul video**:

```html
<img src="assets/gambar/sampul-video.webp" alt="" width="1280" height="720" loading="lazy" decoding="async">
```

Catatan untuk Jalur A:

- Rujukan `<use>` ke berkas lain hanya bekerja bila situs dibuka lewat `http` atau `https` dari asal yang sama, seperti GitHub Pages. Semua berkas di bagian 2 yang dimuat situs perlu masuk daftar *precache* *service worker* agar tetap tampil saat luring.
- Di tema gelap, latar sampul (`#0F1720`) sama dengan warna kertas halaman. Bingkai tipis `1px solid var(--warna-garis)` pada tombol video membuat batas sampul tetap terlihat.
- Di mode proyektor dan cetak, ilustrasi dan Nara dekoratif boleh disembunyikan (03 §8, §9).

## 5. Nara

| Bagian (`data-bagian`) | Isi | Catatan gerak |
| --- | --- | --- |
| `lengan` | Batang lengan, dua pengait, dan kedua piring | Berputar pada poros (60; 61,5) |
| `piring-kiri` | Tali dan piring jingga (kewajiban), di dalam `lengan` | `transform-box: fill-box; transform-origin: 50% 0`, diputar balik agar tetap tegak |
| `piring-kanan` | Tali dan piring biru (hak), di dalam `lengan` | Sama dengan `piring-kiri` |
| `tiang` | Kepala berleher, tiang, poros, dan alas | Diam |
| `wajah` | Enam kelompok `data-wajah` | Hanya satu yang tampil |

| Pose (`data-wajah`) | Ciri wajah | Dipakai saat (03 §2.7) |
| --- | --- | --- |
| `menyapa` | Mata oval, senyum | Pembuka dan salam (tampil bawaan) |
| `bertanya` | Alis kiri naik, senyum kecil | Pertanyaan |
| `berpikir` | Mata melirik ke atas, satu alis, mulut miring | Menunggu jawaban terbuka |
| `seimbang` | Mata melengkung senang, senyum lebar terbuka | Jawaban tepat dan akhir stasiun |
| `miring` | Mata oval, mulut lurus | Jawaban belum tepat (lengan miring 8°) |
| `empati` | Mata terpejam lembut, alis dalam sedikit naik | Cek Perasaan P-03 sampai P-06 |

Aturan berkas: tanpa `<style>`, atribut `style`, `<script>`, atribut `on*`, atribut `id`, dan rujukan `url(`. Akar membawa `aria-hidden="true"`. Lembar pose ada di `docs/aset/nara-lembar-pose.png`; keenam wajah tetap dapat dibedakan pada 48 px.

## 6. Daftar `id` ikon

Semua simbol memakai `viewBox="0 0 24 24"`, garis 2, ujung bulat, dan `currentColor`. Ikon Lucide disalin apa adanya dari `lucide-static` 1.87.0.

| Kelompok | `id` → nama Lucide | Kegunaan |
| --- | --- | --- |
| Navigasi | `ikon-menu` → `menu`; `ikon-tutup` → `x`; `ikon-sebelumnya` → `arrow-left`; `ikon-berikutnya` → `arrow-right`; `ikon-buka` → `chevron-down`; `ikon-ruang-baca` → `book-open`; `ikon-glosarium` → `book-a`; `ikon-guru` → `presentation`; `ikon-tautan-luar` → `external-link`; `ikon-cari` → `search` | Menu, tutup, tombol stasiun sebelumnya dan berikutnya, akordeon, tautan Ruang Baca, Glosarium, Ruang Guru, tautan luar, pencarian |
| Tema | `ikon-tema-otomatis` → `sun-moon`; `ikon-tema-terang` → `sun`; `ikon-tema-gelap` → `moon` | Pemilih tema |
| Aksi | `ikon-salin` → `copy`; `ikon-centang` → `check`; `ikon-cetak` → `printer`; `ikon-hapus` → `trash-2`; `ikon-ulangi` → `rotate-ccw`; `ikon-putar` → `play`; `ikon-jeda` → `pause`; `ikon-pasang` → `download`; `ikon-muat-ulang` → `refresh-cw` | Tombol salin (centang setelah berhasil, IM-09), *chip* dan langkah selesai (IM-24), cetak, hapus data, ulangi, putar dan jeda video, pasang aplikasi, muat ulang |
| Status | `ikon-berhasil` → `circle-check`; `ikon-info` → `info`; `ikon-peringatan` → `triangle-alert`; `ikon-bahaya` → `circle-x`; `ikon-luring` → `wifi-off`; `ikon-lencana` → `award` | Umpan balik berwarna (warna tidak pernah sendirian), status luring, lencana |
| Belajar | `ikon-petunjuk` → `lightbulb`; `ikon-bantuan` → `life-buoy`; `ikon-telepon` → `phone`; `ikon-timer` → `timer`; `ikon-kelompok` → `users` | Petunjuk, kartu bantuan, nomor layanan, pengatur waktu dan "ikon jam" IM-26, kerja kelompok |
| Stasiun | `ikon-stasiun-mulai` → `hand`; `ikon-stasiun-amati` → `eye`; `ikon-stasiun-selidiki` → `file-search`; `ikon-stasiun-uji` → `clipboard-check`; `ikon-stasiun-renungkan` → `sprout`; `ikon-stasiun-berkarya` → `megaphone` | Kartu Beranda dan rekap perjalanan |
| Ruang Baca | `ikon-lembaga` → `landmark` | Jenis *Kelembagaan* di Peta Pasal (Pasal 24 ayat (2)) dan judul Pohon Peradilan (NW-07, keputusan YAN P1) |

| Ikon khusus | Gambar | Warna yang disarankan |
| --- | --- | --- |
| `ikon-hak` | Perisai dengan garis tengah tegak | `color: var(--warna-hak)` |
| `ikon-kewajiban` | Tangan terbuka ke atas memberi hati | `color: var(--warna-kewajiban)` |
| `ikon-neraca` | Neraca kecil | `color: var(--warna-seimbang)` |

| Wajah Cek Perasaan | Pilihan (02 §2.2) | Ciri gambar |
| --- | --- | --- |
| `ikon-wajah-senang` | P-01 Senang | Mata melengkung, mulut terbuka lebar |
| `ikon-wajah-biasa` | P-02 Biasa saja | Mata titik, mulut garis lurus |
| `ikon-wajah-lelah` | P-03 Lelah | Mata terpejam, mulut kecil menguap |
| `ikon-wajah-cemas` | P-04 Cemas | Alis naik di tengah, mulut bergelombang |
| `ikon-wajah-sedih` | P-05 Sedih | Mulut melengkung turun, tanpa air mata |
| `ikon-wajah-kesal` | P-06 Kesal | Alis turun ke tengah, mulut lurus agak miring |

Bidang wajah Cek Perasaan memakai `fill="currentColor" fill-opacity=".12"`, sehingga tampak sebagai lingkaran lembut berwarna sama dengan garisnya.

## 7. Huruf

Plus Jakarta Sans 2.071 (Tokotype) dari repositori Google Fonts, *commit* `a3ce071`. Sumbu berat dibatasi 400–800 dan karakternya dipangkas ke huruf Latin yang dipakai situs. Fitur yang dipertahankan: `kern`, `liga`, `calt`, `ccmp`, `locl`, `mark`, `tnum`, `case`. Huruf miring tidak disertakan (P5).

```css
@font-face {
  font-family: "Plus Jakarta Sans";
  src: url("../font/plus-jakarta-sans-var-latin.woff2") format("woff2");
  font-weight: 400 800;
  font-style: normal;
  font-display: swap;
}
/* Cadangan bermetrik sama untuk peramban tanpa font-size-adjust (dihitung dengan Capsize) */
@font-face {
  font-family: "Plus Jakarta Sans Cadangan";
  src: local("Arial"), local("ArialMT");
  ascent-override: 98.88%;
  descent-override: 21.15%;
  line-gap-override: 0%;
  size-adjust: 104.98%;
}
:root { --huruf-isi: "Plus Jakarta Sans", "Plus Jakarta Sans Cadangan", system-ui, "Segoe UI", Roboto, sans-serif; }
body { font-size-adjust: 0.536; }
```

```html
<link rel="preload" href="assets/font/plus-jakarta-sans-var-latin.woff2" as="font" type="font/woff2" crossorigin>
```

Nilai cadangan lain: Segoe UI `ascent-override: 98.33%; descent-override: 21.03%; size-adjust: 105.56%`; Roboto `ascent-override: 98.66%; descent-override: 21.10%; size-adjust: 105.21%`.

**Huruf judul `index.html`** (GT-01 S7): League Spartan 2.002 (`googlefonts/league-spartan` *commit* `27341b9`, lewat `ofl/leaguespartan/LeagueSpartan[wght].ttf` di repositori Google Fonts). Dibuat satu *instance* statis tebal 700 dengan rentang karakter yang sama, hanya untuk `h1#judul` di halaman depan dan Beranda. Judul memakai `font-size-adjust: none` dan cadangan bermetrik sama dari Arial Bold.

```css
@font-face {
  font-family: "League Spartan";
  src: url("../font/league-spartan-judul-latin.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "League Spartan Cadangan";
  src: local("Arial Bold"), local("Arial-BoldMT");
  font-weight: 700;
  font-style: normal;
  ascent-override: 74.40%;
  descent-override: 23.38%;
  line-gap-override: 0%;
  size-adjust: 94.08%;
}
```

```html
<!-- hanya di index.html, tepat setelah preload Plus Jakarta Sans -->
<link rel="preload" href="assets/font/league-spartan-judul-latin.woff2" as="font" type="font/woff2" crossorigin>
```

## 8. Lisensi

| Aset | Lisensi | Pemegang hak dan tahun |
| --- | --- | --- |
| Skrip di `docs/aset/alat/` | MIT, sama dengan kode situs | Neraca Warga, 2026 |
| Ilustrasi (termasuk kerumunan warga), Nara, logo, *favicon*, ikon aplikasi, sampul video, ikon khusus, dan wajah Cek Perasaan | CC BY-NC-SA 4.0 (keputusan K-10) | Neraca Warga, pengembang media I Wayan Gede Griyawana, 2026; dibuat bersama Claude (agen Jalur C) |
| Huruf Plus Jakarta Sans | SIL OFL 1.1, salinan utuh di `assets/font/OFL.txt` | The Plus Jakarta Sans Project Authors (Tokotype), 2020 |
| Huruf League Spartan | SIL OFL 1.1, salinan utuh di `assets/font/OFL-league-spartan.txt` | The League Spartan Project Authors, 2020 |
| Ikon Lucide 1.87.0 | ISC; 14 ikon turunan Feather (misalnya `x`, `check`, `search`) juga berlisensi MIT; salinan utuh di `assets/ikon/LISENSI-LUCIDE.txt` | Lucide Icons and Contributors, 2026; Cole Bemis (Feather), sejak 2013 |

Setiap berkas SVG buatan Neraca Warga memuat catatan lisensi singkat di dalam komentar. Huruf yang sudah dipangkas tetap bernama Plus Jakarta Sans dan League Spartan. Hal ini diizinkan karena kedua huruf tersebut dirilis dengan OFL tanpa *Reserved Font Name*. Kalimat lisensi kedua huruf juga tampil di halaman Tentang (H-TTG-02).

## 9. Membuat ulang dan memeriksa aset

Alat ini dijalankan oleh agen Jalur C, tidak dimuat situs, dan bukan *build step* situs. Prasyarat: Node 22 dengan paket pengembangan repositori (Playwright), Python 3 dengan `fonttools`, `brotli`, dan `Pillow`, serta `rsvg-convert`.

| Alat | Fungsi | Perintah (dari akar repositori) |
| --- | --- | --- |
| `buat-ilustrasi.py` | Menggambar ulang sembilan ilustrasi dan induk sampul dari kode (perangkat tokoh dan adegan). `selidiki.svg` dan `kasus-4.svg` digambar langsung sebagai SVG dan disunting langsung | `python3 docs/aset/alat/buat-ilustrasi.py [nama ...]` |
| `buat-png.py` | Merender ikon aplikasi PNG dan sampul WebP dari induk di `docs/aset/sumber/` | `python3 docs/aset/alat/buat-png.py` |
| `buat-sprite.mjs` | Menyusun `sprite.svg` dari `lucide-static` 1.87.0 dan `docs/aset/sumber/ikon-khusus.svg` | `node docs/aset/alat/buat-sprite.mjs <folder paket lucide-static>` |
| `buat-kerumunan.py` | Menggambar ulang `kerumunan.svg` (delapan tokoh warga, tampak tiga perempat menghadap kanan) dengan perangkat tokoh dari `buat-ilustrasi.py` (GT-01) | `python3 docs/aset/alat/buat-kerumunan.py` |
| `buat-huruf.py` | Memangkas huruf sumber menjadi WOFF2: huruf isi (sumbu berat 400–800) atau, dengan `--judul`, huruf judul (*instance* tebal 700, GT-01) | `python3 docs/aset/alat/buat-huruf.py <PlusJakartaSans[wght].ttf>` atau `python3 docs/aset/alat/buat-huruf.py --judul <LeagueSpartan[wght].ttf>` |
| `lembar-pose.mjs` | Memotret lembar pose Nara; dengan `--etalase <folder>` memotret semua aset pada 360 px dan 1366 px, tema terang, gelap, dan kontras tinggi | `node docs/aset/alat/lembar-pose.mjs` |
| `periksa-aset.mjs` | Uji A-01, A-02, A-03, A-04 (kontras), A-07, dan A-08; `--rinci` mencetak tabel kontras | `node docs/aset/alat/periksa-aset.mjs` |
| `periksa-huruf.py` | Uji A-06: semua karakter di halaman, data, naskah, dan 02-SPESIFIKASI-KONTEN tersedia di huruf isi; judul `index.html` tersedia di League Spartan; berat kedua huruf ≤ 90 KB | `python3 docs/aset/alat/periksa-huruf.py` |

Langkah menambah ilustrasi baru:

1. Tulis fungsi adegan baru di `buat-ilustrasi.py` dengan perangkat yang sudah ada (`latar`, `garis_tepi`, `kepala_depan`, `badan_depan`, dan seterusnya), lalu daftarkan di `ADEGAN`.
2. Jalankan `buat-ilustrasi.py <nama>`, lalu `periksa-aset.mjs` dan `lembar-pose.mjs --etalase` untuk melihat hasilnya di kedua tema dan mode kontras tinggi.
3. Tambahkan baris berkas baru di bagian 2 dan di daftar `ILUSTRASI` pada `periksa-aset.mjs` serta `lembar-pose.mjs`.

## 10. Riwayat

| Tanggal | Perubahan |
| --- | --- |
| 4 Desember 2026 | NW-02: logo, Nara dengan enam pose, sebelas ilustrasi, sampul video, *sprite* 48 ikon (39 Lucide, 3 ikon khusus, 6 wajah Cek Perasaan), *favicon*, empat ikon aplikasi, huruf Plus Jakarta Sans, tujuh alat, dan lembar pose. |
| 9 Desember 2026 | GT-01: ilustrasi kerumunan warga (delapan tokoh, `buat-kerumunan.py`), huruf judul League Spartan 700 beserta salinan lisensinya, `buat-huruf.py --judul`, aturan warna kulit kerumunan, serta pemeriksaan kerumunan dan huruf judul di `periksa-aset.mjs` dan `periksa-huruf.py`. |
