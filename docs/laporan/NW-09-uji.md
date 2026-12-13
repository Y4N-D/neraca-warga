# Laporan Uji NW-09: Uji, kuis latihan

Tanggal: 13 Desember 2026 · Versi situs: 0.1.0 · Penguji: agen Jalur A (satu sesi, izin YAN menyentuh folder semua jalur) · Acuan: `docs/spek/NW-09.md` (Rencana R0–R14, Spesifikasi S1–S14, Catatan Bangun 1–8) · Dasar: `main` `da23a10` · Lingkungan: Linux (sama dengan GitHub Actions), Node, Playwright dengan Chromium, Firefox, dan WebKit

## Ringkasan

**Lulus** untuk semua kriteria penerimaan NW-09 di 05-RENCANA-KERJA §4, `docs/spek/NW-09.md` S10, dan 06-RENCANA-UJI §4.6.

`uji.html` kini halaman pola C seperti contoh `contoh/uji.html`, tanpa pita CONTOH, label *tiruan*, atau tanda [DRAF]. Pembuka memuat judul, *chip* Menggembirakan, pengantar, kartu N-UJI-01 (dengan ingatan misi paling menantang dari Mulai), dan keterangan latihan. Setelah *Siap!*, pita *Kuis* menampilkan satu soal per layar: bilah sepuluh ruas, teks soal, dan empat opsi berupa tombol besar. Memilih langsung mengunci opsi, menandai jawaban (centang, silang, garis putus-putus, keterangan tersembunyi), dan membuka pembahasan Nara N-UJI-02. Setelah soal 10, pita *Hasil* menampilkan nilai latihan, batang TP 1 dan TP 2 dengan angkanya, pesan, catatan kecil 02 §6.3, bacaan yang disarankan tanpa duplikat, dan kartu N-UJI-03. *Ulangi yang belum tepat* hanya menampilkan soal yang belum tepat, dengan hasil terpisah sebagai tanggapan Nara.

Uji berstatus *Selesai* dan lencana *Penguji Diri* terpicu saat kesepuluh soal dijawab satu kali dan hasilnya tampil. Ulangan tidak mengubah status, nilai terbaik, riwayat, maupun lencana. Mode kelas tidak menyimpan nilai, riwayat, jawaban percakapan, status, maupun lencana (keputusan YAN K1, UJ-D10). Catatan masalah no. 6 bagian Uji selesai. Tidak ada soal, opsi, kunci, pembahasan, rujukan, atau ucapan Nara baru: semuanya dari `kuis.json`, `percakapan/uji.json`, dan teks yang disetujui di 02 §12 (H-UJI-02 s.d. H-UJI-11).

## Hasil otomatis

| Pemeriksaan | Hasil |
| --- | --- |
| `npm run periksa` (AU-01 HTML, AU-02 kerangka, AU-03 data, AU-04 kesetiaan modul, AU-11 naskah, AU-12 ritme, aset, huruf) | **Lulus semua.** AU-04: 321 elemen HTML (sebelumnya 271), 280 medan JSON, 0 temuan; AU-11: 13 naskah, 76 kartu, 14 halaman berkartu (Uji kini berkartu) |
| Playwright semua uji, `CI=1` (Chromium, Firefox dan WebKit untuk `@lintas`) | **779 uji: 779 lulus, 0 gagal** (Chromium 535, Firefox 122, WebKit 122; 15,2 menit) |
| Uji baru `tests/uji/kuis.spec.mjs` | 25 uji di Chromium, 6 di antaranya juga di Firefox dan WebKit: UJ-U1 s.d. UJ-U5, K1, kesetiaan modul, pembahasan, ingatan, UJ-D1, UJ-D8, UJ-D9, UJ-D10, IM-19/IM-20, P2, N-UJI-03, naskah gagal, tanpa JS, UJ-V1/UJ-V4, CLS (2 ukuran), target sentuh (3 lebar), axe (2 tema) |

**Keadaan awal** (dasar `135aa7b` di awal sesi): 731 uji lulus dengan `CI=1`, `npm run periksa` lulus. Setelah perbaikan CI (`2dea4f8`, catatan masalah no. 28): 734 uji.

