# Catatan masalah

Berkas ini mencatat temuan yang tidak diperbaiki di fitur tempat temuan itu muncul, karena menjadi bagian fitur lain atau folder jalur lain (05 §7). Setiap baris menyebut fitur tujuan. Agen fitur tujuan membaca berkas ini saat Gerbang 1, lalu mengubah kolom *Status* setelah menyelesaikannya.

**Status:** *Terbuka* (belum dikerjakan), *Dikerjakan di NW-xx* (sedang ditangani), *Selesai di NW-xx*, atau *Ditolak YAN*.

## Temuan terbuka

| No | Tanggal | Sumber | Halaman atau berkas | Uraian dan langkah mengulang | Usulan | Fitur tujuan | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 4 Des 2026 | Laporan NW-02, Masalah 8 | `amati.html` (tombol video `<nw-video>`) | Buka Amati di tema gelap. Latar sampul video (`#0F1720`) sama dengan warna kertas halaman, sehingga batas sampul tidak terlihat | Beri tombol video bingkai `1px solid var(--warna-garis)` (juga usulan 04 §10) | NW-06 | Terbuka |
| 2 | 5 Des 2026 | Laporan NW-03, catatan untuk Jalur A no. 4 | `berkarya.html` (bank data 02 §8.3) | Teks BD-1, BD-2, BD-4, dan BD-5 disusun dari modul, bukan kutipan persis. Bila diberi `data-asal="modul"`, pemeriksa kesetiaan konten (AU-04) gagal | Jangan beri `data-asal="modul"` pada keempat teks itu | NW-10 | Terbuka |
| 3 | 5 Des 2026 | Laporan NW-03, catatan untuk Jalur A no. 5 | `mulai.html` (permainan *Hak atau Kewajiban?* dan kartu N-MUL-03, N-MUL-04) | Tombol bawaan permainan (*Main lagi*, *Lanjut*, 02 §2.3) sama dengan tombol kartu N-MUL-03. Daftar misi N-MUL-04 juga ada di HTML §2.4. Bila keduanya dipasang apa adanya, tombol dan daftar tampil dua kali | Tampilkan tombol permainan satu kali saja; sembunyikan salinan HTML daftar misi saat kartu N-MUL-04 tampil (tetap ada untuk pembaca tanpa JavaScript) | NW-06 | Terbuka |
| 4 | 5 Des 2026 | Laporan NW-03, catatan untuk Jalur A no. 6 | `berkarya.html` (kartu N-BRK-02) | Pilihan kartu N-BRK-02 berlabel "BD-1" s.d. "BD-3" saja | Ringkasan isi setiap pilihan diambil dari kartu bank data di `berkarya.html` | NW-10 | Terbuka |

## Riwayat

| Tanggal | Perubahan |
| --- | --- |
| 7 Des 2026 | Berkas dibuat di NW-04 Gerbang 1 dengan empat temuan dari laporan NW-02 dan NW-03 |
