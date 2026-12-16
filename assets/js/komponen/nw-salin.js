/* Neraca Warga · komponen/nw-salin.js
   <nw-salin untuk="#id" label="…" nama="…">: tombol salin teks sebuah elemen (04 §6.2; 03 §5; IM-24; MWG copy-button).
   Gelembung "Disalin!" sekaligus live region, di luar tombol; tombol tidak pernah dinonaktifkan.
   Invoker Commands tidak dipakai (04 §11), jadi pendengar klik biasa. Teks dari 02 §12 (inti/teks-salin.js, NW-10 P3).
   Atribut nama (NW-10 P10): tambahan tersembunyi agar beberapa tombol "Salin" dapat dibedakan pembaca layar. */

import { ikon } from "../inti/ikon.js";
import { TEKS_SALIN as TEKS } from "../inti/teks-salin.js";

class NwSalin extends HTMLElement {
  #ac = null;
  #pewaktu = 0;

  connectedCallback() {
    if (this.#ac) return;
    this.#ac = new AbortController();
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "tombol tombol-kedua";
    tombol.append(ikon("ikon-salin"), document.createTextNode(this.getAttribute("label") ?? ""));
    const nama = this.getAttribute("nama");
    if (nama) {
      const tambahan = document.createElement("span");
      tambahan.className = "visually-hidden";
      tambahan.textContent = ` ${nama}`;
      tombol.append(tambahan);
    }
    const tip = document.createElement("span");
    tip.className = "salin-tip";
    tip.setAttribute("role", "status");
    tombol.addEventListener("click", () => this.#salin(tombol, tip), { signal: this.#ac.signal });
    this.replaceChildren(tombol, tip);
  }

  disconnectedCallback() {
    this.#ac?.abort();
    this.#ac = null;
    clearTimeout(this.#pewaktu);
  }

  async #salin(tombol, tip) {
    const sasaran = document.querySelector(this.getAttribute("untuk"));
    const teks = sasaran ? sasaran.innerText.trim() : "";
    let berhasil = false;
    try {
      await navigator.clipboard.writeText(teks);
      berhasil = true;
    } catch {
      berhasil = false;
    }
    tombol.firstChild.replaceWith(ikon(berhasil ? "ikon-centang" : "ikon-salin"));
    tip.textContent = berhasil ? TEKS.disalin : TEKS.gagalSalin;
    tip.classList.toggle("gagal", !berhasil);
    clearTimeout(this.#pewaktu);
    this.#pewaktu = setTimeout(() => {
      tombol.firstChild.replaceWith(ikon("ikon-salin"));
      tip.textContent = "";
    }, berhasil ? 2000 : 6000);
  }
}

if (!customElements.get("nw-salin")) customElements.define("nw-salin", NwSalin);
