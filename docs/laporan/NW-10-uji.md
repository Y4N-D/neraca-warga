# Laporan Uji NW-10: Renungkan & Berkarya

Tanggal: 16 Desember 2026 · Versi situs: 0.1.0 · Penguji: agen Jalur A (satu sesi, izin YAN menyentuh folder semua jalur) · Acuan: `docs/spek/NW-10.md` (Rencana R0–R14, Spesifikasi S1–S14, Bangun B1–B6) · Dasar: `main` `a473c2d` · Lingkungan: Linux (sama dengan GitHub Actions), Node, Playwright dengan Chromium. Firefox dan WebKit tidak dapat diunduh di sesi ini (R0.1, P12 = A); uji bertanda `@lintas` untuk kedua peramban itu berjalan di GitHub Actions setelah *commit*.

## Ringkasan

**Lulus** untuk semua kriteria penerimaan NW-10 di 05-RENCANA-KERJA §4, `docs/spek/NW-10.md` S10, dan 06-RENCANA-UJI §4.7, dengan satu catatan: Firefox dan WebKit belum dijalankan di sesi ini.

`renungkan.html` dan `berkarya.html` kini halaman pola C seperti `contoh/renungkan.html` dan `contoh/berkarya.html`, tanpa pita CONTOH, label *tiruan*, pengalih pola, atau tanda [DRAF].

Renungkan berisi:

- Napas STOP. Panggung napas baru masuk ke kartu N-REN-03 setelah *Mulai* diketuk. Napas berjalan tiga siklus 4–2–6 detik, bisa dijeda dan dilanjutkan, dan berhenti sendiri saat tab tersembunyi. Bila gerak dikurangi, lingkaran diam, sedangkan aba-aba dan hitung mundur tetap berganti. Jawaban perasaan sesudahnya tidak disimpan.
- Refleksi a–d satu per satu, lalu Catatan Tempel bergaya kertas.
- *Salin refleksi* dan *Cetak*, yang mengambil isi dari lembar refleksi.
- Rekap perjalanan, yang hanya menampilkan baris yang datanya ada.

Berkarya berisi:

- Tugas dan rubrik. Di HP rubrik bertumpuk menjadi kartu berlabel.
- Bank data dan pasal, dengan tombol *Salin BD-n*.
- Ceklis enam butir yang tersimpan otomatis.
- N-BRK-04, yang muncul saat ceklis lengkap.

Renungkan berstatus *Selesai* (lencana *Perenung Bijak*) saat refleksi a–d terisi. Berkarya berstatus *Selesai* (lencana *Kreator Kampanye*, lalu *Warga Seimbang* bila semua lencana lain sudah didapat) saat ceklis lengkap. Mode kelas tidak menyimpan apa pun dari kedua halaman. Catatan masalah no. 2, 4, 6 (kini selesai untuk keenam stasiun), dan 18 selesai. Bangun juga menemukan dan memperbaiki no. 30 (`pakai-ingatan` di N-BRK-01).

## Hasil otomatis

| Pemeriksaan | Hasil |
| --- | --- |
| `npm run periksa` (AU-01 HTML, AU-02 kerangka, AU-03 data, AU-04 kesetiaan modul, AU-11 naskah, AU-12 ritme, aset, huruf) | **Lulus semua.** AU-04: 350 elemen HTML, 280 medan JSON, 0 temuan; AU-11: 13 naskah, 76 kartu, 16 halaman berkartu (Renungkan dan Berkarya kini berkartu), 0 temuan; AU-12: 16 halaman, 0 temuan |
| Playwright semua uji Chromium, `CI=1` | **586 uji: 586 lulus, 0 gagal** (14,5 menit). Sebelum NW-10: 535 |
| Uji baru `tests/uji/renungkan.spec.mjs` | 22 uji di Chromium (7 bertanda `@lintas`) |
| Uji baru `tests/uji/berkarya.spec.mjs` | 21 uji di Chromium (5 bertanda `@lintas`) |
| Uji lama yang diperluas | `pola-c.spec.mjs`: kedua halaman masuk daftar susunan pita, CLS saat dimuat, kontras tinggi, dan 320 px dengan teks 200 % (8 uji baru) |
| Firefox dan WebKit | Tidak dijalankan di sesi ini (unduhan peramban diblokir jaringan). Di GitHub Actions: 12 uji `@lintas` baru untuk tiap peramban |

