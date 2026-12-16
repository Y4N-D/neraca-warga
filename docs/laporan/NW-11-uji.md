# Laporan Uji NW-11: Mode Guru

Tanggal: 17 Desember 2026 · Jalur A · Acuan `main` `0b684f9` ("NW-11: Spesifikasi Mode Guru (Gerbang 2)") · Rincian: `docs/spek/NW-11.md`

## Ringkasan

- `guru.html` dan `guru-penilaian.html` kini halaman asli, sama dengan contoh (`contoh/guru.html`, `contoh/guru-penilaian.html`) tanpa pita CONTOH, label *tiruan*, tanda [DRAF], dan sakelar pola.
- **Alur guru:** tujuh segmen 120 menit dengan garis alur, timer per segmen (Pendahuluan 15, Inti 3 diskusi 25, Inti 4 35 menit dengan timer kegiatan poster 10, presentasi 4, tanggapan 2 menit), panel segmen, *ice breaking* "Hak atau Kewajiban?" untuk proyektor, pertanyaan pemantik, pertanyaan penuntun, kelompok–LKPD–peran, roda giliran presentasi, dan refleksi guru.
- **Timer:** *Mulai*/*Jeda*/*Lanjutkan*, *Ulang*, *Segmen berikutnya*; tepat saat tab tersembunyi atau layar berganti (dihitung dari waktu berakhir); dipulihkan setelah muat ulang atau setelah guru membuka halaman siswa (P1). Pengumuman hanya sisa 5 menit, 1 menit, dan habis.
- **Tampilan proyektor:** pintasan `Spasi`, `→`, `←`, `Esc`; ketujuh panel muat tanpa gulir di 1280 × 720 dan 1920 × 1080.
- **Mode kelas:** sakelar di `guru.html`; pita *Mode kelas aktif* di halaman siswa kini sejajar dengan isi halaman (UJ-D10).
- **Penilaian:** rubrik sikap dan keterampilan, kalkulator nilai TP dengan predikat sikap (tidak menyimpan apa pun), rambu jawaban yang disetujui saja, remedial dan pengayaan, serta cetak LKPD kosong 1–4 dan soal post-test tanpa/dengan kunci.
- **Pekerjaan tambahan:** catatan masalah no. 29 (gema bertitik dua) selesai di mesin percakapan; no. 32 (uji kuis yang bergantung waktu) selesai.
- **Firefox dan WebKit:** belum bisa dijalankan di sesi ini (unduhan peramban diblokir). Sesuai G2-1, hasilnya diambil dari tab *Actions* GitHub setelah *push*.

## Hasil otomatis

| Pemeriksaan | Hasil |
| --- | --- |
| `npm run periksa` (AU-01 HTML, AU-02 kerangka, AU-03 data, AU-04 kesetiaan modul, AU-11 naskah, AU-12 ritme, aset, huruf) | **Lulus semua.** AU-04: 447 elemen HTML, 280 medan JSON, 0 temuan; AU-11: 13 naskah, 76 kartu, 0 temuan; AU-12: 16 halaman, 0 temuan. Aturan baru AU-02: `guru.css` tepat setelah `utama.css` hanya di `guru*.html` |
| Playwright semua uji Chromium, `CI=1` | **630 uji: 630 lulus, 0 gagal** (13,2 menit). Sebelum NW-11: 586 |
| Uji baru `tests/uji/guru.spec.mjs` | 21 uji (9 bertanda `@lintas`) |
| Uji baru `tests/uji/guru-penilaian.spec.mjs` | 14 uji (2 bertanda `@lintas`) |
| Uji lama yang diperluas | `pola-c.spec.mjs`: kedua halaman masuk susunan pita, CLS saat dimuat, dan 320 px dengan teks 200 % (8 uji baru); `renungkan.spec.mjs` dan `lkpd.spec.mjs`: no. 29; `kuis.spec.mjs`: no. 32 (lulus 10 dari 10 kali dengan `--repeat-each 10`) |
| Firefox dan WebKit | Tidak dijalankan di sesi ini: `cdn.playwright.dev` dan `playwright.download.prss.microsoft.com` ditolak jaringan, juga lewat komputer YAN. Di GitHub Actions berjalan otomatis untuk semua uji `@lintas` (G2-1). Konfirmasi NW-10 (Renungkan dan Berkarya `@lintas`) juga menunggu hasil *Actions* untuk *commit* NW-10 `d57b04f` dan NW-11 |

