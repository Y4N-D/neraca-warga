# Rencana Kerja — Neraca Warga

## 1. Cara kerja: gerbang per fitur

Pekerjaan dipecah menjadi fitur **NW-01 s.d. NW-12**. Awalan *NW* (Neraca Warga) sengaja berbeda dari F-xx dan JS-xx milik Ruang Setara agar tidak tertukar. Perubahan gaya tampilan yang diminta YAN di luar daftar itu memakai awalan **GT** (gaya tampilan), misalnya GT-01 dan GT-02 (§4). Setiap fitur melewati gerbang berikut:

| Tahap | Yang dikerjakan agen | Agen berhenti? | Yang diserahkan |
| --- | --- | --- | --- |
| **Gerbang 1 — Rencana** | Membaca dokumen terkait, lalu menulis bagian *Rencana* di `docs/spek/NW-xx.md`: lingkup, berkas yang disentuh, pendekatan, panduan MWG yang akan diambil, risiko, pertanyaan untuk YAN | Ya, menunggu persetujuan YAN | ZIP kecil berisi dokumen yang berubah + pesan *commit* |
| **Gerbang 2 — Spesifikasi** | Melengkapi `docs/spek/NW-xx.md`: kerangka *markup*, keadaan komponen, data yang dipakai, skenario uji, hasil `search`/`retrieve` MWG | Ya, menunggu persetujuan YAN | ZIP kecil + pesan *commit* |
| **Bangun → Uji** | Membuat kode, menjalankan semua pemeriksaan (06-RENCANA-UJI), menulis `docs/laporan/NW-xx-uji.md` | — | — |
| **Serah terima** | Mengikuti *Cara Menyerahkan Hasil* (AGENTS.md §6) | Ya | ZIP berisi hanya berkas baru/berubah, daftar berkas berubah, tangkapan layar, pesan *commit*, langkah GitHub Desktop |

Fitur berukuran **S** boleh menggabungkan Gerbang 1 dan 2 bila YAN setuju.

**Persetujuan naskah.** Ucapan Nara (02 §15) berstatus draf. YAN memeriksa naskah lewat `docs/laporan/verifikasi-konten.md` hasil NW-03, paling lambat sebelum NW-06 dimulai. Kartu yang belum disetujui tidak tampil di situs (kecuali pratinjau `?pratinjau=draf`), sehingga pembangunan tetap bisa diuji.

## 2. Peta fitur dan ketergantungan

```mermaid
flowchart LR
  NW01["NW-01 Kerangka"] --> NW04["NW-04 Mesin Percakapan, Progres, Lencana"]
  NW02["NW-02 Aset Visual dan Nara"] --> NW04
  NW03["NW-03 Data Konten dan Naskah"] --> NW04
  NW04 --> NW05["NW-05 Ruang Baca dan Glosarium"]
  NW03 --> NW05
  NW05 --> GT01["GT-01 Gaya Tampilan Halaman Depan dan Beranda"]
  GT01 --> GT02["GT-02 Contoh Tampilan Halaman Materi"]
  GT02 --> GT03["GT-03 Pola C untuk Halaman yang Sudah Jadi"]
  GT03 --> NW06
  NW04 --> NW06["NW-06 Mulai dan Amati"]
  NW02 --> NW06
  GT02 --> NW06
  NW05 --> NW07["NW-07 Interaktif Ruang Baca"]
  NW06 --> NW07
  NW07 --> NW08["NW-08 Selidiki LKPD"]
  NW08 --> NW09["NW-09 Uji"]
  NW09 --> NW10["NW-10 Renungkan dan Berkarya"]
  NW10 --> NW11["NW-11 Mode Guru"]
  NW11 --> NW12["NW-12 PWA, Transisi, Rilis 1.0"]
```

## 3. Jalur paralel (tiga sesi Claude)

Agar tiga sesi bisa bekerja bersamaan tanpa saling menimpa berkas, **setiap folder dimiliki satu jalur**:

| Jalur | Fokus | Fitur | Folder milik jalur |
| --- | --- | --- | --- |
| **A — Mesin** | HTML, CSS, JS, *service worker*, uji | NW-01, NW-04 s.d. NW-12 | `*.html`, `assets/css/`, `assets/js/`, `assets/vendor/`, `sw.js`, `manifest.webmanifest`, `tests/` (kecuali milik B), `.github/`, `package.json` |
| **B — Konten** | Data JSON, naskah percakapan, pemeriksa konten, laporan verifikasi | NW-03 (lalu pemeliharaan konten dan naskah) | `assets/data/` (termasuk `assets/data/percakapan/`), `tests/skema/` (termasuk `pengecualian-modul.json`, `rapikan.mjs`, dan `bersama.mjs`), `tests/periksa-data.mjs`, `tests/periksa-modul.mjs`, `tests/periksa-naskah.mjs`, `docs/laporan/verifikasi-konten.md` |
| **C — Visual** | Logo, ikon, ilustrasi, font, Nara | NW-02 (lalu ilustrasi tambahan) | `assets/gambar/` (termasuk `assets/gambar/nara/`), `assets/ikon/`, `assets/font/`, `docs/aset/` (termasuk pemeriksa aset di `docs/aset/alat/`; Jalur A hanya menjalankannya lewat `npm run periksa`) |

Aturan koordinasi:

