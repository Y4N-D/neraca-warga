/* Neraca Warga · inti/teks.js
   Satu tempat untuk teks antarmuka yang dibuat JavaScript (docs/spek/NW-04.md S10).
   - Teks bertanda 02 §12 disalin apa adanya dari docs/02-SPESIFIKASI-KONTEN.md §12 (kode H-UMUM-02).
   - Teks H-UMUM-03 s.d. H-UMUM-07 tertulis di 02 §12 (disetujui YAN 8 Des 2026).
   - Teks H-RB-04 s.d. H-RB-07 (NW-05) tertulis di 02 §12 (disetujui YAN 11 Des 2026, GT-03 P2).
   - Teks H-MUL-05 dan H-MUL-06 (NW-06) tertulis di 02 §12 (disetujui YAN 12 Des 2026, NW-06 P2).
   Ucapan Nara, label pilihan, dan nama lencana TIDAK pernah ditulis di sini; semuanya dari naskah/data. */

export const TEKS = Object.freeze({
  // 02 §12 · Percakapan: label bagi pembaca layar
  labelNara: "Nara: ",
  labelJawaban: "Jawabanmu: ",
  // 02 §12 · Percakapan: tombol
  kirimJawaban: "Kirim jawaban",
  lewati: "Lewati",
  lanjut: "Lanjut",
  // 02 §12 · Ruang Baca: buka semua potongan
  tampilkanSemua: "Tampilkan semua teks",
  // 02 §12 · Ulangi percakapan
  ulangi: "Ulangi percakapan",
  ulangiTanya: "Mulai lagi percakapan di halaman ini?",
  ulangiAkibat: "Jawaban isianmu tetap tersimpan.",
  batal: "Batal",
  mulaiLagi: "Mulai lagi",
  // 02 §12 · Pratinjau naskah draf
  draf: "Draf",
  // 02 §12 H-BER-05 · tombol jeda gerakan halaman depan (GT-01 R5.4)
  jedaGerakan: "Jeda gerakan",
  lanjutkanGerakan: "Lanjutkan gerakan",
  // 02 §12 · Penyimpanan dan hapus data
  gagalSimpan: "Jawaban tidak dapat disimpan di perangkat ini. Salin jawabanmu agar tidak hilang.",
  dihapus: "Data di perangkat ini sudah dihapus.",
  // 02 §12 · Mode kelas
  modeKelasPita: "Mode kelas aktif: jawaban tidak disimpan.",
  matikan: "Matikan",
  modeKelasAjakan: "Diskusikan bersama, lalu ketuk",
  ungkap: "Ungkap",

  // 02 §12 H-UMUM-03 · status kartu stasiun (01 §8.3, 03 §12)
  status: Object.freeze({ belum: "Belum mulai", sedang: "Sedang", selesai: "Selesai" }),
  // 02 §12 H-UMUM-04 · kartu Ruang Baca di Beranda
  ruangBaca: (n) => `${n} dari 4 bagian sudah dibaca`,
  // 02 §12 H-UMUM-05 · judul daftar lencana Beranda
  judulLencana: "Lencanamu",
  // 02 §12 H-UMUM-06 · notifikasi lencana
  lencanaBaru: "Lencana baru:",
  tutup: "Tutup",
  wilayahNotifikasi: "Notifikasi",
  // 02 §12 H-UMUM-07 · Nara IM-02 (03 §10)
  miringHak: "Miringkan ke hak",
  miringKewajiban: "Miringkan ke kewajiban",
  hak: "Hak",
  kewajiban: "Kewajiban",

  // 02 §12 H-RB-04 · tombol dan status Ruang Baca (01 FR-40, FR-45; 02 §15.5 aturan 6)
  tandaiDibaca: "Tandai sudah dibaca",
  sudahDibaca: "Sudah dibaca",
  // 02 §12 H-RB-05 · pencarian glosarium
  cariIstilah: "Cari istilah",
  hasilCari: (n) => `${n} istilah ditemukan.`,
  hasilKosong: "Tidak ada istilah yang cocok.",
  // 02 §12 H-RB-06 · definisi istilah ("Tutup" sama dengan H-UMUM-06)
  lihatGlosarium: "Lihat di Glosarium",
  // 02 §12 H-RB-07 · judul dan nama wilayah pita navigasi bagian
  wilayahBagian: "Bagian Ruang Baca",

  // 02 §12 · Simpan otomatis dan fitur butuh JavaScript (dipakai komponen stasiun, NW-06)
  tersimpan: "Tersimpan di perangkat ini",
  // 02 §12 H-MUL-05 · penghitung permainan Hak atau Kewajiban? (NW-06)
  penghitung: (n, total) => `${n}/${total}`,
  // 02 §12 H-MUL-06 · tulisan di bawah neraca saat permainan selesai (NW-06, IM-05)
  seimbang: "Seimbang!",
});
