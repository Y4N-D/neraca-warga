// Stasiun 1 Mulai (docs/spek/NW-06.md S9: UJ-M1 s.d. UJ-M6, UJ-S1, UJ-S2).
// Pernyataan permainan dijawab dengan membaca butir yang tampil lalu mencari jawabannya di hak-kewajiban.json,
// jadi urutan acak tidak membuat uji goyah.
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { pantau, tungguKartu, isiPenyimpanan, bacaPenyimpanan, KUNCI_SIMPAN } from "./bantu.mjs";

const HK = JSON.parse(readFileSync(new URL("../../assets/data/hak-kewajiban.json", import.meta.url), "utf8"));
const NASKAH = JSON.parse(readFileSync(new URL("../../assets/data/percakapan/mulai.json", import.meta.url), "utf8"));
const PERASAAN = JSON.parse(readFileSync(new URL("../../assets/data/perasaan.json", import.meta.url), "utf8"));
const LABEL = Object.fromEntries(HK.tombol.map((t) => [t.jawaban, t.label]));
const butirDari = (teks) => HK.butir.find((b) => b.pernyataan === teks.trim());

test.use({ reducedMotion: "reduce" });

/** Menjawab kartu N-MUL-01 dan N-MUL-02 sampai permainan tampil. */
async function bukaPermainan(page) {
  const k1 = await tungguKartu(page, "N-MUL-01");
  await k1.locator(".wajah").first().click();
  const k2 = await tungguKartu(page, "N-MUL-02");
  await k2.getByRole("button", { name: "Siap!" }).click();
  const game = page.locator("nw-hak-kewajiban");
  await expect(game).toBeVisible();
  return game;
}

/** Memainkan 14 butir. salah: indeks butir yang sengaja dijawab salah. Mengembalikan urutan pernyataan. */
async function mainkan(page, { keyboard = false, salah = [], salahId = null } = {}) {
  const game = page.locator("nw-hak-kewajiban");
  const urutan = [];
  for (let i = 0; i < 14; i++) {
    await expect(game.locator(".hk-hitung")).toHaveText(`${i + 1}/14`);
    const teks = await game.locator(".hk-pernyataan").innerText();
    const b = butirDari(teks);
    expect(b, teks).toBeTruthy();
    urutan.push(b.id);
    const jawab = salah.includes(i) || b.id === salahId ? (b.jawaban === "hak" ? "kewajiban" : "hak") : b.jawaban;
    const tombol = game.locator(`.hk-pilih[data-jawaban="${jawab}"]`);
    if (keyboard) {
      await tombol.focus();
      await page.keyboard.press("Enter");
    } else await tombol.click();
    // Umpan balik memuat pernyataan, jawaban tepat, dan dasarnya (02 §2.3)
    const umpan = game.locator(".hk-umpan");
    await expect(umpan).toContainText(b.pernyataan);
    await expect(umpan).toContainText(LABEL[b.jawaban]);
    await expect(umpan).toContainText(b.dasar);
    await expect(umpan).toHaveClass(jawab === b.jawaban ? /hk-umpan-tepat/ : /hk-umpan-belum/);
  }
  await expect(game.locator(".hk-akhir")).toBeVisible({ timeout: 5000 });
  return urutan;
}

