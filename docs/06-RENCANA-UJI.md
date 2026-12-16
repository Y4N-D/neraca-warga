# Rencana Uji — Neraca Warga

## 1. Prinsip

1. **Agen yang menguji, YAN yang memutuskan.** Semua uji otomatis dan sebagian besar uji manual dijalankan agen di lingkungannya sendiri. YAN menerima bukti berupa laporan, tangkapan layar, dan tanda ✓/✗ CI. YAN hanya menguji hal yang membutuhkan penilaian manusia: kebenaran konten, uji perangkat nyata, dan uji kelas.
2. Setiap fitur menghasilkan `docs/laporan/NW-xx-uji.md` (format §8).
3. Uji dilakukan pada **build yang sama** dengan yang diserahkan dalam ZIP.

## 2. Lingkungan dan matriks perangkat

| Kode | Perangkat/peramban | Penguji | Kapan |
| --- | --- | --- | --- |
| D1 | Chromium (Playwright), emulasi Moto G Power / 4G lambat | Agen | Setiap fitur |
| D2 | Chromium desktop 1366×768 dan 1024×768 (proyektor) | Agen | Setiap fitur |
| D3 | Firefox dan WebKit (Playwright) | Agen | NW-01, NW-08, NW-12 |
| D4 | HP Android kelas bawah milik siswa/YAN (Chrome terbaru) | YAN | v0.6, v1.0 |
| D5 | HP Android lama (Chrome ±2 tahun lalu) bila tersedia | YAN | v1.0 |
| D6 | Laptop sekolah + proyektor kelas | YAN | v0.8 (uji kelas) |
| D7 | iPhone (Safari) bila tersedia | YAN | v1.0 (opsional) |

Emulasi yang wajib dicoba agen: `prefers-reduced-motion: reduce`, `prefers-color-scheme: dark`, `forced-colors: active`, lebar 320 px, zoom 200%, mode luring.

## 3. Uji otomatis

| Kode | Pemeriksaan | Alat | Lulus bila |
| --- | --- | --- | --- |
| AU-01 | Validitas HTML semua halaman | `html-validate` | 0 galat |
| AU-02 | Kerangka konsisten, judul unik, tanpa gaya/skrip *inline* | `tests/periksa-kerangka.mjs` | 0 temuan |
| AU-03 | Skema dan aturan data | `tests/periksa-data.mjs` | 0 temuan |
| AU-04 | Kesetiaan teks modul | `tests/periksa-modul.mjs` | Semua kutipan `data-asal="modul"`/`"asal": "modul"` ditemukan |
| AU-05 | Halaman termuat tanpa galat konsol | Playwright | 22/22 halaman |
| AU-06 | Aksesibilitas otomatis | `@axe-core/playwright` | 0 pelanggaran *serious/critical* |
| AU-07 | Tidak ada gulir horizontal di 320 px | Playwright (`scrollWidth ≤ clientWidth`) | Semua halaman |
| AU-08 | Tidak ada permintaan ke luar situs sebelum interaksi | Playwright (pantau `request`) | 0 permintaan lintas asal saat memuat halaman |
| AU-09 | Daftar *precache* lengkap | `tests/periksa-sw.mjs` | Cocok 100% (mulai NW-12) |
| AU-10 | Anggaran kinerja (P2) | Lighthouse CI | Sesuai 04 §13 |
| AU-11 | Naskah percakapan lengkap dan aman | `tests/periksa-naskah.mjs` | 0 temuan: setiap pilihan bertanggapan; tidak ada kartu buntu atau tak terjangkau; `buka` dan `<nw-tanya kartu>` merujuk elemen yang ada; variabel dan `{…}` hanya dari daftar terizinkan; setiap ingatan punya cadangan; kartu sensitif tidak menyimpan; setiap stasiun punya ingatan |
| AU-12 | Ritme dua arah | `tests/periksa-naskah.mjs --ritme` | Tidak ada potongan > 150 kata tanpa tanda `potonganPanjang`; tidak ada teks naratif > 120 kata tanpa kartu di halaman siswa (teks kasus LKPD, tabel, dan daftar rujukan bertanda `data-ritme="rujukan"` dikecualikan) |

