# Neraca Warga

**Media ajar interaktif Pendidikan Pancasila Kelas IX**
Bab 2 Hak dan Kewajiban Warga Negara · Subbab D *Tantangan Pemenuhan Hak dan Kewajiban Warga Negara*

> *Seimbangkan hak dan kewajibanmu.*

Neraca Warga menghidupkan modul ajar menjadi website interaktif dengan enam stasiun belajar (Mulai, Amati, Selidiki, Uji, Renungkan, Berkarya), Ruang Baca, Glosarium, dan Mode Guru. Situs ini ringan, bisa dipakai tanpa internet setelah kunjungan pertama, tanpa akun, dan tanpa pelacakan.

Situs ini **dua arah**. Pemandu bernama **Nara** (neraca yang bisa berbicara) bertanya, siswa menjawab, Nara menanggapi jawaban itu, lalu berulang. Nara juga mengingat sebagian jawaban dan merujuknya kembali di stasiun berikutnya. Semua ucapan Nara ditulis dalam naskah dan disetujui penyusun; Nara bukan chatbot AI.

## Status

**NW-01 Kerangka & fondasi selesai (versi 0.1.0).** Ke-22 halaman sudah ada dan saling terhubung, dengan tema terang/gelap, menu, dan pemeriksaan otomatis di GitHub Actions. Isi kegiatan (percakapan Nara, permainan, kuis, LKPD) dibangun mulai NW-04. Rincian: `docs/spek/NW-01.md` dan `docs/laporan/NW-01-uji.md`.

**NW-04 Mesin percakapan, progres & lencana selesai dibangun.** Mesin percakapan, kartu Nara, progres, lencana, dan *Hapus data* sudah bekerja. Kartu Nara baru dipasang di Beranda (N-BER-01 dan N-BER-02). Naskah dan lencana sudah disetujui, jadi kartu dan lencana langsung tampil; naskah berstatus draf hanya terlihat bila alamat diberi `?pratinjau=draf`. Kartu stasiun lain dipasang di NW-05 s.d. NW-11. Rincian: `docs/spek/NW-04.md` dan `docs/laporan/NW-04-uji.md`.

Alamat situs: <https://y4n-d.github.io/neraca-warga/> (setelah GitHub Pages diaktifkan, lihat bagian *Mengaktifkan GitHub Pages*).

## Isi paket

| Berkas | Isi |
| --- | --- |
| `docs/01-PRD.md` | Tujuan, pengguna, keselarasan dengan modul, kebutuhan (termasuk percakapan dua arah), ruang lingkup, **keputusan yang perlu dijawab YAN** (§14) |
| `docs/02-SPESIFIKASI-KONTEN.md` | Seluruh isi situs per halaman, dengan tanda asal (modul/draf/perlu verifikasi), aturan percakapan (§0.4), dan **naskah percakapan Nara** (§15) |
| `docs/03-DESAIN-INTERAKSI.md` | Warna, huruf, tata letak, tokoh Nara, komponen (termasuk kartu percakapan), katalog 33 interaksi kecil, wireframe teks |
| `docs/04-SPESIFIKASI-TEKNIS.md` | Arsitektur, mesin percakapan, struktur berkas, skema data dan naskah, luring, kebijakan peramban, alur *Modern Web Guidance* |
| `docs/05-RENCANA-KERJA.md` | Fitur NW-01 s.d. NW-12 (NW-04 kini mesin percakapan, NW-05 Ruang Baca), gerbang persetujuan, tiga jalur paralel, kriteria terima |
| `docs/06-RENCANA-UJI.md` | Uji otomatis, skenario uji (termasuk uji dua arah UJ-D1 s.d. UJ-D10), uji kelas, format laporan |
| `docs/07-PROMPT-AGEN.md` | Prompt siap tempel untuk memulai setiap fitur |
| `docs/sumber/` | Modul ajar asli (PDF) dan teksnya untuk pemeriksaan otomatis |
| `AGENTS.md`, `CLAUDE.md` | Aturan kerja untuk agen pengembang |
| `*.html`, `assets/` | Halaman situs, CSS, dan JavaScript (Jalur A); aset visual dan data menyusul dari Jalur C dan B |
| `tests/`, `.github/workflows/`, `package.json` | Pemeriksa dan uji otomatis; hanya dipakai agen dan GitHub Actions, tidak dimuat situs |

