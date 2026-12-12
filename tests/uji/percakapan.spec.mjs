// Uji mesin percakapan, kartu <nw-tanya>, dan Nara (NW-04 S13.3).
// Semua uji kartu memakai ?pratinjau=draf atau halaman uji; status naskah dipaksa lewat page.route.
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import {
  pantau, tombolTab, pasangHalamanUji, ubahData, semuaStatus, isiPenyimpanan, bacaPenyimpanan,
  tungguKartu, tungguTanggapan, gantiPenyimpanan, HALAMAN_UJI,
} from "./bantu.mjs";

const naskah = (nama) => JSON.parse(readFileSync(new URL(`../../assets/data/percakapan/${nama}.json`, import.meta.url), "utf8"));
const contoh = JSON.parse(readFileSync(new URL("./contoh/contoh-uji.json", import.meta.url), "utf8"));
const BERANDA = naskah("beranda");
const kartu = (n, id) => n.kartu.find((k) => k.id === id);
const teksTanggapan = (p) => p.tanggapan.filter((s) => typeof s.teks === "string" && !s.syarat).map((s) => s.teks);

/** Mencatat setiap nilai data-gerak dan setiap indikator berpikir yang pernah muncul. */
async function pasangPencatatGerak(page) {
  await page.addInitScript(() => {
    window.__gerak = [];
    window.__berpikir = 0;
    new MutationObserver((daftar) => {
      for (const m of daftar) {
        if (m.type === "attributes" && m.oldValue === null && m.target.getAttribute("data-gerak")) {
          window.__gerak.push(m.target.getAttribute("data-gerak"));
        }
        for (const n of m.addedNodes) if (n instanceof Element && n.classList.contains("berpikir")) window.__berpikir++;
      }
    }).observe(document, { subtree: true, childList: true, attributes: true, attributeOldValue: true, attributeFilter: ["data-gerak"] });
  });
}

async function ulangi(page) {
  await page.getByRole("button", { name: "Ulangi percakapan" }).click();
  const dialog = page.locator("dialog[open]");
  await expect(dialog).toContainText("Mulai lagi percakapan di halaman ini?");
  await expect(dialog.getByRole("button", { name: "Batal" })).toBeFocused();
  await dialog.getByRole("button", { name: "Mulai lagi" }).click();
}