**Uji pola C (GT-03, `tests/uji/pola-c.spec.mjs`).** Untuk halaman `<main class="halaman-babak">`: pita anak langsung `<main>`, satu `<h1>`, judul tidak melompat, dua pita bersebelahan tidak berlatar sama (tema terang dan gelap), judul League Spartan termuat dan di-*preload*; CLS ≤ 0,1 saat dimuat dengan CPU diperlambat 4 kali (HP 360 × 740 dan laptop 1440 × 900, Chromium); pita yang belum terbuka menciut tanpa disembunyikan dan fragmen teks (*Cari di halaman*) membuka potongannya; gerak dikurangi tanpa efek muncul; mode kontras tinggi: tombol utama satu kotak bergaris; 320 px dengan teks 200 % tanpa judul atau kartu yang keluar layar; kolom cari Glosarium di pembuka; status *Sudah dibaca* di kartu bagian hub. Tanda `@lintas` juga dijalankan di Firefox dan WebKit. Sejak NW-06 daftar ini juga mencakup `mulai.html` dan `amati.html`.

**Uji stasiun (NW-06, `tests/uji/mulai.spec.mjs` dan `tests/uji/amati.spec.mjs`).** UJ-M1 s.d. UJ-M6, UJ-A1 s.d. UJ-A6, UJ-S1, UJ-S2 sesuai `docs/spek/NW-06.md` S9. Pernyataan permainan dijawab dengan mencari butir yang tampil di `hak-kewajiban.json`, jadi urutan acak tidak membuat uji goyah. Uji video memblokir semua asal luar dan mencatat setiap permintaan. `percakapan.spec.mjs` memuat UJ-D2 dan UJ-D8 di `mulai.html` asli dan uji naskah gagal dimuat (S5.5); `aksesibilitas.spec.mjs` memeriksa Mulai dan Amati di keadaan semua kartu terjawab; `tampilan.spec.mjs` memeriksa target sentuh wajah, tombol permainan, penggeser, sampul video, dan lipatan tabel data.

**Uji kegiatan Ruang Baca (NW-07, `tests/uji/baca-interaktif.spec.mjs`, pembantu `tests/uji/bantu-baca.mjs`).** UJ-R3 s.d. UJ-R5 dan UJ-R7 s.d. UJ-R11 sesuai `docs/spek/NW-07.md` S9, ditambah axe tema terang dan gelap untuk kegiatan selesai dan dialog pasal terbuka. Kartu pasangan dicari lewat teks dari `pasangan.json`, jadi urutan acak tidak membuat uji goyah. `ruang-baca.spec.mjs` kini memainkan kegiatan dalam alur penuh, dan UJ-D4 memeriksa 17 kotak Peta Pasal.

**Uji LKPD (NW-08, `tests/uji/lkpd.spec.mjs`).** UJ-S1 s.d. UJ-S7, UJ-D7, UJ-D7b, UJ-D8 s.d. UJ-D10, UJ-V1, UJ-V4, dan K3 sesuai `docs/spek/NW-08.md` S10, ditambah pemulihan langkah setelah muat ulang, *Ulangi percakapan*, tampilan tanpa JavaScript, kesetiaan teks modul dan kotak *Butuh bantuan?* hanya di LKPD 1 dan 2, axe tema terang dan gelap (L0, L4 dengan dialog pasal, L6 dengan pesan galat, L10 dengan notifikasi lencana), CLS ≤ 0,1 saat berganti langkah dan saat langkah dipulihkan setelah muat ulang dalam keadaan tergulir (360 × 740 dan 1440 × 900), target sentuh ≥ 44 px di setiap langkah LKPD 1 dan L2 LKPD 3 (360 dan 1024 px), dan Selidiki (N-SEL-01, ingatan, kisi 2 × 2 dan satu kolom). Sejak NW-08 uji pola C juga mencakup `selidiki.html` dan `kasus-1…4.html`.

**Uji kuis (NW-09, `tests/uji/kuis.spec.mjs`).** UJ-U1 s.d. UJ-U5, K1, UJ-D1, UJ-D8 s.d. UJ-D10, UJ-V1, UJ-V4, IM-19, dan IM-20 sesuai `docs/spek/NW-09.md` S10, ditambah kesetiaan sepuluh soal dan opsi dengan `kuis.json`, pembahasan N-UJI-02 (penanda tebal, jawaban yang tepat, rujukan), pilihan N-UJI-03, keempat variasi ingatan `misiMenantang`, pilihan *Aku mau membaca ulang dulu*, naskah gagal dimuat, tampilan tanpa JavaScript, CLS ≤ 0,1 saat dimuat dan sepanjang kuis sampai hasil (360 × 740 dan 1440 × 900, CPU 4 kali lebih lambat), target sentuh ≥ 44 px (320, 360, dan 1024 px, termasuk opsi terpanjang soal 7), dan axe tema terang dan gelap (pembuka, soal tepat, soal belum tepat, hasil dengan notifikasi lencana, hasil ulangan). Sejak NW-09 uji pola C juga mencakup `uji.html`.

