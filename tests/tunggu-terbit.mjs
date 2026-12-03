/* Menunggu GitHub Pages menyajikan berkas yang sama persis dengan commit ini
   (cache GitHub Pages bisa terlambat sampai ±10 menit). Dipakai .github/workflows/terbit.yml.
   Menjalankan: ALAMAT_SITUS=https://y4n-d.github.io/neraca-warga/ node tests/tunggu-terbit.mjs */
import { readFile, readdir } from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const AKAR = resolve(fileURLToPath(new URL("..", import.meta.url)));
const ALAMAT = process.env.ALAMAT_SITUS ?? "https://y4n-d.github.io/neraca-warga/";
const BATAS_MS = Number(process.env.BATAS_TUNGGU_MS ?? 15 * 60_000);
const JEDA_MS = 30_000;

async function daftarBerkas(folder) {
  const hasil = [];
  for (const entri of await readdir(folder, { withFileTypes: true })) {
    const jalur = join(folder, entri.name);
    if (entri.isDirectory()) hasil.push(...(await daftarBerkas(jalur)));
    else hasil.push(jalur);
  }
  return hasil;
}

const berkas = [
  ...(await readdir(AKAR)).filter((n) => n.endsWith(".html")).map((n) => join(AKAR, n)),
  ...(await daftarBerkas(join(AKAR, "assets"))),
].map((p) => relative(AKAR, p).split(sep).join("/"));

async function periksaSekali() {
  const beda = [];
  await Promise.all(berkas.map(async (r) => {
    try {
      const res = await fetch(new URL(r, ALAMAT), { cache: "no-store" });
      const isiSitus = Buffer.from(await res.arrayBuffer());
      const isiLokal = await readFile(join(AKAR, r));
      if (!res.ok || !isiSitus.equals(isiLokal)) beda.push(`${r} (${res.status})`);
    } catch (galat) {
      beda.push(`${r} (${galat.message})`);
    }
  }));
  return beda;
}

const mulai = Date.now();
for (;;) {
  const beda = await periksaSekali();
  if (beda.length === 0) {
    console.log(`Situs sudah sama dengan commit ini (${berkas.length} berkas).`);
    break;
  }
  const lewat = Date.now() - mulai;
  if (lewat > BATAS_MS) {
    console.error(`Setelah ${Math.round(lewat / 60000)} menit, ${beda.length} berkas di situs masih berbeda:`);
    for (const b of beda.slice(0, 20)) console.error(`  ✗ ${b}`);
    process.exit(1);
  }
  console.log(`${beda.length} berkas belum diperbarui di situs; menunggu ${JEDA_MS / 1000} detik…`);
  await new Promise((r) => setTimeout(r, JEDA_MS));
}
