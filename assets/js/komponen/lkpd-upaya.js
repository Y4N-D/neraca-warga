/* Neraca Warga · komponen/lkpd-upaya.js · Langkah L6 LKPD: daftar upaya, minimal dua (02 §5.6 L6; IM-17;
   UJ-S4; MWG validate-input-after-interaction, accessible-error-announcement). Dimuat nw-lkpd dengan import(). */

import { ikon } from "../inti/ikon.js";
import { umumkan } from "../inti/pengumuman.js";
import { TEKS_LKPD as T } from "../inti/teks-lkpd.js";
import { buat, kolom } from "./nw-lkpd.js";

const BATAS = 6;
const ID_GALAT = "galat-upaya";
const berisi = (u) => typeof u?.teks === "string" && u.teks.trim() !== "";

function jumlah(lkpd) {
  return (lkpd.jawaban.L6 ?? []).filter(berisi).length;
}

function perbaruiHitung(lkpd, sec) {
  const p = sec.querySelector(".hitung-upaya");
  if (!p) return;
  const n = jumlah(lkpd);
  const cukup = n >= 2;
  const sebelum = p.classList.contains("terpenuhi");
  p.classList.toggle("terpenuhi", cukup);
  p.replaceChildren(ikon(cukup ? "ikon-centang" : "ikon-info"), buat("span", "", cukup ? T.upayaTerpenuhi(n) : T.hitungUpaya(n)));
  if (cukup && !sebelum) umumkan(T.upayaTerpenuhi(n)); // IM-17: diumumkan sekali saat syarat terpenuhi
  if (cukup) hapusGalat(sec);
}

function hapusGalat(sec) {
  const galat = sec.querySelector(`#${ID_GALAT}`);
  if (!galat) return;
  const k = sec.querySelector('[aria-invalid="true"]');
  if (k) {
    k.setAttribute("aria-invalid", "false");
    k.setAttribute("aria-describedby", (k.getAttribute("aria-describedby") ?? "").replace(ID_GALAT, "").trim());
    if (!k.getAttribute("aria-describedby")) k.removeAttribute("aria-describedby");
  }
  galat.remove();
}

function butirUpaya(lkpd, sec, u, k) {
  const li = buat("li", "upaya");
  const isian = kolom(T.upayaKe(k + 1), u.teks, (v) => { u.teks = v; perbaruiHitung(lkpd, sec); });
  isian.querySelector("textarea").setAttribute("aria-invalid", "false");
  const fs = buat("fieldset", "chip-tanya");
  fs.append(buat("legend", "label-kolom", T.siapaPelaku));
  for (const pihak of lkpd.data.pihakUpaya) {
    const lab = buat("label", "chip");
    const c = buat("input");
    c.type = "checkbox";
    c.checked = u.pihak.includes(pihak);
    c.addEventListener("change", () => {
      u.pihak = lkpd.data.pihakUpaya.filter((p) => (p === pihak ? c.checked : u.pihak.includes(p)));
    });
    lab.append(c, buat("span", "", pihak));
    lab.lastChild.dataset.asal = "modul";
    fs.append(lab);
  }
  const hukum = buat("label", "centang-hukum");
  const ch = buat("input");
  ch.type = "checkbox";
  ch.checked = u.hukum === true;
  ch.addEventListener("change", () => { u.hukum = ch.checked; });
  hukum.append(ch, buat("span", "", T.penegakanHukum));
  li.append(isian, fs, hukum);
  return li;
}

export function bangun(lkpd, sec) {
  const j = lkpd.jawaban;
  if (!Array.isArray(j.L6)) j.L6 = [];
  while (j.L6.length < 2) j.L6.push({ teks: "", pihak: [], hukum: false });
  for (const u of j.L6) {
    u.pihak = Array.isArray(u.pihak) ? u.pihak : [];
    u.teks = typeof u.teks === "string" ? u.teks : "";
  }
  const hitung = buat("p", "hitung-upaya");
  const ol = buat("ol", "daftar-upaya");
  ol.setAttribute("role", "list");
  j.L6.forEach((u, k) => ol.append(butirUpaya(lkpd, sec, u, k)));
  const tambah = buat("button", "tombol tombol-kedua", T.tambahUpaya);
  tambah.type = "button";
  tambah.hidden = j.L6.length >= BATAS;
  tambah.addEventListener("click", () => {
    const u = { teks: "", pihak: [], hukum: false };
    j.L6.push(u);
    const li = butirUpaya(lkpd, sec, u, j.L6.length - 1);
    ol.append(li);
    tambah.hidden = j.L6.length >= BATAS;
    li.querySelector("textarea").focus();
    lkpd.simpan();
  });
  const bungkus = buat("p", "tambah-upaya");
  bungkus.append(tambah);
  queueMicrotask(() => perbaruiHitung(lkpd, sec));
  return [hitung, ol, bungkus];
}

/** Syarat tegas L6: minimal dua upaya berisi. Pesan dan fokus hanya setelah Lanjut (UJ-S4). */
export function syarat(lkpd, sec) {
  const daftar = lkpd.jawaban.L6 ?? [];
  if (jumlah(lkpd) >= 2) return true;
  hapusGalat(sec);
  const k = daftar.findIndex((u) => !berisi(u));
  const tujuan = sec.querySelectorAll(".daftar-upaya > li")[k];
  const kolomTeks = tujuan?.querySelector("textarea");
  if (!kolomTeks) return false;
  const galat = buat("p", "galat-isian");
  galat.id = ID_GALAT;
  galat.append(ikon("ikon-peringatan"), buat("span", "", T.upayaKosong(k + 1)));
  kolomTeks.after(galat);
  kolomTeks.setAttribute("aria-invalid", "true");
  kolomTeks.setAttribute("aria-describedby", `${kolomTeks.getAttribute("aria-describedby") ?? ""} ${ID_GALAT}`.trim());
  kolomTeks.focus(); // pembaca layar membacakan pesan bersama kolom (MWG accessible-error-announcement)
  return false;
}
