# Laporan Uji NW-03: Data konten dan naskah

Tanggal: 5 Desember 2026 · Penguji: agen Jalur B · Acuan: `docs/spek/NW-03.md` (Spesifikasi S0–S14 dan bagian Pembangunan) · Repositori: `main` *commit* `18616b2` (NW-02 sudah masuk)

## Ringkasan

**Lulus.** Semua isi `docs/02-SPESIFIKASI-KONTEN.md` yang dipakai komponen interaktif kini tersedia sebagai data siap pakai: 13 berkas data dan 13 naskah percakapan Nara berisi 76 kartu. Ada juga tiga pemeriksa otomatis yang ikut berjalan di GitHub setiap kali YAN melakukan *push*, serta laporan verifikasi untuk keputusan YAN. Semua teks disalin dari 02: pemeriksa menolak kalimat yang tidak ditemukan di 02, dan 280 kutipan modul di data serta 66 kutipan modul di `tentang.html` cocok dengan teks modul. Semua kartu Nara dan semua teks baru berstatus **draf**, jadi belum ada yang tampil kepada siswa sebelum YAN menyetujuinya lewat `docs/laporan/verifikasi-konten.md`.

Tampilan situs **tidak berubah**. `npm run periksa` lulus dan 204 uji Playwright Chromium dari NW-01 tetap lulus.

Lingkungan uji: Node 22.23.5, Ajv 8.20.0, Playwright 1.63.0 (Chromium), `pdftoppm` untuk mencocokkan halaman PDF. Firefox dan WebKit tidak tersedia di lingkungan agen; keduanya berjalan di GitHub Actions dan tidak terpengaruh karena NW-03 tidak mengubah HTML, CSS, atau JavaScript situs.

## Hasil otomatis

| Kode | Hasil | Catatan |
| --- | --- | --- |
| AU-01 | ✓ Lulus | `html-validate`, 22 halaman, 0 galat (tidak ada HTML yang berubah) |
| AU-02 | ✓ Lulus | 22 halaman, kerangka konsisten, 2 penanda `TODO-YAN` (sama dengan NW-01) |
| AU-03 | ✓ Lulus | `tests/periksa-data.mjs`: 13 berkas data sah menurut skemanya; semua aturan isi S4 terpenuhi (14 pernyataan 6/6/2; 17 pasal; kunci dan TP kuis; 19 istilah; 6 tahun JPPI; PISA berjumlah 100%; 7 pasangan; 10 situasi; alur 120 menit; interval KKTP tanpa celah; 8 lencana); 573 teks tampilan ditemukan di 02; 69 butir berstatus draf tercantum di laporan verifikasi; 0 temuan |
| AU-04 | ✓ Lulus | `tests/periksa-modul.mjs`: 66 elemen HTML (`tentang.html`) dan 280 medan JSON cocok dengan teks modul; 3 pengecualian terpakai, semuanya sudah dicocokkan dengan gambar halaman PDF |
| AU-11 | ✓ Lulus | `tests/periksa-naskah.mjs`: 13 naskah, 76 kartu dengan ID, urutan, dan prioritas sesuai 02 §15; setiap pilihan bertanggapan; tidak ada kartu buntu atau tak terjangkau; isian dan simpan hanya dari daftar terizinkan; setiap ingatan punya cadangan; kartu sensitif tidak menyimpan; setiap stasiun punya ingatan; 768 teks tampilan ditemukan di 02; naskah terbesar `lkpd.json` 17,5 KB (batas 20 KB); 0 halaman berkartu (halaman kerangka NW-01 belum dihitung) |
| AU-12 | ✓ Lulus | `tests/periksa-naskah.mjs --ritme`: 0 halaman berkartu diperiksa, 0 temuan |
| AU-09 | Dilewati | Pemeriksanya milik Jalur A dan belum ada |
| Uji diri | ✓ Lulus | Setiap pemeriksa memuat contoh rusak dan memastikan semuanya tertangkap sebelum memeriksa berkas sungguhan (daftar di bawah) |
| Playwright | ✓ Lulus | `CI=true npx playwright test --project=chromium`: 204 lulus (sama dengan NW-01) |

**Contoh rusak yang tertangkap uji diri:** kunci kuis diubah; TP kuis diubah; kunci data yang salah ketik; contoh hitungan nilai TP yang keliru; pasal kelembagaan dipakai di rambu LKPD; kode draf tanpa baris laporan; kode laporan tanpa butir JSON; kutipan modul diubah satu kata; teks pengecualian diubah; pilihan tanpa tanggapan; aturan tanpa `lainnya`; isian `{…}` tidak terdaftar; ingatan tanpa cadangan; kartu sensitif yang menyimpan; teks yang tidak ada di 02; kata *salah* pada tanggapan belum tepat; halaman berkartu tanpa `<nw-tanya>`; komentar `<nw-tanya>` di halaman kerangka; potongan 151 kata; teks naratif 121 kata tanpa kartu.