1. Kontrak bersama adalah **skema data dan naskah** (04 §7, termasuk §7.6), **nama berkas aset** (§4 NW-02, termasuk bagian bernama SVG Nara), dan **token desain** (03 §2). Perubahan kontrak harus disetujui YAN dan dicatat di dokumen terkait.
2. Jalur A tidak mengubah isi JSON; bila menemukan kesalahan konten, A mencatatnya untuk B. Jalur B tidak mengubah HTML; teks bacaan di HTML disalin A dari 02-SPESIFIKASI-KONTEN.
3. Setiap sesi dimulai dari **isi repositori GitHub terbaru** (`Y4N-D/neraca-warga`, cabang `main`) yang diambil agen sendiri. ZIP dari YAN hanya cadangan bila GitHub tidak bisa diakses. Bila isi repositori tampak bukan versi terbaru (misalnya tidak memuat hasil fitur yang sudah di-*commit*), agen bertanya dulu.
4. YAN meng-*commit* hasil satu jalur dalam satu waktu. Karena foldernya terpisah, urutan *commit* antarjalur tidak menimbulkan konflik.
5. Temuan yang menjadi tugas fitur atau jalur lain dicatat di `docs/laporan/catatan-masalah.md` (§7). Semua jalur boleh menambah baris di berkas itu; agen fitur tujuan mengubah statusnya.

## 4. Rincian fitur

Ukuran: **S** ≈ 1 sesi, **M** ≈ 2 sesi, **L** ≈ 3 sesi atau lebih. Perkiraan total ±30 sesi, belum termasuk waktu menunggu persetujuan gerbang.

### NW-01 — Kerangka & fondasi · Jalur A · M

- **Tujuan:** semua halaman ada, terhubung, aksesibel, dan bertema.
- **Cakupan:** struktur repositori (04 §3); 22 halaman HTML dengan templat (04 §4), judul unik, `<h1>`, *landmark*, tautan lewati, kepala/kaki identik, penanda stasiun, bilah bawah; `utama.css` (lapisan, token terang/gelap, tipografi, tombol, kartu, tata letak, fokus, target sentuh, *forced colors*); `tema-awal.js` + tema otomatis; `app.js` (menu laci `<dialog>`, `aria-current`, sebelumnya/berikutnya); `inti/penyimpanan.js`, `inti/pengumuman.js`, `inti/gerak.js`; isi lengkap `tentang.html` dari 02 §1 dan §13; `offline.html`, `404.html`; `.nojekyll`, `.gitignore`, `package.json`, CI dasar (validasi HTML, pemeriksa kerangka, uji asap Playwright + axe).
- **Kriteria terima:**
  - Semua 22 halaman terbuka tanpa galat konsol, baik lokal maupun di GitHub Pages (URL relatif).
  - `html-validate` 0 galat; axe 0 pelanggaran *serious/critical* di semua halaman.
  - Keyboard: tautan lewati memindahkan fokus ke `<h1>`; menu laci terbuka/tertutup dengan `Esc`, fokus kembali ke tombol Menu.
  - Lebar 320 px tanpa gulir horizontal; zoom 200% tanpa konten terpotong.
  - Tema gelap mengikuti sistem; tidak ada kedip tema saat dimuat.
  - CI hijau.
- **MWG utama:** `html`, `accessibility`, `css`, `css-layout`, `typography`, `color`, `dark-mode`, `form-factor-adaptation`, `content-first-noise-reduction`, `navigation-drawer`, `natural-interactions`.

### NW-02 — Aset visual dasar · Jalur C · M

- **Cakupan:** logo neraca SVG dengan bagian bernama (`#lengan`, `#piring-kiri`, `#piring-kanan`); **Nara** `assets/gambar/nara/nara.svg` sesuai 03 §2.7 (bagian `data-bagian`, enam ekspresi `data-wajah`, tanpa `<style>`/`style`/`<script>`) beserta lembar pose di `docs/aset/`; `favicon.svg`; ikon aplikasi 192, 512, *maskable* 512, `apple-touch-icon`; `sprite.svg` (±30 ikon Lucide + ikon hak, kewajiban, neraca); font Plus Jakarta Sans variabel *subset* Latin WOFF2 + OFL; ilustrasi 6 stasiun, 4 kasus, 404, dan sampul video lokal (ilustrasi orisinal dengan ikon putar, bukan gambar dari YouTube); 6 ikon wajah Cek Perasaan; `docs/aset/README.md` (daftar berkas, ukuran, lisensi, saran teks alternatif).
- **Kriteria terima:** semua SVG valid dan dioptimalkan (SVGO); ilustrasi ≤ 30 KB, Nara ≤ 15 KB, font ≤ 90 KB; enam pose Nara terbaca pada 48 px dan 200 px dan tidak meniru tokoh mana pun; warna memakai token atau `currentColor` dan terbaca di tema terang/gelap; tanpa adegan kekerasan, foto, atau gambar Buku Siswa; lisensi tercatat.
- **MWG utama:** `icons`, `deliver-optimized-decorative-images`, `optimize-image-priority`, `visually-stable-font-fallbacks`, `accessibility` §6, `color`, `dark-mode`, `install-web-app`.

### NW-03 — Data konten & naskah · Jalur B · L

