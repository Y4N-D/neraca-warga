/* Neraca Warga · halaman/guru.js · Mode Guru: alur 120 menit (docs/spek/NW-11.md R4).
   - Daftar segmen dan timer utama: memilih segmen menyetel timer ke durasinya; keadaan disimpan di guru.timer
     (P1 = A) agar timer tetap tepat saat guru membuka halaman siswa lalu kembali, atau memuat ulang.
   - Sakelar Mode kelas menulis pengaturan.modeKelas (02 §15.10, 04 §8).
   - Tampilan proyektor (03 §8): kelas mode-proyektor pada <html>; pintasan Spasi, →, ←, Esc hanya di tampilan itu.
   - Tab Pendahuluan (MWG tabs), timer kegiatan Inti 4, dan komponen panel yang dimuat saat panelnya tampil. */

import "../komponen/nw-alur-guru.js";
import "../komponen/nw-timer.js";
import * as penyimpanan from "../inti/penyimpanan.js";

const KUNCI_TIMER = "guru.timer";
const akar = document.documentElement;
const alur = document.querySelector("nw-alur-guru");
const timer = document.querySelector("nw-timer[data-timer-utama]");
const tombolProyektor = document.querySelector("[data-proyektor]");
const MUAT = {
  pendahuluan: () => import("../komponen/nw-hk-proyektor.js"),
  "inti-4": () => import("../komponen/nw-roda.js"),
};

/* ------------------------------ Segmen dan timer ------------------------------ */

function muatPanel(id) {
  MUAT[id]?.().catch((galat) => console.warn(galat));
}

function simpanTimer() {
  const segmen = alur?.aktif;
  if (!segmen || !timer) return;
  penyimpanan.tulis(KUNCI_TIMER, { segmen: segmen.id, ...timer.keadaan });
}

function siapkanAlur() {
  if (!alur || !timer) return;
  const tersimpan = penyimpanan.baca(KUNCI_TIMER);
  if (tersimpan && alur.pilih(tersimpan.segmen, { kabar: false })) {
    timer.setel(alur.aktif.menit, { diam: true });
    timer.pulihkan(tersimpan);
  }
  muatPanel(alur.aktif?.id);
  alur.addEventListener("nw:segmen", (e) => {
    timer.setel(e.detail.menit, { diam: true });
    muatPanel(e.detail.id);
    simpanTimer();
  });
  timer.addEventListener("nw:timer", simpanTimer);
  timer.addEventListener("nw:berikutnya", () => alur.berikutnya());
}

/* ------------------------------ Timer kegiatan Inti 4 (FR-57) ------------------------------ */

function siapkanTimerKegiatan() {
  const kelompok = document.querySelector(".pilih-kegiatan");
  const kedua = document.querySelector(".timer-kegiatan nw-timer");
  kelompok?.addEventListener("change", (e) => {
    if (e.target instanceof HTMLInputElement && e.target.checked) kedua?.setel(Number(e.target.value));
  });
}

/* ------------------------------ Mode kelas ------------------------------ */

function siapkanModeKelas() {
  const sakelar = document.getElementById("mode-kelas");
  if (!sakelar) return;
  sakelar.setAttribute("switch", ""); // peningkatan (GT-02 T4 butir 1); role="switch" sudah di HTML
  sakelar.checked = penyimpanan.baca("pengaturan.modeKelas") === true;
  sakelar.addEventListener("change", () => {
    penyimpanan.tulis("pengaturan.modeKelas", sakelar.checked);
    penyimpanan.tuntaskan();
  });
  // Dimatikan dari halaman siswa di tab lain (tombol Matikan pada pita): ikuti keadaan terbaru.
  window.addEventListener("storage", () => {
    sakelar.checked = penyimpanan.baca("pengaturan.modeKelas") === true;
  });
}

/* ------------------------------ Tab Pendahuluan (MWG tabs) ------------------------------ */

function siapkanTab() {
  for (const daftar of document.querySelectorAll('.daftar-tab[role="tablist"]')) {
    const tab = [...daftar.querySelectorAll('[role="tab"]')];
    const pilih = (t, fokus) => {
      for (const x of tab) {
        const aktif = x === t;
        x.setAttribute("aria-selected", String(aktif));
        x.tabIndex = aktif ? 0 : -1;
        const panel = document.getElementById(x.getAttribute("aria-controls"));
        if (panel) panel.hidden = !aktif;
      }
      if (fokus) t.focus();
    };
    daftar.addEventListener("click", (e) => {
      const t = e.target instanceof Element ? e.target.closest('[role="tab"]') : null;
      if (t) pilih(t, false);
    });
    daftar.addEventListener("keydown", (e) => {
      const i = tab.indexOf(document.activeElement);
      if (i < 0) return;
      const ke = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tab.length - 1 }[e.key];
      if (ke === undefined) return;
      e.preventDefault();
      pilih(tab[(ke + tab.length) % tab.length], true);
    });
    daftar.closest(".tab-panel")?.setAttribute("data-siap", "");
    pilih(tab.find((t) => t.getAttribute("aria-selected") === "true") ?? tab[0], false);
  }
}

/* ------------------------------ Tampilan proyektor dan pintasan (03 §8) ------------------------------ */

function aturProyektor(nyala) {
  akar.classList.toggle("mode-proyektor", nyala);
  tombolProyektor?.setAttribute("aria-pressed", String(nyala));
}

function bolehPintasan(target) {
  if (!(target instanceof Element)) return true;
  return !target.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="tablist"], dialog');
}

function siapkanProyektor() {
  tombolProyektor?.addEventListener("click", () => aturProyektor(!akar.classList.contains("mode-proyektor")));
  document.addEventListener("keydown", (e) => {
    if (!akar.classList.contains("mode-proyektor") || e.defaultPrevented) return;
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !bolehPintasan(e.target)) return;
    if (e.key === "Escape") {
      if (document.querySelector("dialog[open]")) return;
      e.preventDefault();
      aturProyektor(false);
      tombolProyektor?.focus();
    } else if (e.key === " ") {
      // Tombol, tautan, dan ringkasan lipatan menjalankan Spasi sendiri (tidak dobel).
      if (e.target instanceof Element && e.target.closest("button, a[href], summary")) return;
      e.preventDefault();
      if (!e.repeat) timer?.alih();
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      if (e.key === "ArrowRight") alur?.berikutnya();
      else alur?.sebelumnya();
    }
  });
}

customElements.whenDefined("nw-alur-guru").then(() => customElements.whenDefined("nw-timer")).then(() => {
  siapkanAlur();
  siapkanTimerKegiatan();
});
siapkanModeKelas();
siapkanTab();
siapkanProyektor();
