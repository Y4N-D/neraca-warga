// Uji NW-08 Selidiki dan LKPD digital (docs/spek/NW-08.md S10; 06 §4.5, §4.10, §4.11).
// Tanda @lintas: juga dijalankan di Firefox dan WebKit (06 §2 D3).
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { isiPenyimpanan, bacaPenyimpanan, tungguKartu, tungguTanggapan, pantau, bukaLaci, KUNCI_SIMPAN } from "./bantu.mjs";

const LKPD = JSON.parse(readFileSync(new URL("../../assets/data/lkpd.json", import.meta.url), "utf8"));
const kasus = (n) => LKPD.kasus.find((k) => k.id === n);

async function buka(page, n = 1) {
  await page.goto(`kasus-${n}.html`);
  await page.locator("nw-lkpd[data-siap]").waitFor();
}

const panel = (page) => page.locator(".langkah-panel");
const judul = (page) => page.locator(".langkah-panel .judul-langkah");
const tombolLanjut = (page) => page.locator(".langkah-tombol .tombol-utama");

/** Menunggu panel langkah L aktif. */
async function diLangkah(page, L) {
  await expect(panel(page)).toHaveAttribute("data-langkah", L);
}

/** Lanjut; bila kartu pemeriksaan muncul, Lanjut sekali lagi (pemeriksaan tidak pernah menghalangi). */
async function majuDari(page, L) {
  await tombolLanjut(page).click();
  const periksa = page.locator(".periksa-tempat nw-tanya .gelembung").first();
  await Promise.race([
    expect(panel(page)).not.toHaveAttribute("data-langkah", L).catch(() => {}),
    periksa.waitFor().catch(() => {}),
  ]);
  if ((await panel(page).getAttribute("data-langkah")) === L) {
    await tombolLanjut(page).click();
    await expect(panel(page)).not.toHaveAttribute("data-langkah", L);
  }
}

async function jawabPeran(page, peran = "Notulis") {
  const k = await tungguKartu(page, "N-LK-01");
  await k.getByRole("button", { name: peran }).click();
  await tungguTanggapan(page);
}

/** Dari L0 sampai langkah tujuan, mengisi seperlunya. */
async function sampai(page, tujuan) {
  const urutan = ["L0", "L1", "L2", "L3", "L4", "L5", "L6", "L7", "L8", "L9", "L10"];
  const awal = urutan.indexOf(await panel(page).getAttribute("data-langkah"));
  for (const L of urutan.slice(awal)) {
    await diLangkah(page, L);
    if (L === tujuan) return;
    if (L === "L6") {
      const isian = panel(page).locator(".daftar-upaya textarea");
      await isian.nth(0).fill("Menghapus unggahan dan meminta maaf.");
      await isian.nth(1).fill("Menyusun aturan bersama akun kelas.");
    }
    await majuDari(page, L);
  }
}

