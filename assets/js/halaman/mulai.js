/* Neraca Warga · halaman/mulai.js
   Stasiun 1 Mulai (docs/spek/NW-06.md S4, S6): memuat komponen stasiun dan menandai stasiun Selesai
   saat kartu penutup N-MUL-09 selesai (P3). Mode kelas tidak mengubah progres. */

import "../komponen/nw-cek-perasaan.js";
import "../komponen/nw-hak-kewajiban.js";
import "../komponen/nw-simpan.js";
import { modeKelas, tandaiStasiun } from "../inti/progres.js";

document.addEventListener("nw:kartu-selesai", (e) => {
  if (e.detail?.kartu === "N-MUL-09" && !modeKelas()) tandaiStasiun("mulai", "selesai");
});
