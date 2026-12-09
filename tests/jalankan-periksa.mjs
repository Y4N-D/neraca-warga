/* npm run periksa · menjalankan semua pemeriksa statis yang tersedia (04 §17).
   Pemeriksa milik Jalur B (data, kesetiaan konten, naskah) otomatis ikut begitu berkasnya ada.
   Pemeriksa aset milik Jalur C (docs/aset/alat/) ikut sejak NW-04. Pemeriksa huruf butuh Python 3
   dengan fonttools dan brotli: di CI wajib, di luar CI dilewati bila pustakanya tidak ada. Variabel PYTHON boleh
   menunjuk Python lain (misalnya lingkungan terpisah). Hanya npx yang dijalankan lewat shell di Windows; Node dan
   Python dijalankan langsung, karena jalurnya bisa berspasi, misalnya "C:\Program Files\nodejs" (docs/spek/GT-01.md R6). */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const AKAR = resolve(fileURLToPath(new URL("..", import.meta.url)));
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const python = process.env.PYTHON || (process.platform === "win32" ? "python" : "python3");
const DI_CI = Boolean(process.env.CI);

function pythonSiap() {
  const cek = spawnSync(python, ["-c", "import fontTools, brotli"], { cwd: AKAR, stdio: "ignore" });
  return cek.status === 0;
}

const langkah = [
  { kode: "AU-01", nama: "Validasi HTML", perintah: [npx, "html-validate", "*.html"], wajib: true, lewatShell: true },
  { kode: "AU-02", nama: "Kerangka halaman", perintah: [process.execPath, "tests/periksa-kerangka.mjs"], wajib: true },
  { kode: "AU-03", nama: "Data (Jalur B)", perintah: [process.execPath, "tests/periksa-data.mjs"], berkas: "tests/periksa-data.mjs" },
  { kode: "AU-04", nama: "Kesetiaan konten (Jalur B)", perintah: [process.execPath, "tests/periksa-modul.mjs"], berkas: "tests/periksa-modul.mjs" },
  { kode: "AU-11", nama: "Naskah percakapan (Jalur B)", perintah: [process.execPath, "tests/periksa-naskah.mjs"], berkas: "tests/periksa-naskah.mjs" },
  { kode: "AU-12", nama: "Ritme dua arah (Jalur B)", perintah: [process.execPath, "tests/periksa-naskah.mjs", "--ritme"], berkas: "tests/periksa-naskah.mjs" },
  { kode: "AU-09", nama: "Daftar precache", perintah: [process.execPath, "tests/periksa-sw.mjs"], berkas: "tests/periksa-sw.mjs" },
  { kode: "ASET", nama: "Aset visual (Jalur C)", perintah: [process.execPath, "docs/aset/alat/periksa-aset.mjs"], berkas: "docs/aset/alat/periksa-aset.mjs" },
  { kode: "HURUF", nama: "Huruf (Jalur C)", perintah: [python, "docs/aset/alat/periksa-huruf.py"], berkas: "docs/aset/alat/periksa-huruf.py", butuhPython: true },
];

let gagal = 0;
for (const l of langkah) {
  if (l.berkas && !existsSync(resolve(AKAR, l.berkas))) {
    console.log(`– ${l.kode} ${l.nama}: dilewati (${l.berkas} belum ada)`);
    continue;
  }
  if (l.butuhPython && !DI_CI && !pythonSiap()) {
    console.log(`– ${l.kode} ${l.nama}: dilewati (Python 3 dengan fonttools dan brotli tidak ditemukan; di GitHub Actions langkah ini wajib)`);
    continue;
  }
  console.log(`▶ ${l.kode} ${l.nama}`);
  // npx.cmd di Windows hanya bisa lewat shell; perintahnya tetap (tanpa masukan pengguna), jadi ditulis utuh sebagai satu teks
  const hasil = process.platform === "win32" && l.lewatShell === true
    ? spawnSync(l.perintah.join(" "), { cwd: AKAR, stdio: "inherit", shell: true })
    : spawnSync(l.perintah[0], l.perintah.slice(1), { cwd: AKAR, stdio: "inherit" });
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
