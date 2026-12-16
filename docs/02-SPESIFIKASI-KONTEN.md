# Spesifikasi Konten — Neraca Warga

Dokumen ini adalah **satu-satunya sumber konten** situs. Agen tidak boleh menambah, mengubah, atau mengarang isi materi di luar dokumen ini. Konten dikelompokkan per halaman, diberi ID, dan diberi tanda asal.

## 0. Aturan konten

### 0.1 Tanda asal

| Tanda | Arti | Boleh diubah agen? |
| --- | --- | --- |
| `[MODUL]` | Kutipan dari modul ajar; hanya pemenggalan baris yang dirapikan | Tidak. Salin persis |
| `[ADAPTASI]` | Dari modul, disesuaikan untuk layar (misalnya "peserta didik" menjadi "kamu") tanpa mengubah makna | Hanya perbaikan ejaan; perubahan makna perlu izin YAN |
| `[DRAF]` | Tulisan baru untuk kebutuhan situs (umpan balik, petunjuk, pembahasan, ucapan Nara) | Boleh dipoles bahasanya; perubahan isi perlu izin YAN |
| `[VERIFIKASI-PASAL]` | Rujukan pasal yang **tidak** tertulis di modul | **Tidak tampil** sebelum YAN menyetujuinya |
| `[DIISI-YAN]` | Isi yang hanya bisa ditulis YAN | Agen menulis penanda `TODO-YAN` dan melaporkannya |

### 0.2 Gaya bahasa

- Sapaan untuk siswa: **kamu** (jamak: **kalian**). Hindari "anda".
- Kalimat pendek dan aktif. Satu gagasan per kalimat bila memungkinkan.
- Penulisan pasal: **Pasal 28E ayat (3) UUD NRI Tahun 1945** pada penyebutan pertama di setiap halaman, selanjutnya boleh **Pasal 28E ayat (3)**.
- Umpan balik tidak menghakimi. Jangan memakai kata *salah besar*, *payah*, atau sejenisnya.
- Angka mengikuti modul. Jangan membulatkan atau menghitung ulang kecuali disebut di sini.

### 0.3 Rujukan Buku Siswa

Buku Siswa yang dimaksud adalah Prahara, Y. D., Khoiriyaningsih, & Afriansyah, A. (2023). *Pendidikan Pancasila untuk SMP/MTs Kelas IX* (Cet. ke-2, ed. revisi). Pusat Perbukuan. Situs **tidak menyalin gambar atau teks Buku Siswa** selain yang sudah dikutip modul. Situs hanya menyebut nomor halamannya.

### 0.4 Pola dua arah: Nara dan siklus Tanya–Jawab–Tanggap `[DRAF]`

**Inti.** Situs ini berbicara dengan siswa, bukan hanya menampilkan bacaan. Pemandu bernama **Nara** bertanya, siswa menjawab, Nara menanggapi jawaban yang benar-benar dipilih atau ditulis siswa, lalu perjalanan berlanjut. Siklus ini berulang di semua halaman siswa. Naskah lengkapnya ada di §15.

**Siapa Nara.** Namanya diambil dari kata *neraca*. Wujudnya neraca orisinal yang ramah: tiang toska dengan wajah sederhana, piringan kiri jingga (kewajiban), dan piringan kanan biru (hak). Nara bukan tiruan tokoh film atau acara mana pun. Nara juga **bukan chatbot AI**: setiap ucapannya ditulis di §15 dan disetujui YAN, tidak ada teks yang dibuat mesin. Nama dan wujud Nara menunggu keputusan YAN (PRD K-11).

**Aturan percakapan**

| ID | Aturan |
| --- | --- |
| R1 | **Ritme.** Tidak ada lebih dari ±120 kata teks naratif tanpa satu pertanyaan. Pengecualian: teks kasus LKPD, serta tabel dan **daftar rujukan** yang memang dibaca utuh, yaitu daftar bagian, daftar sumber, kotak pengayaan, kartu rujukan, ringkasan pengganti video, dan tabel acuan seperti rubrik penilaian. Di HTML, blok seperti itu diberi tanda `data-ritme="rujukan"` (teks kasus: `data-ritme="kasus"`) dan tidak dihitung oleh AU-12 (06 §3); tandanya tidak boleh dipakai pada paparan materi yang seharusnya diselingi pertanyaan (ditegaskan di NW-10, catatan masalah no. 11) |
| R2 | **Satu pertanyaan per gelembung**, diletakkan di akhir gelembung |
| R3 | **Setiap pilihan punya tanggapan.** Pertanyaan yang punya jawaban tepat tidak boleh ditanggapi dengan kalimat umum seperti "Terima kasih" |
| R4 | **Tanggapan belum tepat** selalu berisi penanda netral, jawaban yang tepat atau penunjuk ke teks, dan alasan singkat. Tidak memakai kata *salah* |
| R5 | **Tanpa materi baru.** Tanggapan tidak menambah fakta di luar modul. Untuk jawaban keliru, Nara menunjuk ke teks modul |
| R6 | **Pertanyaan pendapat** tidak dinilai. Tanggapannya menggemakan pilihan siswa lalu menghubungkannya ke langkah berikutnya |
| R7 | **Ingatan.** Setiap stasiun memuat minimal satu tanggapan yang merujuk jawaban siswa sebelumnya. Setiap ingatan punya teks cadangan bila jawaban itu tidak ada |
| R8 | **Keselamatan.** Nara tidak menanyakan nama, alamat, atau identitas, dan tidak meminta cerita pengalaman pribadi sebagai korban. Pertanyaan sensitif selalu punya pilihan *Tidak ingin menjawab*, jawabannya tidak disimpan, dan tanggapannya menautkan kotak *Butuh bantuan?* (§11) |
| R9 | **Jujur soal pemeriksaan.** Untuk jawaban isian, Nara hanya memeriksa kelengkapan, bukan kebenaran isi, dan mengatakannya terus terang |
| R10 | **Tanpa batas waktu.** Siswa boleh berhenti kapan saja dan melanjutkan nanti |

**Suara Nara**

- Kalimat pendek (sebaiknya ≤ 15 kata), aktif, menyapa *kamu*. Di LKPD, karena perangkat dipakai berkelompok, Nara menyapa *kalian*.
- Nara menyebut dirinya *aku*. Nara tidak berpura-pura menjadi manusia.
- Ramah tetapi tidak kekanak-kanakan. Tanpa emoji. Paling banyak satu tanda seru per gelembung.
- Pujian spesifik, misalnya "Tepat, kamu menemukan pasal tentang kewajiban", bukan sekadar "Hebat".
- Netral: tidak menghakimi pelaku atau korban dalam kasus dan tidak menyebut tokoh nyata.

**Penanda tanggapan.** Dipakai bergiliran sesuai urutan pertanyaan agar tidak monoton.

| Jenis tanggapan | Penanda | Pose Nara |
| --- | --- | --- |
| Tepat | "Tepat!" · "Seimbang!" · "Betul sekali." · "Kamu jeli!" | seimbang |
| Sebagian | "Ada benarnya." · "Hampir lengkap." | berpikir |
| Belum tepat | "Belum tepat." · "Neracaku miring sedikit." · "Hmm, belum pas." | miring |
| Pendapat | (tanpa penanda nilai) | menyapa |
| Perasaan atau topik sensitif | (tanpa penanda nilai) | empati |

**Gema.** Untuk isian, Nara mengutip jawaban siswa: `Kamu menulis: "{80 karakter pertama}…"`. Kutipan dipotong di batas kata dan selalu ditampilkan sebagai teks biasa.

**Ingatan.** Pola kalimatnya: `Di stasiun {nama}, kamu {tindakan}: {nilai}.` Variabel yang boleh diingat tercantum di §15.1.

### 0.5 Status keputusan YAN

Tanda di §0.1 menyatakan **asal** teks dan tetap ditulis. **Status** setiap butir dicatat di `docs/laporan/verifikasi-konten.md` dan di medan `status` berkas JSON.

- **8 Desember 2026.** YAN menyetujui semua butir `[DRAF]` dan `[VERIFIKASI-PASAL]` di dokumen ini, termasuk seluruh naskah Nara §15 dan rambu jawaban LKPD §5.11. Tidak ada butir yang dihapus. Semua pasal di rambu tertulis di modul, jadi tidak ada rujukan pasal baru.
- **Teks HTML berkode H-** (H-UMUM-01, H-UMUM-02, H-MUL-01 s.d. H-MUL-03, H-AMT-01 s.d. H-AMT-03, H-RB-01 s.d. H-RB-03, H-SEL-01, H-UJI-01, H-REN-01, H-REN-02, H-BRK-01) disetujui sesuai teks di bagian masing-masing. Jalur A menyalinnya ke HTML apa adanya.
- **Perapian gaya.** Delapan belas kartu naskah dirapikan menurut §0.4 dengan persetujuan YAN, tanpa mengubah makna dan tanpa menyentuh kutipan `[MODUL]`: N-BER-01, N-MUL-03, N-MUL-08, N-AMT-02, N-AMT-07, N-AMT-10, N-AMT-11, N-RB1-04, N-RB1-05, N-RB2-01, N-RB2-06, N-RB3-02, N-RB3-03, N-RB3-04, N-RB3-06, N-RB3-07, N-RB4-01, N-BRK-03. Teks di §15 sudah teks barunya.
- **Tambahan 8 Desember 2026 (sesi Jalur B kedua).** YAN menyetujui teks antarmuka buatan JavaScript H-UMUM-03 s.d. H-UMUM-07 (§12, dari `docs/spek/NW-04.md` S10), penjelasan privasi H-TTG-01 untuk `tentang.html` (§1.10), dan ringkasan video YAN-01 beserta perapian ejaannya (§3.3). Jalur A menyalinnya apa adanya. Keputusan dicatat di `docs/laporan/verifikasi-konten.md`.
- **Tambahan 11 Desember 2026 (GT-03).** YAN menyetujui teks antarmuka Ruang Baca H-RB-04 s.d. H-RB-07 (§12) dengan kata-kata persis seperti yang sudah tampil di situs (GT-03 P2). H-RB-07 *Bagian Ruang Baca* kini tampil sebagai judul pita navigasi bagian (teks [DRAF] contoh pola C yang disetujui di GT-02 Tahap 2, T3). Jalur A menyalinnya apa adanya. Keputusan dicatat di `docs/laporan/verifikasi-konten.md`.
- **Tambahan 12 Desember 2026 (NW-06).** YAN menyetujui teks antarmuka contoh Mulai dan Amati (GT-02 R7 dan T3) sebagai H-UMUM-08, H-MUL-04 s.d. H-MUL-07, dan H-AMT-04 s.d. H-AMT-07 (§12), dengan kata-kata persis seperti di contoh pola C (`docs/spek/NW-06.md` P2). Ringkasan video (§3.3) diberi tanda `data-ritme="rujukan"` di HTML karena ia pengganti video yang dibaca utuh, sehingga tidak dihitung batas ritme R1. Jalur A menyalinnya apa adanya. Keputusan dicatat di `docs/laporan/verifikasi-konten.md`.
- **NW-07, Gerbang 1 (12 Desember 2026).** Teks antarmuka kegiatan Ruang Baca H-RB-08 s.d. H-RB-17 (§12) dicatat. H-RB-08 dan H-RB-09 sudah disetujui YAN di GT-02 Tahap 2 (T3). H-RB-10 s.d. H-RB-17 diusulkan dengan status draf dan belum tampil di situs sampai disetujui YAN. Tidak ada ucapan Nara, materi, atau rujukan pasal baru.
- **NW-07, keputusan Gerbang 1 (12 Desember 2026).** YAN menyetujui Rencana tanpa keberatan atas usulan, sehingga H-RB-10 s.d. H-RB-17 disetujui apa adanya (`docs/spek/NW-07.md`, Keputusan YAN di Gerbang 1, P6).
- **NW-08, Gerbang 1 (12 Desember 2026).** Teks antarmuka Selidiki dan LKPD H-SEL-02 s.d. H-SEL-18 (§12) dicatat. H-SEL-02 s.d. H-SEL-11 adalah teks [DRAF] contoh Selidiki dan LKPD 1 yang sudah disetujui YAN di GT-02 Tahap 2 (T3), disalin persis, jadi berstatus disetujui. H-SEL-12 dan H-SEL-13 tertulis di contoh tanpa tanda [DRAF] tetapi belum ada di dokumen ini; H-SEL-14 s.d. H-SEL-18 teks baru. Keduanya diusulkan dengan status draf dan belum tampil di situs sampai disetujui YAN (`docs/spek/NW-08.md` R7, P7). Tidak ada ucapan Nara, materi, atau rujukan pasal baru. "Letak" N-LK-01 (§15.6) diperbarui setelah YAN memilih letaknya (keputusan K1, `docs/spek/NW-08.md` P1 dan P2).
- **NW-08, keputusan Gerbang 1 (12 Desember 2026).** YAN menyetujui Rencana ("disetujui") tanpa keberatan atas usulan, sehingga H-SEL-12 s.d. H-SEL-18 disetujui apa adanya (P7). Letak N-LK-01 (§15.6) dipindah ke pembuka halaman LKPD, di bawah judul dan di atas *Petunjuk pengerjaan*, tetap sebelum isian L0 (K1, P1 = A); setelah peran dipilih LKPD tetap di L0 (P2 = A). Kata-kata Nara tidak berubah.
- **NW-09, Gerbang 2 (13 Desember 2026).** YAN menyetujui usul Gerbang 1 P1 s.d. P7: H-UJI-08 s.d. H-UJI-11 (§12) disetujui apa adanya. Catatan letak N-UJI-01 (setiap kunjungan) dan N-UJI-03 (ditampilkan `<nw-kuis>` di pita Hasil) ditambahkan di §15.7; kata-kata Nara tidak berubah.
- **NW-09, Gerbang 1 (13 Desember 2026).** Teks antarmuka Uji H-UJI-02 s.d. H-UJI-11 (§12) dicatat. H-UJI-02 s.d. H-UJI-07 adalah teks [DRAF] contoh Uji yang sudah disetujui YAN di GT-02 Tahap 2 (T3), disalin persis, jadi berstatus disetujui. H-UJI-08 dan H-UJI-09 tertulis di contoh tanpa tanda [DRAF] tetapi belum ada di dokumen ini; H-UJI-10 dan H-UJI-11 memakai kata-kata yang sudah ada (H-RB-16 dan pilihan N-UJI-03) sebagai tombol baru. Keempatnya diusulkan dengan status draf dan belum tampil di situs sampai disetujui YAN (`docs/spek/NW-09.md` R7, P3, P4, P7). Tidak ada ucapan Nara, materi, atau rujukan pasal baru.
- **NW-10, Gerbang 1 (16 Desember 2026).** Teks antarmuka Renungkan dan Berkarya H-REN-03 s.d. H-REN-08 dan H-BRK-02 s.d. H-BRK-06 (§12) dicatat; rinciannya di `docs/spek/NW-10.md` R7. Tiga perbaikan dokumen atas keputusan YAN dan catatan masalah ikut dikerjakan: kolom *HAM dalam demokrasi Pancasila* pada Perbandingan §4.3 kini bertanda `[ADAPTASI]` (no. 9), catatan Jalur A di §1.10 menyebut **empat** judul tebal (no. 10), dan aturan ritme R1 di §0.4 menyebut daftar rujukan secara tersurat (no. 11). Dua usul perubahan label naskah menunggu keputusan YAN: ringkasan isi pada pilihan N-BRK-02 (§15.9, catatan masalah no. 4) dan bentuk huruf kecil untuk label yang disisipkan di tengah kalimat N-REN-08 (§15.8, catatan masalah no. 18). Kata-kata Nara tidak berubah.
- **NW-10, keputusan Gerbang 2 (16 Desember 2026).** YAN menyetujui Spesifikasi (*"Gerbang 2 NW-10 disetujui. Lanjutkan"*) dengan usul G2-1 s.d. G2-5: sisipan `{bentuk}` N-BRK-01 berhuruf awal kecil (§15.9), rekap N-REN-09 tetap, catatan tampilan BD-2 bertanda `[ADAPTASI]` (§8.3), baris "Siklus n dari 3 · d detik" tampil di kedua mode gerak, dan tanda baca kutipan gema dicatat sebagai catatan masalah no. 29.
- **NW-10, keputusan Gerbang 1 (16 Desember 2026).** YAN menyetujui Rencana (*"Gerbang 1 NW-10 disetujui. Lanjutkan."*) tanpa keberatan atas usulan, sehingga H-REN-04 s.d. H-REN-08, H-BRK-05, dan H-BRK-06 (§12) disetujui apa adanya (P11). Label pilihan N-BRK-02 kini berisi ringkasan isi bank data (§15.9, P8) dan sisipan `{bagianTersulit}` N-REN-08 memakai bentuk huruf awal kecil (§15.8, P9); tanggapan Nara tidak berubah. Kata-kata itu tercatat di §15.8 dan §15.9.
- **NW-11, Gerbang 1 (16 Desember 2026).** Teks antarmuka Mode Guru H-GURU-01 s.d. H-GURU-26 (§12) dicatat; rinciannya di `docs/spek/NW-11.md` R7. H-GURU-01 s.d. H-GURU-09 adalah teks [DRAF] contoh Mode Guru (GT-02 T3) yang sudah disetujui YAN di GT-02 Tahap 2, disalin persis, jadi berstatus disetujui. H-GURU-10 dan H-GURU-11 tertulis di contoh tanpa tanda [DRAF]; H-GURU-12 s.d. H-GURU-26 teks baru. Keduanya berstatus draf dan belum tampil di situs sampai disetujui YAN (`docs/spek/NW-11.md` P11). H-GURU-24 dan H-GURU-25 adalah kata-kata Lampiran 1 dan 3 modul yang diusulkan masuk §5 dan §6 sebagai `[MODUL]` (P8); H-GURU-26 hanya dipakai bila timer Mode Guru disimpan di perangkat (P1). Tidak ada ucapan Nara, materi, atau rujukan pasal baru.
- **NW-11, keputusan Gerbang 1 (16 Desember 2026).** YAN menyetujui Rencana tanpa keberatan atas usulan, sehingga H-GURU-10 s.d. H-GURU-26 (§12) disetujui apa adanya (`docs/spek/NW-11.md` P11). Timer Mode Guru disimpan di perangkat, jadi daftar privasi §1.10 mendapat butir H-GURU-26 (P1). Judul bagian lembar LKPD kosong dan lembar soal post-test kini tertulis sebagai `[MODUL]` di §5.12 dan §6.4 (P8, H-GURU-24, H-GURU-25). Predikat sikap di kalkulator memakai rentang §10.3 (P5, H-GURU-22). Tidak ada ucapan Nara, materi, atau rujukan pasal baru.
- **GT-01, Gerbang 1 (8 Desember 2026).** Teks antarmuka halaman depan H-BER-01 s.d. H-BER-05 (§12) diusulkan dengan status draf. Teks ini belum tampil di situs sampai disetujui YAN.
- **GT-01, keputusan Gerbang 1 dan revisi YAN (8 Desember 2026).** H-BER-02 (Opsi A), H-BER-03, H-BER-04, dan H-BER-05 disetujui. H-BER-01 dihapus atas permintaan YAN (tanpa label di atas judul). Tombol *Mulai Belajar* di Beranda diganti ajakan menggulir H-BER-06 `[DRAF]`, yang menunggu keputusan YAN. Baris *Tombol utama Beranda* di tabel §12 dihapus saat GT-01 dibangun. Tanggapan bersama N-BER-01 (§15.2) masih menyebut *Mulai Belajar* dan baru diubah setelah YAN memutuskan usulan di `docs/spek/GT-01.md` (G2-2).
- **GT-01, keputusan Gerbang 2 dan Bangun (9 Desember 2026).** H-BER-06 disetujui (G2-3). Tanggapan bersama N-BER-01 (§15.2) diubah menjadi "… Kalau siap, gulir ke bawah dan mulai dari stasiun *Mulai*." (G2-2). Kalimat lisensi huruf judul H-TTG-02 (§1.9) disetujui bersama huruf League Spartan (G2-1). Baris *Tombol utama Beranda* di tabel §12 dihapus karena tombolnya tidak ada lagi.
- **Isian YAN.** Semuanya teks HTML yang dipasang Jalur A:

| Kode | Bagian | Keputusan YAN |
| --- | --- | --- |
| YAN-01 | §3.3 · `amati.html` | Diisi YAN 8 Des 2026; teks di §3.3 beserta perapian ejaan dan tanda baca disetujui |
| YAN-02 | §15.4 · `amati.html` | Ditunda: video diputar utuh dulu. Titik jeda serta kartu N-AMT-04a dan N-AMT-04b belum dibuat |
| YAN-03 | §1.9 · `tentang.html` | Tampilkan NIM **2414041001** dan **Universitas Pendidikan Ganesha** |
| YAN-04 | §1.9 · `tentang.html` | Dikosongkan; baris dosen tidak ditampilkan |
| YAN-05 | §1.1 · `tentang.html` | Dikosongkan seperti di modul (SMP ………) |

---

## 1. Identitas dan komponen inti (untuk `tentang.html` dan Mode Guru)

### 1.1 Identitas modul `[MODUL]`

| Butir | Isi |
| --- | --- |
| Nama Sekolah | SMP ……… (dikosongkan; lihat PRD K-04; keputusan YAN-05, 8 Des 2026) |
| Nama Penyusun | I Wayan Gede Griyawana |
| Mata Pelajaran | Pendidikan Pancasila |
| Materi | Tantangan Pemenuhan Hak dan Kewajiban Warga Negara |
| Bab/Subbab | Bab 2 Hak dan Kewajiban Warga Negara / Subbab D |
| Kelas/Fase | IX/D |
| Semester | I (Ganjil) |
| Alokasi Waktu | 3 × 40 menit (3 JP), 1 kali pertemuan |
| Tahun Ajaran | 2026/2027 |

### 1.2 Kompetensi awal `[MODUL]`

Peserta didik telah memahami pengertian hak dan kewajiban, pelaksanaan hak dan kewajiban secara seimbang, serta hak dan kewajiban warga negara dalam UUD NRI Tahun 1945 (Bab 2 subbab A sampai C). Peserta didik juga pernah menjumpai contoh pelanggaran hak dan pengabaian kewajiban di lingkungan sekitar, seperti perundungan, ujaran kebencian di media sosial, dan pelanggaran lalu lintas.

### 1.3 Dimensi profil lulusan `[MODUL]`

Pengantar: Permendikdasmen Nomor 10 Tahun 2025 tentang Standar Kompetensi Lulusan merumuskan kembali Profil Pelajar Pancasila menjadi delapan dimensi profil lulusan. Modul ini mengembangkan lima dimensi berikut beserta padanannya dalam Profil Pelajar Pancasila.

| Dimensi | Deskripsi | Padanan Profil Pelajar Pancasila |
| --- | --- | --- |
| Keimanan dan Ketakwaan terhadap Tuhan YME | Peserta didik menghormati martabat sesama manusia sebagai ciptaan Tuhan, termasuk menghormati hak orang lain untuk beribadah menurut agama dan kepercayaannya. | Beriman, bertakwa kepada Tuhan YME, dan berakhlak mulia |
| Kewargaan | Peserta didik menyadari hak dan kewajibannya sebagai warga negara, menaati norma dan hukum, serta menghormati hak orang lain. | Berkebinekaan global dan elemen akhlak bernegara dari dimensi beriman, bertakwa kepada Tuhan YME, dan berakhlak mulia |
| Penalaran Kritis | Peserta didik mampu menganalisis hak yang terganggu, kewajiban yang diabaikan, dan dampak permasalahan pemenuhan hak dan kewajiban di lingkungan sekitar. | Bernalar kritis |
| Kolaborasi | Peserta didik mampu bekerja sama dalam kelompok untuk merumuskan upaya penyelesaian masalah secara adil. | Bergotong royong (elemen kolaborasi) |
| Komunikasi | Peserta didik mampu menyampaikan hasil diskusi secara runtut, santun, dan meyakinkan. | Bergotong royong (elemen kolaborasi, subelemen komunikasi) |

### 1.4 Pendekatan, model, metode `[MODUL]`

- **Pendekatan:** Pembelajaran Mendalam (*Deep Learning*). Prinsip: berkesadaran, bermakna, dan menggembirakan.
- **Model:** *Problem Based Learning* (PBL).
- **Metode:** Diskusi kelompok, tanya jawab, presentasi, dan penugasan.

### 1.5 Capaian Pembelajaran `[MODUL]`

Pada akhir Fase D, murid memiliki kemampuan sebagai berikut.
**Elemen Undang-Undang Dasar Negara Republik Indonesia Tahun 1945:** Menerapkan norma dan aturan; memahami tata urutan peraturan perundang-undangan yang berlaku di Indonesia; **menggunakan hak dan menerapkan kewajiban sebagai warga negara**; memahami sejarah, fungsi, dan kedudukan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945; mempraktikkan kemerdekaan berpendapat sebagai warga negara dalam era keterbukaan informasi.

Keterangan sumber: Keputusan Kepala BSKAP Nomor 046/H/KR/2025 tentang Capaian Pembelajaran pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah. Perubahan melalui Keputusan Kepala BKPDM Nomor 020 Tahun 2026 hanya mencakup mata pelajaran Agama dan Budi Pekerti sehingga CP Pendidikan Pancasila di atas tetap berlaku. Frasa bercetak tebal menjadi fokus modul ini.

> Catatan tampilan: frasa fokus (**menggunakan hak dan menerapkan kewajiban sebagai warga negara**) ditebalkan, sama seperti di modul.

### 1.6 Tujuan pembelajaran `[MODUL]`

**Tujuan Pembelajaran Bab 2 (diadaptasi dari Buku Siswa hlm. 32).** Peserta didik mampu menerapkan hak dan kewajiban warga negara sesuai dengan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 serta melakukan upaya menghormati hak dan kewajiban warga negara. Peserta didik juga mampu menerapkan hak dan kewajiban secara seimbang di berbagai bidang kehidupan.

**Tujuan Pembelajaran Pertemuan Ini (Subbab D)**

1. Peserta didik mampu menganalisis permasalahan pemenuhan hak dan kewajiban warga negara di Indonesia beserta pasal UUD NRI Tahun 1945 yang terkait melalui diskusi kasus secara berkelompok dengan cermat.
2. Peserta didik mampu merumuskan minimal dua upaya yang logis untuk menghormati hak dan kewajiban warga negara secara seimbang, termasuk dukungan terhadap penegakan hukum, melalui diskusi kelompok.

### 1.7 Pemahaman bermakna `[MODUL]`

Melalui pembelajaran tentang tantangan pemenuhan hak dan kewajiban warga negara, peserta didik menyadari bahwa hak dan kewajiban harus dijalankan secara seimbang. Sikap menuntut hak tanpa menunaikan kewajiban, seperti yang tampak pada perundungan, ujaran kebencian di media sosial, pelanggaran lalu lintas, dan perusakan hutan, merugikan hak orang lain serta dapat memicu pertikaian, konflik, dan kekerasan. Pemahaman ini menjadi bekal bagi peserta didik untuk menghormati hak orang lain, menaati norma dan hukum, serta mendukung penegakan hukum sebagai wujud tanggung jawab warga negara yang baik.

### 1.8 Cakupan materi `[MODUL]`

| Jenis | Cakupan |
| --- | --- |
| Fakta | Data kasus kekerasan di satuan pendidikan tahun 2020-2025 (JPPI); data bentuk perundungan pada riset PISA 2018; contoh permasalahan di media sosial, tawuran pelajar, pelanggaran lalu lintas, dan alih fungsi hutan lindung. |
| Konsep | Hak, kewajiban, hak asasi manusia, kewajiban dasar manusia (kewajiban asasi), penegakan hukum, lembaga dan aparat penegak hukum (kepolisian, kejaksaan, hakim, dan advokat), serta lembaga peradilan (Mahkamah Agung beserta lingkungan peradilan umum, agama, militer, dan tata usaha negara, serta Mahkamah Konstitusi). |
| Prinsip | Hak dan kewajiban harus dilaksanakan secara seimbang; HAM dalam demokrasi Pancasila menyeimbangkan hak individu dengan kepentingan umum; setiap orang wajib menghormati HAM orang lain dan tunduk pada pembatasan yang ditetapkan dengan undang-undang (Pasal 28J UUD NRI Tahun 1945). |
| Prosedur | Langkah menganalisis kasus: mengidentifikasi hak yang terganggu, menentukan kewajiban yang diabaikan, mengaitkannya dengan pasal UUD NRI Tahun 1945, menjelaskan dampak, dan merumuskan upaya penyelesaian. |

### 1.9 Pengembang dan kredit (untuk `tentang.html`)

- Penyusun modul dan pengembang media: **I Wayan Gede Griyawana**, mahasiswa S1 Pendidikan Pancasila dan Kewarganegaraan. NIM dan nama perguruan tinggi tampil setelah dikonfirmasi (PRD K-05).
- NIM dan perguruan tinggi (YAN-03, dikonfirmasi 8 Des 2026): **NIM 2414041001**, **Universitas Pendidikan Ganesha**.
- Dosen pengampu/pembimbing: dikosongkan (YAN-04, 8 Des 2026). Baris ini tidak tampil di `tentang.html`.
- Lisensi aset: lihat PRD K-10.
- Kalimat lisensi di `tentang.html`: "Kode situs: lisensi MIT. Teks dan ilustrasi: CC BY-NC-SA 4.0. Huruf Plus Jakarta Sans: SIL OFL 1.1. Huruf League Spartan: SIL OFL 1.1. Ikon Lucide: lisensi ISC." Bagian "Huruf League Spartan: SIL OFL 1.1." adalah **H-TTG-02** (GT-01), disetujui YAN 9 Desember 2026 bersama keputusan G2-1; kalimat lainnya sudah ada sejak NW-01.

### 1.10 Penjelasan privasi (untuk `tentang.html`, bagian *Privasi*) `[DRAF]`

Kode laporan: **H-TTG-01**, disetujui YAN 8 Desember 2026. Dasar: 04 §8 dan §15, 02 §15.1, AGENTS.md aturan 9. Teks ini melengkapi kalimat privasi singkat §12 yang sudah tampil di awal bagian *Privasi*, dan tombol *Hapus data di perangkat ini* yang sudah ada tetap di akhir bagian. Bahasa ditulis untuk siswa Kelas IX.

Neraca Warga tidak memakai akun dan tidak melacakmu. Jawabanmu hanya tersimpan di perangkat ini. *(kalimat §12 yang sudah ada)*

Situs ini tidak memakai *cookie*, analitik, atau iklan. Video di stasiun Amati baru dimuat dari YouTube setelah kamu mengetuknya.

**Apa yang disimpan di perangkat ini?**

Neraca Warga menyimpan beberapa hal di peramban perangkat yang sedang kamu pakai. Data ini tidak dikirim ke mana pun, juga tidak kepada gurumu.

