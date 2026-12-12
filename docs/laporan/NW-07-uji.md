# Laporan Uji NW-07: Interaktif Ruang Baca

Tanggal: 12 Desember 2026 · Versi situs: 0.1.0 · Penguji: agen Jalur A (satu sesi, izin YAN menyentuh folder semua jalur) · Acuan: `docs/spek/NW-07.md` (Rencana R1–R14, Spesifikasi S1–S14, Catatan Bangun 1–15) · Dasar: `main` `4333661` · Lingkungan: Linux (sama dengan GitHub Actions), Node 22, Playwright 1.63 dengan Chromium, Firefox, dan WebKit

## Ringkasan

**Lulus** untuk semua kriteria penerimaan NW-07 di 05-RENCANA-KERJA §4, `docs/spek/NW-07.md` S9, dan 06-RENCANA-UJI §4.4.

Kelima kegiatan Ruang Baca kini berjalan di pita potongannya masing-masing, tanpa label tiruan:

- **Bagian 1, Kartu Masalah**: empat lipatan a–d. Isinya sama persis dengan butir bacaan, dan setiap kartu bertautan ke LKPD kasusnya.
- **Bagian 2, Pasangan Seimbang**: tujuh hak di kolom kanan dan tujuh kewajiban acak di kolom kiri. Siswa mengetuk satu kartu dari kolom mana pun lalu pasangannya. Petunjuk muncul setelah dua kali keliru pada hak yang sama. Tidak ada seret-lepas.
- **Bagian 3, Tebak Pasal dan Peta Pasal**: tiga soal Tebak Pasal di kartu Nara, lalu Peta Pasal 17 entri dalam dua kelompok (Bab XA 10 pasal, di luar Bab XA 7 pasal), kolom cari, dan dialog berisi pokok pengaturan dan jenisnya. Pasal yang sudah dibuka diberi centang yang tersimpan.
- **Bagian 4, Pohon Peradilan dan *Siapa yang Menangani?***: pohon lipatan dari kekuasaan kehakiman sampai jenjang pengadilan, serta permainan dua babak (lima situasi per babak) dengan tanggapan dan alasan, hasil akhir, dan *Main lagi*.

Kartu Nara yang menunggu kegiatan (N-RB2-06, N-RB4-05) baru muncul setelah kegiatannya selesai. Isi materi dan naskah Nara tidak berubah; semua isi kegiatan diambil dari 02. Tanpa JavaScript, tabel Bab XA, lipatan, dan pesan cadangan tetap tampil.

Pekerjaan kecil catatan masalah: no. 12 selesai; no. 26 selesai untuk Beranda (jarak kecil di atas kartu Nara Beranda hilang, selain itu Beranda tidak berubah).

## Hasil otomatis

| Pemeriksaan | Hasil |
| --- | --- |
| `npm run periksa` (AU-01 HTML, AU-02 kerangka, AU-03 data, AU-04 kesetiaan modul, AU-11 naskah, AU-12 ritme, aset, huruf) | **Lulus semua.** AU-02: aturan baru `baca.css` tepat setelah `utama.css` di empat halaman bagian, dan tidak di halaman lain. AU-04: 207 elemen HTML (sebelumnya 203), 280 medan JSON, 0 temuan. AU-11 dan AU-12: 8 halaman berkartu, 0 temuan. Aset: 49 simbol ikon (tambah `ikon-lembaga`). Huruf: semua karakter tersedia |
| Playwright Chromium, semua uji | **460 uji: 460 lulus, 0 gagal** (sebelumnya 447; 13 uji baru). Satu putaran sebelumnya gagal di tiga uji; ketiganya diperbaiki (Masalah no. 2 dan 4) lalu semua uji diulang |
| Playwright Firefox dan WebKit (`@lintas`, `CI=1`) | **182 uji: 182 lulus** (Firefox 91, WebKit 91; sebelumnya 86 dan 86). Putaran pertama: UJ-D8 gagal di Firefox karena uji menekan `Tab` maju dari kartu hak ke kolom Kewajiban yang berada sebelumnya, sehingga fokus harus memutari seluruh halaman; uji kini memakai `Shift+Tab` untuk arah itu (Masalah no. 4), lalu Firefox dan WebKit diulang |
| Uji baru `tests/uji/baca-interaktif.spec.mjs` | 11 uji: UJ-R3, UJ-R4, UJ-R5, UJ-R7 s.d. UJ-R11, CLS dengan jangkar `#peta-pasal`, axe tema terang dan gelap |

