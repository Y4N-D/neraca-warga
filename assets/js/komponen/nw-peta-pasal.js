/* Neraca Warga · komponen/nw-peta-pasal.js · Peta Pasal mode jelajah (docs/spek/NW-07.md S4.2; IM-12).
   Mode pilih (LKPD L4) memakai kait `kelompok` dan `isiKotak` yang diisi komponen/lkpd-pasal.js (NW-08 S6). */

import { ambilData } from "../inti/data.js";
import { ikon } from "../inti/ikon.js";
import { umumkan } from "../inti/pengumuman.js";
import { TEKS } from "../inti/teks.js";
import { TEKS_BACA } from "../inti/teks-baca.js";
import * as penyimpanan from "../inti/penyimpanan.js";
import { modeKelas } from "../inti/progres.js";

export const JENIS = {
  hak: ["ikon-hak", "Hak"],
  kewajiban: ["ikon-kewajiban", "Kewajiban"],
  keduanya: ["ikon-neraca", "Keduanya"],
  kelembagaan: ["ikon-lembaga", "Kelembagaan"],
};
const KELOMPOK = [
  ["xa", "Bab XA UUD NRI Tahun 1945", (p) => p.bab === "XA"],
  ["lain", "Pasal di luar Bab XA", (p) => p.bab !== "XA"],
];
const JALUR = "ruangBaca.pasalDibuka";

function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}

/** Huruf kecil; kata "pasal" dan "ayat" serta tanda baca dibuang (NW-07 S4.2). */
const rapikan = (t) => t.toLowerCase().replace(/\b(pasal|ayat)\b/g, " ").replace(/[^a-z0-9]+/g, " ").trim();

export function labelJenis(jenis) {
  const [i, nama] = JENIS[jenis];
  const s = buat("span", "pasal-jenis");
  s.dataset.jenis = jenis;
  s.append(ikon(i), document.createTextNode(nama));
  return s;
}

class NwPetaPasal extends HTMLElement {
  #pasal = [];
  #kotak = new Map();
  #kelompok = [];
  #el = {};
  #ac = null;
  #pewaktu = 0;
  #umumLalu = "";
  kelompok = KELOMPOK;
  isiKotak = null;