- Progres belajarmu: stasiun yang sudah kamu kunjungi, bagian Ruang Baca yang sudah kamu baca, dan halaman stasiun terakhir yang kamu buka.
- Lencana yang sudah kamu dapat.
- Jawaban dan isianmu: catatan pemantik, tebakan grafik, tanggapan awal, jawaban LKPD, skor kuis (lima yang terakhir), refleksi, dan rencana karya.
- Pilihan tema tampilan.
- Segmen dan sisa waktu timer Mode Guru. *(H-GURU-26, NW-11; hanya terisi bila guru memakai Mode Guru di perangkat ini)*

**Apa yang diingat Nara?**

Nara bukan kecerdasan buatan. Semua ucapannya sudah ditulis lebih dulu, dan jawabanmu tidak dikirim ke mana pun. Agar bisa menanggapimu di stasiun berikutnya, Nara hanya mengingat percakapan yang sudah selesai dan jawaban berikut:

- tebakanmu tentang jumlah kasus pada 2025;
- tanggapan awalmu tentang hak dan kewajiban yang terganggu;
- misi yang menurutmu paling menantang;
- ide kampanye yang kamu pilih;
- masalah yang paling dekat dengan lingkunganmu;
- peranmu di kelompok;
- bagian LKPD yang paling sulit bagi kelompokmu;
- hak dan kewajibanmu sebagai pelajar yang kamu tulis di Ruang Baca.

**Apa yang tidak pernah disimpan?**

- Namamu, nama anggota kelompokmu, dan kelasmu. Isian nama di LKPD hanya dipakai untuk dicetak.
- Pilihanmu di Cek Perasaan dan jawabanmu tentang perasaan setelah Teknik STOP.
- Jawabanmu atas pertanyaan apakah kamu pernah melihat atau mendengar perundungan.
- Nilai yang dimasukkan guru ke kalkulator nilai di Mode Guru.
- Semua jawaban percakapan saat Mode kelas aktif.

**Bagaimana cara menghapusnya?**

- Ketuk **Hapus data di perangkat ini**. Tombolnya ada di Menu, di Beranda, dan di bawah ini.
- Pilih **Hapus data** pada kotak konfirmasi. Semua jawaban, progres, lencana, dan pilihan tema di perangkat ini terhapus. Tindakan ini tidak dapat dibatalkan.
- Ingin mengulang percakapan di satu halaman saja? Ketuk **Ulangi percakapan** di halaman itu. Jawaban isianmu tetap tersimpan.
- Memakai perangkat sekolah atau perangkat bersama? Hapus data setelah selesai belajar agar jawabanmu tidak dibaca orang lain.
- Data juga terhapus bila data situs atau riwayat peramban di perangkat ini dihapus.

Catatan untuk Jalur A: empat judul tebal dipasang sebagai `<h3>` di dalam `#privasi` (diperbaiki di NW-10, catatan masalah no. 10). Teks ini tidak bertanda `data-asal="modul"`. Bila kelak ada data baru yang disimpan (04 §8), teks ini wajib diperbarui lebih dulu lewat Jalur B.

---

## 2. Stasiun 1 — Mulai (`mulai.html`)

**Label prinsip:** Berkesadaran · Menggembirakan
**Percakapan Nara:** §15.3 (N-MUL-01 s.d. N-MUL-09). Teks di bagian ini tetap menjadi sumber; naskah menunjukkan kapan dan bagaimana Nara menyampaikannya.

### 2.1 Pembuka `[DRAF]`

- Judul: **Mulai: Siapkan diri**
- Pengantar: "Sebelum belajar, kenali dulu perasaanmu, lalu pemanasan sebentar. Siap?"

### 2.2 Cek Perasaan `[DRAF]`

Pertanyaan: **"Bagaimana perasaanmu hari ini?"** Keterangan kecil: *Pilihanmu tidak disimpan dan tidak dikirim ke mana pun.*

| ID | Ikon (SVG, bukan emoji sistem) | Label | Respons |
| --- | --- | --- | --- |
| P-01 | Wajah tersenyum lebar | Senang | Asyik! Bawa semangat itu ke stasiun berikutnya. |
| P-02 | Wajah datar | Biasa saja | Tidak apa-apa. Siapa tahu kegiatan hari ini membuatmu penasaran. |
| P-03 | Wajah mengantuk | Lelah | Terima kasih sudah jujur. Tarik napas sebentar; kamu boleh belajar pelan-pelan. |
| P-04 | Wajah cemas | Cemas | Wajar merasa cemas. Kalau ada yang mengganggu pikiranmu, kamu bisa bercerita kepada guru atau guru BK. |
| P-05 | Wajah sedih | Sedih | Terima kasih sudah memberi tahu. Kamu tidak sendirian; ceritakan kepada guru, guru BK, atau orang tua jika kamu mau. |
| P-06 | Wajah kesal | Kesal | Perasaan kesal itu wajar. Coba tarik napas pelan tiga kali. Jika perlu, bicarakan dengan orang dewasa yang kamu percaya. |

Untuk P-04, P-05, dan P-06, tampilkan juga tautan ke kotak **Butuh bantuan?** (§11).

### 2.3 Permainan "Hak atau Kewajiban?"

**Petunjuk** `[ADAPTASI]`: Bacalah pernyataan berikut. Pilih **Hak** (tangan kanan), **Kewajiban** (tangan kiri), atau **Keduanya** (kedua tangan) untuk hal yang merupakan hak sekaligus kewajiban.

Susunan tombol mengikuti aturan tangan modul: **Kewajiban** di kiri, **Keduanya** di tengah, **Hak** di kanan.

**Bank pernyataan.** Kolom *Asal* menunjukkan bagian modul yang menjadi dasar.

| ID | Pernyataan | Jawaban | Dasar yang ditampilkan | Asal |
| --- | --- | --- | --- | --- |
| HK-01 | Mengeluarkan pendapat | Hak | Kebebasan berserikat, berkumpul, dan mengeluarkan pendapat (Pasal 28E) | Contoh *ice breaking* modul; tabel Pasal 28E |
| HK-02 | Membayar pajak | Kewajiban | Membayar pajak merupakan salah satu kewajiban warga negara sebagai bentuk partisipasi dalam membangun bangsa dan negara | Contoh *ice breaking*; Lampiran 2 bagian 2 |
| HK-03 | Menghormati hak asasi orang lain | Kewajiban | Kewajiban menghormati HAM orang lain (Pasal 28J) | Contoh *ice breaking*; tabel Pasal 28J |
| HK-04 | Ikut serta dalam upaya pembelaan negara | Keduanya | Hak dan kewajiban dalam upaya pembelaan negara (Pasal 27 ayat (3)) | Contoh *ice breaking*; Lampiran 2 bagian 3 |
| HK-05 | Mendapat pendidikan | Hak | Hak mendapat pendidikan (Pasal 31 ayat (1)) | Lampiran 2 bagian 3 |
| HK-06 | Mengikuti pendidikan dasar | Kewajiban | Kewajiban mengikuti pendidikan dasar (Pasal 31 ayat (2)) | Lampiran 2 bagian 3 |
| HK-07 | Ikut serta dalam usaha pertahanan dan keamanan negara | Keduanya | Hak dan kewajiban dalam usaha pertahanan dan keamanan negara (Pasal 30 ayat (1)) | Lampiran 2 bagian 3 |
| HK-08 | Menjunjung hukum dan pemerintahan | Kewajiban | Kewajiban menjunjung hukum dan pemerintahan (Pasal 27 ayat (1)) | Lampiran 2 bagian 3 |
| HK-09 | Memperoleh pekerjaan dan penghidupan yang layak | Hak | Hak atas pekerjaan dan penghidupan yang layak (Pasal 27 ayat (2)) | Lampiran 2 bagian 3 |
| HK-10 | Mendapatkan lingkungan hidup yang baik dan sehat | Hak | Hak mendapatkan lingkungan hidup yang baik dan sehat (Pasal 28H ayat (1)) | Lampiran 2 bagian 1d |
| HK-11 | Tunduk pada pembatasan yang ditetapkan dengan undang-undang | Kewajiban | Kewajiban tunduk pada pembatasan yang ditetapkan dengan undang-undang (Pasal 28J) | Tabel Pasal 28J |
| HK-12 | Memeluk agama dan beribadah menurut agamanya | Hak | Kebebasan memeluk agama (Pasal 28E) | Tabel Pasal 28E |
| HK-13 | Menggunakan fasilitas umum, seperti jalan | Hak | Setiap warga negara berhak menggunakan fasilitas umum | Lampiran 2 bagian 2 |
| HK-14 | Merawat fasilitas umum | Kewajiban | Setiap warga negara berkewajiban merawat fasilitas umum | Lampiran 2 bagian 2 |

Komposisi: 6 Hak, 6 Kewajiban, 2 Keduanya. Di akhir permainan neraca harus tampak **seimbang**.

**Umpan balik** `[DRAF]`:

- Benar: "Tepat! *{pernyataan}* termasuk **{jawaban}**. {dasar}."
- Belum tepat: "Belum tepat. *{pernyataan}* termasuk **{jawaban}**. {dasar}."
- Akhir: "Kamu menjawab {benar} dari 14 pernyataan dengan tepat. Lihat neracanya: hak dan kewajiban selalu berpasangan." Lalu kutipan `[MODUL]`: *Hak seseorang selalu disertai kewajiban orang lain untuk menghormatinya.*
- Tombol: **Main lagi** (urutan diacak) · **Lanjut ke Tujuan Belajar**
- Token selalu jatuh ke piringan **jawaban yang tepat** (butir *Keduanya* menjatuhkan satu token ke setiap piringan), sehingga neraca pasti seimbang di akhir. Kalimat akhir di atas disampaikan Nara lewat N-MUL-03.

### 2.4 Tujuan belajar ramah siswa `[DRAF]`

**Setelah belajar di sini, kamu bisa:**

1. membedah sebuah kasus: hak siapa yang terganggu, kewajiban apa yang diabaikan, dan pasal UUD NRI Tahun 1945 mana yang terkait;
2. mengusulkan minimal dua upaya yang adil bagi semua pihak, termasuk mendukung penegakan hukum.

**Yang akan kamu lakukan:** mengamati data dan video → menyelidiki satu kasus bersama kelompok → menguji pemahaman → merenungkan pelajaran → berkarya untuk kampanye antiperundungan.

Tautan kecil: *Lihat rumusan resmi tujuan pembelajaran* → `tentang.html#tujuan`.

### 2.5 Pertanyaan pemantik `[MODUL]`

1. Pernahkah kamu melihat atau mendengar peristiwa perundungan, baik di sekolah maupun di media sosial? Hak siapa yang terganggu dalam peristiwa itu?
2. Apa yang akan terjadi apabila setiap orang hanya menuntut haknya tanpa melaksanakan kewajibannya?
3. Siapa saja yang berperan agar hak setiap warga negara dapat terpenuhi?

**Catatan keselamatan** `[ADAPTASI]`, tampil di atas pertanyaan: "Kamu tidak perlu menceritakan pengalaman pribadi sebagai korban, baik di sini maupun di depan kelas. Jika ingin bercerita, sampaikan secara pribadi kepada guru atau guru BK."

**Kolom catatan** `[DRAF]` (opsional per pertanyaan): label *Catatanmu (opsional)*; petunjuk di atas kolom: *Hanya tersimpan di perangkat ini. Jangan menulis nama orang.*

---

## 3. Stasiun 2 — Amati (`amati.html`)

**Label prinsip:** Berkesadaran
**Percakapan Nara:** §15.4 (N-AMT-01 s.d. N-AMT-12).

### 3.1 Pembuka `[DRAF]`

- Judul: **Amati: Apa yang sedang terjadi?**
- Pengantar: "Masalah hak dan kewajiban bukan cerita jauh. Amati data dan video berikut, lalu tuliskan tanggapan awalmu."

### 3.2 Grafik kasus kekerasan di satuan pendidikan `[MODUL]`

| Tahun | Jumlah kasus |
| --- | --- |
| 2020 | 91 |
| 2021 | 142 |
| 2022 | 194 |
| 2023 | 285 |
| 2024 | 573 |
| 2025 | 641 |

- Judul grafik `[ADAPTASI]`: *Jumlah seluruh kasus kekerasan di satuan pendidikan, 2020–2025*
- Keterangan wajib `[ADAPTASI]`: Data mencakup seluruh kasus kekerasan di satuan pendidikan, **tidak hanya perundungan**.
- Sumber `[ADAPTASI]` (dari daftar pustaka modul): Jaringan Pemantau Pendidikan Indonesia (JPPI) dalam detikEdu (2025, 30 Desember). *Miris! Kasus kekerasan di satuan pendidikan naik 600% dalam 6 tahun.* https://www.detik.com/edu/sekolah/d-8284613/miris-kasus-kekerasan-di-satuan-pendidikan-naik-600-dalam-6-tahun

**Interaksi "Tebak dulu!"** `[DRAF]`

- Sebelum batang 2025 tampil: "Pada 2020 tercatat 91 kasus. Menurutmu, berapa kasus pada 2025?"
- *Slider*: 0–1.000, langkah 10, nilai awal 100. Label nilai tampil besar: "Tebakanku: {n} kasus".
- Tombol: **Lihat kenyataannya**.
- Respons:
  - jika |tebakan − 641| ≤ 50: "Tebakanmu sangat dekat! Tercatat 641 kasus pada 2025."
  - jika tebakan < 591: "Kenyataannya lebih banyak: 641 kasus. Jumlah itu sekitar tujuh kali lipat dibanding 2020."
  - jika tebakan > 691: "Tebakanmu lebih tinggi. Tercatat 641 kasus, sekitar tujuh kali lipat dibanding 2020."
- Pertanyaan lanjutan: "Menurutmu, hak siapa yang terganggu ketika kekerasan terjadi di sekolah?" → menggulir ke §3.5.

### 3.3 Video materi

- Judul `[MODUL]`: Video materi Tantangan Pemenuhan Hak dan Kewajiban Warga Negara
- Tautan asli: https://www.youtube.com/watch?v=uG8lYTLmUBk
- Sematan: `https://www.youtube-nocookie.com/embed/uG8lYTLmUBk`
- Fasad `[DRAF]`: "Ketuk untuk memutar video (memerlukan internet; video dimuat dari YouTube)."
- Pesan luring `[DRAF]`: "Video tidak bisa diputar karena kamu sedang luring. Baca ringkasannya di bawah."
- **Ringkasan isi video** `[DIISI-YAN]`: 3–5 kalimat. Ringkasan ini wajib ada untuk aksesibilitas dan mode luring. Diisi YAN pada 8 Des 2026 (YAN-01); ejaan dan tanda baca dirapikan agen tanpa mengubah isi, dan perapian itu disetujui YAN pada hari yang sama. Jalur A memasangnya di `amati.html` menggantikan penanda `TODO-YAN`.

  > Video dari kanal Indra Edu ini membahas materi Pendidikan Pancasila Kelas IX Bab 2 mengenai tantangan pemenuhan hak dan kewajiban warga negara secara seimbang guna mencegah konflik, permusuhan, dan kekerasan. Berbagai permasalahan yang menjadi tantangan tersebut meliputi pelanggaran etika kebebasan berekspresi di media sosial, tindak kekerasan seperti tawuran dan perundungan (*bullying*), ketidakpatuhan terhadap aturan lalu lintas, serta alih fungsi lahan hutan lindung. Untuk mengatasinya, warga negara perlu menerapkan keseimbangan hak dan kewajiban dalam kehidupan sehari-hari, seperti menjaga lingkungan, belajar giat, menaati peraturan, dan bertoleransi antarumat beragama, yang sejalan dengan jaminan hak asasi manusia dalam UUD NRI Tahun 1945. Selain kesadaran masyarakat, pemenuhan hak dan kewajiban ini juga diperkuat melalui penegakan hukum oleh kepolisian, kejaksaan, hakim, dan advokat, serta didukung oleh lembaga peradilan umum, peradilan agama, peradilan militer, dan peradilan tata usaha negara.

### 3.4 Gambar Buku Siswa `[ADAPTASI]`

"Lihat juga Gambar 2.9 *Kampanye Antiperundungan* pada Buku Siswa hlm. 50." Gambar buku tidak disalin.

### 3.5 Tanggapan awal `[DRAF]`

Pengantar: "Tidak ada jawaban benar atau salah di sini. Tanggapanmu akan kamu uji lagi saat menyelidiki kasus."

**A. Hak siapa yang terganggu?** (boleh pilih lebih dari satu)
*Chip:* Hak atas rasa aman · Hak atas kehormatan dan martabat · Hak mendapat pendidikan · Hak anak atas perlindungan dari kekerasan · Lainnya (tulis sendiri)

**B. Kewajiban apa yang diabaikan?**
*Chip:* Menghormati hak asasi orang lain · Menaati norma dan hukum · Menjaga ucapan, termasuk di media sosial · Menghargai dan menolong teman · Lainnya (tulis sendiri)

**C. Tanggapanmu dalam satu atau dua kalimat** (teks bebas, opsional)

### 3.6 Bentuk perundungan menurut riset PISA 2018 `[MODUL]`

| Bentuk perundungan | Proporsi |
| --- | --- |
| Dihina atau diolok-olok | 20% |
| Barang dicuri dan dirusak | 20% |
| Rumor buruk disebarkan | 18% |
| Dipukul dan didorong | 15% |
| Dikucilkan | 13% |
| Diintimidasi | 8% |
| Diancam | 6% |

- Sumber `[MODUL]`: OECD/Kompas (2019) dalam Prahara dkk. (2023, hlm. 59).
- Catatan cara membaca `[MODUL]`: Ketujuh angka berjumlah 100% sehingga menunjukkan proporsi antarbentuk perundungan, bukan persentase peserta didik yang mengalami setiap bentuk perundungan.

---

## 4. Ruang Baca (`ruang-baca.html`, `baca-*.html`)

**Judul hub:** **Ruang Baca: Tantangan Pemenuhan Hak dan Kewajiban Warga Negara**
**Pengantar hub** `[DRAF]`: "Ruang Baca berisi bahan bacaan modul. Buka kapan saja, terutama saat kelompokmu menyelidiki kasus."
**Percakapan Nara:** §15.5. Setiap bagian dibaca sambil ditanya: teks modul dibagi menjadi potongan yang terbuka setelah siswa menjawab pertanyaan Nara. Pembagian potongan tidak mengubah satu kata pun teks modul.

| Bagian | Berkas | Estimasi baca |
| --- | --- | --- |
| 1. Permasalahan Pemenuhan Hak dan Kewajiban di Indonesia | `baca-permasalahan.html` | 4 menit |
| 2. Upaya Menghormati Hak dan Kewajiban Warga Negara | `baca-upaya.html` | 4 menit |
| 3. Penghargaan dan Penghormatan terhadap Hak Asasi Manusia di Indonesia | `baca-ham.html` | 6 menit |
| 4. Penegakan Hukum sebagai Upaya Pemenuhan Hak dan Kewajiban Warga Negara | `baca-penegakan-hukum.html` | 5 menit |

### 4.0 Pengantar bahan bacaan `[MODUL]` (tampil di hub)

Pada subbab ini, kalian akan mempelajari berbagai tantangan dalam pemenuhan hak dan kewajiban warga negara. UUD NRI Tahun 1945 sebagai konstitusi Indonesia telah mengatur hak dan kewajiban warga negara. Negara akan sejahtera apabila setiap warga negara memahami hak dan kewajibannya serta menerapkannya dalam kehidupan berbangsa dan bernegara. Kondisi negara juga akan terasa aman apabila warga negaranya melaksanakan hak dan kewajiban sesuai dengan ketentuan.

Pelaksanaan hak selalu berkaitan dengan kewajiban. Keduanya harus selaras dan seimbang karena seseorang tidak dapat hanya menuntut haknya sambil mengabaikan kewajibannya. Pelaksanaan hak dan kewajiban yang tidak seimbang dapat menyebabkan pertikaian, konflik, permusuhan, dan kekerasan. Kondisi tersebut menjadi tantangan bagi seluruh warga negara untuk senantiasa melaksanakan hak dan kewajiban secara seimbang.

### 4.1 Bagian 1 — Permasalahan Pemenuhan Hak dan Kewajiban di Indonesia `[MODUL]`

Beberapa permasalahan yang menjadi tantangan pemenuhan hak dan kewajiban secara seimbang di Indonesia berkaitan dengan dinamika kehidupan sosial masyarakat. Permasalahan tersebut antara lain sebagai berikut.

- **a. Terganggunya kenyamanan dan perlindungan terkait kebebasan berekspresi.** Kebebasan berekspresi, khususnya di media sosial pada era digital, sering menimbulkan pelanggaran etika berkomunikasi, seperti saling menghujat dan saling menyudutkan antarpihak. Hal ini merupakan dampak era keterbukaan ketika seseorang mengekspresikan dirinya tanpa menghormati hak dan martabat orang lain.
- **b. Masih terdapat tindak kekerasan di berbagai sektor kehidupan masyarakat.** Contohnya adalah tawuran antarpelajar, perundungan (*bullying*) di sekolah, serta konflik yang mengganggu keamanan. Peristiwa tersebut mengabaikan pemenuhan hak dan kewajiban warga negara.
- **c. Masih terdapat masyarakat yang tidak menaati peraturan lalu lintas.** Contohnya adalah tidak mematuhi rambu lalu lintas, tidak mengenakan helm, dan tidak memiliki Surat Izin Mengemudi (SIM) saat berkendara.
- **d. Terdapat alih fungsi lahan hutan lindung menjadi perkebunan.** Alih fungsi tersebut dilakukan oleh sebagian masyarakat dan perusahaan sehingga mengganggu ekosistem flora dan fauna serta fungsi hutan lindung sebagai pengatur tata air dan pencegah banjir. Kondisi tersebut merugikan hak warga atas lingkungan hidup yang baik dan sehat sebagaimana dijamin Pasal 28H ayat (1) UUD NRI Tahun 1945.

Permasalahan tersebut mengganggu upaya pemenuhan hak dan kewajiban di negara kita. Kita sebagai warga negara dapat berpartisipasi menegakkan hak dan kewajiban dengan berusaha menaati norma dan peraturan yang berlaku dalam masyarakat.

**Kotak Fakta Terkini** `[MODUL]`: Perundungan merupakan tindakan tidak terpuji dan termasuk pelanggaran hak asasi manusia. Perundungan juga merupakan salah satu bentuk kekerasan di satuan pendidikan. Data Jaringan Pemantau Pendidikan Indonesia (JPPI) yang dilaporkan detikEdu (2025) menunjukkan bahwa jumlah seluruh kasus kekerasan di satuan pendidikan, tidak hanya perundungan, terus meningkat, yaitu 91 kasus (2020), 142 kasus (2021), 194 kasus (2022), 285 kasus (2023), 573 kasus (2024), dan 641 kasus (2025).

Tabel PISA 2018 ditampilkan lagi di bagian ini (data dan catatan sama dengan §3.6).

**Kartu Masalah** (interaksi IM-10). Judul kartu `[DRAF]`, isi kartu `[MODUL]` (butir a–d di atas).

| ID | Judul kartu | Butir modul | Tautan |
| --- | --- | --- | --- |
| KM-a | Berekspresi tanpa menghormati | a | LKPD 1 → `kasus-1.html` |
| KM-b | Kekerasan: perundungan dan tawuran | b | LKPD 2 → `kasus-2.html` |
| KM-c | Melanggar aturan lalu lintas | c | LKPD 3 → `kasus-3.html` |
| KM-d | Hutan lindung beralih fungsi | d | LKPD 4 → `kasus-4.html` |

### 4.2 Bagian 2 — Upaya Menghormati Hak dan Kewajiban Warga Negara `[MODUL]`

Hak dan kewajiban saling berkaitan sehingga pelaksanaannya harus seimbang. Menurut Notonegoro (dalam Prahara dkk., 2023, hlm. 35 dan 37), hak adalah kekuasaan untuk menerima atau melakukan sesuatu yang semestinya diterima atau dilakukan oleh pihak tertentu, sedangkan kewajiban adalah beban untuk memberikan sesuatu yang semestinya diberikan oleh pihak tertentu. Hak seseorang selalu disertai kewajiban orang lain untuk menghormatinya. Pelaksanaan hak juga tidak bersifat mutlak karena setiap orang wajib menghormati hak asasi orang lain dan tunduk pada pembatasan yang ditetapkan dengan undang-undang (Pasal 28J UUD NRI Tahun 1945). Hak tertentu, seperti hak untuk hidup, bahkan sudah dimiliki sejak manusia berada dalam kandungan (Pasal 53 ayat (1) Undang-Undang Nomor 39 Tahun 1999).

Pelaksanaan hak dan kewajiban yang tidak seimbang berpotensi menimbulkan permasalahan dalam kehidupan bermasyarakat, berbangsa, dan bernegara. Warga negara yang baik semestinya menghormati hak orang lain dengan cara melaksanakan kewajibannya di berbagai aspek kehidupan.

Sebagai seorang anak, kamu berhak memperoleh kasih sayang dan perlindungan dari orang tua sekaligus berkewajiban menghormati dan membantu orang tua. Sebagai seorang pelajar, kamu berhak memperoleh pendidikan dan pengajaran sekaligus berkewajiban belajar dengan sungguh-sungguh serta menghormati guru.

Contoh keseimbangan hak dan kewajiban dalam kehidupan sehari-hari sebagai berikut.

- a. Hak untuk hidup sehat diimbangi dengan kewajiban menjaga lingkungan, misalnya membuang sampah pada tempatnya.
- b. Hak memperoleh pendidikan dan pengajaran diimbangi dengan kewajiban belajar dengan giat dan sungguh-sungguh.
- c. Hak beribadah dengan tenang diimbangi dengan kewajiban menghargai teman yang berbeda agama dan keyakinan dengan tidak mengganggu ibadah mereka.
- d. Hak menikmati kehidupan yang tertib dan aman diimbangi dengan kewajiban menaati peraturan dan hukum yang berlaku.
- e. Hak untuk dihargai oleh teman diimbangi dengan kewajiban menghargai dan menolong teman yang membutuhkan.
- f. Hak memperoleh kasih sayang orang tua dan keluarga diimbangi dengan kewajiban patuh, taat, dan membantu orang tua di rumah.

Upaya menghormati hak dan kewajiban tersebut merupakan wujud partisipasi dan dukungan terhadap terciptanya stabilitas keamanan guna mencapai pembangunan bangsa yang dicita-citakan. Pembangunan berbagai fasilitas umum, seperti jalan Trans Papua Barat, merupakan wujud pemenuhan hak warga negara oleh pemerintah. Setiap warga negara berhak menggunakan fasilitas umum tersebut dan berkewajiban merawatnya. Membayar pajak juga merupakan salah satu kewajiban warga negara sebagai bentuk partisipasi dalam membangun bangsa dan negara.

**Permainan Pasangan Seimbang** (IM-11)

Petunjuk `[DRAF]`: "Ketuk satu **hak**, lalu ketuk **kewajiban** yang menyeimbangkannya. Jika pasangannya tepat, neraca tetap seimbang."

| ID | Hak `[MODUL]` | Kewajiban `[MODUL]` |
| --- | --- | --- |
| PS-1 | Hak untuk hidup sehat | Menjaga lingkungan, misalnya membuang sampah pada tempatnya |
| PS-2 | Hak memperoleh pendidikan dan pengajaran | Belajar dengan giat dan sungguh-sungguh |
| PS-3 | Hak beribadah dengan tenang | Menghargai teman yang berbeda agama dan keyakinan dengan tidak mengganggu ibadah mereka |
| PS-4 | Hak menikmati kehidupan yang tertib dan aman | Menaati peraturan dan hukum yang berlaku |
| PS-5 | Hak untuk dihargai oleh teman | Menghargai dan menolong teman yang membutuhkan |
| PS-6 | Hak memperoleh kasih sayang orang tua dan keluarga | Patuh, taat, dan membantu orang tua di rumah |
| PS-7 `[ADAPTASI]` | Hak menggunakan fasilitas umum | Merawat fasilitas umum |

PS-7 disusun dari kalimat modul "Setiap warga negara berhak menggunakan fasilitas umum tersebut dan berkewajiban merawatnya", sehingga bertanda `[ADAPTASI]`, bukan kutipan persis.

Umpan balik `[DRAF]`: tepat → "Seimbang!"; belum tepat → "Neracanya miring. Coba pasangan lain." Setelah 2 kali keliru pada hak yang sama, beri petunjuk "Pikirkan: apa yang harus kamu lakukan agar hak itu tetap terjaga?" Selesai → "Semua pasangan seimbang. Begitulah seharusnya hak dan kewajiban dijalankan."

### 4.3 Bagian 3 — Penghargaan dan Penghormatan terhadap Hak Asasi Manusia di Indonesia `[MODUL]`

Globalisasi memunculkan kesadaran baru masyarakat dunia tentang pentingnya penghormatan terhadap hak asasi manusia (HAM). Isu HAM mendapat tempat utama dan harus direalisasikan di seluruh dunia karena HAM merupakan nilai yang bersifat universal, tidak terkecuali di Indonesia.

HAM di Indonesia berlandaskan Pancasila sehingga berbeda dengan HAM yang dianut negara penganut demokrasi liberal. Negara demokrasi liberal lebih mementingkan kepentingan individu, sedangkan di Indonesia nilai gotong royong menjadi ciri khas yang memperkuat asas kerakyatan dan kebangsaan. HAM dalam demokrasi Pancasila menyeimbangkan hak individu dengan hak masyarakat dengan mengedepankan musyawarah untuk mencapai kesepakatan. Kebebasan individu di Indonesia tidak lebih tinggi daripada kepentingan bersama atau kepentingan umum. Meskipun demikian, pembatasan terhadap kebebasan individu hanya dapat dilakukan dengan undang-undang untuk menjamin penghormatan atas hak dan kebebasan orang lain serta memenuhi tuntutan yang adil (Pasal 28J ayat (2) UUD NRI Tahun 1945).

**Kutipan** (tampil sebagai `<blockquote>` dalam `<figure>`):
Pasal 1 angka 1 Undang-Undang Nomor 39 Tahun 1999 tentang Hak Asasi Manusia: "Hak Asasi Manusia adalah seperangkat hak yang melekat pada hakikat dan keberadaan manusia sebagai makhluk Tuhan Yang Maha Esa dan merupakan anugerah-Nya yang wajib dihormati, dijunjung tinggi dan dilindungi oleh negara, hukum, Pemerintah, dan setiap orang demi kehormatan serta perlindungan harkat dan martabat manusia."

Hak asasi harus berjalan beriringan dengan kewajiban dasar manusia yang sering disebut kewajiban asasi, yaitu seperangkat kewajiban yang apabila tidak dilaksanakan, tidak memungkinkan terlaksana dan tegaknya hak asasi manusia (Pasal 1 angka 2 Undang-Undang Nomor 39 Tahun 1999). Sebagai negara hukum, Indonesia mengatur HAM dalam Bab XA UUD NRI Tahun 1945 yang terdiri atas Pasal 28A sampai dengan Pasal 28J sebagai berikut.

**Peta Pasal** (IM-12). Data `pasal.json`. Kolom *Pokok pengaturan* `[MODUL]`.

