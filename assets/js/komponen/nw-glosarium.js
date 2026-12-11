/* Neraca Warga · komponen/nw-glosarium.js
   Pencarian glosarium (docs/spek/NW-05.md S5; 01 FR-90). Daftar 19 istilah sudah ada di HTML (P5);
   komponen ini hanya menambahkan <search> dan menyaring butir. Jumlah hasil diumumkan lewat
   #pengumuman dengan debounce (MWG accessibility §8, html: <search>). GT-03 S4.3: bila atribut tempat-cari
   menunjuk elemen yang ada (di pembuka pola C), kolom cari dan baris hasil dipasang di sana. */

import { TEKS } from "../inti/teks.js";
import { umumkan } from "../inti/pengumuman.js";
import { ikon } from "../inti/ikon.js";

const JEDA_UMUMKAN = 500;

class NwGlosarium extends HTMLElement {
  #pengendali = null;
  #pewaktu = 0;
  #kolom = null;
  #hasil = null;
  #tersembunyiCetak = [];

  connectedCallback() {
    if (this.#pengendali) return;
    this.#pengendali = new AbortController();
    const { signal } = this.#pengendali;
    const daftar = this.querySelector("dl");
    if (!daftar) return;

    const tempat = document.getElementById(this.getAttribute("tempat-cari") ?? "");
    const wadahCari = tempat ?? this;
    if (!wadahCari.querySelector(".cari-glosarium")) {
      const cari = document.createElement("search");
      cari.className = "cari-glosarium";
      const label = document.createElement("label");
      label.htmlFor = "cari-istilah";
      label.textContent = TEKS.cariIstilah;
      const kolom = document.createElement("input");
      kolom.type = "search";
      kolom.id = "cari-istilah";
      kolom.autocomplete = "off";
      kolom.spellcheck = false;
      const hasil = document.createElement("p");
      hasil.className = "hasil-cari";
      hasil.setAttribute("aria-hidden", "true");
      hasil.hidden = true;
      // Kolom berikon kaca pembesar (dekoratif), sama dengan contoh pola C (GT-03 S4.3)
      const bingkai = document.createElement("span");
      bingkai.className = "kolom-cari";
      bingkai.append(ikon("ikon-cari"), kolom);
      cari.append(label, bingkai);
      if (tempat) tempat.append(cari, hasil);
      else daftar.before(cari, hasil);
    }
    this.#kolom = wadahCari.querySelector("#cari-istilah");
    this.#hasil = wadahCari.querySelector(".hasil-cari");

    this.#kolom.addEventListener("input", () => this.#saring({ umumkan: true }), { signal });
    window.addEventListener("hashchange", () => this.#keJangkar(), { signal });
    window.addEventListener("beforeprint", () => {
      this.#tersembunyiCetak = [...this.#butir()].filter((b) => b.hidden);
      for (const b of this.#tersembunyiCetak) b.hidden = false;
    }, { signal });
    window.addEventListener("afterprint", () => {
      for (const b of this.#tersembunyiCetak) b.hidden = true;
      this.#tersembunyiCetak = [];
    }, { signal });
    this.#keJangkar();
  }

  disconnectedCallback() {
    this.#pengendali?.abort();
    this.#pengendali = null;
    clearTimeout(this.#pewaktu);
  }

  #butir() {
    return this.querySelectorAll(".glosarium-butir");
  }

  #saring({ umumkan: beriTahu = false } = {}) {
    const kunci = this.#kolom.value.trim().toLocaleLowerCase("id");
    let n = 0;
    for (const b of this.#butir()) {
      const nama = (b.querySelector("dt")?.textContent ?? "").toLocaleLowerCase("id");
      const cocok = kunci === "" || nama.includes(kunci);
      b.hidden = !cocok;
      if (cocok) n++;
    }
    clearTimeout(this.#pewaktu);
    if (kunci === "") {
      this.#hasil.hidden = true;
      this.#hasil.textContent = "";
      return;
    }
    const teks = n === 0 ? TEKS.hasilKosong : TEKS.hasilCari(n);
    this.#hasil.textContent = teks;
    this.#hasil.hidden = false;
    if (beriTahu) this.#pewaktu = setTimeout(() => umumkan(teks), JEDA_UMUMKAN);
  }

  /** Jangkar #id: bila butirnya sedang tersaring, pencarian dikosongkan dulu (S5). */
  #keJangkar() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const target = document.getElementById(id);
    if (!target || !this.contains(target) || !target.hidden) return;
    this.#kolom.value = "";
    this.#saring();
    target.scrollIntoView();
  }
}

if (!customElements.get("nw-glosarium")) customElements.define("nw-glosarium", NwGlosarium);
