# Laporan Uji NW-06: Stasiun Mulai dan Amati

Tanggal: 12 Desember 2026 · Versi situs: 0.1.0 · Penguji: agen Jalur A (satu sesi, izin YAN menyentuh folder semua jalur) · Acuan: `docs/spek/NW-06.md` (Rencana R1–R14, Spesifikasi S1–S14, Catatan Bangun 1–12) · Dasar: `main` `a7fce24` · Lingkungan: Linux (sama dengan GitHub Actions), Node 22, Playwright 1.63 dengan Chromium, Firefox, dan WebKit

## Ringkasan

**Lulus** untuk semua kriteria di `docs/spek/NW-06.md` S9 dan 06-RENCANA-UJI §4.2 dan §4.3.

`mulai.html` dan `amati.html` kini halaman pola C yang sama dengan contohnya di `contoh/`, tanpa pita CONTOH, tanda tiruan, atau sakelar pola:

- **Mulai**: Cek Perasaan berupa enam wajah di dalam kartu Nara pertama; permainan *Hak atau Kewajiban?* dengan 14 pernyataan acak, tiga tombol (Kewajiban · Keduanya · Hak), Nara sebagai neraca, dan token yang jatuh ke piringan jawaban tepat; tujuan belajar; tiga pemantik dengan kolom catatan yang tersimpan otomatis; *Butuh bantuan?*; tombol hijau ke Amati.
- **Amati**: grafik JPPI *Tebak dulu!* dengan penggeser asli dan garis tebakan; video berfasad yang tidak menghubungi YouTube sebelum diketuk; ringkasan video YAN-01; tanggapan awal; grafik PISA yang terbuka setelah N-AMT-10; *Butuh bantuan?*; tombol hijau ke Selidiki.

Halaman depan, Beranda, dan sembilan halaman pola C GT-03 tidak berubah (perbandingan piksel di bawah). Video diputar utuh; titik jeda (IM-33) tidak dibuat karena YAN-02 dan K-12 masih ditunda.

Pekerjaan kecil catatan masalah: no. 1, 3, 13, 16 selesai; no. 6 selesai untuk Mulai dan Amati (tetap terbuka untuk NW-08 s.d. NW-10); no. 26 selesai untuk halaman stasiun (bagian Beranda tetap menunggu keputusan YAN).

## Hasil otomatis

| Pemeriksaan | Hasil |
| --- | --- |
| `npm run periksa` (AU-01 HTML, AU-02 kerangka, AU-03 data, AU-04 kesetiaan modul, AU-11 naskah, AU-12 ritme, aset) | **Lulus semua.** AU-02: 22 halaman, termasuk aturan baru `stasiun.css`. AU-04: 203 elemen HTML (sebelumnya 160), 280 medan JSON, 0 temuan. AU-11 dan AU-12: 8 halaman berkartu, 0 temuan. Pemeriksaan huruf dilewati karena fonttools tidak ada di lingkungan ini; di GitHub Actions langkah itu wajib |
| Playwright Chromium, semua uji | **447 uji: 446 lulus, 1 gagal karena waktu** (uji GT-01 "kartu di layar tampil dalam 1,5 detik", sudah dikenal sejak GT-03). Diulang sendiri tiga kali: lulus semua |
| Playwright Firefox dan WebKit (`@lintas`, `CI=1`) | **172 lulus, 0 gagal**: Firefox 86, WebKit 86 (sebelumnya 81 dan 81; uji baru `@lintas`: susunan pita dan 320 px untuk Mulai dan Amati, UJ-D8 Mulai asli) |
| Uji baru `tests/uji/mulai.spec.mjs` | 13 uji: UJ-M1 s.d. UJ-M6, UJ-S1 (dua jalur), UJ-S2, kunjungan ulang, wajah 3 × 2 dan 6 × 1, tanpa JavaScript |
| Uji baru `tests/uji/amati.spec.mjs` | 20 uji: UJ-A1 (delapan nilai dan kunjungan ulang), UJ-A2, UJ-A3, UJ-A4, UJ-A5 (dua jalur), UJ-A6, UJ-S1 (dua jalur), UJ-S2, penggeser dengan keyboard, tanpa JavaScript |