## Langkah memasukkan paket ini ke GitHub (GitHub Desktop, Windows)

1. Klik kanan berkas ZIP paket ini → **Extract All…** → **Extract**.
2. Buka **GitHub Desktop** → **File → New repository…**
   - *Name*: `neraca-warga`
   - *Description*: `Media ajar interaktif Pendidikan Pancasila Kelas IX`
   - *Local path*: pilih folder tempat kamu menyimpan proyek
   - **Jangan** centang *Initialize this repository with a README*; *Git ignore* dan *License*: **None**
   - Klik **Create repository**.
3. Di GitHub Desktop pilih **Repository → Show in Explorer**. Salin **seluruh isi** folder hasil ekstrak (README.md, AGENTS.md, CLAUDE.md, folder `docs`) ke folder yang terbuka.
4. Kembali ke GitHub Desktop. Di kolom *Summary* tulis `Gerbang 0: paket dokumen perencanaan Neraca Warga`, lalu klik **Commit to main**.
5. Klik **Publish repository**. Hapus centang **Keep this code private** (GitHub Pages gratis membutuhkan repositori publik), lalu klik **Publish repository**.
6. GitHub Pages **belum** perlu diaktifkan. Langkahnya ada di `docs/04-SPESIFIKASI-TEKNIS.md` §16 dan dilakukan setelah NW-01 selesai.

> Catatan: karena repositori publik, isi `docs/sumber/` (PDF modul) juga dapat dilihat orang lain. Jika tidak menginginkannya, jangan salin folder `docs/sumber` sebelum *commit*.

### Memperbarui paket (misalnya Gerbang 0b)

1. Klik kanan ZIP pembaruan → **Extract All…** → **Extract**.
2. Di GitHub Desktop pilih **Repository → Show in Explorer**.
3. Salin seluruh isi folder hasil ekstrak ke folder yang terbuka. Bila muncul pertanyaan, pilih **Replace the files in the destination**.
4. Kembali ke GitHub Desktop, isi *Summary* sesuai pesan commit yang diberikan, klik **Commit to main**, lalu **Push origin**.

## Mengaktifkan GitHub Pages (sekali saja)

1. Buka <https://github.com/Y4N-D/neraca-warga> di peramban, lalu klik **Settings** (tab paling kanan).
2. Di menu kiri, klik **Pages**.
3. Pada **Build and deployment** → **Source**, pilih **Deploy from a branch**.
4. Pada **Branch**, pilih **main** dan folder **/ (root)**, lalu klik **Save**.
5. Tunggu 1–3 menit, lalu muat ulang halaman Settings → Pages. Bila muncul tulisan *Your site is live at https://y4n-d.github.io/neraca-warga/*, situs sudah bisa dibuka.

Setiap kali GitHub Pages selesai memperbarui situs, alur *Uji situs terbit* di tab **Actions** memeriksa ke-22 halaman di alamat aslinya.

## Memulai pembangunan

1. Jawab keputusan terbuka di `docs/01-PRD.md` §14 bila ingin mengubah usulan bawaan, termasuk K-11 (Nara) dan K-12 (titik jeda video). Cukup tulis jawaban di sesi Claude berikutnya.
2. Pastikan hasil terakhir sudah di-*commit* dan di-*push*. Buka `docs/07-PROMPT-AGEN.md`, salin prompt fitur berikutnya, lalu kirim ke sesi Claude baru. Agen mengambil isi repositori langsung dari GitHub; ZIP hanya cadangan bila GitHub tidak bisa diakses.
3. Bila ingin bekerja paralel, jalankan juga prompt **NW-02** (visual) dan **NW-03** (konten) di sesi lain.
4. Setelah mengubah berkas di `assets/data/`, agen menjalankan `node tests/skema/rapikan.mjs` agar format JSON tetap rapi.

## Kredit

- Penyusun modul dan pengembang media: I Wayan Gede Griyawana.
- Sumber utama: Modul Ajar Pendidikan Pancasila Kelas IX *Tantangan Pemenuhan Hak dan Kewajiban Warga Negara* dan Buku Siswa Pendidikan Pancasila untuk SMP/MTs Kelas IX (Prahara dkk., 2023).
- Praktik web mengikuti [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance).
- Rencana lisensi: kode MIT; teks dan ilustrasi CC BY-NC-SA 4.0; font SIL OFL 1.1; ikon Lucide ISC (menunggu keputusan YAN, PRD K-10).
