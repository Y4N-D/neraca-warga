/* Neraca Warga · komponen/nw-ceklis.js · ceklis rencana karya (02 §8.4; docs/spek/NW-10.md S5).
   Kotak centang asli; hanya jalur kunci yang ditulis (berkarya.bentuk tetap); Mode kelas tidak menyimpan.
   nw:selesai saat butir terakhir dicentang; properti lengkap dibaca modul halaman. */

import * as penyimpanan from "../inti/penyimpanan.js";
import { modeKelas } from "../inti/progres.js";
import { umumkan } from "../inti/pengumuman.js";
import { TEKS } from "../inti/teks.js";

class NwCeklis extends HTMLElement {
  #ac = null;
  #diumumkan = false;

  get #kotak() {
    return [...this.querySelectorAll('input[type="checkbox"]')];
  }

  get lengkap() {
    const k = this.#kotak;
    return k.length > 0 && k.every((c) => c.checked);
  }

  connectedCallback() {
    if (this.#ac) return;
    this.#ac = new AbortController();
    const kunci = this.getAttribute("kunci");
    if (kunci && !modeKelas()) {
      const v = penyimpanan.baca(kunci);
      if (Array.isArray(v)) this.#kotak.forEach((c, i) => { c.checked = v[i] === true; });
    }
    this.addEventListener("change", (e) => {
      if (e.target instanceof HTMLInputElement && e.target.type === "checkbox") this.#simpan();
    }, { signal: this.#ac.signal });
  }

  disconnectedCallback() {
    this.#ac?.abort();
    this.#ac = null;
  }

  #simpan() {
    const kunci = this.getAttribute("kunci");
    if (kunci && !modeKelas()) {
      penyimpanan.tulis(kunci, this.#kotak.map((c) => c.checked));
      const status = this.querySelector(".status-simpan");
      if (status) status.textContent = TEKS.tersimpan;
      if (!this.#diumumkan) {
        this.#diumumkan = true;
        umumkan(TEKS.tersimpan);
      }
      this.dispatchEvent(new CustomEvent("nw:tersimpan", { bubbles: true, detail: { jalur: kunci } }));
    }
    if (this.lengkap) this.dispatchEvent(new CustomEvent("nw:selesai", { bubbles: true }));
  }
}

if (!customElements.get("nw-ceklis")) customElements.define("nw-ceklis", NwCeklis);