test.describe("Cek Perasaan", () => {
  test("UJ-M1: wajah dijawab di dalam kartu, tidak disimpan; Butuh bantuan? untuk Cemas, Sedih, Kesal", async ({ page }) => {
    const catatan = pantau(page);
    for (const p of PERASAAN.pilihan) {
      await page.goto("mulai.html");
      const k = await tungguKartu(page, "N-MUL-01");
      const grup = k.locator("fieldset.pilihan-wajah");
      await expect(grup.locator("input[type=radio]")).toHaveCount(6);
      await grup.locator(".wajah").filter({ hasText: p.label }).click();
      await expect(grup.getByRole("radio", { name: p.label, exact: true })).toBeChecked();
      await expect(k.locator(`.wajah.dipilih`)).toHaveText(p.label);
      const tanggapan = NASKAH.kartu.find((x) => x.id === "N-MUL-01").langkah[0].pilihan.find((x) => x.id === p.id).tanggapan;
      await expect(k.locator(".gelembung-nara").last()).toContainText(tanggapan[0].teks);
      await expect(k.locator(".gelembung-jawaban")).toHaveCount(0);
      const bantuan = k.getByRole("link", { name: "Butuh bantuan?" });
      if (["Cemas", "Sedih", "Kesal"].includes(p.label)) await expect(bantuan).toHaveCount(1);
      else await expect(bantuan).toHaveCount(0);
      const simpan = JSON.stringify(await bacaPenyimpanan(page) ?? {});
      expect(simpan).not.toContain(p.id);
      expect(simpan).not.toContain(p.label);
      expect(simpan).not.toContain("perasaan");
    }
    expect(catatan.skrip).toEqual([]);
    expect(catatan.konsol).toEqual([]);
  });

  test("wajah 3 × 2 di HP, 6 × 1 di layar lebar", async ({ page }) => {
    for (const [lebar, kolom] of [[360, 3], [1440, 6]]) {
      await page.setViewportSize({ width: lebar, height: 900 });
      await page.goto("mulai.html");
      const k = await tungguKartu(page, "N-MUL-01");
      const atas = await k.locator(".wajah").evaluateAll((el) => el.map((e) => Math.round(e.getBoundingClientRect().top)));
      expect(atas.filter((t) => t === atas[0]).length, `lebar ${lebar}`).toBe(kolom);
    }
  });
});

test.describe("permainan Hak atau Kewajiban?", () => {
  test("UJ-M2: 14 butir dengan keyboard, urutan tombol, token, neraca seimbang, kartu N-MUL-03, lencana", async ({ page }) => {
    test.setTimeout(120_000);
    const catatan = pantau(page);
    await page.goto("mulai.html");
    const game = await bukaPermainan(page);
    const label = await game.locator(".hk-pilih").allInnerTexts();
    expect(label.map((t) => t.trim())).toEqual(["Kewajiban", "Keduanya", "Hak"]);
    // 06 UJ-M4: HK-04 dijawab "Hak" → umpan balik menyebut Keduanya dan Pasal 27 ayat (3) (diperiksa di mainkan)
    await mainkan(page, { keyboard: true, salahId: "HK-04" });
    // 6 hak + 2 keduanya = 8 token hak; 6 kewajiban + 2 keduanya = 8 token kewajiban
    await expect(game.locator(".hk-sisi-hak .hk-token")).toHaveCount(8);
    await expect(game.locator(".hk-sisi-kewajiban .hk-token")).toHaveCount(8);
    await expect(game.locator("nw-neraca nw-nara")).toHaveAttribute("pose", "seimbang");
    await expect(game.locator(".hk-seimbang")).toContainText("Seimbang!");
    const k3 = await tungguKartu(page, "N-MUL-03");
    await expect(k3).toContainText("Kamu menjawab 13 dari 14 pernyataan dengan tepat.");
    const simpan = await bacaPenyimpanan(page);
    expect(simpan.mulai.hakKewajiban).toEqual({ terbaik: 13, dimainkan: 1 });
    expect(simpan.lencana).toContain("siap-belajar");
    expect(catatan.skrip).toEqual([]);
  });

  test("UJ-M3: Main lagi dari kartu N-MUL-03 mengacak urutan dan mengosongkan neraca", async ({ page }) => {
    test.setTimeout(240_000);
    await page.goto("mulai.html");
    await bukaPermainan(page);
    const urutan = [await mainkan(page)];
    const k3 = await tungguKartu(page, "N-MUL-03");
    await k3.getByRole("button", { name: "Seimbang" }).click();
    for (let i = 0; i < 2; i++) {
      await k3.getByRole("button", { name: "Main lagi" }).click();
      await expect(page.locator("nw-hak-kewajiban .hk-token")).toHaveCount(0);
      await expect(page.locator("nw-hak-kewajiban .hk-hitung")).toHaveText("1/14");
      await expect(page.locator("nw-hak-kewajiban .hk-pernyataan")).toBeFocused();
      urutan.push(await mainkan(page));
    }
    expect(new Set(urutan.map((u) => u.join())).size).toBeGreaterThanOrEqual(2);
    for (const u of urutan) expect([...u].sort()).toEqual(HK.butir.map((b) => b.id).sort());
  });

  test("UJ-M4: hasil diumumkan; tombol akhir permainan tidak tampil bersama kartu N-MUL-03", async ({ page }) => {
    test.setTimeout(120_000);
    await page.addInitScript(() => {
      window.__umum = [];
      new MutationObserver(() => {
        const t = document.getElementById("pengumuman")?.textContent?.trim();
        if (t) window.__umum.push(t);
      }).observe(document, { subtree: true, childList: true, characterData: true });
    });
    await page.goto("mulai.html");
    await bukaPermainan(page);
    await mainkan(page);
    await expect.poll(() => page.evaluate(() => window.__umum.join("\n")), { timeout: 5000 }).toContain("Seimbang!");
    const umum = await page.evaluate(() => window.__umum.join("\n"));
    expect(umum).toMatch(/Tepat!/);
    expect(umum).toMatch(/2\/14\./);
    const k3 = await tungguKartu(page, "N-MUL-03");
    await expect(page.locator(".hk-akhir-sendiri")).toBeHidden();
    await k3.getByRole("button", { name: "Seimbang" }).click();
    await expect(k3.getByRole("button", { name: "Main lagi" })).toBeVisible();
    await expect(page.locator(".hk-akhir-sendiri")).toBeHidden();
  });

  test("UJ-M5: gerak berkurang, tidak ada animasi gerak saat menjawab; keadaan akhir sama", async ({ page }) => {
    test.setTimeout(120_000);
    await page.addInitScript(() => {
      window.__gerak = 0;
      document.addEventListener("transitionstart", (e) => { if (/translate|rotate|scale|transform/.test(e.propertyName)) window.__gerak++; });
      document.addEventListener("animationstart", (e) => { if (e.target.closest?.("nw-hak-kewajiban, nw-cek-perasaan")) window.__gerak++; });
    });
    await page.goto("mulai.html");
    await bukaPermainan(page);
    await mainkan(page);
    expect(await page.evaluate(() => window.__gerak)).toBe(0);
    await expect(page.locator("nw-hak-kewajiban .hk-token")).toHaveCount(16);
  });

  test("kunjungan ulang: permainan langsung tampil, tombol akhir milik permainan muncul saat kartu tidak berjalan", async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto("mulai.html");
    await bukaPermainan(page);
    await mainkan(page);
    const k3 = await tungguKartu(page, "N-MUL-03");
    await k3.getByRole("button", { name: "Seimbang" }).click();
    await k3.getByRole("button", { name: "Lanjut" }).click();
    await tungguKartu(page, "N-MUL-04");
    await page.reload();
    await tungguKartu(page, "N-MUL-01");
    await expect(page.locator("nw-hak-kewajiban")).toBeVisible();
    await mainkan(page);
    await expect(page.locator(".hk-akhir-sendiri")).toBeVisible();
    await page.locator(".hk-akhir-sendiri").getByRole("button", { name: "Lanjut" }).click();
    await expect(page.locator("#judul-tujuan")).toBeFocused();
  });
});

