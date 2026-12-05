/* AU-03 · Pemeriksa data konten (NW-03 S6.2; 04 §7).
   Skema JSON (Ajv, draf 2020-12) + aturan isi per berkas + teks ditemukan di 02
   + rujukan silang + pemeriksaan silang laporan verifikasi. */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  AKAR, DATA, NASKAH, LAPORAN, BERKAS_DATA, BERKAS_NASKAH, baca, bacaJson, ada, normalisasi, korpusSumber, jelajahTeks,
  objekBerstatus, bacaLaporan, periksaSilangLaporan, validasi, bacaHtml, cariSemua, halamanBerkartu, pelapor,
} from "./skema/bersama.mjs";
import { rapikan } from "./skema/rapikan.mjs";

const lapor = pelapor("AU-03");

/* ---------- aturan isi per berkas (NW-03 S4) ---------- */

const urutPasal = ["28A", "28B", "28C", "28D", "28E", "28F", "28G", "28H", "28I", "28J", "27-1", "27-2", "27-3", "30-1", "31-1", "31-2", "24-2"];

function tutupRentang(daftar, min, max) {
  const r = [...daftar].sort((a, b) => a.min - b.min);
  let harap = min;
  for (const x of r) {
    if (x.min !== harap || x.max < x.min) return false;
    harap = x.max + 1;
  }
  return harap === max + 1;
}

const bulat = (x) => Math.floor(x + 0.5 + 1e-9);

