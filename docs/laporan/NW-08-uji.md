# Laporan Uji NW-08: Selidiki, LKPD digital

Tanggal: 13 Desember 2026 · Versi situs: 0.1.0 · Penguji: agen Jalur A (satu sesi, izin YAN menyentuh folder semua jalur) · Acuan: `docs/spek/NW-08.md` (Rencana R0–R14, Spesifikasi S1–S14, Catatan Bangun 1–12) · Dasar: `main` `b74f969` · Lingkungan: Linux (sama dengan GitHub Actions), Node 22, Playwright dengan Chromium, Firefox, dan WebKit

## Ringkasan

**Lulus** untuk semua kriteria penerimaan NW-08 di 05-RENCANA-KERJA §4, `docs/spek/NW-08.md` S10, dan 06-RENCANA-UJI §4.5.

`selidiki.html` kini halaman pola C: pembuka dengan kartu N-SEL-01 (memilih kasus langsung membuka LKPD kelompok), pita *Empat kasus* (2 × 2 di layar lebar, satu kolom di HP), dan pita *Peran kelompok*. Keempat `kasus-n.html` memuat pembuka dengan judul, tema, *chip* prinsip, kartu N-LK-01, *Petunjuk pengerjaan*, dan ilustrasi; lalu panggung `<nw-lkpd>` yang menampilkan satu langkah sekaligus dari L0 sampai L10; *Butuh bantuan?* hanya di LKPD 1 dan 2; dan tombol hijau ke Uji. Daftar langkah bergulir mendatar di HP (langkah aktif selalu terlihat) dan berdiri tegak di samping panel pada panggung ≥ 46rem; langkah yang sudah dicapai dapat diketuk.

Isi langkah: teks kasus modul (`data-asal="modul"`, istilah bertitik), isian tambahan di L2 LKPD 3 dan 4, petunjuk satu per satu ("Petunjuk 1/3"), Peta Pasal mode `pilih` tanpa Pasal 24 ayat (2) dengan alasan per pasal, dampak per pihak, minimal dua upaya dengan pihak dan centang *Mendukung penegakan hukum* (IM-17), cek mandiri, kerangka poster, evaluasi proses, dan ringkasan siap cetak A4 dengan *Salin teks*. Jawaban tersimpan otomatis dengan status *Tersimpan di perangkat ini* (IM-18). Nama, kelas, dan kelompok di L0 hanya untuk dicetak dan tidak pernah tersimpan. Kartu N-LK-02 s.d. N-LK-11 tampil di langkahnya; pemeriksaan mengikuti urutan aturan 02 §15.6, kalimat kejujuran tampil sekali per LKPD, dan pemeriksaan tidak pernah menghalangi siswa.

Saat satu LKPD mencapai Ringkasan, Selidiki berstatus *Selesai* dan lencana *Detektif Kasus* terpicu, kecuali di Mode kelas (keputusan YAN K3; catatan masalah no. 6 bagian Selidiki selesai). Timer diskusi tidak dibangun (K2, ditunda ke NW-11). Tidak ada ucapan Nara, materi, atau rujukan pasal baru.

## Hasil otomatis

| Pemeriksaan | Hasil |
| --- | --- |
| `npm run periksa` (AU-01 HTML, AU-02 kerangka, AU-03 data, AU-04 kesetiaan modul, AU-11 naskah, AU-12 ritme, aset, huruf) | **Lulus semua.** AU-02: `pasal.css` dan `lkpd.css` di tempatnya, modul halaman `halaman/kasus.js` |
| Playwright semua uji, `CI=1` (Chromium, Firefox dan WebKit untuk `@lintas`) | **731 uji: 731 lulus, 0 gagal** (Chromium 505, Firefox 113, WebKit 113; 16,2 menit) (sebelumnya 642: Chromium 460, Firefox 91, WebKit 91) |
| Uji baru `tests/uji/lkpd.spec.mjs` | 25 uji: UJ-S1 s.d. UJ-S7, UJ-D7, UJ-D7b, UJ-D8, UJ-D9, UJ-D10, UJ-V1/UJ-V4/K3, pemulihan, *Ulangi percakapan*, tanpa JS, kesetiaan modul, axe, CLS berganti dan dipulihkan (2 ukuran), target sentuh (2 lebar), Selidiki (3 uji) |

