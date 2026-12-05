/* Fungsi bersama untuk pemeriksa Jalur B (NW-03 S6.1):
   tests/periksa-data.mjs (AU-03), tests/periksa-modul.mjs (AU-04), tests/periksa-naskah.mjs (AU-11, AU-12).
   Tanpa dependensi baru: hanya modul bawaan Node. */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";

export const AKAR = resolve(fileURLToPath(new URL("../..", import.meta.url)));
export const DATA = join(AKAR, "assets/data");
export const NASKAH = join(DATA, "percakapan");
export const SKEMA = join(AKAR, "tests/skema");
export const LAPORAN = join(AKAR, "docs/laporan/verifikasi-konten.md");

export const BERKAS_DATA = [
  "hak-kewajiban", "pasal", "kuis", "lkpd", "perasaan", "jppi", "pisa",
  "pasangan", "skenario", "glosarium", "alur-guru", "rubrik", "lencana",
];
export const BERKAS_NASKAH = [
  "beranda", "mulai", "amati", "ruang-baca", "baca-permasalahan", "baca-upaya", "baca-ham",
  "baca-penegakan-hukum", "selidiki", "lkpd", "uji", "renungkan", "berkarya",
];

export function baca(jalur) {
  return readFileSync(jalur, "utf8");
}

export function bacaJson(jalur) {
  return JSON.parse(baca(jalur));
}

/* ---------- Normalisasi (04 §17) ---------- */