**Uji lama yang diperluas:** `pola-c.spec.mjs`: `uji.html` masuk daftar susunan pita, CLS saat dimuat, dan 320 px dengan teks 200 % (ditambah `.kuis-cadangan` dan `.catatan-latihan` pada pemeriksaan keluar layar). Axe, kerangka, asap, global, tampilan, dan progres yang sudah memuat `uji.html` lulus tanpa diubah.

## Skenario penerimaan

| Kode | Hasil |
| --- | --- |
| UJ-U1 | Lulus (tiga peramban): 100; TP 1 = TP 2 = 100; "Sempurna!…"; bacaan dan tombol *Ulangi kuis* kedua tidak tampil; N-UJI-03 menawarkan *Ke Renungkan* dan *Ulangi kuis*, yang memulai percobaan baru dengan fokus di soal 1 |
| UJ-U2 | Lulus (tiga peramban): 50; TP 1 = 100; TP 2 = 0; bacaan tepat dua baris, Bagian 2 dan Bagian 4 |
| Campuran | Lulus: soal 4, 8, 9 belum tepat → 70; 80; 60; "Bagus!…"; bacaan Bagian 3 dan 4; N-UJI-03 "…Misi 1: membedah kasus. Di soal misi itu, kamu menjawab 4 dari 5 dengan tepat." |
| UJ-U3 | Lulus: pita *Hasil* tanpa kata "KKTP"; catatan "Nilai ketercapaian TP ditentukan guru…" tampil |
| UJ-U4 | Lulus: enam percobaan → `kuis.riwayat` lima entri terakhir (30, 50, 60, 70, 80), `kuis.terbaik` 100; entri hanya tanggal, nilai, TP 1, TP 2 |
| UJ-U5, K1 | Lulus (tiga peramban): ulangan hanya soal 4, 8, 9 berurutan; "Dari 3 soal yang tadi belum tepat, sekarang 2 kamu jawab dengan tepat…" menerima fokus; nilai di layar, `kuis`, status, lencana, dan peristiwa progres tetap; tanpa notifikasi lencana baru |
| Kesetiaan | Lulus: kesepuluh soal dan opsi yang tampil sama persis dengan `kuis.json` (`data-asal="modul"`); kunci C, A, D, B, C, A, D, B, A, C; tanpa JavaScript daftar cadangan sama |
| Pembahasan | Lulus: penanda tebal bergiliran (02 §15.7), "Jawaban yang tepat: b. Pasal 28J ayat (1)." hanya bila belum tepat, pembahasan, tautan rujukan, keterangan tersembunyi opsi, empat opsi `aria-disabled` |
| UJ-D1 | Lulus: tepi atas gelembung N-UJI-01 di HP 360 × 740 308 px (batas 380 px), kunjungan pertama dan kedua, dengan ingatan terpanjang; pilihan terakhir di atas bilah bawah |
| UJ-D8 | Lulus (tiga peramban): N-UJI-01, sepuluh soal, hasil, dan ulangan dengan `Tab`, `Enter`, `Spasi`; fokus tidak jatuh ke `body`; nilai diumumkan sebelum lencana; *live region* tanpa ucapan Nara |
| UJ-D9 | Lulus: gerak dikurangi, tanpa pantul, goyang, semburan, dan isi batang; angka langsung nilai akhir. Gelembung Nara tetap memudar (`opacity` saja, 03 §6) |
| IM-19, IM-20 | Lulus: centang memantul dengan semburan delapan titik yang lalu terhapus; goyang dua kali bila belum tepat; angka naik ke nilai akhir |
| UJ-D10 | Lulus (tiga peramban): Mode kelas, kuis dan hasil berjalan; `kuis`, status *Selesai*, lencana, dan `percakapan.selesai` tidak tersimpan |
| P2 | Lulus: *Aku mau membaca ulang dulu* menampilkan tautan Ruang Baca, pita *Kuis* terbuka di soal 1, fokus tetap di gelembung Nara |
| N-UJI-03 | Lulus: *Lihat bacaan yang disarankan* memfokus `#rekomendasi`; *Lanjut ke Renungkan* membuka `renungkan.html` |
| Ingatan | Lulus: `misi1`, `misi2`, `keduanya` (kalimat cadangan per misi), dan tanpa data; tanpa `{…}` mentah |
| S8 | Lulus: naskah gagal dimuat → kuis tetap bisa dikerjakan sampai hasil, pembahasan tanpa penanda; tanpa JavaScript soal, opsi, dan pesan cadangan terbaca, pita *Hasil* tidak tampil |
| UJ-V1, UJ-V4 | Lulus (tiga peramban): hanya kunci `neraca-warga:v1`; isi `kuis` hanya `terbaik` dan `riwayat`; `percakapan.ingat` hanya `misiMenantang` |
| CLS | Lulus: ≤ 0,1 saat dimuat dan sepanjang kuis sampai hasil, 360 × 740 dan 1440 × 900, CPU 4 kali lebih lambat |
| Sentuh | Lulus: opsi (termasuk opsi terpanjang soal 7), tombol kuis dan hasil, pilihan N-UJI-03 ≥ 44 px pada 320, 360, dan 1024 px; tanpa gulir mendatar |
| axe | Lulus: tema terang dan gelap, pembuka, soal tepat, soal belum tepat, hasil dengan notifikasi lencana, hasil ulangan: 0 pelanggaran *serious/critical* |