Setelah uji penuh, dua baris kode mesin dipersingkat agar anggaran Bagian 3 tidak terlewati (lihat Kinerja). Perilakunya tidak berubah. `npm run periksa` dan 65 uji percakapan, Renungkan, serta Berkarya dijalankan ulang dan lulus semua.

## Skenario penerimaan

| Kode | Hasil |
| --- | --- |
| UJ-N1 | Lulus: napas tidak bergerak sebelum diketuk, juga setelah 10 detik. Setelah *Mulai*: "Tarik napas" 4 → "Tahan" 2 → "Hembuskan" 6 detik, "Siklus n dari 3 · d detik"; *Jeda* membekukan hitungan dan gerak selama 5 detik, *Lanjutkan* meneruskannya; pertanyaan perasaan muncul setelah siklus 3, di bawah panggung napas di dalam kartu N-REN-03 |
| IM-22 | Lulus: lingkaran dan Nara beranimasi hanya di `no-preference`; tab tersembunyi menjeda napas |
| UJ-N2 | Lulus: gerak dikurangi, tanpa animasi, `scale` tetap 0,82; aba-aba dan hitung mundur tetap berganti |
| UJ-D6 | Lulus: ketiga jawaban perasaan tidak ada di penyimpanan; hanya *Masih gelisah* menautkan *Butuh bantuan?* |
| UJ-N3 | Lulus: a–d satu per satu, tersimpan, pulih sebagai kartu ringkas setelah muat ulang; lembar refleksi terisi; Renungkan *Selesai*; *Perenung Bijak* |
| UJ-N4 | Lulus: dengan data, rekap memuat lima baris (misi, tebakan dan 641, kasus 3 dan temanya, nilai 70, "2 dari 4 refleksi terisi"); tanpa data, tanpa baris dan tanpa `{ }` |
| *Salin refleksi*, cetak | Lulus: papan klip berisi judul lembar, kelima pertanyaan, dan jawabannya. Saat dicetak hanya judul dan lembar refleksi yang terlihat; PDF A4 terbentuk |
| UJ-K1 | Lulus: enam tombol bernama "Salin BD-1" s.d. "Salin BD-6"; papan klip sama persis dengan teks BD-1; "Disalin!"; tombol tetap aktif |
| UJ-K2 | Lulus: `berkarya.bentuk` tersimpan; ceklis tersimpan per centang ("Tersimpan di perangkat ini") dan pulih; lengkap → Berkarya *Selesai*, *Kreator Kampanye*, N-BRK-04 muncul dengan fokus di dalamnya |
| UJ-K2b | Lulus: kunjungan ulang dengan ceklis lengkap menampilkan N-BRK-04 tanpa memindahkan fokus dan tanpa menggulir |
| UJ-K3 | Lulus: *Warga Seimbang* didapat bersama *Kreator Kampanye* bila enam lencana lain sudah ada |
| UJ-D5 | Lulus: N-REN-01 (teks, chip, cadangan), N-REN-08 lima bentuk berhuruf kecil, N-BRK-01 empat nilai (G2-1); *Ya* menyimpan bentuk dari ingatan Amati tanpa bertanya lagi (temuan 30), *Ganti bentuk* bertanya ulang |
| UJ-D7 | Lulus: enam kombinasi pasal N-BRK-03 memberi tanggapan sesuai aturan |
| UJ-D8 | Lulus: kedua halaman dengan papan ketik saja; fokus tidak pernah jatuh ke `<body>`; *live region* tanpa ucapan Nara |
| UJ-D10 | Lulus: Mode kelas memakai *Ungkap* di refleksi, tanpa pertanyaan perasaan; tidak menyimpan refleksi, bentuk, ceklis, status *Selesai*, kartu selesai, atau lencana; N-BRK-04 tetap muncul |
| UJ-D1 | Lulus: gelembung Nara pertama di layar pertama 360 × 740 pada kunjungan pertama dan kedua (Renungkan: atas 228 px; Berkarya: 258 px; bilah bawah 683 px) |
| UJ-V1, UJ-V4 | Lulus: satu kunci `neraca-warga:v1`; isinya hanya `versi`, `pengaturan`, `percakapan`, `progres`, `lencana`, `renungkan` (a–e) atau `berkarya` (`bentuk`, `ceklis`) |
| P7, *Ulangi percakapan* | Lulus: napas kembali ke pita STOP dalam keadaan diam dan tersembunyi; N-REN-01 dan N-REN-02 ditanyakan lagi |
| Rubrik | Lulus: 4 kriteria × skor 4–1 dan rumus; label sel bertumpuk di 360 px, tidak ada di 1440 px |
| Tanpa JavaScript, naskah gagal dimuat | Lulus: naskah STOP, simpulan, lima pertanyaan refleksi, tugas, rubrik, bank data, dan ceklis terbaca; tombol *Cetak* dan *Salin* tidak tampil tanpa JavaScript (perbaikan B5); saat naskah gagal, ceklis tetap tersimpan |

