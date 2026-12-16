// Uji NW-10 Berkarya (docs/spek/NW-10.md S10; 05 §4 NW-10; 06 §4.7, §4.10, §4.11).
// Tanda @lintas: juga dijalankan di Firefox dan WebKit (06 §2 D3).
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { isiPenyimpanan, bacaPenyimpanan, tungguKartu, tungguTanggapan, tombolTab, KUNCI_SIMPAN } from "./bantu.mjs";

const kartu = (page, id) => page.locator(`nw-tanya[kartu="${id}"]`);
const cek = (page) => page.locator("nw-ceklis input[type=checkbox]");
const SEIMBANG = "Seimbang! Ada pasal tentang hak dan ada pasal tentang kewajiban.";

async function pilih(page, id, label) {
  await kartu(page, id).getByRole("button", { name: label, exact: true }).click();
  await tungguTanggapan(page);
}

async function pilihPasal(page, daftar) {
  const k = await tungguKartu(page, "N-BRK-03");
  for (const p of daftar) await k.getByText(`Pasal ${p} (`, { exact: false }).click();
  await k.getByRole("button", { name: "Kirim jawaban" }).click();
  await tungguTanggapan(page);
}

/** Sampai N-BRK-03 terjawab: Poster, BD-1, Pasal 28B + 28J. */
async function sampaiCeklis(page) {
  await page.goto("berkarya.html");
  await tungguKartu(page, "N-BRK-01");
  await pilih(page, "N-BRK-01", "Poster");
  await tungguKartu(page, "N-BRK-02");
  await pilih(page, "N-BRK-02", "BD-1 · Kasus kekerasan di satuan pendidikan");
  await pilihPasal(page, ["28B", "28J"]);
}

function pasangPencatatCls() {
  window.__e = [];
  new PerformanceObserver((d) => {
    for (const e of d.getEntries()) if (!e.hadRecentInput) window.__e.push({ v: e.value, t: e.startTime });
  }).observe({ type: "layout-shift", buffered: true });
}
function clsSesi() {
  let maks = 0, jendela = 0, awal = -1e9, akhir = -1e9;
  for (const x of window.__e) {
    if (x.t - akhir > 1000 || x.t - awal > 5000) { jendela = 0; awal = x.t; }
    jendela += x.v;
    akhir = x.t;
    maks = Math.max(maks, jendela);
  }
  return maks;
}