## Kinerja dan anggaran (04 §13)

| Ukuran | Hasil | Batas |
| --- | --- | --- |
| JS `uji.html` saat dimuat | 37,0 KB | 40 KB |
| JS `uji.html` setelah semua kartu (sepuluh soal, hasil, N-UJI-03, ulangan, lencana dengan `notifikasi.js` dan `polifil.js`) | 38,8 KB | 40 KB |
| Kode NW-09 | `nw-kuis.js` 4,0 KB; `halaman/uji.js` dan `inti/teks-uji.js` masing-masing 0,4 KB | — |
| JS halaman lain | tidak berubah (modul bersama tidak disentuh, K2) | — |
| `utama.css` / `stasiun.css` | 27,5 KB (tidak berubah) / 8,2 KB (sebelumnya 6,4 KB) | 32 / 16 KB |
| HTML `uji.html` | 17,3 KB (4,7 KB gzip) | 30 KB |
| Berat halaman Uji (gzip, kunjungan pertama) | 118 KB | 250 KB |
| CLS saat dimuat / sepanjang kuis sampai hasil dan ulangan (CPU 4 kali lebih lambat; 360 × 740 dan 1440 × 900; gerak dikurangi dan tidak) | ≤ 0,005 / ≤ 0,005 | 0,1 |

JS diukur seperti NW-08 (gzip -9, tanpa `tema-awal.js`). Pengukuran dengan `wc -c` atas `gzip -9`, 1 KB = 1024 B.

## Perbandingan dengan contoh

Tangkapan berdampingan (kiri contoh, kanan hasil) di 390 dan 1440 px, terang dan gelap, diserahkan bersama paket ini: pembuka, soal tepat (soal 2), soal belum tepat (soal 4, pilihan C seperti contoh), hasil (soal 4, 8, 9 belum tepat), dan satu hasil *Ulangi yang belum tepat* (hanya hasil, karena contoh tidak memuatnya). Perbedaan yang disengaja (03 §11.7):

- Tanpa pita CONTOH, label *tiruan*, tanda [DRAF], dan catatan contoh; satu soal sekaligus, bukan dua keadaan berderet.
- Pita *Kuis* tampak setelah pilihan di N-UJI-01; pita *Hasil* setelah soal terakhir.
- Soal terakhir memakai *Lihat hasil*. Pita *Hasil* berlatar kertas (pita bergantian) dan memiliki *Ulangi kuis* di bawah bacaan, kecuali nilai 100 (P3).
- Tombol *Soal berikutnya* memakai ukuran tombol situs: di contoh lebih tinggi hanya karena label [DRAF]. Tinggi opsi sama dengan contoh (4,75 rem).

## Halaman lain tidak berubah

Perbandingan piksel 80 tangkapan sebelum (dari `da23a10`) dan sesudah: halaman depan, Beranda, Mulai, Amati, Selidiki, LKPD 1, LKPD 3, Ruang Baca, keempat bagian, Glosarium, Tentang, luring, 404, Renungkan, Berkarya, Mode Guru, Penilaian Guru; 390 dan 1440 px; terang dan gelap; gerak dikurangi.

