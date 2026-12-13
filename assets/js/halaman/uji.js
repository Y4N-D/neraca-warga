/* Neraca Warga · halaman/uji.js
   Halaman Uji (docs/spek/NW-09.md): memuat <nw-kuis>. Stasiun Uji Selesai saat kesepuluh soal dijawab satu kali dan
   hasilnya tampil; Ulangi yang belum tepat ({ ulang: true }) dan Mode kelas tidak mengubah progres (keputusan YAN K1;
   catatan masalah no. 6). */

import "../komponen/nw-kuis.js";
import { modeKelas, tandaiStasiun } from "../inti/progres.js";

document.addEventListener("nw:selesai", (e) => {
  if (e.target?.localName === "nw-kuis" && !e.detail?.ulang && !modeKelas()) tandaiStasiun("uji", "selesai");
});