## Kinerja dan anggaran (04 §13)

JS dihitung seperti 04 §13: jumlah gzip -9 setiap berkas JS yang benar-benar dimuat halaman, tanpa `tema-awal.js`, 1 KB = 1024 B.

| Halaman | Saat dimuat | Setelah semua kartu | Batas |
| --- | --- | --- | --- |
| `renungkan.html` | 37,0 KB | 38,8 KB | 40 KB |
| `berkarya.html` | 35,3 KB | 37,1 KB | 40 KB |
| `baca-ham.html` (paling dekat batas) | 38,6 KB | 39,98 KB (40 935 B, dengan `notifikasi.js`) | 40 KB |

- **Modul baru (gzip):** `nw-napas.js` 2,4 KB, `nw-ceklis.js` 0,9 KB, `halaman/renungkan.js` 0,7 KB, `halaman/berkarya.js` 0,7 KB, `teks-renungkan.js` 0,3 KB, `teks-salin.js` 0,2 KB. Semuanya hanya dimuat halaman yang memakainya.
- **Modul bersama:** bertambah 42 B (`nw-tanya.js` +30 B, `percakapan.js` +12 B). Keduanya dipersingkat setelah pengukuran, karena versi pertama (+246 B) membuat `baca-ham.html` 40,2 KB pada keadaan terberat. `nw-salin.js` (+138 B) hanya dimuat halaman yang punya tombol salin; `teks-lkpd.js` berkurang 78 B. LKPD tidak berubah berarti: dibuka pertama kali 38,9 KB.
- **CSS (gzip):** `stasiun.css` 10,6 KB (batas 16 KB), `cetak.css` 2,4 KB, `lkpd.css` 4,1 KB (batas 8 KB). `utama.css` tidak berubah: 27 451 B (26,8 KB; batas 32 KB).
- **Berat:** HTML 15,0 KB dan 17,3 KB (batas 30 KB). Berat kunjungan pertama 119 KB dan 117 KB (batas 250 KB).
- **CLS:** dihitung menurut definisinya (jendela sesi; pergeseran dalam 500 md setelah masukan tidak dihitung), dengan CPU 4 kali lebih lambat. Hasilnya: saat dimuat 0,000–0,009; sepanjang semua jalur Renungkan (dijawab, dilewati semua, napas) 0,000 di 360 × 740 dan ≤ 0,009 di 1440 × 900; Berkarya ≤ 0,033. Batasnya 0,1.
- **Perbaikan CLS yang diperlukan:** sebelum B1–B3, nilainya sampai 0,21 (napas masuk ke kartu), 0,26 (rekap dan refleksi dilewati, 360 × 740), dan 0,23 (Berkarya dimuat, 360 × 740). Rinciannya di `docs/spek/NW-10.md` B1–B3.
- **Tata letak:** tanpa gulir mendatar di 1440, 1024, 820, 768, 390, 360, dan 320 px. Di 320 px dengan teks 200 %, luberan tersisa 34 px (Renungkan) dan 6 px (Berkarya), seluruhnya di dalam kartu Nara. Ini temuan lama no. 27, yang ditujukan ke NW-12; uji pola C (judul dan kartu tidak keluar layar) lulus.

## Perbandingan dengan contoh

Tangkapan berdampingan (contoh dan halaman asli, terang dan gelap, 390 dan 1440 px, seluruh halaman) diserahkan kepada YAN bersama hasil ini. Contoh menampilkan keadaan antara (tombol pilihan yang masih terbuka), sedangkan halaman asli ditangkap setelah alur dijalankan. Perbedaannya yang disengaja:

