/* AU-11 · Pemeriksa naskah percakapan Nara (NW-03 S6.4, S6.5).
   AU-12 · Ritme dua arah: node tests/periksa-naskah.mjs --ritme (NW-03 S6.6).
   Bagian HTML dan ritme hanya berlaku untuk halaman yang sudah memasang kartu Nara. */
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  AKAR, DATA, NASKAH, LAPORAN, BERKAS_NASKAH, baca, bacaJson, ada, normalisasi, korpusSumber, jelajahTeks,
  objekBerstatus, bacaHtml, cariSemua, teksDari, halamanHtml, halamanBerkartu, namaIsian, teksSegmen,
  gelembungKartu, catatanGaya, bacaLaporan, periksaSilangLaporan, validasi, hitungKata, pelapor,
} from "./skema/bersama.mjs";

const RITME = process.argv.includes("--ritme");
const BATAS_UKURAN = 20 * 1024;

/* Awalan ID kartu → berkas naskah (S6.4 butir 2). */
const BERKAS_KODE = {
  BER: "beranda", MUL: "mulai", AMT: "amati", RBH: "ruang-baca", RB1: "baca-permasalahan", RB2: "baca-upaya",
  RB3: "baca-ham", RB4: "baca-penegakan-hukum", SEL: "selidiki", LK: "lkpd", UJI: "uji", REN: "renungkan", BRK: "berkarya",
};
/* Stasiun yang wajib memuat ingatan (R7). */
const STASIUN = [["mulai"], ["amati"], ["selidiki", "lkpd"], ["uji"], ["renungkan"], ["berkarya"]];
/* Pasangan elemen–peristiwa yang terdaftar (04 §6.2 dan S8.2). */
const PERISTIWA = new Set([
  "nw-hak-kewajiban nw:selesai", "nw-grafik-tebak nw:terungkap", "nw-pasangan nw:selesai", "nw-siapa nw:selesai",
  "nw-lkpd nw:selesai", "nw-kuis nw:selesai", "nw-napas nw:selesai",
]);
/* Sumber isian dan syarat yang sah (S5.6, S5.7; variabel ingatan 02 §15.1). */
const VARIABEL_INGAT = ["tebakan2025", "tanggapanAwal.hak", "tanggapanAwal.kewajiban", "tanggapanAwal.teks", "misiMenantang", "ideKampanye", "masalahDekat", "peran", "bagianTersulit", "jawabanPelajar"];
const SUMBER_SAH = new Set([
  ...VARIABEL_INGAT.map((v) => `ingat.${v}`),
  "halaman.tebakanVideo", "halaman.tebakPasal",
  "progres.stasiunTerakhir", "progres.ruangBacaDibaca", "progres.kasusTerakhir", "progres.skorKuis", "progres.refleksiTerisi",
  "peristiwa.benar", "peristiwa.tebakan", "peristiwa.skor", "peristiwa.tp1", "peristiwa.tp2",
  "jawaban", "pilihan.label", "pilihan.lkpd", "langkah.tepat", "kartu.jumlahTepat", "periksa.daftar", "periksa.daftarPihak",
  "lkpd.id", "lkpd.tema", "lkpd.isianTambahanL2", "lkpd.pihakUpaya", "lkpd.L2", "lkpd.L3", "lkpd.judulPoster", "lkpd.jumlahPasal", "lkpd.jumlahUpaya",
  "kuis.opsiKunci", "kuis.benarTp1", "kuis.benarTp2", "kuis.benarMisi", "kuis.ulangJumlah", "kuis.ulangTepat", "naskah.bagian",
]);
/* Kartu penyimpan variabel ingatan (untuk memeriksa peta `teks`). */
const PENYIMPAN = {
  "ingat.misiMenantang": "N-MUL-04", "ingat.ideKampanye": "N-AMT-06", "ingat.masalahDekat": "N-RB1-06",
  "ingat.bagianTersulit": "N-LK-10", "ingat.tanggapanAwal.hak": "N-AMT-07", "ingat.peran": "N-LK-01",
};
const JENIS_BERJAWAB = new Set(["tanya-pilih", "tanya-banyak", "tanya-geser", "tanya-teks"]);

/* ---------- daftar kartu menurut 02 §15 ---------- */