**Uji Renungkan dan Berkarya (NW-10, `tests/uji/renungkan.spec.mjs`, `tests/uji/berkarya.spec.mjs`).** UJ-N1 s.d. UJ-N4, UJ-K1 s.d. UJ-K3 (termasuk UJ-K2b kunjungan ulang), UJ-D1, UJ-D5 (ingatan N-REN-01, N-REN-08, N-BRK-01, *Ganti bentuk*), UJ-D6, UJ-D7 (kombinasi pasal N-BRK-03), UJ-D8, UJ-D10, UJ-V1, UJ-V4, dan IM-22 sesuai `docs/spek/NW-10.md` S10, ditambah *Salin refleksi* (papan klip), cetak (`emulateMedia` dan PDF), rubrik bertumpuk di HP, *Ulangi percakapan* mengembalikan napas ke tempatnya, naskah gagal dimuat, tampilan tanpa JavaScript, CLS ≤ 0,1 (jendela sesi, tanpa 500 md setelah masukan) saat dimuat dan sepanjang alur (360 × 740 dan 1440 × 900, CPU 4 kali lebih lambat), target sentuh ≥ 44 px (320, 360, 1024 px), dan axe tema terang dan gelap (pembuka, napas berjalan dan dijeda, refleksi, Catatan Tempel, rekap; bank data setelah disalin, pasal, ceklis lengkap dengan notifikasi lencana). Waktu napas diuji dengan jam palsu Playwright. Sejak NW-10 uji pola C juga mencakup `renungkan.html` dan `berkarya.html`.

**Uji Mode Guru (NW-11, `tests/uji/guru.spec.mjs`, `tests/uji/guru-penilaian.spec.mjs`).** UJ-T1 s.d. UJ-T6 dan UJ-D10 sesuai `docs/spek/NW-11.md` S13, ditambah: pintasan proyektor (mati di tampilan biasa, di daftar tab, dan pada tombol), ketepatan timer dengan jam palsu (jeda, lanjut, ulang, tab tersembunyi 3 menit), tepat tiga pengumuman timer, pemulihan segmen dan timer setelah muat ulang dan setelah membuka halaman siswa (P1), timer kegiatan 10/4/2 menit, *ice breaking* proyektor 14 pernyataan tanpa penyimpanan, roda giliran (satu pengumuman, fokus tetap, gerak dikurangi), ketujuh panel muat tanpa gulir di tampilan proyektor 1280 × 720 dan 1920 × 1080, pita Mode kelas sejajar isi di Mulai (1440 dan 390 px), predikat sikap, galat kalkulator setelah interaksi (`aria-invalid`), pengumuman hasil kalkulator sekali, halaman penilaian tidak menulis penyimpanan, lembar cetak (teks kasus sama dengan `kasus-n.html`, tabel kunci sama dengan `kuis.json`, hanya lembar yang tampil saat dicetak, `afterprint` membersihkan), teks `[MODUL]` lembar cetak sama dengan 02 §5.12 dan §6.4, tampilan tanpa JavaScript, target sentuh ≥ 44 px (320, 360, 1024 px, layar sentuh), dan axe tema terang dan gelap (biasa, proyektor dengan jawaban terungkap, Inti 4; kalkulator terisi dan bergalat). Sejak NW-11 uji pola C juga mencakup `guru.html` dan `guru-penilaian.html`; `renungkan.spec.mjs` memuat uji catatan masalah no. 29 (gema tanpa titik ganda).

## 4. Skenario uji penerimaan

Format: **Diberikan** keadaan awal → **Ketika** tindakan → **Maka** hasil. Skenario bertanda 🤖 diotomasi dengan Playwright.

### 4.1 Global

- **UJ-G1** 🤖 Diberikan halaman mana pun → Ketika menekan `Tab` pertama kali lalu `Enter` → Maka fokus berada di `<h1>` halaman.
- **UJ-G2** 🤖 Diberikan layar sempit → Ketika membuka Menu lalu menekan `Esc` → Maka laci tertutup dan fokus kembali ke tombol Menu.
- **UJ-G3** 🤖 Diberikan stasiun 3 → Ketika memilih *Berikutnya* → Maka `uji.html` terbuka dan penanda menunjukkan "Stasiun 4 dari 6".
- **UJ-G4** 🤖 Diberikan tema sistem gelap → Ketika halaman dimuat → Maka token gelap terpakai tanpa kedip tema terang.
- **UJ-G5** 🤖 Diberikan progres tersimpan → Ketika memilih *Hapus data di perangkat ini* lalu *Hapus data* → Maka kunci `neraca-warga:v1` hilang dan Beranda menyapa lagi dengan kartu pertama N-BER-01, tanpa tawaran *Lanjutkan* (sejak GT-01; tombol *Mulai Belajar* sudah dihapus).
- **UJ-G6** 🤖 Diberikan `localStorage` diblokir → Ketika mengisi LKPD → Maka pesan "Jawaban tidak dapat disimpan…" muncul sekali dan fitur tetap berjalan.