- Tanpa pita CONTOH, label *tiruan*, catatan kuning, pengalih pola, dan tanda [DRAF].
- Panggung napas ada di dalam kartu N-REN-03, setelah ketukan *Mulai* (P7).
- Hitung mundur tampil di kedua mode gerak (G2-4).
- *Cetak* hanya dengan JavaScript; lembar refleksi tersembunyi secara visual selama mesin berjalan (P6).
- Tombol salin bernama "Salin BD-n" bagi pembaca layar.
- Notifikasi lencana tampil sesaat di bawah kepala halaman setelah ceklis lengkap.

Tata letak, warna, huruf, ukuran kartu, dan urutan pita sama dengan contoh.

## Halaman lain tidak berubah

Halaman yang dilindungi dibandingkan piksel demi piksel antara `main` `a473c2d` dan hasil NW-10: 20 halaman dan keadaan, termasuk Beranda `#materi`, LKPD L10, dan 404, masing-masing di 390 dan 1440 px dengan tema terang dan gelap (80 pasang). **Tidak ada perbedaan yang berasal dari NW-10.**

Beberapa pasang sempat berbeda di wilayah kecil, misalnya kepala Amati 1440 dan grafik Amati 390. Wilayah itu berpindah-pindah tiap kali ditangkap ulang, dan wilayah yang sama juga berbeda saat `main` dibandingkan dengan dirinya sendiri. Jadi perbedaan itu berasal dari waktu animasi, bukan dari perubahan kode.

Dua perubahan modul bersama hanya bekerja bila halaman memintanya:

- `data-jeda-berpikir` hanya dipasang di Renungkan dan Berkarya.
- `pakai-ingatan` dengan `dari` hanya dipakai N-BRK-01.

## Uji manual aksesibilitas (06 §5)

Yang dikerjakan agen:

- Papan ketik saja di kedua halaman (UJ-D8).
- Axe WCAG 2.2 AA dan *best-practice* di tema terang dan gelap, tanpa pelanggaran *serious* atau *critical*: pembuka, napas berjalan dan dijeda, refleksi terisi, Catatan Tempel, rekap, bank data setelah disalin, pasal, ceklis lengkap dengan notifikasi.
- Mode kontras tinggi lewat uji pola C.
- Target sentuh ≥ 44 px di 320, 360, dan 1024 px.
- Lebar 320 px dengan teks 200 %.
- Gerak dikurangi.

TalkBack dan NVDA tidak tersedia di sesi ini dan tetap menjadi uji manual sebelum rilis (06 §5).

## Pemeriksaan agen

- *Skill* `design-taste-frontend` (taste-skill v2.5.1, `952435f`) dipakai sebagai daftar periksa mutu dan lebar layar, tanpa mengubah gaya GT-01 s.d. GT-03. Tidak ada foto, WebGL, atau *shader*, dan berkas kerja *skill* tidak ikut ZIP.
- Pelajaran GT-01: baris yang hampir penuh diberi kelonggaran ≥ 32 px, dan target sentuh diberi ukuran tetap (tombol *Salin refleksi* dan *Cetak* `max(var(--target-size), 2.75rem)`).

## Masalah yang ditemukan

| No | Uraian | Tindak lanjut |
| --- | --- | --- |
| 1 | CLS di atas 0,1 saat napas masuk ke kartu, saat kartu Renungkan dijawab atau dilewati di HP, dan saat Berkarya dimuat | Diperbaiki (B1–B3) |
| 2 | *Ya* di N-BRK-01 tidak memakai ingatan Amati (cacat mesin sejak NW-04) | Diperbaiki (B4), catatan masalah no. 30 |
| 3 | Tombol *Cetak* tampak tanpa JavaScript | Diperbaiki (B5) |
| 4 | Pergeseran ~600 md setelah ketukan juga ada di mesin untuk halaman lain, walau terukur ≤ 0,04 | Catatan masalah no. 31, untuk NW-12 |
| 5 | Tanda baca gema (G2-5) | Catatan masalah no. 29, tidak diubah |
| 6 | Kartu Nara meluber di 320 px dengan teks 200 % | Temuan lama no. 27, NW-12 |