- **80 tangkapan sama persis.** Putaran pertama "sesudah" berbeda di 4 tangkapan (sampul video Amati yang dimuat `lazy`, dan 8–25 piksel pada satu baris teks Ruang Baca dan Bagian 2). Kedua putaran "sebelum" sama, dan putaran kedua "sesudah" sama persis dengan "sebelum" di keempat tangkapan itu, jadi perbedaannya derau tangkapan.

## Uji manual aksesibilitas (06 §5)

- [x] **Keyboard saja**: N-UJI-01, sepuluh soal, hasil, N-UJI-03, dan ulangan dengan `Tab`, `Enter`, `Spasi` (UJ-D8). Fokus pindah ke teks soal, gelembung pembahasan, judul *Hasil*, atau tanggapan ulangan hanya setelah tindakan siswa; opsi terkunci tetap dapat difokus (`aria-disabled`).
- [x] **Pembaca layar** (pohon aksesibilitas Chromium, bukan NVDA atau TalkBack): opsi dinamai "a. …"; grup opsi dinamai teks soal; keadaan "(jawabanmu, tepat)", "(jawabanmu, belum tepat)", "(jawaban yang tepat)" tertulis; bilah sepuluh ruas tersembunyi, posisi dari "Soal n dari 10"; nilai diumumkan sekali, sebelum lencana; ucapan Nara dibaca lewat fokus, tidak lewat *live region*.
- [x] **Zoom 200 % dan 320 px**: tanpa gulir mendatar; judul, kartu, opsi, dan keterangan tidak keluar layar pada 320 px dengan teks 200 %.
- [x] **Forced colors**: opsi tepat bergaris `Highlight`, belum tepat bergaris putus-putus; ruas kemajuan dan isi batang TP `CanvasText`. Huruf opsi sempat tidak terbaca (Masalah no. 3), sudah diperbaiki.
- [x] **Gerak dikurangi**: tanpa pantul, goyang, semburan, hitung naik, dan isi batang (UJ-D9).
- [x] **Tidak hanya warna**: centang, silang, garis putus-putus, dan teks tersembunyi; batang TP dengan angka.
- [x] **Target sentuh ≥ 44 px**: diuji otomatis pada 320, 360, dan 1024 px.
- [x] **Axe** tema terang dan gelap pada lima keadaan: 0 pelanggaran *serious/critical*.

Tidak diuji dengan NVDA atau TalkBack sungguhan di sesi ini; diusulkan masuk uji perangkat D4 dan D6, terutama urutan pengumuman nilai dan lencana.

## Pemeriksaan agen

- **Pelajaran GT-01 (teks Linux lebih lebar)**: semua baris satu-baris (nomor soal, label TP, tombol) boleh membungkus; tidak ada kontrol bertinggi tetap yang bergantung pada satu baris; opsi terpanjang (soal 7) diuji pada 320 px.
- **Taste** (`leonxlnx/taste-skill` v2.5.1, `design-taste-frontend`): tata letak, palet, dan huruf tidak diundi ulang; semua bagian mengikuti contoh GT-02 dan pola C (panggung `.kegiatan`, kartu Nara, tombol pilihan, ikon centang/silang, warna hak/kewajiban). Tanpa foto, WebGL, atau shader; berkas kerja skill di luar repositori.
- **Keamanan dan privasi**: tanpa `<style>`, atribut `style`, skrip *inline*, atau `onclick`; teks hanya lewat `textContent`; hanya kunci `neraca-warga:v1`; jawaban per soal tidak disimpan.

## Masalah yang ditemukan

