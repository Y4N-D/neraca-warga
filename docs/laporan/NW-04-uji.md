# Laporan Uji NW-04: Mesin percakapan, progres, dan lencana

Tanggal: 8 Desember 2026 · Versi situs: 0.1.0 · Penguji: agen Jalur A · Acuan: `docs/spek/NW-04.md` (Spesifikasi S0 s.d. S16, Pembangunan B1 s.d. B3) · Dasar: `main` *commit* `d1fc06b`, lalu digabung dengan `bbd72f0` (keputusan verifikasi konten Jalur B) sebelum uji akhir

## Ringkasan

**Lulus.** Mesin percakapan, kartu `<nw-tanya>`, Nara `<nw-nara>`, progres, lencana, notifikasi, dialog *Hapus data*, dan pita pesan sudah bekerja. Kartu N-BER-01 dan N-BER-02 terpasang di Beranda bersama Nara besar yang bisa dimiringkan (IM-02). Semua pemeriksaan statis lulus, termasuk AU-11 dan AU-12 yang kini memeriksa Beranda. Sebanyak 353 uji Playwright lulus di Chromium, Firefox, dan WebKit tanpa pengulangan.

Selama NW-04 berjalan, sesi Jalur B menyetujui semua naskah dan lencana (`bbd72f0`). Perubahan itu digabung sebelum uji akhir; tidak ada berkas yang diubah kedua sesi. Kini kartu Beranda dan lencana tampil tanpa `?pratinjau=draf`. Uji tetap tidak bergantung pada status sungguhan: status dipaksa lewat `page.route`, dan sebagian besar uji memakai halaman uji berisi salinan naskah terbaru (S13.2).

Lingkungan uji: Node 22, Playwright 1.63.0, Chromium 158, Firefox 155, WebKit 26.6, axe-core 4.14.1, server uji `tests/server-uji.mjs` di `/neraca-warga/`.

## Hasil otomatis

| Kode | Hasil | Catatan |
| --- | --- | --- |
| AU-01 | ✓ Lulus | `html-validate`, 22 halaman, 0 galat |
| AU-02 | ✓ Lulus | Pemeriksa kerangka kini juga memeriksa urutan `<head>` baru, logo, tombol *Hapus data* di Menu, `#dialog-hapus`, modul halaman, dan `id` di dalam berkas SVG yang dirujuk |
| AU-03, AU-04 | ✓ Lulus | Data dan kesetiaan konten (pemeriksa Jalur B), tidak ada data yang diubah |
| AU-05, AU-08 | ✓ Lulus | 22 halaman × 3 peramban tanpa galat konsol, permintaan gagal, pelanggaran CSP, atau permintaan ke luar situs |
| AU-06 | ✓ Lulus | axe pada 22 halaman × 2 tema, laci terbuka, serta 6 pemeriksaan NW-04: Beranda dengan pratinjau, kartu terjawab, dialog *Ulangi*, dialog *Hapus data*, notifikasi lencana, dan halaman uji (chip, isian, *slider*, Mode kelas). 0 pelanggaran *serious/critical* |
| AU-07 | ✓ Lulus | Tanpa gulir horizontal di 320 px, juga dengan kartu terjawab, halaman uji, dan notifikasi terbuka |
| AU-11 | ✓ Lulus | 13 naskah, 76 kartu, 1 halaman berkartu (Beranda), 0 temuan. Catatan gaya 02 §0.4 pada 21 kartu milik Jalur B tetap hanya catatan |
| AU-12 | ✓ Lulus | Ritme dua arah Beranda, 0 temuan. Semua teks dinamis Beranda diisi JavaScript, sehingga teks statis tidak bertambah |
| ASET, HURUF | ✓ Lulus | Pemeriksa aset dan huruf NW-02 kini bagian dari `npm run periksa` (pekerjaan kecil c) |
| AU-09, AU-10 | Tidak berlaku | Mulai NW-12 |

Jumlah uji Playwright (`CI=true`, tanpa pengulangan):