**Keadaan awal** (dasar `4333661`, sebelum Bangun): Playwright Chromium mencapai 274 dari 447 uji tanpa kegagalan sebelum dihentikan untuk mulai membangun; NW-06 mencatat 446 dari 447 lulus pada dasar yang sama kecuali dokumen.

**Uji lama yang diperluas atau diubah:**

- `ruang-baca.spec.mjs`: uji "kartu NW-07 tidak tampil" diganti alur penuh keempat bagian yang memainkan kegiatan dan menekan *Lanjut* Tebak Pasal; UJ-D4 (`baca-ham.html#peta-pasal`) kini memeriksa 17 kotak, tanpa tabel, dan judul pita terlihat; UJ-D8 kini memainkan Pasangan Seimbang dan kartu N-RB2-06 dengan keyboard saja, karena kartu penunggu sekarang muncul.
- `tampilan.spec.mjs`: target sentuh kartu pasangan, kotak pasal, kolom cari, `summary`, daun pohon, pilihan dan tombol lanjut *Siapa* (360 dan 1024 px).
- `tests/periksa-kerangka.mjs`: `baca.css` wajib di empat halaman bagian, tepat setelah `utama.css`.
- `tests/periksa-naskah.mjs`: blok `data-ritme="rujukan"` di dalam potongan tidak dihitung dalam batas 150 kata (Kartu Masalah mengulang butir a–d); dua uji diri baru.
- `tests/uji/bantu-baca.mjs` (baru): data dan pembantu memainkan Pasangan Seimbang dan *Siapa*.

## Skenario uji penerimaan

| Kode | Hasil |
| --- | --- |
| UJ-R3 | Lulus: keliru dua kali pada PS-1 → petunjuk tampil; keliru sekali pada PS-1 dan sekali pada PS-2 → belum ada petunjuk; boleh mulai dari kewajiban; ketujuh pasangan tepat → kalimat selesai, `nw:selesai`, `ruangBaca.pasanganSelesai`, kolom tersembunyi; urutan kolom Kewajiban lalu Hak |
| UJ-R4 | Lulus: 17 kotak (10 dan 7); "28J" → satu kotak, "1 pasal", pengumuman "1 pasal ditemukan." sekali; "zzz" → "Tidak ada pasal yang cocok."; dialog *Pasal 28J* berisi pokok kewajiban menghormati HAM orang lain dan jenis *Kewajiban*; `Esc` menutup dan fokus kembali ke kotak; centang pulih setelah dimuat ulang; Pasal 24 ayat (2) berjenis *Kelembagaan* |
| UJ-R5 | Lulus: SM-06 dijawab *Peradilan Tata Usaha Negara* → "Tepat!" dengan alasan; satu situasi keliru → "Belum tepat. Yang menangani: …"; satu putaran 5 + 5; hasil "Kamu menjawab {n} dari 10 situasi dengan tepat."; `ruangBaca.siapaSkor`; *Main lagi* kembali ke babak 1 |
| UJ-R7 | Lulus: keenam jangkar tanpa `data-nanti`; N-RB2-06 tidak ada sebelum pasangan ketujuh dan ada sesudahnya; N-RB4-05 tidak ada sebelum hasil dan ada sesudahnya |
| UJ-R8 | Lulus: Tebak Pasal tiga soal dengan tanggapan bersama yang menyebut jumlah tepat; *Lanjut* berada setelah Peta Pasal di DOM dan di layar; judul *Peta Pasal* tersembunyi sebelum kartu N-RB3-05 dan terlihat sesudahnya |
| UJ-R9 | Lulus: empat Kartu Masalah tertutup, `Enter` membuka, isi sama persis dengan butir `#masalah-b`, tautan ke `kasus-2.html`; pohon: akar dan Mahkamah Agung terbuka, empat lingkungan terlihat, *Peradilan Umum* dibuka dengan keyboard |
| UJ-R10 | Lulus dengan `Tab`, `Enter`, `Spasi`, `Esc` saja: Pasangan Seimbang, Peta Pasal (cari, buka, tutup), dan *Siapa* sampai hasil; fokus tidak jatuh ke `body` saat kartu menyatu atau situasi berganti; pengumuman tidak memuat ucapan Nara |
| UJ-R11 | Lulus: di Mode kelas `ruangBaca` tetap kosong setelah ketiga permainan; tanpa JavaScript tabel Bab XA, lipatan, dan pesan cadangan tampil; gerak dikurangi → tidak ada animasi `translate`, `rotate`, atau `scale` |
| UJ-D1 | Lulus. Tepi atas gelembung Nara pertama di HP 360 × 740: Bagian 1 307 px, Bagian 2 307 px, Bagian 3 341 px, Bagian 4 341 px (batas 380 px) |
| UJ-D4, UJ-D8 | Lulus (uji lama yang disesuaikan, lihat di atas) |
| Cetak | Lulus (diperiksa sebagai PDF A4): Kartu Masalah dan Pohon Peradilan tercetak dengan lipatan terbuka; kotak pasal dan pasangan yang sudah seimbang tercetak; kolom cari, tombol permainan, dialog, dan pita *Siapa yang Menangani?* tidak dicetak (Catatan Bangun 14) |