export function normalisasi(teks) {
  return String(teks).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

/* Kata menurut AU-12: rangkaian tanpa spasi yang memuat minimal satu huruf atau angka. */
export function hitungKata(teks) {
  return String(teks).split(/\s+/u).filter((k) => /[\p{L}\p{N}]/u.test(k)).length;
}

const KEPALA_KAKI = [
  /^\s*MODUL AJAR PENDIDIKAN PANCASILA(\s+• Kelas IX \/ Fase D • Tantangan Pemenuhan Hak dan Kewajiban)?\s*$/,
  /^\s*• Kelas IX \/ Fase D • Tantangan Pemenuhan Hak dan Kewajiban\s*$/,
  /^\s*SMP \.+ • I Wayan Gede Griyawana(\s+Halaman \d+)?\s*$/,
  /^\s*Halaman \d+\s*$/,
];

let _modul = null;
/* Kedua teks ekstraksi modul setelah baris kepala dan kaki halaman PDF dibuang, lalu dinormalisasi. */
export function teksModul() {
  if (_modul) return _modul;
  _modul = ["modul-ajar.txt", "modul-ajar-tata-letak.txt"].map((nama) => {
    const baris = baca(join(AKAR, "docs/sumber", nama)).split(/\r?\n/);
    return normalisasi(baris.filter((b) => !KEPALA_KAKI.some((p) => p.test(b))).join("\n"));
  });
  return _modul;
}

export function adaDiModul(teks) {
  const n = normalisasi(teks);
  return n.length > 0 && teksModul().some((m) => m.includes(n));
}

const TANDA_ASAL = /`?\[(MODUL|ADAPTASI|DRAF|VERIFIKASI-PASAL|DIISI-YAN)\]`?/g;

/* 02 tanpa tanda asal, ditambah 04 §7 (label isian tambahan L2 hanya tertulis di sana). */
export function korpusDari(teks02, teks04) {
  const awal = teks04.indexOf("## 7.");
  const akhir = teks04.indexOf("## 8.", awal);
  const bagian7 = awal >= 0 ? teks04.slice(awal, akhir > awal ? akhir : undefined) : "";
  return normalisasi(teks02.replace(TANDA_ASAL, " ")) + "|" + normalisasi(bagian7.replace(TANDA_ASAL, " "));
}

let _korpus = null;
export function korpusSumber() {
  if (_korpus) return _korpus;
  _korpus = korpusDari(baca(join(AKAR, "docs/02-SPESIFIKASI-KONTEN.md")), baca(join(AKAR, "docs/04-SPESIFIKASI-TEKNIS.md")));
  return _korpus;
}

/* ---------- Penjelajah teks tampilan (S3) ---------- */

/* Kunci yang seluruh isinya teknis (kecuali peta `teks` di dalam `isian`). */
export const TEKNIS_PENUH = new Set(["tindakan", "pemicu", "geser", "bobot", "asing", "isian"]);
/* Kunci yang teknis bila nilainya teks, angka, atau daftar teks/angka. */
export const TEKNIS_SEDERHANA = new Set([
  "versi", "sumber", "halaman", "dipakai", "potongan", "potonganPanjang", "id", "no", "tp", "kunci",
  "jawaban", "jenis", "bab", "href", "bagian", "langkah", "asal", "status", "kode", "gaya", "nilai",
  "pose", "syarat", "simpan", "lanjut", "buka", "elemen", "peristiwa", "komponen", "dalam", "aksi",
  "tanda", "saat", "ke", "mode", "modeKelas", "lkpd", "ubah", "gulir", "situasi", "ruangBaca",
  "catatanInternal", "medan", "dari",
]);

const sederhana = (v) => v === null || ["string", "number", "boolean"].includes(typeof v);

function apakahKartu(o) {
  return o && typeof o.id === "string" && /^N-[A-Z0-9]+-\d+[a-z]?$/.test(o.id) && Array.isArray(o.langkah);
}

/* Menghasilkan semua teks tampilan beserta jalur, asal, status, dan kode yang berlaku. */
export function jelajahTeks(json) {
  const hasil = [];
  const jalan = (nilai, jalur, konteks, kunci) => {
    if (Array.isArray(nilai)) {
      nilai.forEach((v, i) => jalan(v, `${jalur}[${i}]`, konteks, kunci));
      return;
    }
    if (nilai && typeof nilai === "object") {
      const k = { ...konteks };
      if (typeof nilai.asal === "string") k.asal = nilai.asal;
      if (typeof nilai.status === "string") k.status = konteks.status === "draf" ? "draf" : nilai.status;
      if (typeof nilai.kode === "string") k.kode = nilai.kode;
      else if (apakahKartu(nilai)) k.kode = nilai.id;
      for (const [kc, v] of Object.entries(nilai)) {
        if (kc === "isian" && v && typeof v === "object") {
          for (const [nama, s] of Object.entries(v)) {
            if (s && typeof s === "object" && s.teks && typeof s.teks === "object") {
              for (const [id, t] of Object.entries(s.teks)) jalan(t, `${jalur}.isian.${nama}.teks.${id}`, k, "teks");
            }
          }
          continue;
        }
        if (TEKNIS_PENUH.has(kc)) continue;
        if (TEKNIS_SEDERHANA.has(kc) && (sederhana(v) || (Array.isArray(v) && v.every(sederhana)))) continue;
        jalan(v, jalur ? `${jalur}.${kc}` : kc, k, kc);
      }
      return;
    }
    if (typeof nilai === "string") hasil.push({ jalur, kunci, teks: nilai, asal: konteks.asal ?? null, status: konteks.status ?? null, kode: konteks.kode ?? null });
  };
  jalan(json, "", {}, null);
  return hasil;
}

/* Semua objek yang punya `status` (kartu naskah memakai `id` sebagai kode). */
export function objekBerstatus(json, berkas) {
  const hasil = [];
  const jalan = (nilai, jalur) => {
    if (Array.isArray(nilai)) return nilai.forEach((v, i) => jalan(v, `${jalur}[${i}]`));
    if (!nilai || typeof nilai !== "object") return;
    if (typeof nilai.status === "string") {
      hasil.push({ berkas, jalur, status: nilai.status, kode: nilai.kode ?? (apakahKartu(nilai) ? nilai.id : null), objek: nilai });
    }
    for (const [k, v] of Object.entries(nilai)) if (!TEKNIS_PENUH.has(k)) jalan(v, jalur ? `${jalur}.${k}` : k);
  };
  jalan(json, "");
  return hasil;
}

/* ---------- Pembaca HTML sederhana ---------- */

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const ENTITAS = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function dekode(t) {
  return t.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") return String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENTITAS[e.toLowerCase()] ?? m;
  });
}