## Skenario penerimaan

| Kode | Hasil |
| --- | --- |
| UJ-T1 | Lulus: tujuh segmen sama dengan `alur-guru.json` (nama, menit, prinsip), jumlah 120 menit; timer mengikuti segmen (15:00, 10:00, 05:00, 25:00, 35:00, 10:00, 20:00); tepat satu segmen `aria-current="step"`; segmen yang lewat bertanda "(selesai)" bagi pembaca layar; tanpa galat konsol, permintaan gagal, atau pelanggaran CSP |
| UJ-T2 | Lulus dengan papan ketik saja: `Spasi` mulai, jeda, lanjut; `→`/`←` berganti segmen; `Esc` keluar dan fokus kembali ke tombol *Tampilan proyektor*. Pintasan mati di tampilan biasa, di daftar tab, dan saat fokus di tombol (Spasi hanya menjalankan tombol itu) |
| Timer tepat | Lulus (jam palsu): 61 dtk → 23:59; jeda 30 dtk tetap 23:59; tab tersembunyi 3 menit → 20:59; *Ulang* kembali 25:00. Habis: 00:00, *Waktu habis*, dan tepat satu pengumuman "Sisa 5 menit.", "Sisa 1 menit.", "Waktu habis." |
| P1 | Lulus: timer berjalan, buka Mulai 2 menit, kembali → segmen Inti 3 dan sisa 22:0x; timer yang melewati waktunya pulih sebagai *Waktu habis* |
| Timer kegiatan | Lulus: 10:00, 04:00, 02:00; timer utama tetap 35:00 |
| UJ-D10 | Lulus: sakelar `role="switch"` menulis `pengaturan.modeKelas`; pita tampil di Mulai dan LKPD 1; tidak ada jawaban tersimpan; *Matikan* di halaman siswa mematikan sakelar di tab guru (peristiwa `storage`) |
| *Ice breaking* | Lulus: 14 pernyataan unik, satu kotak jawaban tepat tiap ungkap, fokus tetap di tombol, *Seimbang!* dan *Main lagi*; tidak menyimpan dan tidak memicu lencana |
| Roda giliran | Lulus: empat kelompok dalam urutan baru, satu pengumuman "Urutan presentasi: …", fokus tetap di tombol; gerak dikurangi tanpa animasi |
| UJ-T3 | Lulus: kasus A–G tepat (tabel di bawah); uraian "(2×80 + 75) : 3 = 78,33 → 78"; predikat sikap 4, 3, 3, 3 → "Rata-rata 3,25 · Baik"; nilai 7 di Benar 1–5 baru bergalat setelah keluar kolom, dengan `aria-invalid` dan pesan di `aria-describedby`; pengumuman hasil sekali setelah berhenti mengetik |
| UJ-T4 | Lulus: setelah muat ulang semua kolom kosong; tidak ada angka kalkulator di penyimpanan; `guru-penilaian.html` tidak menulis penyimpanan sama sekali |
| UJ-T5 | Lulus: 4 lipatan (LKPD 1 terbuka), hanya butir `disetujui`, tanpa "(M)" |
| UJ-T6 | Lulus: lembar LKPD 1–4 berisi teks kasus yang sama dengan `kasus-n.html`, pertanyaan dan label kolom dari `lkpd.json`, tanpa tautan; saat dicetak hanya lembar yang tampil; `afterprint` membersihkan. Soal tanpa kunci tidak memuat tanda kunci; dengan kunci, opsi kunci tebal bercentang dan tabel *Kunci Jawaban* sama dengan `kuis.json`. Contoh PDF A4: LKPD 1 dua halaman, soal dengan kunci dua halaman |
| Teks `[MODUL]` lembar | Lulus: judul bagian sama dengan 02 §5.12 dan §6.4 |
| Pita Mode kelas | Lulus: ikon pita sejajar tepi kiri isi halaman (±1 px) di Mulai 1440 dan 390 px; tombol *Matikan* di tepi kanan isi di 1440 px dan ≥ 44 px di layar sentuh |
| no. 29 | Lulus: `Kamu menulis: "Diskusi kasus kelompok". Kenangan itu…` (Renungkan) dan `Kalian menulis: "Hak lansia atas rasa aman". Sudahkah…` (LKPD 1); tanda tanya dan seru tetap |
| Tanpa JavaScript | Lulus: daftar segmen, ketujuh panel, lima lipatan penuntun, dua tabel rubrik, dan pesan cadangan terbaca; sakelar, tombol proyektor, dan tombol cetak tidak tampil |
| Penyimpanan | Lulus: setelah semua kegiatan di `guru.html`, kunci satu-satunya `neraca-warga:v1` berisi hanya `versi`, `pengaturan`, dan `guru.timer` |

