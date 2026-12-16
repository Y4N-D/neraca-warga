/* Neraca Warga · komponen/nw-roda.js · roda giliran presentasi empat kelompok (01 FR-103, P2; 03 IM-27;
   docs/spek/NW-11.md R4.7). Daftar bernomor sudah ada di HTML. "Acak urutan": kartu bertukar tempat tiga kali
   (±1,2 detik, hanya translate, tanpa kedip) lalu berhenti di urutan presentasi. Simpul DOM dipindah, tidak dibuat
   ulang; fokus tetap di tombol; urutan diumumkan sekali (MWG dynamic-sort). Gerak dikurangi: langsung. Tidak disimpan. */

import { gerakDikurangi } from "../inti/gerak.js";
import { ikon } from "../inti/ikon.js";
import { umumkan } from "../inti/pengumuman.js";
import { daftarIndonesia } from "../inti/isian.js";
import { TEKS_GURU as T } from "../inti/teks-guru.js";

const PUTARAN = 3;
const LAMA = 380;

function acak(daftar) {
  const a = [...daftar];
  const angka = new Uint32Array(a.length);
  crypto.getRandomValues(angka);
  for (let i = a.length - 1; i > 0; i--) {
    const j = angka[i] % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

class NwRoda extends HTMLElement {
  #tombol = null;
  #sibuk = false;

  connectedCallback() {
    if (this.#tombol) return;
    this.#tombol = document.createElement("button");
    this.#tombol.type = "button";
    this.#tombol.className = "tombol tombol-kedua roda-acak";
    this.#tombol.append(ikon("ikon-ulangi"), Object.assign(document.createElement("span"), { textContent: T.acak }));
    this.#tombol.addEventListener("click", () => this.acak());
    const p = document.createElement("p");
    p.className = "roda-tombol";
    p.append(this.#tombol);
    this.append(p);
  }

  get #daftar() {
    return this.querySelector(".roda-daftar");
  }

  /** Menyusun kartu sesuai urutan; dengan gerak, setiap kartu bergeser dari tempat lamanya (FLIP). */
  #susun(urutan, gerak) {
    const daftar = this.#daftar;
    const awal = new Map(urutan.map((li) => [li, li.getBoundingClientRect()]));
    for (const li of urutan) daftar.append(li);
    if (!gerak) return Promise.resolve();
    const jalan = urutan.map((li) => {
      const a = awal.get(li);
      const b = li.getBoundingClientRect();
      const dx = a.left - b.left;
      const dy = a.top - b.top;
      if (!dx && !dy) return Promise.resolve();
      return li.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], {
        duration: LAMA,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      }).finished.catch(() => {});
    });
    return Promise.all(jalan);
  }

  async acak() {
    if (this.#sibuk) return;
    this.#sibuk = true;
    const kartu = [...this.#daftar.children];
    const akhir = acak(kartu);
    const gerak = !gerakDikurangi();
    this.toggleAttribute("data-berputar", gerak);
    if (gerak) {
      for (let i = 0; i < PUTARAN - 1; i++) await this.#susun(acak(kartu), true);
    }
    await this.#susun(akhir, gerak);
    this.removeAttribute("data-berputar");
    umumkan(T.urutan(daftarIndonesia(akhir.map((li) => li.textContent.trim()))));
    this.#sibuk = false;
  }
}

if (!customElements.get("nw-roda")) customElements.define("nw-roda", NwRoda);
