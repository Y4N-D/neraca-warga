// UJ-G1–G4, UJ-V3, menu laci, sakelar tema, penyimpanan diblokir (docs/spek/NW-01.md S11.5).
import { test, expect } from "@playwright/test";
import { HALAMAN } from "../halaman.mjs";
import { bukaLaci, tungguLaciTertutup, tombolTab, pantau, WARNA } from "./bantu.mjs";

const KUNCI = "neraca-warga:v1";

test.describe("UJ-G1 tautan lewati", () => {
  for (const h of HALAMAN) {
    test(`${h.berkas}: Tab lalu Enter memindahkan fokus ke <h1> @lintas`, async ({ page, browserName }) => {
      await page.goto(h.berkas);
      await page.keyboard.press(tombolTab(browserName));
      await expect(page.locator("a.lewati")).toBeFocused();
      await expect(page.locator("a.lewati")).toBeVisible();
      await page.keyboard.press("Enter");
      await expect(page.locator("h1#judul")).toBeFocused();
    });
  }
});

test.describe("menu laci", () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test("UJ-G2: Menu dibuka lalu Esc → laci tertutup, fokus kembali ke Menu @lintas", async ({ page }) => {
    await page.goto("amati.html");
    const menu = page.locator(".tombol-menu");
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await menu.focus();
    await page.keyboard.press("Enter");
    await page.locator("#laci[open]").waitFor();
    await expect(page.locator(".laci-tutup")).toBeFocused();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await tungguLaciTertutup(page);
    await expect(menu).toBeFocused();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
  });

  test("tombol Tutup menutup laci dan fokus kembali ke Menu", async ({ page }) => {
    await page.goto("amati.html");
    await bukaLaci(page);
    await page.locator(".laci-tutup").click();
    await tungguLaciTertutup(page);
    await expect(page.locator(".tombol-menu")).toBeFocused();
  });

  test("ketuk area redup di luar lembar menutup laci", async ({ page }) => {
    await page.goto("amati.html");
    await bukaLaci(page);
    await page.mouse.click(10, 400);
    await tungguLaciTertutup(page);
    await expect(page.locator(".tombol-menu")).toHaveAttribute("aria-expanded", "false");
  });

  test("Esc ditekan dua kali beruntun tetap menutup laci dengan benar", async ({ page }) => {
    await page.goto("amati.html");
    await bukaLaci(page);
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
    await tungguLaciTertutup(page);
    await expect(page.locator(".tombol-menu")).toHaveAttribute("aria-expanded", "false");
    // Laci bisa dibuka lagi setelahnya.
    await bukaLaci(page);
    await expect(page.locator(".laci-tutup")).toBeFocused();
  });

  test("gulir halaman tidak berpindah saat laci dibuka dan ditutup", async ({ page }) => {
    await page.goto("tentang.html");
    await page.evaluate(() => window.scrollTo(0, 900));
    const sebelum = await page.evaluate(() => window.scrollY);
    // Memakai keyboard agar Playwright tidak menggulir halaman untuk mencari tombol.
    await page.locator(".tombol-menu").focus();
    await page.keyboard.press("Enter");
    await page.locator("#laci[open]").waitFor();
    await expect(page.locator(".laci-tutup")).toBeFocused();
    await page.keyboard.press("Enter");
    await tungguLaciTertutup(page);
    expect(await page.evaluate(() => window.scrollY)).toBe(sebelum);
  });

  test("tautan Jalur Belajar menggulir ke #jalur tanpa tertutup kepala halaman", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto("index.html#materi");
    await page.locator(".kepala-nav").getByRole("link", { name: "Jalur Belajar" }).click();
    await expect(page).toHaveURL(/#jalur$/);
    const kepala = await page.locator(".kepala").evaluate((el) => el.getBoundingClientRect().bottom);
    const atas = await page.locator("#judul-jalur").evaluate((el) => el.getBoundingClientRect().top);
    expect(atas).toBeGreaterThanOrEqual(kepala);
    expect(atas).toBeLessThan(kepala + 80);
  });

  test("laci yang langsung ditutup sebelum sempat bergeser masuk tetap tertutup", async ({ page }) => {
    await page.goto("amati.html");
    await page.evaluate(() => {
      document.querySelector(".tombol-menu").click();
      document.querySelector(".laci-tutup").click();
    });
    await tungguLaciTertutup(page);
    await expect(page.locator(".tombol-menu")).toHaveAttribute("aria-expanded", "false");
  });

  test("Esc saat laci masih bergeser masuk tetap menutup laci", async ({ page }) => {
    await page.goto("amati.html");
    await page.locator(".tombol-menu").click();
    await page.waitForTimeout(60);
    await page.keyboard.press("Escape");
    await tungguLaciTertutup(page);
    await expect(page.locator(".tombol-menu")).toHaveAttribute("aria-expanded", "false");
  });

  test("halaman aktif ditandai aria-current di laci", async ({ page }) => {
    await page.goto("baca-ham.html");
    await bukaLaci(page);
    await expect(page.locator('.laci-nav a[aria-current="page"]')).toHaveText("Bagian 3");
  });
});

test("UJ-G3: Selidiki → Berikutnya → uji.html, Stasiun 4 dari 6 @lintas", async ({ page }) => {
  await page.goto("selidiki.html");
  await page.locator(".bilah-bawah").getByRole("link", { name: /Berikutnya/ }).click();
  await expect(page).toHaveURL(/uji\.html$/);
  await expect(page.locator(".penanda-teks")).toHaveText("Stasiun 4 dari 6");
  await expect(page.locator('.penanda-titik li[aria-current="step"]')).toHaveText("Uji");
});