| ID | Pasal | Pokok pengaturan | Jenis |
| --- | --- | --- | --- |
| 28A | Pasal 28A | Hak untuk hidup serta mempertahankan hidup dan kehidupannya. | Hak |
| 28B | Pasal 28B | Hak membentuk keluarga melalui perkawinan yang sah; hak anak atas kelangsungan hidup, tumbuh, dan berkembang serta perlindungan dari kekerasan dan diskriminasi. | Hak |
| 28C | Pasal 28C | Hak mengembangkan diri, mendapat pendidikan, memperoleh manfaat ilmu pengetahuan dan teknologi, seni, dan budaya, serta memajukan diri secara kolektif. | Hak |
| 28D | Pasal 28D | Hak atas pengakuan, jaminan, perlindungan, dan kepastian hukum yang adil; hak untuk bekerja; hak memperoleh kesempatan yang sama dalam pemerintahan; serta hak atas status kewarganegaraan. | Hak |
| 28E | Pasal 28E | Kebebasan memeluk agama, memilih pendidikan, pekerjaan, dan kewarganegaraan; kebebasan meyakini kepercayaan serta menyatakan pikiran dan sikap sesuai dengan hati nurani; serta kebebasan berserikat, berkumpul, dan mengeluarkan pendapat. | Hak |
| 28F | Pasal 28F | Hak berkomunikasi serta mencari, memperoleh, memiliki, menyimpan, mengolah, dan menyampaikan informasi. | Hak |
| 28G | Pasal 28G | Hak atas perlindungan diri pribadi, keluarga, kehormatan, martabat, harta benda, dan rasa aman; hak bebas dari penyiksaan atau perlakuan yang merendahkan martabat manusia; serta hak memperoleh suaka politik. | Hak |
| 28H | Pasal 28H | Hak hidup sejahtera lahir dan batin, bertempat tinggal, mendapatkan lingkungan hidup yang baik dan sehat, memperoleh pelayanan kesehatan dan jaminan sosial, serta hak milik pribadi. | Hak |
| 28I | Pasal 28I | Hak yang tidak dapat dikurangi dalam keadaan apa pun, hak bebas dari perlakuan diskriminatif, penghormatan terhadap identitas budaya, serta tanggung jawab negara dalam perlindungan dan penegakan HAM. | Hak |
| 28J | Pasal 28J | Kewajiban menghormati HAM orang lain dan tunduk pada pembatasan yang ditetapkan dengan undang-undang. | Kewajiban |

Paragraf lanjutan `[MODUL]`: UUD NRI Tahun 1945 juga mengatur hak dan kewajiban warga negara di luar Bab XA, antara lain Pasal 27 ayat (1) tentang kewajiban menjunjung hukum dan pemerintahan, Pasal 27 ayat (2) tentang hak atas pekerjaan dan penghidupan yang layak, Pasal 27 ayat (3) dan Pasal 30 ayat (1) tentang hak dan kewajiban dalam upaya pembelaan negara serta usaha pertahanan dan keamanan negara, serta Pasal 31 ayat (1) dan ayat (2) tentang hak mendapat pendidikan dan kewajiban mengikuti pendidikan dasar. Ketentuan tentang HAM di Indonesia diatur lebih lanjut, antara lain, dalam Undang-Undang Nomor 39 Tahun 1999 tentang Hak Asasi Manusia. Pengaturan tersebut perlu dipahami agar setiap warga negara dapat melaksanakan hak dan kewajiban secara seimbang dalam kehidupan sehari-hari.

**Pasal di luar Bab XA** `[ADAPTASI]` (dalam `pasal.json` juga; pokok pengaturan diringkas dari paragraf di atas):

| ID | Pasal | Pokok pengaturan | Jenis |
| --- | --- | --- | --- |
| 27-1 | Pasal 27 ayat (1) | Kewajiban menjunjung hukum dan pemerintahan | Kewajiban |
| 27-2 | Pasal 27 ayat (2) | Hak atas pekerjaan dan penghidupan yang layak | Hak |
| 27-3 | Pasal 27 ayat (3) | Hak dan kewajiban dalam upaya pembelaan negara | Keduanya |
| 30-1 | Pasal 30 ayat (1) | Hak dan kewajiban dalam usaha pertahanan dan keamanan negara | Keduanya |
| 31-1 | Pasal 31 ayat (1) | Hak mendapat pendidikan | Hak |
| 31-2 | Pasal 31 ayat (2) | Kewajiban mengikuti pendidikan dasar | Kewajiban |
| 24-2 | Pasal 24 ayat (2) | Kekuasaan kehakiman dilakukan oleh Mahkamah Agung beserta badan peradilan yang berada di bawahnya dan oleh Mahkamah Konstitusi. (dari bagian 4b) | Kelembagaan (tidak ditampilkan di pemilih pasal LKPD) |

Total entri `pasal.json`: **17**.

**Perbandingan** (tampilan dua kolom, judul kolom `[DRAF]`): *HAM dalam demokrasi liberal* `[MODUL]`: lebih mementingkan kepentingan individu. *HAM dalam demokrasi Pancasila* `[ADAPTASI]`: menyeimbangkan hak individu dengan hak masyarakat, mengedepankan musyawarah, dan berciri gotong royong. Kolom kedua adalah ringkasan paragraf di atas, bukan kutipan persis, jadi tandanya `[ADAPTASI]` dan selnya tidak diberi `data-asal="modul"` di HTML (keputusan YAN 16 Desember 2026; catatan masalah no. 9).

### 4.4 Bagian 4 — Penegakan Hukum sebagai Upaya Pemenuhan Hak dan Kewajiban Warga Negara `[MODUL]`

Upaya pemenuhan hak dan kewajiban penting dilakukan untuk menciptakan stabilitas keamanan dalam kehidupan bermasyarakat, berbangsa, dan bernegara. Penegakan hukum demi mewujudkan keseimbangan hak dan kewajiban warga negara memerlukan lembaga dan aparat penegak hukum serta lembaga peradilan.

**a. Lembaga dan aparat penegak hukum** (teks bacaan di `baca-penegakan-hukum.html`)

| ID | Lembaga/Aparat | Peran dalam penegakan hukum `[MODUL]` |
| --- | --- | --- |
| polri | Kepolisian Negara Republik Indonesia (Polri) | Memelihara keamanan dan ketertiban masyarakat, menegakkan hukum, serta memberikan perlindungan, pengayoman, dan pelayanan kepada masyarakat. Ketentuan tentang kepolisian diatur dalam Undang-Undang Nomor 2 Tahun 2002 tentang Kepolisian Negara Republik Indonesia. |
| kejaksaan | Kejaksaan | Melaksanakan kekuasaan negara di bidang penuntutan serta kewenangan lain berdasarkan undang-undang, termasuk menentukan dapat atau tidaknya suatu perkara diajukan ke pengadilan berdasarkan alat bukti yang sah. Ketentuan tentang kejaksaan diatur dalam Undang-Undang Nomor 16 Tahun 2004 sebagaimana telah diubah dengan Undang-Undang Nomor 11 Tahun 2021. |
| hakim | Hakim | Pejabat negara yang melakukan kekuasaan kehakiman dan berwenang memeriksa, mengadili, serta memutus perkara di pengadilan (Undang-Undang Nomor 48 Tahun 2009 tentang Kekuasaan Kehakiman). |
| advokat | Advokat | Orang yang berprofesi memberi jasa hukum, baik di dalam maupun di luar pengadilan, dan berstatus sebagai penegak hukum (Undang-Undang Nomor 18 Tahun 2003 tentang Advokat). |

Lembaga lain yang memiliki kewenangan penegakan hukum sesuai undang-undang antara lain Komisi Pemberantasan Korupsi (KPK), Direktorat Jenderal Bea dan Cukai, Direktorat Jenderal Pajak, dan Direktorat Jenderal Imigrasi.

**b. Lembaga peradilan**

Kekuasaan kehakiman dilakukan oleh Mahkamah Agung beserta badan peradilan yang berada di bawahnya dan oleh Mahkamah Konstitusi (Pasal 24 ayat (2) UUD NRI Tahun 1945). Komisi Yudisial berperan menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim. Lingkungan peradilan di bawah Mahkamah Agung sebagai berikut.

| ID | Lingkungan peradilan | Kewenangan `[MODUL]` |
| --- | --- | --- |
| umum | Peradilan Umum | Mengadili perkara pidana dan perdata bagi masyarakat pada umumnya melalui Pengadilan Negeri, Pengadilan Tinggi, dan Mahkamah Agung sebagai pengadilan negara tertinggi. Ketentuannya diatur dalam Undang-Undang Nomor 49 Tahun 2009 tentang Perubahan Kedua atas Undang-Undang Nomor 2 Tahun 1986 tentang Peradilan Umum. |
| agama | Peradilan Agama | Mengadili perkara tertentu antara orang-orang yang beragama Islam, seperti perkawinan, waris, wasiat, hibah, wakaf, zakat, dan ekonomi syariah, melalui Pengadilan Agama (tingkat pertama) dan Pengadilan Tinggi Agama (tingkat banding). |
| militer | Peradilan Militer | Mengadili tindak pidana yang dilakukan oleh anggota militer. |
| tun | Peradilan Tata Usaha Negara | Mengadili sengketa tata usaha negara antara warga masyarakat dan badan atau pejabat tata usaha negara untuk menjamin kedudukan warga masyarakat dalam hukum. |

**Kotak penutup** `[MODUL]`: Keberadaan lembaga dan aparat penegak hukum serta lembaga peradilan merupakan wujud upaya negara untuk menjamin pemenuhan hak dan pelaksanaan kewajiban setiap warga negara. Kita sebagai warga negara wajib menghormati dan menaati peraturan serta hukum yang berlaku sesuai dengan ketentuan peraturan perundang-undangan sebagai wujud tanggung jawab warga negara yang baik.

**Pohon Peradilan** (IM-13), struktur:

```text
Kekuasaan kehakiman (Pasal 24 ayat (2) UUD NRI Tahun 1945)
├─ Mahkamah Agung
│  ├─ Peradilan Umum (Pengadilan Negeri → Pengadilan Tinggi → Mahkamah Agung)
│  ├─ Peradilan Agama (Pengadilan Agama → Pengadilan Tinggi Agama)
│  ├─ Peradilan Militer
│  └─ Peradilan Tata Usaha Negara
└─ Mahkamah Konstitusi
Komisi Yudisial: menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim
```

**Permainan "Siapa yang Menangani?"** (IM-14). Situasi `[DRAF]` disusun dari tabel modul. Babak 1 memakai pilihan aparat/lembaga penegak hukum, babak 2 memakai pilihan lingkungan peradilan.

| ID | Situasi | Jawaban | Alasan (dari modul) |
| --- | --- | --- | --- |
| SM-01 | Warga melihat puluhan pelajar berkumpul membawa batu untuk tawuran di dekat jalan raya. | Kepolisian | Memelihara keamanan dan ketertiban masyarakat (sama dengan post-test no. 8) |
| SM-02 | Sebuah perkara perlu ditentukan apakah dapat diajukan ke pengadilan berdasarkan alat bukti yang sah. | Kejaksaan | Penuntutan dan menentukan dapat atau tidaknya perkara diajukan ke pengadilan |
| SM-03 | Sebuah perkara harus diperiksa, diadili, dan diputus di pengadilan. | Hakim | Memeriksa, mengadili, serta memutus perkara |
| SM-04 | Seorang warga membutuhkan jasa hukum untuk mendampinginya, di dalam maupun di luar pengadilan. | Advokat | Memberi jasa hukum di dalam maupun di luar pengadilan |
| SM-05 | Ada dugaan tindak pidana korupsi oleh pejabat. | KPK | Lembaga lain yang berwenang menegakkan hukum (Komisi Pemberantasan Korupsi) |
| SM-06 | Warga bersengketa dengan pejabat pemerintah akibat terbitnya keputusan tata usaha negara. | Peradilan Tata Usaha Negara | Sengketa TUN antara warga dan badan/pejabat TUN (sama dengan post-test no. 9) |
| SM-07 | Dua orang beragama Islam berselisih tentang pembagian waris. | Peradilan Agama | Perkara waris antara orang-orang beragama Islam |
| SM-08 | Seorang anggota militer diduga melakukan tindak pidana. | Peradilan Militer | Tindak pidana oleh anggota militer |
| SM-09 | Terjadi perkara pencurian di sebuah kampung. | Peradilan Umum | Perkara pidana dan perdata masyarakat pada umumnya |
| SM-10 | Ada laporan tentang perilaku seorang hakim yang tidak pantas. | Komisi Yudisial | Menjaga kehormatan, keluhuran martabat, serta perilaku hakim |

### 4.5 Sumber belajar `[MODUL]` (tampil di hub dan Tentang)

- Buku Siswa Pendidikan Pancasila untuk SMP/MTs Kelas IX karya Prahara dkk. (2023), Bab 2 subbab C hlm. 45-48 dan subbab D hlm. 49-62.
- Undang-Undang Dasar Negara Republik Indonesia Tahun 1945, khususnya Pasal 27, Pasal 28A sampai dengan Pasal 28J, Pasal 30, dan Pasal 31.
- Undang-Undang Nomor 39 Tahun 1999 tentang Hak Asasi Manusia.
- Video materi Tantangan Pemenuhan Hak dan Kewajiban Warga Negara: https://www.youtube.com/watch?v=uG8lYTLmUBk
- Video pengayaan Buku Siswa: https://buku.kemdikbud.go.id/s/KembaliKeSekolah
- Berita detikEdu tentang kasus kekerasan di satuan pendidikan tahun 2020-2025 (lihat Daftar Pustaka).
- Lingkungan sekitar, yaitu keluarga, sekolah, dan masyarakat, sebagai sumber pengamatan kasus pemenuhan hak dan kewajiban.

### 4.6 Kotak pengayaan `[ADAPTASI]` (untuk siswa berpencapaian tinggi)

"Sudah paham? Tantang dirimu: baca Undang-Undang Nomor 39 Tahun 1999 tentang Hak Asasi Manusia, telusuri berita tentang upaya penegakan hukum di Indonesia, lalu tulis analisis singkat tentang hak dan kewajiban yang terkait. Kamu juga dapat menyimak video pengayaan Buku Siswa hlm. 67." Tautan: https://buku.kemdikbud.go.id/s/KembaliKeSekolah

---

## 5. Stasiun 3 — Selidiki (`selidiki.html`, `kasus-1…4.html`)

**Label prinsip:** Bermakna
**Percakapan Nara:** §15.6 (N-SEL-01, N-LK-01 s.d. N-LK-11).

### 5.1 Pembuka `[DRAF]`

- Judul: **Selidiki: Bedah kasus bersama kelompokmu**
- Pengantar: "Setiap kelompok mendapat satu kasus. Ikuti langkah-langkahnya. Jika bingung, ketuk *Butuh petunjuk?*"

### 5.2 Peran kelompok

Nama peran `[MODUL]`, keterangan `[DRAF]`:

| Peran | Tugas |
| --- | --- |
| Ketua | Memimpin diskusi, membagi tugas, dan menjaga waktu |
| Notulis | Menuliskan jawaban kelompok di LKPD |
| Penyaji | Mempresentasikan poster dan hasil diskusi |
| Pencari informasi | Mencari bahan di Ruang Baca dan Buku Siswa |

Keterangan `[ADAPTASI]`: Guru menetapkan peran dengan memperhatikan minat kalian.

### 5.3 Petunjuk pengerjaan `[MODUL]` (sama untuk keempat LKPD, kecuali halaman Buku Siswa)

1. Bacalah kasus sesuai dengan kelompokmu secara saksama.
2. Diskusikan pertanyaan bersama anggota kelompok dengan memanfaatkan bahan bacaan pada Lampiran 2 serta Buku Siswa hlm. {halaman}.
3. Tuliskan jawaban pada kolom jawaban yang tersedia.
4. Buat poster gagasan solutif dari hasil diskusi untuk dipresentasikan oleh penyaji kelompok.
5. Waktu diskusi 25 menit dan poster 10 menit; setiap kelompok mendapat waktu presentasi 4 menit dan tanggapan 2 menit.

> Penyesuaian layar `[ADAPTASI]`: "bahan bacaan pada Lampiran 2" ditampilkan sebagai tautan "Ruang Baca".

### 5.4 Data per LKPD (`lkpd.json`)

| LKPD | Tema `[MODUL]` | Buku Siswa hlm. `[MODUL]` | Pihak untuk dampak (P2) `[MODUL]` | Pihak untuk upaya (P3) `[MODUL]` | Ruang Baca terkait |
| --- | --- | --- | --- | --- | --- |
| 1 | Kebebasan Berekspresi di Media Sosial | 49, 55-58, dan 60 | korban, pelaku, kelas, sekolah | pelajar | Bagian 1a, 3 |
| 2 | Perundungan dan Tawuran Pelajar | 50 dan 55-60 | korban, pelaku, sekolah, masyarakat | siswa, sekolah, aparat penegak hukum | Bagian 1b, 3, 4 |
| 3 | Pelanggaran Lalu Lintas oleh Pelajar | 46-48, 50, dan 60 | diri sendiri, orang lain, masyarakat | pelajar, orang tua, sekolah, pemerintah desa | Bagian 1c, 3, 4 |
| 4 | Alih Fungsi Hutan Lindung | 46-48, 50, 57-58, dan 60 | warga hilir, lingkungan, hubungan antarwarga | warga, pemerintah, pelajar | Bagian 1d, 3, 4 |

### 5.5 Teks kasus `[MODUL]`

**LKPD 1 — Kebebasan Berekspresi di Media Sosial**

Di sebuah SMP di kota kabupaten, para siswa kelas IX membuat akun media sosial kelas untuk berbagi kegiatan sekolah. Pada awalnya, akun tersebut berisi foto kegiatan kelas, ucapan ulang tahun, dan informasi tugas. Akun itu menjadi kebanggaan kelas karena jumlah pengikutnya terus bertambah.

Suatu hari, pengelola akun mengunggah video seorang teman sekelas yang terjatuh saat pelajaran olahraga dengan keterangan bernada mengejek. Dalam waktu singkat, kolom komentar dipenuhi hinaan dan julukan yang merendahkan. Siswa dari sekolah lain ikut membagikan video tersebut sehingga penyebarannya semakin luas.

Siswa yang menjadi bahan ejekan merasa malu dan tertekan. Selama beberapa hari, ia tidak masuk sekolah dan menutup semua akun media sosialnya. Ketika ditegur oleh teman-temannya, pengelola akun membela diri dengan alasan bahwa setiap orang berhak bebas berekspresi dan video itu hanya bercanda.

Orang tua siswa yang dirugikan melaporkan kejadian itu kepada wali kelas. Sebagian siswa menilai pengelola akun harus dihukum berat, sedangkan sebagian lainnya menganggap kejadian itu hanya candaan yang tidak perlu dibesar-besarkan. Wali kelas kemudian meminta perwakilan kelas mengusulkan penyelesaian yang adil bagi semua pihak serta aturan agar kejadian serupa tidak terulang.

Pertanyaan:
1. Hak siapa yang terganggu dan kewajiban apa yang diabaikan dalam kasus tersebut? Kaitkan jawabanmu dengan pasal UUD NRI Tahun 1945!
2. Apa dampak unggahan video dan komentar tersebut bagi korban, pelaku, kelas, dan sekolah?
3. Rumuskan minimal dua upaya yang dapat kamu lakukan sebagai pelajar agar hak dan kewajiban dalam bermedia sosial terlaksana secara seimbang, termasuk dukungan terhadap penegakan hukum!

Label kolom jawaban: (1) Hak yang terganggu, kewajiban yang diabaikan, dan pasal UUD NRI Tahun 1945; (2) Dampak bagi korban, pelaku, kelas, dan sekolah; (3) Upaya yang dapat dilakukan sebagai pelajar.

**LKPD 2 — Perundungan dan Tawuran Pelajar**

Dua SMP yang letaknya berdekatan sudah lama bersaing dalam pertandingan futsal antarsekolah. Setelah sebuah pertandingan berakhir ricuh, sejumlah siswa dari kedua sekolah saling mengejek melalui grup percakapan daring. Ejekan itu berkembang menjadi tantangan untuk berkelahi sepulang sekolah.

Beberapa siswa kelas IX di salah satu sekolah memaksa adik kelasnya ikut dalam rencana tawuran. Siswa kelas VII yang menolak diancam akan dikucilkan, dimintai uang, bahkan didorong di lorong sekolah. Karena takut, sebagian adik kelas terpaksa menurut, sedangkan yang lain berpura-pura sakit agar tidak masuk sekolah.

Pada hari yang direncanakan, puluhan siswa berkumpul di lapangan kosong dekat jalan raya. Warga yang curiga segera menghubungi kepolisian. Petugas patroli datang dan membubarkan kerumunan, tetapi dua siswa telanjur terluka akibat lemparan batu dan sebuah warung milik warga rusak.

Keesokan harinya, kepala sekolah dari kedua SMP mengundang orang tua siswa, perwakilan kepolisian setempat, dan tokoh masyarakat untuk mencari penyelesaian. Sebagian orang tua meminta siswa yang terlibat dikeluarkan dari sekolah, sedangkan sebagian lainnya meminta mereka cukup dibina. Adik kelas yang menjadi korban pemaksaan masih takut datang ke sekolah, sementara pemilik warung menuntut ganti rugi.

Pertanyaan:
1. Hak siapa saja yang terganggu dan kewajiban apa yang diabaikan dalam kasus tersebut? Kaitkan jawabanmu dengan pasal UUD NRI Tahun 1945!
2. Apa dampak perundungan dan tawuran tersebut bagi korban, pelaku, sekolah, dan masyarakat?
3. Rumuskan minimal dua upaya yang dapat dilakukan siswa, sekolah, dan aparat penegak hukum agar kasus serupa tidak terulang serta hak dan kewajiban semua pihak terlaksana secara seimbang!

Label kolom jawaban: (1) Hak yang terganggu, kewajiban yang diabaikan, dan pasal UUD NRI Tahun 1945; (2) Dampak bagi korban, pelaku, sekolah, dan masyarakat; (3) Upaya siswa, sekolah, dan aparat penegak hukum.

**LKPD 3 — Pelanggaran Lalu Lintas oleh Pelajar**

Sebuah SMP di daerah perbukitan terletak cukup jauh dari permukiman warga. Angkutan umum jarang melintas sehingga banyak orang tua mengizinkan anaknya mengendarai sepeda motor ke sekolah. Setiap pagi, puluhan siswa datang dengan sepeda motor, sebagian tanpa helm dan ada pula yang berboncengan tiga. Motor-motor itu dititipkan di warung dekat sekolah karena sekolah melarang siswa membawa kendaraan bermotor.

Suatu pagi, seorang siswa kelas IX yang terlambat memacu sepeda motornya dan menerobos persimpangan tanpa mengurangi kecepatan. Sepeda motornya menabrak seorang lansia yang sedang menyeberang jalan. Lansia tersebut mengalami patah tulang dan harus dirawat di rumah sakit, sedangkan siswa pengendara mengalami luka lecet di tangan dan kakinya.

Keluarga korban menuntut pertanggungjawaban. Sebagian orang tua siswa berpendapat bahwa anak mereka terpaksa membawa sepeda motor agar tetap dapat bersekolah, sebab pendidikan adalah hak setiap anak. Warga sekitar justru mengeluhkan kebiasaan pelajar yang mengebut dan tidak menaati rambu lalu lintas. Mereka mengingatkan bahwa anak usia SMP belum memenuhi syarat usia untuk memiliki Surat Izin Mengemudi (SIM).

Sekolah, komite sekolah, orang tua, dan pemerintah desa kemudian bermusyawarah untuk mencari jalan keluar. Mereka harus menemukan cara agar siswa tetap dapat bersekolah tanpa melanggar peraturan lalu lintas dan membahayakan pengguna jalan lain.

Pertanyaan:
1. Hak apa yang ingin dipenuhi siswa dan orang tua, hak siapa yang terganggu, dan kewajiban apa yang diabaikan dalam kasus tersebut? Kaitkan jawabanmu dengan pasal UUD NRI Tahun 1945!
2. Apa dampak pelanggaran lalu lintas tersebut bagi diri sendiri, orang lain, dan masyarakat?
3. Rumuskan minimal dua upaya yang dapat dilakukan pelajar, orang tua, sekolah, dan pemerintah desa agar hak dan kewajiban semua pihak terlaksana secara seimbang, termasuk dukungan terhadap penegakan hukum!

Label kolom jawaban: (1) Hak yang ingin dipenuhi, hak yang terganggu, kewajiban yang diabaikan, dan pasal UUD NRI Tahun 1945; (2) Dampak bagi diri sendiri, orang lain, dan masyarakat; (3) Upaya pelajar, orang tua, sekolah, dan pemerintah desa.

**LKPD 4 — Alih Fungsi Hutan Lindung**

Sebuah desa di kaki bukit dikelilingi kawasan hutan lindung yang menjadi sumber mata air bagi desa-desa di bawahnya. Selama puluhan tahun, warga menjaga hutan itu dengan aturan adat yang melarang penebangan pohon di sekitar mata air.

Beberapa tahun terakhir, sebagian warga bersama sebuah perusahaan membuka lahan di kawasan hutan lindung untuk dijadikan kebun kopi dan sayuran. Mereka beralasan bahwa setiap orang berhak memperoleh pekerjaan dan penghidupan yang layak. Pohon-pohon besar ditebang dan lereng bukit yang semula hijau berubah menjadi kebun terbuka.

Dampaknya mulai dirasakan warga desa di bagian hilir. Pada musim kemarau, debit mata air menurun sehingga sawah kekurangan air. Pada musim hujan, air sungai menjadi keruh, banjir bandang merusak jembatan, dan tanah longsor menimpa beberapa rumah. Petani di hilir merasa sangat dirugikan oleh pembukaan lahan tersebut.

Perselisihan antara warga hulu dan warga hilir semakin memanas. Warga pembuka lahan menolak berhenti berkebun karena kebun itu menjadi sumber penghasilan keluarga, sedangkan warga hilir menuntut agar hutan dikembalikan seperti semula. Pemerintah desa meminta masukan dari berbagai pihak, termasuk pelajar, untuk menyelesaikan masalah tersebut secara adil.

Pertanyaan:
1. Hak apa yang dituntut warga pembuka lahan, hak siapa yang terganggu, dan kewajiban apa yang diabaikan dalam kasus tersebut? Kaitkan jawabanmu dengan pasal UUD NRI Tahun 1945!
2. Apa dampak pembukaan lahan di hutan lindung tersebut bagi warga hilir, lingkungan, dan hubungan antarwarga?
3. Rumuskan minimal dua upaya yang dapat dilakukan warga, pemerintah, dan pelajar agar hak dan kewajiban semua pihak terpenuhi secara seimbang, termasuk dukungan terhadap penegakan hukum!

Label kolom jawaban: (1) Hak yang dituntut, hak yang terganggu, kewajiban yang diabaikan, dan pasal UUD NRI Tahun 1945; (2) Dampak bagi warga hilir, lingkungan, dan hubungan antarwarga; (3) Upaya warga, pemerintah, dan pelajar.

### 5.6 Langkah LKPD digital

| Langkah | Judul layar `[DRAF]` | Isian | Asal |
| --- | --- | --- | --- |
| L0 | Kenali kelompok | Kelompok, kelas, nama anggota dan perannya (hanya untuk cetak, **tidak disimpan**) | Kolom jawaban modul |
| L1 | Baca kasus | Teks kasus + tombol *Sudah dibaca* | §5.5 |
| L2 | Pertanyaan 1a: Hak yang terganggu | Teks; LKPD 3 punya isian tambahan "Hak yang ingin dipenuhi siswa dan orang tua" dan LKPD 4 punya isian tambahan "Hak yang dituntut warga pembuka lahan" (label `[ADAPTASI]`) | Pertanyaan 1 |
| L3 | Pertanyaan 1b: Kewajiban yang diabaikan | Teks | Pertanyaan 1 |
| L4 | Pertanyaan 1c: Pasal UUD NRI Tahun 1945 | Pemilih pasal (*chip* dari `pasal.json`) + alasan singkat per pasal | Pertanyaan 1 |
| L5 | Pertanyaan 2: Dampak | Satu kolom per pihak (§5.4) | Pertanyaan 2 |
| L6 | Pertanyaan 3: Upaya | Daftar upaya, minimal 2. Setiap upaya punya kolom "Siapa yang melakukan?" (pilihan pihak §5.4; boleh lebih dari satu pihak) dan centang "Mendukung penegakan hukum" | Pertanyaan 3 |
| L7 | Cek mandiri | Ceklis §5.8 | Rubrik keterampilan |
| L8 | Kerangka poster | Isian §5.9 | Langkah PBL 4 |
| L9 | Evaluasi proses | Isian §5.10 | Langkah PBL 5 |
| L10 | Ringkasan | Cetak/Simpan PDF, Salin teks | Kolom jawaban modul |

### 5.7 Pertanyaan penuntun `[DRAF]` (muncul satu per satu lewat *Butuh petunjuk?*)

- **L2 Hak yang terganggu:** (1) Siapa saja pihak yang dirugikan dalam kasus ini? (2) Apa yang mereka alami atau rasakan? (3) Hak apa yang seharusnya tetap mereka nikmati? Cari di Peta Pasal 28A–28J.
- **L3 Kewajiban yang diabaikan:** (1) Siapa yang menyebabkan kerugian itu? (2) Apa yang seharusnya ia lakukan agar hak orang lain tetap terjaga? (3) Adakah aturan (sekolah, lalu lintas, adat, atau undang-undang) yang dilanggar?
- **L4 Pasal:** (1) Pasal mana yang menjamin hak pihak yang dirugikan? (2) Pasal mana yang mengatur kewajiban menghormati hak orang lain? Petunjuk: baca lagi Pasal 28J. (3) Untuk hak dan kewajiban di luar Bab XA, periksa Pasal 27, 30, dan 31.
- **L5 Dampak:** (1) Apa akibatnya bagi setiap pihak yang disebut dalam pertanyaan? (2) Apa yang terjadi jika masalah ini dibiarkan? (3) Ingat: hak dan kewajiban yang tidak seimbang dapat memicu pertikaian, konflik, permusuhan, dan kekerasan.
- **L6 Upaya:** (1) Apa yang bisa dilakukan setiap pihak yang ditanyakan? (2) Apakah upayamu adil bagi semua pihak, termasuk pelaku dan korban? (3) Bagian mana dari upayamu yang mendukung penegakan hukum? Lihat peran lembaga dan aparat di Ruang Baca bagian 4.

### 5.8 Cek mandiri `[ADAPTASI]` dari rubrik keterampilan indikator 1–3

- [ ] Kami sudah menyebutkan hak yang terganggu dan kewajiban yang diabaikan.
- [ ] Kami sudah menjelaskan dampaknya bagi setiap pihak yang ditanyakan.
- [ ] Kami sudah mengaitkan kasus dengan minimal satu pasal UUD NRI Tahun 1945 (lebih baik dua pasal atau lebih).
- [ ] Kami sudah merumuskan minimal dua upaya yang logis, konkret, dan dapat dilakukan pihak yang ditanyakan.
- [ ] Upaya kami menyeimbangkan hak dan kewajiban semua pihak dalam kasus.
- [ ] Upaya kami memuat dukungan terhadap penegakan hukum.

