// Menyusun assets/ikon/sprite.svg (spesifikasi NW-02 S6).
// Pemakaian dari akar repositori:
//   npm pack lucide-static@1.87.0 && tar -xzf lucide-static-1.87.0.tgz   (di folder sementara di luar repositori)
//   node docs/aset/alat/buat-sprite.mjs <folder>/package
// Ikon Lucide disalin apa adanya (ISC/MIT, lihat assets/ikon/LISENSI-LUCIDE.txt).
// Ikon khusus dan wajah diambil dari docs/aset/sumber/ikon-khusus.svg.
import { readFile, writeFile, copyFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const AKAR = join(dirname(fileURLToPath(import.meta.url)), "../../..");
const paket = process.argv[2];
if (!paket) {
  console.error("Pemakaian: node docs/aset/alat/buat-sprite.mjs <folder paket lucide-static>");
  process.exit(1);
}
const VERSI = "1.87.0";
const info = JSON.parse(await readFile(join(paket, "package.json"), "utf8"));
if (info.version !== VERSI) {
  console.error(`Versi lucide-static harus ${VERSI}, ditemukan ${info.version}`);
  process.exit(1);
}

// id → nama ikon Lucide (spesifikasi S6)
const LUCIDE = [
  ["ikon-menu", "menu"], ["ikon-tutup", "x"], ["ikon-sebelumnya", "arrow-left"], ["ikon-berikutnya", "arrow-right"],
  ["ikon-buka", "chevron-down"], ["ikon-ruang-baca", "book-open"], ["ikon-glosarium", "book-a"], ["ikon-guru", "presentation"],
  ["ikon-tautan-luar", "external-link"], ["ikon-cari", "search"],
  ["ikon-tema-otomatis", "sun-moon"], ["ikon-tema-terang", "sun"], ["ikon-tema-gelap", "moon"],
  ["ikon-salin", "copy"], ["ikon-centang", "check"], ["ikon-cetak", "printer"], ["ikon-hapus", "trash-2"],
  ["ikon-ulangi", "rotate-ccw"], ["ikon-putar", "play"], ["ikon-jeda", "pause"], ["ikon-pasang", "download"],
  ["ikon-muat-ulang", "refresh-cw"],
  ["ikon-berhasil", "circle-check"], ["ikon-info", "info"], ["ikon-peringatan", "triangle-alert"], ["ikon-bahaya", "circle-x"],
  ["ikon-luring", "wifi-off"], ["ikon-lencana", "award"],
  ["ikon-petunjuk", "lightbulb"], ["ikon-bantuan", "life-buoy"], ["ikon-telepon", "phone"], ["ikon-timer", "timer"],
  ["ikon-kelompok", "users"],
  ["ikon-stasiun-mulai", "hand"], ["ikon-stasiun-amati", "eye"], ["ikon-stasiun-selidiki", "file-search"],
  ["ikon-stasiun-uji", "clipboard-check"], ["ikon-stasiun-renungkan", "sprout"], ["ikon-stasiun-berkarya", "megaphone"],
  ["ikon-lembaga", "landmark"],
];
const ATR = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

const baris = [];
for (const [id, nama] of LUCIDE) {
  const svg = await readFile(join(paket, "icons", `${nama}.svg`), "utf8");
  const isi = svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1].replace(/\s*\n\s*/g, "").trim();
  baris.push(`<symbol id="${id}" ${ATR}>${isi}</symbol>`);
}
const sumber = await readFile(join(AKAR, "docs/aset/sumber/ikon-khusus.svg"), "utf8");
const khusus = [...sumber.matchAll(/<symbol id="ikon-[a-z-]+"[\s\S]*?<\/symbol>/g)].map((m) => m[0]);
if (khusus.length !== 9) {
  console.error(`Harus ada 9 simbol khusus (3 ikon + 6 wajah), ditemukan ${khusus.length}`);
  process.exit(1);
}
baris.push(...khusus);

const teks =
  '<svg xmlns="http://www.w3.org/2000/svg">\n' +
  `<!-- Ikon Lucide ${VERSI} (ISC dan MIT, lihat LISENSI-LUCIDE.txt). Ikon hak, kewajiban, neraca, dan wajah Cek Perasaan: Neraca Warga (CC BY-NC-SA 4.0). -->\n` +
  baris.join("\n") + "\n</svg>\n";
await writeFile(join(AKAR, "assets/ikon/sprite.svg"), teks);
await copyFile(join(paket, "LICENSE"), join(AKAR, "assets/ikon/LISENSI-LUCIDE.txt"));
console.log(`assets/ikon/sprite.svg: ${baris.length} simbol, ${Buffer.byteLength(teks)} B; LISENSI-LUCIDE.txt disalin`);
