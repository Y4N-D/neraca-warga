# Laporan Uji NW-05: Ruang Baca dan Glosarium

Tanggal: 8 Desember 2026 · Versi situs: 0.1.0 · Penguji: agen Jalur A · Acuan: `docs/spek/NW-05.md` (Spesifikasi S0 s.d. S15, Pembangunan B1 dan B2) · Dasar: `main` *commit* `89c1f23`

## Ringkasan

**Lulus.** Lima halaman Ruang Baca kini berisi teks modul 02 §4 yang dibaca sambil ditanya Nara: potongan teks terbuka setelah siswa menjawab, *Tampilkan semua teks* selalu ada, dan setiap bagian ditutup kalimat "Bagian {n} selesai!" serta tombol *Tandai sudah dibaca*. Tombol itu menambah progres Ruang Baca di hub dan Beranda, dan setelah empat bagian siswa mendapat lencana *Penjelajah Pasal*. Glosarium memuat 19 istilah dengan pencarian; istilah bertitik di bacaan membuka definisi. Halaman Tentang menampilkan NIM dan perguruan tinggi pengembang serta penjelasan privasi H-TTG-01. Kartu yang menunggu widget NW-07 belum tampil, sesuai arahan YAN.

Semua pemeriksaan statis lulus, termasuk AU-11 dan AU-12 untuk kelima halaman Ruang Baca. Sebanyak 410 uji Playwright lulus di Chromium, Firefox, dan WebKit tanpa pengulangan.

Lingkungan uji: Node 22, Playwright 1.63.0, Chromium, Firefox, dan WebKit bawaan Playwright 1.63, axe-core 4.14.1, server uji `tests/server-uji.mjs` di `/neraca-warga/`. Status naskah dan lencana dipaksa lewat `page.route`, sehingga uji tidak bergantung pada status sungguhan.

## Hasil otomatis

| Kode | Hasil | Catatan |
| --- | --- | --- |
| AU-01 | ✓ Lulus | `html-validate`, 22 halaman, 0 galat |
| AU-02 | ✓ Lulus | 22 halaman; penanda `TODO-YAN` kini **0** (YAN-03 dan YAN-04 terpasang) |
| AU-03 | ✓ Lulus | Jangkar yang dipakai `kuis.json` dan `lkpd.json` (`#pengantar`, `#masalah-a…d`, `#contoh-c`, `#lembaga`, `#peradilan`, `#peta-pasal`) kini ada (Pembangunan B1 butir 1) |
| AU-04 | ✓ Lulus | 160 elemen HTML ber-`data-asal="modul"` (sebelumnya 66) dan 280 medan JSON ditemukan di teks modul; tidak ada pengecualian baru |
| AU-05, AU-08 | ✓ Lulus | 22 halaman × 3 peramban tanpa galat konsol, permintaan gagal, pelanggaran CSP, atau permintaan ke luar situs |
| AU-06 | ✓ Lulus | axe pada 22 halaman × 2 tema, ditambah 12 pemeriksaan NW-05: kelima halaman Ruang Baca dengan semua teks terbuka, kartu terjawab, status *Sudah dibaca*, dan definisi istilah terbuka; glosarium tersaring dan tanpa hasil; tema terang dan gelap. 0 pelanggaran *serious/critical* |
| AU-07 | ✓ Lulus | Tanpa gulir horizontal di 320 px, juga dengan semua teks Ruang Baca terbuka dan di glosarium; tabel bertumpuk tanpa gulir di wadahnya |
| AU-11 | ✓ Lulus | 13 naskah, 76 kartu, **6 halaman berkartu** (Beranda dan lima halaman Ruang Baca), 0 temuan |
| AU-12 | ✓ Lulus | 6 halaman berkartu, 0 temuan. Pemeriksa kini melewati daftar rujukan bertanda `data-ritme="rujukan"` (izin P2); uji dirinya menangkap daftar 200 kata tanpa tanda |
| ASET, HURUF | ✓ Lulus | Pemeriksa NW-02; HURUF juga dijalankan di lingkungan agen |
| AU-09, AU-10 | Tidak berlaku | Mulai NW-12 |