test.describe("Beranda", () => {
  test("UJ-D1: kartu berisi pertanyaan di layar pertama (progres kosong dan ada), tanpa popover", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("index.html?pratinjau=draf#materi");
    const pilihan = (await tungguKartu(page, "N-BER-01")).locator(".tombol-pilihan").first();
    await expect(pilihan).toBeInViewport({ ratio: 1 });
    expect(await page.locator(":popover-open").count()).toBe(0);

    await gantiPenyimpanan(page, { progres: { stasiun: { mulai: "sedang" }, terakhir: "mulai.html" } });
    const kedua = await tungguKartu(page, "N-BER-02");
    await expect(kedua).toContainText("Terakhir kamu berada di stasiun Mulai.");
    await expect(kedua.locator(".tombol-pilihan").first()).toBeInViewport({ ratio: 1 });
    await expect(page.locator('nw-tanya[kartu="N-BER-01"] .gelembung')).toHaveCount(0);
    expect(await page.locator(":popover-open").count()).toBe(0);
  });

  test("N-BER-01 dijawab dengan tiap pilihan lewat Ulangi percakapan", async ({ page }) => {
    await pasangPencatatGerak(page);
    const catatan = pantau(page);
    await page.goto("index.html?pratinjau=draf#materi");
    const el = await tungguKartu(page, "N-BER-01");
    const pilihan = kartu(BERANDA, "N-BER-01").langkah[0].pilihan;
    for (const [i, p] of pilihan.entries()) {
      if (i > 0) {
        await ulangi(page);
        await expect(el.locator(".tombol-pilihan")).toHaveCount(pilihan.length);
        await expect(page.locator(":focus")).toHaveClass(/gelembung-nara/);
      }
      await page.evaluate(() => { window.__gerak = []; });
      await el.getByRole("button", { name: p.label }).click();
      await tungguTanggapan(page);
      const tanggapan = teksTanggapan(p);
      await expect(page.locator(":focus")).toContainText(tanggapan[0]);
      for (const t of tanggapan) await expect(el).toContainText(t);
      await expect(el.locator(".gelembung-jawaban")).toContainText(p.label);
      const gerak = await page.evaluate(() => window.__gerak);
      if (p.tanggapan.some((s) => s.aksi === "miring") || p.nilai === "belum") expect(gerak).toContain("miring");
      if (p.nilai === "tepat") expect(gerak).toContain("seimbang");
    }
    expect(catatan.skrip).toEqual([]);
    expect(catatan.konsol).toEqual([]);
  });

  test("N-BER-02: Lanjutkan membuka halaman terakhir; Lihat semua stasiun memfokus #jalur; K-NW04-1", async ({ page }) => {
    await isiPenyimpanan(page, { progres: { stasiun: { amati: "sedang" }, terakhir: "amati.html" } });
    await page.goto("index.html?pratinjau=draf#materi");
    let el = await tungguKartu(page, "N-BER-02");
    await el.getByRole("button", { name: "Lihat semua stasiun" }).click();
    await expect(page.locator("#jalur")).toBeFocused();
    await expect(page.locator("#jalur")).toBeInViewport();
    await expect(el).toContainText("Silakan pilih stasiun mana saja di bawah.");

    // K-NW04-1: sapaan kunjungan tampil lagi walaupun sudah dijawab
    await page.reload();
    el = await tungguKartu(page, "N-BER-02");
    await expect(el).toHaveAttribute("data-keadaan", "aktif");
    await el.getByRole("button", { name: "Lanjutkan: Amati" }).click();
    await expect(page).toHaveURL(/\/amati\.html$/);
  });

  test("tanpa pratinjau dan naskah draf: tidak ada kartu; naskah disetujui tampil tanpa label Draf", async ({ page }) => {
    await ubahData(page, "percakapan/beranda", semuaStatus("draf"));
    await page.goto("index.html#materi");
    await expect(page.locator(".ajak-gulir")).toBeVisible();
    await page.waitForTimeout(300);
    await expect(page.locator("nw-tanya .gelembung")).toHaveCount(0);
    await expect(page.locator("nw-tanya").first()).toBeHidden();

    await page.unrouteAll({ behavior: "wait" });
    await ubahData(page, "percakapan/beranda", semuaStatus("disetujui"));
    await page.reload();
    const el = await tungguKartu(page, "N-BER-01");
    await expect(el.locator(".label-draf")).toHaveCount(0);
  });

  test("IM-02: neraca interaktif dapat dipakai dengan keyboard", async ({ page }) => {
    await pasangPencatatGerak(page);
    await page.goto("index.html#materi");
    const hak = page.getByRole("button", { name: "Miringkan ke hak" });
    const kewajiban = page.getByRole("button", { name: "Miringkan ke kewajiban" });
    await hak.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".nara-label-hak")).toBeVisible();
    await expect(page.locator(".nara-label-kewajiban")).toBeHidden();
    await kewajiban.focus();
    await page.keyboard.press("Space");
    await expect(page.locator(".nara-label-kewajiban")).toBeVisible();
    await expect(page.locator(".nara-label-hak")).toBeHidden();
    expect(await page.evaluate(() => window.__gerak)).toEqual(["hak", "kewajiban"]);
    const kotak = await hak.boundingBox();
    expect(kotak.width).toBeGreaterThanOrEqual(44);
    expect(kotak.height).toBeGreaterThanOrEqual(44);
  });
});