Ceklis tidak menghalangi lanjut ke ringkasan; butir yang belum dicentang ditandai dengan saran "Kembali ke langkah {n}".

### 5.9 Kerangka poster gagasan solutif `[DRAF]`

Isian: Judul poster (ajakan singkat) · Masalah dalam satu kalimat · Hak yang perlu dihormati · Kewajiban yang perlu dijalankan · Pasal pendukung · Dua upaya utama · Ajakan penutup. Catatan: "Poster dibuat di kertas plano selama ±10 menit. Kerangka ini membantu kalian merencanakan isinya."

### 5.10 Evaluasi proses `[ADAPTASI]`

Isian kelompok mengikuti sintaks PBL langkah 5: ketepatan sumber yang digunakan · ketepatan pasal yang dipilih · kendala selama diskusi · perbaikan yang dapat dilakukan.

### 5.11 Rambu jawaban LKPD — khusus Mode Guru `[DRAF]` `[VERIFIKASI-PASAL]`

Rambu ini adalah **kemungkinan jawaban**, bukan kunci tunggal. Seluruh isi harus diperiksa YAN sebelum tampil (PRD K-07). Pasal yang tertulis di modul ditandai (M). Pasal lain ditandai (V) dan hanya tampil bila YAN menyetujuinya.

**LKPD 1**
- Hak terganggu: korban — perlindungan kehormatan, martabat, dan rasa aman (28G (M)); anak terlindung dari kekerasan dan diskriminasi (28B (M)); pendidikan, karena korban tidak masuk sekolah (28C (M), 31 ayat (1) (M)).
- Hak yang diklaim pelaku: kebebasan mengeluarkan pendapat (28E (M)) dan berkomunikasi (28F (M)), yang tidak mutlak.
- Kewajiban diabaikan: menghormati HAM orang lain dan tunduk pada pembatasan undang-undang (28J (M)).
- Dampak: korban malu, tertekan, tidak masuk sekolah; pelaku terancam sanksi dan kehilangan kepercayaan; kelas terpecah dan akun kelas tercoreng; sekolah kehilangan rasa aman dan nama baik.
- Contoh upaya: menghapus unggahan dan meminta maaf; menyusun aturan bersama akun kelas; tidak ikut berkomentar atau membagikan; melapor kepada wali kelas/guru BK lewat kanal yang aman; bila berlanjut, mendukung penanganan oleh pihak berwenang sesuai hukum.

**LKPD 2**
- Hak terganggu: adik kelas — rasa aman dan bebas dari ancaman (28G (M)), perlindungan anak dari kekerasan (28B (M)), pendidikan (31 ayat (1) (M)); siswa yang terluka — hak hidup dan rasa aman (28A (M), 28G (M)); pemilik warung — hak milik pribadi (28H (M)).
- Kewajiban diabaikan: menghormati HAM orang lain (28J (M)); menjunjung hukum (27 ayat (1) (M)).
- Dampak: korban takut dan tidak bersekolah; pelaku terancam sanksi; sekolah tidak aman dan tercoreng; masyarakat dirugikan dan merasa tidak aman.
- Contoh upaya: siswa menolak ajakan dan melapor; sekolah menyediakan kanal pelaporan yang aman, pembinaan, mediasi, dan kegiatan positif antarsekolah; aparat melakukan patroli dan menegakkan hukum; pelaku bertanggung jawab atas kerugian lewat musyawarah atau jalur hukum.

**LKPD 3**
- Hak yang ingin dipenuhi: pendidikan (31 ayat (1) (M), 28C (M)).
- Hak terganggu: lansia — hak hidup dan rasa aman (28A (M), 28G (M)); pengguna jalan lain — rasa aman (28G (M)).
- Kewajiban diabaikan: menaati peraturan lalu lintas sebagai bentuk menjunjung hukum (27 ayat (1) (M)); menghormati hak orang lain (28J (M)).
- Dampak: pengendara terluka dan terancam sanksi; korban patah tulang; masyarakat resah dan jalan tidak aman.
- Contoh upaya: pelajar tidak mengendarai motor tanpa SIM dan berangkat bersama; orang tua mengantar bergiliran; sekolah bekerja sama dengan polisi untuk edukasi lalu lintas; pemerintah desa mengusahakan angkutan sekolah dan rambu penyeberangan.

**LKPD 4**
- Hak yang dituntut: pekerjaan dan penghidupan yang layak (27 ayat (2) (M)), hak untuk bekerja (28D (M)).
- Hak terganggu: lingkungan hidup yang baik dan sehat (28H ayat (1) (M)); rasa aman dan harta benda (28G (M)); hak milik pribadi (28H (M)).
- Kewajiban diabaikan: menghormati HAM orang lain dan tunduk pada pembatasan undang-undang tentang kawasan hutan lindung (28J (M)); menjunjung hukum (27 ayat (1) (M)).
- Dampak: warga hilir kekurangan air, terkena banjir dan longsor; ekosistem dan fungsi hutan lindung rusak; hubungan warga hulu dan hilir memanas.
- Contoh upaya: warga bermusyawarah, menghentikan pembukaan lahan, dan menanam kembali; pemerintah menegakkan aturan kehutanan dan membantu mencari sumber penghidupan lain; pelajar berkampanye menjaga hutan dan menyampaikan aspirasi secara santun.


### 5.12 Lembar LKPD kosong untuk dicetak (Mode Guru) `[MODUL]`

Kode laporan: **H-GURU-24** (disetujui YAN, NW-11 P8 dan P11). Susunan Lampiran 1 modul (`docs/sumber/modul-ajar.txt` baris 866–1160). Lembar disusun `guru-penilaian.html` saat tombol *Cetak* ditekan; isinya diambil dari sumber yang sudah ada, jadi tidak ada teks kasus atau pertanyaan kedua.

| Bagian lembar | Teks | Sumber isi |
| --- | --- | --- |
| Kepala cetak | Neraca Warga · LKPD {n} · Kelompok … | H-SEL-11 |
| Judul | LEMBAR KERJA PESERTA DIDIK (LKPD) | Modul |
| Tema | Tema kasus: {tema} | Tema §5.2 |
| Petunjuk | A. Petunjuk Pengerjaan | Lima langkah §5.3; tautan Ruang Baca dicetak sebagai "bahan bacaan pada Lampiran 2", seperti modul |
| Kasus | Kasus | Teks kasus §5.4 (diambil dari `kasus-n.html`) |
| Pertanyaan | B. Pertanyaan | Tiga pertanyaan §5.5 (`lkpd.json`) |
| Kolom jawaban (halaman baru) | Kolom jawaban LKPD {n} · Kelompok: · Kelas: · Nama anggota: | Tiga label kolom jawaban §5.6 dengan garis tulis |

Modul menulis judul kolom jawaban dan isiannya dengan huruf kapital semua ("KOLOM JAWABAN LKPD 1", "KELOMPOK :"); lembar memakai huruf kapital di awal saja agar sama dengan isian kelompok H-SEL-06. Kata-katanya tetap.
---

## 6. Stasiun 4 — Uji (`uji.html`)

**Label prinsip:** Menggembirakan
**Percakapan Nara:** §15.7 (N-UJI-01 s.d. N-UJI-03).

### 6.1 Pembuka `[DRAF]`

- Judul: **Uji: Seberapa paham kamu?**
- Pengantar: "Sepuluh soal pilihan ganda. Setelah memilih, kamu langsung melihat pembahasannya."
- Keterangan `[DRAF]`: "Kuis ini latihan. Post-test resmi mengikuti petunjuk gurumu."

### 6.2 Butir soal `[MODUL]`, kunci `[MODUL]`, pembahasan `[DRAF]`

TP 1 = butir 1–5, TP 2 = butir 6–10 `[MODUL]`.

**1.** Pelaksanaan hak dan kewajiban yang tidak seimbang dapat menyebabkan ....
a. meningkatnya kesejahteraan masyarakat · b. meratanya pembangunan di daerah · **c. pertikaian, konflik, permusuhan, dan kekerasan** · d. tegaknya hukum di masyarakat
Pembahasan: Bahan bacaan menegaskan bahwa hak dan kewajiban yang tidak seimbang dapat menyebabkan pertikaian, konflik, permusuhan, dan kekerasan. Pilihan lain justru merupakan hasil dari hak dan kewajiban yang seimbang. → Ruang Baca: pengantar.

**2.** Seorang siswa menulis komentar yang menghina temannya di media sosial dengan alasan kebebasan berekspresi. Tindakan tersebut menunjukkan ....
**a. kebebasan berekspresi yang tidak diimbangi kewajiban menghormati hak orang lain** · b. pemenuhan hak memperoleh informasi secara bertanggung jawab · c. pelaksanaan kewajiban membela negara di dunia maya · d. penggunaan hak berkomunikasi yang sesuai dengan etika
Pembahasan: Kebebasan mengeluarkan pendapat dijamin Pasal 28E, tetapi tidak mutlak. Pasal 28J mewajibkan setiap orang menghormati HAM orang lain. Menghina berarti berekspresi tanpa menghormati hak dan martabat orang lain. → Ruang Baca bagian 1 (a) dan 3.

**3.** Pelajar SMP yang mengendarai sepeda motor ke sekolah tanpa helm dan tanpa SIM menunjukkan ....
a. pemenuhan hak atas pendidikan secara bertanggung jawab · b. upaya menghormati hak pengguna jalan lain · c. pelaksanaan kewajiban menjunjung hukum dan pemerintahan · **d. pengabaian kewajiban menaati peraturan lalu lintas**
Pembahasan: Tidak mengenakan helm dan tidak memiliki SIM adalah contoh tidak menaati peraturan lalu lintas. Hak atas pendidikan tidak boleh dipenuhi dengan cara yang membahayakan orang lain. → Ruang Baca bagian 1 (c).

**4.** Seorang siswa tetap memutar musik dengan suara keras di kelas ketika teman-temannya sedang belajar, dengan alasan setiap orang bebas berekspresi. Ketentuan UUD NRI Tahun 1945 yang paling tepat untuk menunjukkan kewajiban yang diabaikan siswa tersebut adalah ....
a. Pasal 28A · **b. Pasal 28J ayat (1)** · c. Pasal 28E ayat (3) · d. Pasal 28I ayat (1)
Pembahasan: Pertanyaannya tentang **kewajiban**. Pasal 28J mengatur kewajiban menghormati HAM orang lain. Pasal 28A dan 28I mengatur hak, sedangkan Pasal 28E ayat (3) justru menjadi alasan siswa itu (kebebasan berpendapat). → Ruang Baca bagian 3 (Peta Pasal).

**5.** Alih fungsi hutan lindung menjadi perkebunan secara ilegal terutama mengganggu hak setiap orang untuk ....
a. memeluk agama dan beribadat menurut agamanya · b. berserikat, berkumpul, dan mengeluarkan pendapat · **c. mendapatkan lingkungan hidup yang baik dan sehat** · d. memperoleh status kewarganegaraan
Pembahasan: Hutan lindung mengatur tata air dan mencegah banjir. Merusaknya merugikan hak atas lingkungan hidup yang baik dan sehat (Pasal 28H ayat (1)). → Ruang Baca bagian 1 (d).

**6.** Sikap yang tepat untuk menghormati hak teman yang berbeda agama ketika sedang beribadah adalah ....
**a. tidak membuat keributan agar teman dapat beribadah dengan tenang** · b. mengajak teman tersebut bermain pada waktu ibadah · c. memutar musik dengan suara keras di dekat tempat ibadah · d. mengomentari cara teman tersebut beribadah
Pembahasan: Hak beribadah dengan tenang diimbangi kewajiban menghargai teman yang berbeda agama dengan tidak mengganggu ibadah mereka. → Ruang Baca bagian 2 (contoh c).

**7.** Pengurus OSIS ingin mencegah perundungan di sekolah. Upaya yang paling tepat untuk menghormati hak dan kewajiban seluruh warga sekolah adalah ....
a. memberikan hukuman fisik kepada setiap pelaku perundungan · b. meminta korban perundungan tidak melapor agar sekolah tetap tenang · c. menyebarkan identitas pelaku di media sosial agar pelaku jera · **d. membuat kanal pelaporan yang aman dan kampanye antiperundungan bersama guru BK**
Pembahasan: Upaya yang tepat menghormati hak semua pihak. Hukuman fisik adalah kekerasan, melarang korban melapor mengabaikan hak korban, dan menyebarkan identitas pelaku merendahkan martabat. Kanal pelaporan yang aman dan kampanye bersama guru BK melindungi korban sekaligus membina pelaku. → Ruang Baca bagian 2.

**8.** Warga melihat puluhan pelajar berkumpul membawa batu untuk tawuran di dekat jalan raya. Pihak yang paling tepat segera dihubungi warga untuk mencegah tawuran tersebut adalah ....
a. kejaksaan · **b. kepolisian** · c. advokat · d. Komisi Yudisial
Pembahasan: Kepolisian bertugas memelihara keamanan dan ketertiban masyarakat. Kejaksaan menangani penuntutan, advokat memberi jasa hukum, dan Komisi Yudisial menjaga perilaku hakim. → Ruang Baca bagian 4 (a).

**9.** Warga yang bersengketa dengan pejabat pemerintah akibat terbitnya suatu keputusan tata usaha negara dapat mencari keadilan melalui ....
**a. Peradilan Tata Usaha Negara** · b. Peradilan Militer · c. Peradilan Agama · d. Peradilan Umum
Pembahasan: Peradilan Tata Usaha Negara mengadili sengketa antara warga masyarakat dan badan atau pejabat tata usaha negara. → Ruang Baca bagian 4 (b).

**10.** Contoh sikap seimbang antara hak dan kewajiban sebagai pelajar adalah ....
a. menuntut nilai yang baik tanpa mau belajar · b. meminjam buku perpustakaan tanpa mengembalikannya · **c. menggunakan fasilitas sekolah sekaligus ikut merawatnya** · d. melaksanakan piket hanya ketika diawasi guru
Pembahasan: Setiap warga berhak menggunakan fasilitas umum sekaligus berkewajiban merawatnya. Pilihan lain menuntut hak tanpa menunaikan kewajiban. → Ruang Baca bagian 2.

**Kunci** `[MODUL]`: 1 C · 2 A · 3 D · 4 B · 5 C · 6 A · 7 D · 8 B · 9 A · 10 C

### 6.3 Skor dan pesan hasil `[DRAF]`

- Nilai total = jumlah benar × 10 (0–100). `[MODUL]`
- Nilai kuis TP 1 = benar pada butir 1–5 × 20; nilai kuis TP 2 = benar pada butir 6–10 × 20. `[MODUL]`
- Pesan:
  - 100: "Sempurna! Kamu siap membantu teman yang masih bingung."
  - 70–90: "Bagus! Periksa lagi pembahasan soal yang belum tepat."
  - 0–60: "Tidak apa-apa. Baca lagi bagian Ruang Baca yang disarankan, lalu coba lagi."
- **Rekomendasi**: daftar bagian Ruang Baca dari butir yang belum tepat (tautan di setiap pembahasan), tanpa duplikat.
- Catatan kecil: "Nilai ketercapaian TP ditentukan guru dengan memadukan nilai post-test dan rubrik."
- **Ulangi yang belum tepat** (P1): hanya soal yang belum tepat ditampilkan lagi sebagai latihan. Hasilnya ditampilkan terpisah dan **tidak** mengubah nilai terbaik maupun riwayat kuis (lihat N-UJI-03).


### 6.4 Lembar soal post-test untuk dicetak (Mode Guru) `[MODUL]`

Kode laporan: **H-GURU-25** dan **H-GURU-23** (disetujui YAN, NW-11 P8 dan P11). Susunan Lampiran 3 modul (`docs/sumber/modul-ajar.txt` baris 1767 dan 1872). Soal, opsi, dan kunci dari §6.2 (`kuis.json`); pembahasan tidak dicetak.

| Bagian lembar | Teks |
| --- | --- |
| Kepala cetak | Neraca Warga · Soal post-test |
| Judul dan isian | Soal post-test · Nama: · Kelas: |
| Petunjuk `[MODUL]` | Petunjuk: pilihlah satu jawaban yang paling tepat! |
| Kunci (hanya lembar *Dengan kunci*) `[MODUL]` | Kunci Jawaban, tabel *Nomor* 1–10 dan *Kunci* A–D; opsi kunci di setiap soal ditebalkan dan bertanda centang |

Kalimat kedua petunjuk modul ("Butir soal ini dapat dimasukkan guru ke Quizizz/Wayground…") ditujukan kepada guru, jadi tidak dicetak.
---

## 7. Stasiun 5 — Renungkan (`renungkan.html`)

**Label prinsip:** Berkesadaran
**Percakapan Nara:** §15.8 (N-REN-01 s.d. N-REN-09).

### 7.1 Simpulan `[ADAPTASI]`

Hak dan kewajiban harus dilaksanakan secara seimbang, dan setiap warga negara berperan menghormati hak orang lain serta menaati hukum.

### 7.2 Teknik STOP `[MODUL]` + naskah terpandu `[DRAF]`

STOP = *Stop, Take a breath, Observe, Proceed*. Naskah layar:
1. **Berhenti.** Letakkan gawaimu sejenak. Duduk dengan nyaman.
2. **Tarik napas.** Ikuti lingkaran: tarik napas saat lingkaran membesar, hembuskan saat mengecil. Ulangi tiga kali.
3. **Amati.** Apa yang kamu rasakan dan pikirkan sekarang?
4. **Lanjutkan.** Kembali belajar dengan lebih tenang.

Durasi lingkaran: tarik 4 detik, tahan 2 detik, hembus 6 detik; tiga siklus. Dimulai hanya setelah tombol **Mulai** diketuk dan selalu ada tombol **Jeda**.

### 7.3 Refleksi 4P `[MODUL]`

Pengantar `[MODUL]`: Pertanyaan a sampai d disusun mengikuti urutan model 4P, yaitu peristiwa, perasaan, pembelajaran, dan penerapan, sedangkan pertanyaan e menjadi bahan tindak lanjut.

- a. **Peristiwa** — Kegiatan apa yang paling kamu ingat dari pembelajaran hari ini?
- b. **Perasaan** — Bagaimana perasaanmu selama mengikuti kegiatan tersebut?
- c. **Pembelajaran** — Pengetahuan, nilai, atau keterampilan apa yang kamu peroleh tentang hak dan kewajiban warga negara?
- d. **Penerapan** — Bagaimana kamu akan menerapkan hasil pembelajaran hari ini dalam kehidupan sehari-hari?
- e. **Catatan Tempel** — Bagian materi mana yang masih sulit kamu pahami dan bantuan apa yang kamu perlukan?

Keterangan `[DRAF]`: "Jawabanmu hanya tersimpan di perangkat ini. Salin atau tunjukkan Catatan Tempel kepada gurumu." Tombol: **Salin refleksi** · **Cetak**.

---

## 8. Stasiun 6 — Berkarya (`berkarya.html`)

**Label prinsip:** Bermakna
**Percakapan Nara:** §15.9 (N-BRK-01 s.d. N-BRK-04).

### 8.1 Tugas `[ADAPTASI]`

**Tugas produk kampanye antiperundungan** (bagian asesmen sumatif Bab 2). Pilih bentuk karya sesuai minatmu: **poster**, **pamflet atau tulisan**, atau **video pendek**. Cantumkan data atau fakta serta pasal UUD NRI Tahun 1945 yang relevan. Acuan: kegiatan "Ayo, Berkreasi" Buku Siswa hlm. 58-59. Dikumpulkan pada pertemuan berikutnya.

### 8.2 Kriteria penilaian `[MODUL]` (rubrik produk; rumus `[ADAPTASI]`: nilai = jumlah skor : 16 × 100)

| Indikator | 4 (Sangat Baik) | 3 (Baik) | 2 (Cukup) | 1 (Perlu Bimbingan) |
| --- | --- | --- | --- | --- |
| Kesesuaian pesan dengan materi | Pesan antiperundungan sangat sesuai dan mengaitkan hak serta kewajiban secara tepat | Pesan sesuai, tetapi kaitan dengan hak dan kewajiban kurang lengkap | Pesan kurang sesuai dengan materi | Pesan tidak sesuai dengan materi |
| Kreativitas dan tampilan | Tampilan menarik, orisinal, dan mudah dipahami | Tampilan menarik dan mudah dipahami | Tampilan kurang menarik | Tampilan tidak menarik dan sulit dipahami |
| Bahasa dan ajakan | Bahasa santun, jelas, dan ajakan kuat | Bahasa santun dan jelas | Bahasa kurang jelas | Bahasa tidak santun atau tidak jelas |
| Dukungan fakta dan dasar hukum | Pesan didukung data atau fakta yang akurat dan pasal UUD NRI Tahun 1945 yang tepat | Pesan didukung data atau fakta yang akurat atau pasal yang tepat | Data atau pasal yang digunakan kurang tepat | Pesan tidak didukung data, fakta, atau pasal |

### 8.3 Bank data dan pasal (dengan tombol salin)

| ID | Teks yang disalin | Asal |
| --- | --- | --- |
| BD-1 | Jumlah kasus kekerasan di satuan pendidikan naik dari 91 kasus (2020) menjadi 641 kasus (2025). Sumber: JPPI dalam detikEdu (2025). | disusun dari §3.2 `[MODUL]`, bukan kutipan persis |
| BD-2 | Bentuk perundungan terbanyak menurut riset PISA 2018: dihina atau diolok-olok (20%) dan barang dicuri dan dirusak (20%). Sumber: OECD/Kompas (2019) dalam Prahara dkk. (2023). | disusun dari §3.6 `[MODUL]`, bukan kutipan persis |
| BD-3 | Perundungan merupakan tindakan tidak terpuji dan termasuk pelanggaran hak asasi manusia. | §4.1 `[MODUL]` |
| BD-4 | Pasal 28B: hak anak atas kelangsungan hidup, tumbuh, dan berkembang serta perlindungan dari kekerasan dan diskriminasi. | disusun dari §4.3 `[MODUL]`, bukan kutipan persis |
| BD-5 | Pasal 28G: hak atas perlindungan diri pribadi, kehormatan, martabat, dan rasa aman; hak bebas dari perlakuan yang merendahkan martabat manusia. | disusun dari §4.3 `[MODUL]`, bukan kutipan persis |
| BD-6 | Pasal 28J: kewajiban menghormati HAM orang lain dan tunduk pada pembatasan yang ditetapkan dengan undang-undang. | §4.3 `[MODUL]` |

Catatan tampilan BD-2 `[ADAPTASI]`: proporsi antarbentuk perundungan, bukan persentase siswa. (Ringkasan catatan cara membaca §3.6, bukan kutipan persis, jadi di HTML tidak diberi `data-asal="modul"`; keputusan YAN di Gerbang 2 NW-10, G2-3 = A.)

BD-1, BD-2, BD-4, dan BD-5 disusun dari teks modul, bukan kutipan persis. Di HTML, keempatnya tidak diberi `data-asal="modul"`. BD-3 dan BD-6 adalah kutipan persis.

### 8.4 Ceklis rencana karya `[DRAF]`

- [ ] Aku sudah memilih bentuk karya.
- [ ] Pesanku mengajak orang menghormati hak dan menjalankan kewajiban.
- [ ] Aku mencantumkan minimal satu data atau fakta beserta sumbernya.
- [ ] Aku mencantumkan minimal satu pasal UUD NRI Tahun 1945 yang tepat.
- [ ] Bahasaku santun dan ajakanku jelas.
- [ ] Karyaku tidak menampilkan wajah atau nama asli korban.

---

## 9. Glosarium `[MODUL]` (`glosarium.json`, 19 istilah)

| ID | Istilah | Pengertian |
| --- | --- | --- |
| advokat | advokat | Orang yang berprofesi memberi jasa hukum, baik di dalam maupun di luar pengadilan, dan berstatus sebagai penegak hukum. |
| alih-fungsi-lahan | alih fungsi lahan | Perubahan peruntukan lahan dari fungsi semula, misalnya hutan lindung, menjadi fungsi lain seperti perkebunan. |
| hak | hak | Kekuasaan untuk menerima atau melakukan sesuatu yang semestinya diterima atau dilakukan oleh pihak tertentu, misalnya hak untuk hidup dan hak memperoleh pendidikan. |
| ham | hak asasi manusia (HAM) | Seperangkat hak yang melekat pada hakikat dan keberadaan manusia sebagai makhluk Tuhan Yang Maha Esa dan merupakan anugerah-Nya yang wajib dihormati, dijunjung tinggi, dan dilindungi oleh negara, hukum, pemerintah, dan setiap orang demi kehormatan serta perlindungan harkat dan martabat manusia. |
| hakim | hakim | Pejabat negara yang melakukan kekuasaan kehakiman dan berwenang memeriksa, mengadili, serta memutus perkara di pengadilan. |
| hutan-lindung | hutan lindung | Kawasan hutan yang mempunyai fungsi pokok sebagai perlindungan sistem penyangga kehidupan, seperti mengatur tata air, mencegah banjir, dan mengendalikan erosi (Pasal 1 angka 8 Undang-Undang Nomor 41 Tahun 1999). |
| kebebasan-berekspresi | kebebasan berekspresi | Kebebasan setiap orang untuk menyatakan pikiran, sikap, dan pendapat, termasuk melalui media sosial, yang wajib dijalankan dengan menghormati hak dan martabat orang lain. |
| kejaksaan | kejaksaan | Lembaga pemerintahan yang fungsinya berkaitan dengan kekuasaan kehakiman dan melaksanakan kekuasaan negara di bidang penuntutan serta kewenangan lain berdasarkan undang-undang. |
| kepolisian | kepolisian | Lembaga penegak hukum yang bertugas memelihara keamanan dan ketertiban masyarakat, menegakkan hukum, serta memberikan perlindungan, pengayoman, dan pelayanan kepada masyarakat. |
| kewajiban | kewajiban | Beban untuk memberikan sesuatu yang semestinya diberikan oleh pihak tertentu dan pada prinsipnya dapat dituntut oleh pihak yang berkepentingan, misalnya menaati hukum dan menghormati hak orang lain. |
| kewajiban-dasar-manusia | kewajiban dasar manusia | Seperangkat kewajiban yang apabila tidak dilaksanakan, tidak memungkinkan terlaksana dan tegaknya hak asasi manusia; sering disebut kewajiban asasi. |
| konstitusi | konstitusi | Asas-asas dasar serta hukum suatu bangsa atau negara yang menentukan kekuasaan dan tugas pemerintah serta menjamin hak-hak tertentu warganya. |
| lembaga-peradilan | lembaga peradilan | Badan yang melaksanakan kekuasaan kehakiman, yaitu Mahkamah Agung beserta badan peradilan di bawahnya dalam lingkungan peradilan umum, peradilan agama, peradilan militer, dan peradilan tata usaha negara, serta Mahkamah Konstitusi. |
| media-sosial | media sosial | Media untuk bersosialisasi secara daring yang memungkinkan setiap orang saling berkomunikasi. |
| norma | norma | Aturan atau ketentuan yang mengikat warga kelompok dalam masyarakat. |
| penegakan-hukum | penegakan hukum | Upaya agar norma hukum benar-benar berfungsi sebagai pedoman perilaku dalam kehidupan bermasyarakat, berbangsa, dan bernegara, yang dijalankan oleh lembaga dan aparat penegak hukum serta lembaga peradilan dan didukung oleh kepatuhan setiap warga negara terhadap hukum. |
| perundungan | perundungan (*bullying*) | Perilaku agresif yang dilakukan secara sengaja dan berulang dalam relasi kuasa yang tidak seimbang, misalnya menghina, mengancam, memukul, atau mengucilkan, sehingga merendahkan martabat korban (UNESCO, 2019); termasuk tindakan tidak terpuji dan pelanggaran hak asasi manusia. |
| tawuran | tawuran | Perkelahian massal antarkelompok, misalnya antarpelajar, yang mengganggu keamanan dan ketertiban. |
| warga-negara | warga negara | Orang yang secara hukum ditetapkan sebagai anggota resmi suatu negara berdasarkan peraturan perundang-undangan sehingga memiliki hak dan kewajiban terhadap negara tersebut. |

Catatan sumber `[MODUL]`: Sebagian pengertian diadaptasi dari Glosarium dan uraian materi Buku Siswa Pendidikan Pancasila Kelas IX (Prahara dkk., 2023) serta peraturan perundang-undangan yang tercantum dalam daftar pustaka.

**Istilah bertitik.** Pada halaman bacaan dan kasus, kemunculan **pertama** setiap istilah di atas pada satu halaman diberi garis bawah bertitik dan membuka definisi (IM-15).

---

## 10. Mode Guru (`guru.html`, `guru-penilaian.html`)

### 10.1 Alur 120 menit (`alur-guru.json`): durasi dan urutan `[MODUL]`, nama segmen dan ringkasan kegiatan `[ADAPTASI]`

| Segmen | Durasi | Kegiatan inti | Prinsip |
| --- | --- | --- | --- |
| Pendahuluan | 15 menit | Salam, doa, presensi, kelas bersih; emoticon perasaan (KSE); *ice breaking* "Hak atau Kewajiban?"; apersepsi; penyampaian TP; pertanyaan pemantik | Berkesadaran, Menggembirakan |
| Inti 1. Orientasi pada masalah | ±10 menit | Grafik kasus kekerasan 2020–2025 dan Gambar 2.9 Buku Siswa hlm. 50; video materi; tanggapan awal | Berkesadaran |
| Inti 2. Mengorganisasikan belajar | ±5 menit | 4 kelompok heterogen (tutor sebaya); pembagian LKPD 1–4; penetapan peran | — |
| Inti 3. Membimbing penyelidikan | ±25 menit | Membaca kasus, bahan bacaan, Buku Siswa; diskusi; guru berkeliling memberi pertanyaan penuntun | Bermakna |
| Inti 4. Mengembangkan dan menyajikan karya | ±35 menit | Poster ±10 menit; presentasi ≤ 4 menit dan tanggapan 2 menit per kelompok | Bermakna, Menggembirakan |
| Inti 5. Menganalisis dan mengevaluasi | ±10 menit | Evaluasi proses kelompok; umpan balik guru; menghubungkan empat kasus dengan HAM, aparat, dan peradilan; apresiasi | Berkesadaran |
| Penutup | 20 menit | Simpulan; teknik STOP; post-test; refleksi 4P; kertas tempel; tugas produk kampanye; doa dan salam | Berkesadaran, Menggembirakan, Bermakna |

### 10.2 Kelompok, LKPD, peran `[MODUL]`

Kelompok 1 → LKPD 1 kebebasan berekspresi di media sosial · Kelompok 2 → LKPD 2 perundungan dan tawuran pelajar · Kelompok 3 → LKPD 3 pelanggaran lalu lintas oleh pelajar · Kelompok 4 → LKPD 4 alih fungsi hutan lindung. Peran: ketua, notulis, penyaji, pencari informasi.

### 10.3 Rubrik sikap (observasi diskusi) `[MODUL]`