Jumlah uji Playwright (`CI=true`, `--retries=0`):

| Peramban | Berkas uji | Jumlah | Hasil |
| --- | --- | --- | --- |
| Chromium | `asap`, `aksesibilitas`, `global`, `inti`, `tampilan`, `percakapan`, `progres`, `ruang-baca` (baru), `glosarium` (baru) | 290 | ✓ semua lulus |
| Firefox | uji bertanda `@lintas` | 60 | ✓ semua lulus |
| WebKit | uji bertanda `@lintas` | 60 | ✓ semua lulus |
| **Total** | | **410** | **410 lulus, 0 gagal, 0 *flaky*** |

Seluruh rangkaian dijalankan dua kali berturut-turut dengan hasil yang sama. Uji `ruang-baca` dan `glosarium` juga diulang tiga kali di ketiga peramban; satu kegagalan WebKit pada ulangan ke-10 dari 12 (UJ-R6) diperbaiki di fungsi bantu uji (Pembangunan B1 butir 9), lalu UJ-R6 lulus 20 kali berturut-turut.

## Skenario penerimaan

| Kode | Hasil | Bukti |
| --- | --- | --- |
| UJ-D1 (hub dan empat bagian) | ✓ 360×740: gelembung pertanyaan dan pilihan pertama terlihat penuh di layar pertama, tanpa *popover* terbuka | `ruang-baca.spec.mjs`; `hp-terang-1-hub.png` |
| UJ-D3 | ✓ 3 peramban: butir a–d tersembunyi; setelah N-RB1-01 dijawab, `rb1-p0` dan `rb1-pa` terbuka, `rb1-pb` tetap tersembunyi, fokus di gelembung tanggapan | `ruang-baca.spec.mjs`; `hp-terang-2-bagian1-terjawab.png` |
| UJ-D4 | ✓ *Tampilkan semua teks* membuka semua potongan, fokus pindah ke potongan pertama, tombolnya hilang, kartu tetap bisa dijawab. ✓ 3 peramban: `baca-ham.html#peta-pasal` membuka semua teks dan tabel Pasal 28A–28J (10 baris) terlihat | `ruang-baca.spec.mjs`; `*-3-peta-pasal.png` |
| UJ-D5 (kartu sungguhan N-RB1-05) | ✓ Tebakan 400 disebut; tanpa data, teks cadangan tampil; tidak ada `{` atau `}` di halaman | `ruang-baca.spec.mjs` |
| UJ-D8 (Bagian 2) | ✓ 3 peramban: tiga kartu pilihan, isian dua kolom N-RB2-04, dan pertanyaan lanjutannya dijawab dengan `Tab`, `Enter`, dan mengetik; fokus tidak jatuh ke `<body>`; `#pengumuman` tidak memuat ucapan Nara | `ruang-baca.spec.mjs` |
| UJ-D9 | ✓ Gerak berkurang: tanpa indikator berpikir, tanpa animasi lengan, pose akhir *miring* untuk jawaban belum tepat | `ruang-baca.spec.mjs` |
| Kartu NW-07 | ✓ Di keempat bagian, keenam jangkar `data-nanti="NW-07"` tetap kosong; potongan sesudahnya terbuka; tanpa peringatan atau galat konsol | `ruang-baca.spec.mjs` |
| Kalimat penutup | ✓ "Bagian {n} selesai! Ketuk Tandai sudah dibaca, lalu lanjut ke bagian berikutnya." dengan nomor 1–4 yang benar; tampil lagi pada kunjungan ulang bersama semua teks dan *Ulangi percakapan* | `ruang-baca.spec.mjs` |
| N-RBH-01 | ✓ Tampil setiap kunjungan; *Nanti saja* ditanggapi; dengan 2 bagian dibaca, kalimat ingatan "Kamu sudah membaca 2 dari 4 bagian…" dan "2 dari 4 bagian sudah dibaca" tampil; pilihan bagian membuka halamannya; tanpa tombol *Ulangi percakapan* di hub | `ruang-baca.spec.mjs` |
| UJ-R1 | ✓ 3 peramban: "hak" menyisakan 3 istilah yang memuat "hak"; "3 istilah ditemukan." diumumkan tepat satu kali setelah berhenti mengetik; "zzz" → "Tidak ada istilah yang cocok." | `glosarium.spec.mjs`; `*-6-glosarium.png` |
| UJ-R2 | ✓ 3 peramban: istilah dibuka dengan `Enter`, fokus pindah ke definisi, `aria-expanded` menjadi `true`; `Esc` menutup dan fokus kembali ke istilah; ketuk lalu *Tutup* juga mengembalikan fokus | `ruang-baca.spec.mjs`; `*-4-definisi.png` |
| UJ-R6 | ✓ 3 peramban: *Tandai sudah dibaca* di empat bagian → status "Sudah dibaca" mendapat fokus, lencana *Penjelajah Pasal* tercatat, hub dan Beranda menunjukkan "4 dari 4 bagian sudah dibaca", status bertahan setelah muat ulang | `ruang-baca.spec.mjs`; `*-5-tandai.png` |
| UJ-R3, UJ-R4, UJ-R5 | Tidak berlaku | Kriteria NW-07 (Pasangan Seimbang, Peta Pasal interaktif, Siapa yang Menangani?) |
| Glosarium = data | ✓ 19 butir: `id`, istilah, dan pengertian di HTML sama persis dengan `glosarium.json`; *bullying* ber-`lang="en"`; jangkar `#kejaksaan` disorot; jangkar ke butir yang tersaring mengosongkan pencarian | `glosarium.spec.mjs` |
| Istilah bertitik | ✓ Hanya kemunculan pertama per halaman, satu tombol per istilah, teks kalimat tidak berubah | `ruang-baca.spec.mjs` |
| Tabel | ✓ Bertumpuk di 320 px dan 360 px; berkolom di 1366 px; daftar bagian di samping pada layar lebar | `tampilan.spec.mjs`; `laptop-*-3-peta-pasal.png` |
| Definisi istilah | ✓ Lembar bawah selebar layar di HP; kartu di tengah, lebar ≤ 28 rem, di laptop | `tampilan.spec.mjs` |
| Cetak | ✓ Media cetak: semua potongan tampil, kartu Nara, tombol *Tandai*, dan daftar bagian tidak; setelah `afterprint`, potongan yang tadi tertutup kembali tertutup | `ruang-baca.spec.mjs` |
| Tanpa JavaScript | ✓ Semua teks bacaan terbaca; tombol *Tandai sudah dibaca* tidak tampil | `ruang-baca.spec.mjs` |
| Tentang | ✓ NIM 2414041001 dan Universitas Pendidikan Ganesha tampil, tanpa baris dosen; penjelasan privasi H-TTG-01 dengan empat subjudul; AU-02: 0 `TODO-YAN` | `*-7-tentang.png` |
| Target sentuh | ✓ Lebar 360 dan 1024 dengan sentuhan: tombol, tautan daftar bagian (hub dan samping), kolom cari, dan tautan definisi ≥ 44 px dengan ukuran minimum tegas. Tombol istilah adalah target di dalam kalimat (pengecualian *Inline* WCAG 2.5.8) dengan area ketuk diperluas | `tampilan.spec.mjs` |

