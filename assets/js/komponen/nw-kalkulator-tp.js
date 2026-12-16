/* Neraca Warga · komponen/nw-kalkulator-tp.js · kalkulator nilai TP dan predikat sikap (02 §10.3, §10.5, §10.6;
   01 FR-105; docs/spek/NW-11.md R4.9). TIDAK MENYIMPAN APA PUN: tanpa penyimpanan, formulir autocomplete="off".
   - Nilai dihitung langsung saat angka berubah; galat tampil setelah interaksi (:user-invalid, MWG
     validate-input-after-interaction) dan id galat masuk aria-describedby hanya selama kolom tidak sah.
   - Rumus dengan bilangan bulat: 6 × nilai TP = 4 × post-test + 2 × rubrik; dibulatkan, setengah ke atas.
   - Hasil diumumkan sekali setelah semua kolom sah dan berhenti diubah (satu live region halaman). */

import { ambilData } from "../inti/data.js";
import { ikon } from "../inti/ikon.js";
import { umumkan } from "../inti/pengumuman.js";
import { daftarIndonesia } from "../inti/isian.js";
import { TEKS_GURU as T } from "../inti/teks-guru.js";

const ANGKA = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });
const TUNDA = 800;
// Rentang predikat sikap (02 §10.3): batas bawah rata-rata → indeks skala rubrik (4 Sangat Baik … 1 Perlu Bimbingan)
const PREDIKAT = [[3.5, 4], [2.5, 3], [1.5, 2], [1, 1]];

/** Nilai TP bulat dan uraiannya. benar: 0–5; rubrik: jumlah skor indikator; maks: skor maksimal (8 atau 4). */
export function hitungTP(benar, rubrik, maks) {
  const postTest = benar * 20;
  const enamKali = 4 * postTest + (200 * rubrik) / maks; // 6 × nilai TP, bilangan bulat untuk maks 8 dan 4
  const nilai = Math.floor((enamKali + 3) / 6);
  return { postTest, nilaiRubrik: (rubrik * 100) / maks, mentah: enamKali / 6, nilai };
}

/** Keterangan menurut aturan 02 §10.6 (H-GURU-21). */
export function keterangan([a, b]) {
  const daftarTP = (xs) => daftarIndonesia(xs.map(String)).replace(/ dan /, " dan TP ");
  const tercapai = [a, b].map((n) => n >= 66);
  const tinggi = [1, 2].filter((tp, i) => [a, b][i] >= 86);
  if (tercapai[0] && tercapai[1]) return tinggi.length ? T.pengayaan(daftarTP(tinggi)) : T.tanpaRemedial;
  const seluruh = [1, 2].filter((tp, i) => !tercapai[i] && [a, b][i] <= 40);
  const sebagian = [1, 2].filter((tp, i) => !tercapai[i] && [a, b][i] > 40);
  const bagian = [];
  if (seluruh.length) bagian.push([seluruh[0], T.penjelasanUlang(daftarTP(seluruh))]);
  if (sebagian.length) bagian.push([sebagian[0], T.tutorSebaya(daftarTP(sebagian))]);
  let teks = bagian.sort((x, y) => x[0] - y[0]).map(([, t]) => t).join("; ");
  teks = teks.charAt(0).toUpperCase() + teks.slice(1);
  if (tinggi.length) {
    const belum = [1, 2].filter((tp, i) => !tercapai[i]);
    teks += `. ${T.pengayaanBelum(daftarTP(belum))}`;
  }
  return teks;
}

/** Predikat sikap dari empat skor 1–4. */
export function predikatSikap(skor, skala) {
  const rata = skor.reduce((x, y) => x + y, 0) / skor.length;
  const [, n] = PREDIKAT.find(([batas]) => rata >= batas) ?? PREDIKAT.at(-1);
  return { rata, label: skala.find((s) => s.skor === n)?.label ?? "" };
}

class NwKalkulatorTp extends HTMLElement {
  #ac = null;
  #rubrik = null;
  #pewaktu = 0;
  #terakhir = "";

