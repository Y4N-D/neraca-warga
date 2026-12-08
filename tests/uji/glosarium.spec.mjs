// Uji NW-05 Glosarium (docs/spek/NW-05.md S5, S11): UJ-R1, isi HTML = glosarium.json, jangkar, bahasa asing.
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

const GLO = JSON.parse(readFileSync(new URL("../../assets/data/glosarium.json", import.meta.url), "utf8"));

/** Mencatat setiap teks yang ditulis ke #pengumuman. */
async function pasangPencatatPengumuman(page) {
  await page.addInitScript(() => {
    window.__pengumuman = [];
    document.addEventListener("DOMContentLoaded", () => {
      const el = document.getElementById("pengumuman");
      new MutationObserver(() => { if (el.textContent) window.__pengumuman.push(el.textContent); })
        .observe(el, { childList: true, characterData: true, subtree: true });
    });
  });
}

test("isi glosarium di HTML sama persis dengan glosarium.json (19 istilah)", async ({ page }) => {
  await page.goto("glosarium.html");
  const isi = await page.locator(".glosarium-butir").evaluateAll((b) => b.map((x) => ({
    id: x.id, istilah: x.querySelector("dt").textContent, pengertian: x.querySelector("dd").textContent,
  })));
  // Di data, istilah asing ditulis *miring*; di HTML menjadi <span lang> tanpa tanda bintang.
  expect(isi).toEqual(GLO.istilah.map(({ id, istilah, pengertian }) => ({ id, istilah: istilah.replace(/\*([^*]+)\*/g, "$1"), pengertian })));
  expect(isi).toHaveLength(19);
  await expect(page.locator('#perundungan dt span[lang="en"]')).toHaveText("bullying");
});

test("UJ-R1: mengetik \"hak\" menyaring istilah dan jumlahnya diumumkan sekali @lintas", async ({ page }) => {
  await pasangPencatatPengumuman(page);
  await page.goto("glosarium.html");
  const kolom = page.getByLabel("Cari istilah");
  await kolom.pressSequentially("hak", { delay: 60 });
  const tampil = page.locator(".glosarium-butir:visible dt");
  const harap = GLO.istilah.map((i) => i.istilah.replace(/\*/g, "")).filter((i) => i.toLowerCase().includes("hak"));
  await expect(tampil).toHaveText(harap);
  await expect(page.locator(".hasil-cari")).toHaveText(`${harap.length} istilah ditemukan.`);
  await page.waitForTimeout(1200);
  expect(await page.evaluate(() => window.__pengumuman)).toEqual([`${harap.length} istilah ditemukan.`]);
});

test("pencarian tanpa hasil dan kolom dikosongkan", async ({ page }) => {
  await page.goto("glosarium.html");
  const kolom = page.getByLabel("Cari istilah");
  await kolom.fill("zzz");
  await expect(page.locator(".hasil-cari")).toHaveText("Tidak ada istilah yang cocok.");
  await expect(page.locator(".glosarium-butir:visible")).toHaveCount(0);
  await kolom.fill("");
  await expect(page.locator(".glosarium-butir:visible")).toHaveCount(19);
  await expect(page.locator(".hasil-cari")).toBeHidden();
});

test("jangkar ke istilah yang sedang tersaring mengosongkan pencarian", async ({ page }) => {
  await page.goto("glosarium.html");
  await page.getByLabel("Cari istilah").fill("hak");
  await expect(page.locator("#tawuran")).toBeHidden();
  await page.evaluate(() => { location.hash = "#tawuran"; });
  await expect(page.locator("#tawuran")).toBeVisible();
  await expect(page.getByLabel("Cari istilah")).toHaveValue("");
  await expect(page.locator("#tawuran")).toBeInViewport();
});

test("tautan definisi istilah membuka butir glosarium @lintas", async ({ page }) => {
  await page.goto("glosarium.html#kejaksaan");
  await expect(page.locator("#kejaksaan")).toBeInViewport();
  await expect(page.locator("#kejaksaan")).toHaveCSS("border-inline-start-width", "4px");
});