## Uji manual aksesibilitas

Dijalankan agen di Chromium dengan emulasi; sebagian besar butir juga sudah diotomasi.

| Uji (06 §5) | Hasil |
| --- | --- |
| Keyboard saja | ✓ Kartu Ruang Baca, *Tampilkan semua teks*, istilah dan definisi, kolom cari, tombol *Tandai sudah dibaca*, dan daftar bagian dapat dipakai; urutan fokus logis; cincin fokus terlihat |
| Zoom 200 % | ✓ Uji otomatis 22 halaman tetap lulus, tanpa teks terpotong |
| 320 px | ✓ Tanpa gulir horizontal, juga dengan semua teks terbuka |
| *Forced colors* | ✓ Tabel, Kotak Fakta, definisi, dan butir glosarium tetap berbatas |
| Tema gelap | ✓ Lihat tangkapan layar `*-gelap-*` |
| Gerak berkurang | ✓ Tanpa indikator berpikir, tanpa putaran lengan, definisi muncul tanpa geser, bilah progres baca tidak tampil |
| Warna tidak sendirian | ✓ Kolom Jenis memakai ikon + teks; status *Sudah dibaca* memakai ikon + teks; bagian aktif di daftar samping ditandai garis tebal dan teks tebal |

Pembaca layar sungguhan (NVDA, TalkBack, VoiceOver) belum dicoba. Mohon YAN atau guru mencobanya di HP, terutama: definisi istilah dibacakan saat terbuka, dan jumlah hasil pencarian glosarium dibacakan sekali.

