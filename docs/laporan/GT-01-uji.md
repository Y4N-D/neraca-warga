# Laporan Uji GT-01: Gaya tampilan halaman depan, kepala, dan Beranda

Tanggal: 9 Desember 2026 (perbaikan CI kedua 10 Desember 2026) · Versi situs: 0.1.0 · Penguji: agen Jalur A, B, dan C (satu sesi, izin YAN) · Acuan: `docs/spek/GT-01.md` (Rencana R1–R10, Spesifikasi S1–S15, Catatan Bangun 1–20) · Dasar: `main` *commit* `21ab405`

## Ringkasan

**Lulus** untuk semua kriteria terima yang dapat diuji di laptop. Uji lintas peramban di Firefox dan WebKit berjalan otomatis di GitHub Actions setelah *push*.

Alamat utama situs kini membuka **halaman depan** yang bersih, tanpa kepala. Isinya:

- judul dan pengantar;
- tombol *Masuk ke materi* dan *Pilih permainan*;
- delapan warga yang berjalan dengan balon hak → kewajiban (PS-1 s.d. PS-7);
- tombol jeda yang selalu terlihat di layar pertama.

*Masuk ke materi* membawa siswa ke **Beranda** dengan peralihan yang halus. Perubahan di Beranda dan kepala:

- kepala selalu menempel di atas, dengan garis tiga warna dan pil *Saya guru*;
- judul *Jalur Belajar* kapital di tengah;
- kartu stasiun memudar masuk dalam 1,2 detik;
- tombol Ruang Baca dan Glosarium berwarna hijau;
- judul memakai huruf League Spartan;
- tombol *Mulai Belajar* diganti ajakan gulir.

Isi materi tidak berubah, kecuali teks yang sudah disetujui YAN di Gerbang 1 dan 2.

Semua pemeriksaan statis lulus. Sebanyak 358 uji Playwright lulus di Chrome dan 358 di Edge yang terpasang di laptop, tanpa pengulangan (putaran setelah Catatan Bangun 20).

