#!/usr/bin/env node
// Memeriksa aset visual Neraca Warga (uji A-01, A-02, A-03, A-07, A-08 di docs/spek/NW-02.md S12;
// kerumunan halaman depan dan huruf judul League Spartan dari docs/spek/GT-01.md R5.3 dan S7).
// Pemakaian (dari akar repositori): node docs/aset/alat/periksa-aset.mjs
// Tanpa pustaka tambahan: pengurai XML kecil, pembaca PNG, dan pembaca kepala WebP ada di berkas ini.
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateSync } from "node:zlib";

const AKAR = fileURLToPath(new URL("../../../", import.meta.url));
const baca = (jalur) => readFileSync(join(AKAR, jalur));
const KB = 1000; // batas dihitung ketat: 1 KB = 1000 bait
let gagal = 0;

function lapor(kode, lulus, pesan) {
  console.log(`${kode} ${lulus ? "lulus" : "GAGAL"}: ${pesan}`);
  if (!lulus) gagal += 1;
}

// ---------- daftar berkas ----------
const ILUSTRASI = ["mulai", "amati", "selidiki", "uji", "renungkan", "berkarya", "kasus-1", "kasus-2", "kasus-3", "kasus-4", "404"]
  .map((n) => `assets/gambar/${n}.svg`);
const BATAS = [
  ["assets/gambar/nara/nara.svg", 15, 6],
  ["assets/gambar/logo.svg", 5, 2],
  ...ILUSTRASI.map((j) => [j, 30, j.endsWith("404.svg") ? 10 : 15]),
  ["assets/gambar/kerumunan.svg", 30],
  ["assets/gambar/sampul-video.webp", 40],
  ["assets/ikon/sprite.svg", 25, 18],
  ["assets/ikon/favicon.svg", 3],
  ["assets/ikon/ikon-192.png", 15],
  ["assets/ikon/ikon-512.png", 40],
  ["assets/ikon/ikon-maskable-512.png", 40],
  ["assets/ikon/apple-touch-icon.png", 15],
  ["assets/font/plus-jakarta-sans-var-latin.woff2", 90],
  ["assets/font/league-spartan-judul-latin.woff2", 20, 15],
  ["docs/aset/nara-lembar-pose.png", 300],
];
const HURUF = ["assets/font/plus-jakarta-sans-var-latin.woff2", "assets/font/league-spartan-judul-latin.woff2"];
const TOKOH_KERUMUNAN = ["siswa", "siswi", "guru", "petani", "nakes", "lansia", "kursi-roda", "ibu"];
const IKON_LUCIDE = ["menu", "tutup", "sebelumnya", "berikutnya", "buka", "ruang-baca", "glosarium", "guru", "tautan-luar", "cari",
  "tema-otomatis", "tema-terang", "tema-gelap", "salin", "centang", "cetak", "hapus", "ulangi", "putar", "jeda", "pasang", "muat-ulang",
  "berhasil", "info", "peringatan", "bahaya", "luring", "lencana", "petunjuk", "bantuan", "telepon", "timer", "kelompok",
  "stasiun-mulai", "stasiun-amati", "stasiun-selidiki", "stasiun-uji", "stasiun-renungkan", "stasiun-berkarya",
  "lembaga"];
const IKON_KHUSUS = ["hak", "kewajiban", "neraca", "wajah-senang", "wajah-biasa", "wajah-lelah", "wajah-cemas", "wajah-sedih", "wajah-kesal"];

