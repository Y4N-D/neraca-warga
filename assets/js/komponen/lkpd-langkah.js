/* Neraca Warga · komponen/lkpd-langkah.js · isi langkah L2–L9 LKPD, pertanyaan penuntun, dan bacaan terkait
   (02 §5.6–§5.10; IM-16; docs/spek/NW-08.md S4). Dimuat nw-lkpd dengan import() saat L2 pertama kali dicapai. */

import { ikon } from "../inti/ikon.js";
import { umumkan } from "../inti/pengumuman.js";
import { TEKS_LKPD as T } from "../inti/teks-lkpd.js";
import { buat, kolom } from "./nw-lkpd.js";

const kapital = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const BAGIAN = { permasalahan: 1, upaya: 2, ham: 3, "penegakan-hukum": 4 };

/** Kolom bertanda dari daftar label; nilai di jawaban[kunci][k] (L8, L9). */
function daftarKolom(lkpd, kunci, label, kelas) {
  const j = lkpd.jawaban;
  if (!Array.isArray(j[kunci])) j[kunci] = [];
  const grup = buat("div", kelas);
  label.forEach((l, k) => grup.append(kolom(kapital(l), j[kunci][k], (v) => { j[kunci][k] = v; }, { baris: 2 })));
  return grup;
}

function cekMandiri(lkpd) {
  const j = lkpd.jawaban;
  if (!Array.isArray(j.L7)) j.L7 = [];
  const ul = buat("ul", "cek-daftar");
  ul.setAttribute("role", "list");
  lkpd.bersama.cekMandiri.butir.forEach((b, k) => {
    const li = buat("li", "cek-butir");
    const c = buat("input");
    c.type = "checkbox";
    c.id = `cek-${k}`;
    c.checked = j.L7[k] === true;
    const lab = buat("label", "", b.teks);
    lab.htmlFor = c.id;
    // 02 §5.8: butir yang belum dicentang menyarankan langkah tujuan
    const kembali = buat("button", "cek-kembali", T.kembaliKe(Number(b.langkah.slice(1)) + 1));
    kembali.type = "button";
    kembali.addEventListener("click", () => lkpd.pindah(b.langkah));
    const tandai = () => {
      li.classList.toggle("dicentang", c.checked);
      kembali.hidden = c.checked;
    };
    c.addEventListener("change", () => {
      j.L7[k] = c.checked;
      tandai();
    });
    tandai();
    const teks = buat("div", "cek-teks");
    teks.append(lab, kembali);
    li.append(c, teks);
    ul.append(li);
  });
  return ul;
}

export function isi(lkpd, L, form) {
  const { jawaban: j, data, bersama } = lkpd;
  const judul = (x) => bersama.judulLangkah[x].split(": ")[1];
  const bagian = [];
  switch (L) {
    case "L2":
      bagian.push(lkpd.pertanyaan(1), kolom(judul("L2"), j.L2, (v) => { j.L2 = v; }, { baris: 4 }));
      if (data.isianTambahanL2) bagian.push(kolom(data.isianTambahanL2.teks, j.L2tambahan, (v) => { j.L2tambahan = v; }));
      break;
    case "L3":
      bagian.push(lkpd.pertanyaan(1), kolom(judul("L3"), j.L3, (v) => { j.L3 = v; }, { baris: 4 }));
      break;
    case "L4":
      bagian.push(lkpd.pertanyaan(1));
      break;
    case "L5": {
      if (!j.L5 || typeof j.L5 !== "object") j.L5 = {};
      const grup = buat("div", "isian-dampak");
      for (const p of data.pihakDampak) grup.append(kolom(T.dampakBagi(p), j.L5[p], (v) => { j.L5[p] = v; }));
      bagian.push(lkpd.pertanyaan(2), grup);
      break;
    }
    case "L6":
      bagian.push(lkpd.pertanyaan(3));
      break;
    case "L7":
      bagian.push(cekMandiri(lkpd));
      break;
    case "L8": {
      const cat = buat("p", "catatan-langkah");
      cat.append(ikon("ikon-info"), buat("span", "", bersama.kerangkaPoster.catatan));
      bagian.push(cat, daftarKolom(lkpd, "L8", bersama.kerangkaPoster.butir, "isian-poster"));
      break;
    }
    case "L9":
      bagian.push(daftarKolom(lkpd, "L9", bersama.evaluasiProses.butir, "isian-evaluasi"));
      break;
  }
  form.append(...bagian);
}

/** Butuh petunjuk? (satu per ketukan, "Petunjuk n/3") dan bacaan terkait, di L2–L6 (02 §5.4, §5.7). */
export function bantuan(lkpd, L, form) {
  const butir = lkpd.bersama.penuntun[L]?.butir;
  if (!butir) return;
  const wadah = buat("div", "petunjuk-lkpd");
  const tombol = buat("button", "tombol tombol-kedua");
  tombol.type = "button";
  tombol.setAttribute("aria-expanded", "false");
  tombol.append(ikon("ikon-petunjuk"), T.butuhPetunjuk);
  const kotak = buat("div", "petunjuk-isi");
  kotak.hidden = true;
  const hitung = buat("p", "petunjuk-hitung");
  const ol = buat("ol", "petunjuk-daftar");
  kotak.append(hitung, ol);
  tombol.addEventListener("click", () => {
    const n = ol.childElementCount + 1;
    if (n > butir.length) return;
    kotak.hidden = false;
    tombol.setAttribute("aria-expanded", "true");
    hitung.textContent = T.petunjukKe(n);
    ol.append(buat("li", "", butir[n - 1]));
    umumkan(`${T.petunjukKe(n)}. ${butir[n - 1]}`); // IM-16: petunjuk diumumkan lewat live region halaman
    if (n === butir.length) tombol.setAttribute("aria-disabled", "true");
  });
  wadah.append(tombol, kotak);

  const p = buat("p", "tautan-terkait");
  const span = buat("span");
  span.append(buat("span", "", `${T.bacaanTerkait}: `));
  lkpd.data.ruangBaca.forEach((href, k) => {
    const m = href.match(/^baca-([a-z-]+)\.html(?:#(.+))?$/);
    let label = `Bagian ${BAGIAN[m?.[1]]}`;
    if (m?.[2]?.startsWith("masalah-")) label += `, masalah ${m[2].slice(8)}`;
    else if (m?.[2] === "peta-pasal") label += ", Peta Pasal";
    const a = buat("a", "", label);
    a.href = href;
    span.append(...(k ? [" · "] : []), a);
  });
  p.append(ikon("ikon-ruang-baca"), span);
  form.append(wadah, p);
}
