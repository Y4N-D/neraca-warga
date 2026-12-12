/* Neraca Warga · app.js
   Dijalankan di setiap halaman. NW-01: menu laci (MWG navigation-drawer) dan sakelar tema
   (MWG dark-mode-toggle). NW-04: Hapus data, pita pesan, progres, lencana, dan pemuat mesin
   percakapan (dimuat dinamis hanya bila <body data-percakapan>; di halaman depan index.html baru saat Beranda
   akan tampil, GT-01). NW-05: istilah bertitik dan tombol
   Tandai sudah dibaca (dimuat dinamis bila ada di halaman). GT-03: efek muncul pita pola C (dimuat dinamis bila
   ada [data-muncul]). Fitur global lain ditambahkan
   oleh fitur pemiliknya (04 §6.1). */

import * as penyimpanan from "./inti/penyimpanan.js";
import * as progres from "./inti/progres.js";
import { TEKS } from "./inti/teks.js";
import { tampilkanPita } from "./inti/pita.js";

const WARNA_BILAH = { terang: "#FBF8F3", gelap: "#0F1720" };
const ISI_SKEMA = { otomatis: "light dark", terang: "light", gelap: "dark" };

/* ------------------------------ Tema ------------------------------ */

function terapkanTema(tema) {
  const pilihan = Object.hasOwn(ISI_SKEMA, tema) ? tema : "otomatis";
  const skema = document.querySelector('meta[name="color-scheme"]');
  if (skema) skema.content = ISI_SKEMA[pilihan];
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    if (pilihan === "otomatis") {
      const media = meta.getAttribute("media") ?? "";
      meta.content = media.includes("dark") ? WARNA_BILAH.gelap : WARNA_BILAH.terang;
    } else {
      meta.content = WARNA_BILAH[pilihan];
    }
  }
  for (const radio of document.querySelectorAll('input[name="tema"]')) {
    radio.checked = radio.value === pilihan;
  }
}

function siapkanTema() {
  terapkanTema(penyimpanan.baca("pengaturan.tema", "otomatis"));

  document.addEventListener("change", (peristiwa) => {
    const radio = peristiwa.target;
    if (!(radio instanceof HTMLInputElement) || radio.name !== "tema") return;
    terapkanTema(radio.value);
    penyimpanan.tulis("pengaturan.tema", radio.value);
  });

  // Pilihan tema dari tab lain (MWG dark-mode-toggle: sinkron lewat peristiwa storage).
  window.addEventListener("storage", (peristiwa) => {
    if (peristiwa.key !== null && peristiwa.key !== penyimpanan.KUNCI) return;
    // Data dihapus dari tab lain: perubahan tertunda di tab ini ikut dibuang.
    penyimpanan.muatUlang({ pertahankanTertunda: peristiwa.newValue !== null });
    terapkanTema(penyimpanan.baca("pengaturan.tema", "otomatis"));
  });
}

/* ------------------------------ Menu laci ------------------------------ */

