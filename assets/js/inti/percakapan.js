/* Neraca Warga · inti/percakapan.js
   Mesin percakapan dua arah (ADR-09; 04 §6.1, §7.6; docs/spek/NW-04.md S3).
   Membaca naskah assets/data/percakapan/{data-percakapan}.json, menjalankan kartu Tanya–Jawab–Tanggap
   di jangkar <nw-tanya>, membuka potongan bacaan, dan hanya menyimpan variabel terizinkan (02 §15.1).
   Tanpa AI dan tanpa teks buatan mesin: semua ucapan dari naskah, teks antarmuka dari inti/teks.js. */

import * as penyimpanan from "./penyimpanan.js";
import * as progres from "./progres.js";
import { ambilData, modePratinjau } from "./data.js";
import { TEKS } from "./teks.js";
import { bangunUcapan, nilaiAda, ubahNilai } from "./isian.js";
import { gerakDikurangi } from "./gerak.js";
import { tampilkanPita } from "./pita.js";
import "../komponen/nw-tanya.js";

/* ------------------------------ daftar terizinkan (NW-03 S5.8) ------------------------------ */

const JALUR_SIMPAN = {
  "tebakan2025": "amati.tebakan2025",
  "tanggapanAwal.hak": "amati.tanggapan.hak",
  "tanggapanAwal.kewajiban": "amati.tanggapan.kewajiban",
  "tanggapanAwal.teks": "amati.tanggapan.teks",
  "misiMenantang": "percakapan.ingat.misiMenantang",
  "ideKampanye": "percakapan.ingat.ideKampanye",
  "masalahDekat": "percakapan.ingat.masalahDekat",
  "peran": "percakapan.ingat.peran",
  "bagianTersulit": "percakapan.ingat.bagianTersulit",
  "jawabanPelajar": "percakapan.ingat.jawabanPelajar",
  "renungkan.a": "renungkan.a",
  "renungkan.b": "renungkan.b",
  "renungkan.c": "renungkan.c",
  "renungkan.d": "renungkan.d",
  "renungkan.e": "renungkan.e",
  "berkarya.bentuk": "berkarya.bentuk",
};
/** Tempat teks pilihan "Lainnya (tulis sendiri)" (04 §8). */
const JALUR_LAINNYA = {
  "tanggapanAwal.hak": "amati.tanggapan.hakLainnya",
  "tanggapanAwal.kewajiban": "amati.tanggapan.kewajibanLainnya",
};
const POSE_NILAI = { tepat: "seimbang", sebagian: "berpikir", belum: "miring", pendapat: "menyapa" };
const GERAK_NILAI = { tepat: "seimbang", sebagian: "berpikir", belum: "miring", pendapat: "angguk" };
const JENIS_BERJAWAB = new Set(["tanya-pilih", "tanya-banyak", "tanya-geser", "tanya-teks"]);

/* ------------------------------ keadaan halaman ------------------------------ */

const st = {
  nama: "",
  naskah: null,
  peta: new Map(),
  pratinjau: false,
  modeKelas: false,
  selesaiKunjungan: new Set(),
  sedangBerjalan: new Set(),
  memori: new Map(), // memori halaman: halaman.*
  peristiwa: {}, // detail peristiwa terakhir yang ditunggu
  potonganTerbuka: new Set(),
  pemeriksa: new Map(),
  penyedia: new Map(),
  fokusBerikut: false,
  alat: null,
  dialogUlangi: null,
  generasi: 0,
};

/* ------------------------------ antarmuka modul ------------------------------ */

export { modePratinjau };

export function daftarkanPemeriksa(nama, fungsi) {
  st.pemeriksa.set(nama, fungsi);
}

/** Penyedia isian untuk awalan sumber milik komponen (lkpd, kuis, …). fungsi(sisa) → nilai mentah. */
export function daftarkanSumber(awalan, fungsi) {
  st.penyedia.set(awalan, fungsi);
}

/* ------------------------------ penyimpanan ------------------------------ */

function daftarSelesaiTersimpan() {
  const v = penyimpanan.baca("percakapan.selesai");
  return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
}

function sudahSelesai(id) {
  return st.selesaiKunjungan.has(id) || daftarSelesaiTersimpan().includes(id);
}

function catatSelesai(id) {
  st.selesaiKunjungan.add(id);
  if (st.modeKelas) return;
  const daftar = daftarSelesaiTersimpan();
  if (!daftar.includes(id)) {
    daftar.push(id);
    penyimpanan.tulis("percakapan.selesai", daftar);
  }
}

function bacaIngat(nama) {
  if (nama.startsWith("halaman.")) return st.memori.get(nama.slice(8));
  const jalur = JALUR_SIMPAN[nama];
  if (!jalur) return undefined;
  return penyimpanan.baca(jalur);
}

function tulisSimpan(nama, nilai, tulisan) {
  if (nama.startsWith("halaman.")) {
    st.memori.set(nama.slice(8), nilai);
    return;
  }
  if (st.modeKelas) return;
  const jalur = JALUR_SIMPAN[nama];
  if (!jalur) {
    console.warn(`[Neraca Warga] Variabel simpan "${nama}" tidak ada di daftar terizinkan.`);
    return;
  }
  penyimpanan.tulis(jalur, nilai);
  if (JALUR_LAINNYA[nama] && tulisan && typeof tulisan.lainnya === "string") {
    penyimpanan.tulis(JALUR_LAINNYA[nama], tulisan.lainnya);
  }
  document.dispatchEvent(new CustomEvent("nw:tersimpan", { detail: { jalur } }));
}

/* ------------------------------ sumber isian dan syarat ------------------------------ */

function ambilMedan(objek, jalur) {
  let v = objek;
  for (const b of jalur) {
    if (v === null || v === undefined || typeof v !== "object") return undefined;
    v = v[b];
  }
  return v;
}