Kasus kalkulator (06 UJ-T3):

| Kasus | TP 1 | TP 2 | Keterangan |
| --- | --- | --- | --- |
| A | 78 | 100 | Pengayaan, karena kedua TP tercapai dan TP 2 ≥ 86 |
| B | 53 | 43 | Bimbingan tutor sebaya pada TP 1 dan TP 2 |
| C | 22 | 35 | Penjelasan ulang seluruh materi TP 1 dan TP 2 |
| D | 65 | 65 | Bimbingan tutor sebaya pada TP 1 dan TP 2 |
| E | 66 | 87 | Pengayaan, karena kedua TP tercapai dan TP 2 ≥ 86 |
| F | 43 | 8 | Bimbingan tutor sebaya pada TP 1; penjelasan ulang seluruh materi TP 2 |
| G | 100 | 48 | Bimbingan tutor sebaya pada TP 2. Pengayaan belum diberikan karena TP 2 belum tercapai. |

## Kinerja dan anggaran (04 §13)

JS dihitung seperti 04 §13: jumlah gzip -9 setiap berkas JS yang benar-benar dimuat, tanpa `tema-awal.js`, 1 KB = 1024 B.

| Halaman | Saat dimuat | Terberat | Batas |
| --- | --- | --- | --- |
| `guru.html` | 21,8 KB | 25,6 KB (panel Pendahuluan dan Inti 4) | 40 KB |
| `guru-penilaian.html` | 20,0 KB | 22,2 KB (setelah mencetak) | 40 KB |
| `baca-ham.html` (paling dekat batas) | — | 40 950 B (+15 B dari no. 29) | 40 960 B |

- **CSS (gzip):** `guru.css` 6,9 KB (batas 8 KB, P12); `utama.css` 27,0 KB (+195 B untuk pita Mode kelas; batas 32 KB); `cetak.css` 3,2 KB.
- **HTML:** `guru.html` 27,8 KB, `guru-penilaian.html` 29,5 KB (batas 30 KB).
- **Berat kunjungan pertama (gzip):** `guru.html` 111 KB (360 × 740) dan 108 KB (1440 × 900); `guru-penilaian.html` 107 KB dan 104 KB (batas 250 KB).
- **CLS saat dimuat** (CPU 4 kali lebih lambat): `guru.html` 0,0013 (360 × 740) dan 0,0001 (1440 × 900); `guru-penilaian.html` 0,0000. Batasnya 0,1.
- **Tata letak:** tanpa gulir mendatar di 1440, 1024, 820, 768, 390, 360, dan 320 px; 320 px dengan teks 200 % tanpa judul, kartu, atau tombol yang keluar layar.
- **Tampilan proyektor:** tinggi dokumen tepat 720 px (1280 × 720) dan 1080 px (1920 × 1080) di ketujuh segmen, tanpa gulir mendatar.

## Perbandingan dengan contoh

Tangkapan berdampingan (contoh di kiri, halaman asli di kanan; 390 dan 1440 px; terang dan gelap), tampilan proyektor (1280 × 720 dan 1920 × 1080, terang dan gelap), dan contoh cetak (LKPD 1, soal dengan kunci) diserahkan kepada YAN. Tata letak, warna, huruf, urutan pita, garis alur, kartu kelompok, dan tombol hijau penutup sama dengan contoh. Perbedaan yang disengaja tercatat di 03 §11.10 dan `docs/spek/NW-11.md` S1.

## Halaman lain tidak berubah

Dibandingkan piksel demi piksel antara `main` `0b684f9` dan hasil NW-11: 20 halaman (semua halaman selain dua halaman guru, termasuk Beranda `#materi`), 390 dan 1440 px, terang dan gelap (80 pasang), ditambah tampilan cetak 20 halaman.

