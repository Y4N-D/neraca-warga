/* Neraca Warga · komponen/nw-timer.js · timer kelas Mode Guru (03 §10 IM-26; 01 FR-57, FR-100; docs/spek/NW-11.md).
   - Tepat waktu: menyimpan waktu berakhir (jam perangkat), bukan mengurangi angka setiap detik; dihitung ulang saat
     tab terlihat lagi, jadi tetap tepat walau peramban memperlambat pewaktu di tab tersembunyi.
   - Satu tombol Mulai → Jeda → Lanjutkan (tanpa aria-pressed, MWG motion), tombol Ulang, dan opsional
     Segmen berikutnya (atribut tombol-berikutnya; memancarkan nw:berikutnya).
   - Pengumuman hanya pada sisa 5 menit, 1 menit, dan habis (IM-26). Batang berupa <progress> asli (MWG progress).
   - Peristiwa: nw:timer (keadaan berubah, untuk disimpan) dan nw:habis. */

import { ikon } from "../inti/ikon.js";
import { umumkan } from "../inti/pengumuman.js";
import { TEKS_GURU as T } from "../inti/teks-guru.js";

const MENIT = 60_000;
const AMBANG = [5 * MENIT, MENIT];

function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}

function format(md) {
  const detik = Math.ceil(md / 1000);
  return `${String(Math.floor(detik / 60)).padStart(2, "0")}:${String(detik % 60).padStart(2, "0")}`;
}

class NwTimer extends HTMLElement {
  #ac = null;
  #el = null;
  #durasi = 0;
  #sisa = 0;
  #berakhir = 0;
  #keadaan = "siap"; // siap · jalan · jeda · habis
  #pewaktu = 0;
  #lalu = Infinity; // sisa pada tampilan sebelumnya, untuk mendeteksi ambang