## Kinerja dan anggaran (04 §13)

| Ukuran | Hasil | Batas |
| --- | --- | --- |
| JS Bagian 1 saat dimuat / paling banyak setelah semua kartu (tanpa `tema-awal.js`) | 34,8 KB / 36,2 KB | 40 KB |
| JS Bagian 2 | 38,0 KB / 39,4 KB | 40 KB |
| JS Bagian 3 | 38,2 KB / 39,6 KB | 40 KB |
| JS Bagian 4 | 37,5 KB / 38,9 KB | 40 KB |
| JS Mulai saat dimuat / setelah semua kartu | 37,8 KB / 39,6 KB (naik 0,1 KB karena `percakapan.js`) | 40 KB |
| `utama.css` | 27,5 KB (turun sedikit; aturan `.peta-pasal-bagian` dihapus) | 32 KB |
| `baca.css` | 4,6 KB | 8 KB |
| HTML Bagian 1–4 | 19,4 / 14,4 / 21,5 / 18,2 KB (4,7 / 4,0 / 5,2 / 4,7 KB gzip) | 30 KB |
| Berat halaman Bagian 1–4 (gzip, kunjungan pertama) | 110,5 / 113,6 / 115,4 / 113,6 KB | 250 KB |
| CLS 1440, 1024, 820, 768, 390, 320 px saat dimuat | 0 di keempat halaman | 0,1 |
| CLS `baca-ham.html#peta-pasal`, 360 × 740 dan 1440 × 900, CPU 4 kali lebih lambat | ≤ 0,1 (uji otomatis) | 0,1 |

JS diukur seperti NW-06 (gzip -9). Untuk halaman bagian, angka kedua adalah batas atas: JS saat dimuat ditambah `inti/notifikasi.js` (1,4 KB), satu-satunya modul yang masih bisa menyusul. Kode kegiatan hanya dimuat di halaman yang memakainya lewat `halaman/baca-*.js`, jadi Mulai, Amati, dan Ruang Baca tidak bertambah selain 0,1 KB di mesin percakapan. Bagian 3 dan Mulai sekarang paling dekat ke batas.

## Perbandingan dengan contoh

Tangkapan berdampingan setiap kegiatan (kiri contoh atau purwarupa yang disetujui di Gerbang 2, kanan hasil bangun) dibuat pada 390 dan 1440 px, tema terang dan gelap, dan diserahkan bersama paket ini. Hanya Peta Pasal dan Tebak Pasal yang punya contoh di `contoh/`. Perbedaan yang disengaja:

- **Peta Pasal**: 17 entri dalam dua kelompok (keputusan P3), bukan 10 kotak; kisi empat kolom di 1440 px seperti purwarupa; label [DRAF] dan tanda tiruan tidak ada karena H-RB-08 s.d. H-RB-11 sudah disetujui.
- **Tebak Pasal**: jawaban siswa tampil sebagai gelembung jawaban, bukan daftar pilihan bercentang (cara kerja kartu NW-04, sama seperti NW-06).
- **Kartu Masalah dan Pohon Peradilan**: panah lipatan memakai ikon chevron yang berputar, bukan panah (Catatan Bangun 4).
- **Pasangan Seimbang**: urutan kewajiban acak di setiap permainan, jadi susunan kolom kiri berbeda dari purwarupa.

