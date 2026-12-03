// Uji asap ke situs yang sudah terbit di GitHub Pages (docs/spek/NW-01.md S11.6).
// Hanya berjalan bila ALAMAT_SITUS diisi (alur .github/workflows/terbit.yml).
import { test, expect } from "@playwright/test";
import { HALAMAN } from "../halaman.mjs";
import { pantau, WARNA } from "./bantu.mjs";

for (const h of HALAMAN) {
  test(`terbit: ${h.berkas} termuat tanpa galat @terbit`, async ({ page }) => {
    const catatan = pantau(page);
    const jawaban = await page.goto(h.berkas);
    expect(jawaban.status()).toBe(200);
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveTitle(h.judulTab);
    expect(catatan.konsol).toEqual([]);
    expect(catatan.skrip).toEqual([]);
    expect(catatan.gagal).toEqual([]);
    expect(catatan.lintasAsal).toEqual([]);
  });
}

test("terbit: alamat salah menampilkan 404 bergaya @terbit", async ({ page }) => {
  const jawaban = await page.goto("tidak/ada/halaman-ini/");
  expect(jawaban.status()).toBe(404);
  await expect(page.locator("h1#judul")).toHaveText("Halaman tidak ditemukan");
  expect([WARNA.kertasTerang, WARNA.kertasGelap]).toContain(await page.evaluate(() => getComputedStyle(document.body).backgroundColor));
});

test("terbit: tema gelap sistem terpakai @terbit", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("index.html");
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(WARNA.kertasGelap);
});