- **Cakupan:** semua berkas `assets/data/*.json` (04 §7) dari 02-SPESIFIKASI-KONTEN; **naskah percakapan** `assets/data/percakapan/*.json` dari 02 §15 sesuai skema 04 §7.6; skema JSON di `tests/skema/`; `tests/periksa-data.mjs`; `tests/periksa-modul.mjs`; `tests/periksa-naskah.mjs` (AU-11, AU-12; pemeriksaan HTML dijalankan setelah halaman tersedia); `docs/laporan/verifikasi-konten.md` yang mendaftar setiap butir `[DRAF]`, `[VERIFIKASI-PASAL]`, `[DIISI-YAN]` beserta lokasinya, termasuk daftar kartu naskah, dan kotak centang untuk keputusan YAN.
- **Kriteria terima:** pemeriksa data lulus (jumlah butir, komposisi, kunci, pemetaan TP); semua medan `"asal": "modul"` cocok dengan `docs/sumber/modul-ajar.txt`; pemeriksa naskah lulus untuk bagian JSON (setiap pilihan bertanggapan, tidak ada kartu buntu, variabel terizinkan, cadangan ingatan lengkap); tidak ada konten di luar 02; butir berstatus `draf` tercantum di laporan verifikasi.
- **MWG:** tidak ada (bukan kode UI), tetapi patuhi skema 04 §7.

### NW-04 — Mesin percakapan, progres & lencana · Jalur A · L

- **Tujuan:** pola dua arah tersedia untuk semua halaman sebelum halaman-halaman siswa dibangun.
- **Cakupan:** `inti/percakapan.js` (04 §6.1, ADR-09), `<nw-tanya>` (kartu percakapan, 03 §5), `<nw-nara>` (enam pose, 03 §2.7); langkah `info`, `tanya-pilih`, `tanya-banyak`, `tanya-geser`, `tanya-teks`, `tunggu`, dan dukungan `periksa` (fungsi pemeriksaannya dibuat di NW-08); potongan teks (`hidden="until-found"` + cadangan), *Tampilkan semua teks*, *Ulangi percakapan*, pratinjau draf, pembukaan semua potongan bila ada jangkar; ingatan dengan daftar terizinkan; Beranda: N-BER-01 dan N-BER-02 bersama Nara sebagai neraca IM-02. Ditambah cakupan progres lama: `inti/progres.js`; kartu status stasiun dan tombol *Lanjutkan* di Beranda; notifikasi lencana (`popover="manual"`) dan daftar lencana; dialog **Hapus data**; pesan bila penyimpanan tidak tersedia; `inti/polifil.js`; interaksi IM-28 s.d. IM-31.
- **Kriteria terima:**
  - UJ-D1 (Beranda), UJ-D2 (memakai halaman uji dengan naskah contoh), UJ-D5, UJ-D6, UJ-D8, UJ-D9 lulus.
  - Kartu dapat dijawab hanya dengan keyboard; fokus pindah ke gelembung tanggapan; tidak ada pengumuman ganda.
  - Kartu draf tidak tampil tanpa `?pratinjau=draf`; tanpa kartu, semua potongan terbuka.
  - Teks `{…}` tidak pernah tampil mentah; cadangan dipakai bila data tidak ada.
  - Kriteria progres lama: progres bertahan setelah muat ulang; *Hapus data* mengosongkan progres dan ingatan; uji memastikan tidak ada nama di `localStorage`; notifikasi tidak muncul saat dialog modal terbuka; situs tetap berfungsi saat `localStorage` diblokir (disimulasikan).
- **MWG utama:** `accessibility`, `natural-interactions`, `animate-element-entry-exit`, `forms`, `checkbox`, `slider`, `custom-elements`, `accessible-web-components`, `search-hidden-content`, `physics-based-easing`, `individual-transform-properties`, `persistent-toast-notifications`, `dialog`, `privacy`.

### NW-05 — Ruang Baca & Glosarium · Jalur A · M

- **Cakupan:** `ruang-baca.html` + 4 halaman `baca-*.html` (teks 02 §4, `data-asal="modul"`, `data-istilah`, pembungkus `data-potongan` sesuai 02 §15.5); kartu N-RBH-01 dan kartu Ruang Baca yang tidak bergantung pada widget (N-RB1-01 s.d. N-RB1-05, N-RB2-01 s.d. N-RB2-04, N-RB3-01 s.d. N-RB3-04, N-RB3-06, N-RB3-07, N-RB4-01 s.d. N-RB4-03); `glosarium.html` + `<nw-glosarium>` (cari, 19 istilah); `inti/istilah.js` (definisi lewat `popover`, polifil bersyarat); tombol *Tandai sudah dibaca*; bilah progres baca (peningkatan); tabel responsif; gaya cetak bacaan.
- **Kriteria terima:** pemeriksa kesetiaan konten lulus; pemeriksa naskah dan ritme (AU-11, AU-12) lulus untuk halaman Ruang Baca; UJ-D3 dan UJ-D4 lulus; pencarian glosarium menyaring dan mengumumkan jumlah hasil dengan *debounce*; definisi istilah terbuka dengan ketuk/`Enter`, tertutup dengan `Esc`, fokus kembali; tabel bertumpuk rapi di 320 px; status *sudah dibaca* tersimpan.
- **MWG utama:** `html`, `accessibility`, `search-hidden-content`, `responsive-table`, `tooltip` (dahulu `interest-triggered-tooltips`), `content-first-noise-reduction`, `scroll-progress-indicator`, `typography`, `improve-text-layout-and-legibility`.

### NW-06 — Stasiun Mulai & Amati · Jalur A (+ ilustrasi C) · L

