/* Neraca Warga · halaman/guru-penilaian.js · Mode Guru: penilaian (docs/spek/NW-11.md R4.2, R4.9–R4.11).
   - Kalkulator nilai TP (tidak menyimpan apa pun).
   - Rambu jawaban LKPD dari lkpd.json: hanya butir berstatus "disetujui", tanda (M) tidak ditampilkan
     (keputusan YAN GT-02 T7 butir 3); data JSON tidak diubah.
   - Tombol cetak: lembar disusun saat ditekan (inti/cetak-guru.js), lalu dialog cetak peramban terbuka;
     html[data-cetak] membuat cetak.css hanya mencetak lembar itu, dibersihkan setelah afterprint. */

import "../komponen/nw-kalkulator-tp.js";
import { ambilData } from "../inti/data.js";

const akar = document.documentElement;

/* ------------------------------ Rambu jawaban ------------------------------ */

function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}

/** Teks rambu tanpa tanda asal pasal " (M)". */
export function tanpaTanda(teks) {
  return String(teks).replace(/ \(M\)/g, "");
}

async function siapkanRambu() {
  const wadah = document.querySelector("[data-rambu]");
  if (!wadah) return;
  try {
    const lkpd = await ambilData("lkpd");
    const isi = [];
    for (const k of lkpd.kasus) {
      const butir = (k.rambu?.butir ?? []).filter((b) => b.status === "disetujui");
      if (butir.length === 0) continue;
      const lipat = buat("details", "rambu-lkpd");
      lipat.open = isi.length === 0;
      const ringkas = buat("summary");
      const tema = buat("span", "", k.tema);
      tema.dataset.asal = "modul";
      ringkas.append(buat("span", "rambu-nomor", `LKPD ${k.id}`), " ", tema);
      const dl = buat("dl", "rambu-isi");
      for (const b of butir) {
        const baris = buat("div", "rambu-butir");
        baris.dataset.kode = b.kode;
        baris.append(buat("dt", "", b.aspek), buat("dd", "", tanpaTanda(b.teks)));
        dl.append(baris);
      }
      lipat.append(ringkas, dl);
      isi.push(lipat);
    }
    wadah.replaceChildren(...isi);
  } catch (galat) {
    console.warn(galat);
  }
}

/* ------------------------------ Cetak ------------------------------ */

let modulCetak = null;

function bersihkan() {
  delete akar.dataset.lembar;
  const lembar = document.getElementById("lembar-cetak");
  if (lembar) {
    lembar.hidden = true;
    lembar.replaceChildren();
  }
}

function siapkanCetak() {
  const kisi = document.querySelector("[data-cetak-kartu]");
  const lembar = document.getElementById("lembar-cetak");
  if (!kisi || !lembar) return;
  kisi.addEventListener("click", async (e) => {
    const tombol = e.target instanceof Element ? e.target.closest("button[data-cetak]") : null;
    if (!tombol) return;
    try {
      modulCetak ??= import("../inti/cetak-guru.js");
      const { susunLembar } = await modulCetak;
      await susunLembar(tombol.dataset.cetak, lembar);
      lembar.hidden = false;
      akar.dataset.lembar = tombol.dataset.cetak;
      window.print();
    } catch (galat) {
      console.warn(galat);
      bersihkan();
    }
  });
  window.addEventListener("afterprint", bersihkan);
}

siapkanRambu();
siapkanCetak();