| Peramban | Berkas uji | Jumlah | Hasil |
| --- | --- | --- | --- |
| Chromium | `asap`, `aksesibilitas`, `global`, `inti`, `tampilan`, `percakapan` (baru), `progres` (baru) | 247 | ✓ semua lulus |
| Firefox | uji bertanda `@lintas` | 53 | ✓ semua lulus |
| WebKit | uji bertanda `@lintas` | 53 | ✓ semua lulus |
| **Total** | | **353** | **353 lulus, 0 gagal, 0 *flaky*** |

Seluruh rangkaian dijalankan dua kali berturut-turut dengan hasil yang sama. Uji `percakapan` dan `progres` juga diulang tiga kali berturut-turut di Chromium (90 lulus). UJ-G4 diulang 30 kali (90 lulus) setelah perbaikan pekerjaan kecil b.

Ukuran JavaScript Beranda setelah gzip sekitar 27 KB (anggaran 40 KB).

## Skenario penerimaan

| Kode | Hasil | Bukti |
| --- | --- | --- |
| UJ-D1 Beranda 360×740 | ✓ Gelembung pertanyaan dan pilihan pertama terlihat penuh di layar pertama, untuk progres kosong (N-BER-01) dan progres ada (N-BER-02); tidak ada *popover* terbuka | `percakapan.spec.mjs`, `tampilan.spec.mjs`; `hp-terang-1-beranda.png` |
| UJ-D2 (halaman uji, salinan N-MUL-07) | ✓ Tiga pilihan dijawab bergantian lewat *Ulangi percakapan*: tiga tanggapan berbeda, kutipan modul tampil persis | `percakapan.spec.mjs` |
| UJ-D5 (salinan N-RB1-05) | ✓ Tebakan 400 disebut; tanpa data, teks cadangan tampil; tidak ada `{` atau `}` di halaman | `percakapan.spec.mjs` |
| UJ-D6 (salinan N-MUL-01 dan N-MUL-05) | ✓ Jawaban perasaan dan kartu sensitif tidak masuk `localStorage`; ada *Tidak ingin menjawab* dan *Butuh bantuan?* (menuju `tentang.html#butuh-bantuan`); pose *empati* | `percakapan.spec.mjs` |
| UJ-D8 keyboard | ✓ 3 peramban: kartu dijawab dengan `Tab`, `Enter`, dan `Spasi`; fokus pindah ke gelembung tanggapan dan tidak jatuh ke `<body>`; `#pengumuman` tidak memuat ucapan Nara | `percakapan.spec.mjs` |
| UJ-D9 gerak berkurang | ✓ Tanpa indikator berpikir, tanpa animasi lengan, pose akhir sesuai nilai (*miring* untuk jawaban belum tepat). Tanpa gerak berkurang, indikator berpikir muncul satu kali lalu hilang dan lengan berputar | `percakapan.spec.mjs`, `tampilan.spec.mjs` |
| UJ-D10 Mode kelas (perilaku mesin) | ✓ Pita "Mode kelas aktif" tampil; salinan N-MUL-05 tanpa pilihan jawaban, dengan ajakan merenung dan tombol *Lanjut*; kartu isian menampilkan *Ungkap*; tidak ada jawaban yang tersimpan | `percakapan.spec.mjs` |
| UJ-G5 Hapus data | ✓ 3 peramban, dari Menu (di Amati), kotak Privasi Beranda, dan Tentang: kunci `neraca-warga:v1` hilang, pita "Data di perangkat ini sudah dihapus." tampil, alamat bersih dari `dihapus=1`, Beranda menampilkan *Mulai Belajar* | `progres.spec.mjs`; `laptop-gelap-3-dialog-hapus.png` |
| UJ-V2 tanpa cookie | ✓ 22 halaman × 3 peramban dan setelah alur percakapan lengkap | `asap.spec.mjs`, `progres.spec.mjs` |
| UJ-V4 isi `percakapan` | ✓ Setelah alur lengkap di halaman uji, objek `percakapan` hanya berisi `selesai`; teks isian siswa ("Namaku Budi") dan kata "nama" tidak ada di penyimpanan | `progres.spec.mjs` |
| Kartu draf | ✓ Tanpa pratinjau dan naskah dipaksa draf: tidak ada kartu. Naskah dipaksa disetujui: kartu tampil tanpa label *Draf*. Dengan pratinjau: label *Draf* tampil | `percakapan.spec.mjs` |
| Potongan bacaan | ✓ Tersembunyi lalu terbuka setelah kartu dijawab; *Tampilkan semua teks* membuka semua dan memindah fokus; jangkar di alamat membuka semua; tanpa JavaScript semua tampil; pencarian teks membuka potongan lewat `beforematch` (Chromium) | `percakapan.spec.mjs` |
| Semua jenis langkah | ✓ `tanya-banyak` (validasi asli, kolom *Lainnya*, isian `daftar`), `tanya-teks` (`<b>uji</b>` tampil sebagai teks), `tanya-geser`, `tunggu`, tombol *Lanjut*, `periksa` dengan pemeriksa tiruan | `percakapan.spec.mjs` |
| Luring | ✓ Tanggapan `luring` menggantikan tanggapan pilihan saat perangkat luring | `percakapan.spec.mjs` |
| IM-02 | ✓ Tombol *Miringkan ke hak* dan *Miringkan ke kewajiban* dapat dipakai dengan `Enter` dan `Spasi`; label sisi yang ditekan tampil; target ≥ 44 px | `percakapan.spec.mjs` |
| N-BER-02 dan K-NW04-1 | ✓ *Lihat semua stasiun* memfokus `#jalur`; *Lanjutkan: Amati* membuka `amati.html`; sapaan tampil lagi setelah dimuat ulang | `percakapan.spec.mjs` |
| Progres | ✓ Kunjungan stasiun menjadi *Sedang* dan terakhir; Ruang Baca tidak mengubah terakhir; Beranda menampilkan status, *Lanjutkan: Selidiki* untuk `kasus-1.html`, dan "2 dari 4 bagian sudah dibaca"; progres bertahan setelah muat ulang | `progres.spec.mjs` |
| Lencana dan notifikasi | ✓ 3 peramban: notifikasi muncul, isinya diumumkan, daftar "Lencanamu" diperbarui, *Tutup* menutupnya. Lencana draf tetap tercatat tetapi tidak tampil tanpa pratinjau. Notifikasi ditunda selama dialog terbuka lalu muncul setelah *Batal* | `progres.spec.mjs`; `hp-terang-2-terjawab-lencana.png` |
| Penyimpanan diblokir | ✓ Pita peringatan tampil satu kali; kartu tetap bisa dijawab | `progres.spec.mjs` |
| Dua tab | ✓ Pilihan tema dari tab lain tidak lagi hilang karena progres kunjungan (Pembangunan B2 butir 1) | `global.spec.mjs` |