/** Nilai mentah sebuah sumber (NW-03 S5.7) dalam konteks langkah. */
function nilaiSumber(sumber, ctx = {}) {
  const [awal, ...sisa] = String(sumber).split(".");
  if (st.penyedia.has(awal)) return st.penyedia.get(awal)(sisa.join("."));
  switch (awal) {
    case "ingat": return bacaIngat(sisa.join("."));
    case "halaman": return st.memori.get(sisa.join("."));
    case "progres": return progres.nilaiProgres(sisa.join("."));
    case "peristiwa": return ambilMedan(st.peristiwa, sisa);
    case "jawaban": return sisa.length ? ambilMedan(ctx.jawaban, sisa) : ctx.jawabanTampil ?? ctx.jawaban;
    case "pilihan": return ambilMedan(ctx.pilihan, sisa);
    case "langkah": return sisa[0] === "tepat" ? ctx.langkahTepat : undefined;
    case "kartu": return sisa[0] === "jumlahTepat" ? ctx.jumlahTepat ?? 0 : undefined;
    case "periksa": return ambilMedan(ctx.periksa, sisa);
    case "naskah": return sisa[0] === "bagian" ? st.naskah?.bagian : undefined;
    default: return undefined;
  }
}

function syaratTunggal(s, ctx) {
  const teks = String(s);
  const [jenis, ...sisa] = teks.split(":");
  const isi = sisa.join(":");
  switch (jenis) {
    case "selesai": return sudahSelesai(isi);
    case "ada": return nilaiAda(nilaiSumber(isi, ctx));
    case "tidak-ada": return !nilaiAda(nilaiSumber(isi, ctx));
    case "sama":
    case "beda": {
      const [sumber, daftar = ""] = isi.split("=");
      const nilai = nilaiSumber(sumber, ctx);
      const cocok = nilaiAda(nilai) && daftar.split("|").includes(String(nilai));
      return jenis === "sama" ? cocok : nilaiAda(nilai) && !cocok;
    }
    default: return false;
  }
}

function syarat(s, ctx) {
  if (Array.isArray(s)) return s.every((x) => syaratTunggal(x, ctx));
  return syaratTunggal(s, ctx);
}

function konteksUcapan(kartu, ctx) {
  return {
    syarat: (s) => syarat(s, ctx),
    isian: (nama) => {
      const def = kartu.isian?.[nama] ?? (st.naskah?.penutup?.isian?.[nama]);
      if (def === undefined) return null;
      const sumber = typeof def === "string" ? def : def.sumber;
      return ubahNilai(nilaiSumber(sumber, ctx), def);
    },
  };
}

function ucapan(kartu, daftarSegmen, ctx) {
  return bangunUcapan(daftarSegmen, konteksUcapan(kartu, ctx));
}

/* ------------------------------ potongan bacaan (IM-29) ------------------------------ */

const dukungCari = "onbeforematch" in HTMLElement.prototype;

function elemenPotongan(id) {
  return document.querySelector(`[data-potongan="${CSS.escape(id)}"]`);
}

function sembunyikanPotongan() {
  if (location.hash && location.hash.length > 1) return; // jangkar: semua langsung terbuka
  for (const id of st.naskah?.potongan ?? []) {
    if (st.potonganTerbuka.has(id)) continue;
    const el = elemenPotongan(id);
    if (!el) continue;
    if (dukungCari) el.setAttribute("hidden", "until-found");
    else el.hidden = true;
  }
}

function bukaPotongan(daftar) {
  for (const id of daftar ?? []) {
    st.potonganTerbuka.add(id);
    const el = elemenPotongan(id);
    if (el && el.hasAttribute("hidden")) el.removeAttribute("hidden");
  }
  perbaruiAlat();
}

function bukaSemua() {
  bukaPotongan(st.naskah?.potongan ?? []);
}

function adaPotonganTersembunyi() {
  return (st.naskah?.potongan ?? []).some((id) => elemenPotongan(id)?.hasAttribute("hidden"));
}

/* ------------------------------ alat percakapan ------------------------------ */

/** Jangkar kartu di halaman. Jangkar bertanda data-nanti (widget belum dibangun, NW-05 S3.1) diabaikan. */
function jangkar(id) {
  return document.querySelector(`nw-tanya[kartu="${CSS.escape(id)}"]:not([data-dalam]):not([data-nanti])`);
}

function jangkarDitunda(id) {
  return document.querySelector(`nw-tanya[kartu="${CSS.escape(id)}"][data-nanti]`) !== null;
}

/** Kartu yang dijalankan ulang setiap kunjungan (NW-05 S3.2). */
function setiapKunjungan(k) {
  return jangkar(k.id)?.hasAttribute("data-setiap-kunjungan") ?? false;
}

/* Elemen yang menunggu kartu (NW-06 S5.3): <… data-tunggu-kartu="N-…"> tersembunyi sampai kartunya mencapai
   langkah tunggu, dan langsung terbuka bila kartu itu sudah selesai. Hanya berlaku bila naskah berhasil dimuat. */
function sembunyikanTunggu() {
  for (const el of document.querySelectorAll("[data-tunggu-kartu]")) {
    const k = st.peta.get(el.dataset.tungguKartu);
    if (k && bolehTampil(k) && jangkar(k.id) && !sudahSelesai(k.id)) el.hidden = true;
  }
}

function bukaTunggu(k) {
  for (const el of document.querySelectorAll(`[data-tunggu-kartu="${k.id}"]`)) el.hidden = false;
}

/* Mesin gagal atau tanpa kartu (NW-06 S5.5): stasiun.css menampilkan kembali isi pengganti kartu. */
function tandaiGagal() {
  document.documentElement.setAttribute("data-percakapan-gagal", "");
}

function pastikanAlat() {
  if (st.alat?.isConnected) return st.alat;
  const tempat = document.querySelector("[data-alat-percakapan]");
  const alat = document.createElement("div");
  alat.className = "alat-percakapan";
  alat.hidden = true;
  if (tempat) tempat.append(alat);
  else {
    const pertama = document.querySelector("nw-tanya:not([data-dalam])");
    if (!pertama) return null;
    pertama.before(alat);
  }
  st.alat = alat;
  return alat;
}

function adaKartuAktif() {
  return [...st.sedangBerjalan].some((id) => !st.peta.get(id)?.dalam);
}