test.describe("tujuan belajar dan pemantik", () => {
  test("UJ-M6: catatan pemantik muncul bersama kartunya, tersimpan, pulih; misi HTML tersembunyi saat kartu tampil", async ({ page }) => {
    test.setTimeout(120_000);
    await isiPenyimpanan(page, { percakapan: { selesai: ["N-MUL-02", "N-MUL-03"] } });
    await page.goto("mulai.html");
    await (await tungguKartu(page, "N-MUL-01")).locator(".wajah").first().click();
    const k4 = await tungguKartu(page, "N-MUL-04");
    await expect(page.locator(".misi-tanpa-js")).toBeHidden();
    await expect(k4.locator(".label-butir")).toHaveText(["Misi 1", "Misi 2"]);
    await expect(page.locator(".catatan-pemantik").first()).toBeHidden();
    await k4.locator(".tombol-pilihan").first().click();
    const k5 = await tungguKartu(page, "N-MUL-05");
    await expect(k5.locator('span[data-asal="adaptasi"]')).toHaveCSS("display", "block");
    await k5.locator(".tombol-pilihan").first().click();
    const k6 = await tungguKartu(page, "N-MUL-06");
    const kolom = page.locator('.catatan-pemantik textarea[name="1"]');
    await expect(kolom).toBeVisible();
    await expect(kolom).toHaveAccessibleName("Catatanmu (opsional)");
    await expect(kolom).toHaveAccessibleDescription(/Jangan menulis nama orang/);
    await kolom.fill("Catatan uji pemantik.");
    await expect(page.locator(".status-simpan")).toHaveText("Tersimpan di perangkat ini");
    expect((await bacaPenyimpanan(page)).mulai.catatanPemantik).toEqual({ 1: "Catatan uji pemantik." });
    // Jawaban kartu sensitif N-MUL-05 tidak pernah disimpan
    expect(JSON.stringify(await bacaPenyimpanan(page))).not.toMatch(/"N-MUL-05"\s*:/);
    await page.reload();
    await expect(page.locator('.catatan-pemantik textarea[name="1"]')).toHaveValue("Catatan uji pemantik.");
    expect(k6).toBeTruthy();
  });

  test("UJ-M6: Mode kelas tidak menyimpan catatan pemantik", async ({ page }) => {
    await isiPenyimpanan(page, { pengaturan: { modeKelas: true }, percakapan: { selesai: ["N-MUL-04", "N-MUL-05"] } });
    await page.goto("mulai.html");
    await tungguKartu(page, "N-MUL-01");
    const kolom = page.locator('.catatan-pemantik textarea[name="1"]');
    await kolom.evaluate((el) => { el.closest(".catatan-pemantik").style.display = "grid"; });
    await kolom.fill("Tidak boleh tersimpan");
    await kolom.blur();
    await page.waitForTimeout(800);
    expect(JSON.stringify(await bacaPenyimpanan(page))).not.toContain("Tidak boleh tersimpan");
  });

  test("tanpa JavaScript: misi, kolom catatan, grafik cadangan, dan bantuan tampil", async ({ browser }) => {
    const konteks = await browser.newContext({ javaScriptEnabled: false });
    const page = await konteks.newPage();
    await page.goto("mulai.html");
    await expect(page.locator(".misi-tanpa-js")).toBeVisible();
    await expect(page.locator(".catatan-pemantik")).toHaveCount(3);
    await expect(page.locator(".catatan-pemantik").first()).toBeVisible();
    await expect(page.locator("nw-hak-kewajiban .cadangan")).toBeVisible();
    await expect(page.locator("#butuh-bantuan")).toBeVisible();
    await konteks.close();
  });
});

