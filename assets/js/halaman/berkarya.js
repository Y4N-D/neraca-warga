/* Neraca Warga · halaman/berkarya.js (docs/spek/NW-10.md S6): ceklis lengkap → kartu N-BRK-04 dan Berkarya
   Selesai (P2), kecuali Mode kelas. Saat dimuat dengan ceklis lengkap, kartu dipicu tanpa memindah fokus/gulir. */

import "../komponen/nw-ceklis.js";
import "../komponen/nw-salin.js";
import { pemicu } from "../inti/percakapan.js";
import { modeKelas, tandaiStasiun } from "../inti/progres.js";

const PEMICU = { ceklis: "lengkap" };
const ceklis = document.querySelector("nw-ceklis");

function selesai() {
  if (!modeKelas()) tandaiStasiun("berkarya", "selesai");
}

document.addEventListener("nw:selesai", (e) => {
  if (e.target !== ceklis) return;
  pemicu(PEMICU);
  selesai();
});

/* Mesin siap = kartu pertama sudah digambar (ringkas atau aktif). */
const pertama = document.querySelector('nw-tanya[kartu="N-BRK-01"]');
function saatSiap() {
  if (!ceklis?.lengkap) return;
  selesai();
  const aktif = document.activeElement;
  const [x, y] = [scrollX, scrollY];
  pemicu(PEMICU);
  if (aktif instanceof HTMLElement && aktif !== document.body) aktif.focus({ preventScroll: true });
  else document.activeElement?.blur?.();
  scrollTo(x, y);
}
if (pertama) {
  if (pertama.childElementCount) saatSiap();
  else {
    const pengamat = new MutationObserver(() => {
      if (!pertama.childElementCount) return;
      pengamat.disconnect();
      saatSiap();
    });
    pengamat.observe(pertama, { childList: true });
  }
}