- **Berbeda karena NW-11 (disengaja):** `tentang.html`, satu butir privasi baru "Segmen dan sisa waktu timer Mode Guru." (H-GURU-26), di layar dan saat dicetak.
- **Berbeda sesaat, bukan karena NW-11:** Amati 1440 dan 390 gelap (grafik), `baca-upaya.html` 1440 (2 baris kecil), `kasus-1.html` dan `kasus-2.html` 1440 (1–2 piksel di kepala). Saat ditangkap ulang, Amati sama persis, dan `baca-upaya.html` di `main` sendiri juga berbeda antartangkapan. Jadi perbedaan itu berasal dari waktu animasi.
- **Pita Mode kelas** di halaman siswa berubah tampilannya (sejajar isi halaman). Ini satu-satunya perubahan halaman siswa yang diizinkan, dan hanya tampil saat Mode kelas aktif.

## Uji manual aksesibilitas (06 §5)

Yang dikerjakan agen:

- Papan ketik saja di kedua halaman, termasuk tampilan proyektor (UJ-T2), tab Pendahuluan (panah, Home, End), lipatan penuntun dan rambu, kalkulator, dan kartu cetak.
- Axe WCAG 2.2 AA dan *best-practice* tanpa pelanggaran *serious* atau *critical*, tema terang dan gelap: `guru.html` biasa, proyektor dengan jawaban terungkap, Inti 4; `guru-penilaian.html` dengan hasil terisi dan kolom bergalat.
- Target sentuh ≥ 44 px di 320, 360, dan 1024 px (layar sentuh): tombol segmen, tombol timer, tab, pilihan kegiatan, roda, label sakelar, kolom angka, tombol cetak, ringkasan lipatan.
- Lebar 320 px dengan teks 200 %, mode kontras tinggi (aturan `forced-colors`), dan gerak dikurangi.

TalkBack dan NVDA tidak tersedia di sesi ini dan tetap menjadi uji manual sebelum rilis (06 §5).

## Pemeriksaan agen

- *Skill* `design-taste-frontend` (taste-skill v2.5.1, `952435f`) dipakai sebagai daftar periksa mutu dan lebar layar (390, 768, 1024, 1440, 1280 × 720, 1920 × 1080; terang dan gelap), tanpa tata letak, palet, atau huruf baru. Tidak ada foto, WebGL, atau *shader*, dan berkas kerja *skill* tidak ikut ZIP.
- Pelajaran GT-01: angka timer `white-space: nowrap` dan dibatasi `30cqi` sehingga tidak pernah melebihi kotaknya; target sentuh berukuran tetap (`--target-size`); CLS diukur dengan CPU 4 kali lebih lambat.

## Masalah yang ditemukan

| No | Uraian | Tindak lanjut |
| --- | --- | --- |
| 1 | Kalkulator dalam `<form>` tanpa tombol kirim melanggar AU-01 | Diganti `div` + `fieldset` (S1 butir 1) |
| 2 | `<html data-cetak>` membuat lembar cetak kosong, karena `cetak.css` menyembunyikan semua `[data-cetak]` | Atribut diganti `data-lembar` (S1 butir 2) |
| 3 | Aturan cetak Mode Guru di purwarupa juga mengenai `.kegiatan` di halaman stasiun | Dibatasi ke dua halaman guru (Catatan Bangun butir 3); cetak 20 halaman lain dibandingkan dan sama |
| 4 | Tombol keluar layar di 320 px dengan teks 200 % | Diperbaiki (Catatan Bangun butir 4) |
| 5 | Kolom jawaban LKPD terlempar ke halaman ketiga | Enam garis per kolom (Catatan Bangun butir 2) |
| 6 | Uji axe kalkulator sesekali gagal saat warna masih bertransisi | Uji menunggu transisi selesai sebelum axe |
| 7 | Uji lama `lkpd.spec.mjs` UJ-D7b mengharapkan gema bertitik dua | Diubah sesuai no. 29 |
| 8 | Uji halaman depan "ajakan gulir › Enter" sekali gagal saat mesin sibuk (Gerbang 2), lalu lulus 5 dari 5 kali | Tidak berkaitan dengan NW-11; dipantau |

