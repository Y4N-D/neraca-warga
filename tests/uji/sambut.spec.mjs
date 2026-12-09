// GT-01 · halaman depan (tampilan sambut) dan pembuka Beranda (tampilan materi) di index.html:
// pindah tampilan, skrip yang dimuat per tampilan, tanpa JavaScript, panel permainan, tombol jeda, gerak dikurangi, isi balon, tema,
// kepala, layar pembuka (juga tanpa geser saat dimuat), ajakan gulir, kartu muncul saat masuk layar, dan huruf judul
// (docs/spek/GT-01.md R8, S12). axe halaman depan ada di aksesibilitas.spec.mjs; lebar 320 px, zoom, dan target
// sentuh di tampilan.spec.mjs.
import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";
import { isiPenyimpanan, tombolTab, tungguKartu } from "./bantu.mjs";

const { pasangan: PASANGAN } = JSON.parse(readFileSync(new URL("../../assets/data/pasangan.json", import.meta.url), "utf8"));
const KARTU = ".kisi-jalur > li, .kisi-pintas > li";
const PEMICU_PANEL = '[popovertarget="panel-permainan"]:not([popovertargetaction])';

/** Menunggu kerumunan tersusun: warga dan balon sudah ada di panggung. */
async function tungguKerumunan(page) {
  await page.locator(".panggung .orang").first().waitFor({ state: "attached" });
  await page.locator(".panggung .balon").waitFor({ state: "attached" });
}

/** Menghitung panggilan document.startViewTransition; dipasang sebelum halaman dimuat. */
async function hitungTransisi(page) {
  await page.addInitScript(() => {
    window.__jumlahTransisi = 0;
    const asli = Document.prototype.startViewTransition;
    if (!asli) return;
    Document.prototype.startViewTransition = function (...argumen) {
      window.__jumlahTransisi += 1;
      return asli.apply(this, argumen);
    };
  });
}

const jumlahTransisi = (page) => page.evaluate(() => window.__jumlahTransisi);

/** Nama singkat elemen yang sedang difokus, untuk memeriksa urutan Tab. */
function namaFokus(page) {
  return page.evaluate((pemicu) => {
    const el = document.activeElement;
    if (!el || el === document.body) return "body";
    if (el.matches(".lewati")) return "lewati";
    if (el.matches("[data-tombol-gerak]")) return "jeda";
    if (el.matches("[data-masuk]")) return "masuk";
    if (el.matches(pemicu)) return "permainan";
    if (el.closest(".kaki")) return "kaki";
    if (el.closest(".kepala")) return "kepala";
    return el.outerHTML.slice(0, 80);
  }, PEMICU_PANEL);
}

/** Nama animasi CSS yang sedang berjalan pada elemen di dalam pemilih (termasuk ::after). Transisi tidak dihitung. */
function animasiBerjalan(page, pemilih) {
  return page.evaluate((p) => document.getAnimations()
    .filter((a) => a.animationName && a.playState === "running" && a.effect?.target?.closest?.(p))
    .map((a) => a.animationName), pemilih);
}

/** Menunggu gulir (termasuk gulir halus) selesai: scrollY tidak berubah selama 10 bingkai. */
async function tungguGulirBerhenti(page) {
  await page.waitForFunction(() => window.scrollY > 0);
  await page.evaluate(() => new Promise((selesai) => {
    let terakhir = -1;
    let sama = 0;
    const cek = () => {
      if (window.scrollY === terakhir) sama += 1;
      else {
        sama = 0;
        terakhir = window.scrollY;
      }
      if (sama >= 10) selesai();
      else requestAnimationFrame(cek);
    };
    requestAnimationFrame(cek);
  }));
}

/**
 * Tanpa JavaScript halaman, Playwright tidak dapat menunggu tombol yang masih bergerak (gerak masuk tombol,
 * panel yang sedang membesar), jadi uji menunggu semua animasi dan transisi selesai lebih dulu.
 */
async function tungguGerakSelesai(page) {
  await expect.poll(() => page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length)).toBe(0);
}

/* ------------------------------ Halaman depan ------------------------------ */