Skenario UJ-D3, UJ-D4 (tautan `baca-ham.html#peta-pasal`), dan UJ-D7 memerlukan kartu Ruang Baca dan LKPD yang dipasang di NW-05 dan NW-08. Perilaku mesinnya (potongan, jangkar, langkah `periksa`) sudah diuji di halaman uji.

## Uji manual

Dijalankan agen di Chromium (tanpa tampilan) dengan emulasi; belum di perangkat sungguhan.

| Uji (06 §5) | Hasil |
| --- | --- |
| Keyboard saja | ✓ Beranda dan halaman uji: semua kartu, *chip*, kolom isian, *slider*, dialog, notifikasi, dan neraca IM-02 dapat dipakai; cincin fokus terlihat; *Batal* mendapat fokus awal di dialog; `Esc` menutup dialog dan fokus kembali ke tombol pembuka |
| Zoom 200 % | ✓ Uji otomatis 22 halaman tetap lulus |
| 320 px | ✓ Tanpa gulir horizontal; notifikasi menyusut di dalam layar |
| *Forced colors* | ✓ Gelembung, *chip*, dialog, notifikasi, dan pita tetap berbatas |
| Tema gelap | ✓ Lihat tangkapan layar `*-gelap-*` |
| Gerak berkurang | ✓ Tanpa indikator berpikir, tanpa putaran lengan, dialog tanpa skala, label IM-02 tetap muncul |

