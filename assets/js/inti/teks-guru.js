/* Neraca Warga · inti/teks-guru.js · teks antarmuka Mode Guru yang dibuat JavaScript (02 §12 H-GURU; NW-11).
   Hanya dimuat guru.html dan guru-penilaian.html. */

export const TEKS_GURU = Object.freeze({
  // H-GURU-03, H-GURU-04, H-GURU-12, H-GURU-13
  sedangBerjalan: "Sedang berjalan",
  sisaWaktu: "Sisa waktu",
  mulai: "Mulai",
  jeda: "Jeda",
  lanjutkan: "Lanjutkan",
  ulang: "Ulang",
  segmenBerikutnya: "Segmen berikutnya",
  waktuHabis: "Waktu habis",
  sisaMenit: (n) => `Sisa ${n} menit.`,
  habis: "Waktu habis.",
  // H-SEL-13 (dipakai ulang)
  selesai: "(selesai)",
  // H-GURU-17
  tangan: { kewajiban: "tangan kiri", keduanya: "kedua tangan", hak: "tangan kanan" },
  ungkap: "Ungkap jawaban",
  berikutnya: "Pernyataan berikutnya",
  jawaban: "*{pernyataan}* termasuk **{jawaban}**. {dasar}.",
  // H-GURU-19
  acak: "Acak urutan",
  urutan: (daftar) => `Urutan presentasi: ${daftar}.`,
  // H-GURU-11, H-GURU-20, H-GURU-21
  isiKolom: "Isi kelima kolom untuk melihat nilai TP.",
  keterangan: "Keterangan:",
  pengayaan: (tp) => `Pengayaan, karena kedua TP tercapai dan TP ${tp} ≥ 86`,
  tanpaRemedial: "Kedua TP tercapai. Tidak perlu remedial.",
  penjelasanUlang: (tp) => `penjelasan ulang seluruh materi TP ${tp}`,
  tutorSebaya: (tp) => `bimbingan tutor sebaya pada TP ${tp}`,
  pengayaanBelum: (tp) => `Pengayaan belum diberikan karena TP ${tp} belum tercapai.`,
  // H-GURU-22
  isiSikap: "Isi keempat kolom untuk melihat predikat.",
  rataRata: (x, p) => `Rata-rata ${x} · ${p}`,
});