- **Status:** Gerbang 1 (Rencana) disetujui YAN 12 Desember 2026 dengan usul P1 s.d. P5. Gerbang 2 (Spesifikasi) disetujui YAN 12 Desember 2026. Bangun selesai 12 Desember 2026: `mulai.html` dan `amati.html` sama dengan contohnya (pola C), enam komponen baru, `assets/css/stasiun.css`, `npm run periksa` dan semua uji Playwright lulus. Di-*commit* YAN (`045427f`); CI `main` hijau (dikonfirmasi YAN pada *commit* NW-07 `16acc5c`, 12 Desember 2026). Laporan: `docs/laporan/NW-06-uji.md`. Satu sesi boleh menyentuh folder semua jalur atas izin YAN. Titik jeda video (YAN-02, K-12) masih ditunda, jadi IM-33 tidak dibuat. Rincian: `docs/spek/NW-06.md`.
- **Cakupan:** `<nw-neraca>`, `<nw-cek-perasaan>`, `<nw-hak-kewajiban>`, tujuan belajar ramah siswa, pemantik + `<nw-simpan>`; `<nw-grafik-tebak>`, `<nw-grafik-batang>`, `<nw-video>`, tanggapan awal (*chip*), kotak *Butuh bantuan?*; kartu percakapan N-MUL-01 s.d. N-MUL-09 dan N-AMT-01 s.d. N-AMT-12; interaksi IM-02 s.d. IM-09 (IM-33 bila K-12 diisi).
- **Kriteria terima:**
  - Permainan: 14 butir, urutan tombol **Kewajiban | Keduanya | Hak**, umpan balik memuat dasar, neraca seimbang di akhir, *Main lagi* mengacak urutan; dapat dimainkan dengan keyboard saja; hasil diumumkan.
  - Cek Perasaan tidak menulis apa pun ke penyimpanan (diuji).
  - Grafik: pesan tebakan sesuai ambang 02 §3.2; tabel data alternatif tersedia.
  - Video: **tidak ada permintaan jaringan ke luar** sebelum tombol putar diketuk (diuji dengan Playwright); pesan luring tampil saat luring.
  - Gerak berkurang: tidak ada gerak spasial, keadaan akhir benar.
  - Percakapan: N-MUL-01 dan N-MUL-05 tidak menyimpan apa pun (UJ-D6); N-MUL-07 memberi tiga tanggapan berbeda (UJ-D2); N-AMT-05 membandingkan jawaban dengan tebakan sebelum video; `misiMenantang`, `tebakan2025`, `ideKampanye`, dan `tanggapanAwal` tersimpan untuk ingatan.
- **MWG utama:** `physics-based-easing`, `individual-transform-properties`, `animate-element-entry-exit`, `motion`, `slider`, `checkbox`, `scroll-entry-exit-effects`, `lazy-load-video-and-audio`, `privacy`, `custom-elements`, `accessible-web-components`.

### NW-07 — Interaktif Ruang Baca · Jalur A · L

- **Status:** Gerbang 1 (Rencana) disetujui YAN 12 Desember 2026 dengan usul P1 s.d. P6. Gerbang 2 (Spesifikasi, beserta purwarupa empat kegiatan tanpa contoh) disetujui YAN 12 Desember 2026. Bangun selesai 12 Desember 2026: lima kegiatan dan enam kartu Nara di empat halaman bagian, `assets/css/baca.css`, tiga komponen baru, `npm run periksa` dan semua uji Playwright lulus. Di-*commit* YAN (`16acc5c`); CI hijau (YAN, 12 Desember 2026). Laporan: `docs/laporan/NW-07-uji.md`. Satu sesi boleh menyentuh folder semua jalur atas izin YAN. Catatan masalah no. 12 dan bagian Beranda no. 26 dikerjakan di fitur ini. Rincian: `docs/spek/NW-07.md`.
- **Cakupan:** Kartu Masalah, `<nw-pasangan>`, `<nw-peta-pasal mode="jelajah">`, Pohon Peradilan, `<nw-siapa>`; kartu percakapan yang menunggu atau membuka widget (N-RB1-06, N-RB2-05, N-RB2-06, N-RB3-05, N-RB4-04, N-RB4-05); interaksi IM-10 s.d. IM-14.
- **Kriteria terima:** kartu yang menunggu widget baru muncul setelah peristiwa `nw:selesai`; Pasangan Seimbang 7 pasangan, petunjuk muncul setelah 2 kali keliru pada hak yang sama; Peta Pasal memuat 17 entri (28A–28J, 27 ayat (1)–(3), 30 ayat (1), 31 ayat (1)–(2), 24 ayat (2)), pencarian menyaring, dialog menampilkan pokok pengaturan dan jenis; Siapa yang Menangani? 10 situasi dalam 2 babak; semua dapat dipakai dengan keyboard dan pembaca layar.
- **MWG utama:** `dialog`, `animate-to-from-top-layer`, `accordion`, `animate-to-intrinsic-sizes`, `html` (`<search>`), `physics-based-easing`.

### NW-08 — Selidiki: LKPD digital · Jalur A · L