function adaKartuMenunggu() {
  return (st.naskah?.kartu ?? []).some((k) => k.pemicu && !k.pemicu.progres && bolehTampil(k) && !sudahSelesai(k.id) && !k.dalam && jangkar(k.id));
}

function percakapanSelesai() {
  return !adaKartuAktif() && !adaKartuMenunggu();
}

function perbaruiAlat() {
  const alat = pastikanAlat();
  if (!alat) return;
  const tampilkan = adaPotonganTersembunyi();
  const bolehUlangi = percakapanSelesai() && (st.naskah?.kartu ?? []).some((k) => !k.dalam && bolehTampil(k) && sudahSelesai(k.id) && !setiapKunjungan(k));
  let tombolTampil = alat.querySelector("[data-tampilkan-semua]");
  let tombolUlangi = alat.querySelector("[data-ulangi]");
  if (tampilkan && !tombolTampil) {
    tombolTampil = document.createElement("button");
    tombolTampil.type = "button";
    tombolTampil.className = "tombol tombol-kedua";
    tombolTampil.dataset.tampilkanSemua = "";
    tombolTampil.textContent = TEKS.tampilkanSemua;
    tombolTampil.addEventListener("click", () => {
      const tersembunyi = (st.naskah?.potongan ?? []).map(elemenPotongan).filter((el) => el?.hasAttribute("hidden"));
      bukaSemua();
      const pertama = tersembunyi[0];
      if (pertama) {
        pertama.tabIndex = -1;
        pertama.focus();
      }
    });
    alat.append(tombolTampil);
  } else if (!tampilkan && tombolTampil) {
    tombolTampil.remove();
  }
  if (bolehUlangi && !tombolUlangi) {
    tombolUlangi = document.createElement("button");
    tombolUlangi.type = "button";
    tombolUlangi.className = "tombol tombol-kedua";
    tombolUlangi.dataset.ulangi = "";
    tombolUlangi.textContent = TEKS.ulangi;
    tombolUlangi.addEventListener("click", bukaDialogUlangi);
    alat.append(tombolUlangi);
  } else if (!bolehUlangi && tombolUlangi) {
    tombolUlangi.remove();
  }
  alat.hidden = alat.childElementCount === 0;
}

function bukaDialogUlangi() {
  if (!st.dialogUlangi) {
    const d = document.createElement("dialog");
    d.className = "dialog-konfirmasi";
    d.id = "dialog-ulangi";
    d.setAttribute("aria-labelledby", "tanya-ulangi");
    d.setAttribute("aria-describedby", "akibat-ulangi");
    if ("closedBy" in HTMLDialogElement.prototype) d.setAttribute("closedby", "any");
    const f = document.createElement("form");
    f.method = "dialog";
    const tanya = document.createElement("p");
    tanya.className = "dialog-tanya";
    tanya.id = "tanya-ulangi";
    tanya.textContent = TEKS.ulangiTanya;
    const akibat = document.createElement("p");
    akibat.id = "akibat-ulangi";
    akibat.textContent = TEKS.ulangiAkibat;
    const baris = document.createElement("div");
    baris.className = "dialog-tombol";
    const batal = document.createElement("button");
    batal.type = "submit";
    batal.className = "tombol tombol-kedua";
    batal.value = "batal";
    batal.autofocus = true;
    batal.textContent = TEKS.batal;
    const lagi = document.createElement("button");
    lagi.type = "submit";
    lagi.className = "tombol tombol-utama";
    lagi.value = "ulangi";
    lagi.textContent = TEKS.mulaiLagi;
    baris.append(batal, lagi);
    f.append(tanya, akibat, baris);
    d.append(f);
    d.addEventListener("close", () => {
      const nilai = d.returnValue;
      d.returnValue = "";
      if (nilai === "ulangi") ulangiPercakapan();
    });
    document.body.append(d);
    st.dialogUlangi = d;
  }
  st.dialogUlangi.showModal();
}

/* ------------------------------ alur kartu (S3.3) ------------------------------ */

function bolehTampil(k) {
  return k.status === "disetujui" || st.pratinjau;
}

function sapaan(k) {
  return k.pemicu?.progres === "ada" || setiapKunjungan(k); // K-NW04-1, NW-05 S3.2
}

function berikut(k) {
  return typeof k.lanjut === "string" ? st.peta.get(k.lanjut) ?? null : null;
}

function langkahSumber(k) {
  const i = k.langkah.findIndex((l) => l.disimpan);
  if (i >= 0) return i;
  const berjawab = k.langkah.map((l, j) => [l, j]).filter(([l]) => JENIS_BERJAWAB.has(l.jenis));
  return berjawab.length ? berjawab.at(-1)[1] : -1;
}

/** Menelusuri rantai lanjut mulai dari kartu k (S3.3 butir 2). */
function telusuri(k) {
  const gen = st.generasi;
  while (k) {
    if (gen !== st.generasi) return;
    const el = jangkar(k.id);
    if (k.dalam || !bolehTampil(k) || !el || (k.syarat && !syarat(k.syarat, {}))) {
      if (!el && !k.dalam && bolehTampil(k) && !jangkarDitunda(k.id)) console.warn(`[Neraca Warga] Jangkar <nw-tanya kartu="${k.id}"> tidak ada di halaman.`);
      bukaPotongan(k.buka);
      bukaTunggu(k);
      k = berikut(k);
      continue;
    }
    if (sudahSelesai(k.id) && !sapaan(k)) {
      tampilkanRingkas(k, el);
      bukaPotongan(k.buka);
      bukaTunggu(k);
      k = berikut(k);
      continue;
    }
    if (st.sedangBerjalan.has(k.id)) return;
    jalankanKartu(k, el).catch((galat) => console.error(galat));
    return;
  }
  selesaiRantai();
}

function selesaiRantai() {
  if (percakapanSelesai()) {
    bukaSemua();
    tampilkanPenutup();
    document.dispatchEvent(new CustomEvent("nw:percakapan-selesai", { detail: { halaman: st.nama } }));
  }
  perbaruiAlat();
}