test.describe("NW-08 LKPD", () => {
  test("UJ-S1: isian tambahan L2 hanya di LKPD 3 dan 4 @lintas", async ({ page }) => {
    for (const n of [1, 2, 3, 4]) {
      await buka(page, n);
      await page.locator(".langkah-butir").first().waitFor();
      await sampai(page, "L2");
      const label = panel(page).locator(".isian-lkpd .label-kolom");
      const tambahan = kasus(n).isianTambahanL2?.teks;
      if (tambahan) await expect(label.filter({ hasText: tambahan })).toHaveCount(1);
      else await expect(label).toHaveCount(1);
      await page.evaluate((k) => localStorage.removeItem(k), KUNCI_SIMPAN);
    }
  });

  test("UJ-S2: nama di L0 tidak tersimpan, L2 pulih setelah muat ulang @lintas", async ({ page }) => {
    await buka(page, 1);
    await page.getByRole("textbox", { name: "Kelompok", exact: true }).fill("Kelompok Merpati");
    await page.getByRole("textbox", { name: "Nama anggota dan perannya" }).fill("Ayu Lestari (ketua)");
    await sampai(page, "L2");
    await panel(page).getByRole("textbox", { name: "Hak yang terganggu" }).fill("Hak korban atas rasa aman.");
    const data = await bacaPenyimpanan(page);
    expect(JSON.stringify(data)).not.toContain("Merpati");
    expect(JSON.stringify(data)).not.toContain("Ayu Lestari");
    await page.reload();
    await page.locator("nw-lkpd[data-siap]").waitFor();
    await diLangkah(page, "L2");
    await expect(panel(page).getByRole("textbox", { name: "Hak yang terganggu" })).toHaveValue("Hak korban atas rasa aman.");
    await page.locator('.langkah-butir[data-ke="L0"]').click();
    await expect(page.getByRole("textbox", { name: "Kelompok", exact: true })).toHaveValue("");
    expect(Object.keys(await page.evaluate(() => ({ ...localStorage })))).toEqual([KUNCI_SIMPAN]);
  });

  test("UJ-S3: Butuh petunjuk? di L4 menambah satu petunjuk per ketukan @lintas", async ({ page }) => {
    await buka(page, 1);
    await sampai(page, "L4");
    const tombol = panel(page).getByRole("button", { name: "Butuh petunjuk?" });
    const butir = LKPD.penuntun.L4.butir;
    for (let i = 1; i <= 3; i++) {
      await tombol.click();
      await expect(panel(page).locator(".petunjuk-hitung")).toHaveText(`Petunjuk ${i}/3`);
      await expect(panel(page).locator(".petunjuk-daftar li")).toHaveCount(i);
      await expect(panel(page).locator(".petunjuk-daftar li").nth(i - 1)).toHaveText(butir[i - 1]);
    }
    await expect(page.locator("#pengumuman")).toContainText("Petunjuk 3/3");
    await tombol.dispatchEvent("click"); // aria-disabled: Playwright tidak mengekliknya, jadi ketukan ditiru
    await expect(panel(page).locator(".petunjuk-daftar li")).toHaveCount(3);
    await expect(tombol).toHaveAttribute("aria-disabled", "true");
  });

  test("UJ-S4: L6 minimal dua upaya, pesan setelah Lanjut, fokus ke kolom kosong @lintas", async ({ page }) => {
    await buka(page, 1);
    await sampai(page, "L6");
    const u1 = panel(page).getByRole("textbox", { name: "Upaya 1" });
    const u2 = panel(page).getByRole("textbox", { name: "Upaya 2" });
    await expect(page.locator("#galat-upaya")).toHaveCount(0);
    await expect(u2).toHaveAttribute("aria-invalid", "false");
    await expect(panel(page).locator(".hitung-upaya")).toHaveText("0 upaya · minimal 2");
    await u1.fill("Menghapus unggahan dan meminta maaf.");
    await tombolLanjut(page).click();
    await expect(page.locator("#galat-upaya")).toHaveText("Upaya 2 masih kosong. Tulis minimal dua upaya.");
    await expect(u2).toBeFocused();
    await expect(u2).toHaveAttribute("aria-invalid", "true");
    await expect(u2).toHaveAttribute("aria-describedby", /galat-upaya/);
    await diLangkah(page, "L6");
    await u2.fill("Menyusun aturan bersama akun kelas.");
    await expect(page.locator("#galat-upaya")).toHaveCount(0);
    await expect(u2).toHaveAttribute("aria-invalid", "false");
    await expect(panel(page).locator(".hitung-upaya")).toHaveText("2 upaya · minimal terpenuhi");
    await expect(page.locator("#pengumuman")).toHaveText("2 upaya · minimal terpenuhi");
  });

  test("UJ-S5: fokus di judul langkah setelah Lanjut, Sebelumnya, daftar, dan Kembali ke langkah @lintas", async ({ page }) => {
    await buka(page, 1);
    await expect(judul(page)).not.toBeFocused(); // saat dimuat fokus tidak dipindah
    await tombolLanjut(page).click();
    await diLangkah(page, "L1");
    await expect(judul(page)).toBeFocused();
    await panel(page).getByRole("button", { name: "Sebelumnya" }).click();
    await diLangkah(page, "L0");
    await expect(judul(page)).toBeFocused();
    await sampai(page, "L7");
    await expect(judul(page)).toBeFocused();
    await page.locator('.langkah-butir[data-ke="L2"]').click();
    await diLangkah(page, "L2");
    await expect(judul(page)).toBeFocused();
    await page.locator('.langkah-butir[data-ke="L7"]').click();
    await panel(page).getByRole("button", { name: "Kembali ke langkah 6" }).click();
    await diLangkah(page, "L5");
    await expect(judul(page)).toBeFocused();
  });

  test("UJ-S6: ringkasan dicetak A4 tanpa navigasi dan tombol", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "page.pdf hanya di Chromium");
    await buka(page, 1);
    await page.getByRole("textbox", { name: "Kelompok", exact: true }).fill("Merpati");
    await sampai(page, "L10");
    await expect(page.locator(".lembar-kepala")).toHaveText("Neraca Warga · LKPD 1 · Kelompok Merpati");
    await page.emulateMedia({ media: "print" });
    for (const s of [".langkah-daftar", ".langkah-tombol", ".aksi-ringkasan", ".kepala", ".bilah-bawah", ".babak-pembuka"]) {
      await expect(page.locator(s).first()).toBeHidden();
    }
    await expect(page.locator(".lembar-ringkasan")).toBeVisible();
    const pdf = (await page.pdf({ preferCSSPageSize: true })).toString("latin1");
    const halaman = pdf.match(/\/Type\s*\/Page[^s]/g) ?? [];
    expect(halaman.length).toBeGreaterThan(0);
    expect(halaman.length).toBeLessThanOrEqual(2);
    expect(pdf).toMatch(/MediaBox\s*\[\s*0\s+0\s+59[45](\.\d+)?\s+84[12](\.\d+)?\s*\]/); // A4 = 595 × 842 pt
  });

  test("UJ-S7: Salin teks menyalin lembar dan mengumumkan Disalin! @lintas", async ({ page, context, browserName }) => {
    if (browserName === "chromium") await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await buka(page, 1);
    await sampai(page, "L10");
    const tombol = page.getByRole("button", { name: "Salin teks" });
    await tombol.click();
    const tip = page.locator("nw-salin .salin-tip");
    await expect(tip).toHaveAttribute("role", "status");
    if (browserName === "chromium") {
      await expect(tip).toHaveText("Disalin!");
      const teks = await page.evaluate(() => navigator.clipboard.readText());
      expect(teks).toContain("Neraca Warga · LKPD 1");
      expect(teks).toContain(kasus(1).tema);
    } else {
      await expect(tip).toHaveText(/^(Disalin!|Gagal menyalin\. Tekan lama teksnya untuk menyalin manual\.)$/);
    }
    await expect(tombol).toBeEnabled();
  });

  test("UJ-D7: pemeriksaan pasal, kalimat kejujuran sekali per LKPD, Lanjut selalu bisa @lintas", async ({ page }) => {
    const kejujuran = "Aku hanya memeriksa kelengkapan, bukan ketepatan isi. Ketepatan dibahas bersama gurumu.";
    await buka(page, 1);
    await sampai(page, "L2");
    await tombolLanjut(page).click();
    const periksa = panel(page).locator(".periksa-tempat");
    await expect(periksa).toContainText(kejujuran);
    await expect(periksa).toContainText("Kolom hak yang terganggu masih kosong.");
    await periksa.getByRole("button", { name: "Lanjut saja" }).click();
    await diLangkah(page, "L3");
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText("Kolom kewajiban yang diabaikan masih kosong.");
    await expect(panel(page).locator(".periksa-tempat")).not.toContainText(kejujuran);
    await tombolLanjut(page).click();
    await diLangkah(page, "L4");
    // Tanpa pasal
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText("Kalian belum memilih pasal.");
    await panel(page).locator(".periksa-tempat").getByRole("button", { name: "Buka Peta Pasal" }).click();
    await expect(page.locator("#cari-pasal")).toBeFocused();
    // Satu pasal hak beralasan → petunjuk pasal kewajiban
    await panel(page).getByRole("checkbox", { name: /^Pasal 28G/ }).check();
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText("Pasal 28G belum diberi alasan.");
    await panel(page).getByRole("textbox", { name: "Alasan memilih Pasal 28G" }).fill("Korban berhak atas kehormatan.");
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText("pasal mana yang mengatur kewajiban menghormati hak orang lain?");
    await panel(page).getByRole("checkbox", { name: /^Pasal 28J/ }).check();
    await panel(page).getByRole("textbox", { name: "Alasan memilih Pasal 28J" }).fill("Pelaku wajib menghormati hak orang lain.");
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText("Mantap! 2 pasal, ada yang tentang hak dan ada yang tentang kewajiban.");
    await tombolLanjut(page).click();
    await diLangkah(page, "L5");
    // Setelah muat ulang dan di LKPD lain: kejujuran tetap sekali per LKPD
    await page.reload();
    await page.locator("nw-lkpd[data-siap]").waitFor();
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText("Dampak bagi");
    await expect(panel(page).locator(".periksa-tempat")).not.toContainText(kejujuran);
    await buka(page, 2);
    await sampai(page, "L2");
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText(kejujuran);
    await expect(panel(page).locator(".periksa-tempat").getByText(kejujuran)).toHaveCount(1);
  });

  test("UJ-D7b: cabang pemeriksaan lain dan N-LK-09", async ({ page }) => {
    await buka(page, 3);
    await sampai(page, "L2");
    await panel(page).getByRole("textbox", { name: "Hak yang terganggu" }).fill("Hak lansia atas rasa aman.");
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText("Isian Hak yang ingin dipenuhi siswa dan orang tua masih kosong.");
    await panel(page).getByRole("textbox", { name: "Hak yang ingin dipenuhi siswa dan orang tua" }).fill("Hak atas pendidikan.");
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText('Kalian menulis: "Hak lansia atas rasa aman". Sudahkah'); // no. 29: tanpa titik ganda
    await panel(page).locator(".periksa-tempat").getByRole("button", { name: "Sudah", exact: true }).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText("Bagus! Lanjut ke kewajiban.");
    await tombolLanjut(page).click();
    await sampai(page, "L5");
    await panel(page).getByRole("textbox", { name: "Dampak bagi diri sendiri" }).fill("Terluka.");
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText("Dampak bagi orang lain dan masyarakat belum diisi.");
    await tombolLanjut(page).click();
    await diLangkah(page, "L6");
    const isian = panel(page).locator(".daftar-upaya textarea");
    await isian.nth(0).fill("Berangkat bersama.");
    await isian.nth(1).fill("Orang tua mengantar bergiliran.");
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText("Upaya untuk pelajar, orang tua, sekolah, dan pemerintah desa belum ada.");
    for (const pihak of ["pelajar", "orang tua", "sekolah", "pemerintah desa"]) {
      await panel(page).locator(".upaya").first().getByRole("checkbox", { name: pihak, exact: true }).check();
    }
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText("Belum ada upaya yang mendukung penegakan hukum.");
    await panel(page).locator(".upaya").first().getByRole("checkbox", { name: "Mendukung penegakan hukum" }).check();
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText("Lengkap! 2 upaya, semua pihak tercakup, dan ada dukungan penegakan hukum.");
    await tombolLanjut(page).click();
    await sampai(page, "L8");
    await tombolLanjut(page).click(); // judul kosong: N-LK-09 tidak muncul
    await diLangkah(page, "L9");
    await panel(page).getByRole("button", { name: "Sebelumnya" }).click();
    await panel(page).getByRole("textbox", { name: "Judul poster (ajakan singkat)" }).fill("Ayo tertib berlalu lintas");
    await tombolLanjut(page).click();
    await expect(panel(page).locator(".periksa-tempat")).toContainText('Judul postermu: "Ayo tertib berlalu lintas".');
  });

  test("UJ-D8: LKPD dengan keyboard saja; live region tanpa ucapan Nara @lintas", async ({ page, browserName }) => {
    await buka(page, 1);
    const k = await tungguKartu(page, "N-LK-01");
    await k.getByRole("button", { name: "Ketua" }).focus();
    await page.keyboard.press("Enter");
    await tungguTanggapan(page);
    for (let i = 0; i < 2; i++) {
      await tombolLanjut(page).focus();
      await page.keyboard.press("Enter");
      await expect(judul(page)).toBeFocused();
    }
    await diLangkah(page, "L2");
    // Kartu pemeriksaan yang muncul karena Lanjut menerima fokus; Enter pada Lanjut berikutnya meneruskan langkah
    for (const L of ["L2", "L3"]) {
      await tombolLanjut(page).focus();
      await page.keyboard.press("Enter");
      await expect(page.locator(".periksa-tempat .gelembung-nara:focus")).toHaveCount(1);
      await tombolLanjut(page).focus();
      await page.keyboard.press("Enter");
      await expect(panel(page)).not.toHaveAttribute("data-langkah", L);
      await expect(judul(page)).toBeFocused();
    }
    await diLangkah(page, "L4");
    await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
    await panel(page).getByRole("checkbox", { name: /^Pasal 28A/ }).focus();
    await page.keyboard.press("Space");
    await expect(panel(page).getByRole("checkbox", { name: /^Pasal 28A/ })).toBeChecked();
    await panel(page).getByRole("button", { name: "Pokok pengaturan Pasal 28A" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("dialog.dialog-pasal")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(panel(page).getByRole("button", { name: "Pokok pengaturan Pasal 28A" })).toBeFocused();
    const teks = await page.locator("#pengumuman").textContent();
    expect(teks).not.toContain("Selamat datang");
  });

  test("UJ-D9: gerak berkurang tanpa geser panel dan tanpa animasi status", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await buka(page, 1);
    await tombolLanjut(page).click();
    await diLangkah(page, "L1");
    expect(await panel(page).evaluate((el) => el.getAnimations().length)).toBe(0);
    expect(await panel(page).evaluate((el) => getComputedStyle(el).translate)).toBe("none");
  });

  test("UJ-D10: Mode kelas tidak menyimpan dan tanpa kartu pemeriksaan @lintas", async ({ page }) => {
    await isiPenyimpanan(page, { pengaturan: { tema: "otomatis", modeKelas: true } });
    await buka(page, 1);
    await jawabPeran(page);
    await sampai(page, "L2");
    await panel(page).getByRole("textbox", { name: "Hak yang terganggu" }).fill("Uji");
    await tombolLanjut(page).click();
    await diLangkah(page, "L3");
    await expect(page.locator(".periksa-tempat nw-tanya")).toHaveCount(0);
    await sampai(page, "L10");
    const d = await bacaPenyimpanan(page);
    expect(d.lkpd).toBeUndefined();
    expect(d.percakapan?.ingat?.peran).toBeUndefined();
    expect(d.progres?.stasiun?.selidiki).not.toBe("selesai");
    expect(d.lencana ?? []).not.toContain("detektif-kasus");
  });

  test("UJ-V1, UJ-V4, K3: alur penuh, kunci tunggal, ingatan terizinkan, Selidiki Selesai @lintas", async ({ page }) => {
    await buka(page, 1);
    await page.getByRole("textbox", { name: "Kelompok", exact: true }).fill("Rajawali");
    await jawabPeran(page, "Penyaji");
    await sampai(page, "L10");
    await tungguKartu(page, "N-LK-11");
    await expect.poll(async () => (await bacaPenyimpanan(page)).lencana ?? []).toContain("detektif-kasus");
    const d = await bacaPenyimpanan(page);
    expect(JSON.stringify(d)).not.toContain("Rajawali");
    expect(Object.keys(await page.evaluate(() => ({ ...localStorage })))).toEqual([KUNCI_SIMPAN]);
    expect(Object.keys(d.percakapan).sort()).toEqual(["ingat", "selesai"]);
    expect(Object.keys(d.percakapan.ingat)).toEqual(["peran"]);
    expect(d.progres.stasiun.selidiki).toBe("selesai");
    expect(d.progres.terakhir).toBe("kasus-1.html");
    expect(d.lencana).toContain("detektif-kasus");
    expect(d.lkpd["1"].langkah).toBe("L10");
  });

  test("Pemulihan: pasal, alasan, upaya, pihak, centang, dan cek mandiri @lintas", async ({ page }) => {
    await buka(page, 1);
    await sampai(page, "L4");
    await panel(page).getByRole("checkbox", { name: /^Pasal 28G/ }).check();
    await panel(page).getByRole("textbox", { name: "Alasan memilih Pasal 28G" }).fill("Kehormatan korban.");
    await majuDari(page, "L4");
    await sampai(page, "L6");
    await panel(page).locator(".daftar-upaya textarea").nth(0).fill("Upaya satu.");
    await panel(page).locator(".daftar-upaya textarea").nth(1).fill("Upaya dua.");
    await panel(page).locator(".upaya").nth(1).getByRole("checkbox", { name: "pelajar" }).check();
    await panel(page).locator(".upaya").nth(1).getByRole("checkbox", { name: "Mendukung penegakan hukum" }).check();
    await majuDari(page, "L6");
    await panel(page).locator(".cek-butir input").nth(2).check();
    await page.reload();
    await page.locator("nw-lkpd[data-siap]").waitFor();
    await diLangkah(page, "L7");
    await expect(panel(page).locator(".cek-butir input").nth(2)).toBeChecked();
    await page.locator('.langkah-butir[data-ke="L4"]').click();
    await expect(panel(page).getByRole("checkbox", { name: /^Pasal 28G/ })).toBeChecked();
    await expect(panel(page).getByRole("textbox", { name: "Alasan memilih Pasal 28G" })).toHaveValue("Kehormatan korban.");
    await page.locator('.langkah-butir[data-ke="L6"]').click();
    await expect(panel(page).locator(".daftar-upaya textarea").nth(1)).toHaveValue("Upaya dua.");
    await expect(panel(page).locator(".upaya").nth(1).getByRole("checkbox", { name: "pelajar" })).toBeChecked();
    await expect(panel(page).locator(".upaya").nth(1).getByRole("checkbox", { name: "Mendukung penegakan hukum" })).toBeChecked();
    await expect(page.locator('.langkah-butir[data-ke="L8"]')).toHaveCount(0); // belum dicapai: bukan tombol
  });

  for (const [lebar, tinggi] of [[360, 740], [1440, 900]]) {
    test(`CLS ≤ 0,1 saat langkah berganti dan saat langkah dipulihkan ${lebar}×${tinggi}`, async ({ page, browserName }) => {
      test.skip(browserName !== "chromium", "PerformanceObserver layout-shift hanya di Chromium");
      await page.setViewportSize({ width: lebar, height: tinggi });
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await page.addInitScript(() => {
        window.__cls = 0;
        new PerformanceObserver((d) => {
          for (const e of d.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
        }).observe({ type: "layout-shift", buffered: true });
      });
      await buka(page, 1);
      await sampai(page, "L10");
      await page.waitForTimeout(1500);
      expect(await page.evaluate(() => window.__cls), "berganti langkah").toBeLessThanOrEqual(0.1);
      await page.locator('.langkah-butir[data-ke="L6"]').click();
      await diLangkah(page, "L6");
      await page.reload();
      await page.locator("nw-lkpd[data-siap]").waitFor();
      await diLangkah(page, "L6");
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(1500);
      expect(await page.evaluate(() => window.__cls), "langkah dipulihkan").toBeLessThanOrEqual(0.1);
    });
  }

  test("Ulangi percakapan: N-LK-01 bertanya lagi, isian tetap", async ({ page }) => {
    await buka(page, 1);
    await jawabPeran(page);
    await sampai(page, "L2");
    await panel(page).getByRole("textbox", { name: "Hak yang terganggu" }).fill("Tetap ada.");
    await page.getByRole("button", { name: "Ulangi percakapan" }).click();
    await page.locator("#dialog-ulangi").getByRole("button", { name: "Mulai lagi" }).click();
    const k = await tungguKartu(page, "N-LK-01");
    await expect(k.getByRole("button", { name: "Ketua" })).toBeVisible();
    await expect(panel(page).getByRole("textbox", { name: "Hak yang terganggu" })).toHaveValue("Tetap ada.");
    const d = await bacaPenyimpanan(page);
    expect(d.percakapan?.ingat?.peran).toBeUndefined();
    expect(d.lkpd["1"].kejujuran).toBe(false);
  });

  test("Tanpa JavaScript: teks kasus, pertanyaan, dan pesan cadangan terbaca", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("kasus-2.html");
    await expect(page.locator(".teks-kasus p").first()).toBeVisible();
    await expect(page.locator(".pertanyaan-lkpd")).toHaveCount(3);
    await expect(page.locator(".nw-cadangan")).toBeVisible();
    await ctx.close();
  });

  test("Kesetiaan modul: halaman Buku Siswa dan pertanyaan sama dengan lkpd.json", async ({ page }) => {
    for (const k of LKPD.kasus) {
      await page.goto(`kasus-${k.id}.html`);
      await expect(page.locator(".petunjuk-pengerjaan")).toContainText(`Buku Siswa hlm. ${k.halamanBukuSiswa}.`);
      const tanya = await page.locator(".lkpd-cadangan .pertanyaan-lkpd").allTextContents();
      expect(tanya.map((t) => t.trim())).toEqual(k.pertanyaan);
      await expect(page.locator("#butuh-bantuan")).toHaveCount(k.id <= 2 ? 1 : 0);
    }
  });

  test("Hapus data dari Menu di halaman LKPD menghapus jawaban LKPD; pass berikutnya mulai di L0 @lintas", async ({ page }) => {
    // Catatan masalah no. 28 (UJ-G5 di halaman LKPD): rekaman tidak ditulis ulang saat halaman dimuat ulang.
    await buka(page, 1);
    await sampai(page, "L6");
    const isian = panel(page).locator(".daftar-upaya textarea");
    await isian.nth(0).fill("Menghapus unggahan dan meminta maaf.");
    await expect.poll(() => bacaPenyimpanan(page).then((d) => d?.lkpd?.["1"]?.jawaban && JSON.stringify(d.lkpd["1"].jawaban))).toContain("Menghapus unggahan");
    await bukaLaci(page);
    await page.locator("#laci [data-hapus-data]").click();
    await page.locator("#dialog-hapus").getByRole("button", { name: "Hapus data" }).click();
    await expect(page.locator('.pita[data-pita="dihapus"]')).toBeVisible();
    await page.locator("nw-lkpd[data-siap]").waitFor();
    await diLangkah(page, "L0");
    expect(await page.evaluate((k) => localStorage.getItem(k), KUNCI_SIMPAN)).toBeNull();
    await page.waitForTimeout(1000);
    expect(await page.evaluate((k) => localStorage.getItem(k), KUNCI_SIMPAN)).toBeNull();
  });

  test("axe LKPD: L0, L4 dengan dialog, L6 dengan galat, L10 (terang dan gelap)", async ({ page }) => {
    for (const tema of ["light", "dark"]) {
      await page.emulateMedia({ colorScheme: tema });
      // Catatan masalah no. 28: hapus lewat penyimpanan.js (seperti Hapus data), bukan localStorage.removeItem saja.
      // removeItem kalah oleh penulisan tertunda yang dituntaskan saat halaman ditinggalkan, sehingga pass kedua
      // dibuka di L10 tanpa tombol Lanjut (gagal di CI 13 Desember 2026, f1f75d4).
      if (page.url().startsWith("http")) await page.evaluate(async () => (await import("./assets/js/inti/penyimpanan.js")).hapusSemua());
      await buka(page, 1);
      await diLangkah(page, "L0");
      const periksa = async () => {
        // Sama dengan uji aksesibilitas: ukur kontras setelah animasi masuk (kartu, dialog, notifikasi) selesai.
        await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running" || a.effect?.getTiming().iterations === Infinity || (a.timeline && !(a.timeline instanceof DocumentTimeline))));
        const hasil = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
        const berat = hasil.violations.filter((v) => ["serious", "critical"].includes(v.impact));
        expect(berat.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
      };
      await periksa();
      await sampai(page, "L4");
      await panel(page).getByRole("button", { name: "Pokok pengaturan Pasal 28A" }).click();
      await expect(page.locator("dialog.dialog-pasal")).toBeVisible();
      await periksa();
      await page.keyboard.press("Escape");
      await majuDari(page, "L4");
      await sampai(page, "L6");
      await tombolLanjut(page).click();
      await expect(page.locator("#galat-upaya")).toBeVisible();
      await periksa();
      await sampai(page, "L10");
      await tungguKartu(page, "N-LK-11");
      if (tema === "light") await expect(page.locator(".notifikasi")).toBeVisible();
      await periksa();
    }
  });
});