export function kartuMenurut02(teks02) {
  const hasil = [];
  const awal = teks02.indexOf("## 15. Naskah percakapan Nara");
  const pola = /^(?:#### |\*\*)(N-[A-Z0-9]+-\d{2})(?: s\.d\. (N-[A-Z0-9]+-\d{2}))? · ([^·\n]+?) · P(\d)/gm;
  pola.lastIndex = awal;
  let m;
  while ((m = pola.exec(teks02))) {
    if (m[2]) {
      const [, kode, a] = m[1].match(/^N-([A-Z0-9]+)-(\d{2})$/);
      const b = Number(m[2].slice(-2));
      for (let i = Number(a); i <= b; i++) hasil.push({ id: `N-${kode}-${String(i).padStart(2, "0")}`, p: Number(m[4]) });
    } else hasil.push({ id: m[1], p: Number(m[4]) });
  }
  return hasil;
}

/* ---------- bagian JSON (S6.4) ---------- */

function sumberSah(s) {
  if (SUMBER_SAH.has(s)) return true;
  return /^jawaban\.[a-z][A-Za-z0-9-]*$/.test(s);
}

function sumberSyarat(syarat) {
  const m = syarat.match(/^(?:ada|tidak-ada|sama|beda):([^=]+)/);
  return m ? m[1] : null;
}

/* Semua segmen dengan teks dalam satu kartu (untuk isian dan ingatan). */
function semuaSegmen(kartu) {
  const segmen = [];
  const dari = (v) => {
    if (Array.isArray(v)) v.forEach(dari);
    else if (v && typeof v === "object") {
      if (typeof v.teks === "string" || "cadangan" in v) segmen.push(v);
      for (const [k, x] of Object.entries(v)) if (!["isian", "tindakan", "pemicu", "atau"].includes(k)) dari(x);
    }
  };
  dari(kartu.langkah);
  dari(kartu.tombol);
  dari(kartu.kejujuran);
  return segmen;
}

function semuaLabel(kartu) {
  const label = [];
  const dari = (v) => {
    if (Array.isArray(v)) v.forEach(dari);
    else if (v && typeof v === "object") {
      if (typeof v.label === "string") label.push(v.label);
      for (const [k, x] of Object.entries(v)) if (k !== "isian") dari(x);
    }
  };
  dari(kartu.langkah);
  dari(kartu.tombol);
  return label;
}

function semuaSyarat(kartu) {
  const s = [];
  if (kartu.syarat) s.push(kartu.syarat);
  for (const l of kartu.langkah) if (l.syarat) s.push(l.syarat);
  for (const seg of semuaSegmen(kartu)) {
    if (seg.syarat) s.push(seg.syarat);
    for (const a of seg.atau || []) s.push(a.syarat);
  }
  return s;
}

function pilihanTanyaPilih(kartu) {
  const hasil = [];
  for (const l of kartu.langkah) {
    if (l.jenis === "tanya-pilih") hasil.push(...l.pilihan.map((p) => ({ p, l })));
    for (const a of l.aturan || []) for (const p of a.pilihan || []) hasil.push({ p, l });
  }
  return hasil;
}

/* Memeriksa semua naskah. naskah: Map nama → json. Mengembalikan { masalah: [[berkas, butir, masalah, saran]], catatan: [] }. */
export function periksaNaskahJson(naskah, konteks) {
  const masalah = [];
  const catatan = [];
  const gagal = (berkas, butir, teks, saran) => masalah.push([`percakapan/${berkas}.json`, butir, teks, saran]);
  const korpus = konteks.korpus;
  const semuaKartu = new Map();
  for (const [nama, json] of naskah) for (const k of json.kartu || []) semuaKartu.set(k.id, { k, nama });

  /* 1. Skema */
  for (const [nama, json] of naskah) {
    for (const e of validasi("percakapan", json)) gagal(nama, null, `tidak sah menurut percakapan.schema.json: ${e}.`, "Perbaiki struktur sesuai NW-03 S5.");
    if (json.halaman !== nama) gagal(nama, null, `"halaman" bernilai "${json.halaman}", seharusnya "${nama}".`);
  }
  if (masalah.length) return { masalah, catatan };

  /* 2. Daftar kartu sesuai 02 §15 */
  if (konteks.kartu02) {
    const diharap = konteks.kartu02;
    const ada02 = new Set(diharap.map((k) => k.id));
    for (const { id, p } of diharap) {
      const isi = semuaKartu.get(id);
      const berkasHarus = BERKAS_KODE[id.split("-")[1]];
      if (!isi) gagal(berkasHarus, id, "kartu ini ada di 02 §15 tetapi tidak ada di naskah.", "Tambahkan kartunya.");
      else {
        if (isi.nama !== berkasHarus) gagal(isi.nama, id, `kartu ini seharusnya ada di percakapan/${berkasHarus}.json.`);
        if (isi.k.p !== p) gagal(isi.nama, id, `prioritas P${isi.k.p}, di 02 §15 tertulis P${p}.`);
      }
    }
    for (const [id, { nama }] of semuaKartu) if (!ada02.has(id)) gagal(nama, id, "kartu ini tidak ada di 02 §15.", "Hapus kartunya; ucapan Nara hanya dari 02 §15.");
    for (const nama of naskah.keys()) {
      const urut02 = diharap.filter((k) => BERKAS_KODE[k.id.split("-")[1]] === nama).map((k) => k.id);
      const urut = naskah.get(nama).kartu.map((k) => k.id).filter((id) => ada02.has(id));
      if (urut.join() !== urut02.join()) gagal(nama, null, `urutan kartu berbeda dengan 02 §15 (${urut.join(", ")}).`);
    }
  }

  const disimpanDi = new Map();
  for (const [nama, json] of naskah) {
    const potongan = new Set(json.potongan);
    const dibuka = new Set();
    const idKartu = new Set(json.kartu.map((k) => k.id));
    const ditunjuk = new Set();

    for (const [i, kartu] of json.kartu.entries()) {
      const id = kartu.id;
      const g = (teks, saran) => gagal(nama, id, teks, saran);

      /* 3. Setiap pilihan bertanggapan (R3) */
      for (const [j, l] of kartu.langkah.entries()) {
        const di = `langkah ${j + 1}`;
        if (l.jenis === "tanya-pilih") {
          for (const p of l.pilihan) {
            if (!p.tanggapan && !p.tindakan) g(`${di}: pilihan "${p.label}" tidak punya tanggapan atau tindakan (R3).`, "Tambahkan tanggapan dari 02 §15.");
            if (!p.nilai) g(`${di}: pilihan "${p.label}" tidak punya nilai.`);
          }
          const idp = l.pilihan.map((p) => p.id);
          if (new Set(idp).size !== idp.length) g(`${di}: ID pilihan tidak unik.`);
        }
        if (l.jenis === "tanya-banyak" || l.jenis === "periksa") {
          const akhir = l.aturan[l.aturan.length - 1];
          if (akhir.syarat !== "lainnya") g(`${di}: daftar aturan tidak ditutup aturan "lainnya".`, "Tambahkan aturan lainnya di akhir.");
          for (const a of l.aturan) {
            for (const p of a.pilihan || []) {
              if (!p.tanggapan && !p.tindakan) g(`${di}: pilihan "${p.label}" pada aturan ${JSON.stringify(a.syarat)} tidak punya tanggapan atau tindakan (R3).`);
              if (!p.nilai) g(`${di}: pilihan "${p.label}" tidak punya nilai.`);
            }
          }
        }
        if (l.jenis === "tanya-banyak") {
          const idp = new Set(l.pilihan.map((p) => p.id));
          for (const a of l.aturan) {
            for (const s of [a.syarat].flat()) {
              const m = s.match(/^(?:memilih|tidak-memilih):(.+)$/);
              if (m && !idp.has(m[1])) g(`${di}: syarat "${s}" merujuk pilihan yang tidak ada.`);
              if (s === "semua-tepat" && !l.pilihan.some((p) => p.tepat)) g(`${di}: syarat semua-tepat dipakai, tetapi tidak ada pilihan bertanda tepat.`);
              if (!/^(semua-tepat|semua|lainnya|memilih:|tidak-memilih:)/.test(s)) g(`${di}: syarat "${s}" bukan kosakata tanya-banyak (04 §7.6).`);
            }
          }
        }
        if (l.jenis === "periksa") {
          for (const a of l.aturan) for (const s of [a.syarat].flat()) {
            if (/^(semua|memilih|tidak-memilih)/.test(s)) g(`${di}: syarat "${s}" bukan nama fungsi pemeriksaan 04 §6.1.`);
          }
        }
        if (l.jenis === "tanya-geser") {
          let geser = l.geser;
          if (!geser && l.komponen === "nw-grafik-tebak") geser = konteks.jppi?.tebak?.geser;
          if (!geser) g(`${di}: batas penggeser tidak diketahui.`);
          else {
            const r = [...l.rentang].sort((a, b) => a.min - b.min);
            let harap = geser.min;
            for (const x of r) {
              if (x.min !== harap) g(`${di}: rentang tanggapan ${x.min < harap ? "tumpang tindih" : "bercelah"} di sekitar ${harap}.`);
              harap = x.max + 1;
            }
            if (harap !== geser.max + 1) g(`${di}: rentang tanggapan tidak menutup sampai ${geser.max}.`);
          }
        }
        if (l.jenis === "tunggu" && !PERISTIWA.has(`${l.elemen} ${l.peristiwa}`)) g(`${di}: pasangan ${l.elemen} ${l.peristiwa} belum terdaftar (04 §6.2, NW-03 S8.2).`);
        for (const p of l.pilihan || []) if (p.setelah && !PERISTIWA.has(`${p.setelah.elemen} ${p.setelah.peristiwa}`)) g(`${di}: pasangan ${p.setelah.elemen} ${p.setelah.peristiwa} belum terdaftar.`);
        for (const b of l.buka || []) { if (!potongan.has(b)) g(`${di}: buka "${b}" tidak ada di daftar potongan.`); dibuka.add(b); }
        if (l.penandaSoal) {
          for (const jenis of ["tepat", "belum"]) {
            const nomor = l.penandaSoal[jenis].flatMap((s) => s.soal || []).sort((a, b) => a - b);
            if (nomor.join() !== "1,2,3,4,5,6,7,8,9,10") g(`${di}: penanda ${jenis} tidak menutup soal 1–10 tepat satu kali.`);
          }
        }
      }

      /* 4. Tidak buntu dan terjangkau */
      if (typeof kartu.lanjut === "string") {
        if (!idKartu.has(kartu.lanjut)) g(`lanjut menunjuk "${kartu.lanjut}" yang tidak ada di berkas ini.`);
        ditunjuk.add(kartu.lanjut);
      }
      if ((kartu.tombol || []).some((t) => t.tindakan.jenis === "lanjut") && !kartu.lanjut) g("punya tombol Lanjut, tetapi tidak punya tujuan lanjut.");
      for (const b of kartu.buka) { if (!potongan.has(b)) g(`buka "${b}" tidak ada di daftar potongan.`); dibuka.add(b); }

      /* 6. Isian */
      const isian = kartu.isian || {};
      const terpakai = new Set();
      const teksKartu = [...semuaSegmen(kartu).flatMap(teksSegmen), ...semuaLabel(kartu)];
      for (const t of teksKartu) for (const n of namaIsian(t)) {
        terpakai.add(n);
        if (!(n in isian)) g(`isian {${n}} belum terdaftar di "isian" kartu.`, "Daftarkan sumbernya (NW-03 S5.7).");
      }
      for (const [n, s] of Object.entries(isian)) {
        if (!terpakai.has(n)) g(`isian "${n}" terdaftar tetapi tidak dipakai.`);
        const sumber = typeof s === "string" ? s : s.sumber;
        if (!sumberSah(sumber)) g(`sumber isian "${sumber}" tidak sah.`, "Pakai sumber di NW-03 S5.7.");
        if (s && typeof s === "object" && s.teks) {
          let harap = petaHarapan(sumber, s.medan, semuaKartu, konteks);
          /* NW-10 P9 (catatan masalah no. 18): bentuk "kecil" = label sumber berhuruf awal kecil, untuk sisipan di
             tengah kalimat. Hanya huruf pertama yang boleh berbeda. */
          if (harap && s.bentuk === "kecil") harap = Object.fromEntries(Object.entries(harap).map(([k, v]) => [k, v.charAt(0).toLocaleLowerCase("id") + v.slice(1)]));
          if (!harap) g(`peta teks untuk "${sumber}" tidak punya acuan.`);
          else if (JSON.stringify(Object.entries(s.teks).sort()) !== JSON.stringify(Object.entries(harap).sort())) {
            g(`peta teks isian {${n}} tidak sama dengan sumbernya.`, `Samakan dengan ${JSON.stringify(harap)}.`);
          }
        }
      }

      /* 7. Ingatan */
      for (const seg of semuaSegmen(kartu)) {
        if ((seg.syarat || seg.atau) && !("cadangan" in seg)) g(`teks ingatan "${seg.teks}" tidak punya cadangan (R7).`);
      }
      for (const s of semuaSyarat(kartu)) {
        const m = s.match(/^selesai:(.+)$/);
        if (m && !semuaKartu.has(m[1])) g(`syarat "${s}" merujuk kartu yang tidak ada.`);
        const sb = sumberSyarat(s);
        if (sb && !sumberSah(sb)) g(`syarat "${s}" memakai sumber yang tidak sah.`);
      }

      /* 8. Simpan */
      const berjawab = kartu.langkah.filter((l) => JENIS_BERJAWAB.has(l.jenis));
      if (kartu.simpan !== null) {
        disimpanDi.set(kartu.simpan, id);
        if (kartu.sensitif) g("kartu sensitif menyimpan jawaban (R8).", "Ganti simpan menjadi null.");
        const tanda = berjawab.filter((l) => l.disimpan);
        let sumberLangkah = berjawab.length === 1 ? berjawab[0] : tanda[0];
        if (berjawab.length > 1 && !kartu.simpan.startsWith("halaman.") && tanda.length !== 1) g("kartu punya lebih dari satu langkah berjawaban, tetapi tidak tepat satu langkah bertanda disimpan.");
        if (sumberLangkah?.perasaan) g("jawaban pertanyaan perasaan disimpan (R8).");
        if (!berjawab.length) g("kartu menyimpan jawaban, tetapi tidak punya langkah berjawaban.");
      }

      /* 9. Keselamatan */
      if (kartu.sensitif) {
        const semuaP = pilihanTanyaPilih(kartu).map(({ p }) => p);
        if (!semuaP.some((p) => p.label === "Tidak ingin menjawab")) g("kartu sensitif tidak punya pilihan Tidak ingin menjawab (R8).");
        if (!JSON.stringify(kartu).includes('"href":"#butuh-bantuan"')) g("kartu sensitif tidak menautkan Butuh bantuan? (R8).");
      }

      /* 11. Bahasa */
      for (const t of teksKartu) {
        if (/\p{Extended_Pictographic}/u.test(t)) g(`ada emoji: "${t}".`);
        if (/(^|[^\p{L}])payah([^\p{L}]|$)/iu.test(t)) g(`memakai kata "payah": "${t}".`);
      }
      for (const gl of gelembungKartu(kartu)) {
        if (gl.nilai !== "belum") continue;
        for (const t of gl.segmen.flatMap(teksSegmen)) if (/(^|[^\p{L}])salah([^\p{L}]|$)/iu.test(t)) g(`tanggapan belum tepat memakai kata "salah" (R4): "${t}".`);
      }

      /* catatan gaya (tidak menggagalkan) */
      const gaya = catatanGaya(kartu);
      if (gaya.length) catatan.push(`${id}: ${gaya.join("; ")}`);
      if (i === 0 && kartu.pemicu === undefined) ditunjuk.add(id);
      if (kartu.pemicu) ditunjuk.add(id);
    }

    /* 4 (lanjutan). Keterjangkauan dan putaran */
    for (const k of json.kartu) if (!ditunjuk.has(k.id)) gagal(nama, k.id, "kartu tidak terjangkau: bukan kartu pertama, tidak ditunjuk lanjut, dan tidak berpemicu.");
    for (const k of json.kartu) {
      const dilihat = new Set();
      let kini = k;
      while (kini && typeof kini.lanjut === "string") {
        if (dilihat.has(kini.id)) { gagal(nama, k.id, "rantai lanjut membentuk putaran."); break; }
        dilihat.add(kini.id);
        kini = json.kartu.find((x) => x.id === kini.lanjut);
      }
    }
    /* 5. Potongan */
    for (const p of json.potonganPanjang || []) if (!potongan.has(p)) gagal(nama, null, `potonganPanjang "${p}" tidak ada di daftar potongan.`);
    for (const p of potongan) if (!dibuka.has(p)) gagal(nama, null, `potongan "${p}" tidak pernah dibuka kartu mana pun.`);
    if (new Set(json.potongan).size !== json.potongan.length) gagal(nama, null, "daftar potongan memuat ID ganda.");
    if (json.penutup) for (const n of namaIsian(json.penutup.nara.map((s) => s.teks).join(" "))) if (!(n in (json.penutup.isian || {}))) gagal(nama, "penutup", `isian {${n}} belum terdaftar.`);

    /* 12. Teks ditemukan di 02 */
    for (const t of jelajahTeks(json)) {
      if (!korpus.includes(normalisasi(t.teks))) gagal(nama, t.kode ?? t.jalur, `teks tidak ditemukan di 02-SPESIFIKASI-KONTEN: "${t.teks}".`, "Salin persis dari 02; ucapan Nara hanya dari 02 §15.");
    }
    /* 14. Ukuran */
    if (konteks.ukuran?.get(nama) > BATAS_UKURAN) gagal(nama, null, `ukuran ${(konteks.ukuran.get(nama) / 1024).toFixed(1)} KB melebihi 20 KB (04 §13).`);
  }

  /* 8 (lanjutan). Setiap variabel ingatan 02 §15.1 punya kartu penyimpan */
  if (konteks.kartu02) for (const v of VARIABEL_INGAT) {
    const ok = [...disimpanDi.keys()].some((s) => s === v || s.startsWith(`${v}.`) || (v.startsWith("tanggapanAwal") && s === v));
    if (!ok) masalah.push(["percakapan", v, "variabel ingatan 02 §15.1 ini tidak disimpan kartu mana pun.", null]);
  }

  /* 10. Ingatan per stasiun (R7) */
  if (konteks.kartu02) for (const grup of STASIUN) {
    const adaIngat = grup.some((n) => naskah.get(n)?.kartu.some((k) => semuaSyarat(k).some((s) => /^(selesai:|(ada|tidak-ada|sama|beda):(ingat|halaman|progres)\.)/.test(s))));
    if (!adaIngat) masalah.push([`percakapan/${grup[0]}.json`, null, "stasiun ini belum punya tanggapan yang merujuk jawaban sebelumnya (R7).", null]);
  }

  /* 13. Teks yang diulang wajib sama */
  const mul01 = semuaKartu.get("N-MUL-01")?.k;
  if (mul01 && konteks.perasaan) {
    const l = mul01.langkah[0];
    const pr = konteks.perasaan;
    const naraTeks = l.nara.map((s) => s.teks || "").join(" ");
    if (!naraTeks.includes(pr.pertanyaan)) masalah.push(["percakapan/mulai.json", "N-MUL-01", "pertanyaan berbeda dengan perasaan.json.", null]);
    if (!l.nara.some((s) => s.teks === pr.keterangan)) masalah.push(["percakapan/mulai.json", "N-MUL-01", "keterangan berbeda dengan perasaan.json.", null]);
    const a = pr.pilihan.map((x) => [x.id, x.label, x.respons, x.bantuan].join("|"));
    const b = l.pilihan.map((x) => [x.id, x.label, x.tanggapan[0].teks, x.tanggapan.some((s) => s.tautan?.href === "#butuh-bantuan")].join("|"));
    if (a.join("\n") !== b.join("\n")) masalah.push(["percakapan/mulai.json", "N-MUL-01", "pilihan dan respons berbeda dengan perasaan.json.", "Keduanya wajib sama persis."]);
  }
  const amt01 = semuaKartu.get("N-AMT-01")?.k;
  if (amt01 && konteks.jppi) {
    const l = amt01.langkah[0];
    const tb = konteks.jppi.tebak;
    if (l.nara[0].teks !== tb.pertanyaan) masalah.push(["percakapan/amati.json", "N-AMT-01", "pertanyaan berbeda dengan jppi.json.", null]);
    const a = tb.respons.map((r) => `${r.min}-${r.max}|${r.teks}`).join("\n");
    const b = l.rentang.map((r) => `${r.min}-${r.max}|${r.tanggapan[0].teks}`).join("\n");
    if (a !== b) masalah.push(["percakapan/amati.json", "N-AMT-01", "rentang dan tanggapan berbeda dengan jppi.json.", "Keduanya wajib sama persis."]);
  }

  /* 15. Laporan verifikasi */
  if (konteks.laporan) {
    const objek = [];
    for (const [nama, json] of naskah) for (const o of objekBerstatus(json, `percakapan/${nama}.json`)) objek.push(o);
    for (const m of periksaSilangLaporan(objek, konteks.laporan, null, false)) masalah.push(m);
  }
  return { masalah, catatan };
}

function petaHarapan(sumber, medan, semuaKartu, konteks) {
  if (sumber === "progres.kasusTerakhir") return konteks.lkpd ? Object.fromEntries(konteks.lkpd.kasus.map((k) => [String(k.id), k.tema])) : null;
  const id = PENYIMPAN[sumber];
  const isi = id && semuaKartu.get(id)?.k;
  if (!isi) return null;
  const l = isi.langkah.find((x) => x.disimpan) || isi.langkah.find((x) => JENIS_BERJAWAB.has(x.jenis));
  return Object.fromEntries(l.pilihan.map((p) => [p.id, medan === "lkpd" ? String(p.lkpd) : p.label]));
}

/* ---------- bagian HTML (S6.5) dan ritme (S6.6) ---------- */

const LEWATI_RITME = new Set(["script", "style", "template", "noscript", "svg"]);

export function periksaHalaman(namaBerkas, sumberHtml, naskah, glosarium) {
  const masalah = [];
  const g = (butir, teks) => masalah.push([namaBerkas, butir, teks, null]);
  const pohon = bacaHtml(sumberHtml);
  const info = halamanBerkartu(pohon);
  if (!info.berkartu) return { berkartu: false, masalah };
  const nama = info.nama || (/^kasus-\d\.html$/.test(namaBerkas) ? "lkpd" : namaBerkas.replace(/\.html$/, "").replace(/^index$/, "beranda"));
  const json = naskah.get(nama);
  if (!json) { g(null, `data-percakapan "${nama}" tidak menunjuk naskah yang ada.`); return { berkartu: true, masalah }; }
  const kartu = new Map(json.kartu.map((k) => [k.id, k]));
  const tanya = info.tanya.map((e) => e.atribut.kartu);
  for (const id of tanya) if (!kartu.has(id)) g(id, `<nw-tanya kartu="${id}"> menunjuk kartu yang tidak ada di percakapan/${nama}.json.`);
  const harusTanya = json.kartu.filter((k) => !k.dalam).map((k) => k.id);
  if (tanya.join() !== harusTanya.join()) g(null, `urutan atau jumlah <nw-tanya> (${tanya.join(", ") || "tidak ada"}) tidak sama dengan kartu di naskah (${harusTanya.join(", ")}).`);
  const potongan = cariSemua(pohon, (e) => "data-potongan" in e.atribut).map((e) => e.atribut["data-potongan"]);
  if (potongan.join() !== json.potongan.join()) g(null, `data-potongan di halaman (${potongan.join(", ") || "tidak ada"}) tidak sama dengan potongan naskah (${json.potongan.join(", ") || "tidak ada"}).`);
  const idHalaman = new Set(cariSemua(pohon, (e) => e.atribut.id).map((e) => e.atribut.id));
  const tagHalaman = new Set(cariSemua(pohon, () => true).map((e) => e.tag));
  const teksJson = JSON.stringify(json);
  for (const m of teksJson.matchAll(/"(?:ke|href)":"(#[a-z0-9-]+)"/g)) {
    if (m[1] !== "#butuh-bantuan" && !idHalaman.has(m[1].slice(1))) g(null, `tujuan ${m[1]} tidak ada di halaman.`);
  }
  for (const m of teksJson.matchAll(/"(?:elemen|komponen)":"(nw-[a-z-]+)"/g)) if (!tagHalaman.has(m[1])) g(null, `elemen <${m[1]}> yang dipakai naskah tidak ada di halaman.`);
  for (const e of cariSemua(pohon, (x) => "data-istilah" in x.atribut)) if (!glosarium.has(e.atribut["data-istilah"])) g(null, `data-istilah "${e.atribut["data-istilah"]}" tidak ada di glosarium.json.`);
  return { berkartu: true, masalah, pohon, json };
}

export function periksaRitme(namaBerkas, pohon, json) {
  const masalah = [];
  const panjang = new Set(json.potonganPanjang || []);
  const main = cariSemua(pohon, (e) => e.tag === "main")[0];
  if (!main) return masalah;
  const lewatiHitung = (e) => LEWATI_RITME.has(e.tag) || e.tag.startsWith("nw-");
  for (const e of cariSemua(main, (x) => "data-potongan" in x.atribut)) {
    const id = e.atribut["data-potongan"];
    if (panjang.has(id)) continue;
    /* NW-07 S2.1: blok data-ritme="rujukan" di dalam potongan (misalnya Kartu Masalah yang mengulang butir a–d)
       juga tidak dihitung di batas 150 kata, sama dengan hitungan 120 kata di bawah. */
    const n = hitungKata(teksDari(e, (x) => lewatiHitung(x) || ["kasus", "rujukan"].includes(x.atribut?.["data-ritme"])));
    if (n > 150) masalah.push([namaBerkas, id, `potongan berisi ${n} kata (batas 150) tanpa tanda potonganPanjang.`, "Pecah potongannya atau tandai potonganPanjang bila memuat tabel rujukan."]);
  }
  let hitung = 0;
  let letak = "di awal halaman";
  let dilaporkan = false;
  const jalan = (simpul) => {
    for (const a of simpul.anak) {
      if (!a.tag) {
        hitung += hitungKata(a.teks);
        if (hitung > 120 && !dilaporkan) {
          dilaporkan = true;
          masalah.push([namaBerkas, null, `teks naratif lebih dari 120 kata tanpa kartu (${letak}).`, "Sisipkan kartu Nara atau potong teksnya (R1)."]);
        }
        continue;
      }
      if (a.tag === "nw-tanya") {
        hitung = 0;
        dilaporkan = false;
        letak = `setelah kartu ${a.atribut.kartu}`;
        continue;
      }
      /* data-ritme="rujukan": daftar navigasi dan daftar rujukan, bukan teks naratif (izin YAN, NW-05 P2 Opsi A). */
      if (lewatiHitung(a) || a.tag === "table" || ["kasus", "rujukan"].includes(a.atribut["data-ritme"]) || panjang.has(a.atribut["data-potongan"])) continue;
      jalan(a);
    }
  };
  jalan(main);
  return masalah;
}

/* ---------- uji diri ---------- */

function ujiDiri(konteksAsli) {
  const gagalUji = [];
  const korpus = konteksAsli.korpus;
  const kartuDasar = () => ({
    id: "N-MUL-01", judul: "Cek Perasaan", p: 0, status: "draf",
    langkah: [{ jenis: "tanya-pilih", nara: [{ teks: "Bagaimana perasaanmu hari ini?" }], pilihan: [
      { id: "a", label: "Senang", nilai: "pendapat", tanggapan: [{ teks: "Asyik! Bawa semangat itu ke stasiun berikutnya." }] },
      { id: "b", label: "Lelah", nilai: "pendapat", tanggapan: [{ teks: "Terima kasih sudah jujur." }] },
    ] }],
    simpan: null, buka: [], lanjut: null,
  });
  const naskahDari = (kartu) => new Map([["mulai", { versi: 1, sumber: "02-SPESIFIKASI-KONTEN §15.3", halaman: "mulai", potongan: [], kartu: [kartu] }]]);
  const konteks = { korpus, laporan: [{ kode: "N-MUL-01", keputusan: "" }] };
  const harusTertangkap = (nama, ubah, pola) => {
    const k = kartuDasar();
    ubah(k);
    const { masalah } = periksaNaskahJson(naskahDari(k), konteks);
    if (!masalah.some((m) => pola.test(m[2]))) gagalUji.push(`contoh rusak "${nama}" tidak tertangkap`);
  };
  const dasar = periksaNaskahJson(naskahDari(kartuDasar()), konteks);
  if (dasar.masalah.length) gagalUji.push(`contoh sehat dianggap bermasalah: ${dasar.masalah[0][2]}`);
  harusTertangkap("pilihan tanpa tanggapan", (k) => delete k.langkah[0].pilihan[1].tanggapan, /tidak punya tanggapan/);
  harusTertangkap("aturan tanpa lainnya", (k) => {
    k.langkah[0] = { jenis: "tanya-banyak", nara: [{ teks: "Boleh pilih lebih dari satu." }], pilihan: [{ id: "a", label: "Guru" }, { id: "b", label: "Teman" }], aturan: [{ syarat: "semua", tanggapan: [{ teks: "Lengkap!" }] }] };
  }, /tidak ditutup aturan "lainnya"/);
  harusTertangkap("isian tidak terdaftar", (k) => { k.langkah[0].pilihan[0].tanggapan[0].teks = "Kamu memilih {gema pilihan}."; }, /belum terdaftar/);
  harusTertangkap("ingatan tanpa cadangan", (k) => { k.langkah[0].nara.push({ teks: "Tepat!", syarat: "selesai:N-MUL-01" }); }, /cadangan/);
  harusTertangkap("kartu sensitif menyimpan", (k) => { k.sensitif = true; k.simpan = "misiMenantang"; }, /sensitif menyimpan/);
  harusTertangkap("teks tidak ada di 02", (k) => { k.langkah[0].pilihan[0].tanggapan[0].teks = "Kalimat karangan yang tidak ada di dokumen sumber."; }, /tidak ditemukan di 02/);
  harusTertangkap("kata salah pada tanggapan belum tepat", (k) => { k.langkah[0].pilihan[1].nilai = "belum"; k.langkah[0].pilihan[1].tanggapan[0].teks = "Kamu salah."; }, /salah/);
  harusTertangkap("kunci tak dikenal", (k) => { k.langkah[0].pilihan[0].tangapan = []; }, /tidak dikenal/);
  {
    const { masalah } = periksaNaskahJson(naskahDari(kartuDasar()), { korpus, laporan: [] });
    if (!masalah.some((m) => /tidak ada barisnya/.test(m[2]))) gagalUji.push('contoh rusak "kode draf tidak ada di laporan" tidak tertangkap');
  }
  /* bagian HTML: halaman berkartu tanpa <nw-tanya> untuk kartunya */
  {
    const h = periksaHalaman("contoh.html", '<body data-percakapan="mulai"><main><p id="x">Teks</p><!-- <nw-tanya kartu="N-MUL-01"></nw-tanya> --></main></body>', naskahDari(kartuDasar()), new Set());
    if (!h.masalah.some((m) => /<nw-tanya>/.test(m[2]))) gagalUji.push('contoh rusak "kartu tanpa <nw-tanya> di halaman" tidak tertangkap');
    const kosong = periksaHalaman("kerangka.html", '<body><main><!-- <nw-tanya kartu="N-MUL-01"></nw-tanya> --></main></body>', naskahDari(kartuDasar()), new Set());
    if (kosong.berkartu) gagalUji.push("halaman kerangka dengan komentar <nw-tanya> dianggap halaman berkartu");
  }
  /* ritme: dua halaman contoh */
  const kata = (n) => Array.from({ length: n }, (_, i) => `kata${i}`).join(" ");
  const json = { potongan: ["uji-a"], potonganPanjang: [] };
  const lulus = bacaHtml(`<main><p>${kata(100)}</p><nw-tanya kartu="N-X-01"></nw-tanya><div data-potongan="uji-a"><p>${kata(110)}</p></div><table><tr><td>${kata(200)}</td></tr></table></main>`);
  const gagal = bacaHtml(`<main><!-- <nw-tanya kartu="N-X-00"> --><p>${kata(121)}</p><nw-tanya kartu="N-X-01"></nw-tanya><div data-potongan="uji-a"><p>${kata(151)}</p></div></main>`);
  if (periksaRitme("contoh-lulus.html", lulus, json).length) gagalUji.push("halaman ritme contoh yang sehat dianggap bermasalah");
  const hasilGagal = periksaRitme("contoh-gagal.html", gagal, json);
  if (!hasilGagal.some((m) => /151 kata/.test(m[2]))) gagalUji.push('contoh rusak "potongan 151 kata" tidak tertangkap');
  if (!hasilGagal.some((m) => /lebih dari 120 kata/.test(m[2]))) gagalUji.push('contoh rusak "teks naratif 121 kata tanpa kartu" tidak tertangkap');
  /* daftar rujukan bertanda data-ritme="rujukan" tidak dihitung; tanpa tanda tetap dihitung (NW-05 S9) */
  const rujukan = (tanda) => bacaHtml(`<main><nw-tanya kartu="N-X-01"></nw-tanya><ul${tanda}><li>${kata(200)}</li></ul><p>${kata(50)}</p></main>`);
  if (periksaRitme("contoh-rujukan.html", rujukan(' data-ritme="rujukan"'), json).length) gagalUji.push('daftar bertanda data-ritme="rujukan" masih dihitung sebagai teks naratif');
  if (!periksaRitme("contoh-rujukan-tanpa-tanda.html", rujukan(""), json).some((m) => /lebih dari 120 kata/.test(m[2]))) gagalUji.push('contoh rusak "daftar 200 kata tanpa tanda rujukan" tidak tertangkap');
  /* NW-07: blok data-ritme="rujukan" di dalam potongan tidak dihitung di batas 150 kata; tanpa tanda tetap dihitung */
  const potonganRujukan = (tanda) => bacaHtml(`<main><nw-tanya kartu="N-X-01"></nw-tanya><div data-potongan="uji-r"><p>${kata(40)}</p><ul${tanda}><li>${kata(160)}</li></ul></div></main>`);
  if (periksaRitme("contoh-potongan-rujukan.html", potonganRujukan(' data-ritme="rujukan"'), json).length) gagalUji.push('potongan berisi blok data-ritme="rujukan" masih dihitung melewati 150 kata');
  if (!periksaRitme("contoh-potongan-tanpa-tanda.html", potonganRujukan(""), json).some((m) => /batas 150/.test(m[2]))) gagalUji.push('contoh rusak "potongan 200 kata tanpa tanda rujukan" tidak tertangkap');
  return gagalUji;
}

/* ---------- jalankan ---------- */

function muatKonteks() {
  const teks02 = baca(join(AKAR, "docs/02-SPESIFIKASI-KONTEN.md"));
  const bacaData = (n) => (ada(join(DATA, `${n}.json`)) ? bacaJson(join(DATA, `${n}.json`)) : null);
  return {
    korpus: korpusSumber(),
    kartu02: kartuMenurut02(teks02),
    perasaan: bacaData("perasaan"),
    jppi: bacaData("jppi"),
    lkpd: bacaData("lkpd"),
    glosarium: new Set((bacaData("glosarium")?.istilah || []).map((i) => i.id)),
    laporan: ada(LAPORAN) ? bacaLaporan(baca(LAPORAN)) : [],
    ukuran: new Map(),
  };
}

const lapor = pelapor(RITME ? "AU-12" : "AU-11");
const konteks = muatKonteks();
for (const u of ujiDiri(konteks)) lapor.gagal("uji diri", null, u, "Perbaiki pemeriksa sebelum dipakai.");

const naskah = new Map();
for (const nama of BERKAS_NASKAH) {
  const jalur = join(NASKAH, `${nama}.json`);
  if (!ada(jalur)) { lapor.gagal(`percakapan/${nama}.json`, null, "berkas naskah tidak ada."); continue; }
  try {
    naskah.set(nama, JSON.parse(readFileSync(jalur, "utf8")));
    konteks.ukuran.set(nama, statSync(jalur).size);
  } catch (e) {
    lapor.gagal(`percakapan/${nama}.json`, null, `bukan JSON yang sah: ${e.message}`);
  }
}

let halamanDiperiksa = 0;
if (!RITME) {
  if (!ada(LAPORAN)) lapor.gagal("docs/laporan/verifikasi-konten.md", null, "laporan verifikasi tidak ada.");
  const { masalah, catatan } = periksaNaskahJson(naskah, konteks);
  for (const m of masalah) lapor.gagal(...m);
  if (catatan.length) lapor.catat(`Catatan gaya 02 §0.4 (tidak menggagalkan) pada ${catatan.length} kartu:\n  ${catatan.join("\n  ")}`);
}
for (const f of halamanHtml()) {
  const h = periksaHalaman(f, baca(join(AKAR, f)), naskah, konteks.glosarium);
  if (!h.berkartu) continue;
  halamanDiperiksa++;
  if (RITME) { if (h.pohon) for (const m of periksaRitme(f, h.pohon, h.json)) lapor.gagal(...m); }
  else for (const m of h.masalah) lapor.gagal(...m);
}
const jumlahKartu = [...naskah.values()].reduce((n, j) => n + (j.kartu?.length || 0), 0);
lapor.selesai(RITME
  ? `${halamanDiperiksa} halaman berkartu diperiksa`
  : `${naskah.size} naskah, ${jumlahKartu} kartu, ${halamanDiperiksa} halaman berkartu diperiksa`);
