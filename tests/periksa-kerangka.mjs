/* AU-02 · Pemeriksa kerangka halaman (docs/spek/NW-01.md S11.4; tambahan docs/spek/GT-01.md R5.1, S3, dan S7).
   Menjalankan: node tests/periksa-kerangka.mjs
   Keluar dengan kode 1 bila ada temuan. Tanpa dependensi. */
import { readFile, readdir, stat } from "node:fs/promises";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { HALAMAN, NAMA_STASIUN } from "./halaman.mjs";

const AKAR = resolve(fileURLToPath(new URL("..", import.meta.url)));
const temuan = [];
const catat = (berkas, pesan) => temuan.push(`${berkas}: ${pesan}`);

const URUTAN_HEAD = [
  /^<meta charset="utf-8">$/,
  /^<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">$/,
  /^<meta http-equiv="Content-Security-Policy" content="[^"]+">$/,
  /^<meta name="referrer" content="strict-origin-when-cross-origin">$/,
  /^<title>[^<]+<\/title>$/,
  /^<meta name="description" content="[^"]+">$/,
  /^<meta name="text-scale" content="scale">$/,
  /^<meta name="color-scheme" content="light dark">$/,
  /^<meta name="theme-color" content="#FBF8F3" media="\(prefers-color-scheme: light\)">$/,
  /^<meta name="theme-color" content="#0F1720" media="\(prefers-color-scheme: dark\)">$/,
  /^<link rel="manifest" href="manifest\.webmanifest">$/,
  /^<link rel="icon" href="assets\/ikon\/favicon\.svg" type="image\/svg\+xml">$/,
  /^<link rel="apple-touch-icon" href="assets\/ikon\/apple-touch-icon\.png">$/,
  /^<link rel="preload" href="assets\/font\/plus-jakarta-sans-var-latin\.woff2" as="font" type="font\/woff2" crossorigin>$/,
  /^<script src="assets\/js\/tema-awal\.js"><\/script>$/,
  /^<link rel="stylesheet" href="assets\/css\/utama\.css">$/,
  /^<link rel="stylesheet" href="assets\/css\/cetak\.css" media="print">$/,
  /^<script type="module" src="assets\/js\/app\.js"><\/script>$/,
];
// GT-01 S7: huruf judul League Spartan di-preload di index.html, tepat setelah preload Plus Jakarta Sans.
// GT-03 S8: juga di halaman pola C.
const PRELOAD_JUDUL = '<link rel="preload" href="assets/font/league-spartan-judul-latin.woff2" as="font" type="font/woff2" crossorigin>';
const BARIS_PRELOAD_ISI = URUTAN_HEAD.findIndex((pola) => pola.source.includes("plus-jakarta-sans"));
// GT-01 S3: pil "Saya guru" sebagai butir terakhir menu kepala di semua halaman.
const PIL_GURU = /<li class="kepala-guru"><a href="guru\.html"(?: aria-current="page")?><svg class="ikon" aria-hidden="true"><use href="assets\/ikon\/sprite\.svg#ikon-guru"><\/use><\/svg>Saya guru<\/a><\/li>\n {8}<\/ul>\n {6}<\/nav>/;