export const ATURAN = {
  "hak-kewajiban": (d, g) => {
    const id = d.butir.map((b) => b.id).join();
    if (id !== Array.from({ length: 14 }, (_, i) => `HK-${String(i + 1).padStart(2, "0")}`).join()) g(null, "butir harus HK-01 sampai HK-14 berurutan.");
    const n = (j) => d.butir.filter((b) => b.jawaban === j).length;
    if (n("hak") !== 6 || n("kewajiban") !== 6 || n("keduanya") !== 2) g(null, `komposisi ${n("hak")} hak, ${n("kewajiban")} kewajiban, ${n("keduanya")} keduanya; seharusnya 6, 6, 2.`);
    if (d.tombol.map((t) => t.jawaban).join() !== "kewajiban,keduanya,hak") g(null, "urutan tombol harus Kewajiban, Keduanya, Hak (aturan tangan modul).");
  },
  pasal: (d, g) => {
    if (d.pasal.map((p) => p.id).join() !== urutPasal.join()) g(null, `harus 17 entri berurutan: ${urutPasal.join(", ")}.`);
    if (d.pasal.filter((p) => p.bab === "XA").length !== 10) g(null, "harus 10 entri Bab XA.");
    for (const p of d.pasal) {
      const xa = /^28[A-J]$/.test(p.id);
      if (xa !== (p.bab === "XA")) g(p.id, "nilai bab tidak sesuai.");
      if ((p.jenis === "kelembagaan") !== (p.id === "24-2")) g(p.id, "hanya 24-2 yang berjenis kelembagaan.");
    }
  },
  kuis: (d, g) => {
    const kunci = ["c", "a", "d", "b", "c", "a", "d", "b", "a", "c"];
    if (d.butir.length !== 10) g(null, `harus 10 soal, ada ${d.butir.length}.`);
    d.butir.forEach((b, i) => {
      if (b.no !== i + 1) g(`soal ${b.no}`, "nomor soal tidak berurutan.");
      if (b.tp !== (i < 5 ? 1 : 2)) g(`soal ${b.no}`, `TP ${b.tp}, seharusnya TP ${i < 5 ? 1 : 2}.`);
      if (b.kunci !== kunci[i]) g(`soal ${b.no}`, `kunci ${b.kunci.toUpperCase()}, seharusnya ${kunci[i].toUpperCase()}.`);
      for (const r of b.pembahasan.rujukan) if (!d.bagian[r.bagian]) g(`soal ${b.no}`, `bagian rujukan "${r.bagian}" tidak ada di peta bagian.`);
    });
    if (d.bobot.perButir !== 10 || d.bobot.perButirTp !== 20) g("bobot", "bobot harus 10 per butir dan 20 per butir TP (02 §6.3).");
    for (let s = 0; s <= 100; s += 10) {
      const n = d.hasil.pesan.filter((p) => s >= p.min && s <= p.max).length;
      if (n !== 1) g("KUIS-HASIL", `skor ${s} cocok dengan ${n} pesan; seharusnya tepat satu.`);
    }
  },
  lkpd: (d, g, ctx) => {
    if (d.kasus.map((k) => k.id).join() !== "1,2,3,4") g(null, "harus 4 kasus dengan ID 1–4.");
    const rambu = [5, 4, 5, 5];
    const tambahan = { 3: "Hak yang ingin dipenuhi siswa dan orang tua", 4: "Hak yang dituntut warga pembuka lahan" };
    const pasal = new Map((ctx.pasal?.pasal || []).map((p) => [p.id, p]));
    for (const k of d.kasus) {
      if (k.pertanyaan.length !== 3 || k.labelKolom.length !== 3) g(`LKPD ${k.id}`, "harus tiga pertanyaan dan tiga label kolom.");
      if ((k.isianTambahanL2?.teks ?? null) !== (tambahan[k.id] ?? null)) g(`LKPD ${k.id}`, "isianTambahanL2 tidak sesuai 04 §7.4.");
      if (k.rambu.butir.length !== rambu[k.id - 1]) g(`LKPD ${k.id}`, `rambu ${k.rambu.butir.length} butir, seharusnya ${rambu[k.id - 1]}.`);
      for (const b of k.rambu.butir) for (const p of b.pasal) {
        if (!pasal.has(p.id)) g(b.kode, `pasal ${p.id} tidak ada di pasal.json.`);
        else if (pasal.get(p.id).jenis === "kelembagaan") g(b.kode, `pasal ${p.id} berjenis kelembagaan dan tidak boleh dipakai di LKPD.`);
        if (!b.teks.includes(`(${p.tanda})`)) g(b.kode, `tanda (${p.tanda}) untuk pasal ${p.id} tidak ada di teks butir.`);
      }
    }
    if (d.peran.butir.map((p) => p.id).join() !== "ketua,notulis,penyaji,pencari-informasi") g("peran", "ID peran harus sesuai nilai peran 02 §15.1.");
    for (const l of ["L2", "L3", "L4", "L5", "L6"]) if (d.penuntun[l].butir.length !== 3) g(`LK-PENUNTUN-${l}`, "harus tiga pertanyaan penuntun.");
    if (d.cekMandiri.butir.length !== 6) g("cekMandiri", "harus 6 butir.");
    if (d.kerangkaPoster.butir.length !== 7) g("LK-POSTER", "harus 7 butir.");
    if (d.evaluasiProses.butir.length !== 4) g("evaluasiProses", "harus 4 butir.");
  },
  perasaan: (d, g) => {
    if (d.pilihan.map((p) => p.id).join() !== "P-01,P-02,P-03,P-04,P-05,P-06") g(null, "harus enam pilihan P-01 sampai P-06.");
    for (const p of d.pilihan) if (p.bantuan !== ["P-04", "P-05", "P-06"].includes(p.id)) g(p.id, "tautan bantuan hanya untuk P-04 sampai P-06.");
  },
  jppi: (d, g) => {
    const harap = [[2020, 91], [2021, 142], [2022, 194], [2023, 285], [2024, 573], [2025, 641]];
    if (JSON.stringify(d.data.map((x) => [x.tahun, x.kasus])) !== JSON.stringify(harap)) g(null, "data harus 2020–2025 dengan angka 91, 142, 194, 285, 573, 641 (modul).");
    const s = d.tebak.geser;
    if (s.min !== 0 || s.max !== 1000 || s.langkah !== 10 || s.awal !== 100) g("JPPI-TEBAK", "penggeser harus 0–1000, langkah 10, awal 100.");
    if (!tutupRentang(d.tebak.respons, s.min, s.max)) g("JPPI-TEBAK", "rentang respons harus menutup 0–1000 tanpa celah dan tanpa tumpang tindih.");
    const dekat = d.tebak.respons.find((r) => r.min <= 641 && r.max >= 641);
    if (!dekat || dekat.min !== 591 || dekat.max !== 691) g("JPPI-TEBAK", "respons 'sangat dekat' harus 591–691 (|tebakan − 641| ≤ 50).");
  },
  pisa: (d, g) => {
    if (d.bentuk.map((b) => b.persen).join() !== "20,20,18,15,13,8,6") g(null, "tujuh bentuk harus berangka 20, 20, 18, 15, 13, 8, 6 (modul).");
    if (d.bentuk.reduce((a, b) => a + b.persen, 0) !== 100) g(null, "jumlah persen harus 100.");
  },
  pasangan: (d, g) => {
    if (d.pasangan.map((p) => p.id).join() !== "PS-1,PS-2,PS-3,PS-4,PS-5,PS-6,PS-7") g(null, "harus tujuh pasangan PS-1 sampai PS-7.");
  },
  skenario: (d, g) => {
    const id = d.situasi.map((s) => s.id);
    if (id.join() !== Array.from({ length: 10 }, (_, i) => `SM-${String(i + 1).padStart(2, "0")}`).join()) g(null, "harus 10 situasi SM-01 sampai SM-10.");
    for (const s of d.situasi) {
      const babak = d.babak.filter((b) => b.situasi.includes(s.id));
      if (babak.length !== 1) g(s.id, `ada di ${babak.length} babak; seharusnya tepat satu.`);
      else if (!babak[0].pilihan.includes(s.jawaban)) g(s.id, `jawaban "${s.jawaban}" tidak termasuk pilihan babak ${babak[0].no}.`);
    }
  },
  glosarium: (d, g) => {
    if (d.istilah.length !== 19) g(null, `harus 19 istilah, ada ${d.istilah.length}.`);
    const id = d.istilah.map((i) => i.id);
    if (new Set(id).size !== id.length) g(null, "ID istilah tidak unik.");
  },
  "alur-guru": (d, g) => {
    if (d.segmen.map((s) => s.menit).join() !== "15,10,5,25,35,10,20") g(null, "tujuh segmen harus berdurasi 15, 10, 5, 25, 35, 10, 20 menit.");
    if (d.segmen.reduce((a, s) => a + s.menit, 0) !== 120) g(null, "total durasi harus 120 menit.");
  },
  rubrik: (d, g) => {
    if (!tutupRentang(d.kktp.interval, 0, 100)) g("interval", "interval KKTP harus menutup 0–100 tanpa celah.");
    if (d.kktp.tujuan.map((t) => t.tp).join() !== "1,2") g("kktp", "harus dua TP.");
    for (const k of d.contohHitungan.kasus) {
      const [i1, i2, i3] = k.indikator;
      const tp1 = bulat((2 * k.benarTp1 * 20 + ((i1 + i2) / 8) * 100) / 3);
      const tp2 = bulat((2 * k.benarTp2 * 20 + (i3 / 4) * 100) / 3);
      if (tp1 !== k.nilaiTp1) g(`RUB-CONTOH ${k.id}`, `nilai TP 1 dihitung ulang ${tp1}, tertulis ${k.nilaiTp1} (02 §10.5).`);
      if (tp2 !== k.nilaiTp2) g(`RUB-CONTOH ${k.id}`, `nilai TP 2 dihitung ulang ${tp2}, tertulis ${k.nilaiTp2} (02 §10.5).`);
      if (!k.uraianTp1.includes(`**${k.nilaiTp1}**`) || !k.uraianTp2.includes(`**${k.nilaiTp2}**`)) g(`RUB-CONTOH ${k.id}`, "uraian tidak memuat nilai TP yang tertulis.");
    }
  },
  lencana: (d, g) => {
    const harap = "siap-belajar,pengamat-jeli,detektif-kasus,penguji-diri,perenung-bijak,kreator-kampanye,penjelajah-pasal,warga-seimbang";
    if (d.lencana.map((l) => l.id).join() !== harap) g(null, "harus delapan lencana sesuai 02 §12.");
    for (const l of d.lencana) if (l.kode !== `LCN-${l.id}`) g(l.id, `kode harus LCN-${l.id}.`);
  },
};

