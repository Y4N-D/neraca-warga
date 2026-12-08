/* Neraca Warga · halaman/beranda.js
   Beranda (docs/spek/NW-04.md S6): status stasiun, tombol Mulai/Lanjutkan, progres Ruang Baca,
   dan daftar lencana. Semua teks dinamis diisi JavaScript, sehingga Beranda tanpa JavaScript tetap utuh
   dan teks statis halaman tidak bertambah (AU-12). Kartu Nara dijalankan inti/percakapan.js lewat app.js. */

import * as penyimpanan from "../inti/penyimpanan.js";
import * as progres from "../inti/progres.js";
import { TEKS } from "../inti/teks.js";
import { ikon } from "../inti/ikon.js";
import "../komponen/nw-nara.js";

const IKON_STATUS = { belum: "ikon-putar", sedang: "ikon-jeda", selesai: "ikon-berhasil" };

function perbaruiStatus() {
  for (const kartu of document.querySelectorAll("article[data-stasiun]")) {
    const status = progres.statusStasiun(kartu.dataset.stasiun);
    let p = kartu.querySelector(":scope > .status-stasiun");
    if (!p) {
      p = document.createElement("p");
      p.className = "status-stasiun";
      kartu.append(p);
    }
    p.dataset.status = status;
    p.replaceChildren(ikon(IKON_STATUS[status]), document.createTextNode(TEKS.status[status]));
  }
}

function perbaruiTombolUtama() {
  const tombol = document.querySelector("[data-tombol-utama]");
  if (!tombol) return;
  const terakhir = progres.stasiunTerakhir();
  if (terakhir) {
    tombol.textContent = TEKS.lanjutkan(terakhir.nama);
    tombol.href = terakhir.href;
  } else {
    tombol.textContent = TEKS.mulaiBelajar;
    tombol.href = "mulai.html";
  }
}

function perbaruiRuangBaca() {
  const kartu = document.querySelector("article[data-ruang-baca]");
  if (!kartu) return;
  const n = progres.jumlahRuangBaca();
  let p = kartu.querySelector(":scope > .progres-baca");
  if (!p) {
    p = document.createElement("p");
    p.className = "progres-baca";
    const bilah = document.createElement("progress");
    bilah.max = 4;
    bilah.setAttribute("aria-hidden", "true");
    const teks = document.createElement("span");
    p.append(teks, bilah);
    kartu.append(p);
  }
  p.querySelector("span").textContent = TEKS.ruangBaca(n);
  p.querySelector("progress").value = n;
}

async function perbaruiLencana() {
  const daftar = await progres.lencanaTampil();
  let bagian = document.getElementById("lencana");
  if (!daftar.length) {
    bagian?.remove();
    return;
  }
  if (!bagian) {
    bagian = document.createElement("section");
    bagian.className = "bagian-beranda";
    bagian.id = "lencana";
    bagian.setAttribute("aria-labelledby", "judul-lencana");
    const judul = document.createElement("h2");
    judul.id = "judul-lencana";
    judul.textContent = TEKS.judulLencana;
    const ul = document.createElement("ul");
    ul.className = "daftar-lencana";
    ul.setAttribute("role", "list");
    bagian.append(judul, ul);
    const privasi = document.querySelector('section[aria-labelledby="judul-privasi"]');
    if (privasi) privasi.before(bagian);
    else document.querySelector("main")?.append(bagian);
  }
  const ul = bagian.querySelector(".daftar-lencana");
  ul.replaceChildren(...daftar.map((l) => {
    const li = document.createElement("li");
    const nama = document.createElement("strong");
    nama.textContent = l.nama;
    const syarat = document.createElement("span");
    syarat.textContent = l.syaratTeks ?? "";
    li.append(ikon("ikon-lencana"), nama, syarat);
    return li;
  }));
}

function perbaruiSemua() {
  perbaruiStatus();
  perbaruiTombolUtama();
  perbaruiRuangBaca();
  perbaruiLencana();
}

perbaruiSemua();
document.addEventListener("nw:progres-berubah", perbaruiSemua);
document.addEventListener("nw:lencana", perbaruiLencana);
window.addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  penyimpanan.muatUlang(); // halaman lain bisa saja mengubah progres
  perbaruiSemua();
});