- **Status:** Gerbang 1 (Rencana) disetujui YAN 12 Desember 2026 dengan usul P1 s.d. P8. Gerbang 2 (Spesifikasi, dengan purwarupa terukur) disetujui YAN 12 Desember 2026 dengan G2-1 = A (anggaran JS khusus empat halaman LKPD: ≤ 40 KB saat dibuka pertama kali, ≤ 46 KB saat dibuka di langkah mana pun, ≤ 55 KB setelah semua langkah; 04 §13). Bangun selesai 13 Desember 2026: `selidiki.html` dan `kasus-1…4.html` pola C, `<nw-lkpd>` L0–L10 dengan modul per langkah, Peta Pasal mode `pilih`, `<nw-salin>`, `inti/periksa-lkpd.js`, kartu N-SEL-01 dan N-LK-01 s.d. N-LK-11, `lkpd.css` dan `pasal.css`; `npm run periksa` dan semua uji Playwright lulus (Chromium, Firefox, WebKit). Laporan: `docs/laporan/NW-08-uji.md`. Di-*commit* YAN (`135aa7b`, 13 Desember 2026); CI hijau (YAN). Satu sesi boleh menyentuh folder semua jalur atas izin YAN. Keputusan YAN sebelum Gerbang 1: **K1** kartu N-LK-01 sebelum isian L0, di pembuka halaman LKPD (P1 = A; di contoh, di awal L0 tepi atas gelembungnya 579 px di HP); **K2** `<nw-timer>` (FR-57, P1) tidak dibangun di NW-08 dan ditunda ke NW-11; **K3** Selidiki berstatus *Selesai* dan lencana *Detektif Kasus* terpicu saat satu LKPD mencapai L10, kecuali Mode kelas. Catatan masalah no. 6 (bagian Selidiki) dikerjakan di fitur ini. Rincian: `docs/spek/NW-08.md`.
- **Cakupan:** `selidiki.html` (kartu 4 kasus, peran, N-SEL-01); `kasus-1…4.html` (teks kasus 02 §5.5 dengan `data-asal="modul"`); `<nw-lkpd>` langkah L0–L10, penuntun bertahap, `<nw-peta-pasal mode="pilih">`, simpan otomatis, cek mandiri, kerangka poster, evaluasi proses, ringkasan cetak/salin; kartu N-LK-01 s.d. N-LK-11 dan `inti/periksa-lkpd.js`; interaksi IM-16 s.d. IM-18 dan IM-30. `<nw-timer>` (P1) ditunda ke NW-11 (keputusan YAN K2, 12 Desember 2026).
- **Kriteria terima:**
  - Teks kasus, pertanyaan, dan halaman Buku Siswa sama persis dengan modul.
  - Isian L0 (kelompok/kelas/nama) **tidak** tersimpan (diuji); isian lain tersimpan dan pulih setelah muat ulang.
  - L6 memerlukan minimal 2 upaya; pesan muncul setelah interaksi, bukan sebelum.
  - Fokus berpindah ke judul langkah saat berganti langkah.
  - Ringkasan tercetak rapi di A4 (diperiksa lewat PDF dari Playwright); tombol salin berfungsi.
  - Pemeriksaan kelengkapan mengikuti urutan aturan 02 §15.6, tidak pernah menghalangi siswa melanjutkan, dan kalimat kejujuran tampil sekali per LKPD (UJ-D7).
- **MWG utama:** `forms`, `validate-input-after-interaction`, `required-field-feedback`, `form-fields-automatically-fit-contents`, `accessible-error-announcement`, `progress`, `copy-button`, `html` §6.

### NW-09 — Uji: kuis · Jalur A · M

- **Status:** **Selesai.** Gerbang 1 (Rencana) disetujui YAN 13 Desember 2026 dengan usul P1 s.d. P7. Gerbang 2 (Spesifikasi) disetujui YAN 13 Desember 2026 (`da23a10`). Pembangunan selesai 13 Desember 2026: `uji.html`, `<nw-kuis>`, uji `tests/uji/kuis.spec.mjs`, laporan `docs/laporan/NW-09-uji.md`; `npm run periksa` dan 779 uji Playwright lulus. Di-*commit* YAN (`11f56c1`, "NW-09: halaman Uji dengan kuis latihan, hasil, dan ulangan"). Acuan `main` `da23a10` (Gerbang 1: `135aa7b`). Perbaikan CI setelah Gerbang 1: catatan masalah no. 28 (*Hapus data* di halaman LKPD), di-*commit* YAN (`2dea4f8`). Satu sesi boleh menyentuh folder semua jalur atas izin YAN. Keputusan YAN sebelum Gerbang 1: **K1** Uji berstatus *Selesai* dan lencana *Penguji Diri* terpicu saat kesepuluh soal dijawab satu kali dan hasilnya tampil; *Ulangi yang belum tepat* tidak memicu lencana dan tidak mengubah status, nilai terbaik, maupun riwayat; keduanya tidak berlaku di Mode kelas; **K2** modul bersama yang dimuat di semua halaman berkartu (terutama `inti/percakapan.js` dan `inti/teks.js`) tidak diperbesar, dan kode kuis hanya dimuat di `uji.html`. Catatan masalah no. 6 (bagian Uji) dikerjakan di fitur ini.
- **Cakupan:** `<nw-kuis>`; satu soal per layar; umpan balik + pembahasan dalam suara Nara (N-UJI-02); kartu N-UJI-01 dan N-UJI-03; *Ulangi yang belum tepat* (P1); skor total dan per TP; rekomendasi tanpa duplikat; riwayat 5 terakhir; interaksi IM-19, IM-20.
- **Kriteria terima:** soal, opsi, dan kunci sama persis dengan modul; nilai TP 1 dari butir 1–5 dan TP 2 dari butir 6–10 (20 per butir); hasil diumumkan dan fokus pindah ke judul hasil; tidak ada label "mencapai KKTP"; gerak berkurang dihormati; ingatan `misiMenantang` tampil di pembuka dan hasil; *Ulangi yang belum tepat* tidak mengubah nilai terbaik dan riwayat (UJ-U5).
- **MWG utama:** `motion`, `physics-based-easing`, `progress`, `accessibility` §8, `forms`.