/* Semua href di data: berkas tujuan harus ada; jangkar diperiksa bila halaman tujuan sudah berkartu. */
function periksaHref(nama, json, g) {
  const href = [];
  const jalan = (v) => {
    if (Array.isArray(v)) v.forEach(jalan);
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) {
      if ((k === "href" && typeof x === "string") || (k === "ruangBaca" && Array.isArray(x))) href.push(...[x].flat());
      else jalan(x);
    }
  };
  jalan(json);
  for (const h of href) {
    if (/^https:/.test(h) || h.startsWith("#")) continue;
    const [berkas, jangkar] = h.split("#");
    if (!ada(join(AKAR, berkas))) { g(null, `tautan ${h} menunjuk halaman yang tidak ada.`); continue; }
    if (!jangkar) continue;
    const pohon = bacaHtml(baca(join(AKAR, berkas)));
    if (!halamanBerkartu(pohon).berkartu) continue;
    if (!cariSemua(pohon, (e) => e.atribut.id === jangkar).length) g(null, `jangkar #${jangkar} tidak ada di ${berkas}.`);
  }
}

/* ---------- uji diri ---------- */
function ujiDiri(korpus) {
  const gagal = [];
  const tangkap = (nama, berkas, data, ubah, pola) => {
    const d = structuredClone(data);
    ubah(d);
    const m = [];
    ATURAN[berkas](d, (b, t) => m.push(t), { pasal: { pasal: urutPasal.map((id) => ({ id, jenis: id === "24-2" ? "kelembagaan" : "hak" })) } });
    for (const e of validasi(berkas, d)) m.push(e);
    if (!m.some((x) => pola.test(x))) gagal.push(`contoh rusak "${nama}" tidak tertangkap`);
  };
  const kuis = bacaJson(join(DATA, "kuis.json"));
  tangkap("kunci kuis diubah", "kuis", kuis, (d) => { d.butir[3].kunci = "a"; }, /kunci A, seharusnya B/);
  tangkap("TP kuis diubah", "kuis", kuis, (d) => { d.butir[5].tp = 1; }, /seharusnya TP 2/);
  tangkap("kunci tak dikenal", "kuis", kuis, (d) => { d.butir[0].pembahasaan = "x"; }, /tidak dikenal/);
  const rubrik = bacaJson(join(DATA, "rubrik.json"));
  tangkap("contoh hitungan keliru", "rubrik", rubrik, (d) => { d.contohHitungan.kasus[1].nilaiTp1 = 52; }, /dihitung ulang 53/);
  const lkpd = bacaJson(join(DATA, "lkpd.json"));
  tangkap("pasal rambu tidak ada", "lkpd", lkpd, (d) => { d.kasus[0].rambu.butir[0].pasal.push({ id: "24-2", tanda: "M" }); }, /kelembagaan/);
  if (korpus.includes(normalisasi("Kalimat karangan yang tidak ada di dokumen sumber."))) gagal.push('contoh rusak "teks tidak ada di 02" tidak tertangkap');
  const silang = periksaSilangLaporan([{ kode: "KUIS-PB-01", status: "draf", berkas: "kuis.json" }], [], new Set(["KUIS-PB-01"]), true);
  if (!silang.length) gagal.push('contoh rusak "kode draf tidak ada di laporan" tidak tertangkap');
  const silang2 = periksaSilangLaporan([], [{ kode: "KUIS-PB-99", keputusan: "" }], new Set(), true);
  if (!silang2.length) gagal.push('contoh rusak "kode laporan tidak ada di JSON" tidak tertangkap');
  return gagal;
}