**Keadaan awal** (sebelum perubahan, dasar `a7fce24`): Playwright Chromium 395 lulus. Dua uji `tampilan.spec.mjs` untuk `mulai.html` sempat gagal di putaran pertama karena berkas sedang ditulis ulang saat uji berjalan; pada putaran berikutnya dan uji akhir lulus.

**Uji lama yang diperluas atau diubah:**

- `pola-c.spec.mjs`: Mulai dan Amati masuk daftar `POLA_C` dan `BERKARTU` (susunan pita, CLS, 320 px dengan teks 200 %).
- `tampilan.spec.mjs`: target sentuh untuk wajah, penggeser, sampul video, dan lipatan tabel data; uji baru dengan permainan dan grafik terbuka; `mulai.html` masuk daftar.
- `percakapan.spec.mjs`: UJ-D2 (N-MUL-07) dan UJ-D8 di `mulai.html` asli; naskah gagal dimuat (S5.5).
- `aksesibilitas.spec.mjs`: axe Mulai dan Amati di keadaan semua kartu terjawab, tema terang dan gelap.
- `global.spec.mjs` tidak perlu diubah: tidak ada uji yang bergantung pada Amati sebagai halaman kosong.
- `tests/periksa-kerangka.mjs`: halaman stasiun pola C wajib memuat `stasiun.css` tepat setelah `utama.css`.

## Skenario uji penerimaan

| Kode | Hasil |
| --- | --- |
| UJ-M1 | Lulus untuk keenam wajah: tanggapan Nara tampil di dalam kartu tanpa gelembung jawaban; `localStorage` tidak memuat id, label, atau kata "perasaan"; tautan *Butuh bantuan?* hanya untuk Cemas, Sedih, Kesal |
| UJ-M2 (06: UJ-M2, M3, M4) | Lulus dengan keyboard saja: urutan tombol Kewajiban · Keduanya · Hak; setiap umpan balik memuat pernyataan, jawaban tepat, dan dasar dari `hak-kewajiban.json`; HK-04 dijawab "Hak" → umpan balik menyebut **Keduanya** dan Pasal 27 ayat (3); 8 token di setiap piringan; Nara berpose seimbang, *Seimbang!*; kartu N-MUL-03 "Kamu menjawab 13 dari 14"; `mulai.hakKewajiban` `{terbaik: 13, dimainkan: 1}`; lencana *Siap Belajar* |
| UJ-M3 | Lulus: *Main lagi* dari kartu N-MUL-03 mengosongkan neraca, fokus ke pernyataan baru; dari tiga permainan paling sedikit dua urutan berbeda, setiap urutan memuat 14 butir |
| UJ-M4 | Lulus: hasil butir dan pernyataan berikutnya ("2/14. …") serta *Seimbang!* diumumkan di `#pengumuman`; kalimat dan tombol akhir permainan tersembunyi selama kartu N-MUL-03 berjalan (no. 3); pada kunjungan ulang tombol akhir permainan yang tampil dan *Lanjut* memfokuskan judul *Tujuan belajar* |
| UJ-M5 | Lulus: dengan gerak dikurangi tidak ada transisi `translate`, `rotate`, atau `scale` dan tidak ada animasi di komponen; keadaan akhir sama (16 token) |
| UJ-M6 | Lulus: kolom catatan muncul bersama kartunya, berlabel *Catatanmu (opsional)* dan berpetunjuk lewat `aria-describedby`; status *Tersimpan di perangkat ini*; pulih setelah dimuat ulang; Mode kelas tidak menyimpan; daftar misi HTML tersembunyi saat kartu N-MUL-04 tampil dan tampil tanpa JavaScript |
| UJ-A1 | Lulus untuk 600, 300, 900, 590, 690, 700, 0, dan 1000: tanggapan sesuai rentang, garis dan label tebakan tetap, penggeser terkunci, `amati.tebakan2025` tersimpan; kunjungan ulang langsung terungkap dengan tebakan lama. Nilai 591, 691, 692 tidak bisa dipilih karena penggeser melangkah 10 (Catatan Bangun 10) |
| UJ-A2 | Lulus: semua asal luar diblokir dan dicatat; nol permintaan sebelum diketuk (halaman digulir sampai sampul terlihat); setelah diketuk *iframe* `youtube-nocookie.com/embed/uG8lYTLmUBk` dengan `title` dan fokus |
| UJ-A3 | Lulus: luring → pesan luring menggantikan tombol, ringkasan tetap terbaca, N-AMT-04 memakai tanggapan luring; kembali daring → tombol kembali |
| UJ-A4 | Lulus: dua *chip* hak, *Lainnya* "Hak bermain", satu kewajiban, teks tanggapan; dimuat ulang → kartu ringkas memuat semuanya (perbaikan mesin, Catatan Bangun 6a); lencana *Pengamat Jeli*; *chip* terpilih tetap `font-weight: 400` (no. 16) |
| UJ-A5 | Lulus untuk dua jalur (B lalu B; A lalu B) |
| UJ-A6 | Lulus: potongan PISA tersembunyi lalu terbuka; tujuh label dan nilai sama dengan `pisa.json`, berjumlah 100 |
| UJ-S1 | Lulus: Mulai *Selesai* setelah N-MUL-09 dan Amati *Selesai* setelah N-AMT-12 (status tetap tersimpan walau pilihan membuka halaman lain); di Mode kelas tidak berubah |
| UJ-S2 | Lulus: *Ulangi percakapan* mengembalikan wajah dan grafik ke keadaan bertanya; permainan dimainkan lagi sampai N-MUL-03 |
| UJ-D1 | Lulus. Tepi atas gelembung Nara pertama di HP 360 × 740: Mulai 261 px (bawah 405 px), Amati 316 px (bawah 414 px); batas 380 px, bilah bawah mulai 683 px |
| UJ-D2, UJ-D8 di Mulai asli | Lulus: N-MUL-07 memberi tiga tanggapan berbeda dengan kutipan modul persis; N-MUL-01 dan N-MUL-04 s.d. N-MUL-07 dijawab dengan keyboard tanpa fokus hilang (juga Firefox dan WebKit) |
| UJ-D6, UJ-D10 | Lulus (uji lama, tidak diubah) |
| Tanpa JavaScript | Lulus: misi, tiga kolom catatan, grafik JPPI lengkap dengan angka 641, ringkasan video, dan *Butuh bantuan?* tampil; kendali tebak dan sampul video tersembunyi; pesan cadangan komponen tampil |
| Naskah gagal dimuat (S5.5) | Lulus: `data-percakapan-gagal`, daftar misi, wajah di tempat asalnya, dan kolom catatan tampil |