### Modern Web Guidance

Versi *skill* `2026_12_03-43a3eefc`. Panduan di-*retrieve* di Gerbang 2 dan disimpan di folder kerja di luar repositori. Panduan wajib dari YAN: `motion`, `copy-button`, `forms`, `responsive-table`, `animate-element-entry-exit`, `scroll-entry-exit-effects`, `card`, `progress`, `custom-elements`, `accessible-web-components`, `responsive-design`, `accessibility`. Panduan tambahan: `checkbox`, `brand-consistent-forms`, `dynamic-sibling-animations`, `individual-transform-properties`, `physics-based-easing`, `html`, `performance`, `privacy`, `natural-interactions`, `css-layout`, `form-fields-automatically-fit-contents`, `child-state-based-styling`, `content-first-noise-reduction`, `respect-os-text-scale`. Kueri *search* tercatat di `docs/spek/NW-10.md` S13. Saat Bangun ditambah kueri "layout shift after user input"; hasilnya `skeleton`, `forms`, dan panduan huruf, tanpa panduan yang khusus untuk pergeseran setelah masukan.

Yang diterapkan, dalam kata-kata sendiri:

- **`motion`**: napas 36 detik baru mulai setelah diketuk dan selalu punya tombol *Jeda*/*Lanjutkan* asli tanpa `aria-pressed`. Gerak dikurangi tidak menggantikan tombol jeda. Yang dianimasikan hanya `scale` dan `translate`.
- **`efficient-background-processing`**: napas berhenti saat tab tersembunyi.
- **`copy-button`**: gelembung "Disalin!" adalah *live region* di luar tombol dan disembunyikan dengan `opacity`. Tombol tidak dinonaktifkan. Nama tombol dibedakan dengan teks tersembunyi ("Salin BD-1"), bukan `aria-label` yang berbeda dari teks terlihat.
- **`checkbox`, `brand-consistent-forms`, `child-state-based-styling`, `forms`**: ceklis memakai kotak centang asli dalam `fieldset` dengan `legend`, diwarnai `accent-color`, dan barisnya bergaya lewat `:has(:checked)`. Status simpan diumumkan sekali.
- **`responsive-table`**: rubrik ada di wadah bergulir bernama dan bertumpuk menjadi sel berlabel di wadah sempit.
- **`progress`**: posisi napas terbaca sebagai teks "Siklus n dari 3"; titik siklus hanya hiasan.
- **`dynamic-sibling-animations`, `animate-element-entry-exit`**: baris rekap masuk berurutan dengan jeda 80 md lewat `:nth-child()`, hanya di `no-preference`.
- **`accessibility`**: fokus hanya pindah ke isi baru karena tindakan siswa. N-BRK-04 pada kunjungan ulang tidak merebut fokus. Aba-aba napas tidak diumumkan berulang.
- **`custom-elements`, `accessible-web-components`**: `<nw-napas>` dan `<nw-ceklis>` *light DOM*, aman dipasang ulang (napas berpindah ke kartu dan kembali saat *Ulangi percakapan*), pendengar dilepas dengan `AbortController`, dan punya isi cadangan tanpa JavaScript.
- **`css-layout`, `respect-os-text-scale`, `responsive-design`, `card`**: `min-inline-size: 0` pada ceklis agar teks besar tidak meluber; bank data memakai kisi `auto-fit` `minmax(16rem, 1fr)`.
- **`performance`, `privacy`**: kode NW-10 hanya dimuat di halamannya, dan tambahan modul bersama dibuat sekecil mungkin. Data baru yang disimpan hanya `berkarya.ceklis`, sedangkan jawaban perasaan tidak disimpan.

Penyimpangan yang disengaja:

- Web Animations API dipakai untuk lingkaran napas, karena gerak 4–6 detik harus dijeda dan dilanjutkan tepat bersama hitung mundur.
- Tanpa elemen `<progress>` untuk siklus napas, karena tiga titik mengikuti contoh dan posisinya sudah tertulis sebagai teks.
- `sibling-index()` tidak dipakai, karena belum *Baseline*.
- Titik berpikir Nara di dua halaman ini dipendekkan menjadi 250 md (B2). Ini keputusan pengukuran CLS, bukan aturan MWG.