// Target sentuh ≥ 44 px di setiap langkah LKPD (HP dan tablet), serta kartu kasus Selidiki
test.describe("NW-08 target sentuh", () => {
  const PEMILIH = [".kartu-kasus", ".petunjuk-pengerjaan summary", ".langkah-butir", ".tombol", ".isian-lkpd", ".pilih-sasaran", ".pasal-label",
    "#cari-pasal", ".chip-tanya label", ".centang-hukum", ".cek-butir label", ".tautan-terkait a"];
  const ukur = (page) => page.evaluate((pemilih) =>
    pemilih.flatMap((p) =>
      [...document.querySelectorAll(`main ${p}`)]
        .filter((el) => el.offsetParent !== null)
        .map((el) => ({ p, r: el.getBoundingClientRect() }))
        .filter(({ r }) => r.width > 0 && (r.height < 43.5 || r.width < 43.5))
        .map(({ p, r }) => `${document.querySelector(".langkah-panel")?.dataset.langkah ?? location.pathname.split("/").pop()} ${p} ${Math.round(r.width)}×${Math.round(r.height)}`),
    ), PEMILIH);
  for (const lebar of [360, 1024]) {
    test(`lebar ${lebar}`, async ({ browser }) => {
      const konteks = await browser.newContext({ viewport: { width: lebar, height: 800 }, hasTouch: true, isMobile: lebar === 360 });
      const page = await konteks.newPage();
      const kecil = [];
      await page.goto("selidiki.html");
      kecil.push(...await ukur(page));
      for (const n of [1, 3]) {
        await buka(page, n);
        for (const L of ["L0", "L1", "L2", "L3", "L4", "L5", "L6", "L7", "L8", "L9", "L10"]) {
          await sampai(page, L);
          const petunjuk = panel(page).getByRole("button", { name: /^Petunjuk/ });
          if (await petunjuk.count()) await petunjuk.click();
          kecil.push(...await ukur(page));
          if (n === 3 && L === "L2") break;
        }
      }
      await konteks.close();
      expect(kecil).toEqual([]);
    });
  }
});

