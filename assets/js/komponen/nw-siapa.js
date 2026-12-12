/* Neraca Warga · komponen/nw-siapa.js · Siapa yang Menangani? (docs/spek/NW-07.md S4.3; IM-14) */

import { ambilData } from "../inti/data.js";
import { ikon } from "../inti/ikon.js";
import { umumkan } from "../inti/pengumuman.js";
import { TEKS_BACA } from "../inti/teks-baca.js";
import * as penyimpanan from "../inti/penyimpanan.js";
import { modeKelas } from "../inti/progres.js";

/* Judul babak dari judul 02 §4.4 a dan b */
const JUDUL_BABAK = ["Lembaga dan aparat penegak hukum", "Lembaga peradilan"];

function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}

class NwSiapa extends HTMLElement {
  #data = null;
  #situasi = new Map();
  #babak = 0;
  #ke = 0;
  #benar = 0;
  #pewaktu = 0;

  connectedCallback() {
    if (this.#data) return;
    ambilData("skenario")
      .then((data) => {
        if (this.#data) return;
        this.#data = data;
        for (const s of data.situasi) this.#situasi.set(s.id, s);
        this.mulai({ fokus: false });
      })
      .catch((galat) => console.warn(galat));
  }

  disconnectedCallback() {
    clearTimeout(this.#pewaktu);
  }

  /** Memulai (lagi) dari babak 1 situasi 1. */
  mulai({ fokus = true } = {}) {
    if (!this.#data) return;
    clearTimeout(this.#pewaktu);
    this.#babak = 0;
    this.#ke = 0;
    this.#benar = 0;
    this.#tampilSituasi(fokus);
  }

  #tampilSituasi(fokus) {
    const b = this.#data.babak[this.#babak];
    const s = this.#situasi.get(b.situasi[this.#ke]);
    const judul = buat("h3", "sm-babak", `Babak ${this.#babak + 1} · ${JUDUL_BABAK[this.#babak]}`);
    const posisi = buat("p", "sm-posisi", TEKS_BACA.posisiSiapa(this.#babak + 1, this.#ke + 1));
    const teks = buat("p", "sm-situasi", s.teks);
    teks.id = "sm-situasi";
    teks.tabIndex = -1;
    const grup = buat("div", "sm-pilih");
    grup.setAttribute("role", "group");
    grup.setAttribute("aria-labelledby", "sm-situasi");
    const umpan = buat("div", "umpan-kegiatan");
    umpan.hidden = true;
    const lanjut = buat("button", "tombol tombol-utama sm-lanjut");
    lanjut.type = "button";
    lanjut.hidden = true;
    lanjut.addEventListener("click", () => this.#lanjut());
    for (const nama of b.pilihan) {
      const t = buat("button", "tombol sm-pilihan", nama);
      t.type = "button";
      t.addEventListener("click", () => this.#jawab(t, s, grup, umpan, lanjut));
      grup.append(t);
    }
    this.replaceChildren(judul, posisi, teks, grup, umpan, lanjut);
    if (fokus) teks.focus();
  }

  #jawab(t, s, grup, umpan, lanjut) {
    if (t.getAttribute("aria-disabled") === "true") return;
    const tepat = t.textContent === s.jawaban;
    if (tepat) this.#benar++;
    for (const b of grup.children) {
      b.setAttribute("aria-disabled", "true");
      if (b.textContent === s.jawaban) {
        b.classList.add("jawaban-tepat");
        b.append(this.#tanda("ikon-berhasil"));
      }
    }
    t.classList.add("dipilih");
    if (!tepat) t.append(this.#tanda("ikon-tutup"));
    const baris1 = buat("p");
    baris1.append(buat("strong", "", tepat ? TEKS_BACA.tepat : TEKS_BACA.belumTepat));
    if (!tepat) baris1.append(document.createTextNode(` ${TEKS_BACA.yangMenangani(s.jawaban)}`));
    const baris2 = buat("p", "", `${s.alasan}.`);
    const isi = buat("div");
    isi.append(baris1, baris2);
    umpan.replaceChildren(ikon(tepat ? "ikon-berhasil" : "ikon-info"), isi);
    umpan.classList.toggle("tepat", tepat);
    umpan.hidden = false;
    const akhirBabak = this.#ke === this.#data.babak[this.#babak].situasi.length - 1;
    const akhirSemua = akhirBabak && this.#babak === this.#data.babak.length - 1;
    lanjut.textContent = akhirSemua ? TEKS_BACA.lihatHasil : akhirBabak ? TEKS_BACA.lanjutBabak2 : TEKS_BACA.situasiBerikutnya;
    lanjut.hidden = false;
    umumkan(`${baris1.textContent} ${baris2.textContent}`);
  }

  #tanda(id) {
    const i = ikon(id);
    i.classList.add("ikon-tanda");
    return i;
  }

  #lanjut() {
    const b = this.#data.babak[this.#babak];
    if (this.#ke < b.situasi.length - 1) this.#ke++;
    else if (this.#babak < this.#data.babak.length - 1) {
      this.#babak++;
      this.#ke = 0;
    } else {
      this.#hasil();
      return;
    }
    this.#tampilSituasi(true);
  }

  #hasil() {
    const total = this.#data.babak.reduce((n, b) => n + b.situasi.length, 0);
    const hasil = buat("p", "sm-hasil");
    hasil.tabIndex = -1;
    const nara = document.createElement("nw-nara");
    nara.setAttribute("pose", "seimbang");
    nara.setAttribute("aria-hidden", "true");
    hasil.append(nara, buat("span", "", TEKS_BACA.hasilSiapa(this.#benar)));
    const lagi = buat("button", "tombol tombol-kedua sm-lanjut");
    lagi.type = "button";
    lagi.append(ikon("ikon-ulangi"), document.createTextNode(TEKS_BACA.mainLagi));
    lagi.addEventListener("click", () => this.mulai());
    this.replaceChildren(hasil, lagi);
    hasil.focus(); // fokus membacakan hasil; tidak diumumkan lagi agar tidak terbaca dua kali
    if (!modeKelas()) penyimpanan.tulis("ruangBaca.siapaSkor", this.#benar);
    const benar = this.#benar;
    this.#pewaktu = setTimeout(() => {
      this.dispatchEvent(new CustomEvent("nw:selesai", { bubbles: true, detail: { benar, total } }));
    }, 600);
  }
}

if (!customElements.get("nw-siapa")) customElements.define("nw-siapa", NwSiapa);
