/* Neraca Warga · komponen/nw-pasangan.js · Pasangan Seimbang (docs/spek/NW-07.md S4.1; IM-11) */

import { ambilData } from "../inti/data.js";
import { ikon } from "../inti/ikon.js";
import { tambahPenekanan } from "../inti/isian.js";
import { umumkan } from "../inti/pengumuman.js";
import { TEKS_BACA } from "../inti/teks-baca.js";
import * as penyimpanan from "../inti/penyimpanan.js";
import { modeKelas } from "../inti/progres.js";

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

class NwPasangan extends HTMLElement {
  #data = null;
  #el = {};
  #terpilih = null;
  #keliru = new Map();
  #petunjukUntuk = null;
  #selesai = 0;
  #pewaktu = 0;

  connectedCallback() {
    if (this.#data) return;
    ambilData("pasangan")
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
    const judul = buat("h2", "judul-kegiatan");
    judul.id = "judul-pasangan";
    judul.append(ikon("ikon-neraca"), document.createTextNode("Pasangan Seimbang"));
    const petunjuk = buat("p", "petunjuk-kegiatan");
    tambahPenekanan(petunjuk, d.petunjuk.teks);
    const kepala = buat("div", "ps-kepala");
    el.nara = document.createElement("nw-nara");
    el.nara.setAttribute("pose", "seimbang");
    el.nara.setAttribute("aria-hidden", "true");
    el.hitung = buat("p", "ps-hitung");
    kepala.append(el.nara, el.hitung);
    el.selesai = buat("ul", "ps-selesai");
    el.selesai.setAttribute("role", "list");
    el.umpan = buat("div", "umpan-kegiatan");
    el.umpan.hidden = true;
    el.kolom = buat("div", "ps-kolom");
    el.kelompok = {};
    for (const sisi of ["kewajiban", "hak"]) {
      const g = buat("div", `ps-kelompok ps-kelompok-${sisi}`);
      g.setAttribute("role", "group");
      g.setAttribute("aria-labelledby", `ps-judul-${sisi}`);
      const j = buat("p", "ps-judul");
      j.id = `ps-judul-${sisi}`;
      j.append(ikon(`ikon-${sisi}`), document.createTextNode(sisi === "hak" ? "Hak" : "Kewajiban"));
      g.append(j);
      el.kelompok[sisi] = g;
      el.kolom.append(g);
    }
    el.akhir = buat("div", "ps-akhir");
    el.akhir.hidden = true;
    const lagi = buat("button", "tombol tombol-kedua");
    lagi.type = "button";
    lagi.append(ikon("ikon-ulangi"), document.createTextNode(TEKS_BACA.mainLagi));
    lagi.addEventListener("click", () => this.mulai());
    el.akhir.append(lagi);
    this.replaceChildren(judul, petunjuk, kepala, el.selesai, el.umpan, el.kolom, el.akhir);
  }

  #kartu(sisi, p) {
    const b = buat("button", "tombol ps-kartu", sisi === "hak" ? p.hak : p.kewajiban);
    b.type = "button";
    b.dataset.id = p.id;
    b.dataset.sisi = sisi;
    b.setAttribute("aria-pressed", "false");
    const centang = ikon("ikon-centang");
    centang.classList.add("centang-pojok");
    b.append(centang);
    b.addEventListener("click", () => this.#pilih(b));
    return b;
  }

  /** Memulai (lagi): kewajiban diacak, hak berurutan PS-1 s.d. PS-7. */
  mulai({ fokus = true } = {}) {
    if (!this.#data) return;
    clearTimeout(this.#pewaktu);
    const el = this.#el;
    const p = this.#data.pasangan;
    this.#terpilih = null;
    this.#keliru.clear();
    this.#petunjukUntuk = null;
    this.#selesai = 0;
    el.selesai.replaceChildren();
    el.umpan.hidden = true;
    el.akhir.hidden = true;
    el.kolom.hidden = false;
    el.kelompok.kewajiban.replaceChildren(el.kelompok.kewajiban.firstChild, ...acak(p).map((x) => this.#kartu("kewajiban", x)));
    el.kelompok.hak.replaceChildren(el.kelompok.hak.firstChild, ...p.map((x) => this.#kartu("hak", x)));
    el.nara.setAttribute("pose", "seimbang");
    el.hitung.textContent = TEKS_BACA.jumlahPasangan(0);
    if (fokus) el.kelompok.hak.querySelector(".ps-kartu")?.focus();
  }

  #pilih(b) {
    const lama = this.#terpilih;
    if (lama === b) {
      b.setAttribute("aria-pressed", "false");
      this.#terpilih = null;
      return;
    }
    if (!lama || lama.dataset.sisi === b.dataset.sisi) {
      lama?.setAttribute("aria-pressed", "false");
      b.setAttribute("aria-pressed", "true");
      this.#terpilih = b;
      return;
    }
    const hak = b.dataset.sisi === "hak" ? b : lama;
    if (lama.dataset.id === b.dataset.id) this.#tepat(lama, b, hak);
    else this.#belum(lama, b, hak);
  }

  #tepat(lama, b, hak) {
    const el = this.#el;
    const p = this.#data.pasangan.find((x) => x.id === hak.dataset.id);
    const li = buat("li", "ps-pasangan");
    li.append(
      buat("span", "visually-hidden", `${TEKS_BACA.sudahSeimbang}: `),
      buat("span", "ps-sisi-kewajiban", p.kewajiban),
      ikon("ikon-neraca"),
      buat("span", "ps-sisi-hak", p.hak),
    );
    el.selesai.append(li);
    lama.remove();
    b.remove();
    this.#terpilih = null;
    this.#selesai++;
    if (this.#petunjukUntuk === p.id) this.#petunjukUntuk = null;
    el.hitung.textContent = TEKS_BACA.jumlahPasangan(this.#selesai);
    el.nara.setAttribute("pose", "seimbang");
    el.nara.gerak?.("seimbang");
    const ub = this.#data.umpanBalik;
    if (this.#selesai === this.#data.pasangan.length) {
      this.#akhir();
      return;
    }
    this.#tampilUmpan(true, [ub.tepat]);
    umumkan(`${ub.tepat} ${el.hitung.textContent}.`);
    (el.kelompok.hak.querySelector(".ps-kartu") ?? el.kelompok.kewajiban.querySelector(".ps-kartu"))?.focus();
  }

  #belum(lama, b, hak) {
    const el = this.#el;
    const ub = this.#data.umpanBalik;
    for (const k of [lama, b]) {
      k.classList.remove("keliru");
      void k.offsetWidth; // mulai ulang goyang
      k.classList.add("keliru");
    }
    const n = (this.#keliru.get(hak.dataset.id) ?? 0) + 1;
    this.#keliru.set(hak.dataset.id, n);
    if (n >= ub.batasKeliru) this.#petunjukUntuk = hak.dataset.id;
    el.nara.setAttribute("pose", "miring");
    el.nara.gerak?.("miring");
    clearTimeout(this.#pewaktu);
    this.#pewaktu = setTimeout(() => el.nara.setAttribute("pose", "seimbang"), 1200);
    const baris = [ub.belum];
    if (this.#petunjukUntuk) baris.push(ub.petunjuk);
    this.#tampilUmpan(false, baris);
    umumkan(baris.join(" "));
  }

  #tampilUmpan(tepat, baris) {
    const u = this.#el.umpan;
    const isi = buat("div");
    baris.forEach((t, i) => {
      const p = buat("p");
      if (i > 0) p.append(buat("strong", "", t));
      else p.textContent = t;
      isi.append(p);
    });
    u.replaceChildren(ikon(tepat ? "ikon-berhasil" : "ikon-info"), isi);
    u.classList.toggle("tepat", tepat);
    u.hidden = false;
  }

  #akhir() {
    const el = this.#el;
    const teks = this.#data.umpanBalik.selesai;
    el.kolom.hidden = true;
    this.#tampilUmpan(true, [teks]);
    el.akhir.hidden = false;
    umumkan(`${el.hitung.textContent}. ${teks}`);
    el.akhir.querySelector("button")?.focus();
    if (!modeKelas()) penyimpanan.tulis("ruangBaca.pasanganSelesai", true);
    // Peristiwa menyusul setelah hasil sempat diumumkan (cara NW-06), agar kartu berikutnya tidak menimpanya
    this.#pewaktu = setTimeout(() => {
      this.dispatchEvent(new CustomEvent("nw:selesai", { bubbles: true, detail: { pasangan: this.#data.pasangan.length } }));
    }, 600);
  }
}

if (!customElements.get("nw-pasangan")) customElements.define("nw-pasangan", NwPasangan);
