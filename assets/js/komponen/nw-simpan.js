/* Neraca Warga · komponen/nw-simpan.js · simpan otomatis kolom bernama ke {kunci}.{name} (docs/spek/NW-06.md S4.4) */

import * as penyimpanan from "../inti/penyimpanan.js";
import { modeKelas } from "../inti/progres.js";
import { umumkan } from "../inti/pengumuman.js";
import { TEKS } from "../inti/teks.js";

const JEDA = 600;

class NwSimpan extends HTMLElement {
  #pengendali = null;
  #pewaktu = 0;
  #sudahDiumumkan = false;

  connectedCallback() {
    if (this.#pengendali) return;
    this.#pengendali = new AbortController();
    const { signal } = this.#pengendali;
    const kunci = this.getAttribute("kunci");
    if (!kunci) return;
    if (!modeKelas()) {
      const tersimpan = penyimpanan.baca(kunci);
      if (tersimpan && typeof tersimpan === "object") {
        for (const k of this.#kontrol()) if (typeof tersimpan[k.name] === "string") k.value = tersimpan[k.name];
      }
    }
    this.addEventListener("input", (e) => {
      if (!this.#milik(e.target)) return;
      clearTimeout(this.#pewaktu);
      this.#pewaktu = setTimeout(() => this.#simpan(), JEDA);
    }, { signal });
    this.addEventListener("change", (e) => {
      if (this.#milik(e.target)) this.#simpan();
    }, { signal });
    addEventListener("pagehide", () => this.#simpan(), { signal });
  }

  disconnectedCallback() {
    this.#pengendali?.abort();
    this.#pengendali = null;
    clearTimeout(this.#pewaktu);
  }

  #kontrol() {
    return [...this.querySelectorAll("textarea[name], input[name], select[name]")].filter((k) => this.#milik(k));
  }

  #milik(el) {
    return el?.name && !el.closest("nw-tanya") && !el.hasAttribute("data-jangan-simpan");
  }

  #simpan() {
    clearTimeout(this.#pewaktu);
    if (modeKelas()) return;
    const kunci = this.getAttribute("kunci");
    const nilai = {};
    for (const k of this.#kontrol()) if (k.value.trim()) nilai[k.name] = k.value;
    const lama = penyimpanan.baca(kunci);
    if (JSON.stringify(lama ?? {}) === JSON.stringify(nilai)) return;
    penyimpanan.tulis(kunci, nilai);
    const status = this.querySelector(".status-simpan");
    if (status) status.textContent = TEKS.tersimpan;
    if (!this.#sudahDiumumkan) {
      this.#sudahDiumumkan = true;
      umumkan(TEKS.tersimpan);
    }
    this.dispatchEvent(new CustomEvent("nw:tersimpan", { bubbles: true, detail: { jalur: kunci } }));
  }
}

if (!customElements.get("nw-simpan")) customElements.define("nw-simpan", NwSimpan);
