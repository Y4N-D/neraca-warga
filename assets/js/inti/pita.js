/* Neraca Warga · inti/pita.js
   Pita pesan non-modal di awal <main> (docs/spek/NW-04.md S9.3): tidak merebut fokus,
   teksnya diumumkan sekali lewat #pengumuman. Satu pita per jenis per halaman. */

import { umumkan } from "./pengumuman.js";
import { ikon } from "./ikon.js";

/**
 * @param {string} jenis  penanda unik, misalnya "penyimpanan"
 * @param {string} teks
 * @param {{ ikon?: string, tombol?: { label: string, aksi: () => void } }} [pilihan]
 * @returns {HTMLElement|null}
 */
export function tampilkanPita(jenis, teks, { ikon: idIkon = "ikon-info", tombol } = {}) {
  const main = document.querySelector("main");
  if (!main) return null;
  const ada = main.querySelector(`:scope > .pita[data-pita="${jenis}"]`);
  if (ada) return ada;

  const pita = document.createElement("div");
  pita.className = "pita";
  pita.dataset.pita = jenis;
  const isi = document.createElement("p");
  isi.textContent = teks;
  pita.append(ikon(idIkon), isi);
  if (tombol) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tombol tombol-kedua";
    b.textContent = tombol.label;
    b.addEventListener("click", tombol.aksi);
    pita.append(b);
  }
  main.prepend(pita);
  umumkan(teks);
  return pita;
}