## Kinerja dan anggaran (04 §13)

| Ukuran | Hasil | Batas |
| --- | --- | --- |
| JS Mulai saat dimuat / setelah semua kartu (tanpa `tema-awal.js` 0,8 KB) | 37,7 KB / 39,5 KB | 40 KB |
| JS Amati saat dimuat / setelah semua kartu | 33,9 KB / 35,7 KB | 40 KB |
| `utama.css` | 27,4 KB (tidak bertambah) | 32 KB |
| `stasiun.css` | 6,1 KB | 16 KB |
| HTML Mulai / Amati | 13,8 KB / 21,7 KB (3,8 / 5,4 KB gzip) | 30 KB |
| Berat halaman Mulai / Amati (gzip, sampul video ikut) | 121,9 KB / 132,0 KB | 250 KB |
| CLS 360 × 740 dan 1440 × 900, CPU 4 kali lebih lambat | Mulai 0 dan 0,004; Amati 0 dan 0,002 | 0,1 |

JS Mulai sempat 40,8 KB pada ukuran pertama. Sesuai rencana S11, `inti/notifikasi.js` dipindah ke `import()` saat lencana pertama datang, dan komentar kepala komponen diringkas (Catatan Bangun 3). Mulai tetap yang paling dekat ke batas.

## Perbandingan dengan contoh

Tangkapan berdampingan (kiri contoh, kanan halaman asli dengan semua kartu terjawab) dibuat untuk Mulai dan Amati pada 390 dan 1440 px, tema terang dan gelap, dan diserahkan bersama paket ini. Perbedaan yang disengaja:

