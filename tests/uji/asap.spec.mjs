// AU-05, AU-08, UJ-V2 · Uji asap semua halaman (docs/spek/NW-01.md S11.5).
import { test, expect } from "@playwright/test";
import { HALAMAN } from "../halaman.mjs";
import { pantau, pasangPencatatCsp, WARNA } from "./bantu.mjs";

for (const h of HALAMAN) {
  test(`${h.berkas} termuat tanpa galat @lintas`, async ({ page }) => {
    await pasangPencatatCsp(page);
    const catatan = pantau(page);
    const jawaban = await page.goto(h.berkas);
    expect(jawaban.status(), "status HTTP").toBe(200);
    await page.waitForLoadState("networkidle");

    await expect(page).toHaveTitle(h.judulTab);
    await expect(page.locator("h1#judul")).toHaveText(h.judul);
    expect(catatan.konsol, "galat konsol").toEqual([]);
    expect(catatan.skrip, "galat skrip").toEqual([]);
    expect(catatan.gagal, "permintaan gagal").toEqual([]);
    expect(catatan.lintasAsal, "AU-08 permintaan ke luar situs").toEqual([]);
    expect(await page.evaluate(() => window.__pelanggaranCsp), "pelanggaran CSP").toEqual([]);

    // UJ-V2: tanpa cookie; tanpa interaksi, tidak ada data yang disimpan.
    expect(await page.evaluate(() => document.cookie)).toBe("");
    expect(await page.evaluate(() => localStorage.length)).toBe(0);
  });
}

test("alamat salah di subfolder menampilkan 404 bergaya dengan tautan ke Beranda @lintas", async ({ page, baseURL }) => {
  const catatan = pantau(page);
  const jawaban = await page.goto("tidak/ada/halaman-ini/");
  expect(jawaban.status()).toBe(404);
  await expect(page.locator("h1#judul")).toHaveText("Halaman tidak ditemukan");
  const latar = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect([WARNA.kertasTerang, WARNA.kertasGelap]).toContain(latar);
  const tujuan = await page.getByRole("link", { name: "Ke Beranda" }).evaluate((a) => a.href);
  expect(tujuan).toBe(new URL("index.html", baseURL).href);
  expect(catatan.gagal).toEqual([]);
  expect(catatan.skrip).toEqual([]);
});