Tangkapan layar (naskah dan lencana dipaksa disetujui, gerak berkurang agar gambar diam), HP 360×740 dan laptop 1366×768, tema terang dan gelap: `{hp,laptop}-{terang,gelap}-1-hub.png`, `-2-bagian1-terjawab.png`, `-3-peta-pasal.png`, `-4-definisi.png`, `-5-tandai.png`, `-6-glosarium.png`, `-7-tentang.png`.

## Masalah yang ditemukan

| No | Uraian | Tingkat | Status |
| --- | --- | --- | --- |
| 1 | AU-03 meminta jangkar data (`#masalah-a` dan seterusnya) yang tidak disebut Spesifikasi | Sedang | Diperbaiki (B1 butir 1) |
| 2 | Kelas `.progres-baca` bertabrakan dengan `<progress>` Beranda, sehingga animasi gulir ikut terpasang di Beranda | Sedang | Diperbaiki (B1 butir 2) |
| 3 | Alamat panjang Kotak pengayaan melebarkan hub di 320 px | Sedang | Diperbaiki (B1 butir 6) |
| 4 | Istilah asing glosarium ditulis bertanda bintang dengan peta `asing` per butir | Ringan | Diperbaiki (B1 butir 4) |
| 5 | WebKit: fungsi bantu uji gagal bila halaman berpindah sebelum data selesai dimuat (1 dari 12 ulangan) | Ringan (hanya uji) | Diperbaiki (B1 butir 9) |
| 6 | Teks H-RB-04 s.d. H-RB-07 belum ada di 02 | Ringan | Dicatat untuk Jalur B (`catatan-masalah.md` no. 8) |
| 7 | Isi Perbandingan bertanda `[MODUL]`, padahal kolom demokrasi Pancasila adalah ringkasan | Ringan | Dicatat untuk Jalur B (no. 9) |
| 8 | 02 §1.10 menyebut "tiga judul" untuk empat judul | Ringan | Dicatat untuk Jalur B (no. 10) |

Tidak ada kesalahan data atau naskah lain yang ditemukan. Isi `assets/data/`, `docs/02-SPESIFIKASI-KONTEN.md`, dan `docs/laporan/verifikasi-konten.md` tidak diubah.

## Pekerjaan kecil

- **a.** Tombol *Tandai sudah dibaca* memanggil `tandaiRuangBaca(bagian)`; progres Ruang Baca di Beranda dan hub kini bertambah. Catatan masalah no. 7 menjadi *Selesai di NW-05*.
- **b.** `tentang.html`: NIM 2414041001 dan Universitas Pendidikan Ganesha tampil (YAN-03), baris dosen tidak ditampilkan (YAN-04), dan kedua penanda `TODO-YAN` dihapus. Sesuai K-NW05-1, penjelasan privasi H-TTG-01 juga dipasang dan catatan masalah no. 5 menjadi *Selesai di NW-05*.