/* ---------- jalankan ---------- */
const korpus = korpusSumber();
const data = new Map();
for (const nama of BERKAS_DATA) {
  const jalur = join(DATA, `${nama}.json`);
  if (!ada(jalur)) { lapor.gagal(`${nama}.json`, null, "berkas data tidak ada."); continue; }
  try { data.set(nama, { json: JSON.parse(readFileSync(jalur, "utf8")), teks: readFileSync(jalur, "utf8") }); }
  catch (e) { lapor.gagal(`${nama}.json`, null, `bukan JSON yang sah: ${e.message}`); }
}
if (data.has("kuis") && data.has("rubrik") && data.has("lkpd")) for (const u of ujiDiri(korpus)) lapor.gagal("uji diri", null, u, "Perbaiki pemeriksa sebelum dipakai.");

const semuaObjek = [];
const semuaKode = new Set();
const kodeDilihat = new Map();
for (const [nama, { json, teks }] of data) {
  const g = (butir, masalah, saran) => lapor.gagal(`${nama}.json`, butir, masalah, saran);
  const salah = validasi(nama, json);
  for (const e of salah) g(null, `tidak sah menurut ${nama}.schema.json: ${e}.`, "Perbaiki struktur sesuai NW-03 S4.");
  if (salah.length) continue;
  ATURAN[nama](json, g, { pasal: data.get("pasal")?.json });
  for (const t of jelajahTeks(json)) {
    if (!korpus.includes(normalisasi(t.teks))) g(t.kode ?? t.jalur, `teks tidak ditemukan di 02-SPESIFIKASI-KONTEN: "${t.teks}".`, "Salin persis dari 02.");
  }
  for (const o of objekBerstatus(json, `${nama}.json`)) {
    if (!o.kode) { g(o.jalur, "objek berstatus tidak punya kode."); continue; }
    if (kodeDilihat.has(o.kode)) g(o.kode, `kode juga dipakai di ${kodeDilihat.get(o.kode)}.`);
    kodeDilihat.set(o.kode, `${nama}.json`);
    semuaObjek.push(o);
    semuaKode.add(o.kode);
  }
  periksaHref(nama, json, g);
  if (teks !== rapikan(json)) lapor.catat(`${nama}.json belum dirapikan (node tests/skema/rapikan.mjs).`);
}

