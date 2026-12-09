/* Neraca Warga · halaman/sambut.js
   Halaman depan dan pembuka Beranda dalam satu index.html (docs/spek/GT-01.md R5, S2, S8, S13.4). Dimuat beranda.js
   hanya bila halaman depan tampil; Beranda yang dibuka langsung tidak memuatnya (anggaran JS 04 §13).
   - Dua tampilan: body[data-tampilan="sambut"|"materi"]. "Masuk ke materi" menambah riwayat #materi, memakai
     View Transitions bila ada (cadangan @starting-style lewat data-beralih), lalu memfokuskan judul.
     Tombol Kembali peramban kembali ke halaman depan.
   - Kerumunan warga dibuat setelah halaman selesai dimuat, dari assets/gambar/kerumunan.svg yang diambil sekali.
     Langkah dan perjalanan memakai animasi CSS; skrip hanya mengisi variabel CSS lewat style.setProperty.
   - Satu urutan: Nara, busur, balon hak (PS-1 s.d. PS-7), berbalik ke kewajiban, Nara seimbang (9 detik).
     Skrip hanya bekerja di awal urutan dan di akhirnya (animationend); tidak ada perulangan requestAnimationFrame.
   - Gerak berhenti karena tombol jeda, tab tersembunyi, atau panggung di luar layar. Gerak dikurangi: gambar diam.
   - Panel permainan memakai Popover deklaratif; skrip hanya memuat polifil dan mengembalikan fokus di jalur polifil.
   Tanpa JavaScript, CSS (:target) yang menentukan tampilan dan panggung kosong. Tidak ada data yang disimpan. */

import { TEKS } from "../inti/teks.js";
import { ikon } from "../inti/ikon.js";
import { ambilData } from "../inti/data.js";
import { siapkanPopover } from "../inti/polifil.js";

const NS = "http://www.w3.org/2000/svg";
const judul = document.getElementById("judul");
const panggung = document.querySelector("[data-panggung]");
const sambut = panggung?.closest(".sambut");
const tombolGerak = document.querySelector("[data-tombol-gerak]");
const gerakKurang = matchMedia("(prefers-reduced-motion: reduce)");

/* ------------------------------ Tampilan sambut dan materi ------------------------------ */

/** Alamat tanpa jangkar (atau #judul dari "Lewati ke konten utama") = halaman depan; jangkar lain = Beranda. */
const tampilanDariAlamat = () => (location.hash && location.hash !== "#judul" ? "materi" : "sambut");

let tampilanKini = tampilanDariAlamat();
let pewaktuBeralih = 0;

/** Elemen tujuan jangkar selain #materi (misalnya #jalur), agar tetap dituju setelah Beranda tampil. */
function sasaranJangkar() {
  let id = location.hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // Kode persen rusak (misalnya #%E0%A4%A): id dipakai apa adanya
  }
  return id && id !== "materi" ? document.getElementById(id) : null;
}

/** Minta app.js memuat mesin percakapan Beranda sekarang (di halaman depan mesin itu ditunda, anggaran JS 04 §13). */
const siapkanBeranda = () => document.dispatchEvent(new Event("nw:siapkan-beranda"));

function gantiTampilan(tujuan, { dorong = false, fokus = false } = {}) {
  // popstate dan hashchange sama-sama terpicu saat Kembali: yang kedua tidak melakukan apa-apa (S13.4 butir 7)
  if (tujuan === tampilanKini) return;
  tampilanKini = tujuan;
  if (tujuan === "materi") siapkanBeranda();
  if (dorong) history.pushState(null, "", tujuan === "materi" ? "#materi" : location.pathname + location.search);

  const akar = document.documentElement;
  clearTimeout(pewaktuBeralih);
  delete akar.dataset.beralih;

  const terapkan = () => {
    document.body.dataset.tampilan = tujuan;
    if (tujuan === "materi") {
      hentikanUrutan();
      tutupPanel();
    }
    const jangkar = tujuan === "materi" ? sasaranJangkar() : null;
    if (jangkar) jangkar.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  };
  const fokuskan = () => {
    if (fokus) judul.focus({ preventScroll: true });
  };

  if (document.startViewTransition && !gerakKurang.matches) {
    // finished juga selesai bila transisi dilewati; fokus tetap dipindah
    document.startViewTransition(terapkan).finished.then(fokuskan, fokuskan);
  } else {
    // Cadangan tanpa View Transitions: @starting-style hanya saat masuk ke Beranda, bukan saat halaman dimuat
    if (tujuan === "materi" && !gerakKurang.matches) {
      akar.dataset.beralih = "";
      pewaktuBeralih = setTimeout(() => delete akar.dataset.beralih, 700);
    }
    terapkan();
    fokuskan();
  }
  if (tujuan === "sambut") jadwalkanUrutan(900);
}