**Uji coba pada berkas sungguhan.** Saya juga mengubah salinan berkas sungguhan satu per satu, lalu memastikan pemeriksa gagal dengan pesan yang jelas: satu kata kutipan modul di `mulai.json`, satu ucapan Nara di `amati.json`, kunci soal 1 di `kuis.json`, status kartu menjadi `disetujui` tanpa keputusan di laporan, satu baris laporan dihapus, dan `lanjut` yang menunjuk kartu yang tidak ada. Keenamnya tertangkap. Berkas dikembalikan seperti semula setelah uji.

## Skenario penerimaan

| Kriteria terima 05 §4 NW-03 | Hasil | Bukti |
| --- | --- | --- |
| Pemeriksa data lulus (jumlah butir, komposisi, kunci, pemetaan TP) | ✓ | AU-03 |
| Semua medan `"asal": "modul"` cocok dengan teks modul | ✓ | AU-04 |
| Pemeriksa naskah lulus untuk bagian JSON | ✓ | AU-11 |
| Tidak ada konten di luar 02 | ✓ | Pemeriksaan "ditemukan di 02" pada AU-03 (573 teks) dan AU-11 (768 teks) |
| Butir berstatus draf tercantum di laporan verifikasi | ✓ | Pemeriksaan silang laporan pada AU-03 dan AU-11 |

Skenario UJ tidak berlaku untuk NW-03, karena kartu dan komponen baru dibangun mulai NW-04. Contoh hitungan A–C (UJ-T3) sudah dihitung ulang oleh `periksa-data` dan cocok.

## Uji manual

- **Pengecualian AU-04.** Ketiga pengecualian dicocokkan dengan gambar halaman `modul-ajar.pdf`: halaman 38 (*tawuran*), halaman 12 (pertanyaan refleksi e), dan halaman 11 (kriteria TP 1 di tabel KKTP). Teks di gambar sama persis dengan teks di data.
- **Pembacaan ulang.** Contoh lengkap Gerbang 2 (`kuis.json` dan `percakapan/mulai.json`) dipasang dengan isi yang sama persis seperti di spesifikasi S13 dan S14; hanya tata letaknya yang dirapikan oleh `rapikan.mjs`. Kartu lain dibaca ulang berdampingan dengan 02 §15, terutama kartu berbentuk khusus (N-AMT-04, N-AMT-05, N-RB2-04, N-RB3-05, N-LK-04 s.d. N-LK-08, N-UJI-02, N-UJI-03, N-REN-03, N-REN-09, N-BRK-01).
- **Laporan verifikasi.** Tabelnya dibaca di tampilan Markdown: setiap baris punya kode, lokasi, isi usulan, kolom keputusan kosong, dan catatan.
- Uji aksesibilitas, keyboard, gerak berkurang, tema gelap, dan 320 px tidak berlaku karena tidak ada tampilan yang berubah.

## Masalah yang ditemukan

| No | Uraian | Tingkat | Status |
| --- | --- | --- | --- |
| 1 | Label `pasal.json` seperti "Pasal 28B" tidak tertulis persis di modul (modul menulis "28B" di tabel), sehingga gagal AU-04 bila seluruh entri ditandai `modul` | Sedang | Diperbaiki: `pokok` menjadi objek `{ teks, asal }`, hanya pokok pengaturan yang dicocokkan dengan modul (Pembangunan B1) |
| 2 | Nama segmen alur guru, rumus rubrik produk, dan catatan interval KKTP di 02 tidak persis sama dengan modul | Rendah | Ditandai `adaptasi` sesuai usulan P2; dicatat di bagian F laporan verifikasi (F-02 s.d. F-04) |
| 3 | Kriteria TP 1 di tabel KKTP rusak urutannya di kedua teks ekstraksi PDF | Rendah | Pengecualian AU-04 ketiga, dicocokkan dengan gambar halaman 11 |
| 4 | Uji Playwright UJ-G4 (milik Jalur A) kadang gagal tanpa mode CI (temuan no. 10 di Rencana) | Rendah | Tidak muncul pada uji kali ini dalam mode CI; tetap dicatat untuk Jalur A |

Tidak ada masalah yang tersisa untuk NW-03.

## Catatan untuk Jalur A

