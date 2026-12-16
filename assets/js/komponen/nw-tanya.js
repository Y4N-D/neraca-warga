/* Neraca Warga · komponen/nw-tanya.js
   <nw-tanya kartu="…">: tampilan satu kartu percakapan (03 §5; docs/spek/NW-04.md S4; IM-28, IM-30).
   Elemen ini hanya "perkakas tampilan": alur, isian, dan penyimpanan diatur inti/percakapan.js.
   - Light DOM, kontrol asli (button, input, textarea, fieldset), tanpa innerHTML.
   - Setelah menjawab: kontrol tetap dengan aria-disabled → indikator berpikir ≤ 600 md →
     kontrol diganti gelembung jawaban → fokus ke gelembung tanggapan (fokus tidak pernah jatuh ke body).
   - Ucapan Nara tidak dimasukkan ke live region (04 §14). Indikator berpikir aria-hidden. */

import { TEKS } from "../inti/teks.js";
import { gerakDikurangi } from "../inti/gerak.js";
import "./nw-nara.js";

const JEDA_BERPIKIR = 500;
const tunggu = (md) => new Promise((r) => setTimeout(r, md));

function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}

class NwTanya extends HTMLElement {
  #alur = null;
  #avatar = null;
  #kontrol = null;
  #komponen = [];
  #pengendali = null;

  get alur() {
    return this.#alur;
  }

