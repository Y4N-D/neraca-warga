/* Neraca Warga · halaman/kasus.js
   Halaman LKPD kasus-1…4 (docs/spek/NW-08.md): memuat <nw-lkpd>. Stasiun Selidiki Selesai saat satu LKPD
   mencapai Ringkasan L10 (keputusan YAN K3; catatan masalah no. 6); Mode kelas tidak mengubah progres. */

import "../komponen/nw-lkpd.js";
import { modeKelas, tandaiStasiun } from "../inti/progres.js";

document.addEventListener("nw:selesai", (e) => {
  if (e.target?.localName === "nw-lkpd" && !modeKelas()) tandaiStasiun("selidiki", "selesai");
});
