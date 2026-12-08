/* Neraca Warga · inti/notifikasi.js
   Notifikasi lencana (IM-21; docs/spek/NW-04.md S8.2; MWG persistent-toast-notifications).
   - popover="manual" di dalam satu wadah role="region" bernama; tetap tampil sampai ditutup.
   - Tidak merebut fokus; ditunda selama ada dialog modal dan sesaat setelah fokus dipindah;
     teks yang terlihat diumumkan lewat #pengumuman (ariaNotify sengaja tidak dipakai, 04 §11).
   - Isi notifikasi juga tersedia di daftar lencana Beranda. */

import { TEKS } from "./teks.js";
import { ikon } from "./ikon.js";
import { umumkan } from "./pengumuman.js";
import { siapkanPopover } from "./polifil.js";

const TUNDA_FOKUS = 1000;
const TUNDA_DIALOG = 300;
let wadah = null;
let antrean = Promise.resolve();
let fokusTerakhirBerpindah = 0;

document.addEventListener("focusin", () => {
  fokusTerakhirBerpindah = performance.now();
});

const tunggu = (md) => new Promise((r) => setTimeout(r, md));

function pastikanWadah() {
  if (wadah?.isConnected) return wadah;
  wadah = document.createElement("div");
  wadah.className = "wadah-notifikasi";
  wadah.setAttribute("role", "region");
  wadah.setAttribute("aria-label", TEKS.wilayahNotifikasi);
  document.body.append(wadah);
  return wadah;
}

async function tungguDialogTertutup() {
  for (;;) {
    const dialog = document.querySelector("dialog:modal");
    if (!dialog) return;
    await new Promise((r) => dialog.addEventListener("close", r, { once: true }));
    await tunggu(TUNDA_DIALOG);
  }
}

function sembunyikan(notif) {
  const sebelumnya = notif._fokusSebelumnya;
  const berfokus = notif.contains(document.activeElement);
  try {
    notif.hidePopover();
  } catch {
    /* sudah tertutup */
  }
  notif.remove();
  if (berfokus) {
    const berikut = wadah?.querySelector(".notifikasi button");
    if (berikut) berikut.focus();
    else if (sebelumnya?.isConnected) sebelumnya.focus();
  }
}

async function tampilkan(lencana) {
  await siapkanPopover();
  await tungguDialogTertutup();
  const sisa = TUNDA_FOKUS - (performance.now() - fokusTerakhirBerpindah);
  if (sisa > 0) await tunggu(sisa);
  await tungguDialogTertutup();

  const notif = document.createElement("div");
  notif.className = "notifikasi";
  notif.setAttribute("popover", "manual"); // setAttribute, bukan properti IDL (catatan polifil MWG)
  notif.dataset.lencana = lencana.id;
  const isi = document.createElement("div");
  isi.className = "notifikasi-isi";
  const judul = document.createElement("p");
  const kuat = document.createElement("strong");
  kuat.textContent = lencana.nama;
  judul.append(document.createTextNode(`${TEKS.lencanaBaru} `), kuat);
  const syarat = document.createElement("p");
  syarat.className = "notifikasi-syarat";
  syarat.textContent = lencana.syaratTeks ?? "";
  isi.append(judul, syarat);
  const tutup = document.createElement("button");
  tutup.type = "button";
  tutup.className = "tombol tombol-kedua";
  tutup.append(ikon("ikon-tutup"), document.createTextNode(TEKS.tutup));
  tutup.addEventListener("click", () => sembunyikan(notif));
  notif.append(ikon("ikon-lencana"), isi, tutup);
  notif._fokusSebelumnya = document.activeElement;

  pastikanWadah().append(notif);
  try {
    notif.showPopover();
  } catch (galat) {
    console.warn(galat);
  }
  umumkan(`${TEKS.lencanaBaru} ${lencana.nama}. ${lencana.syaratTeks ?? ""}`.trim());
}

/** Menampilkan notifikasi lencana; panggilan beruntun diantrekan. */
export function notifikasiLencana(lencana) {
  antrean = antrean.then(() => tampilkan(lencana)).catch((galat) => console.warn(galat));
  return antrean;
}