function siapkanTampilan() {
  document.body.dataset.tampilan = tampilanKini;

  const masuk = document.querySelector("[data-masuk]");
  // Siswa mengarah ke tombol: mesin percakapan mulai dimuat, sehingga kartu Nara sudah siap saat Beranda tampil
  for (const jenis of ["pointerenter", "pointerdown", "focus"]) masuk?.addEventListener(jenis, siapkanBeranda, { once: true });
  masuk?.addEventListener("click", (peristiwa) => {
    // Klik dengan tombol pengubah (tab baru) tetap ditangani peramban
    if (peristiwa.button !== 0 || peristiwa.metaKey || peristiwa.ctrlKey || peristiwa.shiftKey || peristiwa.altKey) return;
    peristiwa.preventDefault();
    gantiTampilan("materi", { dorong: true, fokus: true });
  });

  const ikutiAlamat = () => {
    if (location.hash === "#judul") return; // "Lewati ke konten utama" tidak mengubah tampilan
    gantiTampilan(tampilanDariAlamat());
  };
  addEventListener("popstate", ikutiAlamat);
  addEventListener("hashchange", ikutiAlamat);
}

/* ------------------------------ Kerumunan ------------------------------ */

/** Pengacak berbenih: ?benih=angka membuat kerumunan sama setiap kali (untuk uji). */
function pengacak(benih) {
  return () => {
    benih = (benih + 0x6d2b79f5) | 0;
    let t = Math.imul(benih ^ (benih >>> 15), 1 | benih);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const benihAlamat = Number.parseInt(new URLSearchParams(location.search).get("benih") ?? "", 10);
const acak = pengacak(Number.isFinite(benihAlamat) ? benihAlamat : (Math.random() * 1e9) | 0);
const antara = (a, b) => a + (b - a) * acak();
const lerp = (a, b, t) => a + (b - a) * t;

/* Letak kepala di dalam kotak SVG tiap tokoh (pecahan lebar dan tinggi): pusat x, puncak kepala y */
const KEPALA = { "kursi-roda": [0.518, 0.104], bawaan: [0.5, 0.093] };
const URUTAN_TOKOH = ["siswa", "siswi", "guru", "petani", "nakes", "lansia", "kursi-roda", "ibu",
  "siswa", "siswi", "petani", "guru", "ibu", "nakes", "siswa", "siswi"];

let sumber = null; // { tokoh: Map<nama, SVGSVGElement>, pasangan: [{ id, hak, kewajiban }] }
let orang = [];
let urutanKe = 0;
let urutanAktif = null;
let pewaktu = 0;
let menunggu = false;
let ukuranTerakhir = null; // [lebar, tinggi] panggung saat terakhir disusun
const alasanDiam = new Set(); // "pengguna", "tersembunyi", "luar-layar"

async function muatSumber() {
  const [teksSvg, data] = await Promise.all([
    fetch(new URL("../../gambar/kerumunan.svg", import.meta.url)).then((jawaban) => {
      if (!jawaban.ok) throw new Error(`Gambar kerumunan tidak dapat dimuat (status ${jawaban.status}).`);
      return jawaban.text();
    }),
    ambilData("pasangan"),
  ]);
  const dok = new DOMParser().parseFromString(teksSvg, "image/svg+xml");
  const tokoh = new Map([...dok.querySelectorAll("svg[data-tokoh]")].map((svg) => [svg.dataset.tokoh, svg]));
  const pasangan = (data.pasangan ?? []).filter((p) => p.hak && p.kewajiban);
  if (URUTAN_TOKOH.some((nama) => !tokoh.has(nama)) || pasangan.length < 2) throw new Error("Isi kerumunan atau pasangan tidak lengkap.");
  return { tokoh, pasangan };
}

function buatElemen(nama, kelas) {
  const el = document.createElement(nama);
  el.className = kelas;
  return el;
}

function susunPanggung() {
  panggung.replaceChildren();
  orang = [];
  const statis = gerakKurang.matches;
  panggung.toggleAttribute("data-diam-statis", statis);
  const W = panggung.clientWidth;
  const H = panggung.clientHeight;
  const jumlah = W < 480 ? 7 : W < 900 ? 11 : 16;
  // Di layar sempit tinggi warga juga dibatasi lebar, agar ada ruang untuk Nara dan balon di atas kepala
  const tinggiDekat = Math.min(250, Math.max(120, Math.min(H * 0.62, W * 0.48)));

  const kerumunan = buatElemen("div", "kerumunan");
  for (let i = 0; i < jumlah; i++) {
    const nama = URUTAN_TOKOH[i % URUTAN_TOKOH.length];
    const asal = sumber.tokoh.get(nama);
    const d = statis ? lerp(0.25, 1, ((i * 7) % jumlah) / (jumlah - 1)) : acak(); // kedalaman: 1 = paling depan
    const kotak = asal.viewBox.baseVal;
    const tinggi = tinggiDekat * lerp(0.56, 1, d) * (nama === "kursi-roda" ? 0.92 : 1);
    const lebar = (tinggi * kotak.width) / kotak.height;
    const kecepatan = lerp(0.72, 1, d) * antara(26, 52); // px per detik
    const durasi = (W + lebar * 2) / kecepatan;

    const el = buatElemen("div", `orang kulit-${1 + ((i * 3 + (nama === "petani" ? 3 : 0)) % 4)}`);
    el.dataset.tokoh = nama;
    el.dataset.arah = statis ? (i % 2 ? "kiri" : "kanan") : acak() < 0.5 ? "kiri" : "kanan";
    el.style.setProperty("--lebar", `${lebar.toFixed(1)}px`);
    el.style.setProperty("--dasar", `${(lerp(0.2, 0.01, d) * H).toFixed(1)}px`);
    el.style.setProperty("--pudar", lerp(0.5, 1, d).toFixed(2));
    el.style.setProperty("--lapis", String(Math.round(d * 100)));
    el.style.setProperty("--durasi-jalan", `${durasi.toFixed(2)}s`);
    el.style.setProperty("--tunda", `${(-acak() * durasi).toFixed(2)}s`);
    el.style.setProperty("--langkah", `${Math.round(antara(500, 640))}ms`);
    el.style.setProperty("--fase", `${(-acak()).toFixed(2)}s`);
    if (statis) el.style.setProperty("--x", `${(((i + 0.5) / jumlah) * W - lebar / 2 + antara(-18, 18)).toFixed(1)}px`);

    const langkah = buatElemen("div", "orang-langkah");
    const goyang = buatElemen("div", "orang-goyang");
    goyang.append(document.importNode(asal, true));
    const lencana = buatElemen("span", "orang-lencana");
    lencana.append(ikon("ikon-neraca"));
    langkah.append(goyang, lencana);
    el.append(langkah);
    kerumunan.append(el);
    orang.push({ el, d, nama });
  }

  const mercu = buatElemen("div", "mercu");
  const nara = document.createElement("nw-nara");
  nara.setAttribute("pose", "menyapa");
  nara.setAttribute("ukuran", "kecil");
  mercu.append(nara);

  const busur = document.createElementNS(NS, "svg");
  busur.setAttribute("class", "busur");
  busur.append(document.createElementNS(NS, "path"));

  const titik = [];
  for (const sisi of ["hak", "kewajiban"]) {
    const poros = buatElemen("div", `titik-poros titik-${sisi}`);
    poros.append(buatElemen("span", "titik"));
    titik.push(poros);
  }

  const balon = buatElemen("div", "balon");
  const kartu = buatElemen("div", "balon-kartu");
  for (const [sisi, label] of [["hak", TEKS.hak], ["kewajiban", TEKS.kewajiban]]) {
    const muka = buatElemen("div", `balon-sisi sisi-${sisi}`);
    const cip = buatElemen("span", "balon-cip");
    cip.append(ikon(`ikon-${sisi}`), document.createTextNode(label));
    muka.append(cip, buatElemen("span", "balon-isi"));
    kartu.append(muka);
  }
  balon.append(kartu, buatElemen("span", "balon-ekor"));

  panggung.append(kerumunan, busur, ...titik, mercu, balon);
  ukuranTerakhir = [W, H];
  if (statis) requestAnimationFrame(() => requestAnimationFrame(gambarDiam));
}

/** Lingkaran yang melalui dua titik dengan lengkung tertentu: untuk busur dan titik yang berputar. */
function hitungBusur([x0, y0], [x1, y1]) {
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;
  const L = Math.hypot(x1 - x0, y1 - y0);
  let nx = -(y1 - y0) / L;
  let ny = (x1 - x0) / L;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const s = Math.max(24, L * 0.2);
  const R = (L * L) / 4 / (2 * s) + s / 2;
  const cx = mx - nx * (R - s);
  const cy = my - ny * (R - s);
  const a0 = (Math.atan2(y0 - cy, x0 - cx) * 180) / Math.PI;
  let beda = (Math.atan2(y1 - cy, x1 - cx) * 180) / Math.PI - a0;
  if (beda > 180) beda -= 360;
  if (beda < -180) beda += 360;
  const d = `M${x0.toFixed(1)} ${y0.toFixed(1)}A${R.toFixed(1)} ${R.toFixed(1)} 0 0 ${beda > 0 ? 1 : 0} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  return { cx, cy, R, a0, a1: a0 + beda, d };
}

function titikNara() {
  const p = panggung.getBoundingClientRect();
  const n = panggung.querySelector(".mercu").getBoundingClientRect();
  return [n.left - p.left + n.width / 2, n.top - p.top + n.height * 0.3];
}

function titikKepala(o) {
  const p = panggung.getBoundingClientRect();
  const s = o.el.querySelector("svg").getBoundingClientRect();
  const [fx, fy] = KEPALA[o.nama] ?? KEPALA.bawaan;
  return [s.left - p.left + s.width * fx, s.top - p.top + s.height * fy];
}

function siapkanUrutan(o, pasangan) {
  const balon = panggung.querySelector(".balon");
  balon.querySelector(".sisi-hak .balon-isi").textContent = pasangan.hak;
  balon.querySelector(".sisi-kewajiban .balon-isi").textContent = pasangan.kewajiban;

  const W = panggung.clientWidth;
  const [hx, hy] = titikKepala(o);
  const b = hitungBusur(titikNara(), [hx, hy - 6]);
  panggung.querySelector(".busur path").setAttribute("d", b.d);
  for (const t of panggung.querySelectorAll(".titik-poros")) {
    t.style.setProperty("--cx", `${b.cx.toFixed(1)}px`);
    t.style.setProperty("--cy", `${b.cy.toFixed(1)}px`);
    t.style.setProperty("--r", `${b.R.toFixed(1)}px`);
    t.style.setProperty("--a0", `${b.a0.toFixed(2)}deg`);
    t.style.setProperty("--a1", `${b.a1.toFixed(2)}deg`);
  }

  // Ukur balon (ukuran tidak terpengaruh scale) agar letaknya tidak keluar panggung
  balon.style.setProperty("--bx", "0px");
  balon.style.setProperty("--by", "0px");
  const lebarBalon = balon.offsetWidth;
  const tinggiBalon = balon.offsetHeight;
  const kiri = Math.min(Math.max(8, hx - lebarBalon / 2), W - lebarBalon - 8);
  balon.style.setProperty("--bx", `${(kiri + lebarBalon / 2).toFixed(1)}px`);
  balon.style.setProperty("--by", `${Math.max(tinggiBalon + 6, hy - 14).toFixed(1)}px`);
  balon.style.setProperty("--ekor-x", `${Math.min(Math.max(16, hx - kiri), lebarBalon - 16).toFixed(1)}px`);
}

/** Warga di depan, cukup jauh dari Nara dan dari tepi, yang belum berlencana. */
function pilihOrang() {
  const W = panggung.clientWidth;
  const p = panggung.getBoundingClientRect();
  const calon = orang.filter((o) => {
    if (o.d < 0.4 || o.el.hasAttribute("data-seimbang")) return false;
    const s = o.el.getBoundingClientRect();
    const x = s.left - p.left + s.width / 2;
    return x > W * 0.14 && x < W * 0.86 && Math.abs(x - W / 2) > Math.max(70, W * 0.1);
  });
  if (!calon.length) {
    for (const o of orang) o.el.removeAttribute("data-seimbang");
    return null;
  }
  return calon[(acak() * calon.length) | 0];
}

function mulaiUrutan() {
  pewaktu = 0;
  if (!sumber || !orang.length || gerakKurang.matches || tampilanKini === "materi") return;
  if (alasanDiam.size) {
    menunggu = true;
    return;
  }
  const o = pilihOrang();
  if (!o) {
    jadwalkanUrutan(400);
    return;
  }
  const pasangan = sumber.pasangan[urutanKe++ % sumber.pasangan.length];
  o.el.classList.add("berhenti");
  o.el.style.setProperty("--lapis", "200");
  o.el.style.setProperty("--pudar", "1");
  siapkanUrutan(o, pasangan);
  urutanAktif = o;
  sambut.removeAttribute("data-urutan");
  void sambut.offsetWidth; // mulai ulang animasi urutan
  sambut.setAttribute("data-urutan", pasangan.id);
}

function lepaskanWarga(o, { seimbang }) {
  o.el.classList.remove("berhenti");
  o.el.style.setProperty("--lapis", String(Math.round(o.d * 100)));
  o.el.style.setProperty("--pudar", lerp(0.5, 1, o.d).toFixed(2));
  if (seimbang) o.el.toggleAttribute("data-seimbang", true);
}

function selesaiUrutan() {
  const o = urutanAktif;
  urutanAktif = null;
  sambut.removeAttribute("data-urutan");
  if (o) lepaskanWarga(o, { seimbang: true });
  jadwalkanUrutan(1400);
}

function hentikanUrutan() {
  clearTimeout(pewaktu);
  pewaktu = 0;
  if (urutanAktif) lepaskanWarga(urutanAktif, { seimbang: false });
  urutanAktif = null;
  sambut.removeAttribute("data-urutan");
}

function jadwalkanUrutan(ms) {
  clearTimeout(pewaktu);
  pewaktu = setTimeout(mulaiUrutan, ms);
}

/* animationend dan animationcancel menggelembung dari banyak animasi: hanya balon urutan yang dihitung */
const animasiBalon = (peristiwa) =>
  peristiwa.animationName === "urutan-balon" && peristiwa.target instanceof Element && peristiwa.target.matches(".balon");

/** Gambar diam untuk gerak dikurangi: satu warga di depan dengan balon hak dan kewajiban sekaligus (PS-2). */
function gambarDiam() {
  if (!orang.length) return;
  const W = panggung.clientWidth;
  const kiri = panggung.getBoundingClientRect().left;
  const semuaWarga = orang.map((o) => {
    const s = o.el.getBoundingClientRect();
    return { o, x: s.left - kiri + s.width / 2 };
  });
  const diTengah = semuaWarga.filter(({ x }) => x > W * 0.12 && x < W * 0.88);
  // Sepertiga terdepan (paling besar), lalu yang paling dekat 70 % lebar panggung
  const calon = (diTengah.length ? diTengah : semuaWarga)
    .sort((a, b) => b.o.d - a.o.d)
    .slice(0, Math.max(2, Math.ceil(orang.length / 3)))
    .sort((a, b) => Math.abs(a.x - W * 0.7) - Math.abs(b.x - W * 0.7));
  siapkanUrutan(calon[0].o, sumber.pasangan.find((p) => p.id === "PS-2") ?? sumber.pasangan[0]);
}

/** Susun ulang bila panggung baru terlihat atau ukurannya berubah cukup jauh (bukan karena bilah alamat HP). */
function susunBilaPerlu(tunda) {
  if (!sumber) return;
  const W = panggung.clientWidth;
  const H = panggung.clientHeight;
  if (!W || !H) return;
  if (ukuranTerakhir && Math.abs(W - ukuranTerakhir[0]) < 1 && Math.abs(H - ukuranTerakhir[1]) < 48) return;
  hentikanUrutan();
  susunPanggung();
  if (!gerakKurang.matches) jadwalkanUrutan(tunda);
}

/* ------------------------------ Jeda: tombol, tab tersembunyi, panggung di luar layar ------------------------------ */

function perbaruiDiam() {
  sambut.toggleAttribute("data-diam", alasanDiam.size > 0);
  if (!alasanDiam.size && menunggu) {
    menunggu = false;
    jadwalkanUrutan(600);
  }
}

function perbaruiTombol() {
  const dijeda = alasanDiam.has("pengguna");
  tombolGerak.querySelector("svg")?.replaceWith(ikon(dijeda ? "ikon-putar" : "ikon-jeda"));
  tombolGerak.querySelector("span").textContent = dijeda ? TEKS.lanjutkanGerakan : TEKS.jedaGerakan;
}

function siapkanJeda() {
  // Label berganti tanpa aria-pressed; pilihan jeda tidak disimpan (R5.4, S13.4 butir 9)
  tombolGerak.addEventListener("click", () => {
    if (alasanDiam.has("pengguna")) alasanDiam.delete("pengguna");
    else alasanDiam.add("pengguna");
    perbaruiTombol();
    perbaruiDiam();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) alasanDiam.add("tersembunyi");
    else alasanDiam.delete("tersembunyi");
    perbaruiDiam();
  });

  // rootMargin 200px: gerak sudah lanjut sesaat sebelum panggung terlihat (MWG efficient-background-processing)
  new IntersectionObserver(([entri]) => {
    if (entri.isIntersecting) alasanDiam.delete("luar-layar");
    else alasanDiam.add("luar-layar");
    perbaruiDiam();
  }, { rootMargin: "200px" }).observe(panggung);

  panggung.addEventListener("animationend", (peristiwa) => {
    if (animasiBalon(peristiwa) && urutanAktif) selesaiUrutan();
  });
  // Urutan batal karena panggung disembunyikan: lepaskan warga yang berhenti; urutan dimulai lagi saat halaman depan tampil
  panggung.addEventListener("animationcancel", (peristiwa) => {
    if (animasiBalon(peristiwa) && urutanAktif && sambut.hasAttribute("data-urutan")) hentikanUrutan();
  });
}

async function mulaiKerumunan() {
  try {
    sumber ??= await muatSumber();
  } catch (galat) {
    console.warn("Kerumunan halaman depan tidak dapat dimuat.", galat);
    return;
  }
  tombolGerak.hidden = gerakKurang.matches;
  susunBilaPerlu(1100);

  let tundaUkur = 0;
  new ResizeObserver(() => {
    clearTimeout(tundaUkur);
    tundaUkur = setTimeout(() => susunBilaPerlu(900), 250);
  }).observe(panggung);

  gerakKurang.addEventListener("change", () => {
    tombolGerak.hidden = gerakKurang.matches;
    ukuranTerakhir = null;
    susunBilaPerlu(900);
  });
}

/* ------------------------------ Panel permainan ------------------------------ */

/** Panel berada di dalam bagian halaman depan: ditutup bila Beranda tampil saat panel masih terbuka (misalnya lewat Maju). */
function tutupPanel() {
  try {
    document.getElementById("panel-permainan")?.hidePopover?.();
  } catch {
    // Panel sudah tertutup; peramban lama melempar galat untuk hidePopover() pada panel tertutup
  }
}

function siapkanPanel() {
  const panel = document.getElementById("panel-permainan");
  const pemicu = document.querySelector('[popovertarget="panel-permainan"]:not([popovertargetaction])');
  if (!panel || !pemicu) return;
  const popoverBawaan = Object.hasOwn(HTMLElement.prototype, "popover");
  siapkanPopover();
  // Popover bawaan mengembalikan fokus ke pemicu; jalur polifil diberi bantuan kecil (S13.4 butir 10)
  if (popoverBawaan) return;
  panel.addEventListener("toggle", (peristiwa) => {
    if (peristiwa.newState !== "closed") return;
    const aktif = document.activeElement;
    if (!aktif || aktif === document.body || panel.contains(aktif)) pemicu.focus();
  });
}

/* ------------------------------ Mulai ------------------------------ */

if (judul && panggung && sambut && tombolGerak) {
  // beranda.js memuat modul ini terlambat bila Beranda dibuka langsung lalu siswa kembali ke halaman depan:
  // halaman depan lalu mulai dari atas, seperti saat berpindah lewat gantiTampilan()
  const dariMateri = document.body.dataset.tampilan === "materi" && tampilanKini === "sambut";
  siapkanTampilan();
  if (dariMateri) window.scrollTo({ top: 0, behavior: "instant" });
  siapkanJeda();
  siapkanPanel();
  // Kerumunan bukan isi utama: dimuat setelah halaman selesai dimuat (R5.3)
  if (document.readyState === "complete") mulaiKerumunan();
  else addEventListener("load", () => mulaiKerumunan(), { once: true });
}
