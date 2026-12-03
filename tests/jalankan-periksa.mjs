/* npm run periksa · menjalankan semua pemeriksa statis yang tersedia (04 §17).
   Pemeriksa milik Jalur B (data, kesetiaan konten, naskah) otomatis ikut begitu berkasnya ada. */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const AKAR = resolve(fileURLToPath(new URL("..", import.meta.url)));
const npx = process.platform === "win32" ? "npx.cmd" : "npx";

const langkah = [
  { kode: "AU-01", nama: "Validasi HTML", perintah: [npx, "html-validate", "*.html"], wajib: true },
  { kode: "AU-02", nama: "Kerangka halaman", perintah: [process.execPath, "tests/periksa-kerangka.mjs"], wajib: true },
  { kode: "AU-03", nama: "Data (Jalur B)", perintah: [process.execPath, "tests/periksa-data.mjs"], berkas: "tests/periksa-data.mjs" },
  { kode: "AU-04", nama: "Kesetiaan konten (Jalur B)", perintah: [process.execPath, "tests/periksa-modul.mjs"], berkas: "tests/periksa-modul.mjs" },
  { kode: "AU-11", nama: "Naskah percakapan (Jalur B)", perintah: [process.execPath, "tests/periksa-naskah.mjs"], berkas: "tests/periksa-naskah.mjs" },
  { kode: "AU-12", nama: "Ritme dua arah (Jalur B)", perintah: [process.execPath, "tests/periksa-naskah.mjs", "--ritme"], berkas: "tests/periksa-naskah.mjs" },
  { kode: "AU-09", nama: "Daftar precache", perintah: [process.execPath, "tests/periksa-sw.mjs"], berkas: "tests/periksa-sw.mjs" },
];

let gagal = 0;
for (const l of langkah) {
  if (l.berkas && !existsSync(resolve(AKAR, l.berkas))) {
    console.log(`– ${l.kode} ${l.nama}: dilewati (${l.berkas} belum ada)`);
    continue;
  }
  console.log(`▶ ${l.kode} ${l.nama}`);
  const hasil = spawnSync(l.perintah[0], l.perintah.slice(1), { cwd: AKAR, stdio: "inherit", shell: process.platform === "win32" });
  if (hasil.status === 0) {
    console.log(`✓ ${l.kode} lulus`);
  } else {
    console.log(`✗ ${l.kode} gagal`);
    gagal++;
  }
}

if (gagal) {
  console.error(`\n${gagal} pemeriksaan gagal.`);
  process.exit(1);
}
console.log("\nSemua pemeriksaan statis lulus.");
