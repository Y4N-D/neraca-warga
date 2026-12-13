/* Neraca Warga · komponen/nw-lkpd.js · <nw-lkpd kasus="n">: LKPD digital L0–L10
   (02 §5.6; 03 §5, §11.6; IM-16, IM-18; docs/spek/NW-08.md S4).
   Inti: daftar langkah, pindah langkah, L0, L1, simpan, Lanjut dan kartu pemeriksaan. Isi L2–L9 di
   lkpd-langkah.js; pasal (L4), upaya (L6), dan ringkasan (L10) dimuat import() saat dicapai (anggaran 04 §13).
   Isian L0 hanya di memori halaman, tidak pernah disimpan (aturan mutlak 9). */

import { ambilData } from "../inti/data.js";
import { ikon } from "../inti/ikon.js";
import { umumkan } from "../inti/pengumuman.js";
import { gerakDikurangi } from "../inti/gerak.js";
import { modeKelas } from "../inti/progres.js";
import { TEKS } from "../inti/teks.js";
import { TEKS_LKPD as T } from "../inti/teks-lkpd.js";
import * as penyimpanan from "../inti/penyimpanan.js";
import * as percakapan from "../inti/percakapan.js";

const LANGKAH = ["L0", "L1", "L2", "L3", "L4", "L5", "L6", "L7", "L8", "L9", "L10"];
const PERIKSA = { L2: "N-LK-04", L3: "N-LK-05", L4: "N-LK-06", L5: "N-LK-07", L6: "N-LK-08" };
const MASUK = { L2: "N-LK-03", L9: "N-LK-10", L10: "N-LK-11" };
const MODUL = { L4: "./lkpd-pasal.js", L6: "./lkpd-upaya.js", L10: "./lkpd-ringkasan.js" };
const ISI = "./lkpd-langkah.js";

export const isi = (t) => typeof t === "string" && t.trim() !== "";

export function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}

let nomor = 0;
/** Label di atas kolom asli; teks siswa hanya lewat value (MWG forms). simpan:false = isian L0. */
export function kolom(label, nilai, saat, { baris = 3, satuBaris = false, simpan = true } = {}) {
  const wadah = buat("div", "isian-lkpd");
  const lab = buat("label", "label-kolom", label);
  const k = buat(satuBaris ? "input" : "textarea");
  k.id = lab.htmlFor = `kolom-lkpd-${++nomor}`;
  if (satuBaris) k.type = "text";
  else k.rows = baris;
  if (!simpan) {
    k.dataset.janganSimpan = "";
    k.autocomplete = "off";
  }
  k.value = typeof nilai === "string" ? nilai : "";
  k.addEventListener("input", () => saat(k.value));
  wadah.append(lab, k);
  return wadah;
}

class NwLkpd extends HTMLElement {
  n = 0;
  data = null;
  bersama = null;
  pasal = [];
  keadaan = { langkah: "L0", jauh: "L0", jawaban: {}, kartu: [], kejujuran: false };
  memoriL0 = { kelompok: "", kelas: "", anggota: "" };
  cadangan = {};
  #panel = new Map();
  #modul = {};
  #periksa = {};
  #el = {};
  #ac = null;
  #pewaktu = 0;
  #diumumkan = false;
  #pernah = false;

  get jawaban() {
    return this.keadaan.jawaban;
  }