### Modern Web Guidance

Versi *skill* yang dikunci: `2026_11_26-0b45137d` (alat memberi tahu ada `2026_12_03-43a3eefc`, tidak dipakai). ID `interest-triggered-tooltips` tidak ada di versi ini; isinya (bagian *toggletip*) ada di panduan `tooltip`. Daftar lengkap dan aturan yang dikutip ada di `docs/spek/NW-05.md` S14. Panduan dipakai sebagai berikut:

- **`html`**: pencarian glosarium dibungkus `<search>` ("eliminates the need for `role="search"`"); glosarium memakai `<dl>`; kutipan UU 39/1999 memakai `<figure>` + `<blockquote>` + `<figcaption>`; definisi istilah memakai `<dialog popover="auto">`, yang disebut panduan sebagai gabungan sah antara semantik dialog dan *light dismiss*. Karena aturan bawaan `dialog:not([open]) { display: none }` juga berlaku pada dialog *popover*, keadaan terbuka ditulis eksplisit dengan `:is(:popover-open, .\:popover-open)`.
- **`accessibility`**: semua tabel punya `<caption>` dan `scope`; jumlah hasil pencarian diumumkan sekali lewat satu *live region* dengan *debounce* ("Debounce frequently-changing regions"); setelah *Tandai sudah dibaca*, fokus pindah ke status agar tidak hilang; target minimum lewat `min-block-size`/`min-inline-size`.
- **`search-hidden-content`**: potongan memakai `hidden="until-found"` dan `beforematch`; jarak antarblok dipasang pada anak potongan, bukan pada potongan, sehingga potongan tersembunyi tidak menambah ruang ("DO apply borders, padding, and backgrounds to nested child wrappers"). Cadangan sengaja berbeda dari panduan (04 §11).
- **`responsive-table`**: wadah bergulir `tabindex="0"` dan bernama `aria-labelledby` ke `caption`; tumpukan lewat `@container`, `thead` disembunyikan, label kolom lewat `::before` dan variabel CSS per kelas tabel ("MANDATORY: Map the label for each column").
- **`tooltip`** (bagian *toggletip*): definisi dibuka hanya dengan aktivasi (`popovertarget`); `aria-expanded` disinkronkan dari peristiwa `toggle` fase tangkap ("`toggle` does not bubble"); fokus tidak dipindah karena *hover* atau fokus; `Esc` menutup. Penyimpangan yang disengaja: tanpa `popover="hint"`, `interestfor`, dan *anchor positioning* (04 §11), dan tanpa `role="tooltip"` karena definisi berisi tautan dan tombol.
- **`content-first-noise-reduction`**: definisi hanya muncul saat diminta; posisi bawaan Popover di tengah pada layar lebar dan lembar bawah pada layar sempit; butir glosarium yang menjadi `:target` diberi `scroll-margin-block-start` agar tidak tertutup kepala.
- **`scroll-progress-indicator`**: bilah progres baca memakai `animation-timeline: scroll(root block)` di dalam `@supports` dan `prefers-reduced-motion: no-preference`, tanpa cadangan skrip karena dekoratif; `animation-timeline` ditulis setelah *shorthand* `animation`; properti `scale` tersendiri.
- **`typography`**, **`improve-text-layout-and-legibility`**: `text-wrap: pretty` hanya pada `p`, `li`, dan `blockquote` bacaan; `balance` pada judul dan `caption`; lebar teks 65ch; `overflow-wrap` untuk alamat panjang; tanpa `justify`.
- **`animate-to-from-top-layer`**: definisi masuk dengan `opacity` (dan `translate` hanya di `no-preference`), `overlay` dan `display` di daftar transisi, `transition-behavior: allow-discrete` ditulis terpisah, `@starting-style` hanya untuk masuk.
- **`declarative-dialog-popover-control`**: `popovertarget` dipakai, tidak digabung dengan `commandfor`; tombol *Tutup* memakai `popovertargetaction="hide"`.