| Indikator | 4 (Sangat Baik) | 3 (Baik) | 2 (Cukup) | 1 (Perlu Bimbingan) |
| --- | --- | --- | --- | --- |
| Tanggung jawab | Menyelesaikan tugas kelompok tepat waktu tanpa diingatkan | Menyelesaikan tugas tepat waktu dengan sesekali diingatkan | Menyelesaikan sebagian tugas setelah diingatkan | Belum menyelesaikan tugas meskipun sudah diingatkan |
| Kerja sama | Aktif membantu anggota kelompok sepanjang diskusi | Membantu anggota kelompok pada sebagian besar diskusi | Membantu anggota kelompok ketika diminta | Belum terlibat dalam kerja kelompok |
| Kesantunan berpendapat | Menyampaikan pendapat dengan bahasa santun dan menunggu giliran berbicara tanpa perlu diingatkan | Menyampaikan pendapat dengan bahasa santun dan menunggu giliran berbicara, tetapi sesekali perlu diingatkan | Sering perlu diingatkan untuk berbahasa santun atau menunggu giliran berbicara | Berbahasa kurang santun atau memotong pembicaraan teman meskipun sudah diingatkan |
| Menghargai pendapat teman | Mendengarkan dan menanggapi pendapat teman dengan hormat | Mendengarkan pendapat teman dengan hormat | Kadang-kadang mengabaikan pendapat teman | Sering mengabaikan atau meremehkan pendapat teman |

Predikat sikap ditentukan dari rata-rata skor keempat indikator: 3,50-4,00 Sangat Baik; 2,50-3,49 Baik; 1,50-2,49 Cukup; dan 1,00-1,49 Perlu Bimbingan. Predikat ini dilaporkan secara deskriptif dan tidak dihitung dalam KKTP.

### 10.4 Rubrik keterampilan (LKPD, poster, presentasi) `[MODUL]`

| Indikator | 4 (Sangat Baik) | 3 (Baik) | 2 (Cukup) | 1 (Perlu Bimbingan) |
| --- | --- | --- | --- | --- |
| 1. Ketepatan analisis hak, kewajiban, dan dampak | Mengidentifikasi hak yang terganggu, kewajiban yang diabaikan, dan dampaknya secara lengkap dan tepat | Mengidentifikasi sebagian besar hak, kewajiban, dan dampak dengan tepat | Mengidentifikasi sebagian kecil hak, kewajiban, dan dampak | Belum mampu mengidentifikasi hak, kewajiban, dan dampak |
| 2. Ketepatan pasal UUD NRI Tahun 1945 | Mengaitkan kasus dengan dua pasal atau lebih secara tepat | Mengaitkan kasus dengan satu pasal secara tepat | Menyebutkan pasal, tetapi kurang tepat | Belum menyebutkan pasal |
| 3. Kualitas upaya penyelesaian | Minimal dua upaya yang logis, konkret, dapat dilaksanakan pihak yang ditanyakan, menyeimbangkan hak dan kewajiban semua pihak, serta memuat dukungan terhadap penegakan hukum | Minimal dua upaya yang logis dan memuat dukungan terhadap penegakan hukum, tetapi kurang konkret atau kurang menyeimbangkan hak dan kewajiban semua pihak | Upaya kurang sesuai dengan masalah, hanya satu upaya, atau tanpa dukungan terhadap penegakan hukum | Belum merumuskan upaya |
| 4. Kejelasan poster dan penyajian | Poster informatif; penyajian runtut, jelas, dan mampu menjawab pertanyaan | Poster cukup informatif; penyajian jelas, tetapi kurang mampu menjawab pertanyaan | Poster kurang informatif atau penyajian kurang runtut | Poster dan penyajian tidak jelas |

Nilai keterampilan = (jumlah skor perolehan : 16) × 100. Indikator 1 dan 2 menjadi bukti TP 1, indikator 3 menjadi bukti TP 2, dan indikator 4 menjadi bukti dimensi komunikasi.

### 10.5 KKTP dan kalkulator nilai TP

**Teks modul** `[MODUL]`: KKTP disusun dengan memadukan pendekatan deskripsi kriteria dan interval nilai (Anggraena dkk., 2022). Ketercapaian ditentukan untuk setiap TP berdasarkan bukti pada tabel berikut dengan rumus nilai TP = (2 × nilai post-test + nilai rubrik) : 3. Nilai post-test diambil dari butir yang menjadi bukti TP tersebut (setiap butir benar bernilai 20), sedangkan nilai rubrik = (jumlah skor indikator TP tersebut : jumlah skor maksimal indikator TP tersebut) × 100, yaitu 8 untuk TP 1 dan 4 untuk TP 2. Bobot post-test lebih besar karena post-test merupakan bukti individual, sedangkan LKPD, poster, dan presentasi merupakan hasil kerja kelompok. Predikat sikap tidak dihitung dalam KKTP dan dilaporkan secara deskriptif.

| Tujuan Pembelajaran `[MODUL]` | Kriteria Ketercapaian `[MODUL]` | Bukti dan Instrumen `[MODUL]` |
| --- | --- | --- |
| TP 1: menganalisis permasalahan pemenuhan hak dan kewajiban beserta pasal UUD NRI Tahun 1945 | Mengidentifikasi hak yang terganggu dan kewajiban yang diabaikan dalam kasus secara tepat · Mengaitkan kasus dengan minimal satu pasal UUD NRI Tahun 1945 yang sesuai · Menjelaskan dampak pelaksanaan hak dan kewajiban yang tidak seimbang | LKPD pertanyaan 1 dan 2; rubrik keterampilan indikator 1 dan 2; post-test nomor 1-5 |
| TP 2: merumuskan upaya menghormati hak dan kewajiban secara seimbang | Merumuskan minimal dua upaya yang logis, konkret, dan dapat dilaksanakan oleh pihak yang ditanyakan dalam kasus · Memuat dukungan terhadap penegakan hukum, termasuk peran lembaga atau aparat penegak hukum yang relevan · Upaya yang dirumuskan menyeimbangkan hak dan kewajiban semua pihak dalam kasus | LKPD pertanyaan 3; rubrik keterampilan indikator 3; post-test nomor 6-10 |

**Aturan hitung untuk kalkulator** `[ADAPTASI]`:

- Nilai post-test TP 1 = jumlah benar butir 1–5 × 20; nilai post-test TP 2 = jumlah benar butir 6–10 × 20.
- Nilai rubrik TP 1 = (skor indikator 1 + skor indikator 2) : 8 × 100; nilai rubrik TP 2 = skor indikator 3 : 4 × 100.
- Nilai TP = (2 × nilai post-test + nilai rubrik) : 3, lalu dibulatkan ke bilangan bulat terdekat (setengah dibulatkan ke atas) sebelum dibandingkan dengan interval.

| Interval | Kategori | Tindak lanjut |
| --- | --- | --- |
| 0–40 | Belum mencapai | Remedial di seluruh bagian |
| 41–65 | Belum mencapai | Remedial di bagian yang diperlukan |
| 66–85 | Sudah mencapai | Tidak perlu remedial |
| 86–100 | Sudah mencapai | Pengayaan atau tantangan lebih |

Catatan interval `[ADAPTASI]`: Batas interval dapat disesuaikan dengan kebijakan satuan pendidikan. Pengayaan diberikan setelah peserta didik mencapai KKTP pada kedua TP.

**Contoh hitungan** `[DRAF]` (dipakai juga sebagai kasus uji otomatis, lihat 06 §4.8 UJ-T3):

| Kasus | Benar 1–5 | Benar 6–10 | Ind. 1 | Ind. 2 | Ind. 3 | Nilai TP 1 | Nilai TP 2 | Keterangan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 4 | 5 | 3 | 3 | 4 | (2×80 + 75) : 3 = 78,33 → **78** (sudah mencapai) | (2×100 + 100) : 3 = **100** (pengayaan) | Pengayaan, karena kedua TP tercapai dan TP 2 ≥ 86 |
| B | 3 | 2 | 2 | 1 | 2 | (2×60 + 37,5) : 3 = 52,5 → **53** (remedial sebagian) | (2×40 + 50) : 3 = 43,33 → **43** (remedial sebagian) | Bimbingan tutor sebaya pada TP 1 dan TP 2 |
| C | 1 | 2 | 1 | 1 | 1 | (2×20 + 25) : 3 = 21,67 → **22** (remedial seluruh) | (2×40 + 25) : 3 = **35** (remedial seluruh) | Penjelasan ulang seluruh materi TP |

### 10.6 Remedial dan pengayaan `[MODUL]`

- **Remedial:** Peserta didik yang belum mencapai KKTP pada suatu TP (nilai 0-65) diberikan remedial teaching pada TP tersebut. Peserta didik dengan nilai 0-40 mendapat penjelasan ulang seluruh materi TP tersebut dengan contoh kasus yang lebih sederhana, sedangkan peserta didik dengan nilai 41-65 mendapat bimbingan tutor sebaya pada bagian yang belum dikuasai. Peserta didik selanjutnya mengerjakan soal perbaikan yang setara dengan post-test dan menganalisis satu kasus sederhana secara individual yang dinilai dengan rubrik keterampilan.
- **Pengayaan:** Peserta didik yang telah mencapai KKTP pada kedua TP dan memperoleh nilai 86-100 pada sekurang-kurangnya satu TP diberikan pengayaan berupa penelusuran berita tentang upaya penegakan hukum di Indonesia melalui buku, surat kabar, atau internet, lalu menuliskan analisis singkat tentang hak dan kewajiban yang terkait. Peserta didik juga dapat menyimak video pengayaan pada Buku Siswa hlm. 67 melalui tautan berikut. https://buku.kemdikbud.go.id/s/KembaliKeSekolah

### 10.7 Refleksi guru `[MODUL]`

a. Kegiatan apa yang berjalan sesuai rencana dan kegiatan apa yang belum? b. Bagaimana perasaan saya selama proses pembelajaran berlangsung? c. Pelajaran apa yang saya peroleh sebagai guru dari kegiatan mengajar ini? d. Bagaimana rencana saya untuk menerapkan hasil refleksi ini agar pembelajaran berikutnya lebih baik? e. Kesulitan apa yang dialami peserta didik dan tindak lanjut apa yang perlu saya lakukan?

### 10.8 Referensi asesmen diagnostik (P2, untuk dicetak guru): butir `[MODUL]`, ringkasan penskoran `[ADAPTASI]`

**Angket non-kognitif:** (1) Bagaimana perasaanmu ketika belajar Pendidikan Pancasila? Senang / Biasa saja / Kurang senang. (2) Cara belajar apa yang paling memudahkanmu memahami materi? Melihat gambar atau video / Mendengarkan penjelasan / Membaca / Berdiskusi atau praktik. (3) Apakah kamu memiliki gawai dan akses internet untuk belajar? Ya / Kadang-kadang / Tidak. (4) Pernahkah kamu melihat kejadian perundungan di sekitarmu? Pernah / Tidak pernah. (5) Peran apa yang paling kamu sukai dalam kerja kelompok? Ketua / Notulis / Penyaji / Pencari informasi.

**Kognitif (uraian singkat):** (1) Jelaskan pengertian hak dan kewajiban dengan bahasamu sendiri! (2) Berikan satu contoh hak dan satu contoh kewajiban peserta didik di sekolah! (3) Mengapa hak dan kewajiban harus dilaksanakan secara seimbang? (4) Sebutkan satu pasal UUD NRI Tahun 1945 yang mengatur hak warga negara! (5) Sebutkan satu pasal UUD NRI Tahun 1945 yang mengatur kewajiban warga negara! Skor 2/1/0 per soal; nilai = jumlah skor : 10 × 100; 80–100 paham utuh (tutor sebaya), 60–79 paham sebagian, 0–59 belum paham.

---

## 11. Kotak "Butuh bantuan?" `[DRAF]`

**Butuh bantuan?** Jika kamu atau temanmu mengalami perundungan atau kekerasan:
- Ceritakan kepada guru, wali kelas, guru BK, atau orang tua yang kamu percaya.
- Hubungi layanan SAPA 129 Kementerian PPPA: telepon **129** atau WhatsApp **08111-129-129**.
- Dalam keadaan darurat, minta orang dewasa di dekatmu menghubungi **112**.

Catatan untuk agen: nomor layanan diperiksa ulang oleh YAN sebelum setiap rilis. Saat dokumen ini ditulis (November 2026), nomor di atas masih tercantum di pemberitaan resmi (RRI, 21 Februari 2026).

---

## 12. Microcopy umum `[DRAF]`

| Konteks | Teks |
| --- | --- |
| Navigasi | Sebelumnya · Berikutnya · Kembali ke Beranda |
| Penanda stasiun | Stasiun {n} dari 6 |
| Simpan otomatis | Tersimpan di perangkat ini |
| Gagal simpan (penyimpanan penuh/diblokir) | Jawaban tidak dapat disimpan di perangkat ini. Salin jawabanmu agar tidak hilang. |
| Hapus data — tombol | Hapus data di perangkat ini |
| Hapus data — dialog | Hapus semua jawaban, progres, dan lencana di perangkat ini? Tindakan ini tidak dapat dibatalkan. · **Batal** (fokus awal) · **Hapus data** |
| Hapus data — berhasil | Data di perangkat ini sudah dihapus. |
| Luring | Kamu sedang luring. Halaman yang sudah pernah dibuka tetap bisa dipakai. |
| Pembaruan | Versi baru Neraca Warga tersedia. · **Muat ulang** |
| Salin berhasil/gagal | Disalin! / Gagal menyalin. Tekan lama teksnya untuk menyalin manual. |
| Fitur butuh JavaScript | Fitur interaktif ini membutuhkan JavaScript. Kamu tetap bisa membaca isi halaman. |
| 404 | Halaman tidak ditemukan. Mungkin tautannya keliru. · **Ke Beranda** |
| Privasi singkat (Beranda) | Neraca Warga tidak memakai akun dan tidak melacakmu. Jawabanmu hanya tersimpan di perangkat ini. |
| Pasang aplikasi | Pasang di perangkat |
| Percakapan: label bagi pembaca layar | Nara: · Jawabanmu: |
| Percakapan: tombol | Kirim jawaban · Lewati (hanya untuk isian opsional) · Lanjut |
| Ruang Baca: buka semua potongan | Tampilkan semua teks |
| Ulangi percakapan — tombol | Ulangi percakapan |
| Ulangi percakapan — dialog | Mulai lagi percakapan di halaman ini? Jawaban isianmu tetap tersimpan. · **Batal** (fokus awal) · **Mulai lagi** |
| Video (setelah menonton) | Aku sudah menonton · Aku sudah membaca ringkasannya |
| Pemeriksaan kelengkapan LKPD (sekali per LKPD) | Aku hanya memeriksa kelengkapan, bukan ketepatan isi. Ketepatan dibahas bersama gurumu. |
| Mode kelas — sakelar di Mode Guru | Mode kelas · keterangan: "Untuk proyektor. Kelas menjawab bersama, guru mengetuk jawaban. Jawaban tidak disimpan." |
| Mode kelas — pita di halaman siswa | Mode kelas aktif: jawaban tidak disimpan. · **Matikan** |
| Mode kelas — kartu isian | Diskusikan bersama, lalu ketuk **Ungkap**. |
| Pratinjau naskah draf (pengembangan) | Label kecil **Draf** pada kartu, hanya bila alamat memuat `?pratinjau=draf` |

**Teks antarmuka buatan JavaScript** `[DRAF]` (dari `docs/spek/NW-04.md` S10; ditambahkan dan disetujui YAN 8 Desember 2026). Teks ini dipakai `assets/js/inti/teks.js`. Bila kata-katanya berubah, Jalur A menyalin versi di sini ke `teks.js`.

| Kode | Konteks | Teks |
| --- | --- | --- |
| H-UMUM-03 | Status kartu stasiun di Beranda | Belum mulai · Sedang · Selesai |
| H-UMUM-04 | Kartu Ruang Baca di Beranda | {n} dari 4 bagian sudah dibaca |
| H-UMUM-05 | Judul daftar lencana di Beranda | Lencanamu |
| H-UMUM-06 | Notifikasi lencana | Lencana baru: **{nama}** (diikuti syarat lencana dari `lencana.json`) · tombol **Tutup** · nama wilayah bagi pembaca layar: Notifikasi |
| H-UMUM-07 | Nara sebagai neraca di Beranda (IM-02) | Nama tombol: Miringkan ke hak · Miringkan ke kewajiban · label di bawah piringan: Hak · Kewajiban |

**Ruang Baca dan Glosarium (NW-05, GT-03)** `[DRAF]` (dari `docs/spek/NW-05.md` S8; dimasukkan ke sini di GT-03 atas keputusan YAN, 11 Desember 2026, P2). Teksnya persis seperti yang sudah tampil di situs (`assets/js/inti/teks.js` dan HTML). H-RB-07 kini juga judul pita yang terlihat (keputusan GT-02 Tahap 2, T3).

| Kode | Konteks | Teks |
| --- | --- | --- |
| H-RB-04 | Akhir halaman bagian dan kartu bagian di hub Ruang Baca | Tombol: Tandai sudah dibaca · status: Sudah dibaca |
| H-RB-05 | Kolom cari Glosarium | Label: Cari istilah · pengumuman dan baris hasil: {n} istilah ditemukan. · Tidak ada istilah yang cocok. |
| H-RB-06 | Definisi istilah bertitik | Tautan: Lihat di Glosarium · tombol: Tutup (sama dengan H-UMUM-06) |
| H-RB-07 | Pita navigasi bagian di hub dan di akhir halaman bagian (judul dan nama wilayah) | Bagian Ruang Baca |

**Stasiun Mulai dan Amati (NW-06)** (teks [DRAF] contoh pola C dari `docs/spek/GT-02.md` R7 dan T3; dimasukkan ke sini di NW-06 atas keputusan YAN, 12 Desember 2026, P2). Teksnya persis seperti di `contoh/mulai.html` dan `contoh/amati.html`.

| Kode | Konteks | Teks |
| --- | --- | --- |
| H-UMUM-08 | Label kecil tombol hijau penutup halaman stasiun | Berikutnya |
| H-MUL-04 | Judul pita Mulai | Hak atau Kewajiban? · Tujuan belajar · Pertanyaan pemantik |
| H-MUL-05 | Penghitung permainan *Hak atau Kewajiban?* | {n}/14 (contoh: 2/14) |
| H-MUL-06 | Tulisan di bawah neraca saat 14 pernyataan selesai (IM-05) | Seimbang! |
| H-MUL-07 | Keterangan tombol hijau penutup Mulai | Stasiun 2 · Apa yang sedang terjadi? |
| H-AMT-04 | Judul pita Amati | Tebak dulu! · Video materi · Tanggapan awal · Bentuk perundungan |
| H-AMT-05 | Judul ringkasan video (§3.3) | Ringkasan isi video |
| H-AMT-06 | Lipatan tabel data grafik JPPI dan PISA | Lihat tabel data |
| H-AMT-07 | Keterangan tombol hijau penutup Amati | Stasiun 3 · Bedah kasus bersama kelompokmu |

**Ruang Baca interaktif (NW-07)** `[DRAF]` (diusulkan di Gerbang 1 NW-07, 12 Desember 2026; `docs/spek/NW-07.md` R7). H-RB-08 dan H-RB-09 sudah disetujui YAN di GT-02 Tahap 2 (T3) dan hanya dicatat. H-RB-10 s.d. H-RB-17 disetujui YAN di Gerbang 1 NW-07 (12 Desember 2026, usul P6 dipakai karena YAN melanjutkan tanpa keberatan). Jalur A menyalinnya apa adanya. Judul kegiatan, nama jenis pasal, isi Pohon Peradilan, judul babak, petunjuk dan umpan balik Pasangan Seimbang, serta situasi dan alasan *Siapa yang Menangani?* diambil dari §4 dan berkas JSON yang sudah disetujui, jadi tidak tercantum di sini.

| Kode | Konteks | Teks |
| --- | --- | --- |
| H-RB-08 | Label kolom cari Peta Pasal (Bagian 3; nanti juga LKPD) | Cari pasal |
| H-RB-09 | Jumlah pasal di samping judul kelompok Peta Pasal | {n} pasal (contoh: 10 pasal) |
| H-RB-10 | Pengumuman dan baris hasil pencarian Peta Pasal | {n} pasal ditemukan. · Tidak ada pasal yang cocok. |
| H-RB-11 | Keterangan bagi pembaca layar pada kotak pasal yang pernah dibuka (tanda centang) | sudah dibuka |
| H-RB-12 | Tautan di setiap Kartu Masalah (Bagian 1) | Selidiki kasusnya di LKPD {n} |
| H-RB-13 | Penghitung Pasangan Seimbang · keterangan bagi pembaca layar pada pasangan yang sudah menyatu | {n} dari 7 pasangan seimbang · sudah seimbang |
| H-RB-14 | Penanda posisi *Siapa yang Menangani?* | Babak {b} dari 2 · Situasi {n} dari 5 |
| H-RB-15 | Tanggapan setelah memilih di *Siapa yang Menangani?*, sesudah penanda tepat/belum (§0.4) dan sebelum alasan (`skenario.json`) | Yang menangani: {jawaban}. |
| H-RB-16 | Tombol *Siapa yang Menangani?* | Situasi berikutnya · Lanjut ke babak 2 · Lihat hasil |
| H-RB-17 | Hasil akhir *Siapa yang Menangani?* | Kamu menjawab {benar} dari 10 situasi dengan tepat. |

**Selidiki dan LKPD (NW-08)** `[DRAF]` (dicatat di Gerbang 1 NW-08, 12 Desember 2026; `docs/spek/NW-08.md` R7). **H-SEL-02 s.d. H-SEL-11** adalah teks [DRAF] contoh Selidiki dan LKPD 1 (GT-02 T3) yang disetujui YAN di GT-02 Tahap 2 dan disalin persis. **H-SEL-12 dan H-SEL-13** tertulis di contoh tanpa tanda [DRAF]; **H-SEL-14 s.d. H-SEL-18** teks baru. Keduanya disetujui YAN di Gerbang 1 NW-08 (12 Desember 2026, usul P7 dipakai karena YAN menyetujui tanpa keberatan). Judul langkah, penuntun, peran, cek mandiri, kerangka poster, evaluasi proses, pihak, dan label kolom diambil dari §5 dan `lkpd.json`; *Cari pasal* dari H-RB-08; *Berikutnya* dari H-UMUM-08, jadi tidak tercantum di sini.

| Kode | Konteks | Teks |
| --- | --- | --- |
| H-SEL-02 | Judul pita `selidiki.html` | Empat kasus · Peran kelompok |
| H-SEL-03 | Lipatan petunjuk di pembuka LKPD (§5.3) | Petunjuk pengerjaan |
| H-SEL-04 | Penanda langkah LKPD | Langkah {n} dari 11 (contoh: Langkah 1 dari 11) |
| H-SEL-05 | Keterangan isian L0 | Isian ini hanya untuk lembar cetak dan tidak disimpan di perangkat. |
| H-SEL-06 | Label isian L0 (juga di lembar cetak) | Kelompok · Kelas · Nama anggota dan perannya |
| H-SEL-07 | Penghitung pertanyaan penuntun (§5.7) | Petunjuk {n}/3 (contoh: Petunjuk 1/3) |
| H-SEL-08 | Judul tautan bacaan terkait (§5.4) | Bacaan terkait di Ruang Baca |
| H-SEL-09 | Petunjuk langkah pasal L4 | Pilih pasal, lalu tulis alasan singkat untuk setiap pasal |
| H-SEL-10 | Langkah upaya L6 | {n} upaya · minimal 2 (contoh: 0 upaya · minimal 2) · Upaya {n} · Tambah upaya |
| H-SEL-11 | Kepala lembar cetak (03 §9) | Neraca Warga · LKPD {n} · Kelompok … (titik tiga diganti nama kelompok dari L0 bila diisi) |
| H-SEL-12 | Keterangan tombol hijau penutup LKPD | Stasiun 4 · Seberapa paham kamu? |
| H-SEL-13 | Panggung LKPD | Nama daftar langkah: Langkah LKPD · keterangan tersembunyi pada langkah selesai: (selesai) · nama lembar ringkasan: Pratinjau lembar cetak · label tautan bacaan terkait: Bagian {b}, masalah {x} · Bagian 3, Peta Pasal · Bagian 4 |
| H-SEL-14 | Label kolom dampak L5 (juga di lembar cetak) | Dampak bagi {pihak} (contoh: Dampak bagi korban) |
| H-SEL-15 | Label kolom alasan pasal L4 | Alasan memilih {pasal} (contoh: Alasan memilih Pasal 28G) |
| H-SEL-16 | Nama tombol nama pasal di pemilih pasal L4, bagi pembaca layar | Pokok pengaturan {pasal} (contoh: Pokok pengaturan Pasal 28G) |
| H-SEL-17 | Penghitung upaya setelah syarat terpenuhi (IM-17) | {n} upaya · minimal terpenuhi (contoh: 2 upaya · minimal terpenuhi) |
| H-SEL-18 | Pesan galat L6 setelah *Lanjut* | Upaya {n} masih kosong. Tulis minimal dua upaya. (contoh: Upaya 2 masih kosong. Tulis minimal dua upaya.) |

**Uji (NW-09)** (dicatat di Gerbang 1 NW-09, 13 Desember 2026; `docs/spek/NW-09.md` R7; semuanya disetujui YAN, H-UJI-08 s.d. H-UJI-11 pada 13 Desember 2026 lewat usul P7). **H-UJI-02 s.d. H-UJI-07** adalah teks [DRAF] contoh Uji (GT-02 T3) yang disetujui YAN di GT-02 Tahap 2 dan disalin persis. **H-UJI-08 dan H-UJI-09** tertulis di contoh tanpa tanda [DRAF] tetapi belum ada di dokumen ini; **H-UJI-10 dan H-UJI-11** kata-katanya sudah ada di dokumen ini (H-RB-16 dan pilihan N-UJI-03 §15.7), tetapi baru sebagai tombol antarmuka Uji. Keempatnya diusulkan di Gerbang 1 dan disetujui YAN apa adanya (`docs/spek/NW-09.md` P3, P4, P7). Judul, pengantar, dan keterangan latihan dari §6.1 (H-UJI-01); soal, opsi, kunci, pembahasan, rujukan, pesan hasil, dan catatan kecil dari §6.2–§6.3 dan `kuis.json`; *Berikutnya* dari H-UMUM-08, jadi tidak tercantum di sini.

| Kode | Konteks | Teks |
| --- | --- | --- |
| H-UJI-02 | Judul pita `uji.html` | Kuis · Hasil |
| H-UJI-03 | Nomor soal | Soal {n} dari 10 (contoh: Soal 2 dari 10) |
| H-UJI-04 | Tombol setelah pembahasan | Soal berikutnya |
| H-UJI-05 | Hasil: label dan satuan nilai (juga pengumuman hasil "Nilai latihan {n} dari 100.") | Nilai latihan · dari 100 |
| H-UJI-06 | Judul daftar rekomendasi di pita Hasil | Bacaan yang disarankan |
| H-UJI-07 | Label batang TP | TP 1 · soal 1–5 · TP 2 · soal 6–10 |
| H-UJI-08 | Keterangan tombol hijau penutup Uji | Stasiun 5 · Apa yang kamu pelajari hari ini? |
| H-UJI-09 | Keterangan tersembunyi pada opsi yang terkunci, bagi pembaca layar · baris daftar *Bacaan yang disarankan* | (jawabanmu, tepat) · (jawabanmu, belum tepat) · (jawaban yang tepat) · Bagian {n} — {judul bagian} (contoh: Bagian 3 — Penghargaan dan Penghormatan terhadap Hak Asasi Manusia di Indonesia; untuk soal 1: Pengantar bahan bacaan) |
| H-UJI-10 | Tombol setelah pembahasan soal ke-10 (juga soal terakhir *Ulangi yang belum tepat*) | Lihat hasil |
| H-UJI-11 | Tombol kedua di pita Hasil, di bawah *Bacaan yang disarankan*, hanya bila nilai < 100 | Ulangi kuis |

**Renungkan dan Berkarya (NW-10)** `[DRAF]` (dicatat di Gerbang 1 NW-10, 16 Desember 2026; `docs/spek/NW-10.md` R7; semuanya disetujui YAN, H-REN-04 s.d. H-REN-08, H-BRK-05, dan H-BRK-06 pada 16 Desember 2026 lewat usul P11). **H-REN-03, H-BRK-02 s.d. H-BRK-04** adalah teks [DRAF] contoh Renungkan dan Berkarya (GT-02 T3) yang disetujui YAN di GT-02 Tahap 2 dan disalin persis. **H-REN-04, H-REN-05, dan H-BRK-05** tertulis di contoh tanpa tanda [DRAF] tetapi belum ada di dokumen ini. **H-REN-06 s.d. H-REN-08 dan H-BRK-06** teks baru untuk keadaan yang tidak digambar di contoh. Kelompok kedua dan ketiga diusulkan di Gerbang 1 dan disetujui YAN apa adanya (`docs/spek/NW-10.md` P11). Tidak ada ucapan Nara, materi, atau rujukan pasal baru. Simpulan, naskah STOP, pengantar dan pertanyaan 4P, keterangan dan tombol refleksi, tugas, rubrik, rumus, bank data, dan ceklis diambil dari §7 dan §8 (H-REN-01, H-REN-02, H-BRK-01); label *Hak* dan *Kewajiban* dari H-UMUM-07; *Berikutnya* dari H-UMUM-08; *Disalin!* dan *Tersimpan di perangkat ini* dari tabel di awal bagian ini, jadi tidak tercantum di sini.

| Kode | Konteks | Teks |
| --- | --- | --- |
| H-REN-03 | Judul pita `renungkan.html` | Satu kata · Teknik STOP · Refleksi 4P · Catatan Tempel · Rekap perjalanan |
| H-REN-04 | Keterangan tombol hijau penutup Renungkan | Stasiun 6 · Buat kampanye antiperundungan |
| H-REN-05 | Aba-aba dan tombol jeda napas STOP (§7.2) | Tarik napas · Tahan · Hembuskan · Jeda |
| H-REN-06 | Tombol napas sebelum dimulai dan sesudah dijeda | Mulai · Lanjutkan |
| H-REN-07 | Penanda siklus dan hitung mundur napas, terutama saat gerak dikurangi | Siklus {n} dari 3 · {n} detik (contoh: Siklus 2 dari 3 · 4 detik) |
| H-REN-08 | Judul lembar refleksi yang disalin dan dicetak (isinya pertanyaan a–e §7.3 beserta jawaban siswa) | Lembar refleksi |
| H-BRK-02 | Judul pita `berkarya.html` | Kriteria penilaian · Bank data dan pasal · Ceklis rencana karya |
| H-BRK-03 | Tombol salin pada kartu bank data dan bank pasal | Salin |
| H-BRK-04 | Label kecil dan keterangan tombol hijau penutup Berkarya | Kembali ke · Lihat lencana dan Jalur Belajarmu |
| H-BRK-05 | Nama kedua daftar kartu bagi pembaca layar | Bank data · Bank pasal |
| H-BRK-06 | Keterangan tersembunyi pada keenam tombol salin, agar namanya dapat dibedakan pembaca layar (MWG `copy-button`) | Salin BD-1 … Salin BD-6 |