test.describe("halaman depan", () => {
  test("kepala tersembunyi; judul, pengantar, dan dua tombol tampil; panggung aria-hidden; urutan Tab", async ({ page, browserName }) => {
    await page.goto("index.html");
    await expect(page.locator("body")).toHaveAttribute("data-tampilan", "sambut");
    await expect(page.locator(".kepala")).toBeHidden();
    await expect(page.locator("#judul")).toBeVisible();
    await expect(page.locator(".sambut-pengantar")).toBeVisible();
    await expect(page.getByRole("link", { name: "Masuk ke materi" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Pilih permainan" })).toBeVisible();
    await expect(page.locator(".panggung")).toHaveAttribute("aria-hidden", "true");
    await tungguKerumunan(page);
    await expect(page.locator("[data-tombol-gerak]")).toBeVisible();

    // Kepala dan isi Beranda tidak dapat difokus: Tab melewati langsung ke kaki
    const urutan = [];
    for (let i = 0; i < 5; i += 1) {
      await page.keyboard.press(tombolTab(browserName));
      urutan.push(await namaFokus(page));
    }
    expect(urutan).toEqual(["lewati", "jeda", "masuk", "permainan", "kaki"]);
  });
});

/* ------------------------------ Masuk ke materi dan kembali ------------------------------ */

test.describe("masuk ke materi", () => {
  async function periksaMateri(page) {
    await expect(page).toHaveURL(/index\.html#materi$/);
    await expect(page.locator("body")).toHaveAttribute("data-tampilan", "materi");
    await expect(page.locator(".kepala")).toBeVisible();
    await expect(page.locator("#judul")).toBeFocused();
    await expect(page.locator("[data-masuk]")).toBeHidden();
    await expect(page.locator("#jalur")).toBeVisible();
    const kartu = await tungguKartu(page, "N-BER-01");
    await expect(kartu.locator(".gelembung").first()).toBeVisible();
  }

  test("klik → Beranda lewat satu transisi; Kembali → halaman depan lagi", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await hitungTransisi(page);
    await page.goto("index.html");
    await page.getByRole("link", { name: "Masuk ke materi" }).click();
    await periksaMateri(page);
    expect(await jumlahTransisi(page)).toBe(1);

    await page.goBack();
    await expect(page).toHaveURL(/index\.html$/);
    await expect(page.locator("body")).toHaveAttribute("data-tampilan", "sambut");
    await expect(page.locator(".kepala")).toBeHidden();
    await expect(page.getByRole("link", { name: "Masuk ke materi" })).toBeVisible();
    expect(await jumlahTransisi(page)).toBe(2);
  });

  test("Enter pada Masuk ke materi → Beranda, fokus di judul", async ({ page }) => {
    await page.goto("index.html");
    await page.getByRole("link", { name: "Masuk ke materi" }).focus();
    await page.keyboard.press("Enter");
    await periksaMateri(page);
  });

  test("tanpa View Transitions: cadangan @starting-style berjalan sebentar dan fokus tetap pindah", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.addInitScript(() => {
      delete Document.prototype.startViewTransition;
    });
    await page.goto("index.html");
    const beralih = await page.evaluate(() => {
      document.querySelector("[data-masuk]").click();
      return document.documentElement.hasAttribute("data-beralih");
    });
    expect(beralih).toBe(true);
    await periksaMateri(page);
    await expect(page.locator("html")).not.toHaveAttribute("data-beralih");
  });

  test("gerak dikurangi: tanpa transisi, fokus langsung di judul", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await hitungTransisi(page);
    await page.goto("index.html");
    await page.getByRole("link", { name: "Masuk ke materi" }).click();
    await periksaMateri(page);
    expect(await jumlahTransisi(page)).toBe(0);
    await expect(page.locator("html")).not.toHaveAttribute("data-beralih");
  });

  test("Kembali dua kali cepat tidak memicu transisi ganda", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await hitungTransisi(page);
    await page.goto("index.html");
    await page.getByRole("link", { name: "Masuk ke materi" }).click();
    await expect(page.locator("#judul")).toBeFocused();
    await page.locator(".ajak-gulir").click();
    await expect(page).toHaveURL(/#judul-jalur$/);

    await page.evaluate(() => {
      history.back();
      setTimeout(() => history.back(), 30);
    });
    await expect(page).toHaveURL(/index\.html$/);
    await expect(page.locator("body")).toHaveAttribute("data-tampilan", "sambut");
    await page.waitForTimeout(500);
    // Satu transisi masuk dan satu transisi kembali; popstate dan hashchange tidak bekerja dua kali
    expect(await jumlahTransisi(page)).toBe(2);
    await expect(page.locator(".kepala")).toBeHidden();
  });
});

/* ------------------------------ Skrip dimuat sesuai tampilan (anggaran JS 04 §13) ------------------------------ */

/** Mencatat jalur setiap berkas yang diminta halaman; dipasang sebelum halaman dimuat. */
function catatPermintaan(page) {
  const jalur = [];
  page.on("request", (permintaan) => jalur.push(new URL(permintaan.url()).pathname));
  return jalur;
}
const diminta = (jalur, akhiran) => jalur.some((j) => j.endsWith(akhiran));

test.describe("skrip dimuat sesuai tampilan", () => {
  test("halaman depan memuat kerumunan; mesin percakapan baru dimuat saat siswa mengarah ke Masuk ke materi", async ({ page }) => {
    const jalur = catatPermintaan(page);
    await page.goto("index.html");
    await tungguKerumunan(page);
    expect(diminta(jalur, "/halaman/sambut.js")).toBe(true);
    expect(diminta(jalur, "/gambar/kerumunan.svg")).toBe(true);
    expect(diminta(jalur, "/inti/percakapan.js")).toBe(false);
    expect(diminta(jalur, "/percakapan/beranda.json")).toBe(false);

    const tombol = page.getByRole("link", { name: "Masuk ke materi" });
    await Promise.all([page.waitForRequest(/\/inti\/percakapan\.js$/), tombol.hover()]);
    await tombol.click();
    const kartu = await tungguKartu(page, "N-BER-01");
    await expect(kartu.locator(".gelembung").first()).toBeVisible();
    await expect(page.locator("#judul")).toBeFocused();
  });

  test("Beranda dibuka langsung tanpa sambut.js dan kerumunan; jangkar dikosongkan → halaman depan dari atas", async ({ page }) => {
    const jalur = catatPermintaan(page);
    await page.goto("index.html#materi");
    await tungguKartu(page, "N-BER-01");
    await expect(page.locator("body")).toHaveAttribute("data-tampilan", "materi");
    expect(diminta(jalur, "/halaman/sambut.js")).toBe(false);
    expect(diminta(jalur, "/gambar/kerumunan.svg")).toBe(false);
    expect(diminta(jalur, "/data/pasangan.json")).toBe(false);

    // Misalnya alamat disunting menjadi index.html#: dokumen yang sama, tanpa jangkar
    await page.evaluate(() => {
      scrollTo(0, 900);
      location.hash = "";
    });
    await expect(page.locator("body")).toHaveAttribute("data-tampilan", "sambut");
    await tungguKerumunan(page);
    await expect(page.locator(".kepala")).toBeHidden();
    await expect(page.getByRole("link", { name: "Masuk ke materi" })).toBeVisible();
    expect(await page.evaluate(() => scrollY)).toBe(0);
  });
});

/* ------------------------------ Tanpa JavaScript ------------------------------ */

test.describe("tanpa JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("halaman depan tanpa kerumunan; Masuk ke materi menampilkan Beranda; kartu tidak tersembunyi", async ({ page }) => {
    await page.goto("index.html");
    await expect(page.locator("#judul")).toBeVisible();
    await expect(page.locator(".sambut-pengantar")).toBeVisible();
    await expect(page.locator(".kepala")).toBeHidden();
    await expect(page.locator(".panggung")).toBeEmpty();
    await expect(page.locator("[data-tombol-gerak]")).toBeHidden();

    await tungguGerakSelesai(page);
    await page.getByRole("link", { name: "Masuk ke materi" }).click();
    await expect(page).toHaveURL(/#materi$/);
    await expect(page.locator(".kepala")).toBeVisible();
    await expect(page.locator("#jalur")).toBeVisible();
    await expect(page.locator(".ajak-gulir")).toBeVisible();
    await expect(page.locator(".sambut-pengantar")).toBeHidden();
    const buram = await page.locator(KARTU).evaluateAll((li) => li.map((el) => getComputedStyle(el).opacity));
    expect(buram.length).toBe(8);
    expect(buram.every((o) => o === "1")).toBe(true);
  });

  test("index.html#jalur langsung menampilkan Beranda; #judul tetap halaman depan", async ({ page }) => {
    await page.goto("index.html#jalur");
    await expect(page.locator(".kepala")).toBeVisible();
    await expect(page.locator("#judul-jalur")).toBeInViewport();
    await page.goto("tentang.html");
    await page.goto("index.html#judul");
    await expect(page.locator(".kepala")).toBeHidden();
    await expect(page.locator(".sambut-pengantar")).toBeVisible();
  });

  test("panel permainan dibuka dan ditutup dengan Popover bawaan", async ({ page }) => {
    await page.goto("index.html");
    const panel = page.locator("#panel-permainan");
    await expect(panel).toBeHidden();
    await tungguGerakSelesai(page);
    await page.getByRole("button", { name: "Pilih permainan" }).click();
    await expect(panel).toBeVisible();
    await tungguGerakSelesai(page);
    await panel.getByRole("button", { name: "Tutup" }).click();
    await expect(panel).toBeHidden();
  });
});

