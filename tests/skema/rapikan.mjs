/* Perapi format JSON data dan naskah (NW-03 S2).
   Pemakaian: node tests/skema/rapikan.mjs <berkas.json …>   (tanpa argumen: semua berkas di assets/data/)
   Opsi --periksa: hanya melaporkan berkas yang belum rapi, tanpa menulis.

   Format "rapat-terbaca":
   (a) nilai yang muat dalam 120 karakter ditulis satu baris;
   (b) segmen teks, daftar berisi nilai sederhana, dan daftar berisi satu segmen selalu satu baris;
   (c) objek yang lebih panjang dipecah dengan indentasi 2 spasi, dan kunci bernilai sederhana
       dikumpulkan dalam baris sepanjang paling banyak 120 karakter. */
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LEBAR = 120;
const sederhana = (v) => v === null || ["string", "number", "boolean"].includes(typeof v);
const kosong = (v) => (Array.isArray(v) && v.length === 0) || (v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === 0);
const segmen = (v) => v && typeof v === "object" && !Array.isArray(v) && "teks" in v && Object.values(v).every(sederhana);
const bolehDikemas = (v) => sederhana(v) || kosong(v) || (Array.isArray(v) && v.every(sederhana));

function sebaris(v) {
  if (sederhana(v)) return JSON.stringify(v);
  if (Array.isArray(v)) return v.length ? `[${v.map(sebaris).join(", ")}]` : "[]";
  const e = Object.entries(v);
  return e.length ? `{ ${e.map(([k, x]) => `${JSON.stringify(k)}: ${sebaris(x)}`).join(", ")} }` : "{}";
}

function wajibSebaris(v) {
  if (sederhana(v) || kosong(v) || segmen(v)) return true;
  if (Array.isArray(v)) return v.every(sederhana) || (v.length === 1 && segmen(v[0]));
  return false;
}

function rapikanNilai(v, indent, awalan) {
  const satu = sebaris(v);
  if (wajibSebaris(v) || indent + awalan.length + satu.length <= LEBAR) return satu;
  const sp = " ".repeat(indent + 2);
  if (Array.isArray(v)) {
    return `[\n${v.map((x) => sp + rapikanNilai(x, indent + 2, "")).join(",\n")}\n${" ".repeat(indent)}]`;
  }
  const baris = [];
  let kemas = [];
  const tutupKemas = () => {
    if (!kemas.length) return;
    let kini = "";
    for (const bagian of kemas) {
      if (kini && sp.length + kini.length + 2 + bagian.length > LEBAR) {
        baris.push(sp + kini);
        kini = bagian;
      } else kini = kini ? `${kini}, ${bagian}` : bagian;
    }
    baris.push(sp + kini);
    kemas = [];
  };
  for (const [k, x] of Object.entries(v)) {
    const kunci = `${JSON.stringify(k)}: `;
    if (bolehDikemas(x)) kemas.push(kunci + sebaris(x));
    else {
      tutupKemas();
      baris.push(sp + kunci + rapikanNilai(x, indent + 2, kunci));
    }
  }
  tutupKemas();
  return `{\n${baris.join(",\n")}\n${" ".repeat(indent)}}`;
}

export function rapikan(json) {
  return rapikanNilai(json, 0, "") + "\n";
}

function semuaBerkas(dir) {
  const hasil = [];
  for (const f of readdirSync(dir)) {
    const j = join(dir, f);
    if (statSync(j).isDirectory()) hasil.push(...semuaBerkas(j));
    else if (f.endsWith(".json")) hasil.push(j);
  }
  return hasil.sort();
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const periksa = process.argv.includes("--periksa");
  let berkas = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  if (!berkas.length) berkas = semuaBerkas(resolve(fileURLToPath(new URL("../../assets/data", import.meta.url))));
  let belum = 0;
  for (const b of berkas) {
    const asli = readFileSync(b, "utf8");
    const rapi = rapikan(JSON.parse(asli));
    if (asli === rapi) continue;
    belum++;
    if (periksa) console.log(`belum rapi: ${b}`);
    else {
      writeFileSync(b, rapi);
      console.log(`dirapikan: ${b}`);
    }
  }
  if (!belum) console.log(`${berkas.length} berkas sudah rapi.`);
}
