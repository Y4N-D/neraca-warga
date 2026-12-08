/* Neraca Warga · inti/progres.js
   Progres di perangkat dan lencana (04 §6.1, §8; docs/spek/NW-04.md S7, S8).
   - Setiap fungsi baca memeriksa jenis nilai; nilai yang bentuknya salah dianggap tidak ada.
   - Lencana dicatat apa pun statusnya; tampil hanya bila disetujui atau ?pratinjau=draf (P1). */

import * as penyimpanan from "./penyimpanan.js";
import { ambilData, modePratinjau } from "./data.js";
import { nilaiAda } from "./isian.js";

export const STASIUN = ["mulai", "amati", "selidiki", "uji", "renungkan", "berkarya"];
const NAMA_STASIUN = { mulai: "Mulai", amati: "Amati", selidiki: "Selidiki", uji: "Uji", renungkan: "Renungkan", berkarya: "Berkarya" };
const URUTAN_STATUS = ["belum", "sedang", "selesai"];
export const BAGIAN_RUANG_BACA = ["permasalahan", "upaya", "ham", "penegakanHukum"];
const POLA_TERAKHIR = /^(mulai|amati|selidiki|kasus-[1-4]|uji|renungkan|berkarya)\.html$/;

function objek(jalur) {
  const v = penyimpanan.baca(jalur);
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
}

function daftarTeks(jalur) {
  const v = penyimpanan.baca(jalur);
  return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
}

export function modeKelas() {
  return penyimpanan.baca("pengaturan.modeKelas") === true;
}

function berubah() {
  document.dispatchEvent(new CustomEvent("nw:progres-berubah"));
}

/* ------------------------------ stasiun ------------------------------ */

/** @returns {"belum"|"sedang"|"selesai"} */
export function statusStasiun(nama) {
  const v = objek("progres.stasiun")[nama];
  return URUTAN_STATUS.includes(v) ? v : "belum";
}

/** Status tidak pernah turun (selesai tidak menjadi sedang). */
export function tandaiStasiun(nama, status) {
  if (!STASIUN.includes(nama) || !URUTAN_STATUS.includes(status)) return;
  if (URUTAN_STATUS.indexOf(status) <= URUTAN_STATUS.indexOf(statusStasiun(nama))) return;
  penyimpanan.tulis(`progres.stasiun.${nama}`, status);
  berubah();
}

/** Dipanggil app.js di setiap halaman. Hanya halaman stasiun yang mengubah progres (P5). */
export function tandaiKunjungan() {
  const n = Number(document.body?.dataset.stasiun);
  if (!Number.isInteger(n) || n < 1 || n > 6) return;
  const berkas = `${document.body.dataset.halaman}.html`;
  if (!POLA_TERAKHIR.test(berkas)) return;
  const nama = STASIUN[n - 1];
  const sebelum = statusStasiun(nama);
  if (sebelum === "belum") penyimpanan.tulis(`progres.stasiun.${nama}`, "sedang");
  if (penyimpanan.baca("progres.terakhir") !== berkas) penyimpanan.tulis("progres.terakhir", berkas);
  berubah();
}

function terakhir() {
  const v = penyimpanan.baca("progres.terakhir");
  return typeof v === "string" && POLA_TERAKHIR.test(v) ? v : null;
}

export function adaProgres() {
  return terakhir() !== null;
}

/** @returns {{ nama: string, href: string } | null} */
export function stasiunTerakhir() {
  const href = terakhir();
  if (!href) return null;
  const kunci = href.startsWith("kasus-") ? "selidiki" : href.replace(/\.html$/, "");
  return { nama: NAMA_STASIUN[kunci], href };
}

/* ------------------------------ Ruang Baca ------------------------------ */

export function tandaiRuangBaca(bagian) {
  if (!BAGIAN_RUANG_BACA.includes(bagian)) return;
  if (objek("progres.ruangBaca")[bagian] === true) return;
  penyimpanan.tulis(`progres.ruangBaca.${bagian}`, true);
  berubah();
}

/** true bila bagian Ruang Baca itu sudah ditandai dibaca (NW-05). */
export function ruangBacaDibaca(bagian) {
  return objek("progres.ruangBaca")[bagian] === true;
}

export function jumlahRuangBaca() {
  const rb = objek("progres.ruangBaca");
  return BAGIAN_RUANG_BACA.filter((b) => rb[b] === true).length;
}

/* ------------------------------ sumber isian progres.* ------------------------------ */

function kasusTerakhir() {
  let terbaru = null;
  let waktu = "";
  for (const [id, isi] of Object.entries(objek("lkpd"))) {
    if (!/^[1-4]$/.test(id) || !isi || typeof isi.diperbarui !== "string") continue;
    if (isi.diperbarui > waktu) {
      waktu = isi.diperbarui;
      terbaru = id;
    }
  }
  return terbaru;
}