/* ------------------------------ Panel permainan ------------------------------ */

test.describe("panel permainan", () => {
  const ALAMAT = ["https://y4n-d.github.io/ruang-setara/sehari-setara/", "https://jejak-setara.ruangsetara.workers.dev/"];

  test("klik membuka; dua tautan beralamat benar; Esc menutup dan fokus kembali ke tombol", async ({ page }) => {
    await page.goto("index.html");
    const pemicu = page.getByRole("button", { name: "Pilih permainan" });
    const panel = page.locator("#panel-permainan");
    await expect(panel).toBeHidden();
    expect(await page.evaluate(() => document.querySelectorAll(":popover-open").length)).toBe(0);

    await pemicu.click();
    await expect(panel).toBeVisible();
    expect(await panel.locator(".daftar-permainan a").evaluateAll((a) => a.map((el) => el.getAttribute("href")))).toEqual(ALAMAT);

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(pemicu).toBeFocused();
  });

  test("keyboard: Enter membuka, Tab masuk ke panel, Tutup menutup, fokus kembali", async ({ page, browserName }) => {
    await page.goto("index.html");
    const pemicu = page.getByRole("button", { name: "Pilih permainan" });
    const panel = page.locator("#panel-permainan");
    await pemicu.focus();
    await page.keyboard.press("Enter");
    await expect(panel).toBeVisible();
    await page.keyboard.press(tombolTab(browserName));
    await expect(panel.locator(".daftar-permainan a").first()).toBeFocused();

    await panel.getByRole("button", { name: "Tutup" }).focus();
    await page.keyboard.press("Enter");
    await expect(panel).toBeHidden();
    await expect(pemicu).toBeFocused();
  });

  test("pindah ke Beranda menutup panel yang masih terbuka", async ({ page }) => {
    await page.goto("index.html");
    await page.getByRole("button", { name: "Pilih permainan" }).click();
    await expect(page.locator("#panel-permainan")).toBeVisible();
    await page.evaluate(() => {
      location.hash = "#materi";
    });
    await expect(page.locator("body")).toHaveAttribute("data-tampilan", "materi");
    await expect(page.locator("#panel-permainan")).toBeHidden();
  });

  test("jalur polifil: polifil dimuat dan panel yang tertutup mengembalikan fokus ke tombol", async ({ page }) => {
    await page.addInitScript(() => {
      delete HTMLElement.prototype.popover;
    });
    await page.goto("index.html");
    // Polifil dari assets/vendor/ dimuat bersyarat dan memasang popover kembali di HTMLElement.prototype
    await page.waitForFunction(() => Object.hasOwn(HTMLElement.prototype, "popover"));
    const terfokus = await page.evaluate((pemicu) => {
      document.activeElement?.blur();
      document.getElementById("panel-permainan").dispatchEvent(new ToggleEvent("toggle", { newState: "closed", oldState: "open" }));
      return document.activeElement?.matches(pemicu) ?? false;
    }, PEMICU_PANEL);
    expect(terfokus).toBe(true);
  });
});

/* ------------------------------ Tombol jeda ------------------------------ */