**Keadaan awal** (dasar `16acc5c` di awal sesi): 642 uji lulus dengan `CI=1`, `npm run periksa` lulus.

**Uji lama yang diperluas atau diubah:** `pola-c.spec.mjs` (Selidiki dan keempat LKPD masuk pola C dan daftar berkartu: susunan pita, CLS saat dimuat, 320 px dengan teks 200 %); `tests/periksa-kerangka.mjs` (urutan `pasal.css` dan `lkpd.css`, modul `halaman/kasus.js`). Axe, AU-05, AU-07, dan UJ-D1 untuk halaman baru berjalan otomatis lewat daftar halaman `tests/halaman.mjs`.

## Skenario uji penerimaan

| Kode | Hasil |
| --- | --- |
| UJ-S1 | Lulus: LKPD 3 L2 "Hak yang ingin dipenuhi siswa dan orang tua", LKPD 4 "Hak yang dituntut warga pembuka lahan", LKPD 1 dan 2 tanpa kolom tambahan |
| UJ-S2 | Lulus: setelah muat ulang L2 pulih, kolom nama kosong, nama tidak ada di `localStorage` |
| UJ-S3 | Lulus: tiga petunjuk berurutan 1/3, 2/3, 3/3, diumumkan; ketukan keempat tidak menambah |
| UJ-S4 | Lulus: satu upaya + *Lanjut* → pesan H-SEL-18, `aria-describedby`, `aria-invalid="true"`, fokus di *Upaya 2*; mengisi menghapus pesan; penghitung diumumkan sekali |
| UJ-S5 | Lulus: fokus di judul langkah setelah *Lanjut*, *Sebelumnya*, ketuk daftar langkah, dan *Kembali ke langkah {n}* |
| UJ-S6 | Lulus: PDF A4, kepala lembar dengan nama kelompok dari L0, tanpa navigasi, daftar langkah, tombol, dan kartu Nara |
| UJ-S7 | Lulus: isi *clipboard* sama dengan lembar (Chromium); "Disalin!" di `role="status"`, tombol tetap aktif (ketiga peramban) |
| UJ-D1 | Lulus. Tepi atas gelembung Nara pertama di HP 360 × 740: Selidiki 308 px, LKPD 1 258 px, LKPD 2–4 228 px (batas 380 px) |
| UJ-D7, UJ-D7b | Lulus: semua cabang N-LK-04 s.d. N-LK-09, kalimat kejujuran sekali per LKPD (juga setelah muat ulang), *Lanjut* selalu bisa diteruskan |
| UJ-D8 | Lulus: L0 sampai L10 dengan `Tab`, `Enter`, `Spasi` saja; *live region* tanpa ucapan Nara |
| UJ-D9 | Lulus: gerak dikurangi, panel tanpa geser, status tanpa animasi |
| UJ-D10 | Lulus: Mode kelas tanpa kartu pemeriksaan; `lkpd` dan `percakapan` tidak tersimpan; Selidiki dan lencana tidak berubah |
| UJ-V1, UJ-V4, K3 | Lulus: hanya kunci `neraca-warga:v1`; L10 → Selidiki *Selesai*, lencana *Detektif Kasus*, `progres.terakhir = kasus-n.html` |
| Selidiki | Lulus: setiap pilihan N-SEL-01 membuka `kasus-n.html`; kartu tampil lagi di kunjungan kedua; kalimat ingatan hanya bila ada; 2 × 2 di 1440 px, satu kolom di 390 px |
| Pemulihan, Ulangi, tanpa JS, modul | Lulus |

## Kinerja dan anggaran (04 §13)

