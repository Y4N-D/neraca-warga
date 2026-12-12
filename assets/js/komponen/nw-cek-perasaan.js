/* Neraca Warga · komponen/nw-cek-perasaan.js · enam wajah sebagai grup radio asli; pilihan tidak pernah disimpan
   (docs/spek/NW-06.md S4.1; IM-03; UJ-M1) */

import { ambilData } from "../inti/data.js";
import { ikon } from "../inti/ikon.js";

const IKON = ["ikon-wajah-senang", "ikon-wajah-biasa", "ikon-wajah-lelah", "ikon-wajah-cemas", "ikon-wajah-sedih", "ikon-wajah-kesal"];

class NwCekPerasaan extends HTMLElement {
  #sudah = false;
  #dipancarkan = false;

  connectedCallback() {
    if (this.#sudah) return;
    this.#sudah = true;
    ambilData("perasaan")
      .then((data) => this.#bangun(data))
      .catch((galat) => {
        this.#sudah = false;
        console.warn(galat);
      });
  }

  #bangun(data) {
    const grup = document.createElement("fieldset");
    grup.className = "pilihan-wajah";
    const legenda = document.createElement("legend");
    legenda.className = "visually-hidden";
    legenda.textContent = data.pertanyaan;
    grup.append(legenda);
    data.pilihan.forEach((p, i) => {
      const label = document.createElement("label");
      label.className = "wajah";
      const masukan = document.createElement("input");
      masukan.type = "radio";
      masukan.name = "perasaan";
      masukan.value = p.id;
      masukan.className = "visually-hidden";
      const centang = ikon("ikon-centang");
      centang.classList.add("centang-pojok");
      const teks = document.createElement("span");
      teks.textContent = p.label;
      label.append(masukan, ikon(IKON[i] ?? IKON[1]), teks, centang);
      grup.append(label);
    });
    grup.addEventListener("change", (e) => {
      for (const l of grup.querySelectorAll(".wajah")) l.classList.toggle("dipilih", l.contains(e.target));
      if (this.#dipancarkan) return;
      this.#dipancarkan = true;
      this.dispatchEvent(new CustomEvent("nw:dipilih", { bubbles: true, detail: { id: e.target.value } }));
    });
    this.replaceChildren(grup);
  }

  /** NW-06 S5.2: kembali ke keadaan bertanya (Ulangi percakapan, kunjungan berikutnya). */
  siapkanTanya() {
    this.#dipancarkan = false;
    for (const m of this.querySelectorAll("input")) m.checked = false;
    for (const l of this.querySelectorAll(".wajah")) l.classList.remove("dipilih");
  }
}

if (!customElements.get("nw-cek-perasaan")) customElements.define("nw-cek-perasaan", NwCekPerasaan);