Pembaca layar sungguhan (NVDA, TalkBack, VoiceOver) belum dicoba. Mohon YAN atau guru mencobanya di HP saat situs sudah terbit, terutama: nama grup pilihan dibacakan dari pertanyaan Nara, dan notifikasi lencana tidak memotong pembacaan tanggapan.

Tangkapan layar (naskah dan lencana disetujui, tanpa pratinjau, gerak berkurang agar gambar diam): `hp-terang-1-beranda.png`, `hp-terang-2-terjawab-lencana.png`, `hp-terang-3-dialog-hapus.png`, `hp-terang-4-halaman-uji-chip.png`, `hp-gelap-1/2/3`, `laptop-terang-1/2/3`, `laptop-gelap-1/2/3`. HP 360×740, laptop 1366×768.

## Masalah yang ditemukan

| No | Masalah | Tindakan |
| --- | --- | --- |
| 1 | Pilihan tema dari tab lain bisa hilang karena `muatUlang()` membuang perubahan yang belum ditulis | Diperbaiki di `penyimpanan.js` (B2 butir 1) |
| 2 | Setelah *Hapus data* di halaman stasiun, kunjungan langsung tercatat lagi | Diperbaiki di `app.js` (B2 butir 2) |
| 3 | Notifikasi lencana lebih lebar dari layar HP karena gaya bawaan `[popover]` | Diperbaiki di CSS (B2 butir 7); uji 320 px ditambahkan |
| 4 | Daftar lencana melebarkan bagian Beranda di layar sempit | Diperbaiki di CSS (B2 butir 8) |
| 5 | Uji asap NW-01 menganggap semua halaman tidak menyimpan apa pun | Uji disesuaikan dengan P5 (B2 butir 10) |
| 6 | Teks H-UMUM-03 s.d. H-UMUM-07 dan teks privasi Tentang belum ada di 02 | Dicatat di `catatan-masalah.md` no. 5 (Jalur B) |
| 7 | Status *Selesai* stasiun dan tombol *Tandai sudah dibaca* belum ada | Dicatat di `catatan-masalah.md` no. 6 (NW-06 s.d. NW-10) dan no. 7 (NW-05) |
| 8 | Laci di WebKit kadang langsung tertutup lagi saat dibuka ketika peramban sibuk (UJ-G2 gagal 2 dari 4 putaran; `main` lama lulus 3 dari 3) | Diperbaiki di `app.js` (B2 butir 12); Firefox dan WebKit lalu lulus 3 putaran berturut-turut, dan seluruh rangkaian tiga peramban lulus 2 kali tanpa pengulangan |
| 9 | Setelah *push*, Periksa #10 di GitHub Actions gagal: uji "target sentuh ≥ 44 px" menemukan tautan kaki *Lisensi* selebar 43 px pada 10 halaman (Chromium, layar 360 dan 1024). Di komputer agen lebarnya 44,7 px, karena huruf dirender sedikit berbeda | Tautan kaki, daftar bagian, dan isi halaman diberi lebar minimum 44 px di layar sentuh (B2 butir 13). `npm run periksa` dan 353 uji lulus lagi |

Tidak ada kesalahan data atau naskah yang ditemukan. Isi `assets/data/` tidak diubah.

## Pekerjaan kecil

- **a.** Judul bagian 3 dan teks tautan bagian 4 Ruang Baca disamakan di `baca-ham.html`, `ruang-baca.html`, `tests/halaman.mjs`, dan `docs/spek/NW-01.md` S5.1.
- **b.** UJ-G4 kini menunggu `window.__latarAwal` sebelum membaca warna bingkai pertama; 90/90 lulus pada pengulangan 30 kali.
- **c.** `npm run periksa` menjalankan pemeriksa aset (ASET) dan huruf (HURUF). Di luar CI, langkah HURUF dilewati dengan pesan bila `fontTools` atau `brotli` belum terpasang; di CI langkah itu wajib. `.gitignore` mendapat `__pycache__/`. Kebutuhan CI: `python3` beserta `fonttools==4.67.0` dan `brotli==1.2.1`, dipasang di `.github/workflows/periksa.yml`.
- **d.** Empat temuan untuk NW-06 dan NW-10 sudah dicatat sejak Gerbang 1; tiga temuan baru ditambahkan.