test.describe("NW-08 Selidiki", () => {
  test("N-SEL-01 membuka LKPD pilihan dan tetap ada di kunjungan kedua @lintas", async ({ page }) => {
    const catatan = pantau(page);
    for (const n of [1, 4]) {
      await page.goto("selidiki.html");
      const k = await tungguKartu(page, "N-SEL-01");
      await k.getByRole("button", { name: `LKPD ${n} — ${kasus(n).tema}` }).click();
      await expect(page).toHaveURL(new RegExp(`kasus-${n}\\.html$`));
    }
    expect(catatan.skrip).toEqual([]);
  });

  test("N-SEL-01 menyebut masalah terdekat dari Ruang Baca, dan tanpa ingatan kalimat itu tidak ada", async ({ page }) => {
    await isiPenyimpanan(page, { percakapan: { selesai: [], ingat: { masalahDekat: "c" } } });
    await page.goto("selidiki.html");
    const k = await tungguKartu(page, "N-SEL-01");
    await expect(k).toContainText("Di Ruang Baca, kamu memilih masalah Melanggar aturan lalu lintas sebagai yang paling dekat dengan lingkunganmu. Masalah itu dibahas di LKPD 3.");
    const baru = await page.context().browser().newPage();
    await baru.goto(page.url());
    const k2 = await tungguKartu(baru, "N-SEL-01");
    await expect(k2).not.toContainText("Di Ruang Baca");
    await expect(k2).not.toContainText("{");
    await baru.close();
  });

  test("Kartu kasus 2 × 2 di 1440 px dan satu kolom di 390 px; seluruh kartu dapat diketuk", async ({ page }) => {
    for (const [lebar, kolom] of [[1440, 2], [390, 1]]) {
      await page.setViewportSize({ width: lebar, height: 900 });
      await page.goto("selidiki.html");
      const kiri = await page.locator(".kartu-kasus").evaluateAll((el) => new Set(el.map((e) => Math.round(e.getBoundingClientRect().left))).size);
      expect(kiri).toBe(kolom);
    }
    await page.locator(".kartu-kasus").nth(1).click({ position: { x: 20, y: 20 } });
    await expect(page).toHaveURL(/kasus-2\.html$/);
  });
});
