// Stasiun 2 Amati (docs/spek/NW-06.md S9: UJ-A1 s.d. UJ-A6, UJ-S1, UJ-S2).
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { pantau, tungguKartu, isiPenyimpanan, bacaPenyimpanan, KUNCI_SIMPAN } from "./bantu.mjs";

const NASKAH = JSON.parse(readFileSync(new URL("../../assets/data/percakapan/amati.json", import.meta.url), "utf8"));
const PISA = JSON.parse(readFileSync(new URL("../../assets/data/pisa.json", import.meta.url), "utf8"));
const kartu = (id) => NASKAH.kartu.find((k) => k.id === id);
const RENTANG = kartu("N-AMT-01").langkah[0].rentang;
const SEMUA = NASKAH.kartu.map((k) => k.id);
const sampai = (id) => SEMUA.slice(0, SEMUA.indexOf(id));

test.use({ reducedMotion: "reduce" });

/** Menebak lewat penggeser asli (keyboard: Home lalu panah kanan per langkah 10). */
async function tebak(page, nilai) {
  const geser = page.locator("#tebakan-2025");
  await geser.fill(String(nilai));
  await expect(geser).toHaveAttribute("aria-valuetext", `Tebakanku: ${nilai} kasus`);
  await page.getByRole("button", { name: "Lihat kenyataannya" }).click();
}

test.describe("Tebak dulu!", () => {
  // Penggeser melangkah 10, jadi batas rentang 591 dan 691 dicapai lewat 590/600 dan 690/700 (dicatat di laporan)
  for (const nilai of [600, 300, 900, 590, 690, 700, 0, 1000]) {
    test(`UJ-A1: tebakan ${nilai} memberi tanggapan sesuai rentang`, async ({ page }) => {
      await page.goto("amati.html");
      const k1 = await tungguKartu(page, "N-AMT-01");
      const grafik = page.locator("nw-grafik-tebak");
      await expect(grafik).toHaveAttribute("data-keadaan", "tanya");
      await expect(grafik.locator(".batang:last-child .batang-nilai")).toHaveText("?");
      await tebak(page, nilai);
      const r = RENTANG.find((x) => nilai >= x.min && nilai <= x.max);
      await expect(k1.locator(".gelembung-nara").filter({ hasText: r.tanggapan[0].teks })).toHaveCount(1);
      await expect(grafik).toHaveAttribute("data-keadaan", "terungkap");
      await expect(grafik.locator(".batang:last-child .batang-nilai")).toHaveText("641");
      await expect(grafik.locator(".garis-tebakan")).toBeVisible();
      await expect(grafik.locator(".garis-tebakan")).toHaveText(`Tebakanku: ${nilai} kasus`);
      await expect(page.locator("#tebakan-2025")).toBeDisabled();
      expect((await bacaPenyimpanan(page)).amati.tebakan2025).toBe(nilai);
    });
  }

  test("UJ-A1: kunjungan ulang menampilkan grafik terungkap dengan tebakan lama", async ({ page }) => {
    await page.goto("amati.html");
    await tungguKartu(page, "N-AMT-01");
    await tebak(page, 420);
    await tungguKartu(page, "N-AMT-02");
    await page.reload();
    await tungguKartu(page, "N-AMT-01");
    const grafik = page.locator("nw-grafik-tebak");
    await expect(grafik).toHaveAttribute("data-keadaan", "terungkap");
    await expect(page.locator("#tebakan-2025")).toHaveValue("420");
    await expect(grafik.locator(".garis-tebakan")).toHaveText("Tebakanku: 420 kasus");
  });

  test("penggeser bisa dengan keyboard dan tabel data tersedia", async ({ page }) => {
    await page.goto("amati.html");
    await tungguKartu(page, "N-AMT-01");
    const geser = page.locator("#tebakan-2025");
    await geser.focus();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await expect(geser).toHaveAttribute("aria-valuetext", "Tebakanku: 120 kasus");
    await expect(page.locator(".tebak-nilai strong")).toHaveText("120");
    await expect(geser).toHaveAccessibleName("Pada 2020 tercatat 91 kasus. Menurutmu, berapa kasus pada 2025?");
    await page.getByText("Lihat tabel data").first().click();
    await expect(page.locator(".rincian-data .tabel").first().locator("tbody tr")).toHaveCount(6);
  });
});