// ---------- pengurai XML kecil (cukup untuk SVG sederhana tanpa DOCTYPE dan CDATA) ----------
function uraiXml(teks, nama) {
  let i = teks.startsWith("﻿") ? 1 : 0;
  const dokumen = { nama: "#dokumen", atribut: {}, anak: [] };
  const tumpuk = [dokumen];
  const galat = (pesan) => { throw new Error(`${nama}: ${pesan} (posisi ${i})`); };
  const entitas = /^&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);/;
  const periksaTeks = (t) => {
    for (let k = t.indexOf("&"); k !== -1; k = t.indexOf("&", k + 1)) if (!entitas.test(t.slice(k))) galat("entitas tidak sah");
  };
  while (i < teks.length) {
    const lt = teks.indexOf("<", i);
    const sela = lt === -1 ? teks.slice(i) : teks.slice(i, lt);
    if (sela.trim()) {
      if (tumpuk.length === 1) galat("teks di luar elemen akar");
      periksaTeks(sela);
    }
    if (lt === -1) break;
    i = lt;
    if (teks.startsWith("<!--", i)) {
      const akhir = teks.indexOf("-->", i + 4);
      if (akhir === -1) galat("komentar tidak ditutup");
      if (teks.slice(i + 4, akhir).includes("--")) galat("komentar memuat --");
      i = akhir + 3;
      continue;
    }
    if (teks.startsWith("<?", i)) {
      const akhir = teks.indexOf("?>", i);
      if (akhir === -1 || dokumen.anak.length) galat("instruksi pemrosesan di tempat yang salah");
      i = akhir + 2;
      continue;
    }
    if (teks.startsWith("<!", i)) galat("DOCTYPE atau CDATA tidak diizinkan");
    if (teks.startsWith("</", i)) {
      const m = /^<\/([A-Za-z_][\w:.-]*)\s*>/.exec(teks.slice(i));
      if (!m) galat("tag penutup rusak");
      const atas = tumpuk.pop();
      if (tumpuk.length === 0 || atas.nama !== m[1]) galat(`tag penutup </${m[1]}> tidak cocok`);
      i += m[0].length;
      continue;
    }
    const m = /^<([A-Za-z_][\w:.-]*)/.exec(teks.slice(i));
    if (!m) galat("tag rusak");
    i += m[0].length;
    const el = { nama: m[1], atribut: {}, anak: [] };
    let tertutup;
    for (;;) {
      const spasi = /^\s*/.exec(teks.slice(i))[0];
      i += spasi.length;
      if (teks.startsWith("/>", i)) { i += 2; tertutup = true; break; }
      if (teks[i] === ">") { i += 1; tertutup = false; break; }
      if (!spasi) galat(`atribut pada <${el.nama}> harus dipisah spasi`);
      const a = /^([A-Za-z_][\w:.-]*)\s*=\s*(?:"([^"<]*)"|'([^'<]*)')/.exec(teks.slice(i));
      if (!a) galat(`atribut rusak pada <${el.nama}>`);
      if (a[1] in el.atribut) galat(`atribut ganda ${a[1]} pada <${el.nama}>`);
      const nilai = a[2] ?? a[3];
      periksaTeks(nilai);
      el.atribut[a[1]] = nilai;
      i += a[0].length;
    }
    const induk = tumpuk[tumpuk.length - 1];
    if (induk === dokumen && dokumen.anak.length) galat("lebih dari satu elemen akar");
    el.induk = induk;
    induk.anak.push(el);
    if (!tertutup) tumpuk.push(el);
  }
  if (tumpuk.length !== 1) galat(`elemen <${tumpuk[tumpuk.length - 1].nama}> tidak ditutup`);
  if (dokumen.anak.length !== 1) galat("tidak ada elemen akar");
  return dokumen.anak[0];
}

function* semua(el) {
  yield el;
  for (const a of el.anak) yield* semua(a);
}
const leluhur = (el, syarat) => { for (let e = el.induk; e; e = e.induk) if (syarat(e)) return true; return false; };

