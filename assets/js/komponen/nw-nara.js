/* Neraca Warga · komponen/nw-nara.js
   <nw-nara pose ukuran interaktif>: pemandu Nara (03 §2.7; docs/spek/NW-04.md S5; IM-02, IM-31).
   - nara.svg diambil SEKALI per halaman, diurai dengan DOMParser (image/svg+xml), lalu importNode.
     Tanpa innerHTML. SVG dekoratif (aria-hidden="true" sudah ada di berkas).
   - Gerak lengan hanya lewat CSS (@media prefers-reduced-motion: no-preference), dipicu atribut data-gerak.
   - Atribut interaktif: dua tombol asli di atas piringan (IM-02). */

import { TEKS } from "../inti/teks.js";
import { ikon } from "../inti/ikon.js";

let janjiSvg = null;

function muatSvg() {
  janjiSvg ??= fetch(new URL("../../gambar/nara/nara.svg", import.meta.url))
    .then((jawaban) => {
      if (!jawaban.ok) throw new Error(`nara.svg tidak dapat dimuat (status ${jawaban.status}).`);
      return jawaban.text();
    })
    .then((teks) => {
      const dok = new DOMParser().parseFromString(teks, "image/svg+xml");
      const svg = dok.documentElement;
      if (svg.localName !== "svg" || dok.getElementsByTagName("parsererror").length) {
        throw new Error("nara.svg bukan SVG yang sah.");
      }
      return svg;
    });
  return janjiSvg;
}

const POSE = ["menyapa", "bertanya", "berpikir", "seimbang", "miring", "empati"];

class NwNara extends HTMLElement {
  #sudah = false;
  #pengendali = null;

  connectedCallback() {
    if (!POSE.includes(this.getAttribute("pose"))) this.setAttribute("pose", "menyapa");
    if (!this.hasAttribute("ukuran")) this.setAttribute("ukuran", "kecil");
    if (this.#sudah) return; // connectedCallback dapat berjalan lebih dari sekali (MWG custom-elements)
    this.#sudah = true;
    muatSvg()
      .then((svg) => {
        if (!this.isConnected) return;
        if (!this.querySelector(":scope > svg")) this.prepend(document.importNode(svg, true));
        if (this.hasAttribute("interaktif") && !this.querySelector(":scope > .nara-tombol")) this.#pasangInteraktif();
        this.toggleAttribute("data-termuat", true);
      })
      .catch((galat) => console.warn(galat));
  }

  disconnectedCallback() {
    this.#pengendali?.abort();
    this.#pengendali = null;
    this.#sudah = false;
    for (const el of this.querySelectorAll(":scope > .nara-tombol, :scope > .nara-label")) el.remove();
  }

  /** Pose wajah: salah satu dari enam pose 03 §2.7. */
  set pose(nilai) {
    if (POSE.includes(nilai)) this.setAttribute("pose", nilai);
  }

  get pose() {
    return this.getAttribute("pose");
  }

  /**
   * Memulai gerak lengan (IM-31, IM-02). Tanpa efek saat gerak dikurangi (aturan CSS hanya di no-preference).
   * @param {"seimbang"|"miring"|"angguk"|"berpikir"|"hak"|"kewajiban"} jenis
   */
  gerak(jenis) {
    if (!jenis) return;
    this.removeAttribute("data-gerak");
    void this.offsetWidth; // mulai ulang animasi yang sama
    this.setAttribute("data-gerak", jenis);
    requestAnimationFrame(async () => {
      const animasi = this.getAnimations({ subtree: true });
      if (animasi.length) await Promise.allSettled(animasi.map((a) => a.finished));
      if (this.getAttribute("data-gerak") === jenis) this.removeAttribute("data-gerak");
    });
  }

  #pasangInteraktif() {
    this.#pengendali = new AbortController();
    const { signal } = this.#pengendali;
    const sisi = [
      { kunci: "kewajiban", tombol: TEKS.miringKewajiban, label: TEKS.kewajiban, ikon: "ikon-kewajiban" },
      { kunci: "hak", tombol: TEKS.miringHak, label: TEKS.hak, ikon: "ikon-hak" },
    ];
    const label = {};
    for (const s of sisi) {
      const p = document.createElement("p");
      p.className = `nara-label nara-label-${s.kunci}`;
      p.hidden = true;
      p.append(ikon(s.ikon), document.createTextNode(s.label));
      label[s.kunci] = p;
    }
    for (const s of sisi) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `nara-tombol nara-tombol-${s.kunci}`;
      const nama = document.createElement("span");
      nama.className = "visually-hidden";
      nama.textContent = s.tombol;
      b.append(nama);
      b.addEventListener("click", () => {
        this.gerak(s.kunci);
        for (const t of sisi) label[t.kunci].hidden = t.kunci !== s.kunci;
      }, { signal });
      this.append(b);
    }
    this.append(label.kewajiban, label.hak);
  }
}

if (!customElements.get("nw-nara")) customElements.define("nw-nara", NwNara);