### 4.2 Mulai

- **UJ-M1** 🤖 Ketika memilih perasaan mana pun → Maka respons tampil dan **tidak ada perubahan** pada `localStorage`.
- **UJ-M2** 🤖 Diberikan permainan dimulai → Maka urutan tombol (kiri ke kanan) adalah Kewajiban, Keduanya, Hak.
- **UJ-M3** 🤖 Ketika menjawab 14 pernyataan hanya dengan keyboard → Maka skor akhir tampil, neraca dalam keadaan seimbang, dan lencana *Siap Belajar* didapat.
- **UJ-M4** 🤖 Ketika menjawab HK-04 dengan "Hak" → Maka umpan balik menyebut "Keduanya" dan Pasal 27 ayat (3).
- **UJ-M5** 🤖 Diberikan gerak berkurang → Ketika menjawab → Maka kartu berganti tanpa meluncur dan token muncul tanpa jatuh (diotomasi di NW-06: tidak ada transisi `translate`/`rotate`/`scale` yang berjalan).
- **UJ-M6** 🤖 Ketika kartu pemantik N-MUL-06 s.d. N-MUL-08 tampil → Maka kolom *Catatanmu (opsional)* muncul bersamanya, tersimpan di perangkat dan pulih setelah dimuat ulang (tidak disimpan di Mode kelas); daftar misi HTML hanya tampil tanpa JavaScript (NW-06).
- **UJ-S1 (NW-06)** 🤖 Ketika kartu penutup N-MUL-09 atau N-AMT-12 dijawab → Maka status stasiun di Beranda menjadi *Selesai*; di Mode kelas status tidak berubah.
- **UJ-S2 (NW-06)** 🤖 Ketika memilih *Ulangi percakapan* di Mulai atau Amati → Maka wajah dan grafik kembali bertanya dan permainan tetap bisa dimainkan.

Catatan: UJ-S1 dan UJ-S2 di atas adalah kode NW-06 (`docs/spek/NW-06.md` S9) dan berbeda dari UJ-S1 dan UJ-S2 Selidiki di §4.5.

### 4.3 Amati

- **UJ-A1** 🤖 Ketika tebakan 600 lalu *Lihat kenyataannya* → Maka pesan "Tebakanmu sangat dekat!…" muncul. Tebakan 300 → pesan "Kenyataannya lebih banyak…". Tebakan 900 → pesan "Tebakanmu lebih tinggi…".
- **UJ-A2** 🤖 Ketika halaman Amati dimuat → Maka tidak ada permintaan ke `youtube-nocookie.com` atau `ytimg.com` sampai tombol putar diketuk.
- **UJ-A3** 🤖 Diberikan luring → Maka tombol putar diganti pesan luring dan ringkasan video tetap terbaca; N-AMT-04 memakai tanggapan luring.
- **UJ-A4** 🤖 Ketika memilih dua *chip* dan menulis tanggapan lalu memuat ulang → Maka pilihan dan teks pulih, termasuk teks *Lainnya (tulis sendiri)* (NW-06).
- **UJ-A5** 🤖 Ketika menebak B sebelum video lalu menjawab B di N-AMT-05 → Maka Nara menyebut tebakan sebelum menonton juga tepat; A lalu B → "Jawabanmu berubah".
- **UJ-A6** 🤖 Ketika N-AMT-10 dijawab → Maka grafik PISA terbuka dengan tujuh nilai tertulis yang berjumlah 100%.

Catatan UJ-A1: penggeser melangkah 10, jadi batas rentang 591 dan 691 di naskah diuji lewat nilai yang bisa dipilih siswa (590, 600, 690, 700, 0, 1000).

### 4.4 Ruang Baca dan glosarium

