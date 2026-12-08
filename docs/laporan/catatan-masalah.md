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
| 5 | 8 Des 2026 | Pembangunan NW-04, `docs/spek/NW-04.md` S10 | `assets/js/inti/teks.js`, `tentang.html` | Lima teks antarmuka buatan JavaScript belum ada di 02 §12 dan masih berstatus [DRAF]: H-UMUM-03 (*Belum mulai*, *Sedang*, *Selesai*), H-UMUM-04 ("{n} dari 4 bagian sudah dibaca"), H-UMUM-05 ("Lencanamu"), H-UMUM-06 ("Lencana baru: {nama}", "Tutup", wilayah "Notifikasi"), H-UMUM-07 ("Miringkan ke hak", "Miringkan ke kewajiban", "Hak", "Kewajiban"). Teks privasi lengkap di Tentang (apa yang disimpan, apa yang diingat Nara, cara menghapus) juga belum ada (04 §15, P4) | Jalur B memasukkan kelima butir ke 02 §12 dan laporan verifikasi, lalu menulis teks privasi Tentang. Bila kata-katanya berubah, Jalur A cukup menyalin ke `teks.js` | Jalur B (sesi konten berikutnya), lalu NW-12 untuk teks privasi | Terbuka |
| 6 | 8 Des 2026 | Pembangunan NW-04, S7.2 | Halaman stasiun (`mulai.html` s.d. `berkarya.html`, `kasus-1..4.html`) | Mesin hanya mengubah status stasiun dari *Belum mulai* menjadi *Sedang* saat halaman dikunjungi. Status *Selesai* belum pernah ditulis, karena syarat selesai bergantung pada isi tiap stasiun | Setiap fitur stasiun memanggil `tandaiStasiun(nama, "selesai")` dari `assets/js/inti/progres.js` saat syaratnya terpenuhi. Usulan syarat: Mulai = N-MUL terakhir selesai; Amati = tanggapan awal tersimpan; Selidiki = ringkasan satu LKPD selesai; Uji = kuis selesai; Renungkan = refleksi a–d terisi; Berkarya = ceklis lengkap. Syarat akhir ditetapkan di Gerbang 1 fitur masing-masing | NW-06 s.d. NW-10 | Terbuka |
| 7 | 8 Des 2026 | Pembangunan NW-04, S7.2 | `baca-*.html` | Tombol *Tandai sudah dibaca* belum ada, sehingga progres Ruang Baca di Beranda selalu "0 dari 4" | Tombol memanggil `tandaiRuangBaca(bagian)` dengan kunci `permasalahan`, `upaya`, `ham`, atau `penegakanHukum` | NW-05 | Terbuka |

## Riwayat

| Tanggal | Perubahan |
| --- | --- |
| 7 Des 2026 | Berkas dibuat di NW-04 Gerbang 1 dengan empat temuan dari laporan NW-02 dan NW-03 |
| 8 Des 2026 | NW-04 Pembangunan: temuan 5 s.d. 7 ditambahkan |
