/* Neraca Warga · komponen/nw-hk-proyektor.js · ice breaking "Hak atau Kewajiban?" untuk proyektor (01 FR-101;
   docs/spek/NW-11.md R4.6). Pernyataan besar dan aturan tangan; kelas mengangkat tangan, guru mengungkap jawaban.
   Tanpa Nara (FR-D1), tanpa penyimpanan, tanpa lencana. Berkas terpisah dari nw-hak-kewajiban.js agar kode Mulai
   tidak bertambah. Satu tombol berganti Ungkap jawaban → Pernyataan berikutnya → … → Main lagi, jadi fokus tidak
   pernah hilang. */

import { ambilData } from "../inti/data.js";
import { ikon } from "../inti/ikon.js";
import { isiTeks, tambahPenekanan } from "../inti/isian.js";
import { umumkan } from "../inti/pengumuman.js";
import { TEKS } from "../inti/teks.js";
import { TEKS_GURU as T } from "../inti/teks-guru.js";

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

class NwHkProyektor extends HTMLElement {
  #data = null;
  #urutan = [];
  #ke = 0;
  #terungkap = false;
  #el = {};

  connectedCallback() {
    if (this.#data) return;
    ambilData("hak-kewajiban")
      .then((data) => {
        if (this.#data) return;
        this.#data = data;
        this.#bangun();
        this.mulai({ umumkan: false });
      })
      .catch((galat) => console.warn(galat));
  }

  #bangun() {
    const d = this.#data;
    const el = this.#el;
    const petunjuk = buat("p", "hkp-petunjuk");
    petunjuk.dataset.asal = d.petunjuk.asal;
    tambahPenekanan(petunjuk, d.petunjuk.teks);
    el.hitung = buat("p", "hkp-hitung");
    el.pernyataan = buat("p", "hkp-pernyataan");
    el.aturan = buat("ul", "hkp-aturan");
    el.aturan.setAttribute("role", "list");
    for (const t of d.tombol) {
      const li = buat("li", `hkp-tangan hkp-${t.jawaban}`);
      li.dataset.jawaban = t.jawaban;
      const tanda = ikon("ikon-centang");
      tanda.classList.add("hkp-tanda");
      li.append(ikon(IKON[t.jawaban]), buat("strong", "", t.label), buat("span", "hkp-tangan-ket", T.tangan[t.jawaban]), tanda);
      el.aturan.append(li);
    }
    el.umpan = buat("p", "hkp-umpan");
    el.umpan.hidden = true;
    el.akhir = buat("div", "hkp-akhir");
    el.akhir.hidden = true;
    const kutipan = buat("blockquote", "kutipan-modul");
    const pk = buat("p", "", d.umpanBalik.kutipanAkhir.teks);
    pk.dataset.asal = d.umpanBalik.kutipanAkhir.asal;
    kutipan.append(pk);
    el.akhir.append(buat("p", "hkp-seimbang", TEKS.seimbang), kutipan);
    el.tombol = buat("button", "tombol tombol-utama hkp-tombol");
    el.tombol.type = "button";
    el.tombol.addEventListener("click", () => this.#tekan());
    const baris = buat("p", "hkp-baris-tombol");
    baris.append(el.tombol);
    this.replaceChildren(petunjuk, el.hitung, el.pernyataan, el.aturan, el.umpan, el.akhir, baris);
  }

  #label(teks, id) {
    this.#el.tombol.replaceChildren(ikon(id), buat("span", "", teks));
  }

  mulai({ umumkan: boleh = true } = {}) {
    if (!this.#data) return;
    this.#urutan = acak(this.#data.butir);
    this.#ke = 0;
    this.#el.akhir.hidden = true;
    this.#el.pernyataan.hidden = false;
    this.#el.aturan.hidden = false;
    this.#tampilkan(boleh);
  }

  #tampilkan(boleh = true) {
    const b = this.#urutan[this.#ke];
    this.#terungkap = false;
    this.#el.hitung.textContent = TEKS.penghitung(this.#ke + 1, this.#urutan.length);
    this.#el.pernyataan.textContent = b.pernyataan;
    this.#el.pernyataan.classList.remove("hkp-masuk");
    void this.#el.pernyataan.offsetWidth;
    this.#el.pernyataan.classList.add("hkp-masuk");
    for (const li of this.#el.aturan.children) li.classList.remove("tepat");
    this.#el.umpan.hidden = true;
    this.#label(T.ungkap, "ikon-buka");
    if (boleh) umumkan(`${this.#el.hitung.textContent}. ${b.pernyataan}`);
  }

  #tekan() {
    if (!this.#el.akhir.hidden) {
      this.mulai();
      return;
    }
    if (!this.#terungkap) {
      this.#ungkap();
      return;
    }
    this.#ke++;
    if (this.#ke >= this.#urutan.length) this.#selesai();
    else this.#tampilkan();
  }

  #ungkap() {
    const b = this.#urutan[this.#ke];
    this.#terungkap = true;
    const label = this.#data.tombol.find((t) => t.jawaban === b.jawaban)?.label ?? b.jawaban;
    for (const li of this.#el.aturan.children) li.classList.toggle("tepat", li.dataset.jawaban === b.jawaban);
    const kalimat = isiTeks(T.jawaban, (n) => ({ pernyataan: b.pernyataan, jawaban: label, dasar: b.dasar })[n]) ?? "";
    this.#el.umpan.replaceChildren(ikon(IKON[b.jawaban]));
    const isi = buat("span");
    tambahPenekanan(isi, kalimat);
    this.#el.umpan.append(isi);
    this.#el.umpan.dataset.jawaban = b.jawaban;
    this.#el.umpan.hidden = false;
    umumkan(isi.textContent);
    this.#label(T.berikutnya, "ikon-berikutnya");
  }

  #selesai() {
    this.#el.pernyataan.hidden = true;
    this.#el.aturan.hidden = true;
    this.#el.umpan.hidden = true;
    this.#el.akhir.hidden = false;
    this.#el.hitung.textContent = TEKS.penghitung(this.#urutan.length, this.#urutan.length);
    this.#label(this.#data.tombolAkhir.mainLagi, "ikon-ulangi");
    umumkan(`${TEKS.seimbang} ${this.#data.umpanBalik.kutipanAkhir.teks}`);
  }
}

if (!customElements.get("nw-hk-proyektor")) customElements.define("nw-hk-proyektor", NwHkProyektor);