### Modern Web Guidance

Versi *skill* `2026_12_03-43a3eefc`. Kueri *search* dan panduan yang di-*retrieve* tercatat di `docs/spek/NW-11.md` S16. Panduan wajib dari YAN: `progress-ring`, `motion`, `efficient-background-processing`, `forms`, `validate-input-after-interaction`, `responsive-table`, `persistent-top-layer-ui`, `app-menus`, `tabs`, `dialog`, `card`, `custom-elements`, `accessible-web-components`, `responsive-design`, `accessibility`. Panduan tambahan: `switch`, `progress`, `dynamic-sort`, `calculate-event-differentials`, `accessible-error-announcement`, `individual-transform-properties`, `html`, `performance`, `privacy`.

Yang diterapkan, dalam kata-kata sendiri:

- **`progress`, `progress-ring`**: batang timer adalah `<progress>` asli dengan teks sisa waktu yang terbaca; di mode kontras tinggi memakai warna sistem.
- **`motion`**: timer hanya berjalan setelah *Mulai* dan selalu bisa dijeda; tombol timer berganti label tanpa `aria-pressed`; gerak hanya `translate`, `scale`, `opacity`, dan mati saat gerak dikurangi.
- **`efficient-background-processing`**: tampilan timer tidak berdetak saat tab tersembunyi, lalu dihitung ulang seketika saat terlihat; waktunya tetap tepat karena dihitung dari waktu berakhir.
- **`tabs`**: dua tab Pendahuluan dengan pilihan mengikuti fokus, panah, Home, End; tab terpilih ditandai garis bawah, bukan warna saja.
- **`switch`**: sakelar Mode kelas adalah kotak centang asli dengan `role="switch"`; keadaan aktif/mati dibacakan dari sakelar itu sendiri.
- **`forms`, `validate-input-after-interaction`, `accessible-error-announcement`**: label di atas kolom, petunjuk rentang terhubung lewat `aria-describedby`, galat muncul setelah kolom ditinggalkan (`:user-invalid`) dengan `aria-invalid` yang selaras, dan hasil diumumkan sekali setelah berhenti mengetik.
- **`responsive-table`**: rubrik, KKTP, dan interval bertumpuk menjadi kartu berlabel di layar sempit.
- **`dynamic-sort`**: roda giliran memindah simpul yang ada, mengumumkan urutan sekali, dan fokus tetap di tombol.
- **`custom-elements`, `accessible-web-components`**: lima komponen baru *light DOM*, aman dipasang ulang, pendengar dilepas dengan `AbortController`, dan punya isi cadangan tanpa JavaScript.
- **`card`**: kartu cetak berisi tombol, tidak seluruh kartu menjadi tautan.
- **`accessibility`**: satu *live region* (`#pengumuman`); fokus tidak dipindah tanpa tindakan guru; pintasan papan ketik ditulis di layar dengan `<kbd>`.
- **`responsive-design`**: angka timer diukur dari lebar kotaknya (`container-type`, `cqi`), bukan dari lebar layar.
- **`html`**: `<output>` untuk hasil kalkulator, `<details name>` untuk penuntun, `<kbd>` untuk pintasan.
- **`performance`, `privacy`**: `nw-hk-proyektor.js`, `nw-roda.js`, dan `cetak-guru.js` dimuat dengan `import()` saat diperlukan; data baru yang disimpan hanya `guru.timer`, dan kalkulator tidak menyimpan apa pun.
- **`persistent-top-layer-ui`, `app-menus`, `dialog`**: dibaca, tidak dipakai, karena tampilan proyektor cukup berupa kelas di `<html>` dan tidak ada menu atau dialog baru.

Penyimpangan yang disengaja:

- Temporal tidak dipakai (`calculate-event-differentials`): timer menghitung mundur menit dan detik di satu perangkat, jadi `Date.now()` cukup, dan Temporal belum tersedia di semua peramban sasaran.
- *Polyfill* sakelar tidak dipakai (`switch`), karena proyek melarang skrip pihak ketiga; `role="switch"` ditulis langsung dan sakelar digambar dengan `appearance: none`.
- Batang, bukan cincin (`progress-ring`), mengikuti contoh yang disetujui YAN (P2).