test.describe("status stasiun", () => {
  for (const kelas of [false, true]) {
    test(`UJ-S1: Mulai Selesai setelah N-MUL-09${kelas ? ", tidak berubah di Mode kelas" : ""}`, async ({ page }) => {
      const sebelum = NASKAH.kartu.map((k) => k.id).filter((id) => id !== "N-MUL-09" && id !== "N-MUL-01");
      await isiPenyimpanan(page, { pengaturan: { modeKelas: kelas }, percakapan: { selesai: sebelum } });
      await page.goto("mulai.html");
      await (await tungguKartu(page, "N-MUL-01")).locator(".wajah").first().click();
      const k9 = await tungguKartu(page, "N-MUL-09");
      await k9.getByRole("button", { name: "Aku mau membaca Ruang Baca dulu" }).click();
      await page.waitForURL(/ruang-baca\.html/);
      const simpan = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), KUNCI_SIMPAN);
      if (kelas) expect(simpan.progres?.stasiun?.mulai).not.toBe("selesai");
      else expect(simpan.progres.stasiun.mulai).toBe("selesai");
    });
  }

  test("UJ-S2: Ulangi percakapan, wajah kembali bertanya dan permainan tetap bisa dimainkan", async ({ page }) => {
    test.setTimeout(120_000);
    await isiPenyimpanan(page, { percakapan: { selesai: NASKAH.kartu.map((k) => k.id).filter((id) => id !== "N-MUL-01") } });
    await page.goto("mulai.html");
    await (await tungguKartu(page, "N-MUL-01")).locator(".wajah").first().click();
    await page.getByRole("button", { name: "Ulangi percakapan" }).click();
    await page.locator("dialog[open]").getByRole("button", { name: "Mulai lagi" }).click();
    const k1 = await tungguKartu(page, "N-MUL-01");
    await expect(k1.locator(".wajah")).toHaveCount(6);
    await expect(k1.locator(".wajah.dipilih")).toHaveCount(0);
    await expect(k1.locator(".gelembung-nara")).toHaveCount(1);
    await k1.locator(".wajah").nth(1).click();
    await expect(k1.locator(".wajah.dipilih")).toHaveCount(1);
    const k2 = await tungguKartu(page, "N-MUL-02");
    await k2.getByRole("button", { name: "Siap!" }).click();
    await mainkan(page);
    await tungguKartu(page, "N-MUL-03");
  });
});
