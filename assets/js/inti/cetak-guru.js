/* Neraca Warga · inti/cetak-guru.js · lembar cetak Mode Guru: LKPD kosong 1–4 dan soal post-test tanpa/dengan
   kunci (01 FR-107; 03 §9; docs/spek/NW-11.md R4.11). Dimuat guru-penilaian.js saat tombol cetak pertama ditekan.
   Satu sumber teks: kasus diambil dari kasus-n.html (.teks-kasus), pertanyaan dan label kolom dari lkpd.json, soal
   dan kunci dari kuis.json. Judul bagian lembar adalah kata-kata Lampiran 1 dan 3 modul (02 §5.12, §6.4). Semua teks
   disisipkan lewat textContent. */

import { ambilData } from "./data.js";
import { ikon } from "./ikon.js";

const JUDUL = Object.freeze({
  // 02 §5.12 (Lampiran 1 modul)
  lkpd: "LEMBAR KERJA PESERTA DIDIK (LKPD)",
  tema: "Tema kasus:",
  petunjuk: "A. Petunjuk Pengerjaan",
  kasus: "Kasus",
  pertanyaan: "B. Pertanyaan",
  kolom: (n) => `Kolom jawaban LKPD ${n}`,
  isian: ["Kelompok:", "Kelas:", "Nama anggota:"],
  bahanBacaan: "bahan bacaan pada Lampiran 2",
  kepalaLkpd: (n) => `Neraca Warga · LKPD ${n} · Kelompok …`,
  // 02 §6.4 (Lampiran 3 modul) dan H-GURU-08, H-GURU-23
  kepalaSoal: "Neraca Warga · Soal post-test",
  soal: "Soal post-test",
  isianSoal: ["Nama:", "Kelas:"],
  petunjukSoal: "Petunjuk: pilihlah satu jawaban yang paling tepat!",
  kunci: "Kunci Jawaban",
  nomor: "Nomor",
  kunciKolom: "Kunci",
});

const GARIS_ISIAN = 3;
const GARIS_JAWABAN = 6;

function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}

function garis(n) {
  const kotak = buat("div", "lembar-garis");
  kotak.setAttribute("aria-hidden", "true");
  for (let i = 0; i < n; i++) kotak.append(buat("span"));
  return kotak;
}

function isian(label, baris = 1) {
  const p = buat("div", "lembar-isian");
  p.append(buat("span", "lembar-isian-label", label), garis(baris));
  return p;
}

async function lembarLkpd(n) {
  const [lkpd, html] = await Promise.all([
    ambilData("lkpd"),
    fetch(`kasus-${n}.html`).then((r) => {
      if (!r.ok) throw new Error(`kasus-${n}.html ${r.status}`);
      return r.text();
    }),
  ]);
  const data = lkpd.kasus.find((k) => k.id === n);
  const doc = new DOMParser().parseFromString(html, "text/html");
  const bersih = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const paragraf = [...doc.querySelectorAll(".teks-kasus p")].map(bersih);
  const petunjuk = [...doc.querySelectorAll(".petunjuk-pengerjaan li")].map((li) => {
    for (const a of li.querySelectorAll("a")) a.textContent = JUDUL.bahanBacaan; // teks modul untuk kertas
    return bersih(li);
  });
  if (!data || paragraf.length === 0) throw new Error(`LKPD ${n} tidak lengkap`);

  const isi = [buat("p", "lembar-kepala", JUDUL.kepalaLkpd(n)), buat("h2", "lembar-judul", JUDUL.lkpd)];
  const tema = buat("p", "lembar-tema");
  tema.append(buat("strong", "", JUDUL.tema), ` ${data.tema}`);
  isi.push(tema, buat("h3", "", JUDUL.petunjuk));
  const ol = buat("ol");
  for (const t of petunjuk) ol.append(buat("li", "", t));
  isi.push(ol, buat("h3", "", JUDUL.kasus));
  for (const t of paragraf) isi.push(buat("p", "lembar-kasus", t));
  isi.push(buat("h3", "", JUDUL.pertanyaan));
  const tanya = buat("ol");
  for (const t of data.pertanyaan) tanya.append(buat("li", "", t));
  isi.push(tanya);
  const kolom = buat("section", "lembar-kolom");
  kolom.append(buat("h3", "", JUDUL.kolom(n)));
  JUDUL.isian.forEach((label, i) => kolom.append(isian(label, i === 2 ? GARIS_ISIAN : 1)));
  data.labelKolom.forEach((label, i) => {
    const bagian = buat("div", "lembar-jawaban");
    bagian.append(buat("p", "lembar-jawaban-label", `${i + 1}. ${label}`), garis(GARIS_JAWABAN));
    kolom.append(bagian);
  });
  isi.push(kolom);
  return isi;
}

async function lembarSoal(denganKunci) {
  const kuis = await ambilData("kuis");
  const isi = [buat("p", "lembar-kepala", JUDUL.kepalaSoal), buat("h2", "lembar-judul", JUDUL.soal)];
  const identitas = buat("div", "lembar-identitas");
  for (const label of JUDUL.isianSoal) identitas.append(isian(label));
  isi.push(identitas, buat("p", "lembar-petunjuk", JUDUL.petunjukSoal));
  const daftar = buat("ol", "lembar-soal");
  for (const b of kuis.butir) {
    const li = buat("li", "lembar-butir");
    li.append(buat("p", "", b.soal));
    const opsi = buat("ol", "lembar-opsi");
    opsi.type = "a";
    for (const [huruf, teks] of Object.entries(b.opsi)) {
      const o = buat("li");
      if (denganKunci && huruf === b.kunci) {
        o.className = "lembar-kunci";
        o.append(buat("strong", "", teks), ikon("ikon-centang"));
      } else {
        o.textContent = teks;
      }
      opsi.append(o);
    }
    li.append(opsi);
    daftar.append(li);
  }
  isi.push(daftar);
  if (denganKunci) {
    const bagian = buat("section", "lembar-kunci-tabel");
    bagian.append(buat("h3", "", JUDUL.kunci));
    const tabel = buat("table", "tabel");
    const kepala = buat("tr");
    const baris = buat("tr");
    kepala.append(buat("th", "", JUDUL.nomor));
    baris.append(buat("th", "", JUDUL.kunciKolom));
    for (const b of kuis.butir) {
      kepala.append(buat("td", "", String(b.no)));
      baris.append(buat("td", "", b.kunci.toUpperCase()));
    }
    kepala.firstChild.scope = "row";
    baris.firstChild.scope = "row";
    const tbody = buat("tbody");
    tbody.append(kepala, baris);
    tabel.append(tbody);
    bagian.append(tabel);
    isi.push(bagian);
  }
  return isi;
}

/** Menyusun lembar ke dalam wadah. jenis: "lkpd-1" … "lkpd-4", "soal", "soal-kunci". */
export async function susunLembar(jenis, wadah) {
  const m = /^lkpd-([1-4])$/.exec(jenis);
  const isi = m ? await lembarLkpd(Number(m[1])) : await lembarSoal(jenis === "soal-kunci");
  wadah.replaceChildren(...isi);
  wadah.dataset.jenis = jenis;
}