- Halaman asli menampilkan jawaban siswa sebagai gelembung jawaban, sedangkan contoh tiruan menampilkan daftar pilihan dengan centang (cara kerja kartu NW-04).
- Keadaan lain tiruan (umpan balik belum tepat, grafik kecil keadaan bertanya, pesan luring) tidak ditampilkan bersamaan; keadaan itu muncul saat terjadi.
- Sampul video kini berbingkai di kedua tema (no. 1).

## Halaman lain tidak berubah

Perbandingan piksel 44 tangkapan (halaman depan, Beranda, Ruang Baca dan Bagian 1–4, Glosarium, Tentang, luring, 404; 390 dan 1440 px; terang dan gelap) sebelum dan sesudah NW-06: 42 tangkapan 0 piksel berbeda. Dua tangkapan berbeda 15 dan 25 piksel di tepi gelembung Nara pertama `baca-upaya.html` 1440 px. Perbedaan di tempat yang sama juga muncul antara dua tangkapan *sebelum* perubahan (15 piksel), jadi ini derau penghalusan tepi, bukan perubahan tampilan.

## Pemeriksaan agen

- **Lebar 1440 s.d. 320 px**: tidak ada gulir mendatar di 320 dan 390 px, baik saat dimuat maupun setelah semua kartu terjawab. Pada pemeriksaan pertama kolom catatan dan panggung permainan melebar 3 sampai 10 px; diperbaiki (Catatan Bangun 12).
- **Pelajaran GT-01 (teks Linux lebih lebar)**: baris dengan sisa < 32 px di 360 dan 390 px hanya judul pita yang sudah `text-wrap: balance` (GT-03) dan teks yang lebarnya mengikuti isi (lipatan *Lihat tabel data*, nilai tebakan). Di Windows teks lebih sempit, jadi baris itu tidak akan pindah. Tombol *Lihat kenyataannya* boleh berbaris dua saat teks 200 % di 320 px.
- **Target sentuh**: wajah 4,75 rem, tombol permainan 4,5 rem, penggeser 2,75 rem, sampul video selebar panggung; diuji di 360 dan 1024 px.
- **Cetak**: kendali interaktif tidak dicetak; grafik tercetak dengan angka; kolom catatan dan ringkasan video tercetak; tabel data dibuka lewat `beforeprint`.
- **Taste** (`leonxlnx/taste-skill` v2.5.1): tata letak, palet, dan huruf tidak diundi ulang; semuanya mengikuti GT-01 s.d. GT-03 dan contoh. Dari daftar periksa skill dipakai butir yang berlaku untuk halaman belajar: tepi blok rata tanpa gulir mendatar, target sentuh 44 px, gerak dikurangi membuat semua diam tanpa isi yang tersembunyi, satu sistem tombol dan kartu (memakai komponen yang sudah ada), kontrol bernama dan label terlihat. Butir untuk situs usaha (foto, kontak, satu bagian per layar) tidak berlaku. Larangan skill terhadap efek muncul saat gulir bertentangan dengan efek muncul pita GT-01; keputusan GT-02 dan GT-03 yang diikuti. Skrip pemeriksa skill tidak dijalankan. Tanpa foto, WebGL, atau shader; berkas kerja skill disimpan di luar repositori.

## Temuan

| No | Temuan | Tingkat | Tindak lanjut |
| --- | --- | --- | --- |
| 1 | JS Mulai 39,5 KB setelah semua kartu, dekat batas 40 KB | Sedang | Diukur ulang di setiap fitur yang menambah modul inti; usul ditinjau di NW-12 bersama anggaran `utama.css` |
| 2 | Kode uji UJ-S1 dan UJ-S2 di NW-06 sama dengan kode uji Selidiki di 06 §4.5 | Rendah | Di 06 diberi tanda *(NW-06)*; usul kode baru saat 06 ditinjau (Catatan Bangun 11) |
| 3 | Uji GT-01 "kartu di layar tampil dalam 1,5 detik" kadang gagal saat semua uji berjalan bersamaan | Rendah | Sudah dikenal sejak GT-03; lulus bila diulang sendiri |