// ---------- warna ----------
const css = baca("assets/css/utama.css").toString();
const TERANG = Object.fromEntries([...css.matchAll(/--terang-([a-z-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2].toUpperCase()]));
const TETAP_TOKOH = new Set(["#F1C8A4", "#C98C5A", "#8F5A36", "#6B4428", "#2A201B", "#FFFFFF", "#1E3354", "#1F2328", "#57606A"]);
const NILAI_TERANG = new Set(Object.values(TERANG));
const KULIT = new Set(["#F1C8A4", "#C98C5A", "#8F5A36", "#6B4428"]);
const ATRIBUT_WARNA = ["fill", "stroke", "stop-color", "color", "flood-color", "lighting-color"];

// izinKulit: kerumunan memakai var(--kulit, <warna kulit>) agar tiap warga bisa berwarna kulit lain (GT-01 R5.3).
function periksaWarna(akar, izinTetap, izinCurrentColor, izinKulit = false) {
  const masalah = [];
  for (const el of semua(akar)) {
    for (const nama of ATRIBUT_WARNA) {
      const v = el.atribut[nama];
      if (v === undefined || v === "none") continue;
      if (v === "currentColor") { if (!izinCurrentColor) masalah.push(`currentColor pada <${el.nama}>`); continue; }
      const k = /^var\(--kulit, (#[0-9A-Fa-f]{6})\)$/.exec(v);
      if (k && izinKulit && KULIT.has(k[1].toUpperCase())) continue;
      const t = /^var\(--warna-([a-z-]+), (#[0-9A-Fa-f]{6})\)$/.exec(v);
      if (t) {
        if (!(t[1] in TERANG)) masalah.push(`token tidak dikenal --warna-${t[1]}`);
        else if (TERANG[t[1]] !== t[2].toUpperCase()) masalah.push(`cadangan --warna-${t[1]} ${t[2]} berbeda dari utama.css ${TERANG[t[1]]}`);
        continue;
      }
      if (/^#[0-9A-Fa-f]{6}$/.test(v) && izinTetap.has(v.toUpperCase())) continue;
      masalah.push(`warna ${v} pada <${el.nama}>`);
    }
  }
  return masalah;
}

// ---------- aturan umum SVG ----------
const ELEMEN_TERLARANG = ["script", "style", "text", "image", "foreignObject", "a", "iframe", "use", "animate", "set"];
const ELEMEN_TERLARANG_ILUSTRASI = ["clipPath", "mask", "filter", "linearGradient", "radialGradient", "pattern"];

function periksaSvgUmum(akar, tambahanTerlarang = []) {
  const masalah = [];
  if (akar.nama !== "svg" || akar.atribut.xmlns !== "http://www.w3.org/2000/svg") masalah.push("akar bukan <svg> dengan xmlns SVG");
  for (const el of semua(akar)) {
    if (ELEMEN_TERLARANG.includes(el.nama) || tambahanTerlarang.includes(el.nama)) masalah.push(`elemen <${el.nama}>`);
    for (const [nama, nilai] of Object.entries(el.atribut)) {
      if (nama === "style") masalah.push(`atribut style pada <${el.nama}>`);
      if (/^on/i.test(nama)) masalah.push(`atribut ${nama}`);
      if (/href$/i.test(nama)) masalah.push(`rujukan ${nama}="${nilai}"`);
      if (/url\(/i.test(nilai)) masalah.push(`url( pada ${nama}`);
    }
  }
  return masalah;
}
const daftarId = (akar) => [...semua(akar)].filter((e) => "id" in e.atribut).map((e) => e.atribut.id);

function uraiAman(jalur) {
  try {
    return uraiXml(baca(jalur).toString("utf8"), jalur);
  } catch (e) {
    lapor("A-03", false, e.message);
    return null;
  }
}

// ---------- PNG dan WebP ----------
function bacaPng(jalur) {
  const b = baca(jalur);
  if (b.readUInt32BE(0) !== 0x89504e47) throw new Error(`${jalur}: bukan PNG`);
  let i = 8;
  const info = { tRNS: false, idat: [], plte: null };
  while (i < b.length) {
    const panjang = b.readUInt32BE(i);
    const jenis = b.toString("ascii", i + 4, i + 8);
    const isi = b.subarray(i + 8, i + 8 + panjang);
    if (jenis === "IHDR") Object.assign(info, { lebar: isi.readUInt32BE(0), tinggi: isi.readUInt32BE(4), kedalaman: isi[8], jenisWarna: isi[9], interlace: isi[12] });
    if (jenis === "tRNS") info.tRNS = true;
    if (jenis === "PLTE") info.plte = isi;
    if (jenis === "IDAT") info.idat.push(isi);
    i += 12 + panjang;
  }
  info.alfa = info.jenisWarna === 4 || info.jenisWarna === 6 || info.tRNS;
  return info;
}

function pikselPng(info) {
  // Mengembalikan fungsi (x, y) -> [r, g, b] untuk PNG 8-bit tanpa interlace.
  const kanal = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[info.jenisWarna];
  if (info.kedalaman !== 8 || info.interlace) throw new Error("PNG harus 8-bit tanpa interlace");
  const mentah = inflateSync(Buffer.concat(info.idat));
  const bpp = kanal;
  const baris = info.lebar * bpp;
  const data = Buffer.alloc(baris * info.tinggi);
  for (let y = 0; y < info.tinggi; y++) {
    const filter = mentah[y * (baris + 1)];
    for (let x = 0; x < baris; x++) {
      const v = mentah[y * (baris + 1) + 1 + x];
      const a = x >= bpp ? data[y * baris + x - bpp] : 0;
      const atas = y ? data[(y - 1) * baris + x] : 0;
      const c = x >= bpp && y ? data[(y - 1) * baris + x - bpp] : 0;
      let hasil = v;
      if (filter === 1) hasil = v + a;
      else if (filter === 2) hasil = v + atas;
      else if (filter === 3) hasil = v + ((a + atas) >> 1);
      else if (filter === 4) {
        const p = a + atas - c, pa = Math.abs(p - a), pb = Math.abs(p - atas), pc = Math.abs(p - c);
        hasil = v + (pa <= pb && pa <= pc ? a : pb <= pc ? atas : c);
      }
      data[y * baris + x] = hasil & 255;
    }
  }
  return (x, y) => {
    const k = y * baris + x * bpp;
    if (info.jenisWarna === 3) return [...info.plte.subarray(data[k] * 3, data[k] * 3 + 3)];
    if (info.jenisWarna === 0 || info.jenisWarna === 4) return [data[k], data[k], data[k]];
    return [data[k], data[k + 1], data[k + 2]];
  };
}

function ukuranWebp(jalur) {
  const b = baca(jalur);
  if (b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WEBP") throw new Error(`${jalur}: bukan WebP`);
  const jenis = b.toString("ascii", 12, 16);
  if (jenis === "VP8 ") return { jenis, lebar: b.readUInt16LE(26) & 0x3fff, tinggi: b.readUInt16LE(28) & 0x3fff };
  if (jenis === "VP8L") { const v = b.readUInt32LE(21); return { jenis, lebar: (v & 0x3fff) + 1, tinggi: ((v >> 14) & 0x3fff) + 1 }; }
  if (jenis === "VP8X") return { jenis, lebar: b.readUIntLE(24, 3) + 1, tinggi: b.readUIntLE(27, 3) + 1 };
  throw new Error(`${jalur}: jenis WebP ${jenis} tidak dikenal`);
}

// ---------- A-01 berat ----------
{
  const lewat = [], target = [];
  for (const [jalur, batas, sasaran] of BATAS) {
    if (!existsSync(join(AKAR, jalur))) { lewat.push(`${jalur} tidak ada`); continue; }
    const bait = statSync(join(AKAR, jalur)).size;
    if (bait > batas * KB) lewat.push(`${jalur} ${bait} B > ${batas} KB`);
    if (sasaran && bait > sasaran * KB) target.push(`${jalur} ${bait} B (target ${sasaran} KB)`);
  }
  lapor("A-01", lewat.length === 0, lewat.length ? lewat.join("; ") : `${BATAS.length} berkas di bawah batas`);
  if (target.length) console.log(`     catatan: di atas target tetapi di bawah batas: ${target.join("; ")}`);
}

// ---------- A-02 Nara ----------
{
  const akar = uraiAman("assets/gambar/nara/nara.svg");
  if (akar) {
    const m = periksaSvgUmum(akar, ELEMEN_TERLARANG_ILUSTRASI);
    const el = [...semua(akar)];
    if (akar.atribut.viewBox !== "0 0 120 120") m.push("viewBox bukan 0 0 120 120");
    if (akar.atribut["aria-hidden"] !== "true") m.push("akar tanpa aria-hidden=\"true\"");
    if (daftarId(akar).length) m.push("ada atribut id");
    const bagian = el.filter((e) => "data-bagian" in e.atribut);
    const namaBagian = bagian.map((e) => e.atribut["data-bagian"]);
    if (namaBagian.sort().join() !== ["lengan", "piring-kanan", "piring-kiri", "tiang", "wajah"].join()) m.push(`data-bagian: ${namaBagian.join(", ")}`);
    for (const p of bagian.filter((e) => e.atribut["data-bagian"].startsWith("piring-"))) {
      if (!leluhur(p, (e) => e.atribut["data-bagian"] === "lengan")) m.push(`${p.atribut["data-bagian"]} tidak di dalam lengan`);
    }
    const wajah = el.filter((e) => "data-wajah" in e.atribut);
    const pose = ["menyapa", "bertanya", "berpikir", "seimbang", "miring", "empati"];
    if (wajah.map((e) => e.atribut["data-wajah"]).join() !== pose.join()) m.push(`data-wajah: ${wajah.map((e) => e.atribut["data-wajah"]).join(", ")}`);
    for (const w of wajah) {
      if (!leluhur(w, (e) => e.atribut["data-bagian"] === "wajah")) m.push(`wajah ${w.atribut["data-wajah"]} di luar bagian wajah`);
      const tersembunyi = w.atribut.display === "none";
      if ((w.atribut["data-wajah"] === "menyapa") === tersembunyi) m.push(`tampilan bawaan wajah ${w.atribut["data-wajah"]} salah`);
    }
    m.push(...periksaWarna(akar, new Set(["#FFFFFF"]), false));
    lapor("A-02", m.length === 0, m.length ? m.join("; ") : "5 data-bagian, 6 data-wajah (hanya menyapa tampil), tanpa id, gaya, skrip, atau url(");
  }
}

// ---------- A-03 SVG bersih ----------
{
  const masalah = [];
  const catat = (jalur, daftar) => daftar.forEach((d) => masalah.push(`${jalur}: ${d}`));
  let jumlah = 0;
  for (const jalur of ILUSTRASI) {
    const akar = uraiAman(jalur);
    if (!akar) continue;
    jumlah += 1;
    const m = periksaSvgUmum(akar, ELEMEN_TERLARANG_ILUSTRASI);
    if (akar.atribut.viewBox !== "0 0 360 240" || akar.atribut.width !== "360" || akar.atribut.height !== "240") m.push("ukuran akar bukan 360 x 240");
    const ids = daftarId(akar);
    const gambar = akar.anak.find((e) => e.atribut.id === "gambar");
    if (ids.join() !== "gambar" || !gambar || gambar.nama !== "g") m.push(`id: ${ids.join(", ") || "(tidak ada)"}; harus satu <g id="gambar"> di bawah akar`);
    const latar = gambar?.anak[0];
    if (!latar || latar.nama !== "rect" || latar.atribut.width !== "360" || latar.atribut.height !== "240" || latar.atribut.rx !== "20"
      || (latar.atribut.x ?? "0") !== "0" || (latar.atribut.y ?? "0") !== "0" || !/^var\(--warna-(seimbang|hak|kewajiban)-muda,/.test(latar.atribut.fill ?? "")) {
      m.push("bentuk pertama bukan bidang latar 360 x 240 rx 20 bertoken muda");
    }
    m.push(...periksaWarna(akar, new Set([...TETAP_TOKOH, ...NILAI_TERANG]), false));
    if (!/CC BY-NC-SA 4\.0/.test(baca(jalur).toString())) m.push("tanpa catatan lisensi");
    catat(jalur, m);
  }
  const kerumunan = uraiAman("assets/gambar/kerumunan.svg");
  if (kerumunan) {
    // Satu akar 0 0 100 100 berisi delapan <svg data-tokoh>, disalin per warga oleh sambut.js (GT-01 R5.3).
    jumlah += 1;
    const m = periksaSvgUmum(kerumunan, ELEMEN_TERLARANG_ILUSTRASI);
    if (kerumunan.atribut.viewBox !== "0 0 100 100") m.push("viewBox bukan 0 0 100 100");
    if (kerumunan.atribut["aria-hidden"] !== "true") m.push("akar tanpa aria-hidden=\"true\"");
    if (daftarId(kerumunan).length) m.push("ada atribut id");
    const tokoh = kerumunan.anak.map((e) => (e.nama === "svg" ? e.atribut["data-tokoh"] : `<${e.nama}>`));
    if (tokoh.join() !== TOKOH_KERUMUNAN.join()) m.push(`anak akar: ${tokoh.join(", ")}`);
    for (const t of kerumunan.anak) {
      if (t.nama === "svg" && !/^-?[\d.]+ -?[\d.]+ [\d.]+ [\d.]+$/.test(t.atribut.viewBox ?? "")) m.push(`tokoh ${t.atribut["data-tokoh"]} tanpa viewBox`);
    }
    m.push(...periksaWarna(kerumunan, TETAP_TOKOH, false, true));
    if (!/CC BY-NC-SA 4\.0/.test(baca("assets/gambar/kerumunan.svg").toString())) m.push("tanpa catatan lisensi");
    catat("assets/gambar/kerumunan.svg", m);
  }
  const logo = uraiAman("assets/gambar/logo.svg");
  if (logo) {
    jumlah += 1;
    const m = periksaSvgUmum(logo, ELEMEN_TERLARANG_ILUSTRASI);
    if (logo.atribut.viewBox !== "0 0 120 120") m.push("viewBox bukan 0 0 120 120");
    const ids = daftarId(logo);
    if ([...ids].sort().join() !== ["lengan", "logo", "piring-kanan", "piring-kiri", "tiang"].join()) m.push(`id: ${ids.join(", ")}`);
    for (const el of semua(logo)) {
      const id = el.atribut.id;
      if (id && id !== "logo" && el.atribut["data-bagian"] !== id) m.push(`#${id} tanpa data-bagian yang sama`);
      if (id && id !== "logo" && !leluhur(el, (e) => e.atribut.id === "logo")) m.push(`#${id} di luar #logo`);
      if (id?.startsWith("piring-") && !leluhur(el, (e) => e.atribut.id === "lengan")) m.push(`#${id} di luar #lengan`);
    }
    m.push(...periksaWarna(logo, new Set(), false));
    catat("assets/gambar/logo.svg", m);
  }
  const fav = uraiAman("assets/ikon/favicon.svg");
  if (fav) {
    jumlah += 1;
    const m = periksaSvgUmum(fav, ELEMEN_TERLARANG_ILUSTRASI);
    if (fav.atribut.viewBox !== "0 0 32 32") m.push("viewBox bukan 0 0 32 32");
    if (daftarId(fav).length) m.push("ada atribut id");
    m.push(...periksaWarna(fav, new Set(["#0E6B68", "#FFFFFF", "#F6B26B", "#8DB5FF"]), false));
    catat("assets/ikon/favicon.svg", m);
  }
  const sprite = uraiAman("assets/ikon/sprite.svg");
  if (sprite) {
    jumlah += 1;
    const m = periksaSvgUmum(sprite, ELEMEN_TERLARANG_ILUSTRASI);
    const simbol = sprite.anak.filter((e) => e.nama === "symbol");
    const ids = simbol.map((e) => e.atribut.id);
    const harap = [...IKON_LUCIDE, ...IKON_KHUSUS].map((n) => `ikon-${n}`);
    if (simbol.length !== 49 || [...ids].sort().join() !== [...harap].sort().join()) m.push(`simbol: ${simbol.length}, id tidak sesuai S6`);
    if (daftarId(sprite).length !== simbol.length) m.push("ada id di luar <symbol>");
    const gaya = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" };
    for (const s of simbol) for (const [k, v] of Object.entries(gaya)) if (s.atribut[k] !== v) m.push(`${s.atribut.id}: ${k}="${s.atribut[k]}"`);
    for (const el of semua(sprite)) for (const k of ATRIBUT_WARNA) {
      const v = el.atribut[k];
      if (v !== undefined && v !== "none" && v !== "currentColor") m.push(`warna ${v} pada <${el.nama}>`);
    }
    catat("assets/ikon/sprite.svg", m);
  }
  for (const jalur of ["docs/aset/sumber/ikon-aplikasi.svg", "docs/aset/sumber/ikon-khusus.svg", "docs/aset/sumber/sampul-video.svg"]) {
    const akar = uraiAman(jalur);
    if (!akar) continue;
    jumlah += 1;
    if (jalur.endsWith("ikon-khusus.svg")) {
      const ids = [...semua(akar)].filter((e) => e.nama === "symbol").map((e) => e.atribut.id);
      if (ids.join() !== IKON_KHUSUS.map((n) => `ikon-${n}`).join()) masalah.push(`${jalur}: simbol ${ids.join(", ")}`);
    }
  }
  lapor("A-03", masalah.length === 0, masalah.length ? masalah.join("; ") : `${jumlah} berkas SVG: XML valid, tanpa elemen dan atribut terlarang, id dan warna sesuai aturan`);
}

// ---------- A-04 kontras (rumus WCAG 2.x), dihitung dari utama.css dan warna tetap ----------
{
  const GELAP = Object.fromEntries([...css.matchAll(/--gelap-([a-z-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2].toUpperCase()]));
  const luminans = (hex) => {
    const [r, g, b] = [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const rasio = (a, b) => { const [x, y] = [luminans(a), luminans(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const tema = (nama) => [TERANG[nama], GELAP[nama]];
  const baris = [];
  const pasang = (label, [t1, g1], [t2, g2]) => baris.push([label, rasio(t1, t2), rasio(g1, g2)]);
  for (const [label, token] of [["Tiang dan lengan Nara, logo (seimbang)", "seimbang"], ["Piring kanan (hak)", "hak"], ["Piring kiri (kewajiban)", "kewajiban"]]) {
    pasang(`${label} terhadap kertas`, tema(token), tema("kertas"));
    pasang(`${label} terhadap permukaan`, tema(token), tema("permukaan"));
  }
  pasang("Wajah Nara (permukaan) terhadap kepala (seimbang)", tema("permukaan"), tema("seimbang"));
  for (const latar of ["seimbang-muda", "hak-muda", "kewajiban-muda"]) pasang(`Garis tepi (tinta) terhadap latar ${latar}`, tema("tinta"), tema(latar));
  // Bentuk berwarna tetap cukup kontras terhadap latar ATAU terhadap garis tepinya.
  const TETAP = { "kemeja/jilbab putih": "#FFFFFF", "biru tua seragam": "#1E3354", "kulit 1": "#F1C8A4", "kulit 2": "#C98C5A", "kulit 3": "#8F5A36", "kulit 4": "#6B4428", rambut: "#2A201B" };
  const latarIlustrasi = ["seimbang-muda", "hak-muda", "kewajiban-muda"];
  let terendah = [Infinity, Infinity, ""];
  for (const [nama, warna] of Object.entries(TETAP)) {
    const nilai = [0, 1].map((t) => Math.min(...latarIlustrasi.map((l) => Math.max(rasio(warna, tema(l)[t]), rasio(warna, tema("tinta")[t])))));
    if (Math.min(...nilai) < Math.min(terendah[0], terendah[1])) terendah = [...nilai, nama];
  }
  baris.push([`Bentuk berwarna tetap terhadap latar atau garis tepi (terendah: ${terendah[2]})`, terendah[0], terendah[1]]);
  const tetap = (label, a, b) => baris.push([label, rasio(a, b), rasio(a, b)]);
  tetap("Tanda putih terhadap ubin favicon dan ikon aplikasi", "#FFFFFF", "#0E6B68");
  tetap("Piring kiri ikon (#F6B26B) terhadap ubin", "#F6B26B", "#0E6B68");
  tetap("Piring kanan ikon (#8DB5FF) terhadap ubin", "#8DB5FF", "#0E6B68");
  tetap("Tombol putar sampul (putih) terhadap latar #0F1720", "#FFFFFF", "#0F1720");
  tetap("Segitiga putar (#0E6B68) terhadap tombol putih", "#0E6B68", "#FFFFFF");
  tetap("Tanda neraca sampul (#5CC8C2) terhadap latar #133332", "#5CC8C2", "#133332");
  const kurang = baris.filter(([, a, b]) => a < 3 || b < 3);
  if (process.argv.includes("--rinci")) {
    console.log("| Pasangan | Terang | Gelap |\n| --- | --- | --- |");
    for (const [label, a, b] of baris) console.log(`| ${label} | ${a.toFixed(2).replace(".", ",")} | ${b.toFixed(2).replace(".", ",")} |`);
  }
  const min = Math.min(...baris.flatMap(([, a, b]) => [a, b]));
  lapor("A-04", kurang.length === 0, kurang.length ? kurang.map(([l]) => l).join("; ")
    : `${baris.length} pasangan warna ≥ 3:1 di tema terang dan gelap (terendah ${min.toFixed(2).replace(".", ",")}); pemeriksaan tampilan di peramban dicatat di laporan`);
}

// ---------- A-07 ikon aplikasi dan sampul ----------
{
  const masalah = [];
  const harap = [["assets/ikon/ikon-192.png", 192, null], ["assets/ikon/ikon-512.png", 512, null],
    ["assets/ikon/ikon-maskable-512.png", 512, false], ["assets/ikon/apple-touch-icon.png", 180, false]];
  let jarakTerjauh = 0;
  for (const [jalur, sisi, alfa] of harap) {
    const info = bacaPng(jalur);
    if (info.lebar !== sisi || info.tinggi !== sisi) masalah.push(`${jalur} ${info.lebar}x${info.tinggi}`);
    if (alfa === false && info.alfa) masalah.push(`${jalur} memiliki kanal transparansi`);
    if (jalur.includes("maskable")) {
      const piksel = pikselPng(info);
      const [lr, lg, lb] = [0x0e, 0x6b, 0x68];
      for (let y = 0; y < info.tinggi; y++) for (let x = 0; x < info.lebar; x++) {
        const [r, g, b] = piksel(x, y);
        if (Math.max(Math.abs(r - lr), Math.abs(g - lg), Math.abs(b - lb)) <= 24) continue;
        jarakTerjauh = Math.max(jarakTerjauh, Math.hypot(x + 0.5 - 256, y + 0.5 - 256));
      }
      if (jarakTerjauh > 204.8) masalah.push(`tanda maskable keluar zona aman: ${jarakTerjauh.toFixed(1)} px > 204,8 px`);
    }
  }
  const webp = ukuranWebp("assets/gambar/sampul-video.webp");
  if (webp.lebar !== 1280 || webp.tinggi !== 720) masalah.push(`sampul ${webp.lebar}x${webp.tinggi}`);
  for (const jalur of HURUF) {
    if (baca(jalur).toString("ascii", 0, 4) !== "wOF2") masalah.push(`${jalur} bukan WOFF2`);
  }
  lapor("A-07", masalah.length === 0, masalah.length ? masalah.join("; ")
    : `ukuran PNG tepat, apple-touch-icon dan maskable tanpa transparansi, titik terjauh tanda maskable ${jarakTerjauh.toFixed(1).replace(".", ",")} px dari pusat (zona aman 204,8 px), sampul 1280x720 (${webp.jenis.trim()}), ${HURUF.length} berkas huruf WOFF2`);
}

// ---------- A-08 lisensi ----------
{
  const masalah = [];
  const BAGIAN_OFL = ["SIL OPEN FONT LICENSE Version 1.1", "PREAMBLE", "DEFINITIONS", "PERMISSION & CONDITIONS", "TERMINATION", "DISCLAIMER"];
  for (const [berkas, nama] of [["OFL.txt", "Plus Jakarta Sans"], ["OFL-league-spartan.txt", "League Spartan"]]) {
    const ofl = existsSync(join(AKAR, "assets/font", berkas)) ? baca(`assets/font/${berkas}`).toString() : "";
    for (const frasa of [...BAGIAN_OFL, nama]) if (!ofl.includes(frasa)) masalah.push(`${berkas} tanpa "${frasa}"`);
  }
  const lucide = baca("assets/ikon/LISENSI-LUCIDE.txt").toString();
  for (const frasa of ["ISC License", "The MIT License", "Feather", "Lucide"]) if (!lucide.includes(frasa)) masalah.push(`LISENSI-LUCIDE.txt tanpa "${frasa}"`);
  const readme = existsSync(join(AKAR, "docs/aset/README.md")) ? baca("docs/aset/README.md").toString() : "";
  for (const frasa of ["CC BY-NC-SA 4.0", "SIL OFL 1.1", "ISC", "MIT"]) if (!readme.includes(frasa)) masalah.push(`docs/aset/README.md tanpa "${frasa}"`);
  for (const jalur of ["assets/gambar/nara/nara.svg", "assets/gambar/logo.svg", "assets/gambar/kerumunan.svg", "assets/ikon/sprite.svg", "docs/aset/sumber/ikon-khusus.svg"]) {
    if (!baca(jalur).toString().includes("CC BY-NC-SA 4.0")) masalah.push(`${jalur} tanpa catatan lisensi`);
  }
  lapor("A-08", masalah.length === 0, masalah.length ? masalah.join("; ") : "OFL.txt, OFL-league-spartan.txt, dan LISENSI-LUCIDE.txt utuh; lisensi tercatat di README dan di berkas SVG");
}

if (gagal) {
  console.log(`${gagal} pemeriksaan gagal.`);
  process.exit(1);
}
console.log("Semua pemeriksaan aset lulus.");