- **UJ-R1** 🤖 Ketika mengetik "hak" di pencarian glosarium → Maka hanya istilah yang mengandung "hak" yang tampil dan jumlahnya diumumkan sekali.
- **UJ-R2** 🤖 Ketika mengaktifkan istilah bertitik dengan `Enter` → Maka definisi tampil; `Esc` menutupnya dan fokus kembali ke istilah.
- **UJ-R3** 🤖 Pasangan Seimbang: keliru dua kali pada PS-1 → Maka petunjuk muncul; 7 pasangan tepat → pesan selesai (diotomasi di NW-07).
- **UJ-R4** 🤖 Peta Pasal: mengetik "28J" → hanya Pasal 28J yang tampil; membukanya → dialog menampilkan "Kewajiban menghormati HAM orang lain…".
- **UJ-R5** 🤖 Siapa yang Menangani?: SM-06 dijawab "Peradilan Tata Usaha Negara" → umpan balik benar dengan alasan.
- **UJ-R6** 🤖 *Tandai sudah dibaca* pada 4 bagian → lencana *Penjelajah Pasal* didapat dan hub menunjukkan 4/4.
- **UJ-R7 (NW-07)** 🤖 Keenam jangkar kartu tanpa `data-nanti`; N-RB2-06 dan N-RB4-05 baru muncul setelah `nw:selesai` permainan.
- **UJ-R8 (NW-07)** 🤖 Tebak Pasal tiga soal dengan jumlah tepat; judul *Peta Pasal* tersembunyi sebelum kartu dicapai; tombol *Lanjut* di bawah peta dan fokus ke N-RB3-06.
- **UJ-R9 (NW-07)** 🤖 Kartu Masalah: empat lipatan tertutup, isi sama dengan butir modul, tautan LKPD; Pohon Peradilan: empat lingkungan terlihat, cabang jenjang dibuka dengan keyboard.
- **UJ-R10 (NW-07)** 🤖 Pasangan Seimbang, Peta Pasal, dan *Siapa* dengan keyboard saja; fokus tidak hilang.
- **UJ-R11 (NW-07)** 🤖 Mode kelas tidak menyimpan `ruangBaca`; tanpa JavaScript tabel dan lipatan tetap ada; gerak dikurangi tanpa gerak spasial.

### 4.5 Selidiki (LKPD)

- **UJ-S1** 🤖 Diberikan `kasus-3.html` → Maka L2 menampilkan isian tambahan "Hak yang ingin dipenuhi siswa dan orang tua".
- **UJ-S2** 🤖 Ketika mengisi nama anggota di L0, mengisi L2, lalu memuat ulang → Maka L2 pulih dan **nama anggota kosong**; `localStorage` tidak memuat nama tersebut.
- **UJ-S3** 🤖 Ketika menekan *Butuh petunjuk?* tiga kali di L4 → Maka tiga petunjuk muncul berurutan dengan penghitung 1/3, 2/3, 3/3.
- **UJ-S4** 🤖 Ketika hanya satu upaya diisi lalu menekan *Lanjut* → Maka pesan minimal dua upaya muncul, terhubung dengan `aria-describedby`, dan fokus ke kolom yang bermasalah.
- **UJ-S5** 🤖 Ketika berpindah langkah → Maka fokus berada di judul langkah baru.
- **UJ-S6** 🤖 Ringkasan dicetak ke PDF (Playwright `page.pdf`) → Maka muat dalam A4, navigasi dan tombol tidak ikut tercetak.
- **UJ-S7** 🤖 Tombol *Salin teks* → teks ringkasan masuk *clipboard* dan umpan balik "Disalin!" dibacakan (isi *clipboard* diperiksa di Chromium; Firefox dan WebKit memeriksa umpan baliknya).

### 4.6 Uji (kuis)

Semua skenario di bawah ini diotomasi di `tests/uji/kuis.spec.mjs` (NW-09). UJ-U1, UJ-U2, dan UJ-U5 juga berjalan di Firefox dan WebKit.

- **UJ-U1** 🤖 Menjawab sesuai kunci (C, A, D, B, C, A, D, B, A, C) → Maka nilai 100, TP 1 = 100, TP 2 = 100.
- **UJ-U2** 🤖 Menjawab benar hanya nomor 1–5 → Maka nilai 50, TP 1 = 100, TP 2 = 0, rekomendasi menampilkan bagian Ruang Baca 2 dan 4 tanpa duplikat.
- **UJ-U3** 🤖 Halaman hasil tidak memuat kata "KKTP" sebagai label capaian siswa.
- **UJ-U4** 🤖 Riwayat setelah 6 kali percobaan hanya menyimpan 5 entri terakhir.
- **UJ-U5** 🤖 Diberikan 3 soal belum tepat → Ketika memilih *Ulangi yang belum tepat* → Maka hanya 3 soal itu yang muncul, hasil ulangan tampil terpisah, dan nilai terbaik serta riwayat tidak berubah.

### 4.7 Renungkan dan Berkarya

Semua skenario di bawah ini diotomasi di `tests/uji/renungkan.spec.mjs` dan `tests/uji/berkarya.spec.mjs` (NW-10). UJ-N1, UJ-N3, UJ-N4, UJ-K2, UJ-K2b, UJ-D8, UJ-D10, dan UJ-V juga berjalan di Firefox dan WebKit (`@lintas`).