test.describe("UJ-G4 tema tanpa kedip", () => {
  async function catatBingkaiPertama(page) {
    await page.addInitScript(() => {
      requestAnimationFrame(() => {
        window.__latarAwal = getComputedStyle(document.documentElement).backgroundColor;
      });
    });
  }

  // Bingkai pertama kadang belum tergambar saat goto() selesai (peristiwa load lebih dulu).
  // Tunggu sampai nilainya terisi sebelum dibandingkan (Masalah 7 NW-02).
  async function latarAwal(page) {
    await page.waitForFunction(() => window.__latarAwal !== undefined);
    return page.evaluate(() => window.__latarAwal);
  }

  test("tema gelap sistem terpakai sejak bingkai pertama @lintas", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await catatBingkaiPertama(page);
    await page.goto("amati.html");
    expect(await latarAwal(page)).toBe(WARNA.kertasGelap);
  });

  test("pilihan Gelap tersimpan menang atas sistem terang sejak bingkai pertama", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("index.html#materi");
    await page.evaluate((k) => localStorage.setItem(k, JSON.stringify({ versi: 1, pengaturan: { tema: "gelap" } })), KUNCI);
    await catatBingkaiPertama(page);
    await page.goto("amati.html");
    expect(await latarAwal(page)).toBe(WARNA.kertasGelap);
    expect(await page.locator('meta[name="color-scheme"]').getAttribute("content")).toBe("dark");
  });

  test("pilihan Terang tersimpan menang atas sistem gelap sejak bingkai pertama", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("index.html#materi");
    await page.evaluate((k) => localStorage.setItem(k, JSON.stringify({ versi: 1, pengaturan: { tema: "terang" } })), KUNCI);
    await catatBingkaiPertama(page);
    await page.goto("amati.html");
    expect(await latarAwal(page)).toBe(WARNA.kertasTerang);
  });
});

test.describe("sakelar tema", () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test("pilihan tersimpan, pulih setelah muat ulang, dan theme-color ikut berubah", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("amati.html");
    await bukaLaci(page);
    await expect(page.getByRole("radio", { name: /Otomatis/ })).toBeChecked();
    await page.getByRole("radio", { name: "Gelap" }).check();
    await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute("content", "dark");
    const warnaBilah = await page.locator('meta[name="theme-color"]').evaluateAll((m) => m.map((x) => x.content));
    expect(warnaBilah).toEqual(["#0F1720", "#0F1720"]);
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(WARNA.kertasGelap);

    await page.reload();
    expect(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).pengaturan.tema, KUNCI)).toBe("gelap");
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(WARNA.kertasGelap);
    await bukaLaci(page);
    await expect(page.getByRole("radio", { name: "Gelap" })).toBeChecked();

    await page.getByRole("radio", { name: /Otomatis/ }).check();
    await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute("content", "light dark");
    const warnaOtomatis = await page.locator('meta[name="theme-color"]').evaluateAll((m) => m.map((x) => x.content));
    expect(warnaOtomatis).toEqual(["#FBF8F3", "#0F1720"]);
  });

  test("pilihan tema sinkron ke tab lain", async ({ context }) => {
    const tab1 = await context.newPage();
    const tab2 = await context.newPage();
    await tab1.goto("amati.html");
    await tab2.goto("uji.html");
    await bukaLaci(tab1);
    await tab1.getByRole("radio", { name: "Gelap" }).check();
    await expect(tab2.locator('meta[name="color-scheme"]')).toHaveAttribute("content", "dark", { timeout: 5000 });
  });

  test("label Otomatis menunjukkan tema perangkat", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("index.html#materi");
    await bukaLaci(page);
    await expect(page.locator(".tema-sistem-gelap")).toBeVisible();
    await expect(page.locator(".tema-sistem-terang")).toBeHidden();
    await expect(page.getByRole("radio", { name: /Otomatis/ })).toHaveAccessibleName(/ikut perangkat: gelap/);
  });
});

test("UJ-V3: CSP menolak skrip inline yang disuntikkan", async ({ page }) => {
  await page.goto("index.html");
  const hasil = await page.evaluate(async () => {
    const pelanggaran = [];
    document.addEventListener("securitypolicyviolation", (e) => pelanggaran.push(e.violatedDirective));
    const s = document.createElement("script");
    s.textContent = "window.__disuntik = true;";
    document.head.append(s);
    await new Promise((r) => setTimeout(r, 100));
    return { jalan: window.__disuntik === true, pelanggaran };
  });
  expect(hasil.jalan).toBe(false);
  expect(hasil.pelanggaran.join(" ")).toMatch(/script-src/);
});

test("localStorage diblokir: halaman tetap jalan, tema bisa diganti, peristiwa gagal sekali", async ({ page }) => {
  await page.addInitScript(() => {
    window.__jumlahGagal = 0;
    window.addEventListener("nw:penyimpanan-gagal", () => window.__jumlahGagal++);
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      get() {
        throw new DOMException("Penyimpanan diblokir", "SecurityError");
      },
    });
  });
  const catatan = pantau(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("amati.html");
  await bukaLaci(page);
  await page.getByRole("radio", { name: "Gelap" }).check();
  await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute("content", "dark");
  await page.waitForTimeout(1000);
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pagehide")));
  expect(await page.evaluate(() => window.__jumlahGagal)).toBe(1);
  expect(catatan.skrip).toEqual([]);
  expect(catatan.konsol).toEqual([]);
});