  connectedCallback() {
    if (this.#ac) return;
    this.#ac = new AbortController();
    ambilData("pasal")
      .then((data) => {
        if (this.#pasal.length) return;
        this.#pasal = data.pasal.filter((p) => JENIS[p.jenis] && (this.getAttribute("mode") !== "pilih" || p.jenis !== "kelembagaan"));
        this.#bangun();
      })
      .catch((galat) => console.warn(galat));
  }

  disconnectedCallback() {
    this.#ac?.abort();
    this.#ac = null;
    clearTimeout(this.#pewaktu);
  }

  #bangun() {
    const sinyal = { signal: this.#ac.signal };
    const el = this.#el;
    const dibuka = new Set(penyimpanan.baca(JALUR) ?? []);

    const cari = document.createElement("search");
    cari.className = "cari-pasal";
    const label = buat("label", "", TEKS_BACA.cariPasal);
    label.htmlFor = "cari-pasal";
    const kolom = buat("div", "cari-kolom");
    el.input = buat("input");
    el.input.type = "search";
    el.input.id = "cari-pasal";
    el.input.autocomplete = "off";
    el.input.addEventListener("input", () => this.#saring(), sinyal);
    kolom.append(ikon("ikon-cari"), el.input);
    cari.append(label, kolom);

    const isi = [cari];
    for (const [kode, judul, cocok] of this.kelompok) {
      const daftar = this.#pasal.filter(cocok);
      if (!daftar.length) continue;
      const bagian = buat(judul ? "section" : "div", "kelompok-pasal");
      const jumlah = buat("span", "", TEKS_BACA.jumlahPasal(daftar.length));
      if (judul) {
        bagian.setAttribute("aria-labelledby", `kelompok-pasal-${kode}`);
        const h = buat("h3", "judul-kisi-pasal", `${judul} · `);
        h.id = `kelompok-pasal-${kode}`;
        h.append(jumlah);
        bagian.append(h);
      }
      const ul = buat("ul", "kisi-pasal");
      ul.setAttribute("role", "list");
      for (const p of daftar) {
        const li = buat("li");
        let b;
        if (this.isiKotak) b = this.isiKotak(li, p, () => this.#buka(p, b), sinyal);
        else {
          b = buat("button", "kotak-pasal");
          b.type = "button";
          b.append(buat("span", "pasal-label", p.label), labelJenis(p.jenis));
          b.addEventListener("click", () => this.#buka(p, b), sinyal);
          li.append(b);
          if (dibuka.has(p.id)) this.#tandai(b);
        }
        ul.append(li);
        this.#kotak.set(p.id, { li, b, cari: rapikan(`${p.label} ${p.pokok.teks} ${JENIS[p.jenis][1]}`) });
      }
      bagian.append(ul);
      this.#kelompok.push({ bagian, jumlah, daftar });
      isi.push(bagian);
    }
    el.kosong = buat("p", "kosong-pasal", TEKS_BACA.pasalKosong);
    el.kosong.hidden = true;

    // Dialog modal (MWG dialog): nama dari judul, ditutup lewat form method="dialog"
    el.dialog = buat("dialog", "dialog-pasal");
    el.dialog.setAttribute("aria-labelledby", "dialog-pasal-judul");
    el.dialog.setAttribute("closedby", "any");
    const form = buat("form");
    form.method = "dialog";
    const kepala = buat("div", "dialog-pasal-kepala");
    el.judul = buat("h2", "dialog-pasal-judul");
    el.judul.id = "dialog-pasal-judul";
    el.jenis = buat("span");
    kepala.append(el.judul, el.jenis);
    el.pokok = buat("p");
    const tombol = buat("div", "dialog-tombol");
    const tutup = buat("button", "tombol tombol-kedua", TEKS.tutup);
    tutup.type = "submit";
    tutup.autofocus = true;
    tombol.append(tutup);
    form.append(kepala, el.pokok, tombol);
    el.dialog.append(form);
    this.#tutupDiLuar(el.dialog, sinyal);
    isi.push(el.kosong, el.dialog);

    // Tabel cadangan diganti kisi dalam satu langkah (tanpa JavaScript atau bila data gagal, tabel tetap ada)
    this.replaceChildren(...isi);
  }

  /** Cadangan ketuk-di-luar untuk peramban tanpa closedby (MWG light-dismiss-a-dialog). */
  #tutupDiLuar(dialog, sinyal) {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const luar = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let tekanLuar = false;
    dialog.addEventListener("pointerdown", (e) => { tekanLuar = luar(e); }, sinyal);
    dialog.addEventListener("pointerup", (e) => { if (tekanLuar && luar(e)) dialog.close(); }, sinyal);
  }

  #tandai(b) {
    if (b.classList.contains("dibuka")) return;
    b.classList.add("dibuka");
    const centang = ikon("ikon-centang");
    centang.classList.add("tanda-dibuka");
    b.append(centang, buat("span", "visually-hidden", ` ${TEKS_BACA.sudahDibuka}`));
  }

  #buka(p, b) {
    const el = this.#el;
    el.judul.textContent = p.label;
    const jenis = labelJenis(p.jenis);
    el.jenis.replaceWith(jenis);
    el.jenis = jenis;
    el.pokok.textContent = p.pokok.teks;
    el.dialog.showModal();
    if (this.isiKotak) return;
    this.#tandai(b);
    if (!modeKelas()) {
      const lama = penyimpanan.baca(JALUR) ?? [];
      if (!lama.includes(p.id)) penyimpanan.tulis(JALUR, [...lama, p.id]);
    }
    this.dispatchEvent(new CustomEvent("nw:pasal-dibuka", { bubbles: true, detail: { id: p.id } }));
  }

  #saring() {
    const kata = rapikan(this.#el.input.value).split(" ").filter(Boolean);
    let total = 0;
    for (const k of this.#kelompok) {
      let n = 0;
      for (const p of k.daftar) {
        const { li, cari } = this.#kotak.get(p.id);
        const cocok = kata.every((w) => cari.includes(w));
        li.hidden = !cocok;
        if (cocok) n++;
      }
      k.jumlah.textContent = TEKS_BACA.jumlahPasal(n);
      k.bagian.hidden = n === 0;
      total += n;
    }
    this.#el.kosong.hidden = total > 0;
    clearTimeout(this.#pewaktu);
    this.#pewaktu = setTimeout(() => {
      const teks = total ? TEKS_BACA.pasalDitemukan(total) : TEKS_BACA.pasalKosong;
      if (teks === this.#umumLalu) return;
      this.#umumLalu = teks;
      umumkan(teks);
    }, 500);
  }
}

if (!customElements.get("nw-peta-pasal")) customElements.define("nw-peta-pasal", NwPetaPasal);