1. **Judul bagian 3 Ruang Baca** di 02 sudah diperbaiki menjadi "Penghargaan dan Penghormatan terhadap Hak Asasi Manusia di Indonesia". Mohon sesuaikan `<title>`, deskripsi meta, dan `<h1>` di `baca-ham.html`; tautan bagian 3 di `ruang-baca.html`; data judul di `tests/halaman.mjs` (dipakai AU-02 dan uji Playwright); serta tabel S5.1 di `docs/spek/NW-01.md`. Judul tab baru 94 karakter, masih di bawah batas 110 karakter `html-validate`. Deskripsi meta `baca-ham.html` juga memuat huruf kapital yang tidak konsisten ("penghargaan dan Penghormatan").
2. **Kontrak data dan naskah** ada di `docs/spek/NW-03.md` S3–S5 dan S8, ditambah bagian Pembangunan. Yang paling penting: jangkar di S8.1, peristiwa dan metode komponen di S8.2, kamus isian S5.7, tindakan S5.9, dan pemicu S5.10.
3. **Pemeriksaan HTML dan ritme** baru aktif pada halaman yang memasang `data-percakapan` pada `<body>` atau elemen `<nw-tanya>` sungguhan. Begitu halaman pertama dipasang (NW-04/NW-05), `npm run periksa` akan memeriksa urutan `<nw-tanya>`, `data-potongan`, jangkar, elemen yang ditunggu, `data-istilah`, dan batas kata (S6.5, S6.6). Teks kasus LKPD perlu `data-ritme="kasus"`.
4. **Teks bank data** BD-1, BD-2, BD-4, dan BD-5 (02 §8.3) jangan diberi `data-asal="modul"`, karena bukan kutipan persis.
5. Tombol bawaan permainan *Hak atau Kewajiban?* dan tombol kartu N-MUL-03 sama; jangan ditampilkan dua kali. Daftar misi N-MUL-04 juga ada di HTML §2.4; sembunyikan salinan HTML saat kartu tampil.
6. Pilihan kartu N-BRK-02 berlabel "BD-1" s.d. "BD-3". Ringkasan isinya diambil dari kartu bank data di `berkarya.html`.
7. Uji UJ-G4 kadang gagal tanpa mode CI karena warna dibaca sebelum `requestAnimationFrame` berjalan. Usul: tunggu nilai itu terisi sebelum dibandingkan.

## Usulan perubahan dokumen

Saya tidak mengubah dokumen berikut. Usulan ini menunggu persetujuan YAN.

| Dokumen | Usulan |
| --- | --- |
| 02 §4 (tabel bagian) | Lengkapi judul bagian 4 menjadi "Penegakan Hukum sebagai Upaya Pemenuhan Hak dan Kewajiban Warga Negara", sama dengan §4.4 dan modul (temuan no. 11) |
| 02 §4.2 | PS-7 ditandai `[ADAPTASI]`, atau diganti kalimat modul yang persis (P2) |
| 02 §4.4 | Hapus penyebutan `lembaga.json` (P5): tabel lembaga adalah teks bacaan di HTML |
| 02 §5.6 | Tulis lengkap label isian tambahan L2: "Hak yang ingin dipenuhi siswa dan orang tua" (LKPD 3) dan "Hak yang dituntut warga pembuka lahan" (LKPD 4), yang kini hanya tertulis di 04 §7.4 |
| 02 §8.3 | Catat bahwa BD-1, BD-2, BD-4, dan BD-5 disusun dari modul, bukan kutipan persis |
| 02 §10.1, §8.2, §10.5 | Tandai nama segmen alur, rumus produk, dan catatan interval sebagai `[ADAPTASI]`, atau samakan dengan modul (F-02 s.d. F-04) |
| 04 §6.2 | Tambahkan peristiwa dan metode S8.2: `nw:dipilih` untuk `<nw-cek-perasaan>`, `mulai()` untuk `<nw-hak-kewajiban>` dan `<nw-kuis>` (dengan mode `belum-tepat`), `mulai()` dan `nw:selesai` untuk `<nw-napas>` |
| 04 §7, §7.2 s.d. §7.5 | Sesuaikan contoh dengan bentuk akhir: `asal: "baru"`, `kode`, `pokok` pasal berupa objek, `bab: null` di luar Bab XA, `rujukan` kuis berupa daftar, `isianTambahanL2` berupa objek, rambu per aspek, babak `skenario.json`, `tebak` di `jppi.json`, `pemicu` lencana, peta `asing`, `rumus` rubrik berupa objek |
| 04 §7.6 | Masukkan seluruh perluasan naskah S5 dan bagian Pembangunan NW-03 |
| 04 §8 | Tempat teks pilihan *Lainnya (tulis sendiri)* di Tanggapan awal: `amati.tanggapan.hakLainnya` dan `amati.tanggapan.kewajibanLainnya` (temuan no. 12) |
| 04 §17 dan 05 §3 | Jalur berkas pengecualian menjadi `tests/skema/pengecualian-modul.json` (P6); `tests/skema/rapikan.mjs` dan `tests/skema/bersama.mjs` milik Jalur B |
| README | Satu kalimat: setelah mengubah berkas di `assets/data/`, agen menjalankan `node tests/skema/rapikan.mjs` agar formatnya rapi |

## Modern Web Guidance

NW-03 hanya membuat berkas data JSON, skema, pemeriksa Node, dan dokumen; tidak ada kode HTML, CSS, atau JavaScript yang berjalan di peramban, sehingga alur Modern Web Guidance tidak wajib untuk fitur ini (05 §4 NW-03).