- **UJ-N1** 🤖 Ketika halaman dimuat → Maka lingkaran napas diam; setelah *Mulai*, fase berganti 4 dtk → 2 dtk → 6 dtk; *Jeda* menghentikan hitungan.
- **UJ-N2** 🤖 Diberikan gerak berkurang → Maka lingkaran tidak berubah ukuran; aba-aba dan hitung mundur tetap berjalan.
- **UJ-N3** 🤖 Refleksi a–d terisi lalu dimuat ulang → isian pulih; lencana *Perenung Bijak* didapat.
- **UJ-N4** 🤖 Diberikan tebakan, satu LKPD, dan kuis sudah dikerjakan → Maka rekap perjalanan menampilkan tebakan dan angka 641, kasus yang diselidiki, dan nilai latihan; Diberikan data kosong → Maka baris rekap yang datanya tidak ada tidak tampil.
- **UJ-K1** 🤖 Tombol salin BD-1 → *clipboard* berisi teks BD-1 persis dan tombol tetap dapat difokus.

### 4.8 Mode Guru

- **UJ-T1** 🤖 Daftar segmen menampilkan durasi 15, 10, 5, 25, 35, 10, 20 menit (total 120).
- **UJ-T2** 🤖 Pada tampilan proyektor, `Spasi` memulai/menjeda timer, `→` pindah ke segmen berikutnya, `Esc` keluar; pintasan tidak aktif ketika fokus di kolom isian, tombol, atau daftar tab, dan tidak aktif di tampilan biasa (NW-11 P10).
- **UJ-T3** 🤖 Kalkulator nilai TP menghasilkan:

| Kasus | Benar 1–5 | Benar 6–10 | Ind. 1 | Ind. 2 | Ind. 3 | Nilai TP 1 → kategori | Nilai TP 2 → kategori | Pengayaan? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 4 | 5 | 3 | 3 | 4 | 78 → sudah mencapai | 100 → pengayaan/tantangan | Ya |
| B | 3 | 2 | 2 | 1 | 2 | 53 (52,5 dibulatkan ke atas) → remedial bagian yang diperlukan | 43 → remedial bagian yang diperlukan | Tidak |
| C | 1 | 2 | 1 | 1 | 1 | 22 → remedial seluruh bagian | 35 → remedial seluruh bagian | Tidak |
| D | 3 | 3 | 3 | 3 | 3 | 65 → remedial bagian yang diperlukan | 65 → remedial bagian yang diperlukan | Tidak |
| E | 4 | 4 | 2 | 1 | 4 | 66 (65,83) → sudah mencapai | 87 (86,67) → pengayaan/tantangan | Ya |
| F | 1 | 0 | 4 | 3 | 1 | 43 (42,5 dibulatkan ke atas) → remedial bagian yang diperlukan | 8 → remedial seluruh bagian | Tidak |
| G | 5 | 3 | 4 | 4 | 1 | 100 → pengayaan/tantangan | 48 → remedial bagian yang diperlukan | Tidak (TP 2 belum tercapai) |

- **UJ-T4** 🤖 Setelah memakai kalkulator dan memuat ulang → tidak ada data kalkulator di `localStorage`.
- **UJ-T5** 🤖 Rambu jawaban hanya menampilkan butir berstatus `disetujui`.
- **UJ-T6** 🤖 Cetak LKPD kosong 1–4 dan soal (tanpa kunci/dengan kunci) rapi di A4. Isi lembar dan tampilan cetak diotomasi (NW-11); kerapian di kertas dilihat dari contoh PDF di laporan uji.

Semua skenario 4.8 diotomasi di `tests/uji/guru.spec.mjs` dan `tests/uji/guru-penilaian.spec.mjs` (NW-11). UJ-T1 s.d. UJ-T4 dan UJ-D10 juga berjalan di Firefox dan WebKit (`@lintas`).

### 4.9 PWA dan luring

- **UJ-P1** 🤖 Setelah satu kunjungan ke Beranda, mode luring → semua 22 halaman dapat dibuka dari *cache*.
- **UJ-P2** 🤖 Halaman yang belum pernah di-*cache* saat luring → `offline.html` tampil.
- **UJ-P3** 🤖 Versi SW dinaikkan → notifikasi "Versi baru tersedia" muncul; *Muat ulang* memuat versi baru.
- **UJ-P4** Di Android (D4), tombol *Pasang di perangkat* muncul dan aplikasi terpasang; di peramban tanpa dukungan, tombol tidak tampil.

### 4.10 Dua arah (percakapan Nara)

