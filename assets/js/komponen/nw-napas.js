/* Neraca Warga · komponen/nw-napas.js · napas STOP terpandu (02 §7.2; IM-22; docs/spek/NW-10.md S4).
   Mulai hanya lewat mulai() atau tombolnya; Jeda/Lanjutkan tanpa aria-pressed (MWG motion); berhenti saat tab
   tersembunyi; gerak berkurang: hanya aba-aba dan hitung mundur. Memasang diri ke kartu N-REN-03 (P7 = A).
   Tempatnya sudah dipasang tepat setelah ketukan "Mulai" (sebelum titik berpikir Nara selesai), agar
   bergesernya isi di bawahnya terhitung akibat masukan pengguna (CLS ≤ 0,1); hitungan baru mulai lewat mulai(). */

import { gerakDikurangi } from "../inti/gerak.js";
import { ikon } from "../inti/ikon.js";
import { TEKS_RENUNGKAN as TEKS } from "../inti/teks-renungkan.js";

const FASE = [
  { kunci: "tarik", md: 4000 },
  { kunci: "tahan", md: 2000 },
  { kunci: "hembus", md: 6000 },
];
const SIKLUS = 3;
const SKALA_KECIL = 0.6;

class NwNapas extends HTMLElement {
  #ac = null;
  #pindah = false;
  #keadaan = "diam"; // diam · jalan · jeda · selesai
  #siklus = 0;
  #fase = 0;
  #terpakai = 0; // md yang sudah berjalan di fase ini
  #mulaiPada = 0;
  #pewaktu = 0;
  #animasi = [];