| No | Uraian | Tingkat | Status |
| --- | --- | --- | --- |
| 1 | Opsi purwarupa 56 px, contoh 76 px | Rendah | Diperbaiki (Catatan Bangun 1) |
| 2 | Naskah gagal dimuat: pita *Hasil* menunggu 3 detik (aturan GT-03), fokus ke judul *Hasil* jatuh ke `body` | Sedang | Diperbaiki (Catatan Bangun 3) |
| 3 | Forced colors: huruf opsi tidak terbaca (pelat belakang teks di atas lingkaran berwarna sistem gelap); isi batang TP sulit dibedakan dari jalurnya | Sedang | Diperbaiki (Catatan Bangun 8) |
| 4 | S10 meminta uji K1 menghapus lencana sebelum ulangan, padahal lencana dihitung ulang dari peristiwa progres | Rendah | Uji disesuaikan (Catatan Bangun 5); perilaku K1 benar |
| 5 | Pembaca layar sungguhan (NVDA, TalkBack) belum dicoba untuk kuis | Rendah | Uji perangkat D4 dan D6 |

### Modern Web Guidance

Versi *skill* `2026_12_03-43a3eefc`. Panduan di-*retrieve* di awal sesi dan disimpan di folder kerja di luar repositori: `motion`, `physics-based-easing`, `progress`, `accessibility`, `forms`, `individual-transform-properties`, `animate-element-entry-exit`, `html`, `card`, `custom-elements`, `accessible-web-components`, `responsive-design`, `css-layout`, `natural-interactions`, `performance`, `privacy`, ditambah `dynamic-sibling-animations` dan `interactions-in-complex-layouts`. Kueri *search* tercatat di `docs/spek/NW-09.md` S13.

Yang diterapkan, dalam kata-kata sendiri:

- **`accessibility`**: fokus berpindah hanya ke isi baru yang muncul karena tindakan siswa; satu *live region* halaman yang hanya membacakan nilai akhir, dan pengumuman lencana menyusul pada giliran berikutnya agar tidak menimpanya; opsi yang terkunci memakai `aria-disabled` supaya fokus tidak hilang; tanda tidak hanya warna.
- **`forms`**: memilih opsi langsung menilai, jadi opsi berupa tombol aksi dalam grup yang dinamai teks soal, tanpa tombol kirim.
- **`progress`**: posisi dibaca dari teks "Soal n dari 10"; bilah sepuluh ruas dan batang TP berupa hiasan dengan angka tertulis.
- **`motion`, `physics-based-easing`, `individual-transform-properties`**: pantul, goyang, semburan, dan isi batang hanya memakai `scale`, `translate`, `rotate`, `opacity`, pegas `linear()` dengan cadangan, semuanya di `no-preference` dan di bawah 1 detik; keadaan akhir benar tanpa gerak.
- **`animate-element-entry-exit`**: opsi soal baru dan batang TP masuk lewat `@starting-style`.
- **`dynamic-sibling-animations`**: arah dan jeda tiap titik semburan dari variabel `--i`.
- **`interactions-in-complex-layouts`, `performance`**: pita *Kuis* dibuka bersama ketukan pilihan N-UJI-01, dan isi di bawah kartu pertama tak terlihat sampai kartu tergambar, sehingga CLS tetap nol hampir di semua keadaan; kode kuis hanya dimuat `uji.html`.
- **`custom-elements`, `accessible-web-components`**: `<nw-kuis>` *light DOM*, aman dipasang ulang, pendengar dilepas `AbortController`, soal dan opsi tetap terbaca tanpa JavaScript.
- **`html`, `card`, `responsive-design`, `css-layout`, `natural-interactions`**: satu `<h1>`, judul pita `<h2>`, panggung kartu isi, kolom 46rem, kisi `minmax(0, 1fr)` agar teks 200 % tidak meluber, keadaan *hover*/tekan/fokus pada setiap opsi.
- **`privacy`**: hanya kunci situs; tanpa jawaban per soal; riwayat lima entri tanpa identitas; Mode kelas tidak menyimpan apa pun.

Penyimpangan yang disengaja: tanpa elemen `<progress>`, karena bilah sepuluh ruas dengan ruas sekarang bergaris tebal tidak dapat dibuat dengannya, sama dengan keputusan GT-02 dan NW-08; semburan memakai `transform` di `@keyframes`, karena arah titik membutuhkan urutan putar lalu geser; `sibling-index()` tidak dipakai karena belum *Baseline*; radio dan tombol *Kirim* tidak dipakai, agar sama dengan contoh dan 03 §11.7 ("4 opsi sebagai tombol besar").