  connectedCallback() {
    if (!this.#el) {
      this.#bangun();
      this.setel(Number(this.getAttribute("menit")) || 1, { diam: true });
    }
    this.#ac?.abort();
    this.#ac = new AbortController();
    document.addEventListener("visibilitychange", () => this.#tik(), { signal: this.#ac.signal });
    this.#tik();
  }

  disconnectedCallback() {
    this.#ac?.abort();
    clearTimeout(this.#pewaktu);
  }

  #bangun() {
    const label = buat("p", "timer-label");
    const teksLabel = buat("span", "", this.getAttribute("label") || T.sisaWaktu);
    teksLabel.id = `${this.id || "timer"}-${Math.random().toString(36).slice(2, 7)}`;
    label.append(ikon("ikon-timer"), teksLabel);
    const angka = buat("p", "timer-angka");
    const digit = buat("strong", "timer-digit");
    angka.append(digit);
    const batang = document.createElement("progress");
    batang.className = "timer-batang";
    batang.setAttribute("aria-labelledby", teksLabel.id);
    const habis = buat("p", "timer-habis");
    habis.append(ikon("ikon-peringatan"), buat("span", "", T.waktuHabis));
    habis.hidden = true;
    const tombol = buat("div", "timer-tombol");
    const alih = buat("button", "tombol tombol-utama timer-alih");
    alih.type = "button";
    alih.addEventListener("click", () => this.alih());
    const ulang = buat("button", "tombol tombol-kedua timer-ulang");
    ulang.type = "button";
    ulang.append(ikon("ikon-ulangi"), buat("span", "", T.ulang));
    ulang.addEventListener("click", () => this.ulang());
    tombol.append(alih, ulang);
    if (this.hasAttribute("tombol-berikutnya")) {
      const lanjut = buat("button", "tombol tombol-kedua timer-berikutnya");
      lanjut.type = "button";
      lanjut.append(ikon("ikon-berikutnya"), buat("span", "", T.segmenBerikutnya));
      lanjut.addEventListener("click", () => this.dispatchEvent(new CustomEvent("nw:berikutnya", { bubbles: true })));
      tombol.append(lanjut);
    }
    this.#el = { digit, batang, habis, alih };
    this.replaceChildren(label, angka, batang, habis, tombol);
  }

  /** Sisa waktu sekarang (md). */
  get sisa() {
    return this.#keadaan === "jalan" ? Math.max(0, this.#berakhir - Date.now()) : this.#sisa;
  }

  /** Keadaan untuk disimpan dan dipulihkan. */
  get keadaan() {
    return { menit: this.#durasi / MENIT, keadaan: this.#keadaan, berakhir: this.#keadaan === "jalan" ? this.#berakhir : null, sisa: this.sisa };
  }

  get berjalan() {
    return this.#keadaan === "jalan";
  }

  /** Durasi baru; timer berhenti di durasi penuh. */
  setel(menit, { diam = false } = {}) {
    this.#durasi = Math.max(1, Number(menit)) * MENIT;
    this.ulang({ diam });
  }

  ulang({ diam = false } = {}) {
    clearTimeout(this.#pewaktu);
    this.#keadaan = "siap";
    this.#sisa = this.#durasi;
    this.#lalu = Infinity;
    this.#tampilkan();
    if (!diam) this.#kabari();
  }

  /** Mulai, jeda, atau lanjutkan. Setelah habis: mulai lagi dari durasi penuh. */
  alih() {
    if (this.#keadaan === "jalan") {
      this.#sisa = this.sisa;
      this.#keadaan = "jeda";
      clearTimeout(this.#pewaktu);
      this.#tampilkan();
    } else {
      if (this.#keadaan === "habis") this.#sisa = this.#durasi;
      this.#berakhir = Date.now() + this.#sisa;
      this.#keadaan = "jalan";
      this.#tik();
    }
    this.#kabari();
  }

  /** Memulihkan keadaan tersimpan; waktu yang berjalan selama halaman ditutup ikut terhitung. */
  pulihkan({ menit, keadaan, berakhir, sisa } = {}) {
    if (Number(menit) > 0) this.#durasi = Number(menit) * MENIT;
    this.#lalu = Infinity;
    if (keadaan === "jalan" && Number.isFinite(berakhir)) {
      this.#berakhir = berakhir;
      this.#keadaan = "jalan";
      this.#lalu = Math.max(0, berakhir - Date.now()); // tanpa mengumumkan ambang yang terlewat selama tertutup
    } else if (["siap", "jeda", "habis"].includes(keadaan)) {
      this.#keadaan = keadaan;
      this.#sisa = keadaan === "habis" ? 0 : keadaan === "siap" ? this.#durasi : Math.min(this.#durasi, Math.max(0, Number(sisa) || 0));
    }
    this.#tik({ umumkan: false });
  }

  #kabari() {
    this.dispatchEvent(new CustomEvent("nw:timer", { bubbles: true, detail: this.keadaan }));
  }

  /** Menggambar ulang dari jam, lalu menjadwalkan batas detik berikutnya. */
  #tik({ umumkan: boleh = true } = {}) {
    clearTimeout(this.#pewaktu);
    if (!this.#el) return;
    if (this.#keadaan !== "jalan") {
      this.#tampilkan();
      return;
    }
    const sisa = this.sisa;
    if (boleh) this.#ambang(sisa);
    this.#lalu = sisa;
    if (sisa <= 0) {
      this.#keadaan = "habis";
      this.#sisa = 0;
      this.#tampilkan();
      if (boleh) umumkan(T.habis);
      this.#kabari();
      this.dispatchEvent(new CustomEvent("nw:habis", { bubbles: true }));
      return;
    }
    this.#tampilkan(sisa);
    // Tab tersembunyi: cukup satu pewaktu sampai habis; tampilan dihitung ulang saat terlihat lagi.
    const tunda = document.hidden ? sisa : (sisa % 1000 || 1000) + 15;
    this.#pewaktu = setTimeout(() => this.#tik(), tunda);
  }

  #ambang(sisa) {
    for (const a of AMBANG) {
      if (this.#durasi > a && this.#lalu > a && sisa <= a && sisa > 0) umumkan(T.sisaMenit(a / MENIT));
    }
  }

  #tampilkan(sisa = this.sisa) {
    const { digit, batang, habis, alih } = this.#el;
    const teks = format(sisa);
    digit.textContent = teks;
    batang.max = this.#durasi / 1000;
    batang.value = Math.round((this.#durasi - sisa) / 1000);
    batang.setAttribute("aria-valuetext", teks);
    this.dataset.keadaan = this.#keadaan;
    this.toggleAttribute("data-akhir", sisa > 0 && sisa <= MENIT);
    habis.hidden = this.#keadaan !== "habis";
    const [id, label] = this.#keadaan === "jalan" ? ["ikon-jeda", T.jeda] : this.#keadaan === "jeda" ? ["ikon-putar", T.lanjutkan] : ["ikon-putar", T.mulai];
    if (alih.textContent !== label) alih.replaceChildren(ikon(id), buat("span", "", label));
  }
}

if (!customElements.get("nw-timer")) customElements.define("nw-timer", NwTimer);
