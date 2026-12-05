/* AU-04 · Kesetiaan konten (NW-03 S6.3; 04 §17).
   Setiap teks ber-"asal": "modul" di assets/data/ (termasuk naskah) dan isi teks setiap elemen
   ber-data-asal="modul" di *.html harus ditemukan di docs/sumber/modul-ajar.txt atau
   modul-ajar-tata-letak.txt setelah dinormalisasi. Potongan yang rusak saat ekstraksi PDF
   dicatat di tests/skema/pengecualian-modul.json. */
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import {
  AKAR, DATA, SKEMA, baca, bacaJson, ada, normalisasi, adaDiModul, jelajahTeks, bacaHtml, cariSemua, teksDari,
  halamanHtml, pelapor,
} from "./skema/bersama.mjs";

const lapor = pelapor("AU-04");

function semuaJson(dir) {
  const hasil = [];
  if (!ada(dir)) return hasil;
  for (const f of readdirSync(dir).sort()) {
    const j = join(dir, f);
    if (statSync(j).isDirectory()) hasil.push(...semuaJson(j));
    else if (f.endsWith(".json")) hasil.push(j);
  }
  return hasil;
}

/* Isi teks elemen ber-data-asal="modul"; isi elemen nw-* di dalamnya tidak ikut. */
export function kutipanHtml(sumberHtml) {
  const pohon = bacaHtml(sumberHtml);
  return cariSemua(pohon, (e) => e.atribut["data-asal"] === "modul").map((e) => teksDari(e, (x) => x.tag.startsWith("nw-")).replace(/\s+/g, " ").trim());
}

export function cocok(teks, pengecualian) {
  if (adaDiModul(teks)) return { ok: true };
  const n = normalisasi(teks);
  const p = pengecualian.find((x) => normalisasi(x.teks) === n);
  return p ? { ok: true, pengecualian: p } : { ok: false };
}

/* ---------- uji diri ---------- */
function ujiDiri(pengecualian) {
  const gagal = [];
  const asli = "Hak seseorang selalu disertai kewajiban orang lain untuk menghormatinya.";
  if (!cocok(asli, pengecualian).ok) gagal.push("kutipan modul yang benar dianggap tidak cocok");
  if (cocok(asli.replace("orang lain", "orang tua"), pengecualian).ok) gagal.push('contoh rusak "kutipan modul diubah satu kata" tidak tertangkap');
  const html = kutipanHtml(`<p data-asal="modul">Hak seseorang selalu disertai <em>kewajiban</em> orang lain untuk menghormatinya.<nw-salin>Salin</nw-salin></p><!-- <p data-asal="modul">abc</p> -->`);
  if (html.length !== 1 || !cocok(html[0], pengecualian).ok) gagal.push("pembacaan elemen HTML ber-data-asal tidak benar");
  if (pengecualian.length) {
    const ubah = pengecualian[0].teks.replace(/\S+\.$/, "kekacauan.");
    if (cocok(ubah, pengecualian).ok) gagal.push('contoh rusak "teks pengecualian diubah" tidak tertangkap');
  }
  return gagal;
}

/* ---------- jalankan ---------- */
const jalurPengecualian = join(SKEMA, "pengecualian-modul.json");
const pengecualian = ada(jalurPengecualian) ? bacaJson(jalurPengecualian).pengecualian : [];
for (const g of ujiDiri(pengecualian)) lapor.gagal("uji diri", null, g, "Perbaiki pemeriksa sebelum dipakai.");

const terpakai = new Set();
let nJson = 0;
for (const berkas of semuaJson(DATA)) {
  const nama = relative(join(AKAR, "assets/data"), berkas);
  let json;
  try { json = bacaJson(berkas); } catch (e) { lapor.gagal(nama, null, `bukan JSON yang sah: ${e.message}`); continue; }
  for (const t of jelajahTeks(json)) {
    if (t.asal !== "modul") continue;
    nJson++;
    const h = cocok(t.teks, pengecualian);
    if (h.pengecualian) terpakai.add(h.pengecualian.teks);
    if (!h.ok) lapor.gagal(nama, t.kode ?? t.jalur, `kutipan modul tidak ditemukan di teks modul: "${t.teks}".`, "Salin persis dari modul, atau tandai \"adaptasi\" bila 02 memang menyesuaikannya.");
  }
}

let nHtml = 0;
for (const f of halamanHtml()) {
  for (const t of kutipanHtml(baca(join(AKAR, f)))) {
    nHtml++;
    const h = cocok(t, pengecualian);
    if (h.pengecualian) terpakai.add(h.pengecualian.teks);
    if (!h.ok) lapor.gagal(f, null, `teks ber-data-asal="modul" tidak ditemukan di teks modul: "${t.slice(0, 160)}${t.length > 160 ? "…" : ""}".`, "Salin persis dari 02-SPESIFIKASI-KONTEN, atau hapus data-asal bila bukan kutipan.");
  }
}

for (const p of pengecualian) if (!terpakai.has(p.teks)) lapor.catat(`Pengecualian tidak terpakai (halaman PDF ${p.halamanPdf}): "${p.teks}"`);
lapor.selesai(`${nHtml} elemen HTML, ${nJson} medan JSON, ${terpakai.size} pengecualian terpakai`);
