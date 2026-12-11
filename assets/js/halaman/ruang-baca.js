/* Neraca Warga · halaman/ruang-baca.js
   Hub Ruang Baca (docs/spek/NW-05.md S2.1): status "Sudah dibaca" per bagian dan
   "{n} dari 4 bagian sudah dibaca" (H-UMUM-04). Teks dinamis diisi JavaScript, sehingga hub tanpa
   JavaScript tetap utuh dan teks statis tidak bertambah (AU-12). GT-03 S4.1: di kartu bagian pola C status
   masuk ke kaki kartu (ikon centang seperti contoh), dan ringkasan diberi ikon Ruang Baca. */

import * as progres from "../inti/progres.js";
import { TEKS } from "../inti/teks.js";
import { ikon } from "../inti/ikon.js";

const KUNCI = {
  "baca-permasalahan.html": "permasalahan",
  "baca-upaya.html": "upaya",
  "baca-ham.html": "ham",
  "baca-penegakan-hukum.html": "penegakanHukum",
};

function perbarui() {
  for (const a of document.querySelectorAll(".hub-bagian li > a")) {
    const kunci = KUNCI[a.getAttribute("href")];
    const li = a.closest("li");
    if (!kunci || !li) continue;
    const kaki = a.querySelector(".kartu-kaki");
    let status = li.querySelector(".status-dibaca");
    if (progres.ruangBacaDibaca(kunci)) {
      if (!status) {
        status = document.createElement("span");
        status.className = "status-dibaca";
        status.append(ikon(kaki ? "ikon-centang" : "ikon-berhasil"), document.createTextNode(TEKS.sudahDibaca));
        (kaki ?? li).append(status);
      }
    } else {
      status?.remove();
    }
  }
  const ringkasan = document.querySelector("[data-ringkasan-baca]");
  if (ringkasan) {
    const n = progres.jumlahRuangBaca();
    const teks = document.createElement("span");
    teks.textContent = TEKS.ruangBaca(n);
    ringkasan.replaceChildren(ikon("ikon-ruang-baca"), teks);
    ringkasan.hidden = n === 0;
  }
}

perbarui();
document.addEventListener("nw:progres-berubah", perbarui);
window.addEventListener("pageshow", (e) => {
  if (e.persisted) perbarui();
});