## Halaman lain tidak berubah

Perbandingan piksel 36 tangkapan (halaman depan, Beranda, Mulai, Amati, Ruang Baca, Glosarium, Tentang, luring, 404; 390 dan 1440 px; terang dan gelap) sebelum dan sesudah NW-07:

- **31 tangkapan sama persis.**
- **Beranda (4 tangkapan)**: satu-satunya perubahan adalah jarak 12 px di atas kartu Nara pertama yang hilang (no. 26). Bagian di atas jarak itu berbeda paling banyak 1 tingkat warna (gradien latar). Bagian di bawahnya sama setelah digeser 12 px, kecuali beberapa baris tepi huruf yang berbeda karena penghalusan tepi (di 390 px: 86 piksel dari sekitar 1,1 juta).
- **Amati 390 px terang**: wilayah sampul video berbeda karena gambar sampul `loading="lazy"` belum termuat saat difoto. Perbedaan di tempat yang sama juga muncul antara dua tangkapan *sebelum* perubahan (Amati 390 px gelap), jadi ini derau, bukan perubahan tampilan. Pada pemotretan kedua, Amati 1440 px terang sama persis.

## Uji manual aksesibilitas (06 §5)

- [x] **Keyboard saja**: ketiga permainan dan kedua lipatan selesai dengan `Tab`, `Enter`, `Spasi`, `Esc` (UJ-R9, UJ-R10, UJ-D8). Urutan fokus sama dengan urutan tampil: Kewajiban lalu Hak (P4). Setelah pasangan tepat, fokus pindah ke kartu hak berikutnya; setelah situasi berganti, fokus pindah ke teks situasi; setelah dialog ditutup, fokus kembali ke kotak pasal. Fokus tidak terjebak.
- [x] **Cincin fokus** terlihat di tema terang dan gelap (tangkapan dialog pasal dan Peta Pasal: kotak *Pasal 28G* bercincin setelah dialog ditutup).
- [x] **Pembaca layar** (diperiksa lewat pohon aksesibilitas Chromium, bukan NVDA atau TalkBack): *Pasangan Seimbang* `h2`; kelompok bernama *Kewajiban* dan *Hak*; kartu terpilih terbaca *ditekan*; pasangan yang sudah menyatu diawali "sudah seimbang:". Kolom cari bernama *Cari pasal* di dalam `search`; kelompok kotak bernama judul kelompoknya; kotak pasal terbaca "Pasal 28A Hak" dan menjadi "… sudah dibuka" setelah dibuka. Dialog bernama *Pasal 28A* dengan judul `h2` dan tombol *Tutup*. Pilihan *Siapa* adalah tombol dalam grup yang diberi nama oleh teks situasi; setelah dijawab terkunci dan umpan baliknya ("Tepat!" atau "Belum tepat. Yang menangani: …") diumumkan sekali. Hasil akhir tidak diumumkan karena fokus sudah pindah ke kalimat hasil (Catatan Bangun 7). Pengumuman cari ditunda 500 md dan tidak diulang bila sama.
- [x] **Zoom 200 % dan 320 px**: tidak ada gulir mendatar (uji K10 lulus untuk keempat halaman). Pada pemeriksaan pertama dua kartu pasangan meluber 5 sampai 7 px di 320 px; diperbaiki (Catatan Bangun 13).
- [x] **Forced colors**: kartu pasangan, kotak pasal, pilihan *Siapa*, dan cabang pohon bergaris; kartu terpilih, pilihan *Siapa* yang dipilih, dan Kartu Masalah yang terbuka bergaris `Highlight`; garis pohon memakai `CanvasText`; ikon tanda (centang, silang) tetap terlihat.
- [x] **Gerak dikurangi**: tidak ada goyang, pegas, atau pertumbuhan cabang; keadaan akhir sama (UJ-R11).
- [x] **Tidak hanya warna**: pasangan tepat bertanda ikon neraca dan teks tersembunyi; jawaban *Siapa* bertanda ikon centang atau silang dan kata "Tepat!" atau "Belum tepat."; pasal yang sudah dibuka bertanda centang dan teks; jenis pasal bertanda ikon dan nama.
- [x] **Target sentuh ≥ 44 px**: diuji otomatis di 360 dan 1024 px untuk semua kontrol kegiatan.
- [x] **Kartu percakapan**: kartu NW-07 memakai mesin yang sama; pengumuman kegiatan tidak memuat ucapan Nara (UJ-R10).

