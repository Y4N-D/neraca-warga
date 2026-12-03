/* Neraca Warga · app.js
   Dijalankan di setiap halaman. NW-01: menu laci (MWG navigation-drawer) dan sakelar tema
   (MWG dark-mode-toggle). Fitur global lain ditambahkan oleh fitur pemiliknya (04 §6.1). */

import * as penyimpanan from "./inti/penyimpanan.js";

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
    penyimpanan.muatUlang();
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

  function buka() {
    if (laci.open) return;
    clearTimeout(pewaktuTutup);
    terapkanTema(penyimpanan.baca("pengaturan.tema", "otomatis"));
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
      laci.close();
    } else if (terakhir.intersectionRatio >= 0.99) {
      tombolBuka.setAttribute("aria-expanded", "true");
    }
  }, { root: laci, threshold: [ambang(), 0.99, 1] });
  pengamat.observe(lembar);

  laci.addEventListener("close", () => {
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

siapkanTema();
siapkanLaci();
