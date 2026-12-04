#!/usr/bin/env node
// Lembar pose Nara dan etalase semua aset visual Neraca Warga, dipotret dengan Playwright (Chromium).
//
// Pemakaian (dari akar repositori):
//   node docs/aset/alat/lembar-pose.mjs                     -> docs/aset/nara-lembar-pose.png
//   node docs/aset/alat/lembar-pose.mjs --etalase <folder>  -> potret etalase 360 px dan 1366 px,
//        tema terang dan gelap, serta mode kontras tinggi, untuk pemeriksaan dan serah terima
//
// Halaman dibuat di memori (bukan berkas .html di repositori) dan memakai assets/css/utama.css,
// sehingga warna yang tampil sama dengan token situs. Pemasangan mengikuti cuplikan docs/spek/NW-02.md S9.
import http from "node:http";
import { mkdirSync, readFileSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const AKAR = fileURLToPath(new URL("../../../", import.meta.url));
const POSE = ["menyapa", "bertanya", "berpikir", "seimbang", "miring", "empati"];
const ILUSTRASI = ["mulai", "amati", "selidiki", "uji", "renungkan", "berkarya", "kasus-1", "kasus-2", "kasus-3", "kasus-4", "404"];
const PERASAAN = [["senang", "Senang"], ["biasa", "Biasa saja"], ["lelah", "Lelah"], ["cemas", "Cemas"], ["sedih", "Sedih"], ["kesal", "Kesal"]];

const GAYA = `
@font-face { font-family: "Plus Jakarta Sans"; src: url("/assets/font/plus-jakarta-sans-var-latin.woff2") format("woff2"); font-weight: 400 800; font-display: block; }
body { margin: 0; font-family: "Plus Jakarta Sans", system-ui, sans-serif; background: var(--warna-kertas); color: var(--warna-tinta); }
.panel { background: var(--warna-kertas); color: var(--warna-tinta); padding: 24px 32px; }
.panel.terang { color-scheme: light; } .panel.gelap { color-scheme: dark; }
h1, h2 { margin: 0 0 12px; font-size: 20px; font-weight: 700; }
h2 { margin-top: 28px; font-size: 17px; }
.baris { display: flex; flex-wrap: wrap; gap: 16px 24px; align-items: flex-end; }
figure { margin: 0; text-align: center; font-size: 13px; color: var(--warna-tinta-lembut); }
figcaption { margin-top: 4px; }
nw-nara { display: block; margin-inline: auto; }
nw-nara svg { display: block; inline-size: 100%; block-size: auto; }
nw-nara [data-wajah] { display: none; }
nw-nara[pose="menyapa"] [data-wajah="menyapa"], nw-nara[pose="bertanya"] [data-wajah="bertanya"],
nw-nara[pose="berpikir"] [data-wajah="berpikir"], nw-nara[pose="seimbang"] [data-wajah="seimbang"],
nw-nara[pose="miring"] [data-wajah="miring"], nw-nara[pose="empati"] [data-wajah="empati"] { display: inline; }
nw-nara [data-bagian="lengan"] { transform-origin: 60px 61.5px; }
nw-nara :is([data-bagian="piring-kiri"], [data-bagian="piring-kanan"]) { transform-box: fill-box; transform-origin: 50% 0; }
nw-nara[pose="miring"] [data-bagian="lengan"] { rotate: 8deg; }
nw-nara[pose="miring"] :is([data-bagian="piring-kiri"], [data-bagian="piring-kanan"]) { rotate: -8deg; }
.ilustrasi { display: block; inline-size: 100%; block-size: auto; }
.ikon { inline-size: 1.25em; block-size: 1.25em; flex: none; }
.kisi-ilustrasi { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
.kisi-ikon { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px 12px; font-size: 13px; }
.kisi-ikon span { display: flex; gap: 8px; align-items: center; }
.kisi-ikon .ikon { inline-size: 24px; block-size: 24px; }
.logo { display: inline-flex; gap: 8px; align-items: center; font-weight: 800; font-size: 20px; color: var(--warna-tinta); text-decoration: none; }
.logo-gambar { inline-size: 2.25rem; block-size: 2.25rem; }
.topeng { border-radius: 50%; overflow: hidden; inline-size: 96px; block-size: 96px; }
.topeng img { inline-size: 100%; block-size: 100%; }
.sampul { max-inline-size: 640px; inline-size: 100%; block-size: auto; border-radius: 12px; display: block; }
.huruf p { margin: 4px 0; font-size: 18px; }
@media (max-width: 600px) { .panel { padding: 16px; } .kisi-ilustrasi { grid-template-columns: 1fr; } }
`;

const NARA_JS = `
const teks = await (await fetch("/assets/gambar/nara/nara.svg")).text();
const svg = new DOMParser().parseFromString(teks, "image/svg+xml").documentElement;
for (const el of document.querySelectorAll("nw-nara")) el.append(document.importNode(svg, true));
await document.fonts.ready;
document.documentElement.dataset.siap = "1";
`;

function halaman(judul, isi) {
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${judul}</title><link rel="stylesheet" href="/assets/css/utama.css"><style>${GAYA}</style></head>
<body>${isi}<script type="module">${NARA_JS}</script></body></html>`;
}

function lembarPose() {
  const panel = (tema, judul) => `<section class="panel ${tema}"><h1>Nara · ${judul}</h1>
<div class="baris">${POSE.map((p) => `<figure><nw-nara pose="${p}" style="inline-size:200px"></nw-nara><figcaption>${p} (200 px)</figcaption></figure>`).join("")}</div>
<div class="baris" style="margin-top:16px">${POSE.map((p) => `<figure style="inline-size:200px"><nw-nara pose="${p}" style="inline-size:48px"></nw-nara><figcaption>${p} (48 px)</figcaption></figure>`).join("")}</div></section>`;
  return halaman("Lembar pose Nara", panel("terang", "tema terang") + panel("gelap", "tema gelap"));
}

function etalase() {
  const ilustrasi = ILUSTRASI.map((n) => `<figure><svg class="ilustrasi" viewBox="0 0 360 240" aria-hidden="true"><use href="/assets/gambar/${n}.svg#gambar"></use></svg><figcaption>${n}.svg</figcaption></figure>`).join("");
  const sprite = readFileSync(join(AKAR, "assets/ikon/sprite.svg"), "utf8");
  const ids = [...sprite.matchAll(/<symbol id="(ikon-[a-z0-9-]+)"/g)].map((m) => m[1]);
  const ikon = ids.map((id) => `<span><svg class="ikon" aria-hidden="true"><use href="/assets/ikon/sprite.svg#${id}"></use></svg>${id.slice(5)}</span>`).join("");
  const perasaan = PERASAAN.map(([id, label]) => `<figure><svg class="ikon" style="inline-size:48px;block-size:48px;color:var(--warna-seimbang)" aria-hidden="true"><use href="/assets/ikon/sprite.svg#ikon-wajah-${id}"></use></svg><figcaption>${label}</figcaption></figure>`).join("");
  return halaman("Etalase aset Neraca Warga", `<section class="panel">
<h1>Etalase aset visual Neraca Warga</h1>
<div class="baris">
  <a class="logo" href="#"><svg class="logo-gambar" viewBox="0 0 120 120" aria-hidden="true"><use href="/assets/gambar/logo.svg#logo"></use></svg>Neraca Warga</a>
  <figure><img src="/assets/ikon/favicon.svg" alt="" width="32" height="32"><figcaption>favicon 32</figcaption></figure>
  <figure><img src="/assets/ikon/favicon.svg" alt="" width="16" height="16"><figcaption>favicon 16</figcaption></figure>
  <figure><img src="/assets/ikon/ikon-192.png" alt="" width="96" height="96"><figcaption>ikon any</figcaption></figure>
  <figure><div class="topeng"><img src="/assets/ikon/ikon-maskable-512.png" alt=""></div><figcaption>maskable (topeng bulat)</figcaption></figure>
  <figure><img src="/assets/ikon/apple-touch-icon.png" alt="" width="96" height="96" style="border-radius:22px"><figcaption>apple-touch-icon</figcaption></figure>
</div>
<h2>Nara</h2>
<div class="baris">${POSE.map((p) => `<figure><nw-nara pose="${p}" style="inline-size:96px"></nw-nara><figcaption>${p}</figcaption></figure>`).join("")}</div>
<h2>Ilustrasi</h2>
<div class="kisi-ilustrasi">${ilustrasi}</div>
<h2>Sampul video</h2>
<img class="sampul" src="/assets/gambar/sampul-video.webp" alt="" width="1280" height="720">
<h2>Wajah Cek Perasaan</h2>
<div class="baris">${perasaan}</div>
<h2>Ikon (${ids.length})</h2>
<div class="kisi-ikon">${ikon}</div>
<h2>Huruf Plus Jakarta Sans</h2>
<div class="huruf">${[400, 600, 700, 800].map((w) => `<p style="font-weight:${w}">${w} · Hak dan kewajiban warga negara harus seimbang – “Pancasila” § 28J ± 1 → ≤ ≥</p>`).join("")}</div>
</section>`);
}

const JENIS = { ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".js": "text/javascript" };

function layani(halamanMaya) {
  return http.createServer((req, res) => {
    const jalur = decodeURIComponent(new URL(req.url, "http://lokal").pathname);
    if (halamanMaya[jalur]) {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(halamanMaya[jalur]);
      return;
    }
    const berkas = normalize(join(AKAR, jalur));
    if (!berkas.startsWith(AKAR) || !(extname(berkas) in JENIS)) { res.writeHead(404); res.end(); return; }
    try {
      const isi = readFileSync(berkas);
      res.writeHead(200, { "content-type": JENIS[extname(berkas)] });
      res.end(isi);
    } catch {
      res.writeHead(404);
      res.end();
    }
  });
}

async function potret(browser, alamat, keluaran, { lebar, tinggi = 800, skala = 1, tema = "light", kontras = "none" }) {
  const halamanUji = await browser.newPage({ viewport: { width: lebar, height: tinggi }, deviceScaleFactor: skala, colorScheme: tema, forcedColors: kontras });
  const galat = [];
  halamanUji.on("pageerror", (e) => galat.push(e.message));
  halamanUji.on("console", (m) => { if (m.type() === "error") galat.push(m.text()); });
  await halamanUji.goto(alamat);
  await halamanUji.waitForSelector("html[data-siap]");
  await halamanUji.waitForTimeout(300);
  await halamanUji.screenshot({ path: keluaran, fullPage: true });
  await halamanUji.close();
  if (galat.length) throw new Error(`Galat di ${alamat}: ${galat.join("; ")}`);
  console.log(`${keluaran.replace(AKAR, "")}`);
}

const argumen = process.argv.slice(2);
const server = layani({ "/__lembar-pose": lembarPose(), "/__etalase": etalase() });
await new Promise((selesai) => server.listen(0, "127.0.0.1", selesai));
const dasar = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
try {
  if (argumen[0] === "--etalase") {
    const folder = argumen[1] ?? "etalase";
    mkdirSync(folder, { recursive: true });
    for (const [lebar, skala] of [[360, 2], [1366, 1]]) for (const tema of ["light", "dark"]) {
      const nama = `etalase-${lebar}-${tema === "light" ? "terang" : "gelap"}.png`;
      await potret(browser, `${dasar}/__etalase`, join(folder, nama), { lebar, skala, tema });
    }
    for (const tema of ["light", "dark"]) {
      const nama = `etalase-1366-kontras-tinggi-${tema === "light" ? "terang" : "gelap"}.png`;
      await potret(browser, `${dasar}/__etalase`, join(folder, nama), { lebar: 1366, tema, kontras: "active" });
    }
  } else {
    await potret(browser, `${dasar}/__lembar-pose`, join(AKAR, "docs/aset/nara-lembar-pose.png"), { lebar: 1400 });
  }
} finally {
  await browser.close();
  server.close();
}
