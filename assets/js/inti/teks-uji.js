/* Neraca Warga · inti/teks-uji.js
   Teks antarmuka Uji yang dibuat JavaScript (02 §12 H-UJI-05, H-UJI-09). Teks tetap lain ada di uji.html.
   Dipisah dari teks.js agar hanya dimuat uji.html (anggaran 04 §13, docs/spek/NW-09.md). */

export const TEKS_UJI = Object.freeze({
  // H-UJI-05 (pengumuman hasil)
  nilai: (n) => `Nilai latihan ${n} dari 100.`,
  // H-UJI-09
  tepat: " (jawabanmu, tepat)",
  belum: " (jawabanmu, belum tepat)",
  kunci: " (jawaban yang tepat)",
  bagian: (n, judul) => `Bagian ${n} — ${judul}`,
});
