/* Neraca Warga · komponen/nw-hak-kewajiban.js · permainan Hak atau Kewajiban? (docs/spek/NW-06.md S4.3; IM-04, IM-05) */

import "./nw-neraca.js";
import { ambilData } from "../inti/data.js";
import { ikon } from "../inti/ikon.js";
import { tambahPenekanan, isiTeks } from "../inti/isian.js";
import { umumkan } from "../inti/pengumuman.js";
import { gerakDikurangi, setelahAnimasi } from "../inti/gerak.js";
import { TEKS } from "../inti/teks.js";
import * as penyimpanan from "../inti/penyimpanan.js";
import { modeKelas } from "../inti/progres.js";

const JEDA_BACA = 1500;
const IKON = { kewajiban: "ikon-kewajiban", keduanya: "ikon-neraca", hak: "ikon-hak" };

function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}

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

class NwHakKewajiban extends HTMLElement {
  #data = null;
  #urutan = [];
  #ke = 0;
  #benar = 0;
  #isi = { hak: 0, kewajiban: 0 };
  #el = {};
  #pewaktu = 0;

  connectedCallback() {
    if (this.#data) return;
    ambilData("hak-kewajiban")
      .then((data) => {
        if (this.#data) return;
        this.#data = data;
        this.#bangun();
        this.mulai({ fokus: false });
      })
      .catch((galat) => console.warn(galat));
  }

  disconnectedCallback() {
    clearTimeout(this.#pewaktu);
  }

  #bangun() {
    const d = this.#data;
    const el = this.#el;
    const petunjuk = buat("p", "hk-petunjuk");
    petunjuk.dataset.asal = d.petunjuk.asal;
    tambahPenekanan(petunjuk, d.petunjuk.teks);
    el.neraca = document.createElement("nw-neraca");
    el.neraca.className = "hk-neraca";
    el.hitung = buat("p", "hk-hitung");
    el.pernyataan = buat("p", "hk-pernyataan");
    el.pernyataan.id = "hk-pernyataan";
    el.pernyataan.tabIndex = -1;
    el.tombol = buat("div", "hk-tombol");
    el.tombol.setAttribute("role", "group");
    el.tombol.setAttribute("aria-labelledby", "hk-pernyataan");
    for (const t of d.tombol) {
      const b = buat("button", `tombol hk-pilih hk-pilih-${t.jawaban}`);
      b.type = "button";
      b.dataset.jawaban = t.jawaban;
      const centang = ikon("ikon-centang");
      centang.classList.add("centang-pojok");
      b.append(ikon(IKON[t.jawaban]), buat("span", "", t.label), centang);
      b.addEventListener("click", () => this.#jawab(b));
      el.tombol.append(b);
    }
    el.umpan = buat("div", "hk-umpan");
    el.umpan.hidden = true;
    // Akhir: "Seimbang!" (H-MUL-06) selalu; kalimat, kutipan, dan tombol hanya bila kartu N-MUL-03 tidak berjalan.
    el.akhir = buat("div", "hk-akhir");
    el.akhir.hidden = true;
    const seimbang = buat("div", "hk-seimbang");
    const naraKecil = document.createElement("nw-nara");
    naraKecil.className = "hk-nara-kecil";
    naraKecil.setAttribute("pose", "seimbang");
    naraKecil.setAttribute("aria-hidden", "true");
    const tulisan = buat("p");
    tulisan.append(buat("strong", "", TEKS.seimbang));
    seimbang.append(naraKecil, tulisan);
    el.akhirSendiri = buat("div", "hk-akhir-sendiri");
    el.kalimatAkhir = buat("p");
    const kutipan = buat("blockquote", "kutipan-modul");
    const pk = buat("p", "", d.umpanBalik.kutipanAkhir.teks);
    pk.dataset.asal = d.umpanBalik.kutipanAkhir.asal;
    kutipan.append(pk);
    const tombolAkhir = buat("p", "tombol-tanya");
    const lagi = buat("button", "tombol tombol-kedua", d.tombolAkhir.mainLagi);
    lagi.type = "button";
    lagi.addEventListener("click", () => this.mulai());
    const lanjut = buat("button", "tombol tombol-utama", d.tombolAkhir.lanjut);
    lanjut.type = "button";
    lanjut.addEventListener("click", () => {
      const judul = document.getElementById("judul-tujuan");
      judul?.scrollIntoView({ behavior: gerakDikurangi() ? "auto" : "smooth", block: "start" });
      judul?.focus({ preventScroll: true });
    });
    tombolAkhir.append(lagi, lanjut);
    el.akhirSendiri.append(el.kalimatAkhir, kutipan, tombolAkhir);
    el.akhir.append(seimbang, el.akhirSendiri);
    this.replaceChildren(petunjuk, el.neraca, el.hitung, el.pernyataan, el.tombol, el.umpan, el.akhir);
  }

  /** Memulai (lagi) dengan urutan acak. Dipanggil juga oleh tombol Main lagi kartu N-MUL-03 (tindakan mulai). */
  mulai({ fokus = true } = {}) {
    if (!this.#data) return;
    clearTimeout(this.#pewaktu);
    this.#urutan = acak(this.#data.butir);
    this.#ke = 0;
    this.#benar = 0;
    this.#isi = { hak: 0, kewajiban: 0 };
    this.#el.neraca.kosongkan?.();
    this.#el.umpan.hidden = true;
    this.#el.akhir.hidden = true;
    this.#el.pernyataan.hidden = false;
    this.#el.tombol.hidden = false;
    this.#tampilkanButir();
    if (fokus) this.#el.pernyataan.focus();
  }

  #tampilkanButir() {
    const b = this.#urutan[this.#ke];
    this.#el.hitung.textContent = TEKS.penghitung(this.#ke + 1, this.#urutan.length);
    // Elemen baru setiap butir agar gerak masuk @starting-style berjalan lagi (IM-04)
    const baru = buat("p", "hk-pernyataan", b.pernyataan);
    baru.id = "hk-pernyataan";
    baru.tabIndex = -1;
    this.#el.pernyataan.replaceWith(baru);
    this.#el.pernyataan = baru;
    for (const t of this.#el.tombol.children) {
      t.classList.remove("dipilih");
      t.removeAttribute("aria-disabled");
      t.removeAttribute("aria-pressed");
    }
  }

  #jawab(tombol) {
    if (tombol.getAttribute("aria-disabled") === "true" || this.#el.akhir.hidden === false) return;
    const b = this.#urutan[this.#ke];
    const pilihan = tombol.dataset.jawaban;
    const tepat = pilihan === b.jawaban;
    if (tepat) this.#benar++;
    for (const t of this.#el.tombol.children) t.setAttribute("aria-disabled", "true");
    tombol.classList.add("dipilih");
    tombol.setAttribute("aria-pressed", "true");
    this.#el.pernyataan.dataset.arah = pilihan;
    // Umpan balik memuat pernyataan, jawaban tepat, dan dasarnya (02 §2.3).
    const label = this.#data.tombol.find((t) => t.jawaban === b.jawaban)?.label ?? b.jawaban;
    const isian = { pernyataan: b.pernyataan, jawaban: label, dasar: b.dasar };
    const kalimat = isiTeks(tepat ? this.#data.umpanBalik.benar : this.#data.umpanBalik.belum, (n) => isian[n]) ?? "";
    const p = buat("p");
    tambahPenekanan(p, kalimat);
    this.#el.umpan.className = `hk-umpan ${tepat ? "hk-umpan-tepat" : "hk-umpan-belum"}`;
    this.#el.umpan.replaceChildren(ikon(tepat ? "ikon-centang" : "ikon-info"), p);
    this.#el.umpan.hidden = false;
    umumkan(p.textContent);
    // Token ke piringan jawaban tepat; neraca miring sesaat ke sisi yang lebih berat.
    const sisi = b.jawaban === "keduanya" ? ["kewajiban", "hak"] : [b.jawaban];
    for (const s of sisi) {
      this.#isi[s]++;
      this.#el.neraca.tambahToken(s);
    }
    const { hak, kewajiban } = this.#isi;
    this.#el.neraca.miring(hak === kewajiban ? "datar" : hak > kewajiban ? "hak" : "kewajiban");
    this.#ke++;
    this.#pewaktu = setTimeout(() => this.#berikut(), JEDA_BACA);
  }

  async #berikut() {
    if (this.#ke >= this.#urutan.length) {
      this.#selesai();
      return;
    }
    const kartu = this.#el.pernyataan;
    kartu.classList.add("keluar");
    await setelahAnimasi(kartu);
    if (!this.isConnected || this.#ke >= this.#urutan.length) return;
    this.#tampilkanButir();
    umumkan(`${this.#el.hitung.textContent}. ${this.#el.pernyataan.textContent}`);
  }

  #selesai() {
    const total = this.#urutan.length;
    this.#el.neraca.seimbangkan();
    this.#el.pernyataan.hidden = true;
    this.#el.tombol.hidden = true;
    this.#el.kalimatAkhir.textContent = isiTeks(this.#data.umpanBalik.akhir, (n) => (n === "benar" ? this.#benar : null)) ?? "";
    this.#el.akhir.hidden = false;
    umumkan(`${TEKS.seimbang} ${this.#el.kalimatAkhir.textContent}`);
    if (!modeKelas()) {
      const lama = penyimpanan.baca("mulai.hakKewajiban") ?? {};
      penyimpanan.tulis("mulai.hakKewajiban", {
        terbaik: Math.max(Number(lama.terbaik) || 0, this.#benar),
        dimainkan: (Number(lama.dimainkan) || 0) + 1,
      });
    }
    // Peristiwa menyusul setelah hasil sempat diumumkan, agar pengumuman lencana dan kartu tidak menimpanya
    const benar = this.#benar;
    this.#pewaktu = setTimeout(() => {
      this.dispatchEvent(new CustomEvent("nw:selesai", { bubbles: true, detail: { benar, total } }));
    }, 600);
  }
}

if (!customElements.get("nw-hak-kewajiban")) customElements.define("nw-hak-kewajiban", NwHakKewajiban);