async function jalankanKartu(k, el, opsi = {}) {
  const gen = st.generasi;
  st.sedangBerjalan.add(k.id);
  perbaruiAlat();
  el.siapkan({ draf: k.status === "draf" });
  const ctx = { kartu: k, jumlahTepat: 0, nilaiLangkah: [], nilaiAkhir: null, kejujuran: opsi.kejujuran === true, tindakan: null };
  for (let i = 0; i < k.langkah.length; i++) {
    let L = k.langkah[i];
    if (st.modeKelas && L.modeKelas === "lewati") continue;
    if (st.modeKelas && L.modeKelas && typeof L.modeKelas === "object") L = { ...L, ...L.modeKelas, pilihan: undefined };
    if (L.syarat && !syarat(L.syarat, ctx)) continue;
    const hasil = await jalankanLangkah(k, L, i, el, ctx);
    if (gen !== st.generasi) return;
    if (hasil?.akhiri) break;
  }
  if (gen !== st.generasi) return;
  simpanKartu(k, ctx);
  st.sedangBerjalan.delete(k.id);
  catatSelesai(k.id);
  el.selesai();
  bukaPotongan(k.buka);
  el.dispatchEvent(new CustomEvent("nw:kartu-selesai", { bubbles: true, detail: { kartu: k.id, nilai: ctx.nilaiAkhir } }));

  const tombol = Array.isArray(k.tombol) ? k.tombol : [];
  const tombolLanjut = tombol.findIndex((t) => t.tindakan?.jenis === "lanjut");
  if (tombol.length) {
    const baris = el.barisTombol(tombol.map((t) => ({ label: t.label })), async (i) => {
      const t = tombol[i];
      if (t.tindakan?.jenis === "lanjut") {
        baris.remove();
        st.fokusBerikut = true;
        telusuri(berikut(k));
        return;
      }
      await jalankanTindakan(t.tindakan, ctx, el);
    });
    // NW-07 S5.1
    document.querySelector(`[data-tombol-kartu="${CSS.escape(k.id)}"]`)?.append(baris);
  }
  if (tombolLanjut < 0) telusuri(berikut(k));
  else perbaruiAlat();
  return ctx;
}

function simpanKartu(k, ctx) {
  if (!k.simpan || k.sensitif) return;
  const i = langkahSumber(k);
  if (i < 0) return;
  const L = k.langkah[i];
  if (L.perasaan) return;
  const isi = ctx.nilaiLangkah[i];
  if (!isi || isi.nilai === undefined || isi.nilai === null) return;
  tulisSimpan(k.simpan, isi.nilai, isi.tulisan);
}

/* ------------------------------ langkah (S3.4) ------------------------------ */

function idTanya(k, i) {
  return `${k.id.toLowerCase()}-${i + 1}-tanya`;
}

function tambahNaraLangkah(k, L, i, el, ctx, { pose = "bertanya", berId = true } = {}) {
  const { blok, aksi } = ucapan(k, L.nara, ctx);
  let g = null;
  if (blok.length) {
    const fokus = st.fokusBerikut;
    st.fokusBerikut = false;
    g = el.tambahNara(blok, { id: berId ? idTanya(k, i) : undefined, fokus });
  }
  el.pose(pose);
  for (const a of aksi) el.gerak(a);
  if (L.naraTambahan) {
    const tambahan = ucapan(k, L.naraTambahan, ctx);
    if (tambahan.blok.length) el.tambahNara(tambahan.blok);
  }
  return g;
}

function poseUntuk(k, L, nilai, poseKhusus) {
  if (poseKhusus) return poseKhusus;
  if (L.perasaan || k.sensitif) return "empati";
  return POSE_NILAI[nilai] ?? "menyapa";
}

/** Membangun tanggapan beberapa daftar segmen, menjalankan aksi gerak di dalamnya. */
function bangunTanggapan(k, daftar, ctx, el) {
  const hasil = [];
  const aksi = [];
  for (const d of daftar) {
    if (!Array.isArray(d)) continue;
    const u = ucapan(k, d, ctx);
    if (u.blok.length) hasil.push(u.blok);
    aksi.push(...u.aksi);
  }
  return { blok: hasil, jalankanAksi: () => aksi.forEach((a) => el.gerak(a)) };
}

function tungguPeristiwa(elemen, nama) {
  return new Promise((selesai) => {
    elemen.addEventListener(nama, (e) => selesai(e.detail ?? {}), { once: true });
  });
}

async function jalankanLangkah(k, L, i, el, ctx) {
  switch (L.jenis) {
    case "info": return langkahInfo(k, L, i, el, ctx);
    case "tanya-pilih": return langkahPilih(k, L, i, el, ctx);
    case "tanya-banyak": return langkahBanyak(k, L, i, el, ctx);
    case "tanya-geser": return langkahGeser(k, L, i, el, ctx);
    case "tanya-teks": return langkahTeks(k, L, i, el, ctx);
    case "tunggu": return langkahTunggu(k, L, i, el, ctx);
    case "periksa": return langkahPeriksa(k, L, i, el, ctx);
    default:
      console.warn(`[Neraca Warga] Jenis langkah tidak dikenal: ${L.jenis}`);
      return null;
  }
}

async function langkahInfo(k, L, i, el, ctx) {
  tambahNaraLangkah(k, L, i, el, ctx, { pose: "menyapa", berId: false });
  if (L.tombol) {
    await el.tombolSekali(L.tombol);
    st.fokusBerikut = true;
  }
  bukaPotongan(L.buka);
  return null;
}