Tidak diuji dengan NVDA atau TalkBack sungguhan di sesi ini; diusulkan masuk uji perangkat D4 dan D6.

## Pemeriksaan agen

- **Lebar 1440, 1024, 820, 768, 390, 320 px** (semua potongan dan lipatan dibuka): tidak ada gulir mendatar, tidak ada kontrol yang meluber.
- **Pelajaran GT-01 (teks Linux lebih lebar)**: baris satu-baris dengan sisa < 32 px hanya tiga kartu Pasangan di 1024 dan 1440 px (sisa 6, 16, dan 25 px) dan dua daun pohon di 320 px (sisa 27 dan 28 px). Semuanya boleh berbaris dua: kartu dan daun tidak bertinggi tetap dan kartu lain di kolom yang sama sudah dua baris, jadi bila hurufnya lebih lebar, kartu itu hanya bertambah satu baris tanpa merusak susunan. Di Windows teks lebih sempit, jadi baris itu tidak akan pindah.
- **Taste** (`leonxlnx/taste-skill` v2.5.1): tata letak, palet, dan huruf tidak diundi ulang; semua kegiatan memakai bahan yang sudah ada (panggung `.kegiatan`, tombol pilihan kartu Nara, warna dan ikon hak/kewajiban, Nara kecil) dan disetujui sebagai purwarupa di Gerbang 2. Dari daftar periksa skill dipakai butir yang berlaku untuk halaman belajar: tepi blok rata tanpa gulir mendatar, target sentuh 44 px, keadaan terpilih tanpa mengubah ukuran, gerak dikurangi tanpa isi yang tersembunyi, kontrol bernama, label terlihat. Skrip pemeriksa skill tidak dijalankan. Tanpa foto, WebGL, atau shader; berkas kerja skill disimpan di luar repositori dan tidak ikut paket.
- **Ikon baru** `ikon-lembaga` (Lucide `landmark`) dibuat ulang lewat `docs/aset/alat/buat-sprite.mjs`, tercatat di `docs/aset/README.md`, dan diperiksa `periksa-aset.mjs` (49 simbol).

## Masalah yang ditemukan

| No | Uraian | Tingkat | Status |
| --- | --- | --- | --- |
| 1 | Mesin percakapan tidak membuka potongan `buka` pada langkah `tanya-pilih`, sehingga `rb2-contoh` dan `rb4-siapa` tidak pernah terbuka | Tinggi | Diperbaiki (`percakapan.js`, Catatan Bangun 2) |
| 2 | Lompatan judul `h1` → `h3` di Bagian 2 karena pita Pasangan Seimbang tidak punya `h2` | Sedang | Diperbaiki: judul *Pasangan Seimbang* dan *Kartu Masalah* menjadi `h2` dengan rupa yang sama (Catatan Bangun 11) |
| 3 | Dua kartu pasangan meluber 5 sampai 7 px di 320 px | Rendah | Diperbaiki (Catatan Bangun 13) |
| 4 | Uji UJ-R9 gagal saat semua uji berjalan bersamaan (fokus berpindah ke kartu Nara di tengah uji); UJ-D8 belum memainkan kegiatan, lalu di Firefox fokus memutari halaman saat berpindah ke kolom Kewajiban | Rendah | Diperbaiki di uji (Catatan Bangun 12 dan 15) |
| 5 | JS Bagian 3 dan Mulai 39,6 KB pada keadaan terberat, dekat batas 40 KB | Sedang | Diukur ulang di setiap fitur yang menambah modul inti; ditinjau di NW-12 bersama catatan NW-06 |
| 6 | Pembaca layar sungguhan (NVDA, TalkBack) belum dicoba untuk kegiatan NW-07 | Rendah | Uji perangkat D4 dan D6 |

### Modern Web Guidance