| Ukuran | Hasil | Batas |
| --- | --- | --- |
| JS LKPD dibuka pertama kali (L0) | 38,6 KB | 40 KB |
| JS LKPD dibuka di langkah terberat (L4) / langkah lain | 45,2 KB / 40,6–42,9 KB | 46 KB |
| JS LKPD setelah semua langkah | 54,0 KB | 55 KB |
| JS Selidiki saat dimuat / paling banyak | 32,2 KB / 33,6 KB | 40 KB |
| JS Bagian 3 dan Mulai pada keadaan terberat (naik karena `percakapan.js` dan kait Peta Pasal) | 39,95 KB / 39,8 KB | 40 KB |
| `utama.css` | 27,5 KB (tidak berubah) | 32 KB |
| `stasiun.css` / `lkpd.css` / `pasal.css` / `baca.css` | 6,3 / 4,1 / 1,5 / 3,8 KB | 16 / 8 / — / 8 KB |
| HTML Selidiki, LKPD 1–4 | 11,9 / 13,6 / 13,6 / 13,0 / 12,8 KB (3,0 / 4,1 / 4,2 / 4,0 / 3,9 KB gzip) | 30 KB |
| Berat halaman Selidiki / LKPD 1 / LKPD 3 (gzip, kunjungan pertama) | 111,6 / 125,4 / 125,4 KB | 250 KB |
| CLS saat dimuat (360 × 740 dan 1440 × 900, CPU 4 kali lebih lambat) | 0 di kelima halaman | 0,1 |
| CLS saat berganti langkah L0 → L10 dan saat langkah dipulihkan setelah muat ulang dalam keadaan tergulir | 0 (uji otomatis) | 0,1 |

JS diukur seperti NW-07 (gzip -9, tanpa `tema-awal.js`), keadaan langkah disuntik untuk "dibuka di langkah". Halaman lain hanya naik 0,2 KB karena `percakapan.js`; `teks.js` tidak berubah. Bagian 3 kini 0,05 KB di bawah batas pada keadaan terberat (Masalah no. 3).

## Perbandingan dengan contoh

Tangkapan berdampingan (kiri contoh, kanan hasil) di 390 dan 1440 px, terang dan gelap, diserahkan bersama paket ini: Selidiki; LKPD 1 langkah 1, langkah pasal, langkah upaya, dan ringkasan; LKPD 3 langkah 3 (L2, isian tambahan; contoh hanya memuat LKPD 1, jadi di kiri dipakai L2 LKPD 1). Perbedaan yang disengaja:

- Tanpa pita CONTOH, label *tiruan*, tanda [DRAF], dan catatan contoh; satu langkah sekaligus, bukan semua keadaan berderet.
- Kartu N-LK-01 di pembuka di atas *Petunjuk pengerjaan*, bukan di dalam L0, dan LKPD tetap di L0 setelah peran dipilih (K1, P1, P2).
- Kolom cari Peta Pasal memakai label terlihat di atas kolom (komponen NW-07), bukan teks di dalam kolom.
- Tautan *Bacaan terkait* setinggi 44 px dan membungkus di HP (target sentuh).
- Kartu Nara yang memakai ingatan menampilkan cadangannya bila siswa belum mengisi stasiun sebelumnya (pada tangkapan: belum ada jawaban Amati).

## Halaman lain tidak berubah

Perbandingan piksel 76 tangkapan sebelum dan sesudah (halaman depan, Beranda, Mulai, Amati, Ruang Baca, keempat bagian, Glosarium, Tentang, luring, 404, Uji, Renungkan, Berkarya, Mode Guru; 390 dan 1440 px; terang dan gelap; ditambah Bagian 3 Peta Pasal dengan dan tanpa dialog pasal terbuka):

- **73 tangkapan sama persis**, termasuk Bagian 3 dengan dan tanpa dialog (gaya Peta Pasal pindah ke `pasal.css`).
- **Amati 390 px dan 1440 px gelap**: wilayah sampul video berbeda; perbedaan yang sama muncul antara dua tangkapan *sebelum* perubahan, jadi ini derau gambar `loading="lazy"`.
- **Ruang Baca 1440 px terang**: 8 piksel berbeda pada satu baris; tangkapan ulang sama persis dengan *sebelum*, jadi ini derau.

## Uji manual aksesibilitas (06 §5)

