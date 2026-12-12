/* Neraca Warga · komponen/lkpd-ringkasan.js · Langkah L10 LKPD: lembar ringkasan A4, Cetak/Simpan PDF,
   Salin teks (02 §5.6 L10; 03 §9; IM-24; MWG copy-button). Dimuat nw-lkpd dengan import() saat L10 dicapai.
   Isian L0 (kelompok, kelas, anggota) hanya dibaca dari memori halaman; tidak pernah disimpan. */

import { ikon } from "../inti/ikon.js";
import { TEKS_LKPD as T } from "../inti/teks-lkpd.js";
import { buat } from "./nw-lkpd.js";
import "./nw-salin.js";

const isi = (t) => typeof t === "string" && t.trim() !== "";

function bagian(judul, baris) {
  const sec = buat("section", "lembar-bagian");
  sec.append(judul);
  const ada = baris.filter((b) => b);
  if (!ada.length) {
    const g = buat("p", "garis-jawaban");
    g.setAttribute("aria-hidden", "true");
    sec.append(g);
  } else {
    for (const b of ada) sec.append(b);
  }
  return sec;
}

function baris(label, teks) {
  if (!isi(teks)) return null;
  const p = buat("p");
  if (label) p.append(buat("strong", "", `${label}: `));
  p.append(document.createTextNode(teks));
  return p;
}

function judulModul(nomor, teks) {
  const h = buat("h4");
  h.append(buat("span", "", `(${nomor})`), document.createTextNode(" "), buat("span", "", teks));
  h.lastChild.dataset.asal = "modul";
  return h;
}

function lembar(lkpd) {
  const { data, bersama, jawaban: j, memoriL0: m } = lkpd;
  const art = buat("article", "lembar-ringkasan");
  art.id = "lembar-ringkasan";
  art.setAttribute("aria-label", T.pratinjauLembar);
  const tema = buat("h3", "", data.tema);
  tema.dataset.asal = "modul";
  art.append(buat("p", "lembar-kepala", T.kepalaLembar(lkpd.n, m.kelompok.trim())));
  const identitas = [baris(T.kelas, m.kelas), baris(T.anggota, m.anggota)].filter(Boolean);
  art.append(tema, ...identitas);
  const L2tambahan = data.isianTambahanL2 ? baris(data.isianTambahanL2.teks, j.L2tambahan) : null;
  const pasal = (j.L4?.pasal ?? []).map((id) => {
    const p = lkpd.pasal.find((x) => x.id === id);
    return p ? baris(p.label, j.L4.alasan?.[id] ?? "") ?? baris("", p.label) : null;
  });
  art.append(bagian(judulModul(1, data.labelKolom[0]), [
    L2tambahan,
    baris(bersama.judulLangkah.L2.split(": ")[1], j.L2),
    baris(bersama.judulLangkah.L3.split(": ")[1], j.L3),
    ...pasal,
  ]));
  art.append(bagian(judulModul(2, data.labelKolom[1]), data.pihakDampak.map((p) => baris(T.dampakBagi(p), j.L5?.[p]))));
  const upaya = (j.L6 ?? []).filter((u) => isi(u.teks)).map((u, k) => {
    const ket = [u.pihak.join(", "), u.hukum ? T.penegakanHukum.toLowerCase() : ""].filter(Boolean).join("; ");
    return baris(ket ? `${T.upayaKe(k + 1)} (${ket})` : T.upayaKe(k + 1), u.teks);
  });
  art.append(bagian(judulModul(3, data.labelKolom[2]), upaya));
  art.append(bagian(buat("h4", "", bersama.judulLangkah.L8), bersama.kerangkaPoster.butir.map((l, k) => baris(l, j.L8?.[k]))));
  art.append(bagian(buat("h4", "", bersama.judulLangkah.L9), bersama.evaluasiProses.butir.map((l, k) => baris(l.charAt(0).toUpperCase() + l.slice(1), j.L9?.[k]))));
  return art;
}

export function bangun(lkpd) {
  const aksi = buat("div", "aksi-ringkasan");
  const cetak = buat("button", "tombol tombol-utama");
  cetak.type = "button";
  cetak.append(ikon("ikon-cetak"), document.createTextNode(T.cetak));
  cetak.addEventListener("click", () => window.print());
  const salin = document.createElement("nw-salin");
  salin.setAttribute("untuk", "#lembar-ringkasan");
  salin.setAttribute("label", T.salinTeks);
  aksi.append(cetak, salin);
  return [lembar(lkpd), aksi];
}

/** Panel L10 disimpan selama kunjungan; lembar dibangun ulang dari jawaban terbaru setiap kali tampil. */
export function segarkan(lkpd, panel) {
  panel.querySelector(".lembar-ringkasan")?.replaceWith(lembar(lkpd));
}
