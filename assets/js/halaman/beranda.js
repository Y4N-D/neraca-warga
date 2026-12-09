/* Neraca Warga · halaman/beranda.js
   Beranda (docs/spek/NW-04.md S6, docs/spek/GT-01.md S5): status stasiun, progres Ruang Baca, daftar lencana,
   dan kartu yang muncul saat digulir. Semua teks dinamis diisi JavaScript, sehingga Beranda tanpa JavaScript
   tetap utuh dan teks statis halaman tidak bertambah (AU-12). Kartu Nara dijalankan inti/percakapan.js lewat
   app.js. Halaman depan (kerumunan, tampilan sambut/materi, panel permainan) ada di halaman/sambut.js. */

import * as penyimpanan from "../inti/penyimpanan.js";
import * as progres from "../inti/progres.js";
import { TEKS } from "../inti/teks.js";
import { ikon } from "../inti/ikon.js";
import "../komponen/nw-nara.js";

/* Halaman depan (GT-01): sambut.js hanya dimuat bila halaman depan tampil, termasuk saat siswa kembali ke sana lewat
   tombol Kembali. Beranda yang dibuka langsung (index.html#materi, tujuan semua tautan Beranda) tidak memerlukannya,
   jadi tidak memuatnya (anggaran JS 04 §13). Aturan alamatnya sama dengan tampilanDariAlamat() di sambut.js. */
function muatSambut() {
  removeEventListener("popstate", ikutiAlamat);
  removeEventListener("hashchange", ikutiAlamat);
  import("./sambut.js").catch((galat) => console.warn(galat));
}

function ikutiAlamat() {
  if (!location.hash) muatSambut(); // #judul (Lewati ke konten utama) tidak mengubah tampilan
}

/* Beranda dibuka langsung ke jangkar di bawah pembuka, misalnya index.html#jalur (tujuan 47 tautan). Peramban sudah
   menggulir ke sana, lalu kartu Nara yang tergambar belakangan menambah tinggi pembuka di HP dan mendorong sasaran ke
   bawah. Penahan gulir bawaan peramban (overflow-anchor, utama.css) biasanya mencegahnya, tetapi tidak selalu: WebKit
   27 mendukungnya, namun di GitHub Actions kadang tidak menahan judul (GT-01 Catatan Bangun 20). Karena itu penjaga ini
   berjalan di semua peramban, juga yang tanpa penahan gulir (misalnya Safari 26 ke bawah; 04 §11). Selama siswa belum
   menyentuh, menggulir, atau menekan tombol (paling lama 5 detik), sasaran dikembalikan ke tempatnya. ResizeObserver
   berjalan sebelum bingkai digambar, jadi lompatannya tidak terlihat. Bila penahan bawaan sudah menahan,
   scrollIntoView() tidak mengubah apa pun. Saat dimuat ulang atau dibuka lewat Kembali/Maju, peramban memulihkan posisi
   gulir siswa sendiri, jadi penjaga tidak dipasang. */
function jagaJangkar() {
  const navigasi = performance.getEntriesByType("navigation")[0];
  if (navigasi && navigasi.type !== "navigate") return;
  let id = location.hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // Kode persen rusak (misalnya #%E0%A4%A): id dipakai apa adanya
  }
  const sasaran = document.getElementById(id);
  const pembuka = document.querySelector(".sambut");
  if (!sasaran || !pembuka || sasaran.contains(pembuka) || pembuka.contains(sasaran)) return;
  const masukan = ["wheel", "touchstart", "pointerdown", "keydown"];
  const pengamat = new ResizeObserver(() => sasaran.scrollIntoView());
  const berhenti = () => {
    pengamat.disconnect();
    for (const jenis of masukan) removeEventListener(jenis, berhenti, true);
  };
  for (const jenis of masukan) addEventListener(jenis, berhenti, { capture: true, passive: true });
  pengamat.observe(pembuka);
  setTimeout(berhenti, 5000);
}

if (!location.hash || location.hash === "#judul") muatSambut();
else {
  document.body.dataset.tampilan = "materi";
  addEventListener("popstate", ikutiAlamat);
  addEventListener("hashchange", ikutiAlamat);
  jagaJangkar();
}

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
  perbaruiRuangBaca();
  perbaruiLencana();
}

/* Kartu Jalur Belajar dan tombol pintas muncul saat digulir (GT-01 S5, revisi YAN di Gerbang 2).
   Kelas .muncul hanya dipasang di sini, hanya bila gerak tidak dikurangi, dan hanya pada kartu yang belum
   terlihat (masih tersembunyi di halaman depan atau berada di bawah layar), sehingga kartu yang sudah tampil
   tidak berkedip. .tampak diberikan sekali, saat kartu melewati 12 % bawah layar; tanpa JavaScript atau
   tanpa IntersectionObserver semua kartu langsung tampil. */
function siapkanMuncul() {
  const kartuMuncul = document.querySelectorAll(".kisi-jalur > li, .kisi-pintas > li");
  if (!("IntersectionObserver" in window) || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
  const pengamatMuncul = new IntersectionObserver((daftar) => {
    for (const entri of daftar) {
      if (!entri.isIntersecting) continue;
      entri.target.classList.add("tampak");
      pengamatMuncul.unobserve(entri.target);
    }
  }, { rootMargin: "0px 0px -12% 0px" });
  // Baca semua letak dulu, baru ubah kelas. Kartu yang sudah terlihat tidak disembunyikan.
  const belumTerlihat = [...kartuMuncul].filter((el) => {
    const kotak = el.getBoundingClientRect();
    return kotak.height === 0 || kotak.top > innerHeight;
  });
  for (const el of belumTerlihat) {
    el.classList.add("muncul");
    pengamatMuncul.observe(el);
  }
}

perbaruiSemua();
siapkanMuncul();
document.addEventListener("nw:progres-berubah", perbaruiSemua);
document.addEventListener("nw:lencana", perbaruiLencana);
window.addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  penyimpanan.muatUlang(); // halaman lain bisa saja mengubah progres
  perbaruiSemua();
});