/** Penanganan bersama setelah satu pilihan dipilih (tanya-pilih dan pilihan lanjutan aturan). */
async function tanggapiPilihan(k, L, el, ctx, p, { tanggapanBersama = null, jawaban = p.label } = {}) {
  ctx.pilihan = p;
  ctx.jawaban = p.label;
  ctx.nilaiAkhir = p.nilai ?? ctx.nilaiAkhir;
  let daftar = [p.tanggapan, tanggapanBersama];
  if (L.luring && navigator.onLine === false && Array.isArray(L.luring.tanggapan)) daftar = [L.luring.tanggapan, tanggapanBersama];
  const t = bangunTanggapan(k, daftar, ctx, el);
  await el.jawab({ jawaban, tanggapan: t.blok, pose: poseUntuk(k, L, p.nilai, p.pose), gerak: GERAK_NILAI[p.nilai] });
  t.jalankanAksi();
  let hasil = null;
  if (p.tindakan) hasil = await jalankanTindakan(p.tindakan, ctx, el);
  if (p.setelah?.elemen) {
    const target = document.querySelector(p.setelah.elemen);
    if (target) {
      st.peristiwa = await tungguPeristiwa(target, p.setelah.peristiwa);
      const s = bangunTanggapan(k, [p.setelah.tanggapan], ctx, el);
      for (const blok of s.blok) el.tambahNara(blok);
    }
  }
  return hasil;
}

async function langkahPilih(k, L, i, el, ctx) {
  tambahNaraLangkah(k, L, i, el, ctx);
  const pilihan = L.pilihan ?? [];
  const tepat = pilihan.find((p) => p.nilai === "tepat");
  ctx.langkahTepat = tepat?.label ?? null;
  let id;
  if (ctx.pakaiIngatan) {
    id = ctx.pakaiIngatan;
    ctx.pakaiIngatan = null;
  } else if (L.komponen) {
    const komp = document.querySelector(L.komponen);
    if (!komp) {
      console.warn(`[Neraca Warga] Komponen <${L.komponen}> tidak ada; langkah dilewati.`);
      return null;
    }
    if (komp.hidden) komp.hidden = false;
    // NW-06 S5.1: komponen bertanda data-dalam-kartu dipindah ke dalam kartu; jawabannya tidak digelembungkan.
    if (komp.dataset.dalamKartu === k.id) {
      el.pasangKomponen(komp);
      ctx.jawabanDiKomponen = true;
    }
    komp.siapkanTanya?.(); // NW-06 S5.2
    id = (await tungguPeristiwa(komp, "nw:dipilih")).id;
  } else {
    const label = pilihan.map((p) => ({ id: p.id, label: isiLabel(k, p.label, ctx) }));
    id = await el.tanyaPilih(idTanya(k, i), label);
  }
  const p = pilihan.find((x) => x.id === id);
  if (!p) return null;
  if (p.nilai === "tepat") ctx.jumlahTepat = (ctx.jumlahTepat ?? 0) + 1;
  ctx.nilaiLangkah[i] = { nilai: p.id };
  const label = isiLabel(k, p.label, ctx);
  const jawaban = ctx.jawabanDiKomponen ? null : label;
  ctx.jawabanDiKomponen = false;
  const hasil = await tanggapiPilihan(k, L, el, ctx, { ...p, label }, { tanggapanBersama: L.tanggapanBersama, jawaban });
  bukaPotongan(L.buka); // NW-07
  return hasil;
}

function isiLabel(k, label, ctx) {
  const u = ucapan(k, [{ teks: label }], ctx);
  const teks = u.blok[0]?.textContent?.replace(TEKS.labelNara, "") ?? "";
  return teks || label.replace(/\{[^{}]*\}/g, "").trim();
}

function cocokAturanBanyak(s, ids, pilihan) {
  const satu = (x) => {
    if (x === "lainnya") return true;
    if (x === "semua") return pilihan.every((p) => ids.includes(p.id));
    if (x === "semua-tepat") {
      const tepat = pilihan.filter((p) => p.tepat).map((p) => p.id);
      return tepat.length > 0 && tepat.length === ids.length && tepat.every((id) => ids.includes(id));
    }
    if (x.startsWith("memilih:")) return ids.includes(x.slice(8));
    if (x.startsWith("tidak-memilih:")) return !ids.includes(x.slice(14));
    return false;
  };
  return Array.isArray(s) ? s.every(satu) : satu(s);
}

async function tanggapiAturan(k, L, el, ctx, aturan, jawaban, tanggapanBersama) {
  if (!aturan) return null;
  ctx.nilaiAkhir = aturan.nilai ?? ctx.nilaiAkhir;
  const t = bangunTanggapan(k, [aturan.tanggapan, tanggapanBersama], ctx, el);
  await el.jawab({ jawaban, tanggapan: t.blok, pose: aturan.nilai ? POSE_NILAI[aturan.nilai] : "menyapa", gerak: GERAK_NILAI[aturan.nilai] });
  t.jalankanAksi();
  if (Array.isArray(aturan.pilihan) && aturan.pilihan.length) {
    const idLanjut = `${k.id.toLowerCase()}-lanjutan-${Math.random().toString(36).slice(2, 7)}`;
    const terakhir = el.alur.lastElementChild;
    if (terakhir?.classList.contains("gelembung-nara")) terakhir.id ||= idLanjut;
    const id = await el.tanyaPilih(terakhir?.id || idLanjut, aturan.pilihan.map((p) => ({ id: p.id, label: p.label })));
    const p = aturan.pilihan.find((x) => x.id === id);
    if (p) return tanggapiPilihan(k, L, el, ctx, p);
  }
  return null;
}

async function langkahBanyak(k, L, i, el, ctx) {
  tambahNaraLangkah(k, L, i, el, ctx);
  const pilihan = L.pilihan ?? [];
  const { ids, tulisan } = await el.tanyaBanyak(idTanya(k, i), pilihan);
  const label = ids.map((id) => {
    const p = pilihan.find((x) => x.id === id);
    return p?.tulisSendiri && tulisan[id] ? tulisan[id] : p?.label;
  }).filter(Boolean);
  ctx.jawaban = label;
  const tulis = Object.values(tulisan)[0];
  ctx.nilaiLangkah[i] = { nilai: ids, tulisan: tulis ? { lainnya: tulis } : null };
  const aturan = (L.aturan ?? []).find((a) => cocokAturanBanyak(a.syarat, ids, pilihan));
  return tanggapiAturan(k, L, el, ctx, aturan, label.length ? label.join(", ") : "", L.tanggapanBersama);
}