test.describe("tombol jeda", () => {
  for (const [lebar, tinggi] of [[320, 700], [390, 844], [1440, 900]]) {
    test(`terlihat utuh di layar pertama ${lebar} × ${tinggi}`, async ({ page }) => {
      await page.setViewportSize({ width: lebar, height: tinggi });
      await page.goto("index.html");
      await tungguKerumunan(page);
      await expect(page.locator("[data-tombol-gerak]")).toBeInViewport({ ratio: 1 });
    });
  }

  test("menjeda semua gerak panggung dan sorotan judul; label dan ikon berganti; lalu lanjut", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("index.html");
    await tungguKerumunan(page);
    const tombol = page.locator("[data-tombol-gerak]");
    const sambut = page.locator(".sambut");
    await expect(tombol).toHaveAccessibleName("Jeda gerakan");
    await expect.poll(async () => (await animasiBerjalan(page, ".panggung")).length).toBeGreaterThan(0);

    await tombol.click();
    await expect(tombol).toHaveAccessibleName("Lanjutkan gerakan");
    await expect(tombol.locator("use")).toHaveAttribute("href", /#ikon-putar$/);
    await expect(sambut).toHaveAttribute("data-diam", "");
    expect(await animasiBerjalan(page, ".panggung, .sambut-judul em")).toEqual([]);
    // Urutan baru tidak dimulai selama dijeda
    await page.waitForTimeout(1500);
    expect(await animasiBerjalan(page, ".panggung, .sambut-judul em")).toEqual([]);

    await tombol.click();
    await expect(tombol).toHaveAccessibleName("Jeda gerakan");
    await expect(tombol.locator("use")).toHaveAttribute("href", /#ikon-jeda$/);
    await expect(sambut).not.toHaveAttribute("data-diam");
    await expect.poll(async () => (await animasiBerjalan(page, ".panggung")).length).toBeGreaterThan(0);
  });

  test("tab tersembunyi menjeda lalu melanjutkan; panggung tak terlihat di Beranda juga menjeda", async ({ page }) => {
    await page.goto("index.html");
    await tungguKerumunan(page);
    const sambut = page.locator(".sambut");
    await expect(sambut).not.toHaveAttribute("data-diam");

    const aturTersembunyi = (nilai) => page.evaluate((n) => {
      Object.defineProperty(document, "hidden", { configurable: true, get: () => n });
      document.dispatchEvent(new Event("visibilitychange"));
    }, nilai);
    await aturTersembunyi(true);
    await expect(sambut).toHaveAttribute("data-diam", "");
    await aturTersembunyi(false);
    await expect(sambut).not.toHaveAttribute("data-diam");

    await page.getByRole("link", { name: "Masuk ke materi" }).click();
    await expect(sambut).toHaveAttribute("data-diam", "");
    await expect(sambut).not.toHaveAttribute("data-urutan");
    await page.goBack();
    await expect(sambut).not.toHaveAttribute("data-diam");
  });
});

/* ------------------------------ Gerak dikurangi, isi balon, tema ------------------------------ */

test("gerak dikurangi: tidak ada animasi berjalan; tombol jeda tersembunyi; gambar diam berisi PS-2", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("index.html");
  await tungguKerumunan(page);
  const ps2 = PASANGAN.find((p) => p.id === "PS-2");
  await expect(page.locator(".balon .sisi-hak .balon-isi")).toHaveText(ps2.hak);
  await expect(page.locator(".balon .sisi-kewajiban .balon-isi")).toHaveText(ps2.kewajiban);
  await expect(page.locator(".balon")).toBeVisible();
  await expect(page.locator("[data-tombol-gerak]")).toBeHidden();
  await page.waitForTimeout(1500);
  const berjalan = await page.evaluate(() => document.getAnimations()
    .filter((a) => a.playState === "running")
    .map((a) => a.animationName ?? a.transitionProperty));
  expect(berjalan).toEqual([]);
  await expect(page.locator(".sambut")).not.toHaveAttribute("data-urutan");
});

test("isi balon urutan sama persis dengan pasangan.json; label Hak dan Kewajiban", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("index.html");
  await tungguKerumunan(page);
  const [pertama] = PASANGAN;
  await expect(page.locator(".sambut")).toHaveAttribute("data-urutan", pertama.id, { timeout: 10_000 });
  await expect(page.locator(".balon .sisi-hak .balon-isi")).toHaveText(pertama.hak);
  await expect(page.locator(".balon .sisi-kewajiban .balon-isi")).toHaveText(pertama.kewajiban);
  await expect(page.locator(".balon .sisi-hak .balon-cip")).toHaveText("Hak");
  await expect(page.locator(".balon .sisi-kewajiban .balon-cip")).toHaveText("Kewajiban");
});

test("mengganti tema mengubah warna tokoh dan balon tanpa memuat ulang", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("index.html");
  await tungguKerumunan(page);
  const warna = () => page.evaluate(() => {
    const sisi = document.querySelector(".balon .sisi-hak");
    const garis = document.querySelector('.panggung .orang svg [stroke^="var(--warna-tinta"]');
    const isi = document.querySelector('.panggung .orang svg [fill^="var(--warna-seimbang"]');
    return [getComputedStyle(sisi).backgroundColor, getComputedStyle(garis).stroke, getComputedStyle(isi).fill];
  });
  const terang = await warna();
  await page.emulateMedia({ colorScheme: "dark" });
  await expect.poll(warna).not.toEqual(terang);
  const gelap = await warna();
  terang.forEach((nilai, i) => expect(gelap[i], `warna ke-${i + 1}`).not.toBe(nilai));
});

/* ------------------------------ Kepala ------------------------------ */