test.describe("video", () => {
  test("UJ-A2: nol permintaan ke luar sebelum diketuk; sesudahnya iframe youtube-nocookie bertitle dan terfokus", async ({ page }) => {
    const luar = [];
    await page.route((url) => !url.host.startsWith("localhost"), (r) => { luar.push(r.request().url()); return r.abort(); });
    await page.goto("amati.html");
    await tungguKartu(page, "N-AMT-01");
    await page.locator(".video-sampul").scrollIntoViewIfNeeded();
    await page.waitForLoadState("networkidle");
    expect(luar).toEqual([]);
    await expect(page.locator(".video-sampul")).toHaveAccessibleName(/Ketuk untuk memutar video/);
    await page.locator(".video-sampul").click();
    const f = page.locator("nw-video iframe");
    await expect(f).toHaveAttribute("src", /^https:\/\/www\.youtube-nocookie\.com\/embed\/uG8lYTLmUBk\?/);
    await expect(f).toHaveAttribute("title", "Video materi Tantangan Pemenuhan Hak dan Kewajiban Warga Negara");
    await expect(f).toBeFocused();
    expect(luar.every((u) => u.startsWith("https://www.youtube-nocookie.com/"))).toBe(true);
  });

  test("UJ-A3: luring, pesan luring menggantikan tombol dan N-AMT-04 memakai tanggapan luring", async ({ page, context }) => {
    await isiPenyimpanan(page, { percakapan: { selesai: sampai("N-AMT-04") }, amati: { tebakan2025: 600 } });
    await page.goto("amati.html");
    await tungguKartu(page, "N-AMT-01");
    await context.setOffline(true);
    await expect(page.locator(".video-luring")).toBeVisible();
    await expect(page.locator(".video-sampul")).toBeHidden();
    await expect(page.locator(".ringkasan-video")).toBeVisible();
    const k4 = await tungguKartu(page, "N-AMT-04");
    await k4.locator(".tombol-pilihan").first().click();
    await expect(k4).toContainText(kartu("N-AMT-04").langkah[0].luring.tanggapan[0].teks);
    await context.setOffline(false);
    await expect(page.locator(".video-sampul")).toBeVisible();
    await expect(page.locator(".video-luring")).toBeHidden();
  });

  for (const [awal, harap] of [["b", "tebakanmu sebelum menonton juga tepat"], ["a", "Jawabanmu berubah"]]) {
    test(`UJ-A5: tebakan sebelum video ${awal.toUpperCase()} lalu B`, async ({ page }) => {
      await isiPenyimpanan(page, { percakapan: { selesai: sampai("N-AMT-04") }, amati: { tebakan2025: 600 } });
      await page.goto("amati.html");
      const k4 = await tungguKartu(page, "N-AMT-04");
      await k4.locator(".tombol-pilihan").nth(awal === "a" ? 0 : 1).click();
      await k4.getByRole("button", { name: "Aku sudah membaca ringkasannya" }).click();
      const k5 = await tungguKartu(page, "N-AMT-05");
      await k5.getByRole("button", { name: "(B) Hak dan kewajiban dijalankan seimbang" }).click();
      await expect(k5).toContainText(harap);
    });
  }
});

