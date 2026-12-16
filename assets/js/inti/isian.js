/* Neraca Warga · inti/isian.js
   Pembangun ucapan Nara dan pengisi {…} (docs/spek/NW-04.md S3.5, S3.6; NW-03 S5.4–S5.7).
   - Semua teks disisipkan lewat textContent; *miring* → <em>, **tebal** → <strong>. Tanpa innerHTML.
   - Teks yang masih memuat { atau } setelah diisi TIDAK pernah ditampilkan (pengaman S3.5 butir 5). */

import { TEKS } from "./teks.js";

const POLA_ISIAN = /\{([^{}]+)\}/g;
const POLA_PENEKANAN = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;

/* ------------------------------ nilai ------------------------------ */

/** "Ada" menurut NW-03 S5.6: bukan null/undefined, bukan teks kosong, bukan daftar kosong; angka 0 tetap ada. */
export function nilaiAda(nilai) {
  if (nilai === null || nilai === undefined) return false;
  if (typeof nilai === "string") return nilai.trim() !== "";
  if (Array.isArray(nilai)) return nilai.length > 0;
  if (typeof nilai === "number") return Number.isFinite(nilai);
  if (typeof nilai === "boolean") return nilai;
  if (typeof nilai === "object") return Object.values(nilai).some(nilaiAda);
  return false;
}

/** 80 karakter pertama, dipotong di batas kata, diberi "…" (02 §0.4, IM-30). */
export function gema(teks) {
  const bersih = String(teks ?? "").replace(/\s+/g, " ").trim().replace(/\.+$/, "");
  if (bersih.length <= 80) return bersih;
  const potong = bersih.slice(0, 80);
  const spasi = potong.lastIndexOf(" ");
  return `${(spasi > 40 ? potong.slice(0, spasi) : potong).replace(/[\s.,;:!?]+$/, "")}…`;
}

/** Gabungan daftar bahasa Indonesia: "A, B, dan C". */
export function daftarIndonesia(butir) {
  const isi = butir.map(String).filter((b) => b.trim() !== "");
  try {
    return new Intl.ListFormat("id", { style: "long", type: "conjunction" }).format(isi);
  } catch {
    if (isi.length <= 1) return isi.join("");
    if (isi.length === 2) return `${isi[0]} dan ${isi[1]}`;
    return `${isi.slice(0, -1).join(", ")}, dan ${isi.at(-1)}`;
  }
}

/**
 * Mengubah nilai mentah sumber menjadi teks tampilan menurut objek isian.
 * @param {*} nilai
 * @param {string|{sumber:string, ubah?:string, teks?:Record<string,string>}} isian
 * @returns {string|null}
 */
export function ubahNilai(nilai, isian) {
  if (!nilaiAda(nilai)) return null;
  const peta = typeof isian === "object" && isian.teks ? isian.teks : null;
  const ubah = typeof isian === "object" ? isian.ubah : undefined;
  const petakan = (v) => (peta ? (Object.hasOwn(peta, String(v)) ? peta[String(v)] : null) : v);

  if (Array.isArray(nilai)) {
    const daftar = nilai.map(petakan).filter((v) => v !== null && v !== undefined && String(v).trim() !== "");
    if (daftar.length === 0) return null;
    return ubah === "gema" ? gema(daftarIndonesia(daftar)) : daftarIndonesia(daftar);
  }
  if (typeof nilai === "object") return null;
  const hasil = petakan(nilai);
  if (hasil === null || hasil === undefined) return null;
  if (ubah === "gema") return gema(hasil);
  return String(hasil);
}

/**
 * Mengisi semua {nama} dalam teks. Mengembalikan null bila ada isian yang tidak dapat diisi.
 * @param {string} teks
 * @param {(nama: string) => string|null} cari
 */
export function isiTeks(teks, cari) {
  let gagal = false;
  const hasil = String(teks).replace(POLA_ISIAN, (_, nama) => {
    const nilai = cari(nama);
    if (nilai === null || nilai === undefined) {
      gagal = true;
      return "";
    }
    return String(nilai);
  });
  if (gagal) return null;
  return hasil;
}

/* ------------------------------ ucapan ------------------------------ */

/** Menambahkan teks ber-*miring* dan **tebal** ke induk sebagai simpul teks dan elemen. */
export function tambahPenekanan(induk, teks) {
  for (const bagian of teks.split(POLA_PENEKANAN)) {
    if (!bagian) continue;
    if (bagian.startsWith("**") && bagian.endsWith("**") && bagian.length > 4) {
      const el = document.createElement("strong");
      el.textContent = bagian.slice(2, -2);
      induk.append(el);
    } else if (bagian.startsWith("*") && bagian.endsWith("*") && bagian.length > 2) {
      const el = document.createElement("em");
      el.textContent = bagian.slice(1, -1);
      induk.append(el);
    } else {
      induk.append(document.createTextNode(bagian));
    }
  }
}

/**
 * Memilih teks segmen bersyarat (syarat → atau → cadangan), lalu mengisinya.
 * @returns {string|null} null bila segmen tidak ditampilkan
 */