- **UJ-D1** 🤖 Diberikan halaman siswa mana pun (Beranda, enam stasiun, Ruang Baca, LKPD) pada layar 360×740 → Ketika halaman dimuat → Maka kartu Nara berisi pertanyaan terlihat di layar pertama, tanpa *pop-up*. Di halaman pola C (GT-03) yang diukur gelembung Nara pertama: tepi atasnya ≤ 380 px dan gelembungnya utuh di atas bilah bawah (`tests/uji/tampilan.spec.mjs`); di halaman lain tepi bawah pembuka ≤ 300 px seperti sebelumnya.
- **UJ-D2** 🤖 Ketika menjawab N-MUL-07 dengan setiap pilihan secara bergantian (memakai *Ulangi percakapan*) → Maka tampil tiga tanggapan berbeda sesuai naskah, dan kutipan modul tampil persis.
- **UJ-D3** 🤖 Diberikan kunjungan pertama ke `baca-permasalahan.html` → Maka butir a–d belum tampil; Ketika menjawab N-RB1-01 → Maka `rb1-p0` dan `rb1-pa` terbuka dan fokus berada di gelembung tanggapan.
- **UJ-D4** 🤖 Ketika menekan *Tampilkan semua teks* → Maka semua potongan terbuka dan kartu tetap dapat dijawab; Diberikan tautan `baca-ham.html#peta-pasal` → Maka semua teks langsung terbuka dan Peta Pasal terlihat.
- **UJ-D5** 🤖 Diberikan tebakan 400 di Amati → Ketika sampai di N-RB1-05 → Maka tanggapan menyebut "400"; Diberikan data sudah dihapus → Maka teks cadangan tampil dan tidak ada `{…}` mentah di halaman.
- **UJ-D6** 🤖 Ketika menjawab N-MUL-01 dan N-MUL-05 dengan pilihan apa pun → Maka `localStorage` tidak memuat jawaban itu; N-MUL-05 punya pilihan *Tidak ingin menjawab* dan tautan *Butuh bantuan?*.
- **UJ-D7** 🤖 Di LKPD L4: tanpa pasal → tanggapan "Kalian belum memilih pasal…"; satu pasal hak → petunjuk pasal kewajiban; Pasal 28G + 28J dengan alasan → "Mantap!…". Kalimat "Aku hanya memeriksa kelengkapan…" tampil satu kali per LKPD, dan siswa tetap bisa melanjutkan di setiap keadaan.
- **UJ-D8** 🤖 Dengan keyboard saja, semua kartu di `mulai.html` dapat dijawab memakai `Tab`, `Enter`, dan `Spasi`; fokus tidak hilang setelah kontrol diganti gelembung jawaban; *live region* tidak memuat ucapan Nara.
- **UJ-D9** 🤖 Diberikan gerak berkurang → Maka indikator berpikir tidak tampil, lengan Nara tidak berputar, dan pose akhir sesuai nilai jawaban.
- **UJ-D10** 🤖 Diberikan Mode kelas aktif → Maka kartu isian menampilkan tombol *Ungkap*, N-MUL-05 tampil tanpa pilihan jawaban, pita "Mode kelas aktif" terlihat, dan tidak ada jawaban percakapan yang tersimpan.

### 4.11 Privasi

- **UJ-V1** 🤖 Selama alur lengkap (Mulai → Berkarya), daftar kunci `localStorage` hanya `neraca-warga:v1`, dan isinya tidak memuat nama yang diketik di L0.
- **UJ-V2** 🤖 Tidak ada cookie yang dibuat (`document.cookie === ""`).
- **UJ-V3** 🤖 CSP aktif: menyuntikkan `<script>` *inline* lewat konsol di halaman uji gagal dieksekusi (pelanggaran CSP tercatat).
- **UJ-V4** 🤖 Setelah alur lengkap, objek `percakapan` di `localStorage` hanya memuat daftar kartu selesai dan variabel dari daftar terizinkan (02 §15.1).

## 5. Uji aksesibilitas manual (agen, setiap fitur)

- [ ] Seluruh alur fitur bisa diselesaikan hanya dengan keyboard; urutan fokus logis; fokus tidak terjebak.
- [ ] Cincin fokus terlihat jelas di tema terang dan gelap.
- [ ] Pembaca layar (NVDA + Firefox atau TalkBack + Chrome): nama, peran, dan keadaan kontrol terbaca; pengumuman hasil tidak berulang.
- [ ] Zoom 200% dan lebar 320 px: tidak ada konten terpotong.
- [ ] *Forced colors*: kartu, tombol, kolom, dan fokus tetap terlihat.
- [ ] Gerak berkurang: tidak ada gerak spasial; keadaan akhir benar.
- [ ] Tidak ada informasi yang hanya disampaikan lewat warna.
- [ ] Target sentuh ≥ 44 px pada emulasi layar sentuh.
- [ ] Kartu percakapan: pembaca layar membacakan "Nara:" lalu tanggapan setelah menjawab; pilihan terbaca sebagai tombol dalam grup yang diberi nama oleh pertanyaan; tidak ada ucapan yang terbaca dua kali.