test.describe("tanggapan awal dan PISA", () => {
  test("UJ-A4: chip, Lainnya, dan teks pulih setelah dimuat ulang; lencana Pengamat Jeli", async ({ page }) => {
    await isiPenyimpanan(page, { percakapan: { selesai: sampai("N-AMT-07") }, amati: { tebakan2025: 600 }, progres: { peristiwa: ["terungkap:nw-grafik-tebak"] } });
    await page.goto("amati.html");
    const k7 = await tungguKartu(page, "N-AMT-07");
    await k7.getByLabel("Hak atas rasa aman").check();
    await k7.getByLabel("Hak mendapat pendidikan").check();
    await k7.getByRole("checkbox", { name: "Lainnya (tulis sendiri)" }).check();
    await k7.locator(".chip-tulis").fill("Hak bermain");
    // tanda terpilih tidak mengubah lebar chip (catatan masalah no. 16)
    const chip = k7.locator(".chip").filter({ hasText: "Hak atas rasa aman" });
    await expect(chip).toHaveCSS("font-weight", "400");
    await k7.locator(".formulir-tanya .tombol-utama").last().click();
    const k8 = await tungguKartu(page, "N-AMT-08");
    await k8.getByLabel("Menaati norma dan hukum").check();
    await k8.locator(".formulir-tanya .tombol-utama").last().click();
    const k9 = await tungguKartu(page, "N-AMT-09");
    await k9.locator("textarea").fill("Semua harus saling menghormati.");
    await k9.locator(".formulir-tanya .tombol-utama").last().click();
    await tungguKartu(page, "N-AMT-10");
    const simpan = await bacaPenyimpanan(page);
    expect(simpan.lencana).toContain("pengamat-jeli");
    await page.reload();
    await tungguKartu(page, "N-AMT-01");
    for (const t of ["Hak atas rasa aman", "Hak mendapat pendidikan", "Hak bermain", "Menaati norma dan hukum", "Semua harus saling menghormati."]) {
      await expect(page.locator("#tanggapan-awal")).toContainText(t);
    }
  });

  test("UJ-A6: N-AMT-10 membuka grafik PISA; tujuh nilai tertulis, jumlah 100", async ({ page }) => {
    await isiPenyimpanan(page, { percakapan: { selesai: sampai("N-AMT-10") }, amati: { tebakan2025: 600 } });
    await page.goto("amati.html");
    const potongan = page.locator('[data-potongan="amt-pisa"]');
    await expect(potongan).toBeHidden();
    const k10 = await tungguKartu(page, "N-AMT-10");
    await k10.locator(".tombol-pilihan").first().click();
    await expect(potongan).toBeVisible();
    const nilai = await potongan.locator(".pisa-nilai").allInnerTexts();
    expect(nilai).toEqual(PISA.bentuk.map((b) => `${b.persen}%`));
    expect(PISA.bentuk.reduce((s, b) => s + b.persen, 0)).toBe(100);
    await expect(potongan.locator(".pisa-label")).toHaveText(PISA.bentuk.map((b) => b.label));
  });
});

test.describe("status dan ulangi", () => {
  for (const kelas of [false, true]) {
    test(`UJ-S1: Amati Selesai setelah N-AMT-12${kelas ? ", tidak berubah di Mode kelas" : ""}`, async ({ page }) => {
      await isiPenyimpanan(page, { pengaturan: { modeKelas: kelas }, percakapan: { selesai: sampai("N-AMT-12") }, amati: { tebakan2025: 600 } });
      await page.goto("amati.html");
      const k12 = await tungguKartu(page, "N-AMT-12");
      await k12.getByRole("button", { name: "Buka Ruang Baca dulu" }).click();
      await page.waitForURL(/ruang-baca\.html/);
      const simpan = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), KUNCI_SIMPAN);
      if (kelas) expect(simpan.progres?.stasiun?.amati).not.toBe("selesai");
      else expect(simpan.progres.stasiun.amati).toBe("selesai");
    });
  }

  test("UJ-S2: Ulangi percakapan, grafik kembali bertanya", async ({ page }) => {
    const catatan = pantau(page);
    await isiPenyimpanan(page, { percakapan: { selesai: SEMUA }, amati: { tebakan2025: 600 } });
    await page.goto("amati.html");
    await tungguKartu(page, "N-AMT-01");
    await expect(page.locator("nw-grafik-tebak")).toHaveAttribute("data-keadaan", "terungkap");
    await page.getByRole("button", { name: "Ulangi percakapan" }).click();
    await page.locator("dialog[open]").getByRole("button", { name: "Mulai lagi" }).click();
    await tungguKartu(page, "N-AMT-01");
    const grafik = page.locator("nw-grafik-tebak");
    await expect(grafik).toHaveAttribute("data-keadaan", "tanya");
    await expect(page.locator("#tebakan-2025")).toBeEnabled();
    await tebak(page, 300);
    await expect(page.locator('nw-tanya[kartu="N-AMT-01"]')).toContainText(RENTANG.find((r) => r.min === 0).tanggapan[0].teks);
    expect(catatan.skrip).toEqual([]);
  });

  test("tanpa JavaScript: grafik lengkap dengan angka, kendali tebak dan sampul video tersembunyi", async ({ browser }) => {
    const konteks = await browser.newContext({ javaScriptEnabled: false });
    const page = await konteks.newPage();
    await page.goto("amati.html");
    await expect(page.locator(".batang:last-child .batang-nilai")).toHaveText("641");
    await expect(page.locator(".tebak-kendali")).toBeHidden();
    await expect(page.locator(".video-sampul")).toBeHidden();
    await expect(page.locator("nw-video .cadangan")).toBeVisible();
    await expect(page.locator(".ringkasan-video")).toBeVisible();
    await konteks.close();
  });
});