/** Nilai mentah sumber progres.* (NW-03 S5.7). */
export function nilaiProgres(medan) {
  switch (medan) {
    case "stasiunTerakhir": return stasiunTerakhir()?.nama ?? null;
    case "ruangBacaDibaca": return jumlahRuangBaca() || null;
    case "kasusTerakhir": return kasusTerakhir();
    case "skorKuis": {
      const v = penyimpanan.baca("kuis.terbaik");
      return typeof v === "number" && Number.isFinite(v) ? v : null;
    }
    case "refleksiTerisi": {
      const r = objek("renungkan");
      return ["a", "b", "c", "d"].filter((k) => typeof r[k] === "string" && r[k].trim() !== "").length || null;
    }
    default: return null;
  }
}

/* ------------------------------ peristiwa komponen ------------------------------ */

export function catatPeristiwa(kode) {
  if (modeKelas()) return;
  const daftar = daftarTeks("progres.peristiwa");
  if (daftar.includes(kode)) return;
  daftar.push(kode);
  penyimpanan.tulis("progres.peristiwa", daftar);
  berubah();
}

/* ------------------------------ lencana ------------------------------ */

let janjiLencana = null;

function dataLencana() {
  janjiLencana ??= ambilData("lencana")
    .then((d) => (Array.isArray(d?.lencana) ? d.lencana.filter((l) => l && typeof l.id === "string") : []))
    .catch((galat) => {
      console.warn(galat);
      return [];
    });
  return janjiLencana;
}

export function lencanaDidapat() {
  return daftarTeks("lencana");
}

export function bolehTampil(lencana) {
  return lencana.status === "disetujui" || modePratinjau();
}

/** Lencana yang sudah didapat dan boleh tampil, urut seperti di lencana.json. */
export async function lencanaTampil() {
  const dapat = new Set(lencanaDidapat());
  return (await dataLencana()).filter((l) => dapat.has(l.id) && bolehTampil(l));
}

function pemicuTerpenuhi(kode, semua, dapat, idSendiri) {
  const [jenis, ...sisa] = String(kode).split(":");
  const isi = sisa.join(":");
  if (jenis === "selesai" || jenis === "terungkap") return daftarTeks("progres.peristiwa").includes(kode);
  if (jenis === "isi") return nilaiAda(penyimpanan.baca(isi));
  if (jenis === "lengkap") {
    if (isi === "progres.ruangBaca") return jumlahRuangBaca() === BAGIAN_RUANG_BACA.length;
    const v = penyimpanan.baca(isi);
    if (Array.isArray(v)) return v.length > 0 && v.every((x) => x === true);
    if (v && typeof v === "object") return Object.keys(v).length > 0 && Object.values(v).every((x) => x === true);
    return false;
  }
  if (jenis === "lencana" && isi === "semua") return semua.every((l) => l.id === idSendiri || dapat.has(l.id));
  return false;
}

let sedangMemeriksa = null;

/** Memeriksa semua syarat lencana; mencatat dan memancarkan nw:lencana untuk lencana baru. */
export function periksaLencana() {
  sedangMemeriksa ??= (async () => {
    await Promise.resolve();
    if (modeKelas()) return [];
    const semua = await dataLencana();
    const dapat = new Set(lencanaDidapat());
    const baru = [];
    let ada = true;
    while (ada) {
      ada = false;
      for (const l of semua) {
        if (dapat.has(l.id) || !Array.isArray(l.pemicu) || l.pemicu.length === 0) continue;
        if (l.pemicu.every((p) => pemicuTerpenuhi(p, semua, dapat, l.id))) {
          dapat.add(l.id);
          baru.push(l);
          ada = true;
        }
      }
    }
    if (baru.length) {
      penyimpanan.tulis("lencana", [...dapat]);
      for (const l of baru) document.dispatchEvent(new CustomEvent("nw:lencana", { detail: { id: l.id, lencana: l } }));
    }
    return baru;
  })().finally(() => {
    sedangMemeriksa = null;
  });
  return sedangMemeriksa;
}

/** Dipanggil sekali oleh app.js: mencatat peristiwa komponen dan memeriksa lencana saat perlu. */
export function mulaiProgres() {
  for (const jenis of ["nw:selesai", "nw:terungkap"]) {
    document.addEventListener(jenis, (peristiwa) => {
      const sumber = peristiwa.target;
      if (!(sumber instanceof Element) || !sumber.localName.startsWith("nw-")) return;
      catatPeristiwa(`${jenis.slice(3)}:${sumber.localName}`);
    }, { capture: true });
  }
  let tertunda = 0;
  const jadwalkan = () => {
    clearTimeout(tertunda);
    tertunda = setTimeout(periksaLencana, 50);
  };
  for (const jenis of ["nw:tersimpan", "nw:kartu-selesai", "nw:progres-berubah", "nw:selesai", "nw:terungkap"]) {
    document.addEventListener(jenis, jadwalkan);
  }
  jadwalkan();
}
