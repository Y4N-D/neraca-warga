/* Neraca Warga · inti/teks.js
   Satu tempat untuk teks antarmuka yang dibuat JavaScript (docs/spek/NW-04.md S10).
   - Teks bertanda 02 §12 disalin apa adanya dari docs/02-SPESIFIKASI-KONTEN.md §12 (kode H-UMUM-02).
   - Teks bertanda H-UMUM-03 s.d. H-UMUM-07 berstatus [DRAF]: belum ada di 02 dan menunggu
     keputusan YAN lewat laporan verifikasi (dicatat di docs/laporan/catatan-masalah.md).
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
  // 02 §12 · Tombol utama Beranda
  mulaiBelajar: "Mulai Belajar",
  lanjutkan: (stasiun) => `Lanjutkan: ${stasiun}`,
  // 02 §12 · Penyimpanan dan hapus data
  gagalSimpan: "Jawaban tidak dapat disimpan di perangkat ini. Salin jawabanmu agar tidak hilang.",
  dihapus: "Data di perangkat ini sudah dihapus.",
  // 02 §12 · Mode kelas
  modeKelasPita: "Mode kelas aktif: jawaban tidak disimpan.",
  matikan: "Matikan",
  modeKelasAjakan: "Diskusikan bersama, lalu ketuk",
  ungkap: "Ungkap",

  // [DRAF] H-UMUM-03 · status kartu stasiun (01 §8.3, 03 §12)
  status: Object.freeze({ belum: "Belum mulai", sedang: "Sedang", selesai: "Selesai" }),
  // [DRAF] H-UMUM-04 · kartu Ruang Baca di Beranda
  ruangBaca: (n) => `${n} dari 4 bagian sudah dibaca`,
  // [DRAF] H-UMUM-05 · judul daftar lencana Beranda
  judulLencana: "Lencanamu",
  // [DRAF] H-UMUM-06 · notifikasi lencana
  lencanaBaru: "Lencana baru:",
  tutup: "Tutup",
  wilayahNotifikasi: "Notifikasi",
  // [DRAF] H-UMUM-07 · Nara IM-02 (03 §10)
  miringHak: "Miringkan ke hak",
  miringKewajiban: "Miringkan ke kewajiban",
  hak: "Hak",
  kewajiban: "Kewajiban",
});