### NW-10 — Renungkan & Berkarya · Jalur A · M

- **Status:** **Selesai.** Di-*commit* YAN (`d57b04f`, "NW-10: halaman Renungkan dan Berkarya dengan napas STOP dan ceklis", 16 Desember 2026). Gerbang 1 (Rencana) disetujui dengan usul P1 s.d. P12 (`2f87a81`); Gerbang 2 (Spesifikasi) disetujui dengan usul G2-1 s.d. G2-5 (`a473c2d`); Bangun dan uji: `docs/laporan/NW-10-uji.md`. Satu sesi boleh menyentuh folder semua jalur atas izin YAN. Catatan masalah no. 2, 4, 6 (kini selesai untuk keenam stasiun), 9, 10, 11, 18, dan 30 selesai; no. 31 dicatat untuk NW-12. Rincian: `docs/spek/NW-10.md`.
- **Cakupan:** simpulan; `<nw-napas>` (STOP); refleksi a–e + Catatan Tempel + salin/cetak; halaman Berkarya (tugas, tabel rubrik, bank data dengan `<nw-salin>`, ceklis); kartu N-REN-01 s.d. N-REN-09 dan N-BRK-01 s.d. N-BRK-04; rekap perjalanan; interaksi IM-22 s.d. IM-24 dan IM-32.
- **Kriteria terima:** napas mulai hanya setelah diketuk, dapat dijeda, 3 siklus dengan durasi 4–2–6 detik, mode gerak berkurang hanya teks + hitung mundur; jawaban perasaan setelah STOP tidak disimpan; refleksi ditanyakan satu per satu dan tetap tersimpan; rekap hanya menampilkan baris yang datanya ada (UJ-N4); ceklis tersimpan; tombol salin memberi umpan balik yang juga dibacakan; lencana terkait terpicu.
- **MWG utama:** `motion`, `copy-button`, `forms`, `responsive-table`.

### NW-11 — Mode Guru · Jalur A · L

- **Status:** Gerbang 1 (Rencana) ditulis 16 Desember 2026 dan disetujui YAN hari itu dengan semua usul A (P1 s.d. P14; di-*commit* YAN sebagai `ce5b15e`). Gerbang 2 (Spesifikasi, dengan purwarupa terukur) ditulis 16 Desember 2026 dan disetujui YAN 17 Desember 2026 dengan G2-1 s.d. G2-3 = A (di-*commit* YAN sebagai `0b684f9`). Bangun selesai 17 Desember 2026: `guru.html` dan `guru-penilaian.html` asli sama dengan contoh, lima komponen baru (`<nw-timer>`, `<nw-alur-guru>`, `<nw-hk-proyektor>`, `<nw-roda>`, `<nw-kalkulator-tp>`), tampilan proyektor, sakelar dan pita Mode kelas, lembar cetak; `npm run periksa` dan 630 uji Playwright Chromium lulus; Firefox dan WebKit menunggu GitHub Actions (G2-1). Catatan masalah no. 29 dan 32 selesai. Laporan: `docs/laporan/NW-11-uji.md`. Sejak Gerbang 2, atas permintaan YAN, berkas ditulis langsung ke folder repositori di komputernya. Acuan awal `main` `d57b04f`. Satu sesi boleh menyentuh folder semua jalur atas izin YAN. Catatan masalah no. 29 dikerjakan di fitur ini (keputusan YAN: diperbaiki di mesin). Uji Firefox dan WebKit untuk NW-10 dicatat di laporan NW-11 (`docs/spek/NW-11.md` R0.1, P13, G2-1). Rincian: `docs/spek/NW-11.md`.
- **Cakupan:** `guru.html`: `<nw-alur-guru>` + `<nw-timer>` per segmen (termasuk timer diskusi 25 menit dan poster 10 menit FR-57 yang ditunda dari NW-08, keputusan YAN K2), tampilan proyektor, pintasan keyboard, *ice breaking* proyektor (`<nw-hak-kewajiban mode="proyektor">`), pemantik, kelompok–LKPD–peran, sakelar **Mode kelas** (02 §15.10) beserta pita di halaman siswa, `<nw-roda>` (P2). `guru-penilaian.html`: rubrik sikap & keterampilan, `<nw-kalkulator-tp>`, rambu jawaban (hanya butir disetujui), versi cetak LKPD kosong 1–4 dan soal post-test (tanpa/dengan kunci).
- **Kriteria terima:** durasi segmen sesuai modul (15, 10, 5, 25, 35, 10, 20 menit); timer bisa dimulai, dijeda, diulang, dan dilanjutkan dengan keyboard; kalkulator menghasilkan nilai tepat untuk kasus A–C (02 §10.5: 78/100, 53/43, 22/35) beserta kategori, tindak lanjut, dan aturan pengayaan; kalkulator tidak menyimpan apa pun; Mode kelas memenuhi UJ-D10; hasil cetak rapi.
- **MWG utama:** `progress-ring`, `motion`, `forms`, `responsive-table`, `accessibility`.

### NW-12 — PWA, transisi & rilis 1.0 · Jalur A · M