test.describe("halaman uji", () => {
  test.beforeEach(async ({ page }) => {
    await pasangHalamanUji(page);
  });

  test("UJ-D2: tiga tanggapan berbeda lewat Ulangi percakapan dan kutipan modul persis", async ({ page }) => {
    await page.unrouteAll({ behavior: "wait" });
    await pasangHalamanUji(page, { ubahNaskah: (n) => { n.kartu[0].lanjut = null; } });
    await page.goto(HALAMAN_UJI);
    const el = await tungguKartu(page, "C-01");
    const L = kartu(contoh, "C-01").langkah[0];
    const kutipan = L.tanggapanBersama[0].teks;
    const dilihat = [];
    for (const [i, p] of L.pilihan.entries()) {
      if (i > 0) {
        await ulangi(page);
        await expect(el.locator(".tombol-pilihan")).toHaveCount(3);
      }
      await el.getByRole("button", { name: p.label }).click();
      await tungguTanggapan(page);
      const teks = await page.locator(":focus").innerText();
      dilihat.push(teks);
      await expect(el.locator("q.kutipan-modul")).toHaveText(kutipan);
    }
    expect(new Set(dilihat).size).toBe(3);
  });

  test("UJ-D5: isian dari Amati dan cadangannya; tidak ada { atau } di halaman", async ({ page }) => {
    await isiPenyimpanan(page, { percakapan: { selesai: ["C-01", "C-02"] }, amati: { tebakan2025: 400 } });
    await page.goto(HALAMAN_UJI);
    let el = await tungguKartu(page, "C-03");
    await el.getByRole("button", { name: "Hak atas lingkungan hidup yang baik dan sehat" }).click();
    await tungguTanggapan(page);
    await expect(el).toContainText("kamu menebak 400 kasus untuk 2025");

    await gantiPenyimpanan(page, { percakapan: { selesai: ["C-01", "C-02"] } });
    el = await tungguKartu(page, "C-03");
    await el.getByRole("button", { name: "Hak memeluk agama" }).click();
    await tungguTanggapan(page);
    await expect(el).toContainText("Kotak berikut memuat data yang juga ada di stasiun Amati.");
    expect(await page.locator("main").innerText()).not.toMatch(/[{}]/);
  });

  test("UJ-D6: jawaban perasaan dan kartu sensitif tidak disimpan; ada Tidak ingin menjawab dan Butuh bantuan?", async ({ page }) => {
    await isiPenyimpanan(page, { percakapan: { selesai: ["C-01"] } });
    await page.goto(HALAMAN_UJI);
    const el = await tungguKartu(page, "C-02");
    await el.getByRole("button", { name: "Cemas" }).click();
    await tungguTanggapan(page);
    await expect(el.getByRole("link", { name: "Butuh bantuan?" })).toHaveAttribute("href", "tentang.html#butuh-bantuan");
    await expect(el.getByRole("button", { name: "Tidak ingin menjawab" })).toBeVisible();
    await el.getByRole("button", { name: "Pernah", exact: true }).click();
    await tungguTanggapan(page);
    await expect(el.locator('nw-nara[pose="empati"]')).toHaveCount(1);
    const data = await bacaPenyimpanan(page);
    const teks = JSON.stringify(data);
    for (const kata of ["Cemas", "P-04", "pernah", "Pernah"]) expect(teks).not.toContain(kata);
    expect(data.percakapan).toEqual({ selesai: ["C-01", "C-02"] });
  });

  test("UJ-D8: kartu dapat dijawab dengan keyboard; fokus tidak hilang; pengumuman tanpa ucapan Nara @lintas", async ({ page, browserName }) => {
    await page.goto(HALAMAN_UJI);
    const el = await tungguKartu(page, "C-01");
    const tab = tombolTab(browserName);
    await page.locator("#judul").focus();
    let n = 0;
    while (!(await el.locator(".tombol-pilihan").first().evaluate((b) => b === document.activeElement)) && n++ < 20) await page.keyboard.press(tab);
    await page.keyboard.press("Enter");
    await tungguTanggapan(page);
    expect(await page.evaluate(() => document.activeElement !== document.body)).toBe(true);

    const c2 = await tungguKartu(page, "C-02");
    n = 0;
    while (!(await c2.locator(".tombol-pilihan").first().evaluate((b) => b === document.activeElement)) && n++ < 20) await page.keyboard.press(tab);
    await page.keyboard.press("Space");
    await page.waitForFunction(() => document.activeElement?.closest('nw-tanya[kartu="C-02"]') && document.activeElement.classList.contains("gelembung-nara"));
    const pengumuman = await page.locator("#pengumuman").innerText();
    for (const t of ["Tepat!", "Belum tepat", "Asyik!", "kabarmu"]) expect(pengumuman).not.toContain(t);
  });

  test("UJ-D9: gerak berkurang tanpa indikator berpikir dan tanpa putaran, pose akhir sesuai nilai", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await pasangPencatatGerak(page);
    await page.goto(HALAMAN_UJI);
    const el = await tungguKartu(page, "C-01");
    await el.getByRole("button", { name: "Semua orang jadi lebih senang" }).click();
    await tungguTanggapan(page);
    expect(await page.evaluate(() => window.__berpikir)).toBe(0);
    await expect(el.locator(".tanya-avatar")).toHaveAttribute("pose", "miring");
    const animasi = await el.locator(".tanya-avatar").evaluate((n) => n.getAnimations({ subtree: true }).length);
    expect(animasi).toBe(0);
  });

  test("tanpa gerak berkurang: indikator berpikir muncul lalu hilang", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await pasangPencatatGerak(page);
    await page.goto(HALAMAN_UJI);
    const el = await tungguKartu(page, "C-01");
    await el.getByRole("button", { name: "Muncul pertikaian dan konflik" }).click();
    await tungguTanggapan(page);
    expect(await page.evaluate(() => window.__berpikir)).toBe(1);
    await expect(el.locator(".berpikir")).toHaveCount(0);
    await expect(el.locator(".tanya-avatar")).toHaveAttribute("pose", "seimbang");
  });

  test("potongan: tersembunyi lalu terbuka; Tampilkan semua teks; kartu tetap bisa dijawab", async ({ page }) => {
    await page.goto(HALAMAN_UJI);
    const el = await tungguKartu(page, "C-01");
    await expect(page.locator("#potongan-satu")).toBeHidden();
    await expect(page.locator("#potongan-dua")).toBeHidden();
    await el.getByRole("button", { name: "Muncul pertikaian dan konflik" }).click();
    await tungguTanggapan(page);
    await expect(page.locator("#potongan-satu")).toBeVisible();
    await expect(page.locator("#potongan-dua")).toBeHidden();

    await page.getByRole("button", { name: "Tampilkan semua teks" }).click();
    await expect(page.locator("#potongan-dua")).toBeVisible();
    await expect(page.locator("#potongan-dua")).toBeFocused();
    await expect(page.getByRole("button", { name: "Tampilkan semua teks" })).toHaveCount(0);
    const c2 = await tungguKartu(page, "C-02");
    await c2.getByRole("button", { name: "Senang" }).click();
    await tungguTanggapan(page);
  });

  test("potongan: jangkar di alamat membuka semua; tanpa JavaScript semua tampil", async ({ page, browser }) => {
    await page.goto(`${HALAMAN_UJI}#potongan-dua`);
    await tungguKartu(page, "C-01");
    await expect(page.locator("#potongan-satu")).toBeVisible();
    await expect(page.locator("#potongan-dua")).toBeVisible();

    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const tanpaJs = await ctx.newPage();
    await pasangHalamanUji(tanpaJs);
    await tanpaJs.goto(new URL(HALAMAN_UJI, page.url()).href);
    await expect(tanpaJs.locator("#potongan-satu")).toBeVisible();
    await expect(tanpaJs.locator("#potongan-dua")).toBeVisible();
    await ctx.close();
  });

  test("potongan: pencarian di halaman membuka potongan lewat beforematch (Chromium)", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "hidden=until-found hanya didukung Chromium");
    await page.goto(HALAMAN_UJI);
    await tungguKartu(page, "C-01");
    await expect(page.locator("#potongan-dua")).toHaveAttribute("hidden", "until-found");
    await page.goto(`${HALAMAN_UJI}#:~:text=kenari%20biru`);
    await tungguKartu(page, "C-01");
    await expect(page.locator("#potongan-dua")).toBeVisible();
    await expect(page.locator("#potongan-satu")).toBeHidden();
  });

  test("semua jenis langkah: tanya-banyak, tanya-teks (gema aman), tanya-geser", async ({ page }) => {
    await isiPenyimpanan(page, { percakapan: { selesai: ["C-01", "C-02", "C-03"] } });
    await page.goto(HALAMAN_UJI);
    const el = await tungguKartu(page, "C-04");

    // tanya-banyak: kirim tanpa pilihan ditolak validasi asli
    await el.getByRole("button", { name: "Kirim jawaban" }).click();
    await expect(el.locator(".gelembung-jawaban")).toHaveCount(0);
    await el.getByRole("checkbox", { name: "Hak atas rasa aman" }).check();
    await el.getByRole("checkbox", { name: "Hak mendapat pendidikan" }).check();
    await el.getByRole("checkbox", { name: "Lainnya (tulis sendiri)" }).check();
    await expect(el.getByRole("textbox", { name: "Lainnya (tulis sendiri)" })).toBeFocused();
    await page.keyboard.type("hak bermain");
    await el.getByRole("button", { name: "Kirim jawaban" }).click();
    await tungguTanggapan(page);
    await expect(el).toContainText("Kamu memilih: Hak atas rasa aman, Hak mendapat pendidikan, dan hak bermain.");

    // tanya-teks: teks berbahaya tampil sebagai teks biasa
    const kotak = el.locator("textarea");
    await kotak.fill("<b>uji</b>");
    await el.getByRole("button", { name: "Kirim jawaban" }).click();
    await tungguTanggapan(page);
    await expect(el).toContainText('Kamu menulis: "<b>uji</b>".');
    await expect(el.locator(".gelembung b")).toHaveCount(0);

    // tanya-geser
    const geser = el.getByRole("slider");
    await geser.fill("640");
    await expect(el.locator("output")).toHaveText("640");
    await el.getByRole("button", { name: "Kirim jawaban" }).click();
    await tungguTanggapan(page);
    await expect(el).toContainText("Tebakanmu sangat dekat!");
    expect(await page.locator("main").innerText()).not.toMatch(/[{}]/);
  });

  test("langkah tunggu, tombol Lanjut, dan langkah periksa; kartu draf tidak tampil tanpa pratinjau", async ({ page }) => {
    await isiPenyimpanan(page, { percakapan: { selesai: ["C-01", "C-02", "C-03", "C-04"] } });
    await page.goto(HALAMAN_UJI);
    await expect(page.locator("nw-contoh-tunggu")).toBeVisible();
    await page.getByRole("button", { name: "Selesaikan tugas contoh" }).click();
    const lanjut = page.locator('nw-tanya[kartu="C-05"]').getByRole("button", { name: "Lanjut" });
    await expect(lanjut).toBeVisible();
    await lanjut.click();
    const c6 = await tungguKartu(page, "C-06");
    await expect(c6).toContainText("Kolom hak yang terganggu masih kosong. Mau mengisinya dulu?");
    await c6.getByRole("button", { name: "Lanjut saja" }).click();
    await expect(c6.locator(".gelembung-jawaban")).toContainText("Lanjut saja");
    await page.waitForTimeout(300);
    await expect(page.locator('nw-tanya[kartu="C-07"] .gelembung')).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Ulangi percakapan" })).toBeVisible();
  });

  test("pratinjau: kartu draf tampil dengan label Draf", async ({ page }) => {
    await isiPenyimpanan(page, { percakapan: { selesai: ["C-01", "C-02", "C-03", "C-04", "C-05", "C-06"] } });
    await page.goto(`${HALAMAN_UJI}?pratinjau=draf`);
    const el = await tungguKartu(page, "C-07");
    await expect(el.locator(".label-draf")).toHaveText("Draf");
  });

  test("UJ-D10: Mode kelas: pita, N-MUL-05 tanpa pilihan, Ungkap, tidak ada yang disimpan", async ({ page }) => {
    await isiPenyimpanan(page, { pengaturan: { tema: "otomatis", modeKelas: true }, percakapan: { selesai: ["C-01"] } });
    await page.goto(HALAMAN_UJI);
    await expect(page.locator('.pita[data-pita="mode-kelas"]')).toContainText("Mode kelas aktif");
    const el = await tungguKartu(page, "C-02");
    await el.getByRole("button", { name: "Senang" }).click();
    await tungguTanggapan(page);
    await expect(el).toContainText("Renungkan dalam hati saja. Kamu tidak perlu menjawab.");
    await expect(el.getByRole("button", { name: "Pernah", exact: true })).toHaveCount(0);
    await el.getByRole("button", { name: "Lanjut" }).click();
    const c3 = await tungguKartu(page, "C-03");
    await c3.getByRole("button", { name: "Hak memeluk agama" }).click();
    await tungguTanggapan(page);
    const c4 = await tungguKartu(page, "C-04");
    await c4.getByRole("checkbox", { name: "Hak atas rasa aman" }).check();
    await c4.getByRole("button", { name: "Kirim jawaban" }).click();
    await tungguTanggapan(page);
    await expect(c4).toContainText("Diskusikan bersama, lalu ketuk");
    await expect(c4.getByRole("button", { name: "Ungkap" })).toBeVisible();
    await expect(c4.locator("textarea")).toHaveCount(0);
    const data = await bacaPenyimpanan(page);
    expect(data.percakapan).toEqual({ selesai: ["C-01"] });
    expect(data.amati).toBeUndefined();
  });

  test("luring: tanggapan luring menggantikan tanggapan pilihan", async ({ page, context }) => {
    const luring = kartu(naskah("amati"), "N-AMT-04").langkah[0].luring;
    await page.unrouteAll({ behavior: "wait" });
    await pasangHalamanUji(page, { ubahNaskah: (n) => { n.kartu[0].langkah[0].luring = luring; } });
    await page.goto(HALAMAN_UJI);
    const el = await tungguKartu(page, "C-01");
    await context.setOffline(true);
    await el.getByRole("button", { name: "Tidak ada bedanya" }).click();
    await tungguTanggapan(page);
    await expect(el).toContainText(luring.tanggapan[0].teks);
    await expect(el).not.toContainText("Hmm, belum pas.");
    await context.setOffline(false);
  });
});