- [x] **Keyboard saja**: L0 sampai L10, petunjuk, Peta Pasal (pilih, buka, tutup), upaya, cek mandiri, cetak, dan salin dengan `Tab`, `Enter`, `Spasi`, `Esc` (UJ-D8). Fokus pindah ke judul langkah hanya setelah tindakan siswa; kartu pemeriksaan menerima fokus; fokus tidak jatuh ke `body`.
- [x] **Pembaca layar** (pohon aksesibilitas Chromium, bukan NVDA atau TalkBack): daftar langkah bernama *Langkah LKPD*, langkah aktif `aria-current="step"`, langkah selesai "(selesai)"; panel `section` bernama judul langkah; kotak pasal "Pasal 28A, Hak" dan tombol "Pokok pengaturan Pasal 28A"; pihak dalam `fieldset` *Siapa yang melakukan?*; status simpan dan petunjuk lewat satu *live region* tanpa ucapan Nara.
- [x] **Zoom 200 % dan 320 px**: tidak ada gulir mendatar di 1440, 1024, 820, 768, 390, 320 px di setiap langkah LKPD 1 dan LKPD 3; judul dan kartu tidak keluar layar pada 320 px dengan teks 200 %.
- [x] **Forced colors**: langkah aktif, kotak pasal terpilih, dan *Sudah dibaca* bergaris `Highlight`; garis jawaban lembar `CanvasText`.
- [x] **Gerak dikurangi**: panel berganti tanpa geser, status tanpa memudar (UJ-D9).
- [x] **Tidak hanya warna**: langkah selesai berikon centang dan bertulisan; galat berikon dan bertulisan; penghitung upaya berganti ikon dan teks.
- [x] **Target sentuh ≥ 44 px**: diuji otomatis di setiap langkah LKPD 1, L2 LKPD 3, dan Selidiki (360 dan 1024 px).
- [x] **Axe** tema terang dan gelap: Selidiki, LKPD L0, L4 dengan dialog pasal, L6 dengan galat, L10 dengan notifikasi lencana: 0 pelanggaran *serious/critical*.

Tidak diuji dengan NVDA atau TalkBack sungguhan di sesi ini; diusulkan masuk uji perangkat D4 dan D6.

## Pemeriksaan agen

- **Pelajaran GT-01 (teks Linux lebih lebar)**: baris satu-baris di daftar langkah, tombol, dan penghitung upaya boleh membungkus; tidak ada kontrol bertinggi tetap yang bergantung pada satu baris. Uji lintas peramban dijalankan di Linux.
- **Taste** (`leonxlnx/taste-skill` v2.5.1): tata letak, palet, dan huruf tidak diundi ulang; semua bagian mengikuti contoh GT-02 dan purwarupa Gerbang 2. Tanpa foto, WebGL, atau shader; berkas kerja skill di luar repositori.
- **Keamanan**: tanpa `<style>`, atribut `style`, skrip *inline*, atau `onclick`; teks siswa hanya lewat `textContent`; hanya kunci `neraca-warga:v1`.

## Masalah yang ditemukan

| No | Uraian | Tingkat | Status |
| --- | --- | --- | --- |
| 1 | CLS 0,08 di HP karena kartu N-LK-01 menggeser *Petunjuk pengerjaan*; CLS 0,37 saat LKPD dimuat ulang dalam keadaan tergulir | Sedang | Diperbaiki (Catatan Bangun 7) |
| 2 | Target sentuh kurang dari 44 px: nama pasal di kotak pilih, tautan *Bacaan terkait*, label cek mandiri; kotak pasal pilih saling menempel | Sedang | Diperbaiki (Catatan Bangun 8 dan 9) |
| 3 | JS Bagian 3 sempat 40,3 KB pada keadaan terberat setelah mode `pilih` ditambahkan; kini 39,95 KB, tinggal 0,05 KB di bawah batas | Sedang | Diperbaiki (Catatan Bangun 1 s.d. 3); ditinjau di NW-12 bersama catatan NW-06 dan NW-07 |
| 4 | Uji fokus, *Ulangi percakapan*, dan axe L10 gagal di putaran awal (fokus direbut kartu yang muncul sendiri, tombol *Ulangi* tersembunyi selama kartu `dalam` menunggu, kontras diukur saat notifikasi masih memudar) | Rendah | Diperbaiki di kode (Catatan Bangun 4 s.d. 6) dan di uji |
| 5 | Pembaca layar sungguhan (NVDA, TalkBack) belum dicoba untuk LKPD | Rendah | Uji perangkat D4 dan D6 |

### Modern Web Guidance