async function langkahGeser(k, L, i, el, ctx) {
  tambahNaraLangkah(k, L, i, el, ctx, { pose: "berpikir" });
  el.gerak("berpikir");
  let n;
  if (L.komponen) {
    const komp = document.querySelector(L.komponen);
    if (!komp) {
      console.warn(`[Neraca Warga] Komponen <${L.komponen}> tidak ada; langkah dilewati.`);
      return null;
    }
    if (komp.hidden) komp.hidden = false;
    komp.siapkanTanya?.(); // NW-06 S5.2
    n = Number((await tungguPeristiwa(komp, "nw:terungkap")).tebakan);
  } else {
    const g = L.geser ?? {};
    n = await el.tanyaGeser(idTanya(k, i), { min: g.min ?? 0, max: g.max ?? 100, langkah: g.langkah ?? 1, awal: g.awal ?? g.min ?? 0 });
  }
  ctx.jawaban = n;
  ctx.nilaiLangkah[i] = { nilai: n };
  const r = (L.rentang ?? []).find((x) => n >= x.min && n <= x.max);
  const t = bangunTanggapan(k, [r?.tanggapan, L.tanggapanBersama], ctx, el);
  await el.jawab({ jawaban: String(n), tanggapan: t.blok, pose: r?.pose ?? "menyapa", gerak: r?.pose === "seimbang" ? "seimbang" : undefined });
  t.jalankanAksi();
  bukaPotongan(L.buka);
  return null;
}

async function langkahTeks(k, L, i, el, ctx) {
  tambahNaraLangkah(k, L, i, el, ctx, { pose: "berpikir" });
  el.gerak("berpikir");
  if (st.modeKelas) {
    // 02 §15.10 butir 2: kartu isian diganti ajakan Ungkap.
    const p = document.createElement("p");
    p.append(document.createTextNode(`${TEKS.modeKelasAjakan} `));
    const s = document.createElement("strong");
    s.textContent = TEKS.ungkap;
    p.append(s, document.createTextNode("."));
    el.tambahNara([p]);
    await el.tombolSekali(TEKS.ungkap);
    bukaPotongan(L.buka);
    st.fokusBerikut = true;
    return null;
  }
  const kolom = Array.isArray(L.kolom) ? L.kolom : null;
  const k2 = ctx.kartu;
  const nilaiAwal = k2.simpan && langkahSumber(k2) === i ? bacaIngat(k2.simpan) : undefined;
  const { nilai, dilewati } = await el.tanyaTeks(idTanya(k, i), { kolom, lewati: Array.isArray(L.lewati), nilaiAwal });
  ctx.jawaban = nilai;
  if (!dilewati) ctx.nilaiLangkah[i] = { nilai };
  const jawaban = dilewati ? TEKS.lewati : kolom ? kolom.map((c) => `${c.label}: ${nilai[c.id]}`) : nilai;
  ctx.jawabanTampil = Array.isArray(jawaban) ? jawaban.join(" ") : jawaban;
  if (!kolom) ctx.jawabanTampil = nilai;
  const t = bangunTanggapan(k, [dilewati ? L.lewati : L.tanggapan], ctx, el);
  await el.jawab({ jawaban, tanggapan: t.blok, pose: "menyapa", gerak: "angguk" });
  t.jalankanAksi();
  ctx.jawabanTampil = undefined;
  bukaPotongan(L.buka);
  return null;
}

async function langkahTunggu(k, L, i, el, ctx) {
  const target = document.querySelector(L.elemen);
  if (!target) {
    console.warn(`[Neraca Warga] Elemen <${L.elemen}> untuk langkah tunggu ${k.id} tidak ada; langkah dilewati.`);
    return null;
  }
  if (target.hidden) target.hidden = false;
  st.peristiwa = await tungguPeristiwa(target, L.peristiwa);
  st.fokusBerikut = true;
  bukaPotongan(L.buka);
  return null;
}

async function langkahPeriksa(k, L, i, el, ctx) {
  if (st.modeKelas) return null; // 02 §15.10 butir 4
  if (ctx.kejujuran && Array.isArray(k.kejujuran)) {
    const { blok } = ucapan(k, k.kejujuran, ctx);
    if (blok.length) el.tambahNara(blok);
  }
  let terpilih = null;
  for (const a of L.aturan ?? []) {
    if (a.syarat === "lainnya") {
      terpilih = a;
      break;
    }
    const daftarNama = Array.isArray(a.syarat) ? a.syarat : [a.syarat];
    let cocok = true;
    let data = {};
    for (const nama of daftarNama) {
      const fungsi = st.pemeriksa.get(nama);
      const hasil = fungsi ? await fungsi({ kartu: k.id, halaman: st.nama }) : { cocok: false };
      if (!hasil?.cocok) {
        cocok = false;
        break;
      }
      data = { ...data, ...(hasil.data ?? {}) };
    }
    if (cocok) {
      ctx.periksa = data;
      terpilih = a;
      break;
    }
  }
  if (!terpilih) return null;
  return tanggapiAturan(k, L, el, ctx, terpilih, null, null);
}

/* ------------------------------ tindakan (S3.8) ------------------------------ */

async function jalankanTindakan(t, ctx, el) {
  if (!t || typeof t !== "object") return null;
  ctx.tindakan = t.jenis;
  switch (t.jenis) {
    case "lanjut":
      return null;
    case "buka-halaman": {
      const href = t.dari === "progres.terakhir" ? progres.stasiunTerakhir()?.href ?? "mulai.html" : t.href;
      if (href) location.assign(href);
      return null;
    }
    case "gulir": {
      const tujuan = document.querySelector(t.ke);
      if (tujuan) {
        if (!tujuan.hasAttribute("tabindex")) tujuan.tabIndex = -1;
        tujuan.scrollIntoView({ behavior: gerakDikurangi() ? "auto" : "smooth", block: "start" });
        tujuan.focus({ preventScroll: true });
      }
      return null;
    }
    case "mulai": {
      const target = document.querySelector(t.elemen);
      if (target && typeof target.mulai === "function") target.mulai(t.mode ? { mode: t.mode } : undefined);
      return null;
    }
    case "kembali-ke-isian":
      document.dispatchEvent(new CustomEvent("nw:kembali-ke-isian", { detail: { kartu: ctx.kartu?.id } }));
      return null;
    case "buka-peta-pasal":
      document.dispatchEvent(new CustomEvent("nw:buka-peta-pasal", { detail: { kartu: ctx.kartu?.id } }));
      return null;
    case "pakai-ingatan": {
      const k = ctx.kartu;
      const sumber = t.dari ? nilaiSumber(t.dari, ctx) : k?.simpan ? bacaIngat(k.simpan) : undefined;
      if (nilaiAda(sumber)) ctx.pakaiIngatan = String(sumber);
      return null;
    }
    case "akhiri-kartu":
      return { akhiri: true };
    default:
      console.warn(`[Neraca Warga] Tindakan tidak dikenal: ${t.jenis}`);
      return null;
  }
}