function teksPolos(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function ambil(html, pola) {
  const m = html.match(pola);
  return m ? m[0] : null;
}

function semua(html, pola) {
  return [...html.matchAll(pola)];
}

async function ada(jalur) {
  try {
    return (await stat(jalur)).isFile();
  } catch {
    return false;
  }
}

const isi = new Map();
for (const h of HALAMAN) {
  try {
    isi.set(h.berkas, await readFile(join(AKAR, h.berkas), "utf-8"));
  } catch {
    catat(h.berkas, "berkas tidak ada");
  }
}

// 1. Tidak ada berkas .html lain di akar repositori.
const daftarAkar = (await readdir(AKAR)).filter((n) => n.endsWith(".html"));
for (const n of daftarAkar) {
  if (!HALAMAN.some((h) => h.berkas === n)) catat(n, "halaman tidak terdaftar di tests/halaman.mjs");
}

const versiJs = (await readFile(join(AKAR, "assets/js/versi.js"), "utf-8")).match(/VERSI\s*=\s*"([^"]+)"/)?.[1];
const idPerBerkas = new Map();
for (const [berkas, html] of isi) {
  idPerBerkas.set(berkas, new Set(semua(html, /\sid="([^"]+)"/g).map((m) => m[1])));
}

let kepalaAcuan = null;
let kakiAcuan = null;
let cspAcuan = null;
const judulTab = new Map();
let jumlahTodo = 0;

for (const h of HALAMAN) {
  const html = isi.get(h.berkas);
  if (!html) continue;
  const b = h.berkas;

  // 2. Bahasa dan judul tab.
  if (!html.startsWith("<!DOCTYPE html>\n<html lang=\"id\">")) catat(b, 'harus diawali <!DOCTYPE html> dan <html lang="id">');
  const judul = semua(html, /<title>([^<]*)<\/title>/g);
  if (judul.length !== 1) catat(b, `harus ada tepat satu <title> (ada ${judul.length})`);
  else {
    const t = teksPolos(judul[0][1]);
    if (t !== h.judulTab) catat(b, `judul tab "${t}" seharusnya "${h.judulTab}"`);
    if (judulTab.has(t)) catat(b, `judul tab sama dengan ${judulTab.get(t)}`);
    judulTab.set(t, b);
  }

  // 3. Urutan <head>, CSP, <base>, zoom.
  const head = ambil(html, /<head>[\s\S]*?<\/head>/);
  const barisHead = head.split("\n").map((l) => l.trim()).filter((l) => l && l !== "<head>" && l !== "</head>");
  let tanpaBase = barisHead.filter((l) => !l.startsWith("<base "));
  // GT-03 S8: halaman pola C (<main class="halaman-babak">) memakai judul League Spartan, jadi wajib mem-preload-nya.
  const polaC = /<main class="halaman-babak">/.test(html);
  if (b === "index.html" || polaC) {
    if (tanpaBase[BARIS_PRELOAD_ISI + 1] !== PRELOAD_JUDUL) catat(b, "preload huruf judul League Spartan harus tepat setelah preload Plus Jakarta Sans (docs/spek/GT-01.md S7, GT-03 S8)");
    else tanpaBase = tanpaBase.toSpliced(BARIS_PRELOAD_ISI + 1, 1);
  } else if (tanpaBase.includes(PRELOAD_JUDUL)) {
    catat(b, "preload huruf judul League Spartan hanya untuk index.html dan halaman pola C (docs/spek/GT-01.md S7, GT-03 S8)");
  }
  // NW-06 P1: halaman stasiun pola C memuat stasiun.css tepat setelah utama.css; halaman lain tidak.
  const CSS_STASIUN = '<link rel="stylesheet" href="assets/css/stasiun.css">';
  const barisUtama = tanpaBase.indexOf('<link rel="stylesheet" href="assets/css/utama.css">');
  if (polaC && h.stasiun) {
    if (tanpaBase[barisUtama + 1] !== CSS_STASIUN) catat(b, "halaman stasiun pola C harus memuat stasiun.css tepat setelah utama.css (docs/spek/NW-06.md P1)");
    else tanpaBase = tanpaBase.toSpliced(barisUtama + 1, 1);
  } else if (tanpaBase.includes(CSS_STASIUN)) {
    catat(b, "stasiun.css hanya untuk halaman stasiun pola C (docs/spek/NW-06.md P1)");
  }
  // NW-07 P2: empat halaman bagian Ruang Baca memuat baca.css tepat setelah utama.css; halaman lain tidak.
  const CSS_BACA = '<link rel="stylesheet" href="assets/css/baca.css">';
  if (/^baca-/.test(b)) {
    if (tanpaBase[barisUtama + 1] !== CSS_BACA) catat(b, "halaman bagian Ruang Baca harus memuat baca.css tepat setelah utama.css (docs/spek/NW-07.md P2)");
    else tanpaBase = tanpaBase.toSpliced(barisUtama + 1, 1);
  } else if (tanpaBase.includes(CSS_BACA)) {
    catat(b, "baca.css hanya untuk halaman bagian Ruang Baca (docs/spek/NW-07.md P2)");
  }
  // NW-11 S2: dua halaman Mode Guru memuat guru.css tepat setelah utama.css; halaman lain tidak.
  const CSS_GURU = '<link rel="stylesheet" href="assets/css/guru.css">';
  if (/^guru(-penilaian)?\.html$/.test(b)) {
    if (tanpaBase[barisUtama + 1] !== CSS_GURU) catat(b, "halaman Mode Guru harus memuat guru.css tepat setelah utama.css (docs/spek/NW-11.md S2)");
    else tanpaBase = tanpaBase.toSpliced(barisUtama + 1, 1);
  } else if (tanpaBase.includes(CSS_GURU)) {
    catat(b, "guru.css hanya untuk guru.html dan guru-penilaian.html (docs/spek/NW-11.md S2)");
  }
  // NW-08 P4: pasal.css tepat setelah baca.css (Bagian 3) atau setelah stasiun.css (LKPD); lkpd.css tepat setelah
  // pasal.css hanya di kasus-1…4.html; halaman lain tidak memuat keduanya.
  const lkpd = /^kasus-[1-4]\.html$/.test(b);
  for (const [css, boleh] of [["pasal", b === "baca-ham.html" || lkpd], ["lkpd", lkpd]]) {
    const baris = `<link rel="stylesheet" href="assets/css/${css}.css">`;
    if (boleh) {
      if (tanpaBase[barisUtama + 1] !== baris) catat(b, `${css}.css harus dimuat tepat setelah ${css === "lkpd" ? "pasal.css" : b === "baca-ham.html" ? "baca.css" : "stasiun.css"} (docs/spek/NW-08.md S7)`);
      else tanpaBase = tanpaBase.toSpliced(barisUtama + 1, 1);
    } else if (tanpaBase.includes(baris)) {
      catat(b, `${css}.css hanya untuk ${css === "lkpd" ? "kasus-1…4.html" : "baca-ham.html dan kasus-1…4.html"} (docs/spek/NW-08.md S7)`);
    }
  }
  // Modul halaman (docs/spek/NW-04.md S2.1): boleh satu baris tepat setelah app.js. Keempat LKPD berbagi halaman/kasus.js (NW-08).
  const modulHalaman = `<script type="module" src="assets/js/halaman/${lkpd ? "kasus" : h.dataHalaman}.js"></script>`;
  const adaModul = tanpaBase.length === URUTAN_HEAD.length + 1 && tanpaBase.at(-1) === modulHalaman;
  const intiHead = adaModul ? tanpaBase.slice(0, -1) : tanpaBase;
  if (intiHead.length !== URUTAN_HEAD.length || !intiHead.every((l, i) => URUTAN_HEAD[i].test(l))) {
    catat(b, "urutan atau isi <head> tidak sesuai S2.1 (dan docs/spek/NW-04.md S2.1)");
  }
  if (adaModul && !(await ada(join(AKAR, "assets/js/halaman", `${lkpd ? "kasus" : h.dataHalaman}.js`)))) {
    catat(b, `modul halaman assets/js/halaman/${lkpd ? "kasus" : h.dataHalaman}.js tidak ada`);
  }
  const base = barisHead.filter((l) => l.startsWith("<base "));
  if (b === "404.html") {
    if (base.length !== 1 || base[0] !== '<base href="/neraca-warga/">') catat(b, '404.html harus memuat tepat satu <base href="/neraca-warga/">');
    else if (barisHead.indexOf(base[0]) !== 3) catat(b, "<base> harus tepat setelah CSP");
  } else if (base.length) {
    catat(b, "<base> hanya boleh ada di 404.html");
  }
  const csp = ambil(head, /<meta http-equiv="Content-Security-Policy" content="[^"]+">/);
  cspAcuan ??= csp;
  if (csp !== cspAcuan) catat(b, "CSP berbeda dari halaman lain");
  if (/user-scalable|maximum-scale/.test(head)) catat(b, "zoom tidak boleh dinonaktifkan");

  // 4. Kepala (termasuk laci) dan kaki identik setelah aria-current dibuang.
  const kepala = ambil(html, /<header class="kepala">[\s\S]*?<\/header>/);
  const kaki = ambil(html, /<footer class="kaki">[\s\S]*?<\/footer>/);
  if (!kepala) catat(b, '<header class="kepala"> tidak ditemukan');
  if (!kaki) catat(b, '<footer class="kaki"> tidak ditemukan');
  const normalKepala = kepala?.replace(/ aria-current="page"/g, "");
  kepalaAcuan ??= normalKepala;
  if (kepala && normalKepala !== kepalaAcuan) catat(b, "kepala halaman berbeda dari halaman lain");
  // NW-04 S2.2–S2.4: logo bergambar, tombol Hapus data di laci, dan dialog Hapus data.
  if (kepala) {
    if (!/<a class="logo" href="index\.html#materi"(?: aria-current="page")?><svg class="logo-gambar" viewBox="0 0 120 120" aria-hidden="true"><use href="assets\/gambar\/logo\.svg#logo"><\/use><\/svg>Neraca Warga<\/a>/.test(kepala)) catat(b, "logo kepala tidak sesuai docs/spek/NW-04.md S2.2");
    const laci = ambil(kepala, /<dialog class="laci"[\s\S]*?<\/dialog>/) ?? "";
    if (!/<button type="button"[^>]*data-hapus-data[^>]*>/.test(laci)) catat(b, "tombol Hapus data tidak ada di laci");
    if (!kepala.includes('<dialog class="dialog-konfirmasi" id="dialog-hapus"')) catat(b, "dialog #dialog-hapus tidak ada di kepala");
    if (!PIL_GURU.test(kepala)) catat(b, "pil Saya guru bukan butir terakhir menu kepala (docs/spek/GT-01.md S3)");
  }
  kakiAcuan ??= kaki;
  if (kaki && kaki !== kakiAcuan) catat(b, "kaki halaman berbeda dari halaman lain");

  // 5. Tautan lewati paling awal; tepat satu <h1 id="judul" tabindex="-1">.
  const body = ambil(html, /<body[^>]*>[\s\S]*<\/body>/);
  const pertama = ambil(body.replace(/^<body[^>]*>/, ""), /<(a|button|input|select|textarea|summary)\b[^>]*>/);
  if (pertama !== '<a class="lewati" href="#judul">') catat(b, "elemen pertama yang dapat difokus harus tautan lewati ke #judul");
  const h1 = semua(html, /<h1\b([^>]*)>([\s\S]*?)<\/h1>/g);
  if (h1.length !== 1) catat(b, `harus ada tepat satu <h1> (ada ${h1.length})`);
  else {
    if (!/\bid="judul"/.test(h1[0][1]) || !/\btabindex="-1"/.test(h1[0][1])) catat(b, '<h1> harus id="judul" dan tabindex="-1"');
    if (teksPolos(h1[0][2]) !== h.judul) catat(b, `<h1> "${teksPolos(h1[0][2])}" seharusnya "${h.judul}"`);
  }

  // 6. Landmark dan live region.
  for (const [tag, n] of [["header", 1], ["main", 1], ["footer", 1]]) {
    const jml = semua(html, new RegExp(`<${tag}\\b`, "g")).length;
    if (jml !== n) catat(b, `harus ada ${n} <${tag}> (ada ${jml})`);
  }
  const pengumuman = semua(html, /id="pengumuman"/g).length;
  if (pengumuman !== 1 || !html.includes('<div id="pengumuman" class="visually-hidden" role="status" aria-live="polite"></div>')) {
    catat(b, 'harus ada tepat satu #pengumuman role="status" aria-live="polite"');
  }

  // 7. Tanpa gaya/skrip inline dan atribut on*.
  if (/<style[\s>]/i.test(html)) catat(b, "ada elemen <style>");
  if (/\sstyle="/i.test(html)) catat(b, "ada atribut style");
  for (const m of semua(html, /<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/\bsrc="/.test(m[1]) || m[2].trim()) catat(b, "ada skrip inline");
  }
  if (/<[a-z][^>]*\son[a-z]+=/i.test(html)) catat(b, "ada atribut on*");

  // 8. Tanpa URL absolut ke situs sendiri (<base> di 404.html sudah diperiksa di butir 3).
  const htmlTanpaBase = html.replace(/<base [^>]*>/, "");
  for (const m of semua(htmlTanpaBase, /\s(?:href|src|action)="([^"]+)"/g)) {
    const u = m[1];
    if (u.startsWith("/") || u.includes("y4n-d.github.io/neraca-warga")) catat(b, `URL absolut ke situs sendiri: ${u}`);
  }

  // 9. Tautan dan sumber lokal menuju berkas dan jangkar yang ada.
  for (const m of semua(htmlTanpaBase, /\s(href|src)="([^"]+)"/g)) {
    const u = m[2];
    if (/^(https?:|mailto:|tel:|data:)/.test(u)) continue;
    const [jalur, jangkar] = u.split("#");
    const tujuan = jalur === "" ? b : jalur;
    const lengkap = resolve(dirname(join(AKAR, b)), tujuan);
    if (!(await ada(lengkap))) {
      catat(b, `tautan ke berkas yang tidak ada: ${u}`);
      continue;
    }
    if (jangkar !== undefined && jangkar !== "" && tujuan.endsWith(".svg")) {
      // Rujukan <use> ke simbol di berkas SVG (logo, sprite ikon): id-nya wajib ada.
      const svg = await readFile(lengkap, "utf-8");
      if (!svg.includes(`id="${jangkar}"`)) catat(b, `id tidak ditemukan di berkas SVG: ${u}`);
      continue;
    }
    if (jangkar !== undefined && jangkar !== "") {
      const ids = idPerBerkas.get(tujuan);
      if (!ids) catat(b, `jangkar ke halaman yang tidak diperiksa: ${u}`);
      else if (!ids.has(jangkar)) catat(b, `jangkar tidak ditemukan: ${u}`);
    }
  }

  // 10. aria-current="page" hanya pada tautan ke halaman itu sendiri. Tautan Beranda selalu index.html#materi (GT-01 R5.1).
  if (/\shref="index\.html"/.test(html)) catat(b, "tautan Beranda harus index.html#materi (docs/spek/GT-01.md R5.1)");
  const hrefDiri = b === "index.html" ? "index.html#materi" : b;
  for (const m of semua(html, /<a\b[^>]*aria-current="page"[^>]*>/g)) {
    const href = m[0].match(/href="([^"]+)"/)?.[1];
    if (href !== hrefDiri) catat(b, `aria-current="page" pada tautan ke ${href}`);
  }
  const tautanDiri = semua(kepala ?? "", new RegExp(`<a\\b[^>]*href="${hrefDiri.replace(".", "\\.")}"[^>]*>`, "g"));
  for (const m of tautanDiri) {
    if (!m[0].includes('aria-current="page"')) catat(b, "tautan ke halaman sendiri di kepala/laci harus aria-current=\"page\"");
  }

  // 11. Atribut body, penanda, label prinsip, bilah bawah.
  const tagBody = ambil(html, /<body[^>]*>/);
  if (!tagBody.includes(`data-halaman="${h.dataHalaman}"`)) catat(b, `<body> harus data-halaman="${h.dataHalaman}"`);
  const stasiunAttr = tagBody.match(/data-stasiun="(\d)"/)?.[1];
  if (String(stasiunAttr ?? "") !== String(h.stasiun ?? "")) catat(b, `data-stasiun seharusnya ${h.stasiun ?? "(tidak ada)"}`);
  const teksPenanda = html.match(/<p class="penanda-teks">([^<]*)<\/p>/)?.[1];
  if (h.stasiun) {
    if (teksPenanda !== `Stasiun ${h.stasiun} dari 6`) catat(b, `penanda seharusnya "Stasiun ${h.stasiun} dari 6"`);
    const titik = ambil(html, /<ol class="penanda-titik"[\s\S]*?<\/ol>/) ?? "";
    const li = semua(titik, /<li([^>]*)><span class="visually-hidden">([^<]+)<\/span><\/li>/g);
    if (li.length !== 6 || li.some((m, i) => m[2] !== NAMA_STASIUN[i])) catat(b, "titik penanda harus enam, bernama Mulai…Berkarya");
    const aktif = li.findIndex((m) => m[1].includes('aria-current="step"'));
    if (aktif !== h.stasiun - 1 || li.filter((m) => m[1].includes("aria-current")).length !== 1) catat(b, "titik aktif penanda tidak sesuai");
  } else if (teksPenanda) {
    catat(b, "halaman ini tidak boleh memuat penanda stasiun");
  }
  const chip = semua(html, /<span class="chip-prinsip">([^<]+)<\/span>/g).map((m) => m[1]);
  if (chip.join("|") !== h.prinsip.join("|")) catat(b, `label prinsip "${chip.join(", ")}" seharusnya "${h.prinsip.join(", ")}"`);

  const bilah = ambil(html, /<nav class="bilah-bawah"[\s\S]*?<\/nav>/);
  if (!h.kiri && !h.kanan) {
    if (bilah) catat(b, "halaman ini tidak boleh memuat bilah bawah");
  } else if (!bilah) {
    catat(b, "bilah bawah tidak ditemukan");
  } else {
    for (const [sisi, data] of [["kiri", h.kiri], ["kanan", h.kanan]]) {
      const a = bilah.match(new RegExp(`<a class="bilah-${sisi}" href="([^"]+)"[^>]*>([\\s\\S]*?)</a>`));
      if (!data) {
        if (a) catat(b, `bilah bawah sisi ${sisi} seharusnya kosong`);
        continue;
      }
      if (!a) {
        catat(b, `bilah bawah sisi ${sisi} tidak ditemukan`);
        continue;
      }
      const teks = teksPolos(a[2]);
      const harap = `${data.arah}: ${data.tujuan}`;
      if (a[1] !== data.href || teks !== harap) catat(b, `bilah ${sisi} "${teks}" → ${a[1]} seharusnya "${harap}" → ${data.href}`);
    }
  }

  // 12. Komentar tempat kartu Nara.
  // Sejak NW-04, komentar tempat kartu boleh diganti kartu sungguhan (<nw-tanya>).
  const adaTempat = html.includes("<!-- NW-04: kartu Nara pertama") || /<nw-tanya\b/.test(html);
  if (h.siswa && !adaTempat) catat(b, "komentar tempat kartu Nara atau <nw-tanya> tidak ditemukan");
  if (!h.siswa && adaTempat) catat(b, "halaman non-siswa tidak boleh memuat tempat kartu Nara atau <nw-tanya>");

  // 13. Versi di kaki sama dengan versi.js.
  const versiKaki = html.match(/<span data-versi>([^<]+)<\/span>/)?.[1];
  if (versiKaki !== versiJs) catat(b, `versi di kaki (${versiKaki}) berbeda dari assets/js/versi.js (${versiJs})`);

  // 14. Hitung TODO-YAN.
  jumlahTodo += semua(html, /TODO-YAN/g).length;
}

if (temuan.length) {
  console.error(`AU-02 gagal: ${temuan.length} temuan`);
  for (const t of temuan) console.error(`  ✗ ${t}`);
  process.exit(1);
}
console.log(`AU-02 lulus: ${HALAMAN.length} halaman, kerangka konsisten. Penanda TODO-YAN: ${jumlahTodo}.`);
