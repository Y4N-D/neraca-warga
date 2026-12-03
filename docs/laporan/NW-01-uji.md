# Laporan Uji NW-01 — Kerangka & fondasi

Tanggal: 3 Desember 2026 · Versi situs: 0.1.0 · Penguji: agen Jalur A · Acuan: `docs/spek/NW-01.md` (Spesifikasi S0–S16)

## Ringkasan

**Lulus.** Ke-22 halaman sudah ada, saling terhubung, dan termuat tanpa galat. Tema terang/gelap mengikuti perangkat tanpa kedip, menu laci bisa dipakai dengan sentuhan, mouse, dan keyboard, dan tidak ada gulir horizontal pada lebar 320 px maupun zoom 200%. Ruang untuk kartu Nara tersedia di layar pertama setiap halaman siswa. Semua pemeriksaan statis lulus, dan 300 uji peramban lulus tanpa diulang di Chromium, Firefox, dan WebKit. Satu-satunya kriteria yang belum bisa dibuktikan adalah "terbuka di GitHub Pages", karena Pages baru diaktifkan YAN setelah *push*. Alur `terbit.yml` akan memeriksanya otomatis begitu Pages aktif.

Lingkungan uji: Node 22, Playwright 1.63.0, Chromium 158, Firefox 155, WebKit 26.6, server uji yang meniru GitHub Pages di `/neraca-warga/` (`tests/server-uji.mjs`).

## Hasil otomatis

| Kode | Hasil | Catatan |
| --- | --- | --- |
| AU-01 | ✓ Lulus | `html-validate` 11.25.0, 22 halaman, 0 galat. Aturan `no-redundant-role` dimatikan dan batas panjang judul dinaikkan ke 110 karakter (S16 B1) |
| AU-02 | ✓ Lulus | `tests/periksa-kerangka.mjs`: 14 jenis pemeriksaan, 0 temuan; 2 penanda `TODO-YAN` (Tentang: NIM/perguruan tinggi, dosen pengampu). Pemeriksa juga dicoba dengan halaman yang sengaja dirusak: ketiga kesalahan tertangkap |
| AU-03 | Dilewati | `tests/periksa-data.mjs` milik Jalur B belum ada. `npm run periksa` akan menjalankannya otomatis begitu berkasnya ada |
| AU-04 | Dilewati (diganti pencocokan manual) | Pemeriksa milik Jalur B belum ada. Agen mencocokkan sendiri 66 elemen `data-asal="modul"` di `tentang.html` dengan `docs/sumber/modul-ajar.txt` dan `modul-ajar-tata-letak.txt` memakai normalisasi 04 §17: **66/66 cocok** |
| AU-05 | ✓ Lulus | 22/22 halaman status 200, tanpa galat konsol, galat skrip, permintaan gagal, atau pelanggaran CSP (Chromium, Firefox, WebKit). Alamat salah di subfolder → `404.html` berstatus 404, bergaya, dan *Ke Beranda* menuju `/neraca-warga/index.html` |
| AU-06 | ✓ Lulus | axe-core 4.14.1 (WCAG 2.0/2.1/2.2 A–AA + *best practice*): 0 pelanggaran *serious/critical* di 22 halaman × 2 tema, ditambah laci terbuka di Beranda dan Amati (48 pemeriksaan). Tidak ada pelanggaran *moderate/minor* yang tercatat |
| AU-07 | ✓ Lulus | 22/22 halaman tanpa gulir horizontal di 320 px, juga saat laci terbuka |
| AU-08 | ✓ Lulus | 0 permintaan ke luar asal situs saat halaman dimuat (tautan YouTube, detikEdu, dan buku.kemdikbud di Tentang hanya tautan biasa) |
| AU-09, AU-10 | Tidak berlaku | Mulai NW-12 |
| AU-11, AU-12 | Dilewati | Pemeriksa naskah milik Jalur B belum ada; belum ada kartu Nara |

Jumlah uji Playwright (dijalankan dengan `CI=true`, tanpa pengulangan):

