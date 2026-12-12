/* Neraca Warga · halaman/amati.js
   Stasiun 2 Amati (docs/spek/NW-06.md S4, S6): memuat komponen stasiun dan menandai stasiun Selesai
   saat kartu penutup N-AMT-12 selesai (P3). Mode kelas tidak mengubah progres. */

import "../komponen/nw-grafik-tebak.js";
import "../komponen/nw-video.js";
import { modeKelas, tandaiStasiun } from "../inti/progres.js";

document.addEventListener("nw:kartu-selesai", (e) => {
  if (e.detail?.kartu === "N-AMT-12" && !modeKelas()) tandaiStasiun("amati", "selesai");
});
