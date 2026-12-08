/* Neraca Warga · inti/baca.js
   Tombol "Tandai sudah dibaca" di akhir bagian Ruang Baca (docs/spek/NW-05.md S6; catatan-masalah no. 7).
   Memanggil tandaiRuangBaca(bagian) dari progres.js; satu arah (P8). Dimuat app.js hanya bila ada
   [data-tandai-dibaca]. Fokus pindah ke status agar tidak hilang (MWG accessibility §5). */

import * as progres from "./progres.js";
import { TEKS } from "./teks.js";
import { ikon } from "./ikon.js";

function buatStatus() {
  const p = document.createElement("p");
  p.className = "status-dibaca";
  p.tabIndex = -1;
  p.append(ikon("ikon-berhasil"), document.createTextNode(TEKS.sudahDibaca));
  return p;
}

export function siapkanTandai() {
  for (const tombol of document.querySelectorAll("[data-tandai-dibaca]")) {
    const bagian = tombol.dataset.tandaiDibaca;
    if (progres.ruangBacaDibaca(bagian)) {
      tombol.replaceWith(buatStatus());
      continue;
    }
    tombol.addEventListener("click", () => {
      progres.tandaiRuangBaca(bagian);
      const status = buatStatus();
      tombol.replaceWith(status);
      status.focus();
    }, { once: true });
  }
}

siapkanTandai();
