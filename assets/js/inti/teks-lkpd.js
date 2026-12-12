/* Neraca Warga · inti/teks-lkpd.js
   Teks antarmuka LKPD (02 §12 H-SEL-04 s.d. H-SEL-18; 02 §5). Dipisah dari teks.js agar hanya dimuat
   halaman LKPD (anggaran 04 §13, docs/spek/NW-08.md). Ucapan Nara tidak pernah ditulis di sini. */

export const TEKS_LKPD = Object.freeze({
  // 02 §12 · Salin berhasil/gagal (<nw-salin>). Bila Berkarya atau Renungkan memakai <nw-salin> (NW-10),
  // kedua teks ini dipindah ke berkas teks bersama.
  disalin: "Disalin!",
  gagalSalin: "Gagal menyalin. Tekan lama teksnya untuk menyalin manual.",
  // H-SEL-04
  langkahKe: (n) => `Langkah ${n} dari 11`,
  // H-SEL-05, H-SEL-06
  catatanL0: "Isian ini hanya untuk lembar cetak dan tidak disimpan di perangkat.",
  kelompok: "Kelompok",
  kelas: "Kelas",
  anggota: "Nama anggota dan perannya",
  // H-SEL-07, 02 §5.7
  butuhPetunjuk: "Butuh petunjuk?",
  petunjukKe: (n) => `Petunjuk ${n}/3`,
  // H-SEL-08, H-SEL-13
  bacaanTerkait: "Bacaan terkait di Ruang Baca",
  daftarLangkah: "Langkah LKPD",
  selesai: " (selesai)",
  pratinjauLembar: "Pratinjau lembar cetak",
  // H-SEL-09, H-SEL-15, H-SEL-16
  pilihPasal: "Pilih pasal, lalu tulis alasan singkat untuk setiap pasal",
  alasan: (pasal) => `Alasan memilih ${pasal}`,
  pokokPasal: (pasal) => `Pokok pengaturan ${pasal}`,
  // H-SEL-10, H-SEL-17, H-SEL-18; 02 §5.6 L6
  hitungUpaya: (n) => `${n} upaya · minimal 2`,
  upayaTerpenuhi: (n) => `${n} upaya · minimal terpenuhi`,
  upayaKe: (n) => `Upaya ${n}`,
  tambahUpaya: "Tambah upaya",
  siapaPelaku: "Siapa yang melakukan?",
  penegakanHukum: "Mendukung penegakan hukum",
  upayaKosong: (n) => `Upaya ${n} masih kosong. Tulis minimal dua upaya.`,
  // H-SEL-14
  dampakBagi: (pihak) => `Dampak bagi ${pihak}`,
  // H-SEL-11
  kepalaLembar: (n, kelompok) => `Neraca Warga · LKPD ${n} · Kelompok ${kelompok || "…"}`,
  // 02 §5.6, §5.8
  sudahDibaca: "Sudah dibaca",
  kembaliKe: (n) => `Kembali ke langkah ${n}`,
  sebelumnya: "Sebelumnya",
  cetak: "Cetak/Simpan PDF",
  salinTeks: "Salin teks",
});