/* Kode naskah (kartu dan penutup) ikut dihitung untuk keunikan dan pemeriksaan silang laporan. */
for (const nama of BERKAS_NASKAH) {
  const jalur = join(NASKAH, `${nama}.json`);
  if (!ada(jalur)) continue;
  let json;
  try { json = bacaJson(jalur); } catch { continue; }
  if (baca(jalur) !== rapikan(json)) lapor.catat(`percakapan/${nama}.json belum dirapikan (node tests/skema/rapikan.mjs).`);
  for (const o of objekBerstatus(json, `percakapan/${nama}.json`)) {
    if (!o.kode) continue;
    const sebelum = kodeDilihat.get(o.kode);
    if (sebelum && !(o.kode === "RB-PENUTUP" && sebelum.startsWith("percakapan/baca-"))) lapor.gagal(`percakapan/${nama}.json`, o.kode, `kode juga dipakai di ${sebelum}.`);
    kodeDilihat.set(o.kode, `percakapan/${nama}.json`);
    semuaKode.add(o.kode);
  }
}

if (!ada(LAPORAN)) lapor.gagal("docs/laporan/verifikasi-konten.md", null, "laporan verifikasi tidak ada.");
else for (const m of periksaSilangLaporan(semuaObjek, bacaLaporan(baca(LAPORAN)), semuaKode, true)) lapor.gagal(...m);

lapor.selesai(`${data.size} berkas data, ${semuaObjek.length} butir berstatus`);