- **Cakupan:** `sw.js` (04 §9), `offline.html`, manifest final, tombol pasang, notifikasi pembaruan; transisi antardokumen berarah (IM-25); `tests/periksa-sw.mjs`; audit anggaran kinerja; audit aksesibilitas manual; uji perangkat; verifikasi konten akhir oleh YAN; README, CHANGELOG, `v1.0.0`.
- **Kriteria terima:** uji mode pesawat lulus untuk semua halaman setelah satu kunjungan; naskah `percakapan/*.json` ikut di-*precache*; semua kartu naskah berstatus `disetujui`; Lighthouse seluler ≥ 90 untuk Performance, Accessibility, dan Best Practices di Beranda, Mulai, `kasus-1`, Uji; checklist 02 §14 lengkap; semua butir `draf` sudah diputuskan; YAN menandatangani laporan rilis.
- **MWG utama:** `install-web-app`, `performance`, `improve-next-page-load-performance`, `cross-document-transitions`, `consistent-cross-document-transitions`, `directional-navigation-transitions`.

### GT-01 — Gaya tampilan halaman depan, kepala, dan Beranda · Jalur A, B, C · L

- **Tujuan:** alamat utama membuka halaman depan yang bersih dengan kerumunan warga dan balon hak → kewajiban, lalu Beranda, kepala, dan Jalur Belajar tampil lebih hidup tanpa mengubah isi materi (permintaan YAN 8 Desember 2026). Satu sesi mengerjakan folder ketiga jalur atas izin YAN. Rincian: `docs/spek/GT-01.md`.
- **Cakupan:** dua tampilan di `index.html` (halaman depan dan Beranda di `#materi`, tetap berfungsi tanpa JavaScript lewat `:target`); `halaman/sambut.js`; ilustrasi `assets/gambar/kerumunan.svg` (delapan tokoh) dengan balon PS-1 s.d. PS-7 dan tombol jeda (IM-34); transisi masuk (IM-35); panel permainan Ruang Setara (IM-38); kepala bersama yang selalu tampil dengan garis tiga warna dan pil *Saya guru*; pembuka Beranda dengan ajakan gulir H-BER-06 (IM-36) menggantikan *Mulai Belajar* dan pilihan peran; judul *Jalur Belajar* kapital di tengah dan kartu yang muncul saat masuk layar (IM-37); tombol hijau Ruang Baca dan Glosarium; huruf judul League Spartan; tautan Beranda di 21 halaman lain ke `index.html#materi`.
- **Kriteria terima:** `npm run periksa` lulus (AU-01 s.d. AU-12 yang ada); uji `tests/uji/sambut.spec.mjs` dan uji lama lulus; axe 0 pelanggaran *serious/critical* untuk halaman depan, panel terbuka, gambar diam, dan Beranda di tema terang dan gelap; tombol jeda terlihat di layar pertama 320–1440 px dan menghentikan semua gerak; gerak dikurangi menampilkan gambar diam; isi balon sama persis dengan `pasangan.json`; tanpa gulir mendatar di 320 px; target sentuh ≥ 44 px; pembuka Beranda yang dibuka langsung tidak bergeser (CLS ≤ 0,1, 04 §13); UJ-G5 dan UJ-R6 tetap lulus.
- **MWG utama:** `motion`, `same-document-transitions`, `animate-element-entry-exit`, `animate-to-from-top-layer`, `efficient-background-processing`, `individual-transform-properties`, `scroll-entry-exit-effects`, `scroll-position-aware-elements`, `visually-stable-font-fallbacks`, `typography`, `card`, `color`, `accessibility`, `declarative-dialog-popover-control`.

### GT-02 — Contoh tampilan halaman materi · Jalur A, B, C · M

- **Tujuan:** YAN melihat dan memutuskan tampilan semua halaman materi dalam gaya GT-01 **sebelum** halaman aslinya dibangun atau diubah, agar tidak ada revisi besar seperti di GT-01 (permintaan YAN 9 Desember 2026). Hasilnya hanya contoh (purwarupa) di folder `contoh/`; halaman asli tidak berubah. Satu sesi mengerjakan folder ketiga jalur atas izin YAN. Rincian: `docs/spek/GT-02.md`.
- **Cakupan:**
  - Folder `contoh/`, yang tidak ditautkan dari situs, ber-`noindex`, dan berpita "CONTOH TAMPILAN — bukan halaman asli".
  - Isi folder: daftar contoh; Mulai dengan tiga pola (`?pola=a|b|c`); Amati, Selidiki, LKPD 1, Uji, Renungkan, Berkarya, Ruang Baca, Bagian 3, Glosarium, Tentang (dengan Lisensi), Mode Guru (alur dan penilaian), halaman luring, dan 404 dengan pola C; serta `contoh.css`, `contoh.js`, dan `contoh-awal.js`.
  - Widget yang belum dibangun berupa tiruan statis. Kartu Nara berupa tiruan tanpa mesin percakapan, jadi contoh tidak menyimpan apa pun. Teks antarmuka baru bertanda [DRAF].
  - Keputusan akhir dipindah ke 03 (§2.3, §3, §4, §6.2, §11, §13).
- **Keputusan YAN:**
  - pola C (*Panggung*) untuk semua halaman materi;
  - judul halaman memakai League Spartan, dan judul pita kapital di tengah;
  - tiga jalan ke stasiun berikutnya tetap ada;
  - semua keputusan per halaman dan teks [DRAF] Tahap 2 disetujui;
  - tanda (M) disembunyikan di rambu jawaban, dan *Remedial dan pengayaan* diletakkan setelah kalkulator;
  - halaman luring memakai lingkaran berikon luring;
  - di HP, judul 32 px dan pengantar 16 px.