Versi *skill* `2026_12_03-43a3eefc`. Teks panduan disimpan di folder kerja di luar repositori. Tiga belas panduan wajib dari pesan YAN di-*retrieve* di awal sesi: `dialog`, `animate-to-from-top-layer`, `accordion`, `animate-to-intrinsic-sizes`, `html`, `physics-based-easing`, `drag-and-drop`, `card`, `motion`, `custom-elements`, `accessible-web-components`, `responsive-design`, `accessibility`. Sepuluh pencarian dijalankan di Gerbang 2 (daftar di `docs/spek/NW-07.md` S13), lalu sebelas panduan tambahan di-*retrieve*: `css-layout`, `light-dismiss-a-dialog`, `prevent-page-scroll-under-modal-dialog`, `search-hidden-content`, `interactive-content-reveal`, `dynamic-sibling-animations`, `individual-transform-properties`, `animate-element-entry-exit`, `forms`, `natural-interactions`, dan `child-state-based-styling`.

Yang diterapkan, dalam kata-kata sendiri:

- **`dialog`, `light-dismiss-a-dialog`, `prevent-page-scroll-under-modal-dialog`**: dialog pasal dibuka dengan `showModal()`, bernama lewat `aria-labelledby`, ditutup lewat `<form method="dialog">` dengan *Tutup* sebagai fokus awal; `closedby="any"` dengan cadangan ketuk-di-luar untuk peramban yang belum mendukungnya; gulir halaman di belakang ditahan dengan `overscroll-behavior: contain`, tanpa mengunci `body`.
- **`animate-to-from-top-layer`**: dialog dan latarnya muncul dan hilang dengan `opacity` dan `scale` lewat `@starting-style` dan `transition-behavior: allow-discrete`, hanya bila gerak tidak dikurangi.
- **`accordion`, `animate-to-intrinsic-sizes`**: Kartu Masalah dan Pohon Peradilan memakai `<details>` asli, tidak eksklusif, tanpa judul di dalam `summary` dan tanpa navigasi panah buatan; tinggi isi beranimasi lewat `::details-content` dengan `interpolate-size` yang dibatasi pada lipatan kegiatan.
- **`html`, `forms`, `search-hidden-content`**: kolom cari di dalam `<search>` dengan `<label>` yang terlihat dan `type="search"`; kotak yang tersaring memakai `hidden` biasa karena penyaringan adalah pilihan siswa; isi pasal tetap ada di bacaan dan dialog.
- **`card`, `child-state-based-styling`**: keadaan terpilih, sudah dibuka, dan terkunci tidak mengubah ukuran kartu; keadaan dipasang lewat atribut asli (`aria-pressed`, `[open]`) dan kelas dari skrip.
- **`physics-based-easing`, `individual-transform-properties`, `motion`, `animate-element-entry-exit`, `dynamic-sibling-animations`**: pasangan yang menyatu masuk dengan kurva pegas `linear()` yang didahului cadangan kata kunci; kartu keliru bergoyang dengan `translate`; cabang pohon tumbuh saat dibuka; semua gerak hanya di `prefers-reduced-motion: no-preference`.
- **`custom-elements`, `accessible-web-components`**: tiga elemen *light DOM* (`nw-pasangan`, `nw-peta-pasal`, `nw-siapa`) dengan tombol, kolom, dan dialog asli; isi awal di HTML menjadi cadangan tanpa JavaScript; *listener* dibersihkan lewat `AbortController`; teks siswa dan data hanya lewat `textContent`.
- **`accessibility`**: satu *live region* halaman dengan penundaan untuk hasil cari; fokus dipindah ke situasi baru dan kalimat hasil; urutan fokus sama dengan urutan tampil; ikon hiasan `aria-hidden`.
- **`responsive-design`, `css-layout`**: *container query* `kegiatan` untuk kisi Kartu Masalah, pilihan *Siapa*, dan kartu pasangan di layar sempit; kolom `minmax(0, 1fr)` agar isi panjang tidak melebarkan kisi.
- **`natural-interactions`, `interactive-content-reveal`**: tidak ada aksi yang hanya muncul saat *hover*; kegiatan muncul saat kartu Nara mencapainya, dan judul pita menunggu kartunya.
- **`drag-and-drop`**: tidak dipakai. Pasangan Seimbang cukup diketuk atau ditekan dengan keyboard (P5).

Penyimpangan yang disengaja: judul dialog `h2`, bukan `h1`, karena satu `h1` per halaman; dialog dibuka dengan `showModal()` dari skrip, bukan *invoker commands*, karena situs belum memakainya; target sentuh 44 px (bukan 48 px) sesuai AGENTS.md; `interpolate-size` tidak dipasang di `:root` agar lipatan di halaman lain tidak berubah.