function siapkanLaci() {
  const laci = document.getElementById("laci");
  const tombolBuka = document.querySelector('.tombol-menu[aria-controls="laci"]');
  if (!(laci instanceof HTMLDialogElement) || !tombolBuka) return;

  const gulir = laci.querySelector(".laci-gulir");
  const lembar = laci.querySelector(".laci-lembar");
  const tombolTutup = laci.querySelector(".laci-tutup");
  if (!gulir || !lembar || !tombolTutup) return;

  const posisiTerbuka = () => gulir.scrollWidth - gulir.clientWidth;
  let bingkaiBuka = 0;
  let pewaktuTutup = 0;
  // Selama lembar masih bergeser masuk, rasio 0 dari pengamat bukan tanda laci ditutup.
  let membuka = false;

  function buka() {
    if (laci.open) return;
    clearTimeout(pewaktuTutup);
    terapkanTema(penyimpanan.baca("pengaturan.tema", "otomatis"));
    membuka = true;
    laci.showModal();
    // autofocus pada Tutup bisa menggeser penggulir; kembalikan ke posisi tertutup
    // lalu geser masuk pada bingkai berikutnya agar gerak masuknya terlihat.
    gulir.scrollTo({ left: 0, behavior: "instant" });
    bingkaiBuka = requestAnimationFrame(() => {
      bingkaiBuka = 0;
      gulir.scrollTo({ left: posisiTerbuka(), behavior: "auto" });
    });
  }

  function tutup() {
    if (!laci.open) return;
    membuka = false;
    if (bingkaiBuka) {
      cancelAnimationFrame(bingkaiBuka);
      bingkaiBuka = 0;
    }
    // Lembar belum sempat bergeser masuk: tidak ada gerak keluar yang perlu ditunggu.
    if (gulir.scrollLeft <= 1) {
      laci.close();
      return;
    }
    // Jangan close() di sini: pengamat di bawah menutup dialog setelah lembar keluar layar.
    gulir.scrollTo({ left: 0, behavior: "auto" });
    // Pengaman: bila gulir keluar terhenti (misalnya bertabrakan dengan gulir masuk yang
    // masih berjalan), dialog tetap ditutup agar halaman tidak terkunci.
    clearTimeout(pewaktuTutup);
    pewaktuTutup = setTimeout(() => {
      if (laci.open) laci.close();
    }, 900);
  }

  function tutupSeketika() {
    if (laci.open) laci.close();
  }

  const ambang = () => 1 / Math.max(window.innerWidth, 1);
  const pengamat = new IntersectionObserver((entri) => {
    if (!laci.open) return;
    const terakhir = entri.at(-1);
    if (terakhir.intersectionRatio < ambang()) {
      if (!membuka) laci.close();
      return;
    }
    membuka = false; // lembar sudah terlihat; geser keluar berikutnya berarti menutup
    if (terakhir.intersectionRatio >= 0.99) tombolBuka.setAttribute("aria-expanded", "true");
  }, { root: laci, threshold: [ambang(), 0.99, 1] });
  pengamat.observe(lembar);

  laci.addEventListener("close", () => {
    membuka = false;
    clearTimeout(pewaktuTutup);
    tombolBuka.setAttribute("aria-expanded", "false");
    gulir.scrollTo({ left: 0, behavior: "instant" });
  });

  tombolBuka.addEventListener("click", buka);
  tombolTutup.addEventListener("click", tutup);

  // Ketuk area redup di luar lembar. Bukan closedby="any": dialog memenuhi layar (MWG).
  laci.addEventListener("click", (peristiwa) => {
    if (!lembar.contains(peristiwa.target)) tutup();
  });

  // Esc: geser keluar bila bisa dibatalkan; bila tidak, peramban menutup langsung.
  laci.addEventListener("cancel", (peristiwa) => {
    if (peristiwa.cancelable) {
      peristiwa.preventDefault();
      tutup();
    }
  });

  // Tautan berjangkar ke halaman yang sama: tutup seketika agar peramban bisa menggulir ke jangkar.
  lembar.addEventListener("click", (peristiwa) => {
    const tautan = peristiwa.target instanceof Element ? peristiwa.target.closest("a[href]") : null;
    if (!tautan) return;
    const tujuan = new URL(tautan.href, location.href);
    if (tujuan.hash && tujuan.pathname === location.pathname) tutupSeketika();
  });

  // Cadangan redup latar tanpa scroll-driven animations (MWG navigation-drawer).
  if (!CSS.supports("animation-timeline: scroll()")) {
    gulir.addEventListener("scroll", () => {
      const lebar = lembar.offsetWidth || 1;
      const rasio = Math.min(1, Math.max(0, gulir.scrollLeft / lebar));
      laci.style.setProperty("--laci-redup", String(rasio));
    }, { passive: true });
  }
}

/* ------------------------------ Hapus data (NW-04 S2.4, S9) ------------------------------ */

function siapkanHapusData() {
  const dialog = document.getElementById("dialog-hapus");
  if (!(dialog instanceof HTMLDialogElement)) return;
  // closedby="any" hanya sebagai peningkatan (html-validate belum mengenal atributnya).
  if ("closedBy" in HTMLDialogElement.prototype) dialog.setAttribute("closedby", "any");

  document.addEventListener("click", (peristiwa) => {
    const tombol = peristiwa.target instanceof Element ? peristiwa.target.closest("[data-hapus-data]") : null;
    if (!tombol || dialog.open) return;
    dialog.showModal();
  });

  dialog.addEventListener("close", () => {
    const nilai = dialog.returnValue;
    dialog.returnValue = "";
    if (nilai !== "hapus") return;
    penyimpanan.hapusSemua();
    const alamat = new URL(location.href);
    alamat.searchParams.set("dihapus", "1");
    location.replace(alamat.href);
  });
}