- **Kriteria terima:**
  - Halaman asli, `assets/data/`, `assets/js/`, dan 02 tidak berubah.
  - `npm run periksa` dan uji Playwright tetap lulus. Pemeriksa itu tidak membaca `contoh/`.
  - Contoh lulus `html-validate`, CSP 04 §4, dan axe tanpa pelanggaran.
  - Tanpa gulir mendatar di lebar 320–1440 px, target sentuh ≥ 44 px, anggaran layar pertama halaman siswa terpenuhi, dan tidak ada data yang tersimpan.
  - Hasilnya di `docs/spek/GT-02.md` R8, T5, dan S4.
- **MWG utama:** `css-layout`, `responsive-design`, `form-factor-adaptation`, `size-aware-styling`, `content-first-noise-reduction`, `state-aware-sticky-headers`, `card`, `forms`, `responsive-table`, `progress`, `lazy-load-video-and-audio`, `typography`, `improve-text-layout-and-legibility`, `scroll-entry-exit-effects`, `motion`, `dark-mode`, `accessibility`, `fluid-scaling`, `respect-os-text-scale`.

### GT-03 — Pola C untuk halaman yang sudah jadi · Jalur A · M

- **Status:** disetujui YAN sebagai fitur (11 Desember 2026), dikerjakan sebelum NW-06. Satu sesi boleh menyentuh folder semua jalur atas izin YAN. Gerbang 1 (Rencana, beserta jawaban P1–P3) dan Gerbang 2 (Spesifikasi) disetujui YAN 11 Desember 2026. Bangun selesai 11 Desember 2026: sembilan halaman memakai pola C, dasar pola C ada di `utama.css` (lapisan `pola-c`), `npm run periksa` dan 557 uji Playwright lulus. Di-*commit* YAN (`ce0d191`); CI `main` hijau (dikonfirmasi YAN pada *commit* NW-07 `16acc5c`, 12 Desember 2026). Rincian: `docs/spek/GT-03.md`; laporan: `docs/laporan/GT-03-uji.md`.
- **Tujuan:** Ruang Baca, Bagian 1–4, Glosarium, Tentang (dengan Lisensi), halaman luring, dan 404 tampil seperti contoh pola C GT-02, tanpa mengubah isi.
- **Cakupan dan kriteria terima:** usulan `docs/spek/GT-02.md` S3 (butir 1–8 dan daftar "Tidak termasuk"), disetujui YAN sebagai lingkup. Cakupannya termasuk dasar pola C di `utama.css` dan temuan GT-02 di `docs/laporan/catatan-masalah.md`. Acuan tampilan adalah folder `contoh/`, yang disimpan sampai NW-11 selesai.
- **Urutan:** sebelum NW-06 (keputusan YAN), agar NW-06 s.d. NW-11 memakai dasar pola C yang sudah diuji.

## 5. Tonggak rilis

| Versi | Isi | Setelah fitur |
| --- | --- | --- |
| v0.1 | Kerangka tampil di GitHub Pages | NW-01, NW-02, NW-03 |
| v0.3 | Mesin percakapan + Nara, progres, Ruang Baca dibaca sambil ditanya, glosarium | NW-04, NW-05 |
| v0.6 | Alur siswa lengkap (6 stasiun) | NW-06 s.d. NW-10 |
| v0.8 | Mode Guru | NW-11 |
| v1.0 | Luring, transisi, audit, verifikasi konten | NW-12 |

Uji coba kelas terbatas (06 §7) sebaiknya dilakukan pada v0.8 agar masukan siswa masih bisa diterapkan sebelum v1.0.

## 6. *Definition of Done* (berlaku untuk setiap fitur)

- [ ] Kriteria terima fitur terpenuhi dan dibuktikan di `docs/laporan/NW-xx-uji.md`.
- [ ] CI hijau (HTML, kerangka, data, konten, uji asap, axe).
- [ ] Diuji dengan keyboard saja, gerak berkurang, tema gelap, lebar 320 px.
- [ ] Tidak ada konten baru di luar 02-SPESIFIKASI-KONTEN; butir baru ditandai dan dilaporkan.
- [ ] Halaman siswa yang disentuh memenuhi pola dua arah: AU-11, AU-12, dan UJ-D yang relevan lulus; tidak ada ucapan Nara di luar 02 §15.
- [ ] Tidak ada rujukan pasal baru tanpa persetujuan YAN.
- [ ] Tidak ada dependensi *runtime*, CDN, atau skrip pihak ketiga baru.
- [ ] Daftar *precache* diperbarui bila ada berkas baru (mulai NW-12).
- [ ] Laporan serah terima memuat bagian `### Modern Web Guidance`.
- [ ] Dokumen yang terdampak (`docs/`) ikut diperbarui.

## 7. Pengelolaan perubahan

- Perubahan lingkup atau prioritas dicatat di riwayat versi PRD dan memerlukan persetujuan YAN.
- Temuan masalah dicatat di `docs/laporan/catatan-masalah.md` (tanggal, halaman, langkah mengulang, status).
- Butir konten yang disetujui YAN diubah statusnya dari `draf` menjadi `disetujui` di JSON dan dicentang di `docs/laporan/verifikasi-konten.md`.