  connectedCallback() {
    if (this.#ac) return;
    this.#ac = new AbortController();
    const sinyal = { signal: this.#ac.signal };
    this.n = Number(this.getAttribute("kasus"));
    this.cadangan = { kasus: this.querySelector(".teks-kasus"), tanya: [...this.querySelectorAll(".pertanyaan-lkpd")] };
    const lama = modeKelas() ? null : penyimpanan.baca(`lkpd.${this.n}`);
    if (lama && typeof lama === "object") Object.assign(this.keadaan, lama, { jawaban: { ...lama.jawaban } });
    this.#pernah = !!lama;
    for (const k of ["langkah", "jauh"]) if (!LANGKAH.includes(this.keadaan[k])) this.keadaan[k] = "L0";
    if (!Array.isArray(this.keadaan.kartu)) this.keadaan.kartu = [];
    ambilData("lkpd").then((d) => {
      if (this.bersama) return;
      this.bersama = d;
      this.data = d.kasus.find((k) => k.id === this.n);
      if (this.data) this.#bangun();
    }).catch((g) => console.warn(g));
    // Setelah Hapus data, jangan tulis ulang (catatan masalah no. 28).
    addEventListener("pagehide", () => (!this.#pernah || penyimpanan.baca(`lkpd.${this.n}`)) && this.simpan(), sinyal);
    document.addEventListener("nw:percakapan-diulang", () => this.#ulangi(), sinyal);
  }

  disconnectedCallback() {
    this.#ac?.abort();
    this.#ac = null;
    clearTimeout(this.#pewaktu);
  }

  #bangun() {
    const nav = buat("nav", "langkah-daftar");
    nav.setAttribute("aria-label", T.daftarLangkah);
    const ol = buat("ol");
    ol.setAttribute("role", "list");
    this.#el.butir = LANGKAH.map(() => ol.appendChild(buat("li")));
    nav.append(ol);
    nav.addEventListener("click", (e) => {
      const b = e.target.closest("[data-ke]");
      if (b) this.pindah(b.dataset.ke);
    }, { signal: this.#ac.signal });
    this.#el.nav = nav;
    this.#el.tempat = buat("div", "langkah-tempat");
    const tata = buat("div", "lkpd-tata");
    tata.append(nav, this.#el.tempat);
    // Teks cadangan tetap di DOM (tersembunyi): sumber teks kasus dan pertanyaan
    const c = this.querySelector(".lkpd-cadangan");
    if (c) c.hidden = true;
    this.append(tata);
    this.pindah(this.keadaan.langkah, { fokus: false }).then(() => { this.dataset.siap = ""; });
  }

  #daftar() {
    const aktif = LANGKAH.indexOf(this.keadaan.langkah);
    const jauh = LANGKAH.indexOf(this.keadaan.jauh);
    this.#el.butir.forEach((li, i) => {
      const selesai = i < jauh && i !== aktif;
      const b = buat(i <= jauh && i !== aktif ? "button" : "span", "langkah-butir");
      if (b.localName === "button") {
        b.type = "button";
        b.dataset.ke = LANGKAH[i];
      }
      if (i === aktif) b.setAttribute("aria-current", "step");
      const no = buat("span", "langkah-nomor", selesai ? undefined : String(i + 1));
      no.setAttribute("aria-hidden", "true");
      if (selesai) no.append(ikon("ikon-centang"));
      const teks = buat("span", "", this.bersama.judulLangkah[LANGKAH[i]]);
      if (selesai) teks.append(buat("span", "visually-hidden", T.selesai));
      b.append(no, teks);
      li.className = selesai ? "selesai" : "";
      li.replaceChildren(b);
    });
    // HP: daftar mendatar digeser agar langkah aktif terlihat (IM-16)
    const nav = this.#el.nav;
    const li = this.#el.butir[aktif];
    if (nav.scrollWidth > nav.clientWidth + 1) {
      nav.scrollTo({ left: Math.max(0, li.offsetLeft - (nav.clientWidth - li.offsetWidth) / 2), behavior: gerakDikurangi() ? "auto" : "smooth" });
    }
  }

  async #muat(L) {
    const i = LANGKAH.indexOf(L);
    for (const m of [i >= 2 && i <= 9 ? ISI : null, MODUL[L]]) if (m && !this.#modul[m]) this.#modul[m] = await import(m);
    return { langkah: i >= 2 && i <= 9 ? this.#modul[ISI] : null, khusus: this.#modul[MODUL[L]] };
  }

  async pindah(L, { fokus = true } = {}) {
    if (!LANGKAH.includes(L)) return;
    const k = this.keadaan;
    k.langkah = L;
    if (LANGKAH.indexOf(L) > LANGKAH.indexOf(k.jauh)) k.jauh = L;
    const modul = await this.#muat(L);
    let panel = this.#panel.get(L);
    if (panel) modul.khusus?.segarkan?.(this, panel);
    else this.#panel.set(L, (panel = this.#bangunPanel(L, modul)));
    panel.classList.toggle("masuk", fokus && !gerakDikurangi());
    this.#el.tempat.replaceChildren(panel);
    this.#daftar();
    if (fokus) {
      this.simpan(); // hanya setelah tindakan siswa; membuka halaman saja tidak menulis apa pun
      panel.querySelector("h2").focus();
    }
    if (MASUK[L]) this.#kartu(MASUK[L], panel.querySelector(".kartu-tempat"));
    if (L === "L10") this.dispatchEvent(new CustomEvent("nw:selesai", { bubbles: true }));
  }

  #bangunPanel(L, modul) {
    const i = LANGKAH.indexOf(L);
    const sec = buat("section", "langkah-panel");
    const h = buat("h2", "judul-langkah", this.bersama.judulLangkah[L]);
    h.id = `judul-langkah-${L}`;
    h.tabIndex = -1;
    sec.setAttribute("aria-labelledby", h.id);
    sec.dataset.langkah = L;
    const form = buat("form", "langkah-isi");
    form.noValidate = true;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      this.#lanjut(L, sec);
    });
    form.addEventListener("input", () => {
      clearTimeout(this.#pewaktu);
      this.#pewaktu = setTimeout(() => this.simpan(true), 800); // IM-18, 04 §8
    });
    form.addEventListener("change", () => this.simpan(true));
    form.append(buat("div", "kartu-tempat"));
    if (L === "L0") form.append(...this.#isiL0());
    else if (L === "L1") form.append(...this.#isiL1(sec));
    else modul.langkah?.isi(this, L, form);
    if (modul.khusus) form.append(...modul.khusus.bangun(this, sec));
    modul.langkah?.bantuan(this, L, form);
    const tombol = buat("div", "langkah-tombol");
    if (i > 0) {
      const b = buat("button", "tombol tombol-kedua");
      b.type = "button";
      b.append(ikon("ikon-sebelumnya"), T.sebelumnya);
      b.addEventListener("click", () => this.pindah(LANGKAH[i - 1]));
      tombol.append(b);
    }
    if (L !== "L10") {
      const b = buat("button", "tombol tombol-utama");
      b.append(TEKS.lanjut, ikon("ikon-berikutnya"));
      tombol.append(b);
    }
    const status = buat("p", "status-simpan");
    status.dataset.statusSimpan = "";
    form.append(buat("div", "kartu-tempat periksa-tempat"), tombol, status);
    sec.append(buat("p", "langkah-ke", T.langkahKe(i + 1)), h, form);
    return sec;
  }

  pertanyaan(n) {
    const p = this.cadangan.tanya[n - 1]?.cloneNode(true) ?? buat("p");
    p.removeAttribute("data-pertanyaan");
    return p;
  }

  #isiL0() {
    const m = this.memoriL0;
    const cat = buat("p", "catatan-langkah");
    cat.append(ikon("ikon-info"), buat("span", "", T.catatanL0));
    const grup = buat("div", "isian-kelompok");
    const opsi = { satuBaris: true, simpan: false };
    grup.append(
      kolom(T.kelompok, m.kelompok, (v) => { m.kelompok = v; }, opsi),
      kolom(T.kelas, m.kelas, (v) => { m.kelas = v; }, opsi),
      kolom(T.anggota, m.anggota, (v) => { m.anggota = v; }, { baris: 4, simpan: false }),
    );
    return [cat, grup];
  }

  #isiL1(sec) {
    const j = this.jawaban;
    const b = buat("button", "tombol tombol-utama tombol-baca");
    b.type = "button";
    const tandai = () => {
      b.setAttribute("aria-pressed", String(j.L1 === true));
      b.classList.toggle("dipilih", j.L1 === true);
      b.replaceChildren(...(j.L1 ? [ikon("ikon-centang")] : []), T.sudahDibaca);
    };
    b.addEventListener("click", () => {
      j.L1 = true;
      tandai();
      this.simpan();
      this.#kartu("N-LK-02", sec.querySelector(".kartu-sesudah-baca"), { fokus: true });
    });
    tandai();
    const p = buat("p", "tombol-baca-wadah");
    p.append(b);
    // Istilah bertitik di teks kasus (02 §9, P5) dimuat saat teks kasus pertama kali tampil
    import("../inti/istilah.js").catch((g) => console.warn(g));
    return [this.cadangan.kasus, p, buat("div", "kartu-tempat kartu-sesudah-baca")];
  }

  /* ------------------------------ kartu Nara `dalam` ------------------------------ */

  async #kartu(id, wadah, opsi = {}) {
    if (!wadah) return null;
    if (this.keadaan.kartu.includes(id) && !opsi.ulang) {
      if (!wadah.childElementCount) percakapan.tampilkanKartuRingkas(id, wadah);
      return null;
    }
    wadah.replaceChildren();
    const hasil = await percakapan.tampilkanKartu(id, wadah, opsi);
    if (hasil && !this.keadaan.kartu.includes(id)) {
      this.keadaan.kartu.push(id);
      this.simpan();
    }
    return hasil;
  }

  /* ------------------------------ Lanjut dan pemeriksaan (02 §15.6; NW-08 R3 butir 3) ------------------------------ */

  async #lanjut(L, sec) {
    const ke = LANGKAH[LANGKAH.indexOf(L) + 1];
    this.simpan(true);
    if (this.#modul[MODUL[L]]?.syarat?.(this, sec) === false) return; // L6: minimal dua upaya
    const j = this.jawaban;
    const id = PERIKSA[L] ?? (L === "L8" && isi(j.L8?.[0]) ? "N-LK-09" : null);
    if (!id || (PERIKSA[L] && modeKelas())) return this.pindah(ke);
    const tanda = JSON.stringify([j.L2, j.L2tambahan, j.L3, j.L4, j.L5, j.L6, j.L8?.[0]]);
    const p = this.#periksa[L];
    // Isian tidak berubah sejak pemeriksaan (kartu dijawab atau belum): Lanjut meneruskan (tidak pernah menghalangi)
    if (p?.tanda === tanda) return this.pindah(ke);
    if (PERIKSA[L]) await this.#pemeriksa();
    const kejujuran = Boolean(PERIKSA[L]) && !this.keadaan.kejujuran;
    if (kejujuran) this.keadaan.kejujuran = true;
    const giliran = (this.#periksa[L] = { tanda });
    const hasil = await this.#kartu(id, sec.querySelector(".periksa-tempat"), { ulang: true, kejujuran, fokus: true });
    if (this.keadaan.langkah !== L || this.#periksa[L] !== giliran) return;
    if (hasil?.tindakan === "lanjut") this.pindah(ke);
    else if (hasil?.tindakan === "kembali-ke-isian") [...sec.querySelectorAll("textarea, input[type=text]")].find((x) => !x.value.trim())?.focus();
    else if (hasil?.tindakan === "buka-peta-pasal") sec.querySelector("#cari-pasal")?.focus();
  }

  async #pemeriksa() {
    if (this.#modul.periksa) return;
    this.#modul.periksa = await import("../inti/periksa-lkpd.js");
    if (!this.pasal.length) this.pasal = (await ambilData("pasal")).pasal;
    const f = this.#modul.periksa.pemeriksaLkpd(() => ({ kasus: this.data, jawaban: this.jawaban, pasal: this.pasal }));
    for (const nama in f) percakapan.daftarkanPemeriksa(nama, f[nama]);
  }

  /* ------------------------------ simpan (04 §8; IM-18) ------------------------------ */

  /** Ke lkpd.{n}; isian L0 tidak pernah ikut. Mode kelas: tidak menyimpan apa pun. */
  simpan(status = false) {
    clearTimeout(this.#pewaktu);
    if (modeKelas() || !this.data) return;
    const { langkah, jauh, jawaban, kartu, kejujuran } = this.keadaan;
    const baru = { langkah, jauh, jawaban, kartu, kejujuran };
    const { diperbarui, ...lama } = penyimpanan.baca(`lkpd.${this.n}`) ?? {};
    if (JSON.stringify(lama) === JSON.stringify(baru)) return;
    penyimpanan.tulis(`lkpd.${this.n}`, { ...baru, diperbarui: new Date().toISOString() });
    this.#pernah = true;
    if (!status) return;
    const s = this.#el.tempat?.querySelector("[data-status-simpan]");
    if (s) {
      s.replaceChildren(ikon("ikon-berhasil"), buat("span", "", TEKS.tersimpan));
      s.classList.remove("tampak");
      void s.offsetWidth; // mulai ulang animasi IM-18
      s.classList.add("tampak");
    }
    if (!this.#diumumkan) {
      this.#diumumkan = true;
      umumkan(TEKS.tersimpan);
    }
    this.dispatchEvent(new CustomEvent("nw:tersimpan", { bubbles: true }));
  }

  /** Ulangi percakapan: kartu LKPD ini boleh tampil lagi; isian tidak dihapus (02 §12). */
  #ulangi() {
    Object.assign(this.keadaan, { kartu: [], kejujuran: false });
    this.#periksa = {};
    for (const panel of this.#panel.values()) for (const t of panel.querySelectorAll(".kartu-tempat")) t.replaceChildren();
    this.simpan();
    const L = this.keadaan.langkah;
    if (MASUK[L]) this.#kartu(MASUK[L], this.#panel.get(L)?.querySelector(".kartu-tempat"));
  }
}

/* Sumber isian lkpd.* untuk naskah (04 §7.6). id dan tema dari halaman, agar N-LK-01 tidak menunggu data. */
percakapan.daftarkanSumber("lkpd", (nama) => {
  const el = document.querySelector("nw-lkpd");
  const j = el?.jawaban ?? {};
  return {
    id: el?.getAttribute("kasus"),
    tema: document.querySelector("#judul [data-asal]")?.textContent,
    isianTambahanL2: el?.data?.isianTambahanL2?.teks,
    L2: j.L2,
    L3: j.L3,
    judulPoster: j.L8?.[0],
    jumlahPasal: String(j.L4?.pasal?.length ?? 0),
    jumlahUpaya: String((j.L6 ?? []).filter((u) => isi(u?.teks)).length),
    pihakUpaya: el?.data?.pihakUpaya,
  }[nama];
});

if (!customElements.get("nw-lkpd")) customElements.define("nw-lkpd", NwLkpd);
