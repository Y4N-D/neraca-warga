/* Neraca Warga · inti/teks-baca.js · teks kegiatan Ruang Baca, 02 §12 H-RB-08 s.d. H-RB-17 (NW-07 S8) */

export const TEKS_BACA = Object.freeze({
  // H-RB-08, H-RB-09, H-RB-10, H-RB-11 · Peta Pasal
  cariPasal: "Cari pasal",
  jumlahPasal: (n) => `${n} pasal`,
  pasalDitemukan: (n) => `${n} pasal ditemukan.`,
  pasalKosong: "Tidak ada pasal yang cocok.",
  sudahDibuka: "sudah dibuka",
  // H-RB-13 · Pasangan Seimbang
  jumlahPasangan: (n) => `${n} dari 7 pasangan seimbang`,
  sudahSeimbang: "sudah seimbang",
  // H-RB-14 s.d. H-RB-17 · Siapa yang Menangani?
  posisiSiapa: (b, n) => `Babak ${b} dari 2 · Situasi ${n} dari 5`,
  yangMenangani: (j) => `Yang menangani: ${j}.`,
  situasiBerikutnya: "Situasi berikutnya",
  lanjutBabak2: "Lanjut ke babak 2",
  lihatHasil: "Lihat hasil",
  hasilSiapa: (n) => `Kamu menjawab ${n} dari 10 situasi dengan tepat.`,
  // Sudah disetujui sebelumnya: penanda tanggapan 02 §0.4 dan tombol HK-TOMBOL (hak-kewajiban.json)
  tepat: "Tepat!",
  belumTepat: "Belum tepat.",
  mainLagi: "Main lagi",
});