  /** Menyiapkan kerangka kartu (kosong). */
  siapkan({ draf = false, ringkas = false } = {}) {
    this.kosongkan();
    this.#pengendali = new AbortController();
    const wadah = buat("div", "tanya");
    this.#avatar = document.createElement("nw-nara");
    this.#avatar.className = "tanya-avatar";
    this.#avatar.setAttribute("ukuran", "kecil");
    this.#avatar.setAttribute("pose", ringkas ? "menyapa" : "bertanya");
    this.#alur = buat("div", "tanya-alur");
    if (draf) this.#alur.append(buat("p", "label-draf", TEKS.draf));
    wadah.append(this.#avatar, this.#alur);
    this.append(wadah);
    this.dataset.keadaan = ringkas ? "ringkas" : "aktif";
  }

  /**
   * Komponen di dalam kartu (NW-06 S5.1): komponen dipindah ke alur kartu, dan tempat asalnya diingat agar
   * kosongkan() (Ulangi percakapan) mengembalikannya, bukan ikut menghapusnya.
   */
  pasangKomponen(komp) {
    if (!this.#alur || komp.parentNode === this.#alur) return;
    this.#komponen.push({ komp, induk: komp.parentNode, berikut: komp.nextSibling });
    this.#alur.append(komp);
    komp.setAttribute("data-terpasang", "");
  }

  #kembalikanKomponen() {
    for (const { komp, induk, berikut } of this.#komponen.splice(0)) {
      komp.removeAttribute("data-terpasang");
      if (!induk) continue;
      induk.insertBefore(komp, berikut && berikut.parentNode === induk ? berikut : null);
    }
  }

  kosongkan() {
    this.#kembalikanKomponen();
    this.#pengendali?.abort();
    this.#pengendali = null;
    this.#kontrol = null;
    this.#alur = null;
    this.#avatar = null;
    this.replaceChildren();
    delete this.dataset.keadaan;
  }

  /** Menandai kartu selesai (untuk gaya). */
  selesai() {
    if (this.dataset.keadaan === "aktif") this.dataset.keadaan = "selesai";
  }

  pose(pose, gerak) {
    if (!this.#avatar) return;
    if (pose) this.#avatar.setAttribute("pose", pose);
    if (gerak) this.#avatar.gerak?.(gerak);
  }

  gerak(jenis) {
    this.#avatar?.gerak?.(jenis);
  }

  /**
   * Gelembung Nara.
   * @param {HTMLElement[]} blok hasil bangunUcapan
   * @param {{ id?: string, fokus?: boolean }} [pilihan]
   */
  tambahNara(blok, { id, fokus = false } = {}) {
    const g = buat("div", "gelembung gelembung-nara");
    if (id) g.id = id;
    g.append(...blok);
    this.#alur.append(g);
    if (fokus) this.fokus(g);
    return g;
  }

  /** Gelembung jawaban (teks siswa selalu lewat textContent, IM-30). */
  buatJawaban(teks) {
    const g = buat("div", "gelembung gelembung-jawaban");
    const p = document.createElement("p");
    p.append(buat("span", "visually-hidden", TEKS.labelJawaban));
    const baris = Array.isArray(teks) ? teks : [teks];
    baris.forEach((t, i) => {
      if (i) p.append(document.createElement("br"));
      p.append(document.createTextNode(String(t)));
    });
    g.append(p);
    return g;
  }

  tambahJawaban(teks) {
    const g = this.buatJawaban(teks);
    this.#alur.append(g);
    return g;
  }

  fokus(el) {
    el.tabIndex = -1;
    el.focus();
  }

  #kunci(kontrol) {
    for (const el of kontrol.querySelectorAll("button, input, textarea")) {
      el.setAttribute("aria-disabled", "true");
      if (el.matches("input, textarea")) el.readOnly = true;
    }
    kontrol.dataset.terkunci = "";
  }

  /* ------------------------------ kontrol ------------------------------ */

  /** Grup tombol pilihan; selesai dengan id pilihan. */
  tanyaPilih(idTanya, pilihan) {
    return new Promise((selesai) => {
      const grup = buat("div", "pilihan-tanya");
      grup.setAttribute("role", "group");
      grup.setAttribute("aria-labelledby", idTanya);
      for (const p of pilihan) {
        const b = buat("button", "tombol tombol-pilihan", p.label);
        b.type = "button";
        b.dataset.pilihan = p.id;
        b.addEventListener("click", () => {
          if (grup.hasAttribute("data-terkunci")) return;
          this.#kunci(grup);
          selesai(p.id);
        }, { signal: this.#pengendali.signal });
        grup.append(b);
      }
      this.#kontrol = grup;
      this.#alur.append(grup);
    });
  }

  #formulir(idTanya) {
    const f = buat("form", "formulir-tanya");
    f.noValidate = false;
    f.setAttribute("aria-labelledby", idTanya);
    return f;
  }

  #tombolKirim() {
    const b = buat("button", "tombol tombol-utama", TEKS.kirimJawaban);
    b.type = "submit";
    return b;
  }

  /** Kotak centang bergaya chip; selesai dengan { ids, tulisan }. */
  tanyaBanyak(idTanya, pilihan) {
    return new Promise((selesai) => {
      const f = this.#formulir(idTanya);
      const fs = buat("fieldset", "chip-tanya");
      fs.setAttribute("aria-labelledby", idTanya);
      const kotak = [];
      const tulisan = new Map();
      pilihan.forEach((p, i) => {
        const label = buat("label", "chip");
        const cek = document.createElement("input");
        cek.type = "checkbox";
        cek.value = p.id;
        const nama = buat("span", null, p.label);
        nama.id = `${idTanya}-p${i + 1}`;
        label.append(cek, nama);
        fs.append(label);
        kotak.push(cek);
        if (p.tulisSendiri) {
          const isian = document.createElement("input");
          isian.type = "text";
          isian.className = "chip-tulis";
          isian.setAttribute("aria-labelledby", nama.id);
          isian.hidden = true;
          cek.addEventListener("change", () => {
            isian.hidden = !cek.checked;
            if (cek.checked) isian.focus();
          }, { signal: this.#pengendali.signal });
          fs.append(isian);
          tulisan.set(p.id, isian);
        }
      });
      const wajib = () => {
        const ada = kotak.some((c) => c.checked);
        for (const c of kotak) c.required = !ada;
      };
      wajib();
      fs.addEventListener("change", wajib, { signal: this.#pengendali.signal });
      f.append(fs, this.#tombolKirim());
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        if (f.hasAttribute("data-terkunci")) return;
        const ids = kotak.filter((c) => c.checked).map((c) => c.value);
        const tulis = {};
        for (const [id, el] of tulisan) if (ids.includes(id) && el.value.trim()) tulis[id] = el.value.trim();
        this.#kunci(f);
        selesai({ ids, tulisan: tulis });
      }, { signal: this.#pengendali.signal });
      this.#kontrol = f;
      this.#alur.append(f);
    });
  }

  /** Slider asli berlabel; selesai dengan angka. */
  tanyaGeser(idTanya, { min = 0, max = 100, langkah = 1, awal = min } = {}) {
    return new Promise((selesai) => {
      const f = this.#formulir(idTanya);
      const baris = buat("div", "geser-tanya");
      const masukan = document.createElement("input");
      masukan.type = "range";
      masukan.min = String(min);
      masukan.max = String(max);
      masukan.step = String(langkah);
      masukan.value = String(awal);
      masukan.id = `${idTanya}-geser`;
      masukan.setAttribute("aria-labelledby", idTanya);
      const keluaran = document.createElement("output");
      keluaran.htmlFor.add(masukan.id);
      keluaran.textContent = masukan.value;
      masukan.addEventListener("input", () => {
        keluaran.textContent = masukan.value;
      }, { signal: this.#pengendali.signal });
      baris.append(masukan, keluaran);
      f.append(baris, this.#tombolKirim());
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        if (f.hasAttribute("data-terkunci")) return;
        this.#kunci(f);
        selesai(Number(masukan.value));
      }, { signal: this.#pengendali.signal });
      this.#kontrol = f;
      this.#alur.append(f);
    });
  }

  /**
   * Kolom isian; selesai dengan { nilai, dilewati }. nilai berupa teks (satu kolom) atau objek per kolom.
   * @param {string} idTanya
   * @param {{ kolom?: Array<{id:string,label:string}>, lewati?: boolean, nilaiAwal?: any }} opsi
   */
  tanyaTeks(idTanya, { kolom, lewati = false, nilaiAwal } = {}) {
    return new Promise((selesai) => {
      const f = this.#formulir(idTanya);
      const daftar = [];
      const banyak = Array.isArray(kolom) && kolom.length > 0;
      for (const [i, k] of (banyak ? kolom : [{ id: null }]).entries()) {
        const kotak = document.createElement("textarea");
        kotak.rows = 3;
        kotak.required = true;
        kotak.id = `${idTanya}-kolom${i + 1}`;
        const awal = banyak ? nilaiAwal?.[k.id] : nilaiAwal;
        if (typeof awal === "string") kotak.value = awal;
        if (banyak) {
          const label = buat("label", "label-kolom", k.label);
          label.htmlFor = kotak.id;
          f.append(label);
        } else {
          kotak.setAttribute("aria-labelledby", idTanya);
        }
        f.append(kotak);
        daftar.push([k.id, kotak]);
      }
      const tombol = buat("div", "tombol-tanya");
      tombol.append(this.#tombolKirim());
      let dilewati = false;
      if (lewati) {
        const b = buat("button", "tombol tombol-kedua", TEKS.lewati);
        b.type = "button";
        b.addEventListener("click", () => {
          if (f.hasAttribute("data-terkunci")) return;
          dilewati = true;
          this.#kunci(f);
          selesai({ nilai: null, dilewati: true });
        }, { signal: this.#pengendali.signal });
        tombol.append(b);
      }
      f.append(tombol);
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        if (f.hasAttribute("data-terkunci") || dilewati) return;
        const nilai = banyak ? Object.fromEntries(daftar.map(([id, k]) => [id, k.value.trim()])) : daftar[0][1].value.trim();
        this.#kunci(f);
        selesai({ nilai, dilewati: false });
      }, { signal: this.#pengendali.signal });
      this.#kontrol = f;
      this.#alur.append(f);
    });
  }

  /**
   * Baris tombol (tombol info, tombol kartu, tombol Ungkap). onKlik(indeks, tombol) dipanggil setiap ketukan.
   * @returns {HTMLElement}
   */
  barisTombol(daftar, onKlik, { kelas = "tombol-kartu" } = {}) {
    const baris = buat("div", kelas);
    daftar.forEach((t, i) => {
      const b = buat("button", `tombol ${i === daftar.length - 1 ? "tombol-utama" : "tombol-kedua"}`);
      b.type = "button";
      if (t.isi) b.append(...t.isi);
      else b.textContent = t.label;
      b.addEventListener("click", () => onKlik(i, b), { signal: this.#pengendali.signal });
      baris.append(b);
    });
    this.#alur.append(baris);
    return baris;
  }

  /** Satu tombol yang sekali pakai; selesai saat diketuk, lalu barisnya dihapus. */
  tombolSekali(label) {
    return new Promise((selesai) => {
      const baris = this.barisTombol([{ label }], () => {
        baris.remove();
        selesai();
      });
    });
  }

  /**
   * Menampilkan jawaban dan tanggapan (IM-28).
   * @param {{ jawaban?: string|string[]|null, tanggapan: HTMLElement[][], pose?: string, gerak?: string, fokus?: boolean }} isi
   * @returns {Promise<HTMLElement|null>} gelembung tanggapan pertama
   */
  async jawab({ jawaban = null, tanggapan = [], pose, gerak, fokus = true }) {
    const kontrol = this.#kontrol;
    this.#kontrol = null;
    if (kontrol && !gerakDikurangi()) {
      const titik = buat("div", "berpikir");
      titik.setAttribute("aria-hidden", "true");
      titik.append(buat("span"), buat("span"), buat("span"));
      this.#alur.append(titik);
      const md = +document.body.dataset.jedaBerpikir;
      await tunggu(md < JEDA_BERPIKIR ? md : JEDA_BERPIKIR);
      titik.remove();
    }
    if (!this.#alur) return null;
    const gelembungJawaban = jawaban !== null && jawaban !== undefined ? this.buatJawaban(jawaban) : null;
    if (kontrol) {
      if (gelembungJawaban) kontrol.replaceWith(gelembungJawaban);
      else kontrol.remove();
    } else if (gelembungJawaban) {
      this.#alur.append(gelembungJawaban);
    }
    let pertama = null;
    for (const blok of tanggapan) {
      if (!blok.length) continue;
      const g = this.tambahNara(blok);
      pertama ??= g;
    }
    this.pose(pose, gerak);
    if (fokus) this.fokus(pertama ?? gelembungJawaban ?? this.#alur.lastElementChild ?? this);
    return pertama;
  }
}

if (!customElements.get("nw-tanya")) customElements.define("nw-tanya", NwTanya);