test.describe("kepala", () => {
  test("tetap di atas setelah Beranda digulir 1.500 px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("index.html#materi");
    await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" }));
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThanOrEqual(1500);
    const atas = await page.locator(".kepala").evaluate((el) => el.getBoundingClientRect().top);
    expect(Math.abs(atas)).toBeLessThanOrEqual(0.5);
    await expect(page.locator(".kepala")).toBeInViewport();
  });

  /* Satu baris dengan sisa ruang (Catatan Bangun GT-01 butir 19). Di GitHub Actions (Linux) teks kepala tergambar
     sedikit lebih lebar daripada di Windows: sisa 21 px di 640 px masih cukup, sisa 0 px di 768 px tidak (kepala
     97 px). Sejak jarak di lebar 40–56rem dirapatkan, sisa ruang terkecil ±40 px (di 768 px). Di Windows dan macOS
     sisa ruang dijaga ≥ 32 px agar penyempitan sudah gagal di laptop sebelum sampai ke CI; di Linux cukup kepala
     tetap satu baris. Pengukuran menunggu huruf termuat agar tidak bergantung pada kecepatan unduh. */
  for (const lebar of [640, 768, 834, 896, 1024, 1440]) {
    test(`satu baris dengan sisa ruang di ${lebar} px; pil Saya guru tampil mulai 768 px`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width: lebar, height: 800 });
      await page.goto("index.html#materi");
      await page.evaluate(() => document.fonts.ready);
      const u = await page.evaluate(() => {
        const isi = document.querySelector(".kepala-isi");
        const g = getComputedStyle(isi);
        const anak = [...isi.children].filter((el) => el.tagName !== "DIALOG" && getComputedStyle(el).display !== "none");
        const terpakai = anak.reduce((jumlah, el) => jumlah + el.getBoundingClientRect().width, 0) + parseFloat(g.columnGap) * (anak.length - 1);
        return {
          tinggi: document.querySelector(".kepala").getBoundingClientRect().height,
          sisa: isi.clientWidth - parseFloat(g.paddingLeft) - parseFloat(g.paddingRight) - terpakai,
        };
      });
      testInfo.annotations.push({ type: "kepala", description: `${lebar} px: tinggi ${Math.round(u.tinggi)} px, sisa ruang ${Math.round(u.sisa)} px` });
      expect(u.tinggi, "tinggi kepala").toBeLessThanOrEqual(64);
      expect(u.sisa, "sisa ruang di baris kepala").toBeGreaterThanOrEqual(process.platform === "linux" ? 0 : 32);
      const pil = page.locator(".kepala-guru a");
      if (lebar >= 768) await expect(pil).toBeVisible();
      else await expect(pil).toBeHidden();
    });
  }

  /* Forced colors (Catatan Bangun GT-01 butir 17): pil yang diisi Highlight membuat labelnya tertutup pelat Canvas
     yang digambar peramban di balik teks. Pil tidak diisi; halaman aktif bergaris bawah tebal. */
  test("forced colors: pil Saya guru tidak diisi saat aktif atau disorot; halaman aktif bergaris bawah tebal", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.setViewportSize({ width: 1024, height: 768 });
    const pil = page.locator('.kepala .kepala-guru a[href="guru.html"]');
    const gaya = () =>
      pil.evaluate((el) => {
        const g = getComputedStyle(el);
        return { latar: g.backgroundColor, garis: g.textDecorationLine, tebal: g.textDecorationThickness };
      });
    await page.goto("guru.html");
    await expect(pil).toHaveAttribute("aria-current", "page");
    let u = await gaya();
    expect(u.latar).toMatch(/, 0\)$/);
    expect(u.garis).toBe("underline");
    expect(u.tebal).toBe("3px");
    await page.goto("index.html#materi");
    await pil.hover();
    u = await gaya();
    expect(u.latar).toMatch(/, 0\)$/);
    expect(u.garis).toBe("underline");
  });
});

/* ------------------------------ Layar pembuka Beranda dan ajakan gulir ------------------------------ */

for (const [lebar, tinggi] of [[1440, 900], [1366, 768]]) {
  test(`layar pembuka Beranda ${lebar} × ${tinggi}: ajakan gulir terlihat, Jalur Belajar di bawah lipatan, tepi rata`, async ({ page }) => {
    await page.setViewportSize({ width: lebar, height: tinggi });
    await page.goto("index.html#materi");
    await tungguKartu(page, "N-BER-01");
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(page.locator(".ajak-gulir")).toBeInViewport({ ratio: 1 });
    const u = await page.evaluate(() => {
      const kotak = (p) => document.querySelector(p).getBoundingClientRect();
      return {
        jalur: kotak("#judul-jalur").top,
        tinggi: window.innerHeight,
        judul: kotak("#judul").left,
        logo: kotak(".kepala .logo").left,
        nara: kotak(".hero-nara nw-nara").right,
        menu: kotak(".kepala .tombol-menu").right,
      };
    });
    expect(u.jalur).toBeGreaterThanOrEqual(u.tinggi);
    expect(Math.abs(u.judul - u.logo)).toBeLessThanOrEqual(1);
    expect(Math.abs(u.nara - u.menu)).toBeLessThanOrEqual(1);
  });
}

/* Dibuka langsung dari tautan Beranda (index.html#materi): gambar pertama sudah Beranda, dan tidak ada yang
   melompat saat kartu Nara tergambar belakangan (anggaran CLS 04 §13 ≤ 0,1; di sini diharapkan hampir 0).
   Naskah Nara ditunda 600 md agar kartu pasti tergambar sesudah gambar pertama (Catatan Bangun GT-01). */