**Mode Guru (NW-11)** `[DRAF]` (dicatat di Gerbang 1 NW-11, 16 Desember 2026; `docs/spek/NW-11.md` R7). **H-GURU-01 s.d. H-GURU-09** adalah teks [DRAF] contoh Mode Guru (GT-02 T3) yang disetujui YAN di GT-02 Tahap 2 dan disalin persis. **H-GURU-10 dan H-GURU-11** tertulis di contoh tanpa tanda [DRAF]; **H-GURU-12 s.d. H-GURU-26** teks baru. Keduanya disetujui YAN apa adanya di Gerbang 1 NW-11, 16 Desember 2026 (`docs/spek/NW-11.md` P11). Nama segmen, menit, prinsip, dan kegiatan dari §10.1 (`alur-guru.json`); kelompok dan peran dari §10.2 dan §5.2; rubrik, KKTP, interval, remedial, pengayaan, dan refleksi guru dari §10.3–§10.7; rambu dari §5.11; pernyataan *ice breaking* dari §2.3; pemantik dari §2.5; pertanyaan penuntun dari §5.7; soal dan kunci dari §6.2; sakelar dan pita Mode kelas dari tabel di awal bagian ini. Label tab *Hak atau Kewajiban?* dan *Pertanyaan pemantik* (H-MUL-04), penghitung *n/14* (H-MUL-05), *Seimbang!* (H-MUL-06), "(selesai)" (H-SEL-13), kepala lembar LKPD (H-SEL-11), label isian kelompok (H-SEL-06), dan *Berikutnya* (H-UMUM-08) dipakai ulang, jadi tidak tercantum di sini.

| Kode | Konteks | Teks |
| --- | --- | --- |
| H-GURU-01 | Tombol di pembuka `guru.html` | Tampilan proyektor |
| H-GURU-02 | Judul pita `guru.html` | Segmen pembelajaran · Segmen yang berjalan · Kelompok, LKPD, dan peran · Refleksi guru |
| H-GURU-03 | Status segmen aktif dan penanda panel | Sedang berjalan · Segmen {n} dari 7 (contoh: Segmen 4 dari 7) |
| H-GURU-04 | Timer | Sisa waktu · Jeda · Segmen berikutnya |
| H-GURU-05 | Judul di panel Inti 3 | Pertanyaan penuntun |
| H-GURU-06 | Keterangan tombol hijau penutup `guru.html` | Rubrik, kalkulator nilai TP, rambu jawaban LKPD, dan cetak |
| H-GURU-07 | Daftar isi dan judul pita `guru-penilaian.html` | Rubrik sikap · Rubrik keterampilan · Kalkulator nilai TP · Remedial dan pengayaan · Rambu jawaban LKPD · Cetak |
| H-GURU-08 | Kartu cetak soal | Soal post-test |
| H-GURU-09 | Label kecil dan keterangan tombol hijau penutup `guru-penilaian.html` | Kembali ke · Daftar segmen, timer, dan panel segmen aktif |
| H-GURU-10 | Kartu kelompok (diikuti tema `[MODUL]`) | Kelompok {n} · LKPD {n} |
| H-GURU-11 | Uraian dan baris tindak lanjut kartu nilai TP | ({a}×{b} + {c}) : 3 = {d} → **{e}** (contoh: (2×80 + 75) : 3 = 78,33 → **78**) · {kategori} · {tindak lanjut} · Keterangan: |
| H-GURU-12 | Tombol timer (berganti dengan *Jeda*) | Mulai · Lanjutkan · Ulang |
| H-GURU-13 | Timer habis dan pengumumannya | Waktu habis · Sisa 5 menit. · Sisa 1 menit. · Waktu habis. |
| H-GURU-14 | Kalimat kecil di bawah keterangan sakelar Mode kelas | Berlaku saat halaman siswa dibuka atau dimuat ulang. |
| H-GURU-15 | Baris bantuan di tampilan proyektor | Pintasan papan ketik: Spasi mulai atau jeda · → segmen berikutnya · ← segmen sebelumnya · Esc keluar dari tampilan proyektor |
| H-GURU-16 | Label sebelum tautan halaman siswa di panel segmen | Halaman siswa: |
| H-GURU-17 | *Ice breaking* proyektor | tangan kiri · kedua tangan · tangan kanan · Ungkap jawaban · Pernyataan berikutnya · *{pernyataan}* termasuk **{jawaban}**. {dasar}. |
| H-GURU-18 | Timer kedua di panel Inti 4 | Timer kegiatan · Poster 10 menit · Presentasi 4 menit · Tanggapan 2 menit |
| H-GURU-19 | Roda giliran presentasi | Urutan presentasi · Acak urutan · pengumuman: Urutan presentasi: {daftar}. |
| H-GURU-20 | Kalkulator: petunjuk kolom, pesan galat, keadaan awal, catatan | Jumlah benar, 0–5 · Skor 1–4 · Isi angka 0 sampai 5. · Isi angka 1 sampai 4. · Isi kelima kolom untuk melihat nilai TP. · Angka di kalkulator ini tidak disimpan. |
| H-GURU-21 | Keterangan hasil kalkulator ({n}: 1, 2, atau "1 dan TP 2"; bagian remedial digabung titik koma) | Pengayaan, karena kedua TP tercapai dan TP {n} ≥ 86 · Kedua TP tercapai. Tidak perlu remedial. · Penjelasan ulang seluruh materi TP {n} · Bimbingan tutor sebaya pada TP {n} · Pengayaan belum diberikan karena TP {n} belum tercapai. |
| H-GURU-22 | Predikat sikap di kalkulator (`docs/spek/NW-11.md` P5 = A; rentang §10.3) | Predikat sikap · Rata-rata {x} · Isi keempat kolom untuk melihat predikat. |
| H-GURU-23 | Tombol kartu cetak, isian dan kepala lembar soal | Cetak · Tanpa kunci · Dengan kunci · Nama · Kelas · Neraca Warga · Soal post-test |
| H-GURU-24 | Judul bagian lembar LKPD kosong (kata-kata Lampiran 1 modul, `[MODUL]` §5.12) | LEMBAR KERJA PESERTA DIDIK (LKPD) · Tema kasus: · A. Petunjuk Pengerjaan · Kasus · B. Pertanyaan · Kolom jawaban LKPD {n} · Kelompok: · Kelas: · Nama anggota: |
| H-GURU-25 | Lembar soal post-test (kata-kata Lampiran 3 modul, `[MODUL]` §6.4) | Petunjuk: pilihlah satu jawaban yang paling tepat! · Kunci Jawaban |
| H-GURU-26 | Butir baru "Apa yang disimpan di perangkat ini?" §1.10 (timer disimpan, `docs/spek/NW-11.md` P1 = A) | Segmen dan sisa waktu timer Mode Guru. |

