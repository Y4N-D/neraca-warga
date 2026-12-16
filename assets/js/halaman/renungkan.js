/* Neraca Warga · halaman/renungkan.js (docs/spek/NW-10.md S6): lembar refleksi untuk Salin dan Cetak (P6),
   Renungkan Selesai saat refleksi a–d terisi (P2), kecuali Mode kelas. */

import "../komponen/nw-napas.js";
import "../komponen/nw-salin.js";
import * as penyimpanan from "../inti/penyimpanan.js";
import { modeKelas, tandaiStasiun } from "../inti/progres.js";

const lembar = document.getElementById("lembar-refleksi");

function refleksi() {
  const r = penyimpanan.baca("renungkan");
  return r && typeof r === "object" && !Array.isArray(r) ? r : {};
}

function perbarui() {
  const r = refleksi();
  for (const dd of lembar?.querySelectorAll("[data-jawaban]") ?? []) {
    const v = r[dd.dataset.jawaban];
    dd.textContent = typeof v === "string" ? v.trim() : "";
  }
  const lengkap = ["a", "b", "c", "d"].every((k) => typeof r[k] === "string" && r[k].trim() !== "");
  if (lengkap && !modeKelas()) tandaiStasiun("renungkan", "selesai");
}

const cetak = document.querySelector("[data-cetak]");
if (cetak) {
  cetak.hidden = false;
  cetak.addEventListener("click", () => {
    perbarui();
    window.print();
  });
}
addEventListener("beforeprint", perbarui);
for (const jenis of ["nw:kartu-selesai", "nw:tersimpan", "nw:percakapan-diulang"]) document.addEventListener(jenis, perbarui);
perbarui();