  connectedCallback() {
    this.#ac?.abort();
    this.#ac = new AbortController();
    const { signal } = this.#ac;
    const form = this.querySelector(".kalkulator-form");
    // Isian tidak dipulihkan peramban (autocomplete="off") dan selalu mulai kosong
    for (const kolom of this.querySelectorAll("input")) kolom.value = "";
    form?.addEventListener("input", () => this.#hitung(), { signal });
    // Galat dicek saat kolom ditinggalkan atau berubah (setelah interaksi)
    form?.addEventListener("change", (e) => this.#tandai(e.target), { signal });
    form?.addEventListener("focusout", (e) => this.#tandai(e.target), { signal });
    ambilData("rubrik")
      .then((r) => {
        this.#rubrik = r;
        this.#hitung();
      })
      .catch((galat) => console.warn(galat));
  }

  disconnectedCallback() {
    this.#ac?.abort();
    clearTimeout(this.#pewaktu);
  }

  #tandai(kolom) {
    if (!(kolom instanceof HTMLInputElement)) return;
    const galat = kolom.dataset.error;
    const ket = (kolom.getAttribute("aria-describedby") ?? "").split(/\s+/).filter((x) => x && x !== galat);
    const salah = (!kolom.validity.valid && kolom.value !== "") || kolom.validity.badInput;
    if (salah) ket.push(galat);
    kolom.setAttribute("aria-describedby", ket.join(" "));
    // MWG validate-input-after-interaction: aria-invalid mengikuti keadaan :user-invalid
    kolom.toggleAttribute("aria-invalid", salah);
  }

  #angka(kolom) {
    const k = this.querySelector(`[data-kolom="${kolom}"]`);
    if (!k || k.value === "" || !k.validity.valid) return null;
    return Number(k.value);
  }

  #hitung() {
    if (!this.#rubrik) return;
    const v = Object.fromEntries(["benar1", "benar2", "ind1", "ind2", "ind3"].map((k) => [k, this.#angka(k)]));
    const lengkap = Object.values(v).every((x) => x !== null);
    const hasil = lengkap ? [hitungTP(v.benar1, v.ind1 + v.ind2, 8), hitungTP(v.benar2, v.ind3, 4)] : null;
    const kartu = this.querySelectorAll(".hasil-tp");
    kartu.forEach((k, i) => this.#tulisKartu(k, hasil?.[i]));
    const ket = this.querySelector("[data-keterangan]");
    ket.replaceChildren();
    if (hasil) {
      ket.append(Object.assign(document.createElement("strong"), { textContent: T.keterangan }), ` ${keterangan(hasil.map((h) => h.nilai))}`);
    } else {
      ket.textContent = T.isiKolom;
    }
    this.#sikap();
    this.#jadwalkanPengumuman(hasil);
  }

  #kategori(n) {
    return this.#rubrik.kktp.interval.find((x) => n >= x.min && n <= x.max);
  }

  #tulisKartu(kartu, h) {
    const out = kartu.querySelector("[data-nilai]");
    const uraian = kartu.querySelector("[data-uraian]");
    const lanjut = kartu.querySelector("[data-lanjut]");
    if (!h) {
      out.value = "–";
      uraian.replaceChildren();
      lanjut.replaceChildren();
      kartu.removeAttribute("data-tercapai");
      return;
    }
    out.value = String(h.nilai);
    const bulat = Number.isInteger(h.mentah);
    uraian.replaceChildren(`(2×${ANGKA.format(h.postTest)} + ${ANGKA.format(h.nilaiRubrik)}) : 3 = ${bulat ? "" : `${ANGKA.format(h.mentah)} → `}`);
    uraian.append(Object.assign(document.createElement("strong"), { textContent: String(h.nilai) }));
    const k = this.#kategori(h.nilai);
    const capai = h.nilai >= 66;
    kartu.dataset.tercapai = String(capai);
    lanjut.replaceChildren(ikon(capai ? "ikon-berhasil" : "ikon-info"), document.createTextNode(`${k.kategori} · ${k.tindakLanjut}`));
  }

  #sikap() {
    const kolom = [...this.querySelectorAll("[data-sikap]")];
    const out = this.querySelector("[data-sikap-hasil]");
    if (!out) return;
    const skor = kolom.map((k) => (k.value !== "" && k.validity.valid ? Number(k.value) : null));
    if (skor.some((x) => x === null)) {
      out.value = T.isiSikap;
      return;
    }
    const { rata, label } = predikatSikap(skor, this.#rubrik.skala);
    out.value = T.rataRata(new Intl.NumberFormat("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(rata), label);
  }

  #jadwalkanPengumuman(hasil) {
    clearTimeout(this.#pewaktu);
    if (!hasil) return;
    const teks = hasil.map((h, i) => `Nilai TP ${i + 1}: ${h.nilai}, ${this.#kategori(h.nilai).kategori.toLowerCase()}.`).join(" ");
    if (teks === this.#terakhir) return;
    this.#pewaktu = setTimeout(() => {
      this.#terakhir = teks;
      umumkan(teks);
    }, TUNDA);
  }
}

if (!customElements.get("nw-kalkulator-tp")) customElements.define("nw-kalkulator-tp", NwKalkulatorTp);