// NW-06 S9: UJ-D2 dan UJ-D8 di mulai.html asli; S5.5 mesin gagal dimuat
test.describe("mulai.html asli (NW-06)", () => {
  const MULAI = naskah("mulai");
  const sebelum = (id) => MULAI.kartu.map((k) => k.id).slice(0, MULAI.kartu.findIndex((k) => k.id === id)).filter((x) => x !== "N-MUL-01");

  test("UJ-D2: N-MUL-07 memberi tiga tanggapan berbeda dan kutipan modul persis", async ({ browser }) => {
    const L = kartu(MULAI, "N-MUL-07").langkah[0];
    const dilihat = [];
    for (const p of L.pilihan) {
      const konteks = await browser.newContext({ reducedMotion: "reduce" });
      const page = await konteks.newPage();
      await isiPenyimpanan(page, { percakapan: { selesai: sebelum("N-MUL-07") } });
      await page.goto("mulai.html");
      await (await tungguKartu(page, "N-MUL-01")).locator(".wajah").first().click();
      const el = await tungguKartu(page, "N-MUL-07");
      await el.getByRole("button", { name: p.label }).click();
      await expect(el.locator("q.kutipan-modul")).toHaveText(L.tanggapanBersama[0].teks);
      dilihat.push(await el.locator(".gelembung-nara").nth(1).innerText());
      await konteks.close();
    }
    expect(new Set(dilihat).size).toBe(3);
  });

  test("UJ-D8: kartu Mulai dijawab dengan keyboard; fokus tidak hilang @lintas", async ({ page, browserName }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await isiPenyimpanan(page, { percakapan: { selesai: ["N-MUL-02", "N-MUL-03"] } });
    await page.goto("mulai.html");
    const tab = tombolTab(browserName);
    const k1 = await tungguKartu(page, "N-MUL-01");
    await page.locator("#judul").focus();
    let n = 0;
    while (!(await k1.locator("input[type=radio]").first().evaluate((b) => b === document.activeElement)) && n++ < 25) await page.keyboard.press(tab);
    await page.keyboard.press("Space");
    await expect(k1.locator(".wajah.dipilih")).toHaveCount(1);
    for (const id of ["N-MUL-04", "N-MUL-05", "N-MUL-06", "N-MUL-07"]) {
      const el = await tungguKartu(page, id);
      n = 0;
      while (!(await el.locator(".tombol-pilihan").first().evaluate((b) => b === document.activeElement)) && n++ < 40) await page.keyboard.press(tab);
      await page.keyboard.press("Enter");
      await page.waitForFunction((k) => document.activeElement?.closest(`nw-tanya[kartu="${k}"]`) && document.activeElement.classList.contains("gelembung-nara"), id);
      expect(await page.evaluate(() => document.activeElement !== document.body)).toBe(true);
    }
  });

  test("S5.5: naskah gagal dimuat, misi dan komponen tampil di tempat asalnya", async ({ page }) => {
    await page.route(/\/assets\/data\/percakapan\/mulai\.json$/, (r) => r.abort());
    await page.goto("mulai.html");
    await expect(page.locator("html")).toHaveAttribute("data-percakapan-gagal", "");
    await expect(page.locator(".misi-tanpa-js")).toBeVisible();
    await expect(page.locator("nw-cek-perasaan .wajah")).toHaveCount(6);
    await expect(page.locator("nw-cek-perasaan")).toBeVisible();
    await expect(page.locator(".catatan-pemantik").first()).toBeVisible();
  });
});