/** @returns {boolean} true bila halaman ini dimuat ulang setelah data dihapus */
function periksaTandaDihapus() {
  const alamat = new URL(location.href);
  if (alamat.searchParams.get("dihapus") !== "1") return false;
  alamat.searchParams.delete("dihapus");
  history.replaceState(history.state, "", alamat.href);
  tampilkanPita("dihapus", TEKS.dihapus, { ikon: "ikon-berhasil" });
  return true;
}

/* ------------------------------ Progres, lencana, percakapan (NW-04) ------------------------------ */

function siapkanProgres({ baruDihapus = false } = {}) {
  progres.mulaiProgres();
  // Tepat setelah data dihapus, kunjungan halaman ini tidak langsung dicatat lagi (UJ-G5).
  if (!baruDihapus) progres.tandaiKunjungan();
  document.addEventListener("nw:lencana", (peristiwa) => {
    const lencana = peristiwa.detail?.lencana;
    // Modul notifikasi dimuat saat lencana pertama datang (anggaran JS 04 §13; docs/spek/NW-06.md S9)
    if (lencana && progres.bolehTampil(lencana)) {
      import("./inti/notifikasi.js").then((m) => m.notifikasiLencana(lencana)).catch((galat) => console.warn(galat));
    }
  });
}

/** Halaman depan index.html (GT-01): Beranda belum tampil. Aturan alamatnya sama dengan tampilanDariAlamat() di sambut.js. */
function berandaBelumTampil() {
  return document.body.dataset.halaman === "beranda" && !(location.hash && location.hash !== "#judul");
}

function siapkanPercakapan() {
  if (!document.body.dataset.percakapan) return;
  let dimuat = false;
  const muat = () => {
    if (dimuat) return;
    dimuat = true;
    removeEventListener("hashchange", ikutiAlamat);
    document.removeEventListener("nw:siapkan-beranda", muat);
    import("./inti/percakapan.js")
      .then((modul) => modul.mulaiPercakapan())
      .catch((galat) => {
        console.warn(galat);
        for (const el of document.querySelectorAll("[data-potongan][hidden]")) el.removeAttribute("hidden");
        document.documentElement.setAttribute("data-percakapan-gagal", ""); // NW-06 S5.5
      });
  };
  const ikutiAlamat = () => {
    if (!berandaBelumTampil()) muat();
  };
  if (!berandaBelumTampil()) {
    muat();
    return;
  }
  // Di halaman depan mesin baru dimuat saat Beranda akan tampil: siswa mengarah ke atau menekan "Masuk ke materi"
  // (sambut.js memancarkan nw:siapkan-beranda) atau alamat berpindah ke Beranda. Kartu yang sudah digambar sebelum
  // Beranda tampil tetap tersembunyi dan tidak memindahkan fokus (GT-01 S9). Anggaran JS 04 §13.
  addEventListener("hashchange", ikutiAlamat);
  document.addEventListener("nw:siapkan-beranda", muat);
}

/* ------------------------------ Ruang Baca (NW-05) ------------------------------ */

/** Modul dimuat hanya di halaman yang membutuhkannya (anggaran JS 04 §13). */
function siapkanRuangBaca() {
  if (document.querySelector("span[data-istilah]:not(nw-lkpd *)")) import("./inti/istilah.js").catch((galat) => console.warn(galat));
  if (document.querySelector("[data-tandai-dibaca]")) import("./inti/baca.js").catch((galat) => console.warn(galat));
}

// Pendengar gagal-simpan dipasang SEBELUM pembacaan penyimpanan pertama (S9.3).
window.addEventListener("nw:penyimpanan-gagal", () => {
  tampilkanPita("penyimpanan", TEKS.gagalSimpan, { ikon: "ikon-peringatan" });
}, { once: true });

siapkanTema();
siapkanLaci();
siapkanHapusData();
siapkanProgres({ baruDihapus: periksaTandaDihapus() });
siapkanPercakapan();
siapkanRuangBaca();
// Pita pola C (GT-03 S3.5): modul kecil dimuat hanya di halaman yang memakainya
if (document.querySelector("[data-muncul]")) import("./inti/muncul.js").catch((galat) => console.warn(galat));