| Peramban | Berkas uji | Jumlah | Hasil |
| --- | --- | --- | --- |
| Chromium | `asap`, `aksesibilitas`, `global`, `tampilan`, `inti` | 204 | ✓ semua lulus |
| Firefox | uji bertanda `@lintas` (`asap`, `global`) | 48 | ✓ semua lulus |
| WebKit | uji bertanda `@lintas` (`asap`, `global`) | 48 | ✓ semua lulus |
| **Total** | | **300** | **300 lulus, 0 gagal, 0 *flaky*** |

Pada percobaan sebelumnya, satu uji WebKit (UJ-G2) sempat *flaky* di bawah beban. Penyebabnya ditelusuri: laci bisa tetap terbuka bila `Esc` ditekan saat lembar masih bergeser masuk. Kode diperbaiki (S16 B7), lalu uji laci diulang 8 kali di ketiga peramban (152 lulus) dan seluruh rangkaian dijalankan ulang tanpa pengulangan.

`tests/uji/terbit.spec.mjs` (24 uji `@terbit`) dan `tests/tunggu-terbit.mjs` sudah dicoba terhadap server uji lokal: semua lulus. Keduanya akan berjalan terhadap `https://y4n-d.github.io/neraca-warga/` setelah GitHub Pages diaktifkan.

## Skenario penerimaan

| Kode | Hasil | Bukti |
| --- | --- | --- |
| UJ-G1 Tab lalu Enter → fokus di `<h1>` | ✓ 22/22 halaman × 3 peramban | `global.spec.mjs` |
| UJ-G2 Menu → `Esc` → laci tertutup, fokus kembali ke *Menu* | ✓ 3 peramban | `global.spec.mjs`; `hp-menu-terang.png`, `hp-menu-gelap.png` |
| UJ-G3 Selidiki → *Berikutnya* → `uji.html`, "Stasiun 4 dari 6" | ✓ 3 peramban | `global.spec.mjs` |
| UJ-G4 Tema gelap sistem tanpa kedip | ✓ 3 peramban; juga pilihan *Gelap* tersimpan menang atas sistem terang dan *Terang* atas sistem gelap, diukur pada bingkai pertama | `global.spec.mjs`; `hp-beranda-gelap.png` |
| UJ-V2 Tanpa cookie | ✓ 22 halaman × 3 peramban | `asap.spec.mjs` |
| UJ-V3 CSP menolak skrip *inline* | ✓ skrip yang disuntikkan tidak berjalan; pelanggaran `script-src` tercatat | `global.spec.mjs` |
| Laci: *Tutup*, ketuk area redup, `Esc` dua kali, `Esc` saat masih bergeser masuk, buka-tutup seketika, gulir halaman tidak berpindah, `aria-current` di laci | ✓ | `global.spec.mjs` |
| Sakelar tema: tersimpan, pulih setelah muat ulang, sinkron ke tab lain, `theme-color` ikut berubah, label *Otomatis* sesuai tema perangkat | ✓ | `global.spec.mjs` |
| `localStorage` diblokir atau penuh → halaman tetap jalan, tema tetap bisa diganti, peristiwa `nw:penyimpanan-gagal` tepat sekali | ✓ | `global.spec.mjs`, `inti.spec.mjs` |
| Anggaran layar pertama kartu Nara (S4.4) | ✓ 16/16 halaman siswa. Tepi bawah blok pembuka 183–256 px (batas 300), bilah bawah 57 px (batas 80), sisa ruang 427–500 px (batas 360) | `tampilan.spec.mjs` |
| Zoom 200% | ✓ 22/22 halaman tanpa gulir horizontal dan tanpa teks terpotong | `tampilan.spec.mjs` |
| Target sentuh ≥ 44 px | ✓ kepala, laci, bilah bawah, tombol, kartu, kaki, daftar bagian, dan daftar isi Tentang pada lebar 360 dan 1024 | `tampilan.spec.mjs` |
| *Forced colors* | ✓ kartu, tombol, kotak, label prinsip, titik penanda, dan tabel tetap berbatas; cincin fokus 3 px terlihat | `tampilan.spec.mjs`; `hp-kontras-tinggi.png` |
| Gerak berkurang | ✓ laci terbuka tanpa gulir halus; tombol tidak mengecil saat ditekan. Tanpa preferensi itu, tombol mengecil ke 0,97 (IM-01) | `tampilan.spec.mjs` |
| Tanpa JavaScript | ✓ tombol *Menu* tersembunyi, tiga tautan kepala tampil, tanpa gulir horizontal di 320 px | `tampilan.spec.mjs` |
| Modul inti (`penyimpanan`, `pengumuman`, `gerak`) | ✓ 12 uji: *debounce* 800 md, penuntasan saat `pagehide`, data rusak/versi lain dibuang tanpa ditimpa, `hapusSemua`, hanya satu kunci, pengumuman digabung, teks sama diumumkan ulang, ditahan selama dialog modal, `setelahAnimasi` tidak menggantung | `inti.spec.mjs` |