### Modern Web Guidance

Versi *skill* `2026_12_03-43a3eefc`. Teks panduan disimpan di folder kerja di luar repositori. Enam belas panduan wajib dari pesan YAN di-*retrieve* di awal sesi. Sepuluh pencarian dijalankan di Gerbang 2 (daftar lengkap di `docs/spek/NW-06.md` S13), lalu sepuluh panduan tambahan di-*retrieve*: `natural-interactions`, `content-first-noise-reduction`, `responsive-table`, `child-state-based-styling`, `style-parent-with-has`, `interactive-content-reveal`, `dark-mode`, `accessible-error-announcement`, `brand-consistent-forms`, dan `performance`.

Yang diterapkan, dalam kata-kata sendiri:

- **`custom-elements`, `accessible-web-components`**: enam elemen *light DOM* dengan elemen asli di dalamnya (radio, `<button>`, penggeser, `<textarea>`); isi awal di HTML menjadi cadangan; aman dipindah dan dipanggil ulang; *listener* dibersihkan lewat `AbortController`.
- **`slider`, `brand-consistent-forms`**: penggeser `<input type="range">` berlabel pertanyaan, nilai berformat di DOM biasa dan `aria-valuetext`; jalur dan pegangan bergaya dengan aturan WebKit dan Firefox terpisah; tanpa *generated content* di bagian penggeser; cincin fokus terlihat; di mode kontras tinggi kembali ke tampilan asli.
- **`checkbox`, `card`, `child-state-based-styling`**: tanda terpilih tidak mengubah tebal huruf, *padding*, atau lebar; wajah dan tombol permainan memakai kelas dari JavaScript dan ikon centang sebagai tanda bukan-warna; *chip* memakai kotak centang asli dan garis luar.
- **`forms`**: label di atas kolom, petunjuk lewat `aria-describedby`, tanpa `placeholder` sebagai label, simpan otomatis tanpa tombol dengan status yang terlihat.
- **`accessibility`, `accessible-error-announcement`**: satu *live region* halaman; hasil permainan diumumkan tanpa memindahkan fokus dari tombol; grafik ber-`figcaption` dengan tabel data alternatif; hiasan `aria-hidden`.
- **`physics-based-easing`, `individual-transform-properties`, `animate-element-entry-exit`, `motion`**: wajah membesar dengan kurva pegas `linear()` yang didahului cadangan kata kunci; kartu pernyataan keluar ke arah pilihan dengan `translate` dan pernyataan baru masuk lewat `@starting-style`; token jatuh; semua gerak hanya bila gerak tidak dikurangi.
- **`scroll-entry-exit-effects`**: batang JPPI dan PISA tumbuh saat terlihat lewat `animation-timeline: view()` sebagai hiasan di dalam `@supports`; efek muncul pita tetap cara GT-01 (penyimpangan yang sudah dicatat).
- **`privacy`, `lazy-load-video-and-audio`, `performance`**: fasad video dengan sampul lokal ber-`width`/`height` dan `loading="lazy"`; *iframe* `youtube-nocookie.com` dibuat dengan `createElement` setelah diketuk; modul notifikasi dimuat saat diperlukan; CLS diukur di HP dan laptop.
- **`responsive-table`**: tabel data dua kolom di pembungkus yang sudah ada.
- **`dark-mode`**: warna lewat token; sampul video berbingkai agar batasnya terlihat di tema gelap.
- **`natural-interactions`, `content-first-noise-reduction`**: tidak ada aksi yang hanya muncul saat *hover*; kartu, permainan, dan kolom catatan muncul saat dicapai, tanpa pita atau dialog tambahan.

Penyimpangan yang disengaja: target sentuh 44 px (bukan 48 px) sesuai AGENTS.md; `innerHTML` dan `onclick` di contoh panduan `privacy` diganti `createElement` dan `addEventListener` karena CSP; efek muncul pita tetap cara GT-01. Penyimpangan S13 tentang penggeser (`accent-color` saja) dibatalkan saat membangun, karena tampilan contoh membutuhkan jalur dan pegangan bergaya (Catatan Bangun 2).