test.describe("pembuka Beranda stabil saat dimuat langsung", () => {
  for (const [lebar, tinggi, kembali] of [[390, 844, false], [390, 844, true], [1440, 900, false]]) {
    test(`${lebar} × ${tinggi}${kembali ? ", pengunjung kembali" : ""}: gambar pertama sudah Beranda, tanpa geser tata letak`, async ({ page }) => {
      await page.setViewportSize({ width: lebar, height: tinggi });
      if (kembali) await isiPenyimpanan(page, { progres: { stasiun: { amati: "sedang" }, terakhir: "amati.html" } });
      await page.route(/percakapan\/beranda\.json$/, async (rute) => {
        await new Promise((selesai) => setTimeout(selesai, 600));
        await rute.continue();
      });
      await page.addInitScript(() => {
        window.__geser = 0;
        window.__bingkai = null;
        new PerformanceObserver((daftar) => {
          for (const e of daftar.getEntries()) if (!e.hadRecentInput) window.__geser += e.value;
        }).observe({ type: "layout-shift", buffered: true });
        // Keadaan tepat sebelum gambar pertama yang sudah memuat isi halaman
        const catat = () => {
          const kepala = document.querySelector(".kepala");
          const bawah = document.querySelector(".sambut-bawah");
          if (!kepala || !bawah) return requestAnimationFrame(catat);
          window.__bingkai = { kepala: getComputedStyle(kepala).display, halamanDepan: getComputedStyle(bawah).display };
        };
        requestAnimationFrame(catat);
      });
      await page.goto("index.html#materi");
      await tungguKartu(page, kembali ? "N-BER-02" : "N-BER-01");
      await expect(page.locator(".hero-nara")).toBeVisible();
      await page.waitForTimeout(500);
      const u = await page.evaluate(() => ({ geser: window.__geser, bingkai: window.__bingkai }));
      expect(u.bingkai.kepala).not.toBe("none");
      expect(u.bingkai.halamanDepan).toBe("none");
      expect(u.geser).toBeLessThan(0.01);
    });
  }

  /* Beranda dibuka ke #jalur di HP (Catatan Bangun GT-01 butir 16). Kartu Nara (±205 px) tergambar di pembuka setelah
     peramban menggulir ke #jalur. Penahan gulir bawaan peramban atau cadangan jagaJangkar() di beranda.js menjaga judul
     Jalur Belajar tetap tepat di bawah kepala. Tanpa keduanya judul terdorong ke ±315 px. */
  async function bukaJalurLambat(page) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.route(/percakapan\/beranda\.json$/, async (rute) => {
      await new Promise((selesai) => setTimeout(selesai, 600));
      await rute.continue();
    });
    await page.goto("index.html#jalur");
    await tungguKartu(page, "N-BER-01");
    await expect(page.locator(".hero-nara")).toBeVisible();
    await page.waitForTimeout(300);
    const u = await page.evaluate(() => ({
      judul: document.getElementById("judul-jalur").getBoundingClientRect().top,
      kepala: document.querySelector(".kepala").getBoundingClientRect().bottom,
    }));
    expect(u.judul).toBeGreaterThanOrEqual(u.kepala - 0.5);
    expect(u.judul).toBeLessThan(u.kepala + 80);
  }

  /** Tiru peramban tanpa penahan gulir: CSS.supports("overflow-anchor") salah, dan penahan dimatikan lewat CSSOM (CSP
      tidak membatasi CSSOM). */
  const tiruTanpaPenahan = () => {
    const asli = CSS.supports.bind(CSS);
    CSS.supports = (...isi) => (String(isi[0]).includes("overflow-anchor") ? false : asli(...isi));
    document.addEventListener("DOMContentLoaded", () => {
      document.body.style.overflowAnchor = "none";
    });
  };

  test("390 × 844 dibuka langsung ke #jalur: judul Jalur Belajar tetap tepat di bawah kepala setelah kartu Nara tergambar @lintas", async ({ page }) => {
    await bukaJalurLambat(page);
  });

  test("390 × 844 #jalur di peramban tanpa penahan gulir (ditiru): cadangan jagaJangkar() menjaga judul Jalur Belajar", async ({ page }) => {
    await page.addInitScript(tiruTanpaPenahan);
    await bukaJalurLambat(page);
    expect(await page.evaluate(() => getComputedStyle(document.body).overflowAnchor)).toBe("none");
  });

  /* WebKit 27 di CI (Periksa #18, 10 Desember 2026): CSS.supports("overflow-anchor") benar, tetapi penahan gulirnya
     kadang tidak menahan judul, sehingga judul terdorong ke ±317 px. Ditiru di Chromium: dukungan tetap dilaporkan,
     penahan dimatikan lewat CSSOM. jagaJangkar() harus tetap menjaga judul. */
  test("390 × 844 #jalur saat penahan gulir dilaporkan ada tetapi tidak menahan (ditiru): jagaJangkar() tetap menjaga judul", async ({ page }) => {
    await page.addInitScript(() => {
      document.addEventListener("DOMContentLoaded", () => {
        document.body.style.overflowAnchor = "none";
      });
    });
    await bukaJalurLambat(page);
    expect(await page.evaluate(() => CSS.supports("overflow-anchor", "auto"))).toBe(true);
  });

  /* Muat ulang (juga Kembali tanpa bfcache): peramban memulihkan posisi gulir sendiri, jadi jagaJangkar() tidak
     dipasang dan tidak menarik halaman kembali ke Jalur Belajar saat kartu Nara tergambar. Isi yang terlihat boleh
     bergeser setinggi kartu (±205 px): peramban memulihkan angka posisi gulir sebelum kartu tergambar. Pergeseran itu
     sudah ada sebelum perubahan ini (catatan-masalah no. 25). */
  test("390 × 844 #jalur dimuat ulang setelah siswa menggulir ke bawah: tidak ditarik kembali ke Jalur Belajar", async ({ page }) => {
    await bukaJalurLambat(page);
    const awal = await page.evaluate(() => scrollY);
    await page.mouse.move(195, 500);
    await page.mouse.wheel(0, 600);
    await page.waitForFunction((y) => scrollY > y + 500, awal);
    await page.waitForTimeout(300);
    const sebelum = await page.evaluate(() => scrollY);
    await page.reload();
    await tungguKartu(page, "N-BER-01");
    await expect(page.locator(".hero-nara")).toBeVisible();
    await page.waitForTimeout(300);
    const u = await page.evaluate(() => ({
      y: scrollY,
      judul: document.getElementById("judul-jalur").getBoundingClientRect().top,
      jenis: performance.getEntriesByType("navigation")[0].type,
    }));
    expect(u.jenis).toBe("reload");
    expect(u.y).toBeGreaterThan(sebelum - 300);
    expect(u.judul).toBeLessThan(-500);
  });

  test("jangkar berkode persen rusak tidak menghentikan skrip Beranda dan halaman depan", async ({ page }) => {
    const galat = [];
    page.on("pageerror", (e) => galat.push(e.message));
    // Dibuka langsung: beranda.js (jagaJangkar ikut berjalan; penahan gulir ditiru tidak ada)
    await page.addInitScript(tiruTanpaPenahan);
    await page.goto("index.html#%E0%A4%A");
    await expect(page.locator("body")).toHaveAttribute("data-tampilan", "materi");
    await tungguKartu(page, "N-BER-01");
    // Dari halaman depan lewat hashchange: sasaranJangkar() di sambut.js
    await page.goto("index.html");
    await tungguKerumunan(page);
    await page.evaluate(() => {
      location.hash = "%E0%A4%A";
    });
    await expect(page.locator("body")).toHaveAttribute("data-tampilan", "materi");
    await expect(page.locator("#materi")).toBeVisible();
    expect(galat).toEqual([]);
  });

  test("naskah Nara gagal dimuat: Nara besar dan ajakan gulir tetap tampak setelah 3 detik", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.route(/percakapan\/beranda\.json$/, (rute) => rute.abort());
    await page.goto("index.html#materi");
    await expect(page.locator(".ajak-gulir")).toBeHidden();
    await expect(page.locator(".ajak-gulir")).toBeVisible({ timeout: 5000 });
    await expect(page.locator(".hero-nara")).toBeVisible();
  });
});