Versi *skill* `2026_12_03-43a3eefc`. Panduan di-*retrieve* di awal sesi dan disimpan di folder kerja di luar repositori: `forms`, `validate-input-after-interaction`, `required-field-feedback`, `accessible-error-announcement`, `form-fields-automatically-fit-contents`, `ime-safe-enter-submit`, `html`, `progress`, `copy-button`, `checkbox`, `dialog`, `animate-element-entry-exit`, `motion`, `natural-interactions`, `accordion`, `search-hidden-content`, `custom-elements`, `accessible-web-components`, `accessibility`, `responsive-design`, `css-layout`, `card`, `privacy`, `performance`, `scroll-snap-state-sync`, `group-element-transitions`. Kueri pencarian tambahan tercatat di `docs/spek/NW-08.md` S13.

Yang diterapkan, dalam kata-kata sendiri:

- **`forms`**: setiap langkah satu `<form novalidate>` dengan *Lanjut* sebagai tombol kirim dan tombol lain `type="button"`; label terlihat di atas kolom; pilihan pihak dalam `fieldset` dan `legend`.
- **`validate-input-after-interaction`, `required-field-feedback`, `accessible-error-announcement`**: hanya L6 yang bersyarat. `aria-invalid="false"` sejak awal; pesan berikon dan bertulisan baru muncul setelah *Lanjut*, masuk `aria-describedby` hanya selama kolom bermasalah, fokus ke kolom kosong pertama, dan hilang begitu syarat terpenuhi.
- **`form-fields-automatically-fit-contents`**: `field-sizing: content` di dalam `@supports`, dengan `rows` dan `resize: vertical` sebagai cadangan dan batas tinggi.
- **`ime-safe-enter-submit`**: tidak ada pengendali `Enter` buatan; kolom panjang `textarea`, kirim tersirat `<form>` dari kolom satu baris.
- **`html`, `progress`**: fokus ke judul langkah baru hanya setelah tindakan siswa, tanpa `tabindex` positif; kemajuan lewat daftar langkah `aria-current="step"` dan "Langkah n dari 11".
- **`copy-button`**: `<nw-salin>` dengan nama terlihat, gelembung `role="status"` di luar tombol, tombol tidak pernah dinonaktifkan, pesan cadangan bila *clipboard* gagal.
- **`checkbox`, `card`**: pihak, pasal, penegakan hukum, dan cek mandiri memakai kotak centang asli dalam label; keadaan terpilih lewat `:has(:checked)` tanpa mengubah ukuran kotak.
- **`dialog`**: pokok pasal memakai dialog modal Peta Pasal NW-07; membukanya di LKPD tidak dicatat ke Ruang Baca.
- **`animate-element-entry-exit`, `motion`**: panel baru masuk dengan `opacity` dan `translate` lewat `@starting-style`, status meredup, semuanya hanya di `no-preference`.
- **`accordion`, `search-hidden-content`**: *Petunjuk pengerjaan* `<details>` asli yang dapat dicari.
- **`custom-elements`, `accessible-web-components`**: `nw-lkpd` dan `nw-salin` *light DOM*, peran asli, pendengar dilepas `AbortController`, teks kasus dan pertanyaan modul tetap terbaca tanpa JavaScript.
- **`accessibility`**: satu *live region* halaman untuk petunjuk, penghitung, dan status simpan; ucapan Nara tidak diumumkan; target sentuh 44 px.
- **`responsive-design`, `css-layout`**: *container query* panggung (46rem) untuk daftar langkah tegak; kisi `minmax(0, 1fr)`; kartu kasus 2 × 2 atau satu kolom.
- **`performance`**: setiap langkah dan pemeriksa dimuat dengan `import()` saat dibutuhkan; tidak ada modul baru di halaman berkartu lain; cadangan tinggi panggung mencegah geser saat dimuat.
- **`privacy`**: hanya `localStorage` kunci situs; isian L0 tidak disimpan.

Penyimpangan yang disengaja: tidak memakai *Invoker Commands* untuk salin dan dialog (04 §11, belum *Widely available*); isian L0 `autocomplete="off"`, bukan saran `autocomplete` nama, karena perangkat sering dipakai bergantian dan isian itu tidak boleh tertinggal; tanpa elemen `<progress>`, karena daftar langkah sudah menunjukkan kemajuan seperti contoh; tanpa `required` bawaan, karena pesan bawaan peramban tidak berbahasa Indonesia yang sama dan muncul sebelum siswa selesai; tanpa `scroll-snap` di daftar langkah mendatar, karena daftar digeser ke langkah aktif seperti contoh.