**Halaman depan dan Beranda (GT-01)** (diusulkan di Gerbang 1 GT-01, 8 Desember 2026; lihat `docs/spek/GT-01.md` P6). **H-BER-02 s.d. H-BER-05 disetujui YAN** (8 Desember 2026) dan dipasang saat GT-01 dibangun; H-BER-01 dihapus atas permintaan YAN; H-BER-06 disetujui YAN di Gerbang 2 (G2-3, 9 Desember 2026). Tombol *Mulai Belajar / Lanjutkan* tidak ada lagi: siswa yang kembali ditawari *Lanjutkan: {stasiunTerakhir}* oleh Nara (N-BER-02). Judul halaman depan adalah nama subbab yang sudah ada; label *Hak*/*Kewajiban* di balon memakai H-UMUM-07; isi balon memakai PS-1 s.d. PS-7 (§4.2). Jadi tidak ada teks baru di judul dan balon.

| Kode | Konteks | Teks |
| --- | --- | --- |
| H-BER-01 | Label kecil di atas judul (halaman depan dan Beranda) | *Dihapus atas permintaan YAN (8 Desember 2026); tidak dipakai.* |
| H-BER-02 | Paragraf pengantar halaman depan | Kenali hakmu, kewajiban yang menyertainya, dan tantangan dalam memenuhi keduanya. Di Neraca Warga, kamu belajar bersama Nara lewat enam stasiun, dari Mulai sampai Berkarya. *(Opsi A, disetujui)* |
| H-BER-03 | Dua tombol halaman depan | Masuk ke materi · Pilih permainan |
| H-BER-04 | Panel permainan | Judul: **Permainan dari Ruang Setara** · Sehari Setara: Temani Nara menjalani satu hari dan pilih tindakannya bersama kelas. · Jejak Setara: Masuk dengan kode ruang dari guru, lalu bermain bersama kelas dari perangkatmu. · penanda tautan luar: (situs lain) · tombol **Tutup** |
| H-BER-05 | Tombol gerak halaman depan (juga nama bagi pembaca layar) | Jeda gerakan · Lanjutkan gerakan |
| H-BER-06 | Ajakan gulir di tengah bawah layar pembuka Beranda, menggantikan tombol *Mulai Belajar* (juga nama tautan bagi pembaca layar; tampil kapital lewat CSS) | Gulir ke bawah untuk melanjutkan |

**Lencana** (`lencana.json`):

| ID | Nama | Syarat |
| --- | --- | --- |
| siap-belajar | Siap Belajar | Menyelesaikan permainan Hak atau Kewajiban? |
| pengamat-jeli | Pengamat Jeli | Mengungkap grafik dan mengisi tanggapan awal |
| detektif-kasus | Detektif Kasus | Menyelesaikan ringkasan satu LKPD |
| penguji-diri | Penguji Diri | Menyelesaikan kuis |
| perenung-bijak | Perenung Bijak | Mengisi refleksi a–d |
| kreator-kampanye | Kreator Kampanye | Mencentang semua ceklis rencana karya |
| penjelajah-pasal | Penjelajah Pasal | Menandai keempat bagian Ruang Baca sudah dibaca |
| warga-seimbang | Warga Seimbang | Mendapat semua lencana di atas |

---

## 13. Daftar pustaka `[MODUL]` (tampil di `tentang.html`)

- Anggraena, Y., Ginanto, D., Felicia, N., Andiarti, A., Herutami, I., Alhapip, L., Iswoyo, S., Hartini, Y., & Mahardika, R. L. (2022). *Panduan pembelajaran dan asesmen pendidikan anak usia dini, pendidikan dasar, dan menengah*. Badan Standar, Kurikulum, dan Asesmen Pendidikan, Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi.
- Badan Kebijakan Pendidikan Dasar dan Menengah. (2026). *Keputusan Kepala Badan Kebijakan Pendidikan Dasar dan Menengah Nomor 020 Tahun 2026 tentang Perubahan atas Keputusan Kepala Badan Standar, Kurikulum, dan Asesmen Pendidikan Nomor 046/H/KR/2025 tentang Capaian Pembelajaran pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah*. Kementerian Pendidikan Dasar dan Menengah.
- Badan Standar, Kurikulum, dan Asesmen Pendidikan. (2025). *Keputusan Kepala Badan Standar, Kurikulum, dan Asesmen Pendidikan Nomor 046/H/KR/2025 tentang Capaian Pembelajaran pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah*. Kementerian Pendidikan Dasar dan Menengah.
- detikEdu. (2025, 30 Desember). *Miris! Kasus kekerasan di satuan pendidikan naik 600% dalam 6 tahun*. https://www.detik.com/edu/sekolah/d-8284613/miris-kasus-kekerasan-di-satuan-pendidikan-naik-600-dalam-6-tahun
- Kementerian Pendidikan Dasar dan Menengah. (2025a). *Pembelajaran mendalam: Menuju pendidikan bermutu untuk semua* [Naskah akademik].
- Kementerian Pendidikan Dasar dan Menengah. (2025b). *Peraturan Menteri Pendidikan Dasar dan Menengah Nomor 10 Tahun 2025 tentang Standar Kompetensi Lulusan pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah*.
- Kementerian Pendidikan Dasar dan Menengah. (2025c). *Peraturan Menteri Pendidikan Dasar dan Menengah Nomor 13 Tahun 2025 tentang Perubahan atas Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 12 Tahun 2024 tentang Kurikulum pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah*.
- Prahara, Y. D., Khoiriyaningsih, & Afriansyah, A. (2023). *Pendidikan Pancasila untuk SMP/MTs kelas IX* (Cet. ke-2, ed. revisi). Pusat Perbukuan, Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi.
- Undang-Undang Dasar Negara Republik Indonesia Tahun 1945.
- Undang-Undang Nomor 2 Tahun 2002 tentang Kepolisian Negara Republik Indonesia.
- Undang-Undang Nomor 11 Tahun 2021 tentang Perubahan atas Undang-Undang Nomor 16 Tahun 2004 tentang Kejaksaan Republik Indonesia.
- Undang-Undang Nomor 16 Tahun 2004 tentang Kejaksaan Republik Indonesia.
- Undang-Undang Nomor 18 Tahun 2003 tentang Advokat.
- Undang-Undang Nomor 39 Tahun 1999 tentang Hak Asasi Manusia.
- Undang-Undang Nomor 41 Tahun 1999 tentang Kehutanan.
- Undang-Undang Nomor 48 Tahun 2009 tentang Kekuasaan Kehakiman.
- Undang-Undang Nomor 49 Tahun 2009 tentang Perubahan Kedua atas Undang-Undang Nomor 2 Tahun 1986 tentang Peradilan Umum.
- UNESCO. (2019). *Behind the numbers: Ending school violence and bullying*.

---

## 14. Checklist keselarasan modul → situs (dicentang saat uji rilis)

- [ ] Identitas, CP (frasa fokus tebal), TP Bab 2, TP 1, TP 2, pemahaman bermakna, dimensi profil lulusan, pendekatan/model/metode tampil di Tentang
- [ ] Emoticon perasaan (KSE) tersedia dan tidak disimpan
- [ ] *Ice breaking* memakai aturan tangan kanan/kiri/keduanya dan memuat keempat contoh modul (HK-01 s.d. HK-04)
- [ ] Tiga pertanyaan pemantik + catatan keselamatan
- [ ] Grafik JPPI 2020–2025 (6 angka) + catatan "tidak hanya perundungan" + sumber
- [ ] Video materi dapat diputar; ringkasan teks tersedia
- [ ] Rujukan Gambar 2.9 Buku Siswa hlm. 50
- [ ] Data PISA 2018 (7 angka, jumlah 100%) + catatan cara membaca
- [ ] Ruang Baca bagian 1–4 lengkap dan sama persis dengan Lampiran 2
- [ ] Tabel Pasal 28A–28J + Pasal 27, 30, 31 + Pasal 24 ayat (2)
- [ ] Tabel lembaga/aparat, lembaga lain, lingkungan peradilan, MK, KY
- [ ] Empat LKPD: kasus, pertanyaan, halaman Buku Siswa, petunjuk pengerjaan sama persis dengan modul
- [ ] Langkah analisis kasus mengikuti prosedur 5 langkah modul
- [ ] Peran ketua, notulis, penyaji, pencari informasi
- [ ] Kerangka poster dan evaluasi proses
- [ ] Sepuluh soal post-test dan kuncinya sama persis; pemetaan TP benar
- [ ] Teknik STOP dan refleksi 4P a–e
- [ ] Tugas kampanye antiperundungan + rubrik produk
- [ ] Rubrik sikap, rubrik keterampilan, rumus KKTP, interval, remedial, pengayaan di Mode Guru
- [ ] Glosarium 19 istilah sama persis
- [ ] Daftar pustaka lengkap
- [ ] Semua butir `[VERIFIKASI-PASAL]` dan `[DIISI-YAN]` sudah diputuskan YAN
- [ ] Setiap halaman siswa memakai siklus Tanya–Jawab–Tanggap sesuai §15, dan aturan R1–R10 (§0.4) terpenuhi
- [ ] Kutipan modul di dalam ucapan Nara sama persis dengan modul
- [ ] Pertanyaan sensitif (N-MUL-05) punya pilihan *Tidak ingin menjawab*, tidak disimpan, dan menautkan *Butuh bantuan?*
- [ ] Tidak ada ucapan Nara di luar §15, dan naskah sudah disetujui YAN

---

## 15. Naskah percakapan Nara `[DRAF]`

Seluruh ucapan Nara berasal `[DRAF]`, kecuali kalimat yang ditandai `[MODUL]` atau `[ADAPTASI]`. Kutipan modul ditulis *miring* dan wajib sama persis. Seluruh kartu disetujui YAN pada 8 Desember 2026 (§0.5). Agen tidak boleh menambah, mengurangi, atau mengganti ucapan Nara tanpa izin YAN.

### 15.0 Cara membaca naskah

- Setiap **kartu** adalah satu siklus Tanya–Jawab–Tanggap. ID kartu: `N-{kode}-{nomor}`. Kode: BER (Beranda), MUL (Mulai), AMT (Amati), RBH (hub Ruang Baca), RB1–RB4 (bagian Ruang Baca), SEL (Selidiki), LK (langkah LKPD, sama untuk keempat kasus), UJI, REN (Renungkan), BRK (Berkarya).
- **P** adalah prioritas kartu (P0 wajib, P1 sebaiknya ada, P2 bila waktu cukup).
- **Letak** menyebut tempat kartu di halaman. **Jenis**: `tanya-pilih` (satu pilihan), `tanya-banyak` (boleh lebih dari satu, lalu *Kirim jawaban*), `tanya-geser` (*slider*), `tanya-teks` (isian), `periksa` (pemeriksaan kelengkapan LKPD), `tunggu` (menunggu permainan atau widget yang sudah ada selesai).
- Kolom **Nilai** pada tabel pilihan: *tepat*, *sebagian*, *belum*, atau *pendapat*. Pose Nara mengikuti nilai itu (§0.4).
- Untuk `tanya-banyak` dan `periksa`, aturan tanggapan dibaca **berurutan dari atas**. Aturan pertama yang cocok yang dipakai.
- **Tanggapan bersama** tampil setelah tanggapan pilihan, apa pun pilihannya.
- **Ingat** berisi kalimat yang merujuk jawaban sebelumnya. **Cadangan** dipakai bila jawaban itu tidak ada. Teks `{…}` tidak boleh pernah tampil mentah.
- **Simpan** menyebut variabel yang disimpan di perangkat (`—` berarti tidak disimpan). **Buka** menyebut potongan teks yang terbuka setelah tanggapan. Bila tidak disebut, kartu berikutnya langsung muncul.
- Kartu yang sudah selesai tetap tampil ringkas (pertanyaan, jawabanmu, tanggapan Nara) saat halaman dibuka lagi, kecuali kartu yang jawabannya tidak disimpan.
- Tautan *Butuh bantuan?* di tanggapan Nara menuju kotak §11 di halaman yang sama bila ada; bila tidak ada, menuju kotak yang sama di `tentang.html`.

### 15.1 Variabel ingatan (daftar terizinkan)

Hanya variabel di tabel ini yang boleh disimpan oleh percakapan. Selain itu, percakapan hanya menyimpan daftar ID kartu yang sudah selesai.

| Variabel | Diisi di | Dipakai di | Nilai |
| --- | --- | --- | --- |
| `tebakan2025` | N-AMT-01 (sudah ada: `amati.tebakan2025`) | N-RB1-05, N-REN-09 | angka 0–1000 |
| `tanggapanAwal` | N-AMT-07 s.d. N-AMT-09 (sudah ada: `amati.tanggapan`) | N-LK-03, N-REN-01 | *chip* hak, *chip* kewajiban, teks |
| `misiMenantang` | N-MUL-04 | N-UJI-01, N-UJI-03 | `misi1` · `misi2` · `keduanya` · `belum-tahu` |
| `ideKampanye` | N-AMT-06 | N-BRK-01 | `poster` · `pamflet` · `video` · `belum-tahu` |
| `masalahDekat` | N-RB1-06 | N-SEL-01 | `a` · `b` · `c` · `d` |
| `peran` | N-LK-01 | N-LK-09 | `ketua` · `notulis` · `penyaji` · `pencari-informasi` |
| `bagianTersulit` | N-LK-10 | N-REN-08 | `hak-kewajiban` · `pasal` · `dampak` · `upaya` · `kerja-sama` |
| `jawabanPelajar` | N-RB2-04 | — (dipulihkan saat halaman dibuka lagi) | teks hak dan teks kewajiban |

**Tidak pernah disimpan:** jawaban N-MUL-01 (Cek Perasaan), N-MUL-05 (pemantik sensitif), pertanyaan perasaan di N-REN-03, dan semua jawaban saat **Mode kelas** aktif. Jawaban yang hanya dipakai di halaman yang sama (misalnya tebakan sebelum video di N-AMT-04) disimpan di memori halaman saja.

### 15.2 Beranda (`index.html`)

Nara di Beranda sekaligus menjadi neraca interaktif IM-02.

#### N-BER-01 · Sapaan pertama · P0

- **Letak:** *hero*, di samping neraca. Tampil bila belum ada progres.
- **Jenis:** tanya-pilih.
- **Nara:** "Halo, aku Nara. Namaku berasal dari kata neraca. Aku akan menemanimu belajar hak dan kewajiban." Lalu: "Coba tebak dulu: kalau satu piringanku terus diisi, sedangkan piringan lain kosong, apa yang terjadi?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Neracanya jadi miring | tepat | Tepat! Aku akan miring. Hak dan kewajiban juga begitu: kalau hanya hak yang dituntut, keadaannya tidak seimbang. |
| Neracanya tetap seimbang | belum | Hmm, belum pas. Coba lihat aku. *(lengan miring)* Kalau satu sisi terus diisi, aku miring. Hak dan kewajiban juga begitu: keduanya harus diisi agar seimbang. |
| Aku belum tahu | pendapat | Tidak apa-apa. Lihat aku. *(lengan miring)* Kalau satu sisi terus diisi, aku miring. Hak dan kewajiban juga begitu. |

- **Tanggapan bersama:** "Di Neraca Warga, kita belajar menjaga keduanya tetap seimbang. Kalau siap, gulir ke bawah dan mulai dari stasiun *Mulai*." *(Diubah di GT-01 atas keputusan YAN G2-2, 9 Desember 2026, karena tombol* Mulai Belajar *tidak ada lagi.)*
- **Simpan:** — · **Lanjut:** ajakan gulir ke Jalur Belajar (H-BER-06).

#### N-BER-02 · Kunjungan kembali · P1

- **Letak:** *hero*, menggantikan N-BER-01 bila sudah ada progres.
- **Jenis:** tanya-pilih (tanggapan berupa tindakan).
- **Nara:** "Selamat datang kembali! Terakhir kamu berada di stasiun {stasiunTerakhir}. Mau lanjut dari sana?" (Nilai `{stasiunTerakhir}` diambil dari progres, bukan dari variabel ingatan.)

| Pilihan | Tanggapan |
| --- | --- |
| Lanjutkan: {stasiunTerakhir} | Membuka stasiun itu |
| Lihat semua stasiun | "Silakan pilih stasiun mana saja di bawah." lalu menggulir ke Jalur Belajar |

### 15.3 Mulai (`mulai.html`)

#### N-MUL-01 · Cek Perasaan · P0

- **Letak:** awal halaman, setelah judul. Memakai komponen Cek Perasaan (§2.2).
- **Jenis:** tanya-pilih (enam wajah).
- **Nara:** "Sebelum belajar, aku ingin tahu kabarmu. Bagaimana perasaanmu hari ini?" Keterangan kecil: *Pilihanmu tidak disimpan dan tidak dikirim ke mana pun.*
- **Tanggapan:** respons P-01 s.d. P-06 di §2.2, diucapkan Nara. Pose *menyapa* untuk P-01 dan P-02, *empati* untuk P-03 s.d. P-06. P-04 s.d. P-06 menautkan *Butuh bantuan?*.
- **Simpan:** — (R8) · **Lanjut:** N-MUL-02.

#### N-MUL-02 · Ajakan pemanasan · P0

- **Jenis:** tanya-pilih, lalu `tunggu` permainan *Hak atau Kewajiban?* (§2.3).
- **Nara:** "Kita pemanasan dulu. Aku sebut satu hal, kamu tentukan: hak, kewajiban, atau keduanya. Siap?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Siap! | pendapat | Ayo mulai! Ingat aturan tangan: kanan untuk hak, kiri untuk kewajiban, kedua tangan untuk keduanya. |
| Bagaimana caranya? | pendapat | Baca pernyataannya, lalu ketuk satu tombol. Hak di kanan, kewajiban di kiri, keduanya di tengah. Sama seperti angkat tangan di kelas. |

- Setelah tanggapan, permainan terbuka. Umpan balik per kartu tetap mengikuti §2.3.
- **Lanjut:** N-MUL-03 setelah permainan selesai.

#### N-MUL-03 · Mengamati neraca · P0

- **Letak:** setelah permainan selesai. Menerima `{benar}` dari permainan.
- **Jenis:** tanya-pilih.
- **Nara:** "Kamu menjawab {benar} dari 14 pernyataan dengan tepat. Sekarang lihat neracanya. Bagaimana keadaannya?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Seimbang | tepat | Tepat! Ada 6 hak, 6 kewajiban, dan 2 yang termasuk keduanya. Hak dan kewajiban selalu berpasangan. |
| Miring ke hak | belum | Hmm, belum pas. Coba lihat lagi: kedua piringan sama berat. Ada 6 hak, 6 kewajiban, dan 2 yang termasuk keduanya. |
| Miring ke kewajiban | belum | Hmm, belum pas. Coba lihat lagi: kedua piringan sama berat. Ada 6 hak, 6 kewajiban, dan 2 yang termasuk keduanya. |

- **Tanggapan bersama:** *Hak seseorang selalu disertai kewajiban orang lain untuk menghormatinya.* `[MODUL]`
- Tombol setelahnya: *Main lagi* · *Lanjut*.
- **Lanjut:** N-MUL-04.

#### N-MUL-04 · Dua misi · P0

- **Letak:** bagian Tujuan Belajar (§2.4). Daftar dua tujuan tampil sebagai "Misi 1" dan "Misi 2".
- **Jenis:** tanya-pilih.
- **Nara:** "Hari ini ada dua misi untukmu." *(daftar §2.4)* "Misi mana yang menurutmu paling menantang?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Misi 1: membedah kasus | pendapat | Membedah kasus memang butuh ketelitian. Tenang, ada petunjuk di setiap langkah. |
| Misi 2: mengusulkan upaya | pendapat | Mengusulkan upaya yang adil memang menantang. Kita akan berlatih bersama kelompokmu. |
| Dua-duanya | pendapat | Berarti kamu siap ditantang. Kita kerjakan satu per satu. |
| Belum tahu | pendapat | Tidak apa-apa. Kamu akan tahu setelah mencobanya. |

- **Tanggapan bersama:** "Aku catat pilihanmu. Di stasiun Uji, kita lihat lagi hasilnya." Lalu tampil kalimat *Yang akan kamu lakukan* dan tautan rumusan resmi (§2.4).
- **Simpan:** `misiMenantang` · **Lanjut:** N-MUL-05.

#### N-MUL-05 · Pemantik 1a (sensitif) · P0

- **Jenis:** tanya-pilih.
- **Nara:** "Sekarang ada tiga pertanyaan dari gurumu. Satu hal penting dulu:" lalu catatan keselamatan §2.5 `[ADAPTASI]`. Kemudian: "Pernahkah kamu melihat atau mendengar peristiwa perundungan, baik di sekolah maupun di media sosial?" `[MODUL]`

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Pernah | pendapat | Terima kasih sudah jujur. Kamu tidak perlu menceritakan siapa atau di mana. Kalau peristiwa itu masih mengganggumu, ceritakan kepada guru atau guru BK. *(tautan Butuh bantuan?)* |
| Belum pernah | pendapat | Syukurlah. Perundungan bisa terjadi di mana saja, termasuk di media sosial. Jadi, kita perlu mengenalinya. |
| Tidak ingin menjawab | pendapat | Tidak apa-apa. Kamu boleh tidak menjawab. *(tautan Butuh bantuan?)* |

- Pose: *empati* untuk ketiga pilihan.
- **Simpan:** — (R8). Kartu ini selalu tampil baru saat halaman dibuka lagi, tanpa menampilkan jawaban sebelumnya. · **Lanjut:** N-MUL-06.

#### N-MUL-06 · Pemantik 1b · P0

- **Jenis:** tanya-pilih.
- **Nara:** "Bayangkan sebuah peristiwa perundungan." Lalu: "Hak siapa yang terganggu dalam peristiwa itu?" `[MODUL]`

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Hak korban | tepat | Tepat. Korban kehilangan rasa aman dan martabatnya direndahkan. |
| Hak semua orang di sekitarnya | sebagian | Ada benarnya. Teman yang melihat pun bisa merasa tidak aman. Namun, yang paling terganggu adalah hak korban atas rasa aman dan martabatnya. |
| Tidak ada, itu hanya bercanda | belum | Neracaku miring sedikit. Candaan yang membuat orang lain malu dan tertekan bukan lagi candaan. Hak korban atas rasa aman dan martabatnya terganggu. |

- **Tanggapan bersama:** *Perundungan merupakan tindakan tidak terpuji dan termasuk pelanggaran hak asasi manusia.* `[MODUL]`
- Kolom catatan opsional §2.5 tampil di bawah kartu ini, N-MUL-07, dan N-MUL-08.
- **Simpan:** — · **Lanjut:** N-MUL-07.

#### N-MUL-07 · Pemantik 2 · P0

- **Jenis:** tanya-pilih.
- **Nara:** "Apa yang akan terjadi apabila setiap orang hanya menuntut haknya tanpa melaksanakan kewajibannya?" `[MODUL]`

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Semua orang jadi lebih senang | belum | Belum tepat. Bayangkan semua orang menuntut, tetapi tidak ada yang mau menjalankan kewajiban. |
| Muncul pertikaian dan konflik | tepat | Tepat! {ingat} |
| Tidak ada bedanya | belum | Hmm, belum pas. Hak seseorang hanya terjaga bila orang lain menjalankan kewajibannya. |

- **Ingat** (pilihan kedua, bila N-BER-01 sudah selesai): "Seperti aku tadi di Beranda: kalau satu sisi terus diisi, aku miring." · **Cadangan:** "Seperti neraca: kalau satu sisi terus diisi, neraca miring."
- **Tanggapan bersama:** *Pelaksanaan hak dan kewajiban yang tidak seimbang dapat menyebabkan pertikaian, konflik, permusuhan, dan kekerasan.* `[MODUL]`
- **Lanjut:** N-MUL-08.

#### N-MUL-08 · Pemantik 3 · P0

- **Jenis:** tanya-banyak. Pilihan: Diri sendiri · Teman · Guru · Orang tua · Pemerintah · Aparat penegak hukum.
- **Nara:** "Siapa saja yang berperan agar hak setiap warga negara dapat terpenuhi?" `[MODUL]` Keterangan kecil: *Boleh pilih lebih dari satu.*

| Urutan | Jika | Tanggapan Nara |
| --- | --- | --- |
| 1 | Semua dipilih | Lengkap! Semua pihak berperan, termasuk dirimu sendiri. |
| 2 | *Diri sendiri* tidak dipilih | Jangan lupakan dirimu sendiri! *Kita sebagai warga negara dapat berpartisipasi menegakkan hak dan kewajiban dengan berusaha menaati norma dan peraturan yang berlaku dalam masyarakat.* `[MODUL]` |
| 3 | *Pemerintah* atau *Aparat penegak hukum* tidak dipilih | Pilihan bagus. Negara juga berperan, misalnya lewat lembaga dan aparat penegak hukum. Kita akan membacanya di Ruang Baca bagian 4. |
| 4 | Lainnya | Pilihan bagus. Kamu memilih {gema pilihan}. Semakin banyak pihak yang berperan, semakin mudah hak setiap orang terpenuhi. |

- **Lanjut:** N-MUL-09.

#### N-MUL-09 · Penutup stasiun · P0

- **Jenis:** tanya-pilih (tanggapan berupa tindakan).
- **Nara:** "Pemanasan selesai! Berikutnya kita amati apa yang terjadi di sekitar kita. Mau langsung ke Amati, atau membaca Ruang Baca dulu?"

| Pilihan | Tanggapan |
| --- | --- |
| Ayo, ke Amati! | Membuka `amati.html` |
| Aku mau membaca Ruang Baca dulu | Membuka `ruang-baca.html` (sesuai diferensiasi bagi siswa yang perlu pendampingan) |

### 15.4 Amati (`amati.html`)

#### N-AMT-01 · Tebak kasus 2025 · P0

- **Letak:** grafik JPPI (§3.2). Memakai *slider* yang sudah ada.
- **Jenis:** tanya-geser (0–1.000, langkah 10, nilai awal 100).
- **Nara:** "Pada 2020 tercatat 91 kasus. Menurutmu, berapa kasus pada 2025?" (teks §3.2)
- **Tanggapan:** tiga respons ambang §3.2, diucapkan Nara. Pose *seimbang* untuk tebakan sangat dekat, *berpikir* untuk yang lain.
- **Tanggapan bersama:** "Ingat, angka ini mencakup seluruh kasus kekerasan di satuan pendidikan, tidak hanya perundungan."
- **Simpan:** `tebakan2025` · **Lanjut:** N-AMT-02.

#### N-AMT-02 · Kenaikan paling tajam · P0

- **Jenis:** tanya-pilih. Pilihan: 2021 · 2022 · 2023 · 2024 · 2025.
- **Nara:** "Sekarang perhatikan batangnya. Pada tahun berapa kenaikannya paling tajam?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| 2024 | tepat | Kamu jeli! Dari 285 kasus pada 2023 menjadi 573 kasus pada 2024, sekitar dua kali lipat. |
| Pilihan lain | belum | Belum tepat. Coba bandingkan tinggi batangnya. Kenaikan paling tajam terjadi pada 2024. Jumlahnya naik dari 285 kasus menjadi 573 kasus, sekitar dua kali lipat. |

- **Lanjut:** N-AMT-03.

#### N-AMT-03 · Mengapa naik? · P1

- **Jenis:** tanya-pilih.
- **Nara:** "Menurutmu, mengapa jumlah kasus yang tercatat terus naik?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Kekerasan makin sering terjadi | pendapat | Itu kemungkinan yang masuk akal. |
| Makin banyak orang berani melapor | pendapat | Bisa jadi. Melapor adalah langkah yang berani. |
| Mungkin keduanya | pendapat | Pemikiran yang cermat. Bisa saja keduanya terjadi. |

- **Tanggapan bersama:** "Apa pun sebabnya, setiap angka berarti ada seseorang yang haknya terganggu."
- **Lanjut:** N-AMT-04.

#### N-AMT-04 · Tebakan sebelum video · P0

- **Letak:** sebelum fasad video (§3.3).
- **Jenis:** tanya-pilih.
- **Nara:** "Sebelum menonton, tebak dulu: menurutmu, apa kunci agar hak setiap orang terpenuhi?"
- **Pilihan:** (A) Setiap orang menuntut haknya · (B) Hak dan kewajiban dijalankan seimbang · (C) Cukup pemerintah yang bertanggung jawab.
- **Tanggapan** (sama untuk semua pilihan, karena dibahas di N-AMT-05): "Aku simpan tebakanmu. Tonton videonya, lalu kita cek bersama." Pose *berpikir*.
- **Simpan:** memori halaman saja (`tebakanVideo`).
- **Luring:** Nara berkata "Videonya tidak bisa diputar karena kamu sedang luring. Baca ringkasannya di bawah, lalu jawab pertanyaanku."
- **Titik jeda video (P2, bila YAN mengisi PRD K-12):** kartu N-AMT-04a dan N-AMT-04b `[DIISI-YAN]`, masing-masing satu pertanyaan pilihan beserta tanggapan, tampil di titik jeda yang ditentukan YAN. Tanpa isian YAN, video diputar utuh. **Keputusan YAN-02 (8 Des 2026):** ditunda; video diputar utuh dulu, dan kedua kartu belum dibuat.
- **Lanjut:** tombol *Aku sudah menonton* atau *Aku sudah membaca ringkasannya*, lalu N-AMT-05.

#### N-AMT-05 · Setelah video · P0

- **Jenis:** tanya-pilih, dengan pilihan yang sama seperti N-AMT-04.
- **Nara:** "Sekarang, pernyataan mana yang paling tepat?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| (B) Hak dan kewajiban dijalankan seimbang | tepat | {ingat} Hak dan kewajiban harus dijalankan seimbang. |
| (A) Setiap orang menuntut haknya | belum | Belum tepat. Kalau semua orang hanya menuntut, neraca miring. Kuncinya: hak dan kewajiban dijalankan seimbang. |
| (C) Cukup pemerintah yang bertanggung jawab | belum | Belum tepat. Pemerintah memang berperan, tetapi setiap warga negara juga punya kewajiban. Kuncinya: hak dan kewajiban dijalankan seimbang. |

- **Ingat** (pilihan B): bila tebakan sebelum menonton juga B: "Tepat, dan tebakanmu sebelum menonton juga tepat!" Bila berbeda: "Tepat! Jawabanmu berubah setelah menonton. Itu tanda kamu belajar." · **Cadangan:** "Tepat!"
- Catatan untuk YAN: pastikan pernyataan B sesuai isi video saat menulis ringkasan video (PRD K-09).
- **Lanjut:** N-AMT-06.

#### N-AMT-06 · Ide kampanye · P0

- **Letak:** rujukan Gambar 2.9 (§3.4). Gambar Buku Siswa tidak disalin.
- **Jenis:** tanya-pilih.
- **Nara:** "Di Buku Siswa hlm. 50 ada Gambar 2.9 *Kampanye Antiperundungan*. Kalau kamu membuat kampanye seperti itu, bentuk apa yang ingin kamu coba?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Poster | pendapat | Poster bisa menyampaikan pesan dengan cepat. |
| Pamflet atau tulisan | pendapat | Tulisan bisa menjelaskan lebih lengkap. |
| Video pendek | pendapat | Video pendek mudah dibagikan. Jangan lupa menjaga privasi orang lain, ya. |
| Belum tahu | pendapat | Tidak apa-apa. Kamu bisa memutuskannya nanti. |

- **Tanggapan bersama:** "Aku catat. Kita bahas lagi di stasiun Berkarya."
- **Simpan:** `ideKampanye` · **Lanjut:** N-AMT-07.

#### N-AMT-07 · Tanggapan awal: hak · P0

- **Letak:** Tanggapan awal (§3.5), *fieldset* A.
- **Jenis:** tanya-banyak (*chip* §3.5 A).
- **Nara:** "Sekarang giliran tanggapanmu. Tidak ada jawaban benar atau salah di sini." Lalu: "Menurutmu, hak siapa yang terganggu ketika kekerasan terjadi di sekolah?" Keterangan kecil: *Pilih hak yang terganggu. Boleh lebih dari satu.*
- **Tanggapan:** "Kamu memilih: {gema pilihan}. Pilihanmu akan kamu uji lagi saat menyelidiki kasus." (pendapat)
- **Simpan:** `tanggapanAwal` (hak) · **Lanjut:** N-AMT-08.

#### N-AMT-08 · Tanggapan awal: kewajiban · P0

- **Jenis:** tanya-banyak (*chip* §3.5 B).
- **Nara:** "Lalu, kewajiban apa yang diabaikan?"
- **Tanggapan:** "Kamu memilih: {gema pilihan}. Hak dan kewajiban memang selalu berpasangan." (pendapat)
- **Simpan:** `tanggapanAwal` (kewajiban) · **Lanjut:** N-AMT-09.

#### N-AMT-09 · Tanggapan awal: tulisanmu · P0

- **Jenis:** tanya-teks, opsional (tombol *Kirim jawaban* dan *Lewati*).
- **Nara:** "Terakhir, tulis tanggapanmu dalam satu atau dua kalimat. Boleh dilewati."
- **Tanggapan:** bila diisi: "Kamu menulis: "{gema}". Aku akan menanyakannya lagi di stasiun Renungkan." Bila dilewati: "Tidak apa-apa. Kamu bisa menulisnya nanti."
- **Simpan:** `tanggapanAwal` (teks) · **Lanjut:** N-AMT-10.

#### N-AMT-10 · Tebak bentuk perundungan · P1

- **Letak:** sebelum grafik PISA (§3.6). Grafik berada di potongan `amt-pisa` yang terbuka setelah tanggapan.
- **Jenis:** tanya-pilih.
- **Nara:** "Riset PISA 2018 mencatat tujuh bentuk perundungan. Coba tebak: bentuk mana yang proporsinya paling besar?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Dihina atau diolok-olok | tepat | Tepat! Dihina atau diolok-olok 20%, sama besar dengan barang dicuri dan dirusak. |
| Dipukul dan didorong | belum | Hmm, belum pas. Banyak yang menduga begitu. Dipukul dan didorong 15%. Yang terbesar adalah dihina atau diolok-olok serta barang dicuri dan dirusak, masing-masing 20%. |
| Diancam | belum | Belum tepat. Diancam justru yang terkecil, 6%. Yang terbesar adalah dihina atau diolok-olok serta barang dicuri dan dirusak, masing-masing 20%. |
| Dikucilkan | belum | Belum tepat. Dikucilkan 13%. Yang terbesar adalah dihina atau diolok-olok serta barang dicuri dan dirusak, masing-masing 20%. |

- **Buka:** `amt-pisa` (grafik dan sumber) · **Lanjut:** N-AMT-11.

#### N-AMT-11 · Membaca proporsi · P1

- **Jenis:** tanya-pilih.
- **Nara:** "Satu pertanyaan jebakan. Angka 20% itu artinya apa?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Dari semua bentuk perundungan yang tercatat, 20% berupa hinaan atau olok-olok | tepat | Kamu jeli! Kamu membaca datanya dengan cermat. |
| 20% siswa pernah dihina atau diolok-olok | belum | Neracaku miring sedikit. Ini memang mudah terkecoh. Coba jumlahkan ketujuh angkanya: hasilnya 100%. |

- **Tanggapan bersama:** *Ketujuh angka berjumlah 100% sehingga menunjukkan proporsi antarbentuk perundungan, bukan persentase peserta didik yang mengalami setiap bentuk perundungan.* `[MODUL]`
- **Lanjut:** N-AMT-12.

#### N-AMT-12 · Penutup stasiun · P0

- **Jenis:** tanya-pilih (tanggapan berupa tindakan).
- **Nara:** "Kamu sudah mengamati data, video, dan riset. Berikutnya, kelompokmu menyelidiki satu kasus. Mau langsung, atau membaca Ruang Baca dulu?"

| Pilihan | Tanggapan |
| --- | --- |
| Ke Selidiki | Membuka `selidiki.html` |
| Buka Ruang Baca dulu | Membuka `ruang-baca.html` |

### 15.5 Ruang Baca (`ruang-baca.html`, `baca-*.html`)

**Aturan baca sambil ditanya**

1. Pada kunjungan pertama, setiap bagian dibuka bertahap. Potongan teks berikutnya terbuka setelah siswa menjawab kartu sebelumnya, apa pun jawabannya.
2. Tombol **Tampilkan semua teks** selalu ada di bawah judul bagian. Tombol ini membuka semua potongan sekaligus, dan kartu tetap bisa dijawab.
3. Bila semua kartu suatu bagian sudah selesai, kunjungan berikutnya langsung menampilkan semua teks beserta tombol **Ulangi percakapan**.
4. Bila halaman dibuka dengan jangkar (misalnya `baca-ham.html#peta-pasal` dari LKPD), semua teks langsung terbuka agar siswa langsung menemukan bagian yang dicari.
5. Pembagian potongan hanya memotong teks modul di batas paragraf atau kalimat. Tidak ada kata yang diubah. Potongan yang memuat tabel rujukan ditandai *potongan panjang* dan dikecualikan dari batas kata AU-12.
6. Di akhir setiap bagian, Nara berkata: "Bagian {n} selesai! Ketuk *Tandai sudah dibaca*, lalu lanjut ke bagian berikutnya."

#### N-RBH-01 · Hub Ruang Baca · P0

- **Letak:** hub, setelah pengantar §4.0. Tidak menutup apa pun.
- **Jenis:** tanya-pilih (tanggapan berupa tindakan).
- **Nara:** "Ruang Baca punya empat bagian. Mau mulai dari mana?"
- **Ingat** (bila sudah ada bagian yang dibaca): "Kamu sudah membaca {n} dari 4 bagian. Mau lanjut ke bagian mana?" · **Cadangan:** kalimat pertama.

| Pilihan | Tanggapan |
| --- | --- |
| Empat judul bagian | Membuka halaman bagian itu |
| Nanti saja | "Baik. Ruang Baca selalu terbuka saat kamu butuh." |

#### Bagian 1 — `baca-permasalahan.html`

| Potongan | Isi (§4.1) |
| --- | --- |
| `rb1-p0` | Paragraf pembuka "Beberapa permasalahan…" |
| `rb1-pa` | Butir a |
| `rb1-pb` | Butir b |
| `rb1-pc` | Butir c |
| `rb1-pd` | Butir d |
| `rb1-tutup` | Paragraf "Permasalahan tersebut…", Kotak Fakta Terkini, dan tabel PISA (potongan panjang: memuat tabel rujukan) |
| `rb1-kartu` | Kartu Masalah (IM-10) |

**N-RB1-01 · Kapan negara terasa aman? · P0** — Letak: di bawah judul, sebelum `rb1-p0`. Jenis: tanya-pilih.
Nara: "Sebelum membaca, coba pikirkan: kapan sebuah negara terasa aman?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Saat warganya menjalankan hak dan kewajiban sesuai ketentuan | tepat | Tepat! |
| Saat warganya bebas berbuat apa saja | belum | Neracaku miring sedikit. Bebas berbuat apa saja bisa mengganggu hak orang lain. |
| Saat semua urusan diserahkan kepada polisi | belum | Belum tepat. Polisi memang penting, tetapi setiap warga juga berperan. |

Tanggapan bersama: *Kondisi negara juga akan terasa aman apabila warga negaranya melaksanakan hak dan kewajiban sesuai dengan ketentuan.* `[MODUL]` "Sekarang kita lihat masalah yang mengganggunya." · Buka: `rb1-p0`, `rb1-pa`.

**N-RB1-02 · Etika bermedia sosial · P0** — Letak: setelah butir a. Jenis: tanya-pilih.
Nara: "Menurut butir a, apa contoh pelanggaran etika berkomunikasi di media sosial?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Saling menghujat dan saling menyudutkan | tepat | Tepat! Itu terjadi ketika seseorang berekspresi tanpa menghormati hak dan martabat orang lain. |
| Membagikan informasi tugas | belum | Belum tepat. Itu justru contoh bermedia sosial yang baik. Butir a menyebut saling menghujat dan saling menyudutkan. |
| Mengunggah foto kegiatan kelas | belum | Belum tepat. Itu justru contoh bermedia sosial yang baik. Butir a menyebut saling menghujat dan saling menyudutkan. |

Buka: `rb1-pb`.

**N-RB1-03 · Contoh tindak kekerasan · P0** — Letak: setelah butir b. Jenis: tanya-banyak. Pilihan: Tawuran antarpelajar · Perundungan di sekolah · Konflik yang mengganggu keamanan · Lomba futsal antarsekolah.
Nara: "Pilih contoh tindak kekerasan yang disebut di butir b."

| Urutan | Jika | Tanggapan Nara |
| --- | --- | --- |
| 1 | Tiga contoh modul dipilih, tanpa *Lomba futsal* | Lengkap! Ketiganya mengabaikan pemenuhan hak dan kewajiban warga negara. |
| 2 | *Lomba futsal* dipilih | Lomba futsal sendiri bukan kekerasan. Namun, persaingan yang tidak sehat bisa berujung tawuran, seperti kasus di LKPD 2. Butir b menyebut tawuran antarpelajar, perundungan di sekolah, dan konflik yang mengganggu keamanan. |
| 3 | Lainnya | Hampir lengkap. Butir b menyebut tawuran antarpelajar, perundungan di sekolah, dan konflik yang mengganggu keamanan. |

Buka: `rb1-pc`.

**N-RB1-04 · Dilema sekolah yang jauh · P0** — Letak: setelah butir c. Jenis: tanya-pilih.
Nara: "Sekolah sebagian pelajar memang jauh. Bolehkah mereka mengendarai motor tanpa SIM agar tetap bisa bersekolah?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Tidak boleh, karena tetap membahayakan orang lain | tepat | Tepat. Hak atas pendidikan tidak boleh dipenuhi dengan cara yang membahayakan orang lain. |
| Boleh, karena pendidikan adalah hak | belum | Hmm, belum pas. Hak atas pendidikan memang penting. Namun, hak itu tidak boleh dipenuhi dengan cara yang membahayakan orang lain. |
| Aku masih ragu | pendapat | Wajar ragu, karena ini dilema. Yang pasti, hak atas pendidikan tidak boleh dipenuhi dengan cara yang membahayakan orang lain. |

Tanggapan bersama: "Dilema seperti ini dibahas di LKPD 3." · Buka: `rb1-pd`.

**N-RB1-05 · Hak di hutan lindung · P0** — Letak: setelah butir d. Jenis: tanya-pilih.
Nara: "Menurut butir d, hak apa yang dirugikan oleh alih fungsi hutan lindung?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Hak atas lingkungan hidup yang baik dan sehat | tepat | Tepat! Hak itu dijamin Pasal 28H ayat (1) UUD NRI Tahun 1945. |
| Hak memeluk agama | belum | Belum tepat. Kalimat terakhir butir d menyebut hak atas lingkungan hidup yang baik dan sehat. Hak itu dijamin Pasal 28H ayat (1) UUD NRI Tahun 1945. |
| Hak berserikat dan berkumpul | belum | Belum tepat. Kalimat terakhir butir d menyebut hak atas lingkungan hidup yang baik dan sehat. Hak itu dijamin Pasal 28H ayat (1) UUD NRI Tahun 1945. |

Ingat (setelah tanggapan): "Di stasiun Amati, kamu menebak {tebakan2025} kasus untuk 2025. Kotak berikut memuat angka sebenarnya." · Cadangan: "Kotak berikut memuat data yang juga ada di stasiun Amati." · Buka: `rb1-tutup`.

**N-RB1-06 · Masalah terdekat · P0** — Letak: sebelum Kartu Masalah. Jenis: tanya-pilih (empat judul kartu KM-a s.d. KM-d).
Nara: "Dari empat masalah tadi, mana yang paling dekat dengan lingkunganmu?"
Tanggapan (pendapat): "{judul kartu}. Terima kasih sudah berbagi. Masalah ini dibahas lebih dalam di LKPD {n}. Ketuk kartunya untuk membaca lagi." Bila memilih KM-b, tambahkan: "Kalau kamu atau temanmu mengalaminya, kamu bisa mencari bantuan." *(tautan Butuh bantuan?)*
Simpan: `masalahDekat` · Buka: `rb1-kartu`.

#### Bagian 2 — `baca-upaya.html`

| Potongan | Isi (§4.2) |
| --- | --- |
| `rb2-p1a` | Paragraf pertama, kalimat 1–2 (keterkaitan hak dan kewajiban; pengertian menurut Notonegoro) |
| `rb2-p1b` | Paragraf pertama, kalimat 3 ("Hak seseorang selalu disertai…") |
| `rb2-p1c` | Paragraf pertama, kalimat 4–5, dan paragraf kedua |
| `rb2-p3` | Paragraf "Sebagai seorang anak…" |
| `rb2-contoh` | Paragraf "Contoh keseimbangan…", daftar a–f, dan permainan Pasangan Seimbang (IM-11) |
| `rb2-p5` | Paragraf "Upaya menghormati hak dan kewajiban tersebut…" |

**N-RB2-01 · Apa itu hak? · P0** — Letak: di bawah judul. Jenis: tanya-pilih.
Nara: "Menurutmu, hak itu lebih dekat dengan yang mana?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Sesuatu yang semestinya kita terima atau lakukan | tepat | Tepat! Paragraf berikut memuat pengertian hak menurut Notonegoro. |
| Beban untuk memberikan sesuatu kepada pihak lain | belum | Hmm, belum pas. Itu justru pengertian kewajiban. Baca paragraf berikut untuk melihat bedanya. |
| Hadiah yang diberikan teman | belum | Belum tepat. Hak bukan pemberian sukarela. Baca pengertiannya di paragraf berikut. |

Buka: `rb2-p1a`.

**N-RB2-02 · Siapa yang menghormati hakku? · P0** — Jenis: tanya-pilih.
Nara: "Kalau kamu punya hak, siapa yang wajib menghormatinya?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Orang lain | tepat | Seimbang! Kalimat berikut menegaskannya. |
| Hanya diriku sendiri | belum | Belum tepat. Hakmu baru terjaga bila orang lain menghormatinya. Baca kalimat berikut. |
| Tidak ada | belum | Belum tepat. Hakmu baru terjaga bila orang lain menghormatinya. Baca kalimat berikut. |

Buka: `rb2-p1b`.

**N-RB2-03 · Hak tanpa batas? · P0** — Jenis: tanya-pilih.
Nara: "Kalau begitu, bolehkah kita memakai hak sebebas-bebasnya?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Tidak, ada batasnya | tepat | Tepat! Kalimat berikut menyebut pasal yang mengatur batasnya. |
| Boleh, namanya juga hak | belum | Neracaku miring sedikit. Hak kita berbatasan dengan hak orang lain. Kalimat berikut menyebut pasalnya. |
| Tergantung siapa orangnya | belum | Belum tepat. Batas itu berlaku untuk setiap orang. Kalimat berikut menyebut pasalnya. |

Buka: `rb2-p1c`.

**N-RB2-04 · Hak dan kewajibanku sebagai pelajar · P0** — Letak: sebelum `rb2-p3`. Jenis: tanya-teks (dua kolom: *Hakku* dan *Kewajibanku*), lalu tanya-pilih.
Nara: "Kamu seorang pelajar. Tulis satu hakmu dan satu kewajibanmu di sekolah."
Tanggapan pertama: "Hakmu: "{gema hak}". Kewajibanmu: "{gema kewajiban}"." · Buka: `rb2-p3`.
Lalu Nara: "Bandingkan dengan paragraf tadi. Apakah jawabanmu mirip?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Mirip | pendapat | Kamu sudah memahami hak dan kewajiban pelajar. |
| Berbeda, tapi tetap benar | pendapat | Bagus. Hak dan kewajiban pelajar memang banyak. Yang penting, keduanya berpasangan. |
| Aku ingin memperbaikinya | pendapat | Silakan perbaiki jawabanmu di atas. Begitulah cara belajar. *(kolom tetap dapat disunting)* |

Simpan: `jawabanPelajar`.

**N-RB2-05 · Pasangan hak hidup sehat · P0** — Letak: sebelum `rb2-contoh`. Jenis: tanya-pilih.
Nara: "Coba tebak: hak untuk hidup sehat diimbangi kewajiban apa?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Menjaga lingkungan, misalnya membuang sampah pada tempatnya | tepat | Tepat! Itu contoh pertama di daftar berikut. |
| Rajin berolahraga | sebagian | Itu kebiasaan baik untuk dirimu. Modul memasangkannya dengan kewajiban menjaga lingkungan, misalnya membuang sampah pada tempatnya. |
| Pergi ke dokter setiap bulan | belum | Belum tepat. Modul memasangkannya dengan kewajiban menjaga lingkungan, misalnya membuang sampah pada tempatnya. |

Buka: `rb2-contoh`. Lalu `tunggu` permainan Pasangan Seimbang selesai (umpan baliknya tetap §4.2).

**N-RB2-06 · Kewajiban terhadap jalan · P0** — Letak: setelah Pasangan Seimbang selesai, sebelum `rb2-p5`. Jenis: tanya-banyak. Pilihan: Merawatnya · Membayar pajak · Mencoret-coret pembatas jalan · Tidak ada, itu urusan pemerintah.
Nara: "Pemerintah membangun jalan untuk warga. Apa kewajiban kita?" Keterangan kecil: *Pilih semua yang tepat.*

| Urutan | Jika | Tanggapan Nara |
| --- | --- | --- |
| 1 | *Merawatnya* dan *Membayar pajak* dipilih, tanpa pilihan lain | Tepat! Kita berhak memakai jalan dan berkewajiban merawatnya. Membayar pajak juga bentuk partisipasi membangun bangsa. |
| 2 | *Tidak ada, itu urusan pemerintah* dipilih | Neracaku miring sedikit. Jalan dibangun untuk kita, jadi kita juga ikut merawatnya. |
| 3 | *Mencoret-coret pembatas jalan* dipilih | Hmm, belum pas. Mencoret-coret justru merusak fasilitas umum. |
| 4 | Lainnya | Hampir lengkap. Merawat jalan dan membayar pajak sama-sama kewajiban kita. |

Tanggapan bersama: "Baca paragraf terakhir berikut." · Buka: `rb2-p5`.

#### Bagian 3 — `baca-ham.html`

| Potongan | Isi (§4.3) |
| --- | --- |
| `rb3-p1` | Paragraf "Globalisasi…" dan paragraf kedua, kalimat 1–3 |
| `rb3-p2b` | Paragraf kedua, kalimat 4–5, dan tabel Perbandingan |
| `rb3-kutipan` | Kutipan Pasal 1 angka 1 Undang-Undang Nomor 39 Tahun 1999 |
| `rb3-p3` | Paragraf "Hak asasi harus berjalan beriringan…" |
| `rb3-peta` | Peta Pasal (IM-12) |
| `rb3-p4` | Paragraf tentang pasal di luar Bab XA dan tabelnya (potongan panjang: memuat tabel rujukan) |

**N-RB3-01 · HAM berlaku di mana? · P0** — Letak: di bawah judul. Jenis: tanya-pilih.
Nara: "Menurutmu, apakah HAM hanya berlaku di negara tertentu?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Tidak, HAM berlaku di seluruh dunia | tepat | Tepat! Paragraf berikut menyebut HAM sebagai nilai yang bersifat universal. |
| Ya, hanya di negara maju | belum | Belum tepat. Paragraf berikut memakai satu kata kunci: universal. |
| Aku belum tahu | pendapat | Tidak apa-apa. Cari kata *universal* di paragraf berikut. |

Buka: `rb3-p1`.

**N-RB3-02 · Ciri HAM di Indonesia · P0** — Jenis: tanya-pilih.
Nara: "Menurut paragraf tadi, apa ciri khas HAM di Indonesia?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Gotong royong dan musyawarah | tepat | Tepat! Bandingkan dengan demokrasi liberal pada tabel berikut. |
| Lebih mementingkan kepentingan individu | belum | Belum tepat. Itu ciri HAM dalam demokrasi liberal. Indonesia mengedepankan gotong royong dan musyawarah. |
| Kebebasan tanpa batas | belum | Neracaku miring sedikit. Kalimat berikut menjelaskan batas kebebasan individu. |

Buka: `rb3-p2b`.

**N-RB3-03 · Siapa wajib menghormati HAM? · P0** — Jenis: tanya-banyak. Pilihan: Negara · Hukum · Pemerintah · Setiap orang · Hanya orang dewasa.
Nara: "Menurutmu, siapa saja yang wajib menghormati HAM?" Keterangan kecil: *Pilih semua yang tepat.*

| Urutan | Jika | Tanggapan Nara |
| --- | --- | --- |
| 1 | Empat pilihan pertama dipilih, tanpa *Hanya orang dewasa* | Lengkap! Undang-undang berikut menyebut keempatnya. |
| 2 | *Hanya orang dewasa* dipilih | Belum tepat. HAM bukan hanya urusan orang dewasa. Setiap orang, termasuk kamu, wajib menghormatinya. |
| 3 | *Setiap orang* tidak dipilih | Hampir lengkap. Jangan lupa: setiap orang, termasuk kamu, juga wajib menghormati HAM. |
| 4 | Lainnya | Hampir lengkap. Undang-undang berikut menyebut empat pihak: negara, hukum, Pemerintah, dan setiap orang. |

Buka: `rb3-kutipan`.

**N-RB3-04 · Kewajiban asasi · P0** — Jenis: tanya-pilih.
Nara: "Kalau ada hak asasi, apakah ada juga kewajiban asasi?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Ada | tepat | Tepat! Paragraf berikut menjelaskan artinya. |
| Tidak ada | belum | Hmm, belum pas. Ternyata ada. Paragraf berikut menjelaskannya. |
| Aku belum tahu | pendapat | Ayo cari tahu di paragraf berikut. |

Buka: `rb3-p3`.

**N-RB3-05 · Tebak Pasal · P0** — Letak: sebelum Peta Pasal. Jenis: tiga tanya-pilih berurutan dalam satu kartu.

| No | Pertanyaan Nara | Pilihan | Tepat |
| --- | --- | --- | --- |
| 1 | Pasal mana yang mengatur kewajiban menghormati HAM orang lain? | 28A · 28E · 28J · 28H | 28J |
| 2 | Pasal mana yang menjamin hak atas lingkungan hidup yang baik dan sehat? | 28C · 28F · 28H · 28J | 28H |
| 3 | Pasal mana yang menjamin kebebasan mengeluarkan pendapat? | 28B · 28E · 28G · 28I | 28E |

Tanggapan per soal: tepat → penanda tepat bergiliran; belum → "Belum tepat. Jawabannya Pasal {tepat}."
Tanggapan bersama: "Kamu menebak {n} dari 3 dengan tepat. Sekarang jelajahi Peta Pasal untuk melihat semuanya." · Simpan: memori halaman saja · Buka: `rb3-peta`.

**N-RB3-06 · Pasal lain · P0** — Letak: setelah Peta Pasal (muncul dengan tombol *Lanjut* di bawah peta). Jenis: tanya-pilih.
Nara: "Apakah hak dan kewajiban warga negara hanya diatur dalam Pasal 28A sampai dengan 28J?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Tidak, ada pasal lain | tepat | Tepat! Paragraf berikut menyebut pasal-pasal lainnya. |
| Ya | belum | Neracaku miring sedikit. Ternyata masih ada pasal lain. Paragraf berikut menyebutnya. |

Buka: `rb3-p4`.

**N-RB3-07 · Pasal 31 · P0** — Letak: setelah `rb3-p4`. Jenis: tanya-pilih.
Nara: "Menurut paragraf tadi, Pasal 31 mengatur tentang apa?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Pendidikan | tepat | Tepat! Ayat (1) tentang hak mendapat pendidikan dan ayat (2) tentang kewajiban mengikuti pendidikan dasar. Satu pasal memuat hak sekaligus kewajiban. |
| Lingkungan hidup | belum | Belum tepat. Pasal 31 mengatur pendidikan. Ayat (1) tentang hak mendapat pendidikan dan ayat (2) tentang kewajiban mengikuti pendidikan dasar. |
| Pertahanan negara | belum | Belum tepat. Pasal 31 mengatur pendidikan. Ayat (1) tentang hak mendapat pendidikan dan ayat (2) tentang kewajiban mengikuti pendidikan dasar. |

#### Bagian 4 — `baca-penegakan-hukum.html`

| Potongan | Isi (§4.4) |
| --- | --- |
| `rb4-p1` | Paragraf pembuka |
| `rb4-lembaga` | Tabel lembaga dan aparat penegak hukum serta kalimat lembaga lain (potongan panjang: tabel rujukan) |
| `rb4-peradilan` | Paragraf lembaga peradilan, tabel lingkungan peradilan, dan Pohon Peradilan (IM-13) (potongan panjang: memuat tabel rujukan) |
| `rb4-siapa` | Permainan Siapa yang Menangani? (IM-14) |
| `rb4-tutup` | Kotak penutup |

**N-RB4-01 · Cukupkah ditulis saja? · P0** — Letak: di bawah judul. Jenis: tanya-pilih.
Nara: "Hak dan kewajiban sudah diatur dalam UUD NRI Tahun 1945. Menurutmu, apakah itu sudah cukup?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Belum, perlu ada yang menegakkannya | tepat | Tepat! Paragraf berikut menyebut siapa saja yang dibutuhkan. |
| Sudah cukup | belum | Neracaku miring sedikit. Aturan saja belum cukup bila tidak ditegakkan. Paragraf berikut menjelaskannya. |
| Aku belum tahu | pendapat | Ayo cari tahu di paragraf berikut. |

Buka: `rb4-p1`.

**N-RB4-02 · Siapa yang mengadili? · P0** — Jenis: tanya-pilih. Pilihan: Polisi · Jaksa · Hakim · Advokat.
Nara: "Coba tebak: siapa yang memeriksa, mengadili, dan memutus perkara di pengadilan?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Hakim | tepat | Tepat! Lihat tabel berikut untuk peran yang lain. |
| Polisi, Jaksa, atau Advokat | belum | Belum tepat. Yang mengadili adalah hakim. Bandingkan peran {pilihan} di tabel berikut. |

Buka: `rb4-lembaga`.

**N-RB4-03 · Kekuasaan kehakiman · P0** — Jenis: tanya-pilih.
Nara: "Menurutmu, siapa yang melakukan kekuasaan kehakiman di Indonesia?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Mahkamah Agung dan Mahkamah Konstitusi | tepat | Tepat! Itu tertulis dalam Pasal 24 ayat (2) UUD NRI Tahun 1945. |
| Presiden | belum | Belum tepat. Paragraf berikut menyebut pemegangnya. |
| Kepolisian | belum | Belum tepat. Kepolisian bertugas memelihara keamanan dan ketertiban masyarakat. Paragraf berikut menyebut pemegang kekuasaan kehakiman. |

Buka: `rb4-peradilan`.

**N-RB4-04 · Cabang peradilan · P0** — Letak: setelah Pohon Peradilan. Jenis: tanya-pilih. Pilihan: 2 · 3 · 4 · 5.
Nara: "Lihat Pohon Peradilan. Berapa lingkungan peradilan yang berada di bawah Mahkamah Agung?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| 4 | tepat | Tepat! Ada empat: peradilan umum, agama, militer, dan tata usaha negara. Sekarang uji dirimu dengan permainan berikut. |
| 2, 3, atau 5 | belum | Belum tepat. Hitung lagi cabangnya: peradilan umum, agama, militer, dan tata usaha negara. Jumlahnya empat. |

Buka: `rb4-siapa`, lalu `tunggu` permainan selesai.

**N-RB4-05 · Peran kita · P0** — Letak: setelah permainan, sebelum `rb4-tutup`. Jenis: tanya-pilih.
Nara: "Terakhir: setelah ada semua lembaga ini, apa peran kita sebagai warga negara?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Menghormati dan menaati peraturan serta hukum | tepat | Tepat! Kotak berikut menegaskannya. |
| Tidak ada, semua sudah diurus aparat | belum | Neracaku miring sedikit. Aparat bekerja, tetapi kita tetap wajib menaati hukum. Baca kotak berikut. |
| Menghukum sendiri orang yang bersalah | belum | Neracaku miring sedikit. Menghukum sendiri bisa melanggar hak orang lain. Memeriksa dan memutus perkara adalah tugas hakim di pengadilan. |

Buka: `rb4-tutup`.

### 15.6 Selidiki (`selidiki.html`, `kasus-1…4.html`)

#### N-SEL-01 · Kasus kelompokmu · P0

- **Letak:** `selidiki.html`, di atas empat kartu kasus. Kartu kasus tetap bisa diketuk langsung.
- **Jenis:** tanya-pilih (tanggapan berupa tindakan: membuka `kasus-n.html`).
- **Ingat:** "Di Ruang Baca, kamu memilih masalah {judul kartu} sebagai yang paling dekat dengan lingkunganmu. Masalah itu dibahas di LKPD {n}." · **Cadangan:** kalimat ini tidak ditampilkan.
- **Nara:** "Setiap kelompok mendapat satu kasus dari gurumu. Kelompokmu mendapat kasus nomor berapa?"
- **Pilihan:** LKPD 1 … LKPD 4, masing-masing dengan temanya (§5.4).

#### N-LK-01 · Peran di kelompok · P0

- **Letak:** pembuka `kasus-n.html`, tepat di bawah judul LKPD dan *chip* prinsip, di atas lipatan *Petunjuk pengerjaan*, sehingga tampil sebelum isian kelompok L0 (isian itu tetap tidak disimpan). Kartu pertama halaman, di layar pertama HP (keputusan YAN K1 dan `docs/spek/NW-08.md` P1, 12 Desember 2026).
- **Jenis:** tanya-pilih.
- **Nara:** "Selamat datang di kasus {n}: {tema}. Apa peranmu di kelompok?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Ketua | pendapat | Sebagai ketua, tugasmu memimpin diskusi, membagi tugas, dan menjaga waktu. Pastikan setiap anggota mendapat giliran berbicara. |
| Notulis | pendapat | Sebagai notulis, tugasmu menuliskan jawaban kelompok di LKPD. Tulis jawaban kalian di langkah-langkah berikut. |
| Penyaji | pendapat | Sebagai penyaji, tugasmu mempresentasikan poster dan hasil diskusi. Ikuti diskusi baik-baik, ya. |
| Pencari informasi | pendapat | Sebagai pencari informasi, tugasmu mencari bahan di Ruang Baca dan Buku Siswa. Peta Pasal adalah alat utamamu. |

- **Simpan:** `peran` · **Lanjut:** LKPD tetap di L0; kelompok mengisi isian L0 (boleh kosong) lalu menekan *Lanjut* (`docs/spek/NW-08.md` P2).

#### N-LK-02 · Setelah membaca kasus · P0

- **Letak:** L1, setelah tombol *Sudah dibaca*.
- **Jenis:** tanya-pilih.
- **Nara:** "Coba ceritakan ulang kasusnya dalam satu kalimat kepada teman sekelompokmu. Sudah?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Sudah | pendapat | Bagus! Kalian siap menganalisis. |
| Masih ada yang belum jelas | pendapat | Baca sekali lagi pelan-pelan. Bagi tugas: setiap anggota membaca satu paragraf, lalu ceritakan kembali. |

#### N-LK-03 · Menguji tanggapan awal · P0

- **Letak:** awal L2, sebelum kolom jawaban.
- **Jenis:** tanya-pilih.
- **Ingat:** "Di stasiun Amati, kamu memilih hak yang terganggu: {daftar chip hak}." · **Cadangan:** "Di stasiun Amati, kamu sudah memikirkan hak yang terganggu dalam peristiwa kekerasan."
- **Nara:** "Apakah pilihan itu cocok untuk kasus ini?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Cocok | pendapat | Bagus, jadikan titik awal jawaban kalian. |
| Sebagian cocok | pendapat | Kasus ini mungkin melibatkan hak lain juga. Pertimbangkan semua pihak yang dirugikan. |
| Tidak cocok | pendapat | Wajar, setiap kasus berbeda. Itulah gunanya menyelidiki. Cari hak lainnya di Peta Pasal 28A–28J. |

#### N-LK-04 · Memeriksa L2 · P0

- **Letak:** saat menekan *Lanjut* di L2. Jenis: `periksa`, lalu tanya-pilih.

| Urutan | Pemeriksaan | Tanggapan Nara |
| --- | --- | --- |
| 1 | Kolom hak yang terganggu kosong | Kolom hak yang terganggu masih kosong. Mau mengisinya dulu? *(Isi dulu · Lanjut saja)* |
| 2 | LKPD 3 atau 4: isian tambahan kosong | Isian {label isian tambahan} masih kosong. Mau mengisinya dulu? *(Isi dulu · Lanjut saja)* |
| 3 | Lainnya | Kalian menulis: "{gema}". Sudahkah kalian menyebut siapa pemilik hak itu? *(Sudah · Belum)* |

- Tanggapan *Sudah*: "Bagus! Lanjut ke kewajiban." · *Belum*: "Tambahkan pemilik haknya, misalnya korban atau warga."
- Kalimat kejujuran (sekali per LKPD, pada pemeriksaan pertama): "Aku hanya memeriksa kelengkapan, bukan ketepatan isi. Ketepatan dibahas bersama gurumu." (R9)

#### N-LK-05 · Memeriksa L3 · P0

- **Letak:** saat menekan *Lanjut* di L3. Jenis: `periksa`, lalu tanya-pilih.

| Urutan | Pemeriksaan | Tanggapan Nara |
| --- | --- | --- |
| 1 | Kolom kewajiban kosong | Kolom kewajiban yang diabaikan masih kosong. Mau mengisinya dulu? *(Isi dulu · Lanjut saja)* |
| 2 | Lainnya | Kalian menulis: "{gema}". Apakah kewajiban itu berpasangan dengan hak yang kalian tulis tadi? *(Ya · Belum yakin)* |

- Tanggapan *Ya*: "Seimbang! Begitulah hak dan kewajiban: selalu berpasangan." · *Belum yakin*: "Ingat: *Hak seseorang selalu disertai kewajiban orang lain untuk menghormatinya.* `[MODUL]` Kewajiban siapa yang seharusnya menjaga hak itu?"

#### N-LK-06 · Memeriksa L4 (pasal) · P0

- **Letak:** saat menekan *Lanjut* di L4. Jenis: `periksa`. Jenis pasal diambil dari `pasal.json`; pasal berjenis *keduanya* dihitung sebagai hak sekaligus kewajiban.

| Urutan | Pemeriksaan | Tanggapan Nara |
| --- | --- | --- |
| 1 | Belum ada pasal dipilih | Kalian belum memilih pasal. Buka Peta Pasal, lalu pilih pasal yang paling sesuai. *(Buka Peta Pasal · Lanjut saja)* |
| 2 | Ada pasal tanpa alasan | Pasal {daftar} belum diberi alasan. Tulis satu kalimat alasan untuk setiap pasal. |
| 3 | Belum ada pasal berjenis hak | Pertanyaan petunjuk: pasal mana yang menjamin hak pihak yang dirugikan? Lihat Pasal 28A sampai dengan 28I. |
| 4 | Belum ada pasal berjenis kewajiban | Pertanyaan petunjuk: pasal mana yang mengatur kewajiban menghormati hak orang lain? Baca lagi Pasal 28J. |
| 5 | Baru satu pasal | Satu pasal sudah bagus. Rubrik memberi nilai lebih tinggi bila kalian mengaitkan dua pasal atau lebih. Mau menambah satu? *(Tambah pasal · Cukup)* |
| 6 | Lainnya | Mantap! {n} pasal, ada yang tentang hak dan ada yang tentang kewajiban. |

- Petunjuk aturan 3 dan 4 berasal dari pertanyaan penuntun L4 (§5.7). Pemeriksaan tidak pernah menghalangi siswa melanjutkan.

#### N-LK-07 · Memeriksa L5 (dampak) · P0

- **Letak:** saat menekan *Lanjut* di L5. Jenis: `periksa`, lalu tanya-pilih.

| Urutan | Pemeriksaan | Tanggapan Nara |
| --- | --- | --- |
| 1 | Ada kolom pihak yang kosong | Dampak bagi {daftar pihak} belum diisi. *(Isi dulu · Lanjut saja)* |
| 2 | Lainnya | Semua pihak sudah kalian pikirkan. Satu pertanyaan lagi: apa yang terjadi jika masalah ini dibiarkan? *(Sudah kami bahas · Belum)* |

- Tanggapan *Sudah kami bahas*: "Bagus! Kalian memikirkan akibatnya." · *Belum*: "Ingat: *Pelaksanaan hak dan kewajiban yang tidak seimbang dapat menyebabkan pertikaian, konflik, permusuhan, dan kekerasan.* `[MODUL]` Tambahkan bila perlu."

#### N-LK-08 · Memeriksa L6 (upaya) · P0

- **Letak:** saat menekan *Lanjut* di L6, setelah syarat minimal dua upaya terpenuhi. Jenis: `periksa`, lalu tanya-pilih.

| Urutan | Pemeriksaan | Tanggapan Nara |
| --- | --- | --- |
| 1 | Ada pihak upaya (§5.4) yang belum punya upaya | Upaya untuk {daftar pihak} belum ada. Pertanyaan meminta upaya dari {semua pihak upaya}. |
| 2 | Tidak ada upaya yang dicentang *Mendukung penegakan hukum* | Belum ada upaya yang mendukung penegakan hukum. Lihat peran lembaga dan aparat di Ruang Baca bagian 4. |
| 3 | Lainnya | Lengkap! {n} upaya, semua pihak tercakup, dan ada dukungan penegakan hukum. Apakah upaya kalian adil bagi semua pihak, termasuk korban dan pelaku? *(Ya · Belum yakin)* |

- Tanggapan *Ya*: "Seimbang! Upaya yang adil menjaga hak semua orang." · *Belum yakin*: "Diskusikan sebentar: apa yang dirasakan setiap pihak jika upaya itu dijalankan?"

#### N-LK-09 · Judul poster · P0

- **Letak:** L8, setelah kolom *Judul poster* diisi dan *Lanjut* ditekan.
- **Ingat** (bila `peran` = penyaji): "Kamu penyajinya. Waktu presentasi 4 menit dan tanggapan 2 menit." · **Cadangan:** "Penyaji kelompokmu akan mempresentasikan poster ini."
- **Jenis:** tanya-pilih.
- **Nara:** "Judul postermu: "{gema}". Apakah judul itu singkat dan mengajak?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Ya | pendapat | Mantap! Ajakan yang singkat mudah diingat. |
| Perlu diperbaiki | pendapat | Coba mulai dengan kata ajakan, misalnya *Ayo* atau *Mari*. |

#### N-LK-10 · Bagian tersulit · P0

- **Letak:** L9, sebelum isian evaluasi proses.
- **Jenis:** tanya-pilih.
- **Nara:** "Dari semua langkah, bagian mana yang paling sulit bagi kelompokmu?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Menemukan hak dan kewajiban | pendapat | Terima kasih sudah jujur. Bagian itu dilatih lagi di soal 1–5 stasiun Uji. |
| Memilih pasal | pendapat | Terima kasih sudah jujur. Bagian itu dilatih lagi di soal 1–5 stasiun Uji. |
| Menjelaskan dampak | pendapat | Terima kasih sudah jujur. Bagian itu dilatih lagi di soal 1–5 stasiun Uji. |
| Merumuskan upaya | pendapat | Terima kasih sudah jujur. Bagian itu dilatih lagi di soal 6–10 stasiun Uji. |
| Bekerja sama | pendapat | Kerja sama memang butuh latihan. Coba bagi tugas sesuai peran masing-masing. |

- **Tanggapan bersama:** "Tuliskan juga di kolom kendala di bawah ini."
- **Simpan:** `bagianTersulit`.

#### N-LK-11 · Ringkasan · P0

- **Letak:** L10.
- **Jenis:** tanya-pilih (tanggapan berupa tindakan).
- **Nara:** "Kerja bagus, Detektif Kasus! Ringkasan siap dicetak atau disalin. Mau lanjut ke Uji sekarang?"

| Pilihan | Tanggapan |
| --- | --- |
| Ke Uji | Membuka `uji.html` |
| Nanti saja | "Baik. Ringkasan kalian tersimpan di perangkat ini." |

### 15.7 Uji (`uji.html`)

#### N-UJI-01 · Pembuka · P0

- **Letak (NW-09 P1):** kartu pertama di pembuka, tampil di **setiap kunjungan** (`data-setiap-kunjungan`, sama dengan N-SEL-01), jadi tombol *Ulangi percakapan* tidak muncul di Uji. Apa pun pilihannya, pita *Kuis* terbuka saat pilihan diketuk (P2).
- **Ingat:** "Di stasiun Mulai, kamu memilih {misi} sebagai misi paling menantang. Soal 1–5 melatih Misi 1, soal 6–10 melatih Misi 2." · **Cadangan:** "Soal 1–5 melatih Misi 1, soal 6–10 melatih Misi 2."
- **Jenis:** tanya-pilih.
- **Nara:** "Ada sepuluh soal, dan aku akan menanggapi setiap jawabanmu. Siap?" Keterangan latihan §6.1 tetap tampil.

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Siap! | pendapat | Ayo mulai! Baca setiap soal dengan teliti. *(kuis dimulai)* |
| Aku mau membaca ulang dulu | pendapat | Silakan. Ruang Baca selalu terbuka. Kembali ke sini kapan saja. *(tautan Ruang Baca)* |

#### N-UJI-02 · Tanggapan setiap soal · P0

- Setelah siswa memilih jawaban, pembahasan §6.2 tampil sebagai ucapan Nara, didahului penanda.
- Penanda tepat bergiliran sesuai nomor soal: "Tepat!" (1, 5, 9) · "Seimbang!" (2, 6, 10) · "Betul sekali." (3, 7) · "Kamu jeli!" (4, 8).
- Penanda belum tepat bergiliran: "Belum tepat." (1, 4, 7, 10) · "Neracaku miring sedikit." (2, 5, 8) · "Hmm, belum pas." (3, 6, 9), lalu "Jawaban yang tepat: {opsi}." dan pembahasan.

#### N-UJI-03 · Hasil · P0 (pilihan ulang: P1)

- **Letak:** halaman hasil, setelah skor dan pesan §6.3. Kartu `dalam` (NW-09): ditampilkan `<nw-kuis>` di pita *Hasil* setelah hasil percobaan lengkap, bukan oleh rantai kartu halaman.
- **Ingat:** bila `misiMenantang` = misi1 atau misi2: "Misi yang kamu anggap paling menantang adalah {misi}. Di soal misi itu, kamu menjawab {n} dari 5 dengan tepat." · **Cadangan** (keduanya, belum tahu, atau tidak ada): "Misi 1: {a} dari 5 tepat. Misi 2: {b} dari 5 tepat."
- **Jenis:** tanya-pilih (tanggapan berupa tindakan).
- **Nara** (bila ada soal yang belum tepat): "Mau mengulangi soal yang belum tepat?"

| Pilihan | Tanggapan |
| --- | --- |
| Ulangi yang belum tepat | Hanya soal yang belum tepat ditampilkan lagi. Setelah selesai: "Dari {k} soal yang tadi belum tepat, sekarang {m} kamu jawab dengan tepat. Nilai latihanmu tetap dari percobaan pertama." |
| Lihat bacaan yang disarankan | Menggulir ke daftar rekomendasi Ruang Baca |
| Lanjut ke Renungkan | Membuka `renungkan.html` |

- **Nara** (bila semua tepat): "Sempurna! Mau langsung ke Renungkan?" Pilihan: *Ke Renungkan* · *Ulangi kuis*.

### 15.8 Renungkan (`renungkan.html`)

#### N-REN-01 · Pendapatmu sekarang · P0

- **Ingat:** bila ada teks tanggapan awal: "Di stasiun Amati, kamu menulis: "{gema}"." Bila hanya ada *chip*: "Di stasiun Amati, kamu memilih hak yang terganggu: {daftar}." · **Cadangan:** "Ingat tanggapan awalmu di stasiun Amati?"
- **Jenis:** tanya-pilih.
- **Nara:** "Setelah menyelidiki kasus, apakah pendapatmu berubah?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Tidak berubah | pendapat | Berarti dugaan awalmu sudah kuat. |
| Berubah sedikit | pendapat | Itu tanda kamu belajar dari kasus dan bacaan. |
| Berubah banyak | pendapat | Hebat, kamu berani mengubah pendapat karena menemukan alasan baru. |

#### N-REN-02 · Satu kata · P0

- **Jenis:** tanya-pilih.
- **Nara:** "Kalau pelajaran hari ini dirangkum dalam satu kata, kata apa yang paling tepat?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Seimbang | tepat | Seimbang! |
| Menuntut | belum | Neracaku miring sedikit. Menuntut hak saja tidak cukup. |
| Bebas | belum | Belum tepat. Kebebasan tetap ada batasnya. |

- **Tanggapan bersama:** simpulan §7.1 `[ADAPTASI]`.

#### N-REN-03 · Teknik STOP · P1

- **Jenis:** tanya-pilih, lalu napas terpandu (§7.2), lalu tanya-pilih.
- **Nara:** "Sebelum refleksi, kita tenangkan diri dengan teknik STOP. Mau mencoba bersamaku?"
- *Mulai* → napas dimulai; piringan Nara naik saat tarik napas dan turun saat hembuskan (diam bila gerak dikurangi). *Lewati* → "Baik. Kamu bisa mencobanya kapan saja."
- Setelah tiga siklus, Nara: "Apa yang kamu rasakan sekarang?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Lebih tenang | pendapat | Senang mendengarnya. |
| Biasa saja | pendapat | Tidak apa-apa. Setiap orang berbeda. |
| Masih gelisah | pendapat | Terima kasih sudah jujur. Kalau ada yang mengganggu pikiranmu, ceritakan kepada guru atau guru BK. *(tautan Butuh bantuan?)* |

- **Simpan:** — (perasaan tidak disimpan).

#### N-REN-04 s.d. N-REN-07 · Refleksi a–d · P0

- **Letak:** bagian Refleksi 4P (§7.3). Pengantar 4P `[MODUL]` tampil sebelum N-REN-04. Satu pertanyaan per kartu.
- **Jenis:** tanya-teks (tombol *Kirim jawaban* dan *Lewati*). Pertanyaan a–d `[MODUL]` dari §7.3.

| Kartu | Pertanyaan | Tanggapan Nara bila diisi |
| --- | --- | --- |
| N-REN-04 | a. Peristiwa | Kamu menulis: "{gema}". Kenangan itu bisa menjadi pengingat yang baik. |
| N-REN-05 | b. Perasaan | Terima kasih sudah berbagi perasaanmu. *(tanpa gema)* |
| N-REN-06 | c. Pembelajaran | Kamu menulis: "{gema}". Itu bekal penting sebagai warga negara. |
| N-REN-07 | d. Penerapan | Kamu menulis: "{gema}". Rencana yang bagus. Mulailah dari langkah kecil. |

- Bila dilewati: "Tidak apa-apa. Kamu bisa mengisinya nanti."
- **Simpan:** isian a–d (sudah ada: `renungkan.a` s.d. `renungkan.d`).

#### N-REN-08 · Catatan Tempel (e) · P0

- **Ingat:** "Saat menyelidiki, kelompokmu merasa {bagianTersulit} paling sulit." · **Cadangan:** kalimat ini tidak ditampilkan. Karena disisipkan di tengah kalimat, `{bagianTersulit}` memakai label N-LK-10 berhuruf awal kecil: menemukan hak dan kewajiban · memilih pasal · menjelaskan dampak · merumuskan upaya · bekerja sama (keputusan YAN di Gerbang 1 NW-10, P9 = A; catatan masalah no. 18). Pilihan N-LK-10 di Selidiki tetap berhuruf awal besar.
- **Jenis:** tanya-teks. Pertanyaan e `[MODUL]` dari §7.3.
- **Tanggapan bila diisi:** "Kamu menulis: "{gema}". Tunjukkan catatan ini kepada gurumu, ya. Bertanya itu tanda berani." Bila dilewati: "Tidak apa-apa."
- **Simpan:** `renungkan.e` (sudah ada).

#### N-REN-09 · Rekap perjalanan · P1

- **Letak:** akhir halaman (IM-32).
- **Nara:** "Lihat perjalanan kita hari ini:" lalu daftar berikut. Baris yang datanya tidak ada tidak ditampilkan.
  1. Mulai: misi paling menantang menurutmu, {misi}.
  2. Amati: tebakanmu {tebakan2025} kasus, kenyataannya 641 kasus.
  3. Selidiki: kasus {n}, {tema}.
  4. Uji: nilai latihan {skor}.
  5. Renungkan: {jumlah} dari 4 refleksi terisi.
- **Jenis:** tanya-pilih. **Nara:** "Dari semua itu, bagian mana yang paling kamu sukai?" Pilihan: Mulai · Amati · Ruang Baca · Selidiki · Uji · Renungkan.
- **Tanggapan:** "{pilihan}! Terima kasih sudah memberitahuku. Tinggal satu langkah lagi: Berkarya."
- **Simpan:** —

### 15.9 Berkarya (`berkarya.html`)

#### N-BRK-01 · Bentuk karya · P1

- **Ingat:** bila `ideKampanye` = poster, pamflet, atau video: "Di stasiun Amati, kamu ingin mencoba {bentuk}. Masih ingin?" *(Ya · Ganti bentuk)*. · **Cadangan:** langsung bertanya "Bentuk karya apa yang ingin kamu buat?" Karena disisipkan di tengah kalimat, `{bentuk}` memakai label berhuruf awal kecil: poster · pamflet atau tulisan · video pendek (keputusan YAN di Gerbang 2 NW-10, G2-1 = A; cara yang sama dengan N-REN-08). Pilihan di Amati dan di kartu ini tetap berhuruf awal besar. *Ya* langsung menjawab pertanyaan bentuk dengan nilai `ideKampanye` (tindakan `pakai-ingatan` dengan `dari: "ingat.ideKampanye"`, NW-10 B4); *Ganti bentuk* menanyakannya.
- **Jenis:** tanya-pilih. Pilihan: Poster · Pamflet atau tulisan · Video pendek.

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Poster | pendapat | Tips: satu pesan utama, huruf besar, dan satu data pendukung. |
| Pamflet atau tulisan | pendapat | Tips: judul yang mengajak, paragraf pendek, dan sebutkan sumber datamu. |
| Video pendek | pendapat | Tips: singkat dan jelas. Jangan menampilkan wajah atau nama asli korban. |

- **Simpan:** `berkarya.bentuk` (sudah ada).

#### N-BRK-02 · Data pendukung · P1

- **Jenis:** tanya-pilih. Pilihan: BD-1 · BD-2 · BD-3 (§8.3, dengan ringkasan isinya). Label pilihan (keputusan YAN di Gerbang 1 NW-10, P8 = A; catatan masalah no. 4): **BD-1 · Kasus kekerasan di satuan pendidikan** · **BD-2 · Bentuk perundungan PISA 2018** · **BD-3 · Perundungan dan HAM**. Tanggapan Nara tidak berubah.
- **Nara:** "Data atau fakta apa yang ingin kamu pakai?"

| Pilihan | Tanggapan Nara |
| --- | --- |
| BD-1 | Pilihan tepat. Ingat: angka itu mencakup seluruh kasus kekerasan di satuan pendidikan, tidak hanya perundungan. Salin teksnya dengan tombol di kartu BD-1, lengkap dengan sumbernya. |
| BD-2 | Pilihan tepat. Ingat: angka itu proporsi antarbentuk perundungan, bukan persentase siswa. Salin teksnya dengan tombol di kartu BD-2, lengkap dengan sumbernya. |
| BD-3 | Pilihan tepat. Salin teksnya dengan tombol di kartu BD-3. |

#### N-BRK-03 · Pasal pendukung · P1

- **Jenis:** tanya-banyak. Pilihan: Pasal 28B (BD-4) · Pasal 28G (BD-5) · Pasal 28J (BD-6).
- **Nara:** "Pasal mana yang ingin kamu cantumkan?" Keterangan kecil: *Boleh lebih dari satu.*

| Urutan | Jika | Tanggapan Nara |
| --- | --- | --- |
| 1 | Pasal 28J dan minimal satu pasal hak dipilih | Seimbang! Ada pasal tentang hak dan ada pasal tentang kewajiban. |
| 2 | Hanya pasal hak dipilih | Bagus. Mau menambah Pasal 28J tentang kewajiban agar pesannya seimbang? |
| 3 | Hanya Pasal 28J dipilih | Bagus. Mau menambah pasal tentang hak korban, misalnya Pasal 28G? |

#### N-BRK-04 · Penutup perjalanan · P1

- **Letak:** setelah semua butir ceklis rencana karya dicentang.
- **Jenis:** tanya-pilih.
- **Nara:** "Rencanamu lengkap! Bagaimana neracamu sekarang?"

| Pilihan | Nilai | Tanggapan Nara |
| --- | --- | --- |
| Seimbang! | pendapat | Seimbang! Terima kasih sudah belajar bersamaku. Sampai jumpa di pelajaran berikutnya. |
| Masih belajar menyeimbangkan | pendapat | Tidak apa-apa. Menyeimbangkan hak dan kewajiban adalah latihan sepanjang hidup. Terima kasih sudah belajar bersamaku. |

### 15.10 Mode kelas (diaktifkan di Mode Guru) · P1

Mode kelas dipakai saat guru menayangkan halaman siswa di proyektor.

1. Guru membacakan pertanyaan Nara, kelas menjawab bersama (misalnya angkat tangan atau menjawab lisan), lalu guru mengetuk jawaban terbanyak. Nara menanggapi seperti biasa.
2. Kartu isian diganti ajakan "Diskusikan bersama, lalu ketuk **Ungkap**." Setelah *Ungkap*, Nara menampilkan bahan pembanding bila ada (misalnya paragraf `rb2-p3` pada N-RB2-04) atau melanjutkan.
3. N-MUL-01 tampil tanpa mencatat apa pun. N-MUL-05 tampil tanpa pilihan jawaban: Nara berkata "Renungkan dalam hati saja. Kamu tidak perlu menjawab." lalu tombol *Lanjut*. N-REN-03 tidak menanyakan perasaan.
4. Kartu `periksa` di LKPD tidak dipakai, karena LKPD dikerjakan di perangkat kelompok.
5. Tidak ada jawaban percakapan yang disimpan selama Mode kelas aktif.
