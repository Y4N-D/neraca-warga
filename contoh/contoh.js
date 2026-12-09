/* contoh.js · GT-02: perilaku halaman contoh (docs/spek/GT-02.md R5).
   Tidak memuat app.js atau mesin percakapan (nw-tanya.js), jadi tidak menulis progres, jawaban, atau lencana.
   - <nw-nara>: komponen asli, hanya menggambar nara.svg.
   - Menu laci: cara yang sama dengan app.js (MWG navigation-drawer), tanpa penyimpanan. Pilihan tema hanya
     mengubah <meta name="color-scheme"> untuk kunjungan ini.
   - Muncul saat masuk layar (03 §6.2 aturan 10, kode YAN GT-01): .muncul lalu .tampak lewat IntersectionObserver,
     hanya bila gerak tidak dikurangi. Elemen yang sudah terlihat saat halaman dibuka tidak diberi efek.
   - Pola B: Nara pendamping di kolom kanan berganti pose mengikuti kartu Nara di tengah layar.
   - LKPD: daftar langkah mendatar digulir sehingga langkah aktif terlihat. */
import "../assets/js/komponen/nw-nara.js";

const kueriGerak = matchMedia("(prefers-reduced-motion: reduce)");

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
  let membuka = false;
  let pewaktu = 0;

  function buka() {
    if (laci.open) return;
    selaraskanPilihanTema();
    membuka = true;
    laci.showModal();
    gulir.scrollTo({ left: 0, behavior: "instant" });
    requestAnimationFrame(() => gulir.scrollTo({ left: posisiTerbuka(), behavior: "auto" }));
  }

  function tutup() {
    if (!laci.open) return;
    membuka = false;
    if (gulir.scrollLeft <= 1) {
      laci.close();
      return;
    }
    gulir.scrollTo({ left: 0, behavior: "auto" });
    clearTimeout(pewaktu);
    pewaktu = setTimeout(() => {
      if (laci.open) laci.close();
    }, 900);
  }

  const ambang = () => 1 / Math.max(window.innerWidth, 1);
  new IntersectionObserver((entri) => {
    if (!laci.open) return;
    const terakhir = entri.at(-1);
    if (terakhir.intersectionRatio < ambang()) {
      if (!membuka) laci.close();
      return;
    }
    membuka = false;
    if (terakhir.intersectionRatio >= 0.99) tombolBuka.setAttribute("aria-expanded", "true");
  }, { root: laci, threshold: [ambang(), 0.99, 1] }).observe(lembar);

  laci.addEventListener("close", () => {
    membuka = false;
    clearTimeout(pewaktu);
    tombolBuka.setAttribute("aria-expanded", "false");
    gulir.scrollTo({ left: 0, behavior: "instant" });
  });
  tombolBuka.addEventListener("click", buka);
  tombolTutup.addEventListener("click", tutup);
  laci.addEventListener("click", (peristiwa) => {
    if (!lembar.contains(peristiwa.target)) tutup();
  });
  laci.addEventListener("cancel", (peristiwa) => {
    if (peristiwa.cancelable) {
      peristiwa.preventDefault();
      tutup();
    }
  });

  if (!CSS.supports("animation-timeline: scroll()")) {
    gulir.addEventListener("scroll", () => {
      const rasio = Math.min(1, Math.max(0, gulir.scrollLeft / (lembar.offsetWidth || 1)));
      laci.style.setProperty("--laci-redup", String(rasio));
    }, { passive: true });
  }
}

/* ------------------------------ Tema (tanpa penyimpanan) ------------------------------ */

const ISI_TEMA = { otomatis: "light dark", terang: "light", gelap: "dark" };

function selaraskanPilihanTema() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const sekarang = Object.keys(ISI_TEMA).find((k) => ISI_TEMA[k] === meta?.content) ?? "otomatis";
  for (const r of document.querySelectorAll('.pilihan-tema input[name="tema"]')) r.checked = r.value === sekarang;
}

function siapkanTema() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (!meta) return;
  for (const r of document.querySelectorAll('.pilihan-tema input[name="tema"]')) {
    r.addEventListener("change", () => {
      if (!r.checked || !(r.value in ISI_TEMA)) return;
      meta.content = ISI_TEMA[r.value];
      const warna = r.value === "terang" ? "#FBF8F3" : r.value === "gelap" ? "#0F1720" : null;
      if (warna) for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.content = warna;
    });
  }
  selaraskanPilihanTema();
}

/* ------------------------------ Muncul saat masuk layar ------------------------------ */

function siapkanMuncul() {
  if (kueriGerak.matches || !matchMedia("screen").matches) return;
  const sasaran = [...document.querySelectorAll("[data-muncul] > *")];
  const pengamat = new IntersectionObserver((entri) => {
    for (const e of entri) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("tampak");
      pengamat.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -12% 0px" });
  const tinggi = window.innerHeight;
  for (const el of sasaran) {
    if (el.getBoundingClientRect().top < tinggi) continue;
    el.classList.add("muncul");
    pengamat.observe(el);
  }
}

/* ------------------------------ LKPD: langkah aktif terlihat (IM-16) ------------------------------ */
/* Di HP daftar langkah bergulir mendatar. Daftar itu sendiri digulir (bukan halaman) agar langkah aktif
   tampak di tengah, seperti yang perlu dilakukan <nw-lkpd> asli saat langkah berganti. */
function siapkanDaftarLangkah() {
  for (const daftar of document.querySelectorAll(".langkah-daftar")) {
    const kini = daftar.querySelector('[aria-current="step"]');
    if (!kini || daftar.scrollWidth <= daftar.clientWidth) continue;
    const a = daftar.getBoundingClientRect();
    const b = kini.getBoundingClientRect();
    daftar.scrollLeft += b.left - a.left - (a.width - b.width) / 2;
  }
}

/* ------------------------------ Pola B: Nara pendamping ------------------------------ */

const GERAK_POSE = { seimbang: "seimbang", miring: "miring", berpikir: "berpikir" };

function siapkanPendamping() {
  const pendamping = document.querySelector(".pendamping nw-nara");
  if (!pendamping) return;
  const kartu = [...document.querySelectorAll(".kartu-nara")];
  let aktif = null;
  const pengamat = new IntersectionObserver((entri) => {
    if (getComputedStyle(pendamping).display === "none") return;
    for (const e of entri) {
      if (!e.isIntersecting || e.target === aktif) continue;
      aktif = e.target;
      const pose = e.target.querySelector(".tanya-avatar")?.getAttribute("pose") ?? "menyapa";
      if (pendamping.getAttribute("pose") === pose) continue;
      pendamping.setAttribute("pose", pose);
      if (!kueriGerak.matches) pendamping.gerak?.(GERAK_POSE[pose] ?? "angguk");
    }
  }, { rootMargin: "-45% 0px -45% 0px" });
  for (const k of kartu) pengamat.observe(k);
}

siapkanLaci();
siapkanTema();
siapkanMuncul();
siapkanPendamping();
siapkanDaftarLangkah();