function teksSegmen(segmen, konteks) {
  const kandidat = [];
  if (segmen.syarat !== undefined) {
    if (konteks.syarat(segmen.syarat)) kandidat.push(segmen.teks);
    for (const alt of segmen.atau ?? []) if (konteks.syarat(alt.syarat)) kandidat.push(alt.teks);
    if (segmen.cadangan !== null && segmen.cadangan !== undefined) kandidat.push(segmen.cadangan);
  } else {
    kandidat.push(segmen.teks);
    if (typeof segmen.cadangan === "string") kandidat.push(segmen.cadangan);
  }
  for (const k of kandidat) {
    if (typeof k !== "string") continue;
    const terisi = isiTeks(k, konteks.isian);
    if (terisi === null) continue;
    if (/[{}]/.test(terisi)) {
      console.warn(`[Neraca Warga] Teks dengan {…} mentah tidak ditampilkan: "${terisi}"`);
      continue;
    }
    return terisi;
  }
  if (segmen.syarat === undefined && kandidat.length) {
    console.warn(`[Neraca Warga] Isian tidak dapat diisi dan tidak ada cadangan: "${segmen.teks}"`);
  }
  return null;
}

function bangunSebaris(segmen, teks) {
  if (segmen.gaya === "kutipan") {
    const q = document.createElement("q");
    q.className = "kutipan-modul";
    if (segmen.asal) q.dataset.asal = segmen.asal;
    tambahPenekanan(q, teks);
    return q;
  }
  if (segmen.gaya === "keterangan") {
    const s = document.createElement("small");
    s.className = "keterangan";
    if (segmen.asal) s.dataset.asal = segmen.asal;
    tambahPenekanan(s, teks);
    return s;
  }
  if (segmen.asal === "modul" || segmen.asal === "adaptasi") {
    const span = document.createElement("span");
    span.dataset.asal = segmen.asal;
    tambahPenekanan(span, teks);
    return span;
  }
  const frag = document.createDocumentFragment();
  tambahPenekanan(frag, teks);
  return frag;
}

/**
 * Membangun isi satu gelembung Nara dari daftar segmen (NW-03 S5.4).
 * @param {Array<object>} daftarSegmen
 * @param {{ isian:(nama:string)=>string|null, syarat:(s:string|string[])=>boolean, tautanBantuan:string }} konteks
 * @returns {{ blok: HTMLElement[], aksi: string[], kosong: boolean }}
 */
export function bangunUcapan(daftarSegmen, konteks) {
  const blok = [];
  const aksi = [];
  let paragraf = null;
  let adaIsi = false;

  const pastikanParagraf = () => {
    if (!paragraf) {
      paragraf = document.createElement("p");
      if (blok.length === 0) {
        const label = document.createElement("span");
        label.className = "visually-hidden";
        label.textContent = TEKS.labelNara;
        paragraf.append(label);
      }
      blok.push(paragraf);
    } else {
      paragraf.append(document.createTextNode(" "));
    }
    return paragraf;
  };

  for (const segmen of daftarSegmen ?? []) {
    if (!segmen || typeof segmen !== "object") continue;
    if (segmen.aksi) {
      aksi.push(segmen.aksi);
      continue;
    }
    if (segmen.tautan) {
      const a = document.createElement("a");
      const href = segmen.tautan.href === "#butuh-bantuan" && !document.getElementById("butuh-bantuan")
        ? "tentang.html#butuh-bantuan"
        : segmen.tautan.href;
      a.href = href;
      a.textContent = segmen.tautan.label;
      pastikanParagraf().append(a);
      adaIsi = true;
      continue;
    }
    if (Array.isArray(segmen.daftar)) {
      const butirTampil = [];
      for (const butir of segmen.daftar) {
        const teks = teksSegmen(butir, konteks);
        if (teks === null) continue;
        const li = document.createElement("li");
        if (butir.label) {
          // Label butir tampil sebagai pil (NW-06 S6.2); titik dua tetap terbaca pembaca layar
          const s = document.createElement("strong");
          s.className = "label-butir";
          s.textContent = butir.label;
          const titikDua = document.createElement("span");
          titikDua.className = "visually-hidden";
          titikDua.textContent = ":";
          li.append(s, titikDua, document.createTextNode(" "));
        }
        tambahPenekanan(li, teks);
        butirTampil.push(li);
      }
      if (butirTampil.length) {
        if (blok.length === 0) pastikanParagraf();
        const daftar = document.createElement(segmen.bernomor ? "ol" : "ul");
        daftar.append(...butirTampil);
        blok.push(daftar);
        paragraf = null;
        adaIsi = true;
      }
      continue;
    }
    const teks = teksSegmen(segmen, konteks);
    if (teks === null) continue;
    pastikanParagraf().append(bangunSebaris(segmen, teks));
    adaIsi = true;
  }
  // Paragraf yang hanya berisi label tersembunyi tidak perlu ditampilkan.
  if (!adaIsi) return { blok: [], aksi, kosong: true };
  return { blok, aksi, kosong: false };
}