test.describe("ajakan gulir", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  async function periksaSampai(page) {
    await expect(page).toHaveURL(/#judul-jalur$/);
    await expect(page.locator("body")).toHaveAttribute("data-tampilan", "materi");
    await expect(page.locator("#judul-jalur")).toBeFocused();
    await tungguGulirBerhenti(page);
    const u = await page.evaluate(() => ({
      judul: document.getElementById("judul-jalur").getBoundingClientRect().top,
      kepala: document.querySelector(".kepala").getBoundingClientRect().bottom,
    }));
    expect(u.judul).toBeGreaterThanOrEqual(u.kepala - 0.5);
  }

  test("klik → judul Jalur Belajar, tetap Beranda, tidak tertutup kepala", async ({ page }) => {
    await page.goto("index.html#materi");
    await page.locator(".ajak-gulir").click();
    await periksaSampai(page);
  });

  test("Enter → sama seperti klik", async ({ page }) => {
    await page.goto("index.html#materi");
    await page.locator(".ajak-gulir").focus();
    await page.keyboard.press("Enter");
    await periksaSampai(page);
  });

  test("gerak ajakan berhenti sendiri sebelum 5 detik", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("index.html#materi");
    await expect.poll(async () => (await animasiBerjalan(page, ".ajak-gulir")).length).toBeGreaterThan(0);
    await page.waitForTimeout(5000);
    expect(await animasiBerjalan(page, ".ajak-gulir")).toEqual([]);
  });

  test("gerak dikurangi: ajakan gulir tidak bergerak", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("index.html#materi");
    await page.waitForTimeout(300);
    const animasi = await page.evaluate(() => document.getAnimations().filter((a) => a.effect?.target?.closest?.(".ajak-gulir")).length);
    expect(animasi).toBe(0);
  });
});

/* ------------------------------ Kartu muncul saat masuk layar (S5) ------------------------------ */

test.describe("kartu muncul saat masuk layar", () => {
  const keadaan = (page) => page.locator(KARTU).evaluateAll((li) => li.map((el) => {
    const kotak = el.getBoundingClientRect();
    return { buram: Number(getComputedStyle(el).opacity), muncul: el.classList.contains("muncul"), atas: kotak.top, bawah: kotak.bottom };
  }));
  const transisiKartu = (page) => page.evaluate((p) => document.getAnimations()
    .filter((a) => a.playState === "running" && a.effect?.target?.matches?.(p)).length, KARTU);

  for (const [lebar, tinggi] of [[1440, 900], [1366, 768], [390, 844]]) {
    test(`${lebar} × ${tinggi}: tersembunyi sejak dimuat, memudar masuk sekali, semua tampil setelah digulir`, async ({ page }) => {
      await page.setViewportSize({ width: lebar, height: tinggi });
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto("index.html#materi");
      await tungguKartu(page, "N-BER-01");
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));

      // Kartu di bawah layar tersembunyi sejak awal, tanpa memudar keluar
      const awal = await keadaan(page);
      const diBawah = awal.filter((k) => k.atas > tinggi);
      expect(diBawah.length).toBeGreaterThan(0);
      for (const k of diBawah) expect(k).toMatchObject({ muncul: true, buram: 0 });
      expect(await transisiKartu(page)).toBe(0);

      // Kartu pertama masuk layar: mencapai opacity 1 dalam 1,5 detik
      const pertama = page.locator(".kisi-jalur > li").first();
      await pertama.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      await expect.poll(() => pertama.evaluate((el) => Number(getComputedStyle(el).opacity)), { intervals: [50], timeout: 1500 }).toBe(1);

      // Tiga kolom: kolom kedua dan ketiga menyusul 150 dan 300 ms
      if (lebar >= 1366) {
        const tunda = await page.locator(".kisi-jalur > li").evaluateAll((li) => li.slice(0, 3).map((el) => getComputedStyle(el).transitionDelay));
        expect(tunda[0]).toMatch(/^0s/);
        expect(tunda[1]).toMatch(/^0\.15s/);
        expect(tunda[2]).toMatch(/^0\.3s/);
      }

      // Gulir pelan sampai bawah: semua kartu tampil dan tidak ada transisi yang masih berjalan
      for (let langkah = 0; langkah < 80; langkah += 1) {
        const { y, maks } = await page.evaluate(() => ({ y: window.scrollY, maks: document.scrollingElement.scrollHeight - window.innerHeight }));
        if (y >= maks - 1) break;
        await page.mouse.wheel(0, Math.round(tinggi / 2));
        await page.waitForTimeout(120);
      }
      await page.waitForTimeout(1700);
      const akhir = await keadaan(page);
      expect(akhir.map((k) => k.buram)).toEqual(akhir.map(() => 1));
      expect(await transisiKartu(page)).toBe(0);
    });
  }

  test("kartu yang belum muncul langsung tampil saat menerima fokus", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("index.html#materi");
    // Kartu kolom kedua: dulu sempat tertunda 150 ms setelah menerima fokus (S5 butir 3)
    const hasil = await page.locator(".kisi-jalur > li").nth(1).evaluate(async (li) => {
      const sebelum = getComputedStyle(li).opacity;
      li.querySelector("a").focus({ preventScroll: true });
      const seketika = getComputedStyle(li).opacity;
      await new Promise((selesai) => setTimeout(selesai, 100));
      return { muncul: li.classList.contains("muncul"), sebelum, seketika, kemudian: getComputedStyle(li).opacity };
    });
    expect(hasil).toEqual({ muncul: true, sebelum: "0", seketika: "1", kemudian: "1" });
  });

  test("gerak dikurangi dan cetak: semua kartu tampil", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("index.html#materi");
    const semuaTampil = () => page.locator(KARTU).evaluateAll((li) => li.length > 0 && li.every((el) => getComputedStyle(el).opacity === "1"));
    expect(await page.locator(".kisi-jalur > li.muncul, .kisi-pintas > li.muncul").count()).toBe(0);
    expect(await semuaTampil()).toBe(true);

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.reload();
    await expect.poll(() => page.locator(".kisi-jalur > li.muncul").count()).toBeGreaterThan(0);
    await page.emulateMedia({ media: "print" });
    expect(await semuaTampil()).toBe(true);
    await page.emulateMedia({ media: "screen" });
  });

  test("dibuka langsung ke #jalur: kartu di layar tampil dalam 1,5 detik", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("index.html#jalur");
    await page.waitForTimeout(1500);
    const diLayar = (await keadaan(page)).filter((k) => k.bawah > 0 && k.atas < 900 * 0.88);
    expect(diLayar.length).toBeGreaterThan(0);
    expect(diLayar.map((k) => k.buram)).toEqual(diLayar.map(() => 1));
  });
});