/* ------------------------------ kartu ringkas (S3.11) ------------------------------ */

function tampilkanRingkas(k, el) {
  if (k.sensitif || !k.simpan) {
    el.kosongkan();
    return;
  }
  const i = langkahSumber(k);
  const L = k.langkah[i];
  const nilai = bacaIngat(k.simpan);
  if (i < 0 || !L || L.perasaan || !nilaiAda(nilai)) {
    el.kosongkan();
    return;
  }
  el.siapkan({ draf: k.status === "draf", ringkas: true });
  const ctx = { kartu: k, jumlahTepat: 0 };
  const nara = ucapan(k, L.nara, ctx);
  if (nara.blok.length) el.tambahNara(nara.blok, { id: idTanya(k, i) });
  let jawaban = null;
  let tanggapan = [];
  if (L.jenis === "tanya-pilih") {
    const p = (L.pilihan ?? []).find((x) => x.id === String(nilai));
    if (p) {
      ctx.pilihan = p;
      ctx.jawaban = p.label;
      jawaban = isiLabel(k, p.label, ctx);
      tanggapan = [p.tanggapan, L.tanggapanBersama];
      el.pose(poseUntuk(k, L, p.nilai, p.pose));
    }
  } else if (L.jenis === "tanya-banyak" && Array.isArray(nilai)) {
    // Teks "Lainnya (tulis sendiri)" yang tersimpan menggantikan labelnya, sama dengan saat menjawab (NW-06 UJ-A4)
    const lainnya = JALUR_LAINNYA[k.simpan] ? penyimpanan.baca(JALUR_LAINNYA[k.simpan]) : null;
    const label = nilai.map((id) => {
      const p = (L.pilihan ?? []).find((x) => x.id === id);
      return p?.tulisSendiri && typeof lainnya === "string" && lainnya.trim() ? lainnya : p?.label;
    }).filter(Boolean);
    ctx.jawaban = label;
    jawaban = label.join(", ");
    const a = (L.aturan ?? []).find((x) => cocokAturanBanyak(x.syarat, nilai, L.pilihan ?? []));
    tanggapan = [a?.tanggapan, L.tanggapanBersama];
  } else if (L.jenis === "tanya-geser") {
    ctx.jawaban = Number(nilai);
    jawaban = String(nilai);
    const r = (L.rentang ?? []).find((x) => nilai >= x.min && nilai <= x.max);
    tanggapan = [r?.tanggapan, L.tanggapanBersama];
  } else if (L.jenis === "tanya-teks") {
    ctx.jawaban = nilai;
    jawaban = Array.isArray(L.kolom) ? L.kolom.map((c) => `${c.label}: ${nilai?.[c.id] ?? ""}`) : String(nilai);
    tanggapan = [L.tanggapan];
  }
  if (jawaban !== null) el.tambahJawaban(jawaban);
  for (const blok of bangunTanggapan(k, tanggapan, ctx, el).blok) el.tambahNara(blok);
  if (L.komponen) document.querySelector(L.komponen)?.pulihkan?.(nilai); // NW-06 S5.2
}

/* ------------------------------ penutup bagian (NW-05 S3.3) ------------------------------ */

function tampilkanPenutup() {
  const tempat = document.querySelector("[data-penutup-percakapan]");
  const p = st.naskah?.penutup;
  if (!tempat || !p || !Array.isArray(p.nara) || !bolehTampil(p)) return;
  if (tempat.querySelector("nw-tanya")) return;
  const { blok } = bangunUcapan(p.nara, konteksUcapan({ isian: p.isian }, {}));
  if (!blok.length) return;
  const el = document.createElement("nw-tanya");
  el.dataset.penutup = "";
  tempat.append(el);
  el.siapkan({ draf: p.status === "draf" });
  el.tambahNara(blok);
  el.pose("seimbang");
  el.selesai();
}

function hapusPenutup() {
  for (const el of document.querySelectorAll("[data-penutup-percakapan] nw-tanya")) el.remove();
}

/* ------------------------------ cetak (NW-05 S3.4) ------------------------------ */

let dibukaUntukCetak = [];
let detailDibuka = [];

function siapkanCetak() {
  window.addEventListener("beforeprint", () => {
    dibukaUntukCetak = (st.naskah?.potongan ?? []).filter((id) => elemenPotongan(id)?.hasAttribute("hidden"));
    for (const id of dibukaUntukCetak) elemenPotongan(id)?.removeAttribute("hidden");
    // Lipatan tabel data (NW-06 S10), Kartu Masalah, dan Pohon Peradilan (NW-07 S5.2) ikut tercetak
    detailDibuka = [...document.querySelectorAll(":is(details.rincian-data, details.kartu-masalah, .pohon details):not([open])")];
    for (const d of detailDibuka) d.open = true;
  });
  window.addEventListener("afterprint", () => {
    for (const id of dibukaUntukCetak) {
      if (st.potonganTerbuka.has(id)) continue;
      const el = elemenPotongan(id);
      if (!el) continue;
      if (dukungCari) el.setAttribute("hidden", "until-found");
      else el.hidden = true;
    }
    dibukaUntukCetak = [];
    for (const d of detailDibuka) d.open = false;
    detailDibuka = [];
  });
}

/* ------------------------------ ulangi (S3.11) ------------------------------ */