  connectedCallback() {
    this.#ac?.abort();
    this.#ac = new AbortController();
    const { signal } = this.#ac;
    this.#el("button")?.addEventListener("click", () => this.#tekan(), { signal });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && this.#keadaan === "jalan") this.#jeda();
    }, { signal });
    document.addEventListener("click", (e) => {
      const kartu = this.dataset.dalamKartu;
      const b = kartu && e.target instanceof Element ? e.target.closest('button[data-pilihan="mulai"]') : null;
      if (b?.closest("nw-tanya")?.getAttribute("kartu") === kartu) setTimeout(() => this.#pasang(), 0);
    }, { signal });
    if (!this.#pindah && !this.hasAttribute("data-terpasang")) this.#aturUlang();
  }

  disconnectedCallback() {
    this.#ac?.abort();
    this.#ac = null;
    if (!this.#pindah) this.#hentikan();
  }

  #el(pemilih) {
    return this.querySelector(pemilih);
  }

  mulai() {
    this.#pasang();
    this.#mulaiDariAwal();
  }

  // Pindah ke dalam kartu (di ujung alurnya) dan tampilkan panggung latihan tanpa mulai menghitung.
  #pasang() {
    if (this.hasAttribute("data-terpasang")) {
      this.#el(".napas-latihan").hidden = false;
      return;
    }
    const kartu = this.dataset.dalamKartu && document.querySelector(`nw-tanya[kartu="${CSS.escape(this.dataset.dalamKartu)}"]`);
    if (!kartu?.pasangKomponen) return;
    this.#pindah = true;
    kartu.pasangKomponen(this);
    this.#pindah = false;
    if (!this.#ac) this.connectedCallback();
    this.#el(".napas-latihan").hidden = false;
  }

  #tekan() {
    if (this.#keadaan === "jalan") this.#jeda();
    else if (this.#keadaan === "jeda") this.#lanjut();
    else this.#mulaiDariAwal();
  }

  #mulaiDariAwal() {
    this.#hentikan();
    this.#siklus = 0;
    this.#fase = 0;
    this.#terpakai = 0;
    this.#keadaan = "jalan";
    this.#mulaiFase();
  }

  #mulaiFase() {
    const f = FASE[this.#fase];
    this.dataset.fase = f.kunci;
    this.#el(".napas-aba").textContent = TEKS[f.kunci];
    this.#tandaiLangkah(2);
    const titik = this.querySelectorAll(".napas-siklus li");
    titik.forEach((li, i) => li.classList.toggle("kini", i === this.#siklus));
    titik.forEach((li, i) => li.classList.toggle("lewat", i < this.#siklus));
    this.#gerakkan(f);
    this.#jalankan();
  }

  // Tarik: membesar, tahan: tetap (fill forwards), hembus: mengecil; Nara naik-turun. Ukuran diam di CSS.
  #gerakkan(f) {
    if (f.kunci === "tahan") return;
    for (const a of this.#animasi) a.cancel();
    this.#animasi = [];
    const lingkaran = this.#el(".napas-lingkaran");
    if (!lingkaran || gerakDikurangi()) return;
    const tarik = f.kunci === "tarik";
    const opsi = { duration: f.md, easing: "ease-in-out", fill: "forwards" };
    this.#animasi.push(lingkaran.animate([{ scale: tarik ? SKALA_KECIL : 1 }, { scale: tarik ? 1 : SKALA_KECIL }], opsi));
    const nara = lingkaran.querySelector("nw-nara");
    if (nara) this.#animasi.push(nara.animate([{ translate: tarik ? "0 4%" : "0 -6%" }, { translate: tarik ? "0 -6%" : "0 4%" }], opsi));
  }

  #jalankan() {
    this.#mulaiPada = performance.now();
    this.#detik();
  }

  #detik() {
    clearTimeout(this.#pewaktu);
    const f = FASE[this.#fase];
    const sisa = f.md - this.#terpakai - (performance.now() - this.#mulaiPada);
    if (sisa <= 0) {
      this.#terpakai = 0;
      this.#berikut();
      return;
    }
    this.#tulisHitung(Math.ceil(sisa / 1000));
    this.#pewaktu = setTimeout(() => this.#detik(), Math.min(250, sisa));
  }

  #berikut() {
    this.#fase += 1;
    if (this.#fase >= FASE.length) {
      this.#fase = 0;
      this.#siklus += 1;
    }
    if (this.#siklus >= SIKLUS) {
      this.#selesai();
      return;
    }
    this.#mulaiFase();
  }

  #jeda() {
    clearTimeout(this.#pewaktu);
    this.#terpakai += performance.now() - this.#mulaiPada;
    for (const a of this.#animasi) a.pause();
    this.#keadaan = "jeda";
    this.dataset.keadaan = "jeda";
    this.#tulisTombol(TEKS.lanjutkan, "ikon-putar");
  }

  #lanjut() {
    for (const a of this.#animasi) a.play();
    this.#keadaan = "jalan";
    this.dataset.keadaan = "jalan";
    this.#tulisTombol(TEKS.jeda, "ikon-jeda");
    this.#jalankan();
  }

  #selesai() {
    clearTimeout(this.#pewaktu);
    this.#keadaan = "selesai";
    this.dataset.keadaan = "selesai";
    delete this.dataset.fase;
    this.#el(".napas-aba").textContent = "";
    this.#el(".napas-hitung").textContent = "";
    this.querySelectorAll(".napas-siklus li").forEach((li) => {
      li.classList.remove("kini");
      li.classList.add("lewat");
    });
    this.#tandaiLangkah(3);
    this.#tulisTombol(TEKS.mulai, "ikon-ulangi");
    this.dispatchEvent(new CustomEvent("nw:selesai", { bubbles: true }));
  }

  #hentikan() {
    clearTimeout(this.#pewaktu);
    for (const a of this.#animasi) a.cancel();
    this.#animasi = [];
  }

  #aturUlang() {
    this.#hentikan();
    this.#keadaan = "diam";
    this.dataset.keadaan = "diam";
    delete this.dataset.fase;
    const latihan = this.#el(".napas-latihan");
    if (latihan) latihan.hidden = true;
    this.#tandaiLangkah(0);
    this.querySelectorAll(".napas-siklus li").forEach((li) => li.classList.remove("kini", "lewat"));
  }

  #tulisHitung(detik) {
    this.dataset.keadaan = this.#keadaan;
    this.#el(".napas-hitung").textContent = `${TEKS.siklus(this.#siklus + 1)} · ${TEKS.detik(detik)}`;
    if (this.#keadaan === "jalan") this.#tulisTombol(TEKS.jeda, "ikon-jeda");
  }

  #tulisTombol(label, idIkon) {
    const b = this.#el("button");
    if (!b || b.textContent === label) return;
    b.replaceChildren(ikon(idIkon), document.createTextNode(label));
  }

  #tandaiLangkah(n) {
    this.querySelectorAll(".napas-langkah > li").forEach((li, i) => {
      const kini = i + 1 === n;
      li.classList.toggle("kini", kini);
      if (kini) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
    });
  }
}

if (!customElements.get("nw-napas")) customElements.define("nw-napas", NwNapas);