Tidak berlaku di NW-01: UJ-G5 (Hapus data, NW-04), UJ-G6 (LKPD, NW-08), semua UJ-D (kartu Nara mulai NW-04).

Tangkapan layar serah terima (tidak di-*commit*): `hp-beranda-terang/gelap`, `hp-stasiun-terang/gelap`, `hp-menu-terang/gelap`, `hp-tentang-terang/gelap`, `laptop-beranda-terang/gelap`, `laptop-stasiun-terang`, `laptop-menu-gelap`, `laptop-tentang-terang`, `hp-kontras-tinggi`, `hp-404`.

## Uji manual aksesibilitas

- [x] **Keyboard saja.** Tautan lewati, kepala, laci (buka, pindah antartautan, pilih tema, tutup dengan `Esc`/*Tutup*), bilah bawah, dan kaki bisa dipakai dengan `Tab`, `Enter`, `Spasi`, dan panah (radio tema). Urutan fokus logis dan fokus tidak terjebak: `<dialog>` modal membuat isi di belakangnya tidak bisa difokus, dan fokus kembali ke *Menu* setelah laci ditutup.
- [x] **Cincin fokus di dua tema.** Kontras cincin terhadap kertas diukur otomatis: ≥ 3:1 di tema terang dan gelap (5,97 dan 9,02 dari token).
- [~] **Pembaca layar.** NVDA dan TalkBack tidak tersedia di lingkungan agen. Sebagai gantinya, pohon aksesibilitas diperiksa lewat Playwright: *landmark* `banner`, `main`, `navigation` (dua, bernama beda), `contentinfo`, satu `status`; laci terbaca sebagai `dialog "Menu"` dengan tombol *Tutup* dan `navigation "Semua halaman"`; tombol *Menu* melaporkan `expanded`; penanda stasiun terbaca sebagai daftar "Jalur Belajar" berisi enam nama stasiun. YAN boleh (opsional) mencoba TalkBack di HP setelah situs terbit.
- [x] **Zoom 200% dan lebar 320 px.** Tanpa konten terpotong (otomatis, 22 halaman).
- [x] ***Forced colors*.** Kartu, tombol, kolom, dan fokus tetap terlihat (otomatis dan tangkapan layar).
- [x] **Gerak berkurang.** Tidak ada gerak spasial: laci muncul tanpa geser halus, tombol tanpa skala, kepala/bilah tidak bergeser.
- [x] **Tidak bergantung pada warna.** Titik stasiun aktif berbentuk pil; halaman aktif di kepala/laci bergaris bawah tebal; label prinsip berbatas.
- [x] **Target sentuh ≥ 44 px** pada emulasi layar sentuh (otomatis).
- [ ] Kartu percakapan: belum ada (NW-04).

## Masalah yang ditemukan

| No | Uraian | Tingkat | Status |
| --- | --- | --- | --- |
| 1 | Memfokuskan tombol *Menu* membuat halaman melompat ke atas (efek `scroll-padding` pada elemen *sticky*) | Sedang | Diperbaiki (S16 B5) |
| 2 | Laci bisa tetap terbuka bila `Esc` ditekan saat lembar masih bergeser masuk (WebKit, di bawah beban) | Sedang | Diperbaiki (S16 B7) dan ditambah uji |
| 3 | Judul tabel profil lulusan menyempit menjadi satu kata per baris saat tabel bertumpuk di HP | Rendah | Diperbaiki (S16 B11) |
| 4 | Bidang kepala yang sedang menyingkir saat menggulir bisa menghalangi ketukan | Rendah | Diperbaiki (S16 B6) |
| 5 | Judul 02 §4.3 "Penghargaan dan Penghormatan terhadap HAM di Indonesia" tidak persis sama dengan modul ("… terhadap Hak Asasi Manusia di Indonesia"). Di NW-01, judul ini tampil tanpa `data-asal="modul"`, jadi tidak ada pemeriksaan yang gagal | Info untuk YAN | Perlu keputusan YAN sebelum NW-05: tetap disingkat atau mengikuti modul |
| 6 | Pada tangkapan layar WebKit, Playwright menyuntikkan gaya kecil yang ditolak CSP situs. Pesan ini hanya muncul karena alat tangkapan layar, bukan dari situs (uji tanpa tangkapan layar: 0 galat) | Info | Bukan masalah situs |

Tidak ada temuan di folder milik Jalur B atau Jalur C, jadi `docs/laporan/catatan-masalah.md` tidak dibuat.

Ukuran berkas (anggaran 04 §13): `utama.css` 33,6 KB (7,1 KB terkompresi, batas 25 KB); JS per halaman 10,9 KB (`tema-awal.js`, `app.js`, `inti/penyimpanan.js`; 4,2 KB terkompresi, batas 40 KB); HTML terbesar `tentang.html` 22,5 KB (batas 30 KB); `tema-awal.js` 879 B (< 1 KB).

## Modern Web Guidance

Alur 04 §12 dijalankan: 36 kueri *search*, 35 panduan di-*retrieve* (daftar lengkap dan hasil kueri di `docs/spek/NW-01.md` S13), lalu empat panduan dibaca ulang saat Gerbang 2 dan pembangunan. Versi *skill*: `2026_11_26-0b45137d`.

- **`html`**: satu `<h1 id="judul" tabindex="-1">`, *landmark* lengkap, tautan lewati paling awal, `<dialog>` asli untuk laci, `lang="en"` untuk istilah Inggris di Tentang.
- **`accessibility`**: satu *live region* yang di-*debounce* dan ditahan selama dialog modal terbuka ("debounce announcements"); penanda stasiun tidak bergantung pada warna (titik aktif berbentuk pil); `role="list"` pada daftar bergaya *flex/grid* agar Safari tidak menghapus semantik daftar.
- **`navigation-drawer`**: laci `<dialog>` + `showModal()` dengan *scroll-snap* dua titik, `IntersectionObserver` sebagai sumber keadaan, dan redup latar lewat *scroll-driven animation* dengan cadangan JS. Laci dibuka dari kanan sehingga `scroll-initial-target` (Limited) tidak diperlukan; *scrollbar* lembar sengaja tetap tampil (deviasi D1, D2). Mengikuti aturan "Do not use closedby="any": the dialog fills the viewport".
- **`dialog`**, **`platform-controls-dismiss-dialog`**, **`light-dismiss-a-dialog`**: tanpa `role="dialog"`, `aria-modal`, atau jebakan fokus buatan; `Esc` lewat peristiwa `cancel` (dengan pengecekan `cancelable`) dan ketuk area redup; fokus kembali ke *Menu* secara bawaan.
- **`prevent-page-scroll-under-modal-dialog`**: `overscroll-behavior: contain` pada dialog dan `::backdrop`; `overflow` halaman tidak pernah dikunci.
- **`navbar`**, **`content-first-noise-reduction`**: kepala satu baris (±56 px, < 12% layar), `aria-current="page"` ditulis statis dengan garis bawah tebal, tanpa `role="menu"`; tautan kepala disembunyikan lewat *container query* hanya bila JavaScript aktif (deviasi D3).
- **`state-aware-sticky-headers`**: `overflow-anchor: none` pada induk elemen *sticky*; `scroll-padding` setinggi kepala dan bilah (WCAG 2.4.11). Kepala dan bilah menyingkir saat menggulir turun hanya bila `container-type: scroll-state` didukung, tanpa skrip cadangan. Wadah status gulir dipasang pada `html` (S16 B4). Pembangunan menambah `scroll-margin` negatif agar fokus pada elemen *sticky* tidak menggulir halaman (S16 B5).
- **`form-factor-adaptation`**, **`responsive-design`**, **`size-aware-styling`**, **`css-layout`**: *container queries* untuk kepala, *hero*, kisi Jalur Belajar (3 × 2), dan tabel; *media query* hanya untuk `pointer`, `prefers-*`, `forced-colors`, `print`; target 44 px pada `pointer: coarse`; *safe area* pada kepala, bilah, kaki, dan laci; tanpa `100vw` dan tanpa `overflow-x: hidden` pada halaman.
- **`dark-mode`**, **`dark-mode-toggle`**, **`browser-ui-theming`**: `color-scheme: light dark` di akar; `light-dark()` dengan cadangan `@supports not` + `:has(meta…)`; pilihan tema mengubah `<meta name="color-scheme">` lalu CSS memetakannya ("updating the `<meta>` alone is a no-op"); tiga pilihan di permukaan pengaturan dengan keadaan sistem tertulis lewat CSS; sinkron antartab lewat peristiwa `storage`; nilai tersimpan tidak dihapus saat sistem berganti tema. Skrip pencegah kedip berupa berkas eksternal karena CSP (deviasi D4); nilai "otomatis" disimpan sesuai model data 04 §8 (deviasi D7).
- **`color`**: token *forced colors* memakai warna sistem; batas memakai `border`/`outline`, bukan bayangan.
- **`typography`**, **`respect-os-text-scale`**, **`fluid-scaling`**, **`improve-text-layout-and-legibility`**: semua ukuran `rem`, akar tanpa `font-size`, `<meta name="text-scale" content="scale">`, `clamp()` dengan rasio ≤ 2,5, `text-wrap: balance` hanya untuk judul dan `pretty` untuk paragraf/butir di `<main>`.
- **`card`**: satu tautan di judul kartu, seluruh kartu dapat diketuk lewat `::after`, cincin fokus dan *hover* digambar pada kartu dengan `:has()`.
- **`responsive-table`**: pembungkus bernama yang dapat difokus (`<section … tabindex="0" aria-labelledby>`), tumpukan dengan `thead` tersembunyi dan label kolom lewat `::before` + variabel CSS. Tanpa `max-block-size` dan tanpa kepala menempel (deviasi D5).
- **`natural-interactions`**, **`motion`**, **`individual-transform-properties`**: tekan `scale: 0.97` dari dasar `scale: 1`; *hover* hanya di `@media (hover: hover)`; hanya `translate`/`scale`/`opacity`; semua gerak spasial di dalam `prefers-reduced-motion: no-preference`, tanpa `0.01ms` global; `setelahAnimasi()` langsung selesai bila tidak ada animasi.
- **`css`**: `@layer` dideklarasikan di baris pertama, tanpa reset `*`, `:where()` untuk gaya bawaan, *nesting* asli, properti logis.
- **`js`**, **`security`**, **`privacy`**, **`performance`**: modul ES tanpa pustaka; DOM hanya lewat `textContent`/`setAttribute`/`style.setProperty`; CSP ketat lewat `<meta>` (skrip *inline* terbukti ditolak); satu kunci `localStorage` berisi pilihan tema saja, tanpa cookie; `cetak.css` dipisah lewat `media="print"`, tanpa `@import`. CSS tidak di-*inline* karena CSP (deviasi D6). *Trusted Types* ditunda ke NW-04 (deviasi D8).
- Diperiksa tetapi tidak dipakai: `visually-stable-font-fallbacks` (huruf NW-02 belum ada), `design-token-reactivity`, `animate-to-from-top-layer` (gerak laci berasal dari *scroll-snap*). Untuk halaman cetak, 404, dan luring tidak ada panduan MWG yang cocok, jadi dipakai aturan 03 §9, 03 §12, dan 04 §9.