### Modern Web Guidance

Versi *skill* yang dikunci: `2026_11_26-0b45137d` (alat memberi tahu ada versi `2026_12_03-43a3eefc`, tidak dipakai). Panduan diambil di Gerbang 2 (daftar dan aturan di `docs/spek/NW-04.md` S15) dan dipakai sebagai berikut:

- **`accessibility`**: fokus pindah ke gelembung tanggapan pertama setelah siswa menjawab; pertanyaan berikutnya tidak merebut fokus; satu *live region* `#pengumuman` yang tidak memuat ucapan Nara; notifikasi ditunda 1 detik setelah fokus berpindah agar pengumuman tidak bertabrakan.
- **`natural-interactions`**, **`physics-based-easing`**, **`individual-transform-properties`**: lengan Nara memakai `rotate` terpisah dengan nilai dasar `0deg`, kurva pegas `linear()` yang ditulis langsung dan didahului cadangan kata kunci, piringan diputar balik agar tetap tegak; semua gerak di dalam `prefers-reduced-motion: no-preference`.
- **`animate-element-entry-exit`**, **`animate-to-from-top-layer`**: gelembung masuk lewat `@starting-style` (`opacity`, dan `translate` hanya bila gerak tidak dikurangi); dialog dan notifikasi memakai `overlay` dan `display` dengan `transition-behavior: allow-discrete`.
- **`forms`**, **`checkbox`**, **`slider`**: kontrol asli berlabel; validasi asli saat kirim tanpa menonaktifkan tombol; kotak centang di dalam `<label>` dengan `accent-color` dan target 44 px; `<input type="range">` dengan `<output>`; kolom isian tumbuh dengan `field-sizing: content` bila didukung.
- **`custom-elements`**, **`accessible-web-components`**: `<nw-tanya>` dan `<nw-nara>` di *light DOM*; `connectedCallback` aman dijalankan ulang; pendengar dibersihkan dengan `AbortController`; tombol IM-02 berupa `<button>` asli.
- **`search-hidden-content`**: potongan bacaan memakai `hidden="until-found"` dan `beforematch`, tanpa `display`/`visibility` pada elemen bertanda; cadangannya *Tampilkan semua teks*.
- **`persistent-toast-notifications`**: `popover="manual"` dipasang dengan `setAttribute`, wadah `role="region"` bernama "Notifikasi", tetap tampil sampai ditutup, gaya `:is(:popover-open, .\:popover-open)`, polifil lokal hanya dimuat bila Popover tidak didukung.
- **`dialog`**, **`prevent-page-scroll-under-modal-dialog`**: `<dialog>` + `showModal()` tanpa `role`/`aria-modal`; `autofocus` di *Batal*; `returnValue` dibaca lalu dikosongkan; `closedby="any"` dipasang lewat JavaScript bila didukung; `overscroll-behavior: contain` pada dialog dan `::backdrop`. Penyimpangan kecil: nama dialog diambil dari kalimat pertanyaan lewat `aria-labelledby`, bukan `<h1>`, karena tiap halaman hanya boleh punya satu `<h1>`.
- **`privacy`**, **`security`**: hanya variabel dari daftar terizinkan yang disimpan; kartu sensitif dan perasaan tidak disimpan; *Hapus data* satu tombol di tiga tempat tanpa kunci penyimpanan tambahan; teks siswa selalu lewat `textContent`; SVG Nara lewat `DOMParser` dan `importNode`.
- **`visually-stable-font-fallbacks`**: Plus Jakarta Sans dengan wajah cadangan bermetrik sama dan `font-size-adjust: 0.536`.