## 6. Verifikasi konten oleh YAN

1. Agen jalur B menyiapkan `docs/laporan/verifikasi-konten.md`: tabel butir `[DRAF]`, `[VERIFIKASI-PASAL]`, dan `[DIISI-YAN]` dengan kolom *Lokasi*, *Isi usulan*, *Keputusan YAN* (Setuju / Ubah / Hapus), dan *Catatan*.
2. YAN mengisi keputusan, termasuk **ringkasan video** dan identitas di halaman Tentang.
3. Agen menerapkan keputusan dan mengubah status butir menjadi `disetujui`.
4. Sebelum rilis v1.0, YAN memeriksa Checklist Keselarasan (02 §14) langsung di situs (bukan di dokumen).

## 7. Uji coba kelas terbatas (kepraktisan)

- **Waktu:** setelah v0.8, satu sesi 40–80 menit.
- **Peserta:** 5–10 siswa kelas IX dengan perangkat beragam, ditambah satu guru atau YAN sebagai pengamat.
- **Tugas:** Mulai → Amati → satu LKPD berkelompok → Uji → Renungkan.
- **Amati dan catat:** waktu menyelesaikan LKPD, hambatan teknis, bagian yang membingungkan, interaksi yang paling disukai, apakah siswa membaca tanggapan Nara atau melewatinya, dan seberapa sering *Tampilkan semua teks* dipakai.
- **Angket respons siswa** `[DRAF]` (skala 1 = sangat tidak setuju … 4 = sangat setuju):
  1. Tampilan situs ini menarik.
  2. Tulisan di situs ini mudah dibaca.
  3. Aku tahu apa yang harus kulakukan di setiap halaman.
  4. Permainan dan kuis membantuku memahami hak dan kewajiban.
  5. Petunjuk LKPD membantuku menganalisis kasus.
  6. Situs ini berjalan lancar di perangkatku.
  7. Umpan balik setelah menjawab membantuku belajar.
  8. Aku merasa nyaman belajar topik perundungan dengan situs ini.
  9. Aku ingin memakai situs seperti ini lagi.
  10. Aku bisa menjelaskan mengapa hak dan kewajiban harus seimbang.
  11. Pertanyaan Nara membuatku ikut berpikir, bukan sekadar membaca.
  12. Tanggapan Nara sesuai dengan jawaban yang kupilih.
- **Analisis:** rata-rata per butir dan keseluruhan. Target keseluruhan ≥ 3,0, dan rata-rata butir 11–12 ≥ 3,0 (indikator G-9). Butir dengan rata-rata < 2,5 menjadi prioritas perbaikan di NW-12.
- **Etika:** tanpa nama pada angket; siswa boleh tidak ikut; tidak ada pertanyaan tentang pengalaman pribadi perundungan.

## 8. Format laporan uji (`docs/laporan/NW-xx-uji.md`)

```markdown
# Laporan Uji NW-xx — {nama fitur}
Tanggal: … · Versi: … · Penguji: agen jalur …

## Ringkasan
Lulus/Tidak lulus, satu paragraf dalam bahasa sederhana.

## Hasil otomatis
| Kode | Hasil | Catatan |
(AU-01 … AU-12 yang relevan)

## Skenario penerimaan
| Kode | Hasil | Bukti (nama berkas tangkapan layar) |

## Uji manual aksesibilitas
Ceklis §5 dengan catatan.

## Masalah yang ditemukan
| No | Uraian | Tingkat | Status |

## Modern Web Guidance
- **`id-panduan`**: pilihan penting dan jebakan yang dicegah ("kutipan pendek aturan").
```

## 9. Kriteria lulus rilis 1.0

- [ ] Semua AU-01 s.d. AU-09, AU-11, dan AU-12 lulus; AU-10 ≥ 90 untuk halaman kunci.
- [ ] Semua skenario UJ bertanda 🤖 lulus di Chromium; UJ-G1–G3, UJ-S2, UJ-U1, UJ-D3, dan UJ-D8 juga lulus di Firefox dan WebKit.
- [ ] Uji perangkat D4 dan D6 lulus tanpa hambatan berat.
- [ ] Uji kelas: rata-rata angket ≥ 3,0; ≥ 80% siswa menyelesaikan satu LKPD tanpa bantuan teknis.
- [ ] Semua butir verifikasi konten diputuskan YAN; Checklist Keselarasan lengkap.
- [ ] YAN menyetujui rilis di `docs/laporan/rilis-1.0.md`.