function ulangiPercakapan() {
  st.generasi++;
  const kartuHalaman = (st.naskah?.kartu ?? []).filter((k) => !k.dalam);
  const idHalaman = new Set(kartuHalaman.map((k) => k.id));
  if (!st.modeKelas) {
    penyimpanan.tulis("percakapan.selesai", daftarSelesaiTersimpan().filter((id) => !idHalaman.has(id)));
    for (const k of st.naskah?.kartu ?? []) {
      if (!k.simpan || k.simpan.startsWith("halaman.")) continue;
      const i = langkahSumber(k);
      const jenis = k.langkah[i]?.jenis;
      if (jenis !== "tanya-pilih" && jenis !== "tanya-banyak") continue;
      const jalur = JALUR_SIMPAN[k.simpan];
      if (!jalur) continue;
      const bagian = jalur.split(".");
      const induk = penyimpanan.baca(bagian.slice(0, -1).join("."));
      if (induk && typeof induk === "object" && !Array.isArray(induk)) {
        delete induk[bagian.at(-1)];
        penyimpanan.tulis(bagian.slice(0, -1).join("."), induk);
      }
    }
  }
  st.selesaiKunjungan.clear();
  st.sedangBerjalan.clear();
  st.memori.clear();
  st.peristiwa = {};
  st.potonganTerbuka.clear();
  for (const el of document.querySelectorAll("nw-tanya:not([data-dalam])")) el.kosongkan?.();
  for (const el of document.querySelectorAll("[data-tombol-kartu]")) el.replaceChildren();
  hapusPenutup();
  sembunyikanPotongan();
  sembunyikanTunggu();
  document.dispatchEvent(new CustomEvent("nw:percakapan-diulang", { detail: { halaman: st.nama } }));
  st.fokusBerikut = true;
  mulaiAlur();
}

/* ------------------------------ mulai ------------------------------ */

function mulaiAlur() {
  const kartu = st.naskah.kartu;
  const awal = [];
  const pertama = kartu.find((k) => !k.pemicu && !k.dalam);
  if (pertama) awal.push(pertama);
  const ada = progres.adaProgres();
  for (const k of kartu) {
    if (k.pemicu?.progres === "kosong" && !ada) awal.push(k);
    if (k.pemicu?.progres === "ada" && ada) awal.push(k);
  }
  awal.sort((a, b) => kartu.indexOf(a) - kartu.indexOf(b));
  if (awal.length === 0) selesaiRantai();
  for (const k of awal) telusuri(k);
  perbaruiAlat();
}

/** Pemicu komponen (lkpd, ceklis): menampilkan kartu yang pemicunya sama persis. */
export function pemicu(objek) {
  if (!st.naskah) return;
  const kunci = JSON.stringify(objek);
  for (const k of st.naskah.kartu) {
    if (!k.pemicu || k.pemicu.progres || JSON.stringify(k.pemicu) !== kunci) continue;
    if (sudahSelesai(k.id) || st.sedangBerjalan.has(k.id)) continue;
    st.fokusBerikut = true;
    telusuri(k);
  }
}

/** Kartu `dalam` (nw-lkpd, nw-kuis) di wadah komponen; opsi dan hasil: 04 §7.6. */
export async function tampilkanKartu(id, wadah, opsi = {}) {
  const k = st.peta.get(id);
  if (!k || !bolehTampil(k) || (k.syarat && !syarat(k.syarat, {}))) return null;
  const el = document.createElement("nw-tanya");
  el.setAttribute("kartu", id);
  el.dataset.dalam = "";
  wadah.append(el);
  st.fokusBerikut = opsi.fokus === true;
  const ctx = await jalankanKartu(k, el, opsi);
  return { el, tindakan: ctx?.tindakan ?? null };
}

/** Kartu `dalam` yang sudah selesai, ringkas (02 §15.0). */
export function tampilkanKartuRingkas(id, wadah) {
  const k = st.peta.get(id);
  if (!k || !bolehTampil(k)) return;
  const el = document.createElement("nw-tanya");
  el.setAttribute("kartu", id);
  el.dataset.dalam = "";
  wadah.append(el);
  tampilkanRingkas(k, el);
  if (!el.childElementCount) el.remove();
}

function pasangModeKelas() {
  tampilkanPita("mode-kelas", TEKS.modeKelasPita, {
    ikon: "ikon-info",
    tombol: {
      label: TEKS.matikan,
      aksi: () => {
        penyimpanan.tulis("pengaturan.modeKelas", false);
        penyimpanan.tuntaskan();
        location.reload();
      },
    },
  });
}

/** Dipanggil app.js bila <body data-percakapan>. */
export async function mulaiPercakapan({ nama = document.body.dataset.percakapan } = {}) {
  if (!nama || st.naskah) return;
  st.nama = nama;
  st.pratinjau = modePratinjau();
  st.modeKelas = progres.modeKelas();
  if (st.modeKelas) pasangModeKelas();
  try {
    const naskah = await ambilData(`percakapan/${nama}`);
    if (!naskah || !Array.isArray(naskah.kartu)) throw new Error(`Naskah ${nama} tidak sah.`);
    st.naskah = naskah;
  } catch (galat) {
    console.warn(galat);
    for (const el of document.querySelectorAll("[data-potongan][hidden]")) el.removeAttribute("hidden");
    tandaiGagal();
    return;
  }
  st.peta = new Map(st.naskah.kartu.map((k) => [k.id, k]));
  for (const el of document.querySelectorAll("[data-potongan]")) {
    el.addEventListener("beforematch", () => st.potonganTerbuka.add(el.dataset.potongan));
  }
  siapkanCetak();
  const adaYangTampil = st.naskah.kartu.some((k) => !k.dalam && bolehTampil(k) && jangkar(k.id));
  if (!adaYangTampil) {
    bukaSemua(); // S3.2 butir 3: tanpa kartu, semua potongan terbuka
    tampilkanPenutup();
    tandaiGagal();
    return;
  }
  sembunyikanPotongan();
  sembunyikanTunggu();
  mulaiAlur();
}
