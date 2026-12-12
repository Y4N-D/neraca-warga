/* Neraca Warga · komponen/nw-grafik-tebak.js · grafik Tebak dulu! di atas HTML yang sudah lengkap (docs/spek/NW-06.md S4.5; IM-06) */

class NwGrafikTebak extends HTMLElement {
  #pengendali = null;
  #el = {};

  connectedCallback() {
    if (this.#pengendali) return;
    this.#pengendali = new AbortController();
    const { signal } = this.#pengendali;
    const el = this.#el;
    el.geser = this.querySelector("input[type='range']");
    el.tombol = this.querySelector("[data-ungkap]");
    el.nilai = this.querySelector(".tebak-nilai strong");
    el.garis = this.querySelector(".garis-tebakan");
    el.batang = this.querySelector(".batang:last-child");
    el.angka = el.batang?.querySelector(".batang-nilai");
    if (!el.geser || !el.tombol || !el.batang) return;
    el.asli = el.angka?.textContent ?? "";
    el.geser.addEventListener("input", () => this.#tampilkanTebakan(Number(el.geser.value)), { signal });
    el.tombol.addEventListener("click", () => this.#ungkap(), { signal });
    if (this.dataset.keadaan !== "terungkap") this.siapkanTanya();
  }

  disconnectedCallback() {
    this.#pengendali?.abort();
    this.#pengendali = null;
  }

  #label(n) {
    return (this.getAttribute("label-nilai") ?? "{n}").replace("{n}", String(n));
  }

  #tampilkanTebakan(n) {
    const el = this.#el;
    el.geser.setAttribute("aria-valuetext", this.#label(n));
    if (el.nilai) el.nilai.textContent = String(n);
    this.style.setProperty("--tebakan", String(n));
    const label = el.garis?.querySelector("span");
    if (label) label.textContent = this.#label(n);
  }

  /** NW-06 S5.2: kembali ke keadaan bertanya. */
  siapkanTanya() {
    const el = this.#el;
    if (!el.geser) return;
    this.dataset.keadaan = "tanya";
    el.geser.disabled = false;
    el.tombol.removeAttribute("aria-disabled");
    if (el.angka) el.angka.textContent = "?";
    this.#tampilkanTebakan(Number(el.geser.value));
  }

  /** NW-06 S5.2: kunjungan ulang, langsung terungkap dengan tebakan lama. */
  pulihkan(n) {
    if (!this.#el.geser || !Number.isFinite(Number(n))) return;
    this.#el.geser.value = String(n);
    this.#tampilkanTebakan(Number(n));
    this.#kunci();
  }

  #kunci() {
    const el = this.#el;
    el.geser.disabled = true;
    el.tombol.setAttribute("aria-disabled", "true");
    if (el.angka) el.angka.textContent = el.asli;
    this.dataset.keadaan = "terungkap";
  }

  #ungkap() {
    if (this.dataset.keadaan !== "tanya") return;
    const n = Number(this.#el.geser.value);
    this.#kunci();
    this.dispatchEvent(new CustomEvent("nw:terungkap", { bubbles: true, detail: { tebakan: n } }));
  }
}

if (!customElements.get("nw-grafik-tebak")) customElements.define("nw-grafik-tebak", NwGrafikTebak);