/* Mengurai HTML menjadi pohon { tag, atribut, anak, induk } dan simpul teks { teks }.
   Komentar, <script>, <style>, dan <template> dibuang lebih dulu. */
export function bacaHtml(sumber) {
  const bersih = sumber
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|template)\b[\s\S]*?<\/\1\s*>/gi, "");
  const akar = { tag: "#akar", atribut: {}, anak: [], induk: null };
  let kini = akar;
  const pola = /<\/([a-zA-Z][\w:-]*)\s*>|<([a-zA-Z][\w:-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>|<![^>]*>|([^<]+|<)/g;
  let m;
  while ((m = pola.exec(bersih))) {
    if (m[1]) {
      const tag = m[1].toLowerCase();
      let s = kini;
      while (s && s.tag !== tag) s = s.induk;
      if (s && s.induk) kini = s.induk;
    } else if (m[2]) {
      const tag = m[2].toLowerCase();
      const atribut = {};
      const pa = /([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
      let a;
      while ((a = pa.exec(m[3] || ""))) atribut[a[1].toLowerCase()] = dekode(a[2] ?? a[3] ?? a[4] ?? "");
      const el = { tag, atribut, anak: [], induk: kini };
      kini.anak.push(el);
      if (!VOID.has(tag) && !m[4]) kini = el;
    } else if (m[5] !== undefined) {
      kini.anak.push({ teks: dekode(m[5]), induk: kini });
    }
  }
  return akar;
}

export function cariSemua(simpul, uji, hasil = []) {
  for (const a of simpul.anak || []) {
    if (a.tag) {
      if (uji(a)) hasil.push(a);
      cariSemua(a, uji, hasil);
    }
  }
  return hasil;
}

/* Isi teks elemen; elemen yang lolos `lewati(el)` tidak ikut. */
export function teksDari(simpul, lewati = () => false) {
  let t = "";
  for (const a of simpul.anak || []) {
    if (a.tag) {
      if (!lewati(a)) t += teksDari(a, lewati);
    } else t += a.teks;
  }
  return t;
}

export function halamanHtml() {
  return readdirSync(AKAR).filter((f) => f.endsWith(".html")).sort();
}

/* Halaman berkartu: <body data-percakapan> atau elemen <nw-tanya> sungguhan (bukan di dalam komentar). */
export function halamanBerkartu(pohon) {
  const body = cariSemua(pohon, (e) => e.tag === "body")[0];
  const nama = body?.atribut["data-percakapan"];
  const tanya = cariSemua(pohon, (e) => e.tag === "nw-tanya");
  return { berkartu: Boolean(nama) || tanya.length > 0, nama: nama || null, tanya };
}

/* ---------- Isian dan teks ucapan ---------- */

export function namaIsian(teks) {
  return [...String(teks).matchAll(/\{([^{}]+)\}/g)].map((m) => m[1]);
}

/* Penanda tanggapan 02 §0.4. */
export const PENANDA = {
  tepat: ["Tepat!", "Seimbang!", "Betul sekali.", "Kamu jeli!"],
  sebagian: ["Ada benarnya.", "Hampir lengkap."],
  belum: ["Belum tepat.", "Neracaku miring sedikit.", "Hmm, belum pas."],
};

/* Teks segmen gelembung (semua varian: teks, atau, cadangan, daftar). */
export function teksSegmen(seg) {
  const t = [];
  if (!seg || typeof seg !== "object") return t;
  if (typeof seg.teks === "string") t.push(seg.teks);
  for (const a of seg.atau || []) if (typeof a.teks === "string") t.push(a.teks);
  if (typeof seg.cadangan === "string") t.push(seg.cadangan);
  for (const b of seg.daftar || []) t.push(...teksSegmen(b));
  if (seg.tautan?.label) t.push(seg.tautan.label);
  return t;
}

/* Semua gelembung (daftar segmen) dalam satu kartu, beserta nilai tanggapannya. */
export function gelembungKartu(kartu) {
  const hasil = [];
  const tambah = (daftar, jenis, nilai = null) => { if (Array.isArray(daftar)) hasil.push({ jenis, nilai, segmen: daftar }); };
  const pilihanDari = (pilihan) => {
    for (const p of pilihan || []) {
      tambah(p.tanggapan, "tanggapan", p.nilai ?? null);
      if (p.setelah) tambah(p.setelah.tanggapan, "tanggapan", null);
    }
  };
  for (const l of kartu.langkah || []) {
    tambah(l.nara, "nara");
    pilihanDari(l.pilihan);
    for (const r of l.rentang || []) tambah(r.tanggapan, "tanggapan", r.nilai ?? null);
    for (const a of l.aturan || []) { tambah(a.tanggapan, "tanggapan", a.nilai ?? null); pilihanDari(a.pilihan); }
    tambah(l.tanggapanBersama, "tanggapan");
    tambah(l.tanggapan, "tanggapan");
    tambah(l.lewati, "tanggapan");
    if (l.luring) tambah(l.luring.tanggapan, "tanggapan");
    if (l.modeKelas && typeof l.modeKelas === "object") tambah(l.modeKelas.naraTambahan, "nara");
    if (l.penandaSoal) for (const [k, v] of Object.entries(l.penandaSoal)) for (const s of v) tambah([s], "penanda", k === "belum" ? "belum" : null);
  }
  tambah(kartu.kejujuran, "tanggapan");
  if (kartu.nara) tambah(kartu.nara, "tanggapan");
  return hasil;
}

/* Catatan gaya 02 §0.4 (tidak menggagalkan CI). */
export function catatanGaya(kartu) {
  const catatan = new Set();
  for (const g of gelembungKartu(kartu)) {
    const semua = g.segmen.flatMap(teksSegmen);
    for (const t of semua) {
      for (const kal of t.split(/(?<=[.!?])\s+/u)) {
        if (hitungKata(kal) > 15) catatan.add("ada kalimat lebih dari 15 kata");
      }
    }
    const utama = g.segmen.filter((s) => s.gaya !== "keterangan").map((s) => (typeof s.teks === "string" ? s.teks : s.cadangan ?? "")).join(" ").trim();
    if ((utama.match(/!/g) || []).length > 1) catatan.add("lebih dari satu tanda seru dalam satu gelembung");
    if (g.jenis === "nara" && utama.includes("?") && !/\?["”]?$/.test(utama)) catatan.add("pertanyaan tidak di akhir gelembung (R2)");
    if (g.nilai === "belum" && g.jenis === "tanggapan") {
      const awal = utama.trimStart();
      if (!PENANDA.belum.some((p) => awal.startsWith(p))) catatan.add("tanggapan belum tepat tanpa penanda netral 02 §0.4 (R4)");
    }
  }
  return [...catatan];
}

/* ---------- Laporan verifikasi ---------- */

/* Membaca baris tabel laporan: kode di kolom pertama (dalam backtick boleh), keputusan di kolom keempat. */
export function bacaLaporan(teks) {
  const baris = [];
  for (const b of teks.split(/\r?\n/)) {
    if (!b.startsWith("|") || /^\|\s*-/.test(b)) continue;
    const sel = b.split(/(?<!\\)\|/).slice(1, -1).map((s) => s.trim());
    if (sel.length < 5) continue;
    const kode = sel[0].replace(/`/g, "").replace(/\*\*/g, "").trim();
    if (!/^([A-Z][A-Z0-9]*(-[A-Za-z0-9]+)+|[A-Z]{2,}[A-Z0-9]*)$/.test(kode)) continue;
    baris.push({ kode, lokasi: sel[1], isi: sel[2], keputusan: sel[3], catatan: sel[4] });
  }
  return baris;
}

export const AWALAN_LAPORAN_SAJA = ["YAN-", "H-", "SEMUA-", "E-", "F-"];

/* Pemeriksaan silang laporan verifikasi (NW-03 S6.7).
   objek: [{ kode, status, berkas }] yang diperiksa; semuaKode: semua kode di JSON (data dan naskah);
   lengkap: true bila aturan 3 dan 4 (kode laporan ada di JSON, kode unik) juga diperiksa. */
export function periksaSilangLaporan(objek, baris, semuaKode, lengkap) {
  const masalah = [];
  const perKode = new Map();
  for (const b of baris) {
    if (!perKode.has(b.kode)) perKode.set(b.kode, []);
    perKode.get(b.kode).push(b);
  }
  const dicek = new Set();
  for (const o of objek) {
    if (!o.kode || dicek.has(o.kode)) continue;
    dicek.add(o.kode);
    const b = perKode.get(o.kode)?.[0];
    if (!b) {
      masalah.push([o.berkas, o.kode, "berstatus " + o.status + " tetapi tidak ada barisnya di docs/laporan/verifikasi-konten.md.", "Tambahkan baris dengan kode yang sama."]);
    } else if (o.status === "draf" && b.keputusan !== "") {
      masalah.push([o.berkas, o.kode, `masih berstatus draf, padahal kolom Keputusan YAN berisi "${b.keputusan}".`, "Samakan status di JSON dengan keputusan di laporan."]);
    } else if (o.status === "disetujui" && !/^(Setuju|Ubah)/.test(b.keputusan)) {
      masalah.push([o.berkas, o.kode, "berstatus disetujui, tetapi kolom Keputusan YAN tidak berawalan Setuju atau Ubah.", "Samakan status di JSON dengan keputusan di laporan."]);
    }
  }
  if (lengkap) {
    for (const [kode, daftar] of perKode) {
      if (daftar.length > 1) masalah.push(["verifikasi-konten.md", kode, `kode tercantum ${daftar.length} kali.`, "Setiap kode hanya satu baris."]);
      if (AWALAN_LAPORAN_SAJA.some((a) => kode.startsWith(a))) continue;
      if (!semuaKode.has(kode) && !/^Hapus/.test(daftar[0].keputusan)) {
        masalah.push(["verifikasi-konten.md", kode, "kode ini tidak ditemukan di berkas JSON mana pun.", "Hapus barisnya atau perbaiki kodenya."]);
      }
    }
  }
  return masalah;
}

/* ---------- Skema (Ajv, draf 2020-12) ---------- */

let _ajv = null;
export function ajv() {
  if (_ajv) return _ajv;
  const Kelas = Ajv2020.default ?? Ajv2020;
  _ajv = new Kelas({ allErrors: true, strict: true, strictRequired: false });
  for (const f of readdirSync(SKEMA).filter((x) => x.endsWith(".schema.json"))) _ajv.addSchema(bacaJson(join(SKEMA, f)), f);
  return _ajv;
}

export function validasi(namaSkema, json) {
  const v = ajv().getSchema(`${namaSkema}.schema.json`);
  if (!v) return [`skema ${namaSkema}.schema.json tidak ditemukan`];
  if (v(json)) return [];
  return v.errors.slice(0, 8).map((e) => `${e.instancePath || "(akar)"} ${e.message}${e.params?.additionalProperty ? ` (kunci "${e.params.additionalProperty}" tidak dikenal)` : ""}`);
}

export function ada(jalur) {
  return existsSync(jalur);
}

/* ---------- Pelapor temuan ---------- */

export function pelapor(kode) {
  const temuan = [];
  const catatan = [];
  return {
    temuan,
    catatan,
    gagal(berkas, butir, masalah, saran) {
      temuan.push(`✗ ${berkas}${butir ? ` · ${butir}` : ""}: ${masalah}${saran ? ` Saran: ${saran}` : ""}`);
    },
    catat(teks) {
      catatan.push(`• ${teks}`);
    },
    selesai(ringkasan) {
      for (const c of catatan) console.log(c);
      for (const t of temuan) console.error(t);
      if (temuan.length) {
        console.error(`${kode} gagal: ${ringkasan}, ${temuan.length} temuan`);
        process.exitCode = 1;
      } else {
        console.log(`${kode} lulus: ${ringkasan}, 0 temuan`);
      }
    },
  };
}
