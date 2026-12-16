/* Neraca Warga · komponen/nw-alur-guru.js · daftar tujuh segmen dan panel segmen aktif (02 §10.1; FR-100, FR-102;
   docs/spek/NW-11.md R4.4). Daftar dan panel sudah ada di HTML (terbaca tanpa JavaScript); komponen ini menjadikan
   setiap nama segmen tombol pilih, menandai segmen aktif (aria-current="step") dan yang sudah lewat, serta hanya
   menampilkan panel aktif. Memancarkan nw:segmen {id, menit, indeks}; timer diatur halaman/guru.js. */

import { ikon } from "../inti/ikon.js";
import { TEKS_GURU as T } from "../inti/teks-guru.js";

function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}

class NwAlurGuru extends HTMLElement {
  #segmen = [];
  #indeks = 0;
  #siap = false;

  connectedCallback() {
    if (this.#siap) return;
    this.#siap = true;
    this.#segmen = [...this.querySelectorAll("li.segmen")].map((li, i) => {
      const nama = li.querySelector(".segmen-nama");
      const tombol = buat("button", "segmen-pilih");
      tombol.type = "button";
      tombol.append(buat("span", "", nama.textContent));
      const tandaSelesai = buat("span", "visually-hidden tanda-selesai", ` ${T.selesai}`);
      tombol.append(tandaSelesai);
      tombol.addEventListener("click", () => this.pilih(i, { sumber: "pilih" }));
      nama.replaceWith(tombol);
      tombol.classList.add("segmen-nama");
      const centang = ikon("ikon-centang");
      centang.classList.add("segmen-centang");
      li.prepend(centang);
      const status = buat("span", "segmen-status", T.sedangBerjalan);
      li.querySelector(".segmen-prinsip").append(status);
      return {
        li,
        id: li.dataset.segmen,
        menit: Number(li.dataset.menit),
        panel: document.querySelector(`.panel-segmen[data-panel="${li.dataset.segmen}"]`),
      };
    });
    this.closest("main")?.querySelector(".daftar-panel")?.setAttribute("data-siap", "");
    this.pilih(0, { kabar: false });
  }

  get aktif() {
    const s = this.#segmen[this.#indeks];
    return s ? { id: s.id, menit: s.menit, indeks: this.#indeks } : null;
  }

  get jumlah() {
    return this.#segmen.length;
  }

  /** Memilih segmen (indeks atau id). kabar: false untuk pemulihan tanpa mengatur ulang timer. */
  pilih(siapa, { kabar = true, sumber = "" } = {}) {
    const i = typeof siapa === "number" ? siapa : this.#segmen.findIndex((s) => s.id === siapa);
    if (i < 0 || i >= this.#segmen.length) return false;
    const berubah = i !== this.#indeks;
    this.#indeks = i;
    const ruas = this.querySelectorAll(".garis-alur .ruas");
    this.#segmen.forEach((s, n) => {
      s.li.classList.toggle("kini", n === i);
      s.li.classList.toggle("selesai", n < i);
      if (n === i) s.li.setAttribute("aria-current", "step");
      else s.li.removeAttribute("aria-current");
      ruas[n]?.classList.toggle("kini", n === i);
      ruas[n]?.classList.toggle("selesai", n < i);
      if (s.panel) {
        s.panel.hidden = n !== i;
        if (n === i && berubah) {
          s.panel.classList.remove("panel-masuk");
          void s.panel.offsetWidth;
          s.panel.classList.add("panel-masuk");
        }
      }
    });
    if (kabar) {
      this.dispatchEvent(new CustomEvent("nw:segmen", { bubbles: true, detail: { ...this.aktif, sumber } }));
    }
    return true;
  }

  berikutnya() {
    return this.pilih(this.#indeks + 1, { sumber: "berikutnya" });
  }

  sebelumnya() {
    return this.pilih(this.#indeks - 1, { sumber: "sebelumnya" });
  }
}

if (!customElements.get("nw-alur-guru")) customElements.define("nw-alur-guru", NwAlurGuru);