test.describe("NW-10 Berkarya", () => {
  test("UJ-K1: Salin di kartu BD-1 bernama jelas, menyalin teks dan sumbernya, memberi tanda Disalin!", async ({ page, browserName, context }) => {
    test.skip(browserName !== "chromium", "Izin membaca papan klip hanya di Chromium");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("berkarya.html");
    await tungguKartu(page, "N-BRK-01");
    const tombol = page.getByRole("button", { name: "Salin BD-1", exact: true });
    await expect(tombol).toBeVisible();
    await expect(page.getByRole("button", { name: /^Salin BD-[1-6]$/ })).toHaveCount(6);
    await tombol.click();
    await expect(page.locator("#bank-data .kartu-bd").first().locator(".salin-tip")).toHaveText("Disalin!");
    const harap = (await page.locator("#bd-1-teks").innerText()).trim();
    expect((await page.evaluate(() => navigator.clipboard.readText())).trim()).toBe(harap);
    expect(harap.length).toBeGreaterThan(40);
    await expect(tombol).toBeEnabled();
  });

  test("UJ-K2: bentuk tersimpan, ceklis tersimpan dan pulih, lengkap → Berkarya Selesai, Kreator Kampanye, N-BRK-04 @lintas", async ({ page }) => {
    await sampaiCeklis(page);
    await expect(kartu(page, "N-BRK-03")).toContainText(SEIMBANG);
    let d = await bacaPenyimpanan(page);
    expect(d.berkarya).toEqual({ bentuk: "poster" });
    await expect(kartu(page, "N-BRK-04").locator(".gelembung")).toHaveCount(0);
    for (const i of [0, 1, 2, 3, 4]) await cek(page).nth(i).check();
    await expect(page.locator("nw-ceklis .status-simpan")).toHaveText("Tersimpan di perangkat ini");
    d = await bacaPenyimpanan(page);
    expect(d.berkarya.ceklis).toEqual([true, true, true, true, true, false]);
    expect(d.progres?.stasiun?.berkarya).not.toBe("selesai");
    await page.reload();
    await tungguKartu(page, "N-BRK-01");
    for (const i of [0, 1, 2, 3, 4]) await expect(cek(page).nth(i)).toBeChecked();
    await expect(cek(page).nth(5)).not.toBeChecked();
    await expect(kartu(page, "N-BRK-01")).toHaveAttribute("data-keadaan", "ringkas");
    await expect(kartu(page, "N-BRK-01").locator(".gelembung-jawaban")).toContainText("Poster");

    await cek(page).nth(5).check();
    const k4 = await tungguKartu(page, "N-BRK-04");
    await expect(k4).toContainText("Rencanamu lengkap! Bagaimana neracamu sekarang?");
    await expect.poll(() => page.evaluate(() => !!document.activeElement?.closest('nw-tanya[kartu="N-BRK-04"]'))).toBe(true);
    d = await bacaPenyimpanan(page);
    expect(d.berkarya).toEqual({ bentuk: "poster", ceklis: [true, true, true, true, true, true] });
    expect(d.progres.stasiun.berkarya).toBe("selesai");
    await expect.poll(async () => (await bacaPenyimpanan(page))?.lencana ?? []).toContain("kreator-kampanye");
    await pilih(page, "N-BRK-04", "Seimbang!");
    await expect(k4).toContainText("Terima kasih sudah belajar bersamaku.");
  });

  test("UJ-K2b: kunjungan ulang dengan ceklis lengkap → N-BRK-04 tampil tanpa merebut fokus dan tanpa menggulir @lintas", async ({ page }) => {
    await isiPenyimpanan(page, {
      berkarya: { bentuk: "video", ceklis: [true, true, true, true, true, true] },
      percakapan: { selesai: ["N-BRK-01", "N-BRK-02", "N-BRK-03"], ingat: {} },
    });
    await page.goto("berkarya.html");
    const k4 = await tungguKartu(page, "N-BRK-04");
    await expect(k4.getByRole("button", { name: "Seimbang!" })).toBeVisible();
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => ({ y: Math.round(scrollY), fokus: document.activeElement === document.body }))).toEqual({ y: 0, fokus: true });
    for (let i = 0; i < 6; i++) await expect(cek(page).nth(i)).toBeChecked();
    expect((await bacaPenyimpanan(page)).progres.stasiun.berkarya).toBe("selesai");
  });

  test("UJ-K3: lencana terakhir Kreator Kampanye membuka Warga Seimbang", async ({ page }) => {
    await isiPenyimpanan(page, {
      lencana: ["siap-belajar", "pengamat-jeli", "detektif-kasus", "penguji-diri", "perenung-bijak", "penjelajah-pasal"],
      berkarya: { bentuk: "poster", ceklis: [true, true, true, true, true, false] },
    });
    await page.goto("berkarya.html");
    await tungguKartu(page, "N-BRK-01");
    await cek(page).nth(5).check();
    await expect.poll(async () => (await bacaPenyimpanan(page))?.lencana ?? []).toEqual(expect.arrayContaining(["kreator-kampanye", "warga-seimbang"]));
  });

  test("UJ-D5: ingatan ideKampanye: poster, pamflet, video ditanya ulang dengan huruf kecil; belum tahu langsung ditanya", async ({ browser }) => {
    const kasus = [
      ["poster", "Di stasiun Amati, kamu ingin mencoba poster. Masih ingin?"],
      ["pamflet", "Di stasiun Amati, kamu ingin mencoba pamflet atau tulisan. Masih ingin?"],
      ["video", "Di stasiun Amati, kamu ingin mencoba video pendek. Masih ingin?"],
      ["belum-tahu", "Bentuk karya apa yang ingin kamu buat?"],
    ];
    for (const [ide, harap] of kasus) {
      const ctx = await browser.newContext();
      const page = await ctx.newPage();
      await isiPenyimpanan(page, { percakapan: { selesai: [], ingat: { ideKampanye: ide } } });
      await page.goto("berkarya.html");
      const k = await tungguKartu(page, "N-BRK-01");
      await expect(k).toContainText(harap);
      await expect(k).not.toContainText("{");
      if (ide === "belum-tahu") {
        await expect(k.getByRole("button", { name: "Ya" })).toHaveCount(0);
      } else {
        await kartu(page, "N-BRK-01").getByRole("button", { name: "Ya", exact: true }).click();
        await expect(kartu(page, "N-BRK-02").locator(".gelembung-nara").first()).toBeVisible();
        expect((await bacaPenyimpanan(page)).berkarya.bentuk).toBe(ide);
      }
      await ctx.close();
    }
  });

  test("UJ-D5: Ganti bentuk menanyakan bentuk lagi dan menyimpan pilihan baru", async ({ page }) => {
    await isiPenyimpanan(page, { percakapan: { selesai: [], ingat: { ideKampanye: "poster" } } });
    await page.goto("berkarya.html");
    await kartu(page, "N-BRK-01").getByRole("button", { name: "Ganti bentuk", exact: true }).click();
    await expect(kartu(page, "N-BRK-01")).toContainText("Bentuk karya apa yang ingin kamu buat?");
    await pilih(page, "N-BRK-01", "Video pendek");
    await expect(kartu(page, "N-BRK-01")).toContainText("Jangan menampilkan wajah atau nama asli korban.");
    expect((await bacaPenyimpanan(page)).berkarya.bentuk).toBe("video");
  });

  test("UJ-D7: kombinasi pasal N-BRK-03 memberi tanggapan sesuai aturan", async ({ browser }) => {
    const kasus = [
      [["28B", "28J"], SEIMBANG],
      [["28G", "28J"], SEIMBANG],
      [["28B", "28G", "28J"], SEIMBANG],
      [["28B"], "Bagus. Mau menambah Pasal 28J tentang kewajiban agar pesannya seimbang?"],
      [["28B", "28G"], "Bagus. Mau menambah Pasal 28J tentang kewajiban agar pesannya seimbang?"],
      [["28J"], "Bagus. Mau menambah pasal tentang hak korban, misalnya Pasal 28G?"],
    ];
    for (const [daftar, harap] of kasus) {
      const ctx = await browser.newContext();
      const page = await ctx.newPage();
      await isiPenyimpanan(page, { berkarya: { bentuk: "poster" }, percakapan: { selesai: ["N-BRK-01", "N-BRK-02"], ingat: {} } });
      await page.goto("berkarya.html");
      await pilihPasal(page, daftar);
      await expect(kartu(page, "N-BRK-03"), daftar.join("+")).toContainText(harap);
      await ctx.close();
    }
  });

  test("UJ-D10: Mode kelas → percakapan dan ceklis jalan, N-BRK-04 tetap muncul, tidak ada yang tersimpan @lintas", async ({ page }) => {
    await isiPenyimpanan(page, { pengaturan: { tema: "otomatis", modeKelas: true } });
    await sampaiCeklis(page);
    for (let i = 0; i < 6; i++) await cek(page).nth(i).check();
    await tungguKartu(page, "N-BRK-04");
    await expect(page.locator('.pita[data-pita="mode-kelas"]')).toContainText("Mode kelas aktif");
    const d = await bacaPenyimpanan(page);
    expect(d.berkarya).toBeUndefined();
    expect(d.progres?.stasiun?.berkarya).not.toBe("selesai");
    expect(d.lencana ?? []).not.toContain("kreator-kampanye");
    expect(d.percakapan?.selesai ?? []).toEqual([]);
    await page.reload();
    await tungguKartu(page, "N-BRK-01");
    for (let i = 0; i < 6; i++) await expect(cek(page).nth(i)).not.toBeChecked();
  });

  test("UJ-D8: papan ketik saja: pilihan, pasal, Salin, dan ceklis; fokus tidak jatuh ke body @lintas", async ({ page, browserName }) => {
    await page.goto("berkarya.html");
    await tungguKartu(page, "N-BRK-01");
    const tekan = async (loc, tombol = "Enter") => {
      await loc.focus();
      await page.keyboard.press(tombol);
    };
    await tekan(kartu(page, "N-BRK-01").getByRole("button", { name: "Pamflet atau tulisan" }));
    await tungguTanggapan(page);
    await tekan(kartu(page, "N-BRK-02").getByRole("button", { name: /^BD-2/ }), "Space");
    await tungguTanggapan(page);
    const k3 = await tungguKartu(page, "N-BRK-03");
    await tekan(k3.getByRole("checkbox", { name: "Pasal 28G (BD-5)" }), "Space");
    await tekan(k3.getByRole("checkbox", { name: "Pasal 28J (BD-6)" }), "Space");
    await page.keyboard.press(tombolTab(browserName));
    await expect(k3.getByRole("button", { name: "Kirim jawaban" })).toBeFocused();
    await page.keyboard.press("Enter");
    await tungguTanggapan(page);
    await expect(k3).toContainText(SEIMBANG);
    expect(await page.evaluate(() => document.activeElement !== document.body)).toBe(true);
    await tekan(page.getByRole("button", { name: "Salin BD-5" }));
    await expect(page.getByRole("button", { name: "Salin BD-5" })).toBeFocused();
    await cek(page).first().focus();
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press("Space");
      if (i < 5) await page.keyboard.press(tombolTab(browserName));
    }
    await tungguKartu(page, "N-BRK-04");
    await expect.poll(() => page.evaluate(() => document.activeElement !== document.body)).toBe(true);
    for (let i = 0; i < 6; i++) await expect(cek(page).nth(i)).toBeChecked();
  });

  test("UJ-D1: kartu N-BRK-01 di layar pertama 360 × 740, kunjungan pertama dan kedua", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    await isiPenyimpanan(page, { percakapan: { selesai: [], ingat: { ideKampanye: "pamflet" } } });
    for (const kunjungan of [1, 2]) {
      await page.goto("berkarya.html");
      const k = await tungguKartu(page, "N-BRK-01");
      const u = await k.evaluate((el) => ({ atas: el.querySelector(".gelembung").getBoundingClientRect().top, bawah: el.querySelector(".gelembung-nara").getBoundingClientRect().bottom, bilah: document.querySelector(".bilah-bawah").getBoundingClientRect().top }));
      expect(u.atas, `kunjungan ${kunjungan}`).toBeLessThanOrEqual(380);
      expect(u.bawah, `kunjungan ${kunjungan}`).toBeLessThanOrEqual(u.bilah);
      if (kunjungan === 1) {
        await k.getByRole("button", { name: "Ya", exact: true }).click();
        await expect(kartu(page, "N-BRK-02").locator(".gelembung-nara").first()).toBeVisible();
      }
    }
    await ctx.close();
  });

  test("Rubrik: tabel 4 kriteria × skor 4–1 dan rumus; di HP sel bertumpuk berlabel, di layar lebar tidak", async ({ page }) => {
    await page.goto("berkarya.html");
    const tabel = page.locator("table.tabel-rubrik");
    await expect(tabel.locator("tbody tr")).toHaveCount(4);
    await expect(tabel.locator("thead th")).toHaveCount(5);
    await expect(page.locator(".rumus-rubrik")).toContainText("16");
    const label = () => tabel.locator("tbody tr").first().locator("td").nth(2).evaluate((td) => getComputedStyle(td, "::before").content);
    await page.setViewportSize({ width: 360, height: 740 });
    expect(await label()).not.toBe("none");
    await page.setViewportSize({ width: 1440, height: 900 });
    expect(await label()).toBe("none");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });

  test("Cetak: rubrik, bank data, dan ceklis tercetak; tombol Salin dan catatan cadangan tidak", async ({ page, browserName }) => {
    await page.goto("berkarya.html");
    await tungguKartu(page, "N-BRK-01");
    await page.emulateMedia({ media: "print" });
    await expect(page.locator("table.tabel-rubrik")).toBeVisible();
    await expect(page.locator(".kartu-bd")).toHaveCount(6);
    await expect(page.locator(".kartu-bd").first()).toBeVisible();
    await expect(page.locator("nw-ceklis .cek-butir").first()).toBeVisible();
    await expect(page.locator("nw-salin").first()).toBeHidden();
    await expect(page.locator("nw-ceklis .nw-cadangan")).toBeHidden();
    if (browserName === "chromium") expect((await page.pdf({ format: "A4" })).length).toBeGreaterThan(1000);
  });

  test("tanpa JavaScript dan naskah gagal dimuat: tugas, rubrik, bank data, dan ceklis tetap terbaca", async ({ page, browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const p = await ctx.newPage();
    await p.goto("berkarya.html");
    await expect(p.locator(".tugas-karya")).toBeVisible();
    await expect(p.locator("table.tabel-rubrik")).toBeVisible();
    await expect(p.locator(".kartu-bd .bd-teks")).toHaveCount(6);
    await expect(p.locator(".kartu-bd .bd-teks").first()).toBeVisible();
    await expect(p.locator("nw-ceklis .cek-butir")).toHaveCount(6);
    await expect(p.locator("nw-ceklis .nw-cadangan")).toBeVisible();
    await expect(p.getByRole("button", { name: /^Salin/ })).toHaveCount(0);
    await ctx.close();

    await page.route("**/assets/data/percakapan/berkarya.json", (r) => r.fulfill({ status: 404, body: "" }));
    await page.goto("berkarya.html");
    await expect(page.locator("html")).toHaveAttribute("data-percakapan-gagal", /.*/);
    await expect(page.locator(".tugas-karya")).toBeVisible();
    await expect(page.getByRole("button", { name: "Salin BD-1" })).toBeVisible();
    await cek(page).first().check();
    await expect(page.locator("nw-ceklis .status-simpan")).toHaveText("Tersimpan di perangkat ini");
  });

  test("UJ-V1, UJ-V4: satu kunci; isi penyimpanan hanya yang diizinkan setelah alur penuh @lintas", async ({ page }) => {
    await sampaiCeklis(page);
    for (let i = 0; i < 6; i++) await cek(page).nth(i).check();
    await pilih(page, "N-BRK-04", "Masih belajar menyeimbangkan");
    const d = await bacaPenyimpanan(page);
    expect(Object.keys(await page.evaluate(() => ({ ...localStorage })))).toEqual([KUNCI_SIMPAN]);
    expect(Object.keys(d).sort()).toEqual(["berkarya", "lencana", "pengaturan", "percakapan", "progres", "versi"]);
    expect(Object.keys(d.berkarya).sort()).toEqual(["bentuk", "ceklis"]);
    expect(d.percakapan.selesai).toEqual(expect.arrayContaining(["N-BRK-01", "N-BRK-02", "N-BRK-03", "N-BRK-04"]));
  });

  for (const [lebar, tinggi] of [[360, 740], [1440, 900]]) {
    test(`CLS ≤ 0,1 saat dimuat dan sepanjang alur sampai N-BRK-04 ${lebar}×${tinggi}`, async ({ page, browserName }) => {
      test.skip(browserName !== "chromium", "PerformanceObserver layout-shift hanya di Chromium");
      test.slow();
      await page.setViewportSize({ width: lebar, height: tinggi });
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await page.addInitScript(pasangPencatatCls);
      const baca = async (langkah) => {
        await page.waitForTimeout(1200);
        expect(await page.evaluate(clsSesi), langkah).toBeLessThanOrEqual(0.1);
      };
      await page.goto("berkarya.html");
      await page.waitForLoadState("networkidle");
      await baca("dimuat");
      await pilih(page, "N-BRK-01", "Poster");
      await baca("N-BRK-01");
      await pilih(page, "N-BRK-02", "BD-3 · Perundungan dan HAM");
      await baca("N-BRK-02");
      await pilihPasal(page, ["28G", "28J"]);
      await baca("N-BRK-03");
      for (let i = 0; i < 6; i++) await cek(page).nth(i).check();
      await tungguKartu(page, "N-BRK-04");
      await baca("ceklis lengkap");
      await pilih(page, "N-BRK-04", "Seimbang!");
      await baca("N-BRK-04");
    });
  }

  for (const lebar of [320, 360, 1024]) {
    test(`target sentuh ≥ 44 px lebar ${lebar}: pilihan, Salin, pasal, ceklis`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: lebar, height: 800 }, hasTouch: true, isMobile: lebar < 1000 });
      const page = await ctx.newPage();
      await page.goto("berkarya.html");
      await tungguKartu(page, "N-BRK-01");
      const kecil = (sel) => page.locator(sel).evaluateAll((els) => els.filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect()).filter((r) => r.height < 44 || r.width < 44).length);
      expect(await kecil('nw-tanya[kartu="N-BRK-01"] .tombol-pilihan')).toBe(0);
      expect(await kecil("nw-salin .tombol")).toBe(0);
      expect(await kecil("nw-ceklis .cek-butir")).toBe(0);
      await pilih(page, "N-BRK-01", "Poster");
      await pilih(page, "N-BRK-02", "BD-1 · Kasus kekerasan di satuan pendidikan");
      await tungguKartu(page, "N-BRK-03");
      expect(await kecil('nw-tanya[kartu="N-BRK-03"] label')).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await ctx.close();
    });
  }

  for (const tema of ["light", "dark"]) {
    test(`axe Berkarya tema ${tema}: pembuka, bank data setelah disalin, pasal, ceklis lengkap dengan notifikasi`, async ({ page, context, browserName }, testInfo) => {
      test.slow();
      if (browserName === "chromium") await context.grantPermissions(["clipboard-read", "clipboard-write"]);
      await page.emulateMedia({ colorScheme: tema, reducedMotion: "reduce" });
      const periksa = async (label) => {
        const hasil = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
        const berat = hasil.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
        for (const v of hasil.violations.filter((x) => !berat.includes(x))) testInfo.annotations.push({ type: "axe-ringan", description: `${label}: ${v.id} (${v.impact})` });
        expect(berat.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), label).toEqual([]);
      };
      await page.goto("berkarya.html");
      await tungguKartu(page, "N-BRK-01");
      await periksa("pembuka");
      await pilih(page, "N-BRK-01", "Poster");
      await pilih(page, "N-BRK-02", "BD-1 · Kasus kekerasan di satuan pendidikan");
      await page.getByRole("button", { name: "Salin BD-1" }).click();
      await periksa("bank data setelah disalin, N-BRK-03 terbuka");
      await pilihPasal(page, ["28B", "28J"]);
      for (let i = 0; i < 6; i++) await cek(page).nth(i).check();
      await tungguKartu(page, "N-BRK-04");
      await page.waitForTimeout(600);
      await periksa("ceklis lengkap, N-BRK-04, notifikasi lencana");
    });
  }
});
