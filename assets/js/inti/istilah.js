/* Neraca Warga · inti/istilah.js
   Istilah bertitik (IM-15; docs/spek/NW-05.md S4; 04 §6.1). Setiap <span data-istilah="id"> menjadi tombol
   yang membuka definisi dari glosarium.json lewat <dialog popover="auto"> (non-modal, light dismiss).
   Dibuka hanya dengan aktivasi (popovertarget), tanpa hover/interestfor dan tanpa anchor positioning
   (04 §11). Fokus pindah ke definisi setelah aktivasi dan kembali ke istilah saat ditutup
   (MWG tooltip bagian toggletip, html §4). Semua teks lewat textContent. */

import { ambilData } from "./data.js";
import { siapkanPopover } from "./polifil.js";
import { TEKS } from "./teks.js";

/** Membungkus kata asing (peta "asing" butir glosarium, ditulis *miring* di data) dengan lang yang tepat. */
function isiNama(el, teks, asing) {
  let sisa = String(teks).replace(/\*([^*]+)\*/g, "$1");
  const kata = Object.keys(asing ?? {});
  while (sisa) {
    let posisi = -1;
    let temu = "";
    for (const k of kata) {
      const i = sisa.indexOf(k);
      if (i >= 0 && (posisi < 0 || i < posisi)) { posisi = i; temu = k; }
    }
    if (posisi < 0) { el.append(sisa); break; }
    if (posisi > 0) el.append(sisa.slice(0, posisi));
    const s = document.createElement("span");
    s.lang = asing[temu];
    s.textContent = temu;
    el.append(s);
    sisa = sisa.slice(posisi + temu.length);
  }
}

function buatDefinisi(butir) {
  const id = `definisi-${butir.id}`;
  const d = document.createElement("dialog");
  d.className = "definisi";
  d.id = id;
  d.tabIndex = -1;
  d.setAttribute("aria-labelledby", `${id}-judul`);
  d.setAttribute("popover", "auto"); // setAttribute, bukan properti (catatan polifil MWG)
  const judul = document.createElement("p");
  judul.className = "definisi-judul";
  judul.id = `${id}-judul`;
  isiNama(judul, butir.istilah, butir.asing);
  const isi = document.createElement("p");
  isi.className = "definisi-isi";
  isi.textContent = butir.pengertian;
  const baris = document.createElement("p");
  baris.className = "definisi-tautan";
  const a = document.createElement("a");
  a.href = `glosarium.html#${butir.id}`;
  a.textContent = TEKS.lihatGlosarium;
  baris.append(a);
  const tutup = document.createElement("button");
  tutup.type = "button";
  tutup.className = "tombol tombol-kedua";
  tutup.setAttribute("popovertarget", id);
  tutup.setAttribute("popovertargetaction", "hide");
  tutup.textContent = TEKS.tutup;
  d.append(judul, isi, baris, tutup);
  return d;
}

export async function siapkanIstilah() {
  const span = [...document.querySelectorAll("span[data-istilah]")];
  if (!span.length) return;
  let data;
  try {
    await siapkanPopover();
    data = await ambilData("glosarium");
  } catch (galat) {
    console.warn(galat);
    return; // istilah tetap teks biasa
  }
  const peta = new Map((data?.istilah ?? []).map((b) => [b.id, b]));
  const main = document.querySelector("main");
  if (!main) return;
  const wadah = document.createElement("div");
  wadah.className = "wadah-definisi";
  const pemicu = new Map(); // id definisi → tombol istilah
  const dibuat = new Set();

  for (const s of span) {
    const butir = peta.get(s.dataset.istilah);
    if (!butir || dibuat.has(butir.id)) continue; // hanya kemunculan pertama per halaman
    dibuat.add(butir.id);
    const def = buatDefinisi(butir);
    wadah.append(def);
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "istilah";
    tombol.dataset.istilah = butir.id;
    tombol.setAttribute("popovertarget", def.id);
    tombol.setAttribute("aria-expanded", "false");
    tombol.append(...s.childNodes);
    s.replaceWith(tombol);
    pemicu.set(def.id, tombol);
  }
  if (!dibuat.size) return;
  main.append(wadah);

  // aria-expanded mengikuti keadaan popover; toggle tidak menggelembung → fase tangkap (MWG tooltip).
  document.addEventListener("toggle", (e) => {
    const d = e.target;
    if (!(d instanceof HTMLElement) || !d.classList.contains("definisi")) return;
    const tombol = pemicu.get(d.id);
    if (!tombol) return;
    const terbuka = e.newState === "open";
    tombol.setAttribute("aria-expanded", String(terbuka));
    if (terbuka) {
      d.focus({ preventScroll: true });
    } else {
      // Pemulihan fokus eksplisit bila fokus tertinggal di definisi atau jatuh ke <body> (polifil, Safari).
      const aktif = document.activeElement;
      if (!aktif || aktif === document.body || d.contains(aktif)) tombol.focus({ preventScroll: true });
    }
  }, true);
}

siapkanIstilah();