**Hasil GitHub Actions setelah *push* pertama** (*commit* `438f22e`): 475 dari 476 uji lulus. Firefox dan WebKit lulus semua, termasuk uji `#jalur` yang baru. Satu uji Chromium gagal: di lebar 768 px kepala menjadi dua baris. Penyebabnya, isi kepala di lebar itu pas tanpa sisa ruang (0,19 px), sedangkan Chromium di Linux menggambar teks sedikit lebih lebar daripada Windows. Kini jarak antarbutir kepala di lebar tablet (640–895 px) dirapatkan, sehingga ada sisa ruang ±40 px. Ujinya juga diperkuat agar masalah seperti ini sudah gagal di laptop (Catatan Bangun 19). Setelah *push* perbaikan itu (*commit* `3daf7dc`, Periksa #17), semua uji lulus.

**Hasil GitHub Actions setelah *push* GT-02** (*commit* `7215915`, Periksa #18, 10 Desember 2026): 477 dari 478 uji lulus. Uji Beranda `#jalur` gagal di WebKit: judul *Jalur Belajar* terdorong ke 316,9 px. Padahal uji itu lulus di Periksa #17, dan tidak ada berkas situs yang berubah. Penyebabnya, WebKit 27 mendukung penahan gulir bawaan sehingga cadangan `jagaJangkar()` tidak berjalan, sedangkan penahan WebKit kadang tidak menahan. Kini penjaga itu berjalan di semua peramban, kecuali saat halaman dimuat ulang atau dibuka lewat Kembali/Maju. Ada juga dua uji baru (Catatan Bangun 20). Hasil GitHub Actions setelah *push* perbaikan ini belum ada.

Selama Bangun ditemukan beberapa masalah, termasuk empat yang sudah ada sebelum GT-01. Semuanya diperbaiki, kecuali tiga yang diterima dan dua yang dicatat untuk NW-12 (lihat *Masalah yang ditemukan*). Yang paling terasa bagi siswa:

- judul *Jalur Belajar* sempat terdorong ke bawah di HP saat Beranda dibuka dari tautan *Jalur Belajar*;
- label pil *Saya guru* tidak terbaca di mode kontras tinggi Windows.

Lingkungan uji:

| Alat | Versi |
| --- | --- |
| Node | 24.16.0 (sama dengan CI) |
| Playwright | 1.63.0 |
| Chrome | 158.0.8127.108 |
| Edge | 158.0.4370.61 |
| axe-core | 4.14.1 |
| html-validate | 11.25.0 |

Server uji: `tests/server-uji.mjs` di `/neraca-warga/`.

Peramban unduhan Playwright tidak dipasang di laptop YAN. Karena itu uji lokal memakai Chrome dan Edge yang sudah ada, lewat konfigurasi di folder kerja `.kerja/` (diabaikan git). Python untuk pemeriksa huruf berada di lingkungan terpisah `.kerja/venv-huruf` (G2-1).

## Hasil otomatis

| Kode | Hasil | Catatan |
| --- | --- | --- |
| AU-01 | ✓ Lulus | `html-validate`, 22 halaman, 0 galat |
| AU-02 | ✓ Lulus | 22 halaman, kerangka konsisten. Pil *Saya guru* menjadi butir terakhir menu kepala. *Preload* League Spartan hanya di `index.html`. Semua tautan Beranda `index.html#materi`. `TODO-YAN`: 0 |
| AU-03 | ✓ Lulus | 13 berkas data, 69 butir berstatus, 0 temuan |
| AU-04 | ✓ Lulus | 160 elemen HTML dan 280 medan JSON ditemukan di teks modul; 3 pengecualian terpakai; 0 temuan |
| AU-05, AU-08 | ✓ Lulus | 22 halaman tanpa galat konsol, permintaan gagal, atau permintaan ke luar situs (Chrome dan Edge; Firefox dan WebKit di CI) |
| AU-06 | ✓ Lulus | axe pada 22 halaman × 2 tema, ditambah pemeriksaan GT-01: halaman depan, Beranda (`#materi`), laci terbuka, panel permainan terbuka, dan gambar diam saat gerak dikurangi, masing-masing di tema terang dan gelap. 0 pelanggaran *serious/critical*. Pemeriksa kini menunggu jaringan tenang sebelum axe (Catatan Bangun 14) |
| AU-07 | ✓ Lulus | Tanpa gulir mendatar di 320 px, termasuk `index.html`. Bagian GT-01 juga lulus pada gabungan 320 px dan teks 200 % (Catatan Bangun 11) |
| AU-11 | ✓ Lulus | 13 naskah, 76 kartu, 6 halaman berkartu, 0 temuan. Catatan gaya (tidak menggagalkan) pada N-MUL-04, N-MUL-08, N-AMT-11, N-RB1-01, dan N-REN-02, sama seperti sebelum GT-01 |
| AU-12 | ✓ Lulus | 6 halaman berkartu, 0 temuan. Panel permainan dipindah agar teksnya tidak terhitung sebagai narasi setelah N-BER-02 (Catatan Bangun 8) |
| ASET | ✓ Lulus | A-01: 24 berkas di bawah batas. A-03: 18 SVG, termasuk `kerumunan.svg` dengan aturan SVG bersih. A-04: 17 pasangan warna ≥ 3 : 1 (terendah 3,07). A-07: 2 berkas WOFF2. A-08: `OFL-league-spartan.txt` utuh |
| HURUF | ✓ Lulus | A-06: 49 berkas diperiksa. Semua karakter judul `index.html` (50 karakter) ada di League Spartan. 18.224 + 10.932 = 29.156 byte (batas 90 KB) |
| AU-09, AU-10 | Tidak berlaku | Mulai NW-12. Anggaran diukur dengan alat kerja (bagian berikut) |

Jumlah uji Playwright (`--retries=0`):

| Peramban | Berkas uji | Jumlah | Hasil |
| --- | --- | --- | --- |
| Chrome 158 (terpasang) | `aksesibilitas` 72, `asap` 23, `global` 40, `glosarium` 5, `inti` 12, `percakapan` 19, `progres` 11, `ruang-baca` 17, `sambut` 58 (baru), `tampilan` 101 | 358 | ✓ semua lulus |
| Edge 158 (terpasang) | Sama | 358 | ✓ semua lulus |
| GitHub Actions: Chromium, Firefox, dan WebKit unduhan Playwright | Semua uji di Chromium; 61 uji `@lintas` di Firefox dan di WebKit | 480 | *Push* pertama (`438f22e`): 475 dari 476 lulus. Perbaikan pertama (`3daf7dc`, Periksa #17): lulus. *Push* GT-02 (`7215915`, Periksa #18): 477 dari 478 lulus (lihat *Ringkasan*). Setelah *push* perbaikan kedua: belum ada hasil |

Putaran lengkap terakhir dijalankan setelah semua perbaikan. Pada putaran pertama, satu uji axe gagal: `baca-ham.html` di tema terang, saat tombol pilihan masih memudar masuk. Masalah ini sudah ada sebelum GT-01. Setelah pemeriksa menunggu jaringan tenang, 12 ulangan uji itu lulus.

Uji `@lintas` Beranda `#jalur` lulus di Firefox dan WebKit setelah *push* `438f22e` dan `3daf7dc`, tetapi gagal di WebKit di Periksa #18 (Catatan Bangun 20). Bila GitHub Actions gagal lagi setelah *push* perbaikan, mohon tempel pesannya.

## Anggaran kinerja (04 §13)

Diukur di Chrome dengan `.kerja/alat/ukur-berat.mjs` (semua berkas yang dimuat, gzip) dan `.kerja/alat/ukur-cls2.mjs`/`ukur-cls3.mjs` (CPU 4× lebih lambat, jaringan 4G).

| Ukuran | Hasil | Batas |
| --- | --- | --- |
| JS halaman depan (`index.html`) | 29,6 KB | 40 KB |
| JS Beranda (`index.html#materi`) | 36,0 KB | 40 KB |
| Seluruh halaman depan / Beranda | 96,2 KB / 99,5 KB | 250 KB |
| HTML `index.html` | 14,3 KB (3,5 KB gzip) | 30 KB |
| `utama.css` | 23,6 KB gzip | 25 KB |
| Huruf | 29,2 KB | 90 KB |
| `kerumunan.svg` | 21,9 KB (3,2 KB gzip) | 30 KB |
| CLS Beranda dibuka langsung (`#materi`) | 0 di 360 × 740, 390 × 844, 1366 × 768, 1440 × 900 | 0,1 |
| CLS setelah *Masuk ke materi* diketuk | 0 di keempat ukuran | 0,1 |
| CLS Beranda dibuka ke `#jalur` | 0 di HP; 0,018–0,021 di laptop (sebelum GT-01: 0,45–0,50 di HP, 0,20–0,23 di laptop) | 0,1 |

## Skenario penerimaan

Kriteria terima 05 (GT-01), dilengkapi rencana uji R8 dan S12. Uji yang disebut ada di `tests/uji/sambut.spec.mjs`, kecuali bila disebut lain.

| Kriteria | Hasil | Bukti |
| --- | --- | --- |
| `npm run periksa` lulus | ✓ AU-01 s.d. AU-12 yang ada | Bagian *Hasil otomatis* |
| Uji `sambut.spec.mjs` dan uji lama lulus | ✓ 358 di Chrome, 358 di Edge | Bagian *Hasil otomatis* |
| axe: halaman depan, panel terbuka, gambar diam, Beranda; tema terang dan gelap | ✓ 0 pelanggaran *serious/critical* | `aksesibilitas.spec.mjs` (axe `index.html`, `index.html#materi`, laci, kelompok GT-01) |
| Halaman depan | ✓ Kepala tersembunyi dan tidak bisa difokus. Judul, pengantar, dan dua tombol tampil. Panggung `aria-hidden`. Urutan Tab: *Lewati* → jeda → *Masuk ke materi* → *Pilih permainan* → kaki | "halaman depan"; `gt01-akhir-1-depan-*` |
| Masuk ke materi | ✓ Klik dan `Enter` → `#materi`, kepala tampil, fokus di judul, N-BER-01 tampil, Jalur Belajar ada; *Kembali* → halaman depan. Juga tanpa *View Transitions* (cadangan), saat gerak dikurangi, dan saat *Kembali* ditekan dua kali cepat | "masuk ke materi" (5 uji); `gt01-akhir-2-beranda-*` |
| Skrip per tampilan | ✓ Halaman depan memuat kerumunan; mesin percakapan baru dimuat saat *Masuk ke materi* disorot. Beranda yang dibuka langsung tidak memuat `sambut.js` dan kerumunan | "skrip dimuat sesuai tampilan" (2 uji) |
| Tanpa JavaScript | ✓ Halaman depan tanpa kerumunan; *Masuk ke materi* dan `index.html#jalur` menampilkan Beranda; `#judul` tetap halaman depan; panel memakai Popover bawaan | "tanpa JavaScript" (3 uji) |
| Panel permainan | ✓ Dibuka dengan klik dan keyboard; dua tautan beralamat benar; `Esc` dan *Tutup* menutup dan mengembalikan fokus; ditutup saat pindah ke Beranda; jalur polifil | "panel permainan" (4 uji); `gt01-akhir-4-panel-*` |
| Tombol jeda | ✓ Terlihat utuh di layar pertama 320 × 700, 390 × 844, dan 1440 × 900. Menjeda semua gerak panggung dan sorotan judul; label dan ikon berganti. Gerak juga berhenti saat tab tersembunyi atau panggung di luar layar | "tombol jeda" (5 uji) |
| Gerak dikurangi | ✓ Tidak ada animasi berjalan; tombol jeda tersembunyi; gambar diam berisi PS-2 | `gt01-akhir-5-diam-*` |
| Isi balon | ✓ Urutan dan teks sama persis dengan `pasangan.json`; label *Hak* dan *Kewajiban* | "isi balon" |
| Tema | ✓ Warna tokoh dan balon berubah tanpa memuat ulang | "mengganti tema" |
| Halaman lain | ✓ Semua tautan Beranda di 21 halaman lain, termasuk `404.html` dan `offline.html`, → `index.html#materi` | AU-02 |
| Tanpa gulir mendatar di 320 px | ✓ | AU-07; "huruf judul" (320 px dengan teks 200 %) |
| Target sentuh ≥ 44 px | ✓ `index.html` dan `index.html#materi` di lebar 360 dan 1024 dengan layar sentuh, termasuk tombol jeda, kedua tombol halaman depan, ajakan gulir, pil, dan tombol hijau | `tampilan.spec.mjs` |
| Pembuka Beranda yang dibuka langsung tidak bergeser | ✓ Gambar pertama sudah Beranda dan geser tata letak < 0,01, juga untuk siswa yang kembali. Naskah Nara gagal dimuat: Nara besar dan ajakan gulir tetap tampak setelah 3 detik | "pembuka Beranda stabil" (4 uji) |
| Beranda dibuka ke `#jalur` di HP | ✓ Judul *Jalur Belajar* tetap tepat di bawah kepala setelah kartu Nara tergambar. Cadangan untuk peramban tanpa penahan gulir juga diuji. Jangkar rusak tidak menimbulkan galat | "pembuka Beranda stabil" (3 uji, 1 `@lintas`); `gt01-akhir-3-jalur-*` |
| UJ-G5 dan UJ-R6 | ✓ | `progres.spec.mjs` (UJ-G5 dari Menu, Beranda, dan Tentang), `ruang-baca.spec.mjs` (UJ-R6) |
| Layar pembuka (S12) | ✓ 1440 × 900 dan 1366 × 768: ajakan gulir utuh, Jalur Belajar di bawah lipatan, tepi kiri dan kanan rata | 2 uji |
| Ajakan gulir | ✓ Klik dan `Enter` → `#judul-jalur`, fokus di judul, tidak tertutup kepala; gerak berhenti sendiri sebelum 5 detik; diam saat gerak dikurangi | "ajakan gulir" (4 uji) |
| Muncul saat masuk layar | ✓ Di 1440 × 900, 1366 × 768, dan 390 × 844 kartu tersembunyi sejak dimuat, memudar masuk sekali, dan semuanya tampil setelah digulir. Kartu yang difokus langsung tampil. Saat gerak dikurangi dan dicetak, semua kartu tampil. Bila dibuka ke `#jalur`, kartu di layar tampil dalam 1,5 detik | "kartu muncul saat masuk layar" (6 uji) |
| Kepala | ✓ Tetap di atas setelah digulir 1.500 px. Satu baris di 640, 768, 834, 896, 1024, dan 1440 px setelah huruf termuat, dengan sisa ruang ≥ 32 px (terukur 40 px di 768 px). Pil *Saya guru* tampil mulai 768 px. *Forced colors*: pil tidak diisi, dan halaman aktif bergaris bawah tebal | "kepala" (8 uji); `gt01-paksa-pil-*`, `gt01-lembar-kepala` |
| Tombol hijau | ✓ Kontras axe lulus di kedua tema; UJ-R6 tetap lulus | `aksesibilitas.spec.mjs`, `ruang-baca.spec.mjs` |
| Tombol utama lama | ✓ N-BER-01 tampil bila belum ada progres; N-BER-02 menawarkan *Lanjutkan: {stasiun}* | `percakapan.spec.mjs`, `progres.spec.mjs` |
| Huruf (G2-1) | ✓ Ukuran judul di 390 px (44/42 px) dan 1440 px (88/66 px) di Chrome dan Edge. Judul tidak bergeser saat huruf dimuat, juga bila berkas huruf diblokir | "huruf judul" (6 uji); HURUF |
| Transisi | ✓ Fokus di `#judul` setelah masuk, dengan dan tanpa *View Transitions*, dan saat gerak dikurangi; tanpa transisi ganda | "masuk ke materi" |

**Tangkapan layar** (HP 390 × 844 dan laptop 1440 × 900):

| Berkas | Isi | Tema |
| --- | --- | --- |
| `gt01-akhir-1-depan-*` | Halaman depan | Terang dan gelap |
| `gt01-akhir-2-beranda-*` | Beranda | Terang dan gelap |
| `gt01-akhir-3-jalur-*` | Jalur Belajar | Terang dan gelap |
| `gt01-akhir-4-panel-*` | Panel permainan | Terang |
| `gt01-akhir-5-diam-*` | Gerak dikurangi | Gelap |
| `gt01-paksa-pil-aktif-{dark,light}-{sebelum,sesudah}` | Pil *Saya guru* di mode *forced colors*, sebelum dan sesudah perbaikan | Kontras gelap dan terang |

Atas permintaan YAN, tangkapan layar disimpan di `.kerja/potret/` (diabaikan git) dan ditampilkan di pesan serah terima.

## Uji manual aksesibilitas

Dijalankan agen di Chrome dan Edge yang terpasang, dengan emulasi. Sebagian besar butir juga sudah diotomasi.

| Uji (06 §5) | Hasil |
| --- | --- |
| Keyboard saja | ✓ Semua kontrol baru dapat dipakai dengan keyboard; urutan fokus logis; cincin fokus terlihat di kedua tema. Yang diuji: urutan Tab halaman depan; `Enter` pada *Masuk ke materi* (fokus pindah ke judul Beranda); panel permainan dengan `Enter`, `Tab`, dan `Esc`; ajakan gulir dengan `Enter`; kartu yang belum muncul langsung tampil saat difokus |
| Zoom 200 % | ✓ `index.html` tanpa gulir mendatar dan judul utuh |
| 320 px | ✓ Tanpa gulir mendatar. Pada gabungan 320 px dan teks 200 % bagian GT-01 lulus. Kartu stasiun dan kartu Nara NW-04 masih melebar pada gabungan itu; masalah ini sudah ada sebelum GT-01 (catatan masalah no. 14) |
| *Forced colors* | ✓ setelah perbaikan. Diperiksa dengan tema kontras gelap dan terang. Kartu, tombol, kotak, ajakan gulir, dan tombol hijau tetap berbatas. Label pil *Saya guru* yang aktif sebelumnya tidak terbaca; kini terbaca (Catatan Bangun 17) |
| Tema gelap | ✓ Tangkapan layar `*-gelap`; axe tema gelap |
| Gerak berkurang | ✓ Tidak ada animasi berjalan; tombol jeda tersembunyi; gambar diam; masuk ke materi tanpa transisi; ajakan gulir diam; kartu langsung tampil |
| Warna tidak sendirian | ✓ Halaman aktif ditandai pil terisi (mode biasa) atau garis bawah dan batas (*forced colors*). *Hak* dan *Kewajiban* tebal dan berwarna, dengan miring sebagai penanda kedua. Label dan ikon tombol jeda berganti |

Pembaca layar sungguhan (NVDA, TalkBack, VoiceOver) belum dicoba. Mohon YAN atau guru mencobanya di HP, terutama untuk tiga hal berikut:

- kerumunan di halaman depan tidak dibacakan;
- setelah *Masuk ke materi*, judul Beranda dibacakan;
- tombol jeda dibacakan sebagai *Jeda gerakan* atau *Lanjutkan gerakan*.

## Masalah yang ditemukan

| No | Uraian | Tingkat | Status |
| --- | --- | --- | --- |
| 1 | JS `index.html` 41,8 KB, di atas batas 40 KB (sebelum GT-01 34,1 KB) | Sedang | Diperbaiki: skrip dimuat sesuai tampilan, kini 29,6 dan 36,0 KB (Catatan Bangun 15) |
| 2 | Pembuka Beranda bergeser saat kartu Nara tergambar belakangan: CLS 0,30–0,41 di HP. Sebelum GT-01 pun sudah 0,24–0,26 | Sedang | Diperbaiki: CLS 0 (Catatan Bangun 12) |
| 3 | Beranda dibuka ke `#jalur` di HP (tujuan 47 tautan *Jalur Belajar*): judul terdorong 205 px ke bawah. Sudah ada sebelum GT-01 (di `21ab405` 466 px). Penyebabnya `overflow-anchor: none` di `body` dari NW-01, yang baru terasa sejak kartu Nara NW-04 tergambar belakangan | Sedang | Diperbaiki: penahan gulir bawaan diaktifkan lagi, dengan cadangan untuk Safari 26 ke bawah (Catatan Bangun 16) |
| 4 | Mode *forced colors*: label pil *Saya guru* yang aktif tidak terbaca | Sedang | Diperbaiki (Catatan Bangun 17) |
| 5 | Jangkar berkode persen rusak (misalnya `#%E0%A4%A`) menghentikan skrip Beranda dan halaman depan | Ringan | Diperbaiki (Catatan Bangun 16) |
| 6 | 320 px dengan teks 200 %: kata *Hak* dan *Kewajiban*, judul Beranda, label tombol, dan ikon stasiun melebar | Ringan | Diperbaiki (Catatan Bangun 11) |
| 7 | Panel permainan di letak semula membuat AU-12 gagal | Ringan | Diperbaiki (Catatan Bangun 8) |
| 8 | Garis bawah menu tergambar jauh di bawah teks pada layar sentuh | Ringan | Diperbaiki (Catatan Bangun 5) |
| 9 | Uji axe `baca-ham.html` sesekali gagal kontras saat tombol masih memudar masuk; sudah ada sebelum GT-01 | Ringan (hanya uji) | Diperbaiki: pemeriksa menunggu jaringan tenang (Catatan Bangun 14) |
| 10 | Tanpa JavaScript, klik Playwright gagal ("element is not stable") selama animasi | Ringan (hanya uji) | Diperbaiki (Catatan Bangun 13) |
| 11 | 320 px dengan teks 200 %: kartu stasiun, tombol *Hapus data di perangkat ini*, dan kartu Nara NW-04 melebar; sudah ada sebelum GT-01 | Ringan | Dicatat untuk NW-12 (`catatan-masalah.md` no. 14) |
| 12 | Di HP yang diperlambat, kartu Nara muncul ±1,5–2,4 detik setelah *Masuk ke materi* diketuk, karena mesin percakapan baru dimuat saat itu | Ringan | Diterima (Catatan Bangun 15) |
| 13 | *Masuk ke materi* yang ditekan sebelum `sambut.js` termuat menampilkan Beranda tanpa transisi, dan fokus tidak pindah ke judul | Ringan | Diterima (Catatan Bangun 15) |
| 14 | Di laptop yang diperlambat, tombol hijau dan kotak info di bawah kartu stasiun masih turun 58–91 px sekitar 1 detik setelah Beranda dibuka ke `#jalur` (CLS 0,018–0,021). Penyebabnya belum ditelusuri | Ringan | Diterima: jauh di bawah batas 0,1 dan lebih baik dari sebelum GT-01 (0,20–0,23) |
| 15 | GitHub Actions (Linux): kepala dua baris di 768 px. Isi kepala pas tanpa sisa ruang (0,19 px), dan teks di Linux sedikit lebih lebar | Sedang | Diperbaiki: jarak di lebar 640–895 px dirapatkan, sisa ruang ±40 px; uji diperkuat (Catatan Bangun 19) |
| 16 | Sebelum Plus Jakarta Sans termuat, Chromebook, Android, dan Linux tidak punya Arial untuk huruf cadangan bermetrik, sehingga teks bisa bergeser. Di Linux kepala bisa dua baris sesaat di 640–834 px | Ringan | Dicatat untuk NW-12 (`catatan-masalah.md` no. 15). Belum diuji di perangkat itu |
| 17 | GitHub Actions (WebKit 27): Beranda dibuka ke `#jalur`, judul terdorong ke 316,9 px. WebKit mendukung penahan gulir, jadi cadangan tidak berjalan, tetapi penahannya kadang tidak menahan. Lulus di Periksa #17, gagal di #18 tanpa perubahan berkas situs | Sedang | Diperbaiki: `jagaJangkar()` berjalan di semua peramban, kecuali saat dimuat ulang atau lewat Kembali/Maju; dua uji baru (Catatan Bangun 20). Belum diuji di iPhone asli |
| 18 | Beranda `#jalur` dimuat ulang di HP setelah menggulir: isi yang terlihat bisa bergeser ±205 px bila kartu Nara tergambar setelah posisi gulir dipulihkan. Sudah ada sebelum perbaikan CI kedua | Ringan | Dicatat untuk NW-12 (`catatan-masalah.md` no. 25) |

Tidak ada kesalahan data atau naskah lain yang ditemukan. Ucapan Nara tetap hanya dari 02 §15, dan tidak ada rujukan pasal baru.

## Dokumen yang diperbarui

| Dokumen | Perubahan |
| --- | --- |
| `docs/01-PRD.md` | Versi 0.3: FR-11 dan FR-13 diubah (halaman depan dan Beranda, pil *Saya guru*) |
| `docs/02-SPESIFIKASI-KONTEN.md`, `docs/laporan/verifikasi-konten.md` | Keputusan Gerbang 1 dan 2: H-BER-02 s.d. H-BER-06, N-BER-01 (G2-2), H-TTG-02 (lisensi huruf) |
| `docs/03-DESAIN-INTERAKSI.md` | Huruf judul, kepala, gerak halaman depan (pengecualian P5), efek muncul 1,2 detik, isi tidak boleh menggeser isi yang sudah terlihat |
| `docs/04-SPESIFIKASI-TEKNIS.md` | Pohon berkas, modul `sambut.js` dan pemuatannya, peristiwa `nw:siapkan-beranda`, status peramban (§11), anggaran JS per tampilan (§13), `jagaJangkar()` di semua peramban (§6.1 dan §11; Catatan Bangun 20) |
| `docs/05-RENCANA-KERJA.md`, `docs/06-RENCANA-UJI.md` | Fitur GT-01 dan kriteria terimanya; UJ-G5 tanpa tombol *Lanjutkan* |
| `docs/aset/README.md` dan alat di `docs/aset/alat/` | `kerumunan.svg`, berkas huruf League Spartan, dan pemeriksanya |
| `docs/laporan/catatan-masalah.md` | Temuan no. 14, 15, dan 25 (untuk NW-12) |
| `docs/spek/GT-02.md` | Status selesai dan catatan hasil GitHub Actions setelah *push* GT-02 (Catatan Bangun 20) |
| `AGENTS.md` | Versi *skill* MWG `2026_12_03-43a3eefc` (izin YAN) |

### Modern Web Guidance

Versi *skill* `2026_12_03-43a3eefc`, atas izin YAN. Teks panduan disimpan di folder kerja `.kerja/` dan tidak ikut repositori. Daftar lengkap ada di `docs/spek/GT-01.md`:

- S13.1: kueri pencarian;
- S13.2: panduan yang di-*retrieve* dan aturan yang diterapkan;
- S13.3: status Baseline;
- S13.4: perubahan karena panduan;
- S13.5: penyimpangan yang disengaja.

Ringkasnya, dalam kata-kata sendiri:

- **`motion`**:
  - gerak yang berjalan lebih dari 5 detik punya tombol jeda yang terlihat;
  - gerak hanya dinyalakan di `prefers-reduced-motion: no-preference`;
  - hanya `transform` dan `opacity` yang bergerak;
  - saat gerak dikurangi tampil gambar diam yang berisi keadaan akhir.
- **`same-document-transitions`**, **`directional-navigation-transitions`**:
  - dukungan `startViewTransition` dideteksi;
  - fokus pindah ke judul setelah transisi selesai, dan langsung bila tanpa transisi;
  - animasi transisi mati saat gerak dikurangi;
  - `types` tidak dipakai.
- **`animate-element-entry-exit`**, **`animate-to-from-top-layer`**: `@starting-style`, dengan `display` dan `overlay` di daftar transisi dan `transition-behavior: allow-discrete` ditulis terpisah. Di Firefox dan Safari panel menutup tanpa animasi; ini diterima.
- **`efficient-background-processing`**: kerumunan berhenti saat tab tersembunyi atau panggung di luar layar (`IntersectionObserver` dengan `rootMargin: "200px"`). Jeda dari siswa tidak pernah dibatalkan otomatis.
- **`individual-transform-properties`**, **`physics-based-easing`**, **`natural-interactions`**:
  - `translate`, `rotate`, dan `scale` terpisah, dengan nilai dasar identitas;
  - `linear()` ditulis langsung, dengan kata kunci cadangan lebih dulu;
  - pegas tidak dipakai untuk `opacity`.
- **`scroll-entry-exit-effects`**, **`dynamic-sibling-animations`**: efek muncul kartu. Ada penyimpangan yang disengaja:
  - efeknya berwaktu (1,2 detik, permintaan YAN), bukan terikat gulir;
  - jeda bergiliran dihitung per kolom dengan `:nth-child()` di dalam *container query*, bukan `sibling-index()`.
- **`scroll-position-aware-elements`**: bayangan kepala setelah halaman digulir lewat *scroll-state container queries*, sebagai peningkatan.
- **`state-aware-sticky-headers`**:
  - `scroll-padding` setinggi kepala;
  - `overflow-anchor: none` hanya untuk induk elemen *sticky* yang berubah ukuran saat menempel, dan tidak pernah pada `body`. Karena itu aturan NW-01 di `body` dicabut (Catatan Bangun 16).
  - Status `overflow-anchor` tidak disebut panduan. Menurut data kompatibilitas MDN ia *Baseline Newly available* sejak September 2026 (Safari 27), jadi dipakai sebagai peningkatan dengan cadangan `jagaJangkar()` (04 §11).
- **`color`**:
  - di mode *forced colors* token memakai warna sistem;
  - `forced-color-adjust: none` tidak dipakai demi tampilan;
  - keadaan ditandai garis atau batas berwarna sistem. Karena itu pil *Saya guru* yang aktif tidak lagi diisi `Highlight` (Catatan Bangun 17).
- **`visually-stable-font-fallbacks`**, **`visually-stable-mixed-fonts`**, **`typography`**:
  - League Spartan disubset sehingga memuat semua karakter judul;
  - huruf cadangan bermetrik (`size-adjust`, `ascent-override`, `descent-override`);
  - `font-size-adjust: none` untuk judul;
  - `balance` untuk judul dan `pretty` untuk paragraf.
  - Penyimpangan: `font-size-adjust: from-font` tidak dipakai karena masih *Newly*.
- **`performance`**:
  - *preload* huruf di atas lipatan;
  - judul LCP di HTML statis;
  - kode dipecah dengan `import()` agar tiap tampilan hanya mengunduh yang dibutuhkannya.
  - Penyimpangan: CSS penting tidak disisipkan di HTML, karena CSP melarang `<style>`.
  - Temuan: angka CLS Chrome tetap mencatat isi yang terdorong walaupun skrip segera mengembalikan gulirannya. Karena itu penahan gulir bawaan lebih diutamakan daripada perbaikan dengan skrip.
- **`conditional-async-dependencies`**: `await` tingkat atas tidak dipakai karena masih *Newly*; yang dipakai rantai `.then()`, sesuai cadangan di panduan.
- **`card`**, **`accessibility`**, **`html`**, **`navbar`**, **`icons`**, **`declarative-dialog-popover-control`**, **`component-specific-light-dark-theme`**:
  - tombol hijau memakai satu tautan membentang;
  - sasaran lompatan berupa judul `tabindex="-1"`;
  - halaman aktif memakai `aria-current="page"`;
  - ikon dari *sprite* dengan `currentColor`;
  - polifil Popover hanya dimuat bila diperlukan;
  - tombol hijau tidak diberi `color-scheme` sendiri.
  - Penyimpangan: susunan `nav` kepala dari NW-01 dan NW-04 dipertahankan (S13.5).
- **Perbaikan setelah CI (Catatan Bangun 19)**: dua kueri baru, tentang baris menu yang turun baris di lebar tablet dan tentang huruf cadangan `local()` di Linux, ChromeOS, dan Android.
  - `navbar` menyarankan agar skrip mengukur apakah baris menu muat, bukan memakai titik henti tetap. Saran ini tidak dipakai karena titik henti pil 48rem adalah keputusan YAN (G2-4). Sebagai gantinya, kepala diberi sisa ruang ±40 px.
  - `form-factor-adaptation`: baris menu tetap boleh turun baris sebagai pengaman, tidak dipotong.
  - `single-line-overflow` dibaca tetapi tidak dipakai, karena label menu tidak boleh dipotong dengan elipsis.
  - `visually-stable-font-fallbacks` tidak membahas nama huruf `local()` per sistem operasi. Temuan itu dicatat untuk NW-12.
- **Perbaikan setelah CI Periksa #18 (Catatan Bangun 20)**: dua kueri baru, tentang isi yang tergambar belakangan di atas layar dan tentang pemulihan posisi gulir.
  - `state-aware-sticky-headers`: penahan gulir bawaan tetap aktif di seluruh halaman. `jagaJangkar()` hanya menambah penjagaan, tidak mematikan penahan itu.
  - `scroll-completion-effects` dibaca tetapi tidak dipakai: `scrollIntoView()` di sini langsung, dan tidak ada efek yang menunggu gulir selesai.
  - Tidak ada panduan tentang pemulihan posisi gulir. `PerformanceNavigationTiming.type` dipakai untuk fungsi inti karena *Baseline Widely available* menurut MDN.