/* ------------------------------ Huruf judul League Spartan (S7) ------------------------------ */

test.describe("huruf judul", () => {
  for (const [lebar, sambut, materi] of [[390, 44, 42], [1440, 88, 66]]) {
    test(`ukuran judul di ${lebar} px: halaman depan ${sambut} px, Beranda ${materi} px; League Spartan termuat`, async ({ page }) => {
      await page.setViewportSize({ width: lebar, height: 900 });
      await page.goto("index.html");
      await page.evaluate(() => document.fonts.ready);
      const ukuran = () => page.locator("#judul").evaluate((el) => Math.round(parseFloat(getComputedStyle(el).fontSize)));
      expect(await ukuran()).toBe(sambut);
      const termuat = await page.evaluate(() => [...document.fonts].some((f) => f.family.replaceAll('"', "") === "League Spartan" && f.status === "loaded"));
      expect(termuat).toBe(true);
      await page.getByRole("link", { name: "Masuk ke materi" }).click();
      await expect(page.locator("body")).toHaveAttribute("data-tampilan", "materi");
      expect(await ukuran()).toBe(materi);
    });
  }

  for (const blokir of [false, true]) {
    test(`judul tidak bergeser saat huruf dimuat${blokir ? " (berkas huruf diblokir)" : ""}`, async ({ page }) => {
      if (blokir) await page.route(/league-spartan-judul-latin\.woff2$/, (r) => r.abort());
      await page.addInitScript(() => {
        window.__geserJudul = 0;
        new PerformanceObserver((daftar) => {
          const judul = document.getElementById("judul");
          for (const e of daftar.getEntries()) {
            if (!e.hadRecentInput && e.sources.some((s) => s.node && judul?.contains(s.node))) window.__geserJudul += e.value;
          }
        }).observe({ type: "layout-shift", buffered: true });
      });
      await page.goto("index.html");
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(800);
      expect(await page.evaluate(() => window.__geserJudul)).toBeLessThan(0.02);
    });
  }

  // Beranda: kata panjang di kartu stasiun (misalnya "antiperundungan"), tombol Hapus data, dan isi kartu Nara
  // (gelembung dan pilihan jawaban NW-04) sudah melebar sebelum GT-01 pada gabungan ini (06 hanya mewajibkan
  // 320 px dan zoom 200 % terpisah); dicatat sebagai temuan di laporan GT-01. Jadi di Beranda yang diperiksa
  // hanya bagian GT-01: judul, pembuka (tanpa isi kartu Nara), ajakan gulir, ikon stasiun, dan tombol hijau.
  for (const alamat of ["index.html", "index.html#materi"]) {
    test(`320 px dengan teks 200 %: ${alamat} judul tidak terpotong dan bagian GT-01 tidak melebar`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(alamat);
      await page.evaluate(() => {
        document.documentElement.style.fontSize = "200%";
      });
      const u = await page.evaluate(() => {
        const rentang = document.createRange();
        rentang.selectNodeContents(document.getElementById("judul"));
        const kotak = [...rentang.getClientRects()].filter((k) => k.width > 0);
        const akar = document.scrollingElement;
        const melebar = [...document.querySelectorAll(".kepala-isi > *, .sambut-isi *:not(nw-tanya *), .ajak-gulir, .kisi-jalur .kartu-ikon, .kisi-pintas .kartu")]
          .filter((el) => {
            const k = el.getBoundingClientRect();
            return k.width > 0 && (k.left < -0.5 || k.right > window.innerWidth + 0.5);
          })
          .map((el) => el.outerHTML.slice(0, 60));
        return {
          kiri: Math.min(...kotak.map((k) => k.left)),
          kanan: Math.max(...kotak.map((k) => k.right)),
          lebar: window.innerWidth,
          lebih: akar.scrollWidth - akar.clientWidth,
          melebar,
        };
      });
      if (alamat === "index.html") expect(u.lebih).toBeLessThanOrEqual(0);
      expect(u.kiri).toBeGreaterThanOrEqual(0);
      expect(u.kanan).toBeLessThanOrEqual(u.lebar);
      expect(u.melebar).toEqual([]);
    });
  }
});
