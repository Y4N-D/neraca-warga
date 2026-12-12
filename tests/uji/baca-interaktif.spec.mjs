// Uji NW-07 Interaktif Ruang Baca (docs/spek/NW-07.md S9): UJ-R3 s.d. UJ-R5 (06 §4.4) dan UJ-R7 s.d. UJ-R11.
// Naskah Ruang Baca dipaksa berstatus disetujui seperti ruang-baca.spec.mjs. Kartu pasangan dicari lewat teksnya.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { ubahData, semuaStatus, isiPenyimpanan, bacaPenyimpanan, tungguKartu, tungguTanggapan, tombolTab, KUNCI_SIMPAN } from "./bantu.mjs";
import { PASANGAN, PASAL, kartuPasangan, mainkanPasangan, mainkanSiapa, jawabanSituasi } from "./bantu-baca.mjs";

async function setujui(page) {
  for (const nama of ["baca-permasalahan", "baca-upaya", "baca-ham", "baca-penegakan-hukum"]) {
    await ubahData(page, `percakapan/${nama}`, (n) => {
      semuaStatus("disetujui")(n);
      if (n.penutup) n.penutup.status = "disetujui";
      return n;
    });
  }
}

/** Menjawab kartu aktif dengan pilihan pertama sampai kartu `id` aktif. */
async function sampaiKartu(page, id) {
  for (let i = 0; i < 12; i++) {
    const target = page.locator(`nw-tanya[kartu="${id}"][data-keadaan="aktif"] .tombol-pilihan`);
    if (await target.count()) return page.locator(`nw-tanya[kartu="${id}"]`);
    await page.locator('nw-tanya[data-keadaan="aktif"] :is(.tombol-pilihan, textarea, input[type="checkbox"])').first().waitFor();
    if (await target.count()) return page.locator(`nw-tanya[kartu="${id}"]`);
    const aktif = page.locator('nw-tanya[data-keadaan="aktif"]:has(:is(.tombol-pilihan, textarea, input[type="checkbox"]))').first();
    if (await aktif.locator('input[type="checkbox"]').count()) {
      await aktif.locator('input[type="checkbox"]').first().check();
      await aktif.getByRole("button", { name: "Kirim jawaban" }).click();
      await tungguTanggapan(page);
      continue;
    }
    if (await aktif.locator("textarea").count()) {
      for (const k of await aktif.locator("textarea").all()) await k.fill("Jawaban uji");
      await aktif.getByRole("button", { name: "Kirim jawaban" }).click();
    } else {
      await aktif.locator(".tombol-pilihan").first().click();
    }
    await tungguTanggapan(page);
  }
  throw new Error(`kartu ${id} tidak tercapai`);
}

const PS = PASANGAN.pasangan;
const JALUR = "ruangBaca";

test.describe("NW-07 kegiatan Ruang Baca", () => {
  test.beforeEach(async ({ page }) => {
    await setujui(page);
  });

  test("UJ-R3: Pasangan Seimbang, petunjuk setelah 2 kali keliru pada hak yang sama, 7 pasangan, kartu penunggu @lintas", async ({ page }) => {
    await page.goto("baca-upaya.html");
    const kartu = await sampaiKartu(page, "N-RB2-05");
    await kartu.locator(".tombol-pilihan").first().click();
    await tungguTanggapan(page);
    await expect(page.locator('nw-tanya[kartu="N-RB2-06"]')).toBeEmpty();
    // urutan kolom: Kewajiban (kiri) lalu Hak (kanan)
    const judul = await page.locator("nw-pasangan .ps-judul").allTextContents();
    expect(judul).toEqual(["Kewajiban", "Hak"]);
    const umpan = page.locator("nw-pasangan .umpan-kegiatan");
    // keliru sekali pada PS-1 dan sekali pada PS-2: belum ada petunjuk
    await kartuPasangan(page, "hak", PS[0].hak).click();
    await kartuPasangan(page, "kewajiban", PS[2].kewajiban).click();
    await expect(umpan).toContainText(PASANGAN.umpanBalik.belum);
    await kartuPasangan(page, "hak", PS[1].hak).click();
    await kartuPasangan(page, "kewajiban", PS[2].kewajiban).click();
    await expect(umpan).not.toContainText(PASANGAN.umpanBalik.petunjuk);
    // keliru kedua pada PS-1: petunjuk (boleh mulai dari kolom kewajiban; hak PS-2 yang masih terpilih dibatalkan dulu)
    await kartuPasangan(page, "hak", PS[1].hak).click();
    await kartuPasangan(page, "kewajiban", PS[3].kewajiban).click();
    await kartuPasangan(page, "hak", PS[0].hak).click();
    await expect(umpan).toContainText(PASANGAN.umpanBalik.petunjuk);
    await expect(kartuPasangan(page, "kewajiban", PS[3].kewajiban)).toHaveAttribute("aria-pressed", "true");
    // pasangan tepat menyatu, penghitung naik
    await kartuPasangan(page, "kewajiban", PS[3].kewajiban).click(); // batal pilih
    await kartuPasangan(page, "hak", PS[0].hak).click();
    await kartuPasangan(page, "kewajiban", PS[0].kewajiban).click();
    await expect(page.locator("nw-pasangan .ps-hitung")).toHaveText("1 dari 7 pasangan seimbang");
    await expect(umpan).toContainText(PASANGAN.umpanBalik.tepat);
    await expect(page.locator("nw-pasangan .ps-pasangan")).toContainText(PS[0].hak);
    await mainkanPasangan(page);
    await expect(umpan).toContainText(PASANGAN.umpanBalik.selesai);
    await expect(page.locator("nw-pasangan .ps-kolom")).toBeHidden();
    await tungguKartu(page, "N-RB2-06");
    expect((await bacaPenyimpanan(page))[JALUR].pasanganSelesai).toBe(true);
  });

  test("UJ-R4: Peta Pasal 17 entri, pencarian, dialog, centang tersimpan @lintas", async ({ page }) => {
    await page.goto("baca-ham.html#peta-pasal");
    const peta = page.locator("nw-peta-pasal");
    await expect(peta.locator(".kotak-pasal")).toHaveCount(17);
    await expect(peta.locator(".kelompok-pasal").nth(0).locator(".kotak-pasal")).toHaveCount(10);
    await expect(peta.locator(".kelompok-pasal").nth(1).locator(".kotak-pasal")).toHaveCount(7);
    await expect(peta.getByRole("button", { name: /Pasal 24 ayat \(2\)/ })).toContainText("Kelembagaan");
    const cari = page.getByLabel("Cari pasal");
    await cari.fill("28J");
    await expect(peta.locator(".kotak-pasal:visible")).toHaveCount(1);
    await expect(peta.locator(".kelompok-pasal").nth(0).locator(".judul-kisi-pasal span")).toHaveText("1 pasal");
    await expect(page.locator("#pengumuman")).toHaveText("1 pasal ditemukan.");
    await cari.fill("zzz");
    await expect(peta.locator(".kosong-pasal")).toBeVisible();
    await expect(page.locator("#pengumuman")).toHaveText("Tidak ada pasal yang cocok.");
    await cari.fill("27 (3)");
    await expect(peta.locator(".kotak-pasal:visible")).toHaveText([/Pasal 27 ayat \(3\)/]);
    await cari.fill("28J");
    const kotak = peta.locator(".kotak-pasal:visible");
    await kotak.click();
    const dialog = page.getByRole("dialog", { name: "Pasal 28J" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText(PASAL.pasal.find((p) => p.id === "28J").pokok.teks);
    await expect(dialog).toContainText("Kewajiban");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(kotak).toBeFocused();
    await expect(kotak).toContainText("sudah dibuka");
    expect((await bacaPenyimpanan(page))[JALUR].pasalDibuka).toEqual(["28J"]);
    await page.reload();
    await expect(page.locator("nw-peta-pasal .kotak-pasal.dibuka")).toHaveCount(1);
  });

  test("UJ-R5: Siapa yang Menangani? dua babak, tanggapan dengan alasan, hasil, Main lagi @lintas", async ({ page }) => {
    await page.goto("baca-penegakan-hukum.html");
    const kartu = await sampaiKartu(page, "N-RB4-04");
    await kartu.getByRole("button", { name: "4" }).click();
    await tungguTanggapan(page);
    await expect(page.locator('nw-tanya[kartu="N-RB4-05"]')).toBeEmpty();
    const siapa = page.locator("nw-siapa");
    await expect(siapa.locator(".sm-posisi")).toHaveText("Babak 1 dari 2 · Situasi 1 dari 5");
    // situasi 1 keliru
    const s1 = (await siapa.locator(".sm-situasi").textContent()).trim();
    await siapa.locator(".sm-pilihan").filter({ hasNotText: jawabanSituasi(s1) }).first().click();
    await expect(siapa.locator(".umpan-kegiatan")).toContainText(`Belum tepat. Yang menangani: ${jawabanSituasi(s1)}.`);
    await expect(siapa.locator(".sm-pilihan.jawaban-tepat")).toHaveText(jawabanSituasi(s1));
    await siapa.getByRole("button", { name: "Situasi berikutnya" }).click();
    await expect(siapa.locator(".sm-situasi")).toBeFocused();
    // sisa babak 1, lalu SM-06 di babak 2
    for (let i = 1; i < 5; i++) {
      const t = (await siapa.locator(".sm-situasi").textContent()).trim();
      await siapa.locator(".sm-pilihan").filter({ hasText: new RegExp(`^${jawabanSituasi(t)}$`) }).click();
      await siapa.locator(".sm-lanjut").click();
    }
    await expect(siapa.locator(".sm-babak")).toHaveText("Babak 2 · Lembaga peradilan");
    await expect(siapa.locator(".sm-situasi")).toHaveText("Warga bersengketa dengan pejabat pemerintah akibat terbitnya keputusan tata usaha negara.");
    await siapa.getByRole("button", { name: "Peradilan Tata Usaha Negara" }).click();
    await expect(siapa.locator(".umpan-kegiatan p")).toHaveText(["Tepat!", "Sengketa TUN antara warga dan badan/pejabat TUN."]);
    for (let i = 1; i < 5; i++) {
      await siapa.locator(".sm-lanjut").click();
      const t = (await siapa.locator(".sm-situasi").textContent()).trim();
      await siapa.locator(".sm-pilihan").filter({ hasText: new RegExp(`^${jawabanSituasi(t)}$`) }).click();
    }
    await expect(siapa.locator(".sm-lanjut")).toHaveText("Lihat hasil");
    await siapa.locator(".sm-lanjut").click();
    await expect(siapa.locator(".sm-hasil")).toHaveText("Kamu menjawab 9 dari 10 situasi dengan tepat.");
    await tungguKartu(page, "N-RB4-05");
    expect((await bacaPenyimpanan(page))[JALUR].siapaSkor).toBe(9);
    await siapa.getByRole("button", { name: "Main lagi" }).click();
    await expect(siapa.locator(".sm-posisi")).toHaveText("Babak 1 dari 2 · Situasi 1 dari 5");
  });

  test("UJ-R7: keenam jangkar tanpa data-nanti; kartu penunggu muncul setelah nw:selesai", async ({ page }) => {
    for (const berkas of ["baca-permasalahan.html", "baca-upaya.html", "baca-ham.html", "baca-penegakan-hukum.html"]) {
      await page.goto(berkas);
      expect(await page.locator("nw-tanya[data-nanti]").count(), berkas).toBe(0);
    }
    await page.goto("baca-penegakan-hukum.html");
    const kartu = await sampaiKartu(page, "N-RB4-04");
    await kartu.locator(".tombol-pilihan").first().click();
    await tungguTanggapan(page);
    await expect(page.locator('nw-tanya[kartu="N-RB4-05"]')).toBeEmpty();
    await mainkanSiapa(page);
    await expect(page.locator('nw-tanya[kartu="N-RB4-05"] .gelembung-nara').first()).toBeVisible();
  });

  test("UJ-R8: Tebak Pasal tiga soal, judul pita menunggu kartu, Lanjut di bawah peta @lintas", async ({ page }) => {
    await page.goto("baca-ham.html");
    await tungguKartu(page, "N-RB3-01");
    await expect(page.locator("#judul-peta-pasal")).toBeHidden();
    const kartu = await sampaiKartu(page, "N-RB3-05");
    await expect(page.locator("#judul-peta-pasal")).toBeVisible();
    for (const label of ["28J", "28H", "28B"]) {
      await kartu.getByRole("button", { name: label, exact: true }).click();
      await tungguTanggapan(page);
    }
    await expect(kartu).toContainText("Kamu menebak 2 dari 3 dengan tepat.");
    await expect(kartu).toContainText("Belum tepat. Jawabannya Pasal 28E.");
    const lanjut = page.locator('[data-tombol-kartu="N-RB3-05"] button');
    await expect(lanjut).toHaveText("Lanjut");
    const posisi = await page.evaluate(() => {
      const peta = document.querySelector("nw-peta-pasal").getBoundingClientRect();
      const tombol = document.querySelector('[data-tombol-kartu="N-RB3-05"] button').getBoundingClientRect();
      return tombol.top - peta.bottom;
    });
    expect(posisi).toBeGreaterThanOrEqual(0);
    await lanjut.click();
    const berikut = await tungguKartu(page, "N-RB3-06");
    await expect(berikut.locator(".gelembung-nara").first()).toBeFocused();
    await expect(page.locator('[data-tombol-kartu="N-RB3-05"]')).toBeEmpty();
  });

  test("UJ-R9: Kartu Masalah dan Pohon Peradilan dengan keyboard", async ({ page, browserName }) => {
    await page.goto("baca-permasalahan.html#isi");
    // Mesin percakapan memfokuskan kartu Nara pertama saat siap; tunggu dulu agar fokus tidak berpindah di tengah uji.
    await page.locator('nw-tanya[data-keadaan="aktif"]').first().waitFor();
    await page.waitForLoadState("networkidle");
    const kartu = page.locator(".kartu-masalah");
    await expect(kartu).toHaveCount(4);
    for (const k of await kartu.all()) await expect(k).not.toHaveAttribute("open");
    await kartu.nth(1).locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(kartu.nth(1)).toHaveAttribute("open");
    const rapi = (t) => t.replace(/\s+/g, " ").trim();
    const asli = rapi(await page.locator("#masalah-b").textContent());
    expect(rapi(await kartu.nth(1).locator(".km-isi p").textContent())).toBe(asli);
    await expect(kartu.nth(1).getByRole("link", { name: "Selidiki kasusnya di LKPD 2" })).toHaveAttribute("href", "kasus-2.html");
    await page.goto("baca-penegakan-hukum.html#isi");
    await page.locator('nw-tanya[data-keadaan="aktif"]').first().waitFor();
    await page.waitForLoadState("networkidle");
    const pohon = page.locator(".pohon");
    for (const nama of ["Peradilan Umum", "Peradilan Agama", "Peradilan Militer", "Peradilan Tata Usaha Negara"]) await expect(pohon.getByText(nama, { exact: true })).toBeVisible();
    await expect(pohon.getByText("Pengadilan Negeri")).toBeHidden();
    await pohon.locator("summary", { hasText: "Peradilan Umum" }).focus();
    await page.keyboard.press(browserName === "webkit" ? "Space" : "Enter");
    await expect(pohon.getByText("Pengadilan Negeri")).toBeVisible();
  });

  test("UJ-R10: Pasangan Seimbang, Peta Pasal, dan Siapa dengan keyboard saja @lintas", async ({ page, browserName }) => {
    const tab = tombolTab(browserName);
    const tabKe = async (cek, arg, tombol = tab) => {
      for (let i = 0; i < 120; i++) {
        await page.keyboard.press(tombol);
        if (await page.evaluate(cek, arg)) return;
      }
      throw new Error("fokus tidak sampai");
    };
    // Pasangan: pilih hak lalu kewajiban yang tepat (kolom Kewajiban di depan, jadi mundur dengan Shift+Tab)
    await page.goto("baca-upaya.html#isi");
    await page.locator("nw-pasangan .ps-kartu").first().waitFor();
    await page.locator("#judul").focus();
    const fokusKartu = (t) => document.activeElement?.matches(".ps-kartu") && document.activeElement.textContent === t;
    await tabKe(fokusKartu, PS[0].hak);
    await page.keyboard.press("Enter");
    await tabKe(fokusKartu, PS[0].kewajiban, `Shift+${tab}`);
    await page.keyboard.press("Space");
    await expect(page.locator("nw-pasangan .ps-pasangan")).toHaveCount(1);
    expect(await page.evaluate(() => document.activeElement?.matches(".ps-kartu"))).toBe(true);
    // Peta Pasal: cari, buka dengan Enter, tutup dengan Esc
    await page.goto("baca-ham.html#isi");
    await page.getByLabel("Cari pasal").fill("28G");
    await page.keyboard.press(tab);
    await expect(page.locator(".kotak-pasal:focus")).toContainText("Pasal 28G");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog", { name: "Pasal 28G" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Tutup" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.locator(".kotak-pasal:focus")).toContainText("Pasal 28G");
    // Siapa: pilih dengan Enter, lanjut dengan Enter, fokus ke situasi baru
    await page.goto("baca-penegakan-hukum.html#isi");
    await page.locator("nw-siapa .sm-pilihan").first().waitFor();
    const t = (await page.locator(".sm-situasi").textContent()).trim();
    await page.locator(".sm-situasi").focus();
    await tabKe((j) => document.activeElement?.matches(".sm-pilihan") && document.activeElement.textContent === j, jawabanSituasi(t));
    await page.keyboard.press("Enter");
    await expect(page.locator(".umpan-kegiatan")).toContainText("Tepat!");
    await tabKe(() => document.activeElement?.matches(".sm-lanjut"));
    await page.keyboard.press("Enter");
    await expect(page.locator(".sm-situasi")).toBeFocused();
    expect(await page.locator("#pengumuman").textContent()).not.toMatch(/Nara/);
  });

  test("UJ-R11: Mode kelas tidak menyimpan; tanpa JavaScript tabel dan lipatan; gerak berkurang", async ({ page, browser }) => {
    await isiPenyimpanan(page, { pengaturan: { tema: "otomatis", modeKelas: true } });
    await page.goto("baca-upaya.html#isi");
    await mainkanPasangan(page);
    await page.goto("baca-ham.html#isi");
    await page.locator(".kotak-pasal").first().click();
    await page.keyboard.press("Escape");
    await page.goto("baca-penegakan-hukum.html#isi");
    await page.locator("nw-siapa .sm-pilihan").first().waitFor();
    await mainkanSiapa(page);
    const isi = await bacaPenyimpanan(page);
    expect(isi[JALUR]).toBeUndefined();
    // tanpa JavaScript
    const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL: test.info().project.use.baseURL });
    const p = await ctx.newPage();
    await p.goto("baca-ham.html");
    await expect(p.locator("#peta-pasal table tbody tr")).toHaveCount(10);
    await p.goto("baca-upaya.html");
    await expect(p.locator("nw-pasangan .cadangan")).toBeVisible();
    await p.goto("baca-permasalahan.html");
    await p.locator(".kartu-masalah summary").first().click();
    await expect(p.locator(".kartu-masalah").first()).toHaveAttribute("open");
    await ctx.close();
    // gerak berkurang: tidak ada gerak spasial yang berjalan
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.evaluate((k) => localStorage.removeItem(k), KUNCI_SIMPAN);
    await page.goto("baca-upaya.html#isi");
    await kartuPasangan(page, "hak", PS[0].hak).click();
    await kartuPasangan(page, "kewajiban", PS[1].kewajiban).click();
    const gerak = await page.evaluate(() => document.getAnimations().filter((a) => {
      const k = a.effect?.getKeyframes?.() ?? [];
      return k.some((f) => f.translate || f.rotate || f.scale || f.transform);
    }).length);
    expect(gerak).toBe(0);
  });

  test("S9: CLS ≤ 0,1 saat dibuka langsung di jangkar #peta-pasal (CPU 4 kali lebih lambat)", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "PerformanceObserver layout-shift hanya di Chromium");
    for (const [lebar, tinggi] of [[360, 740], [1440, 900]]) {
      await page.setViewportSize({ width: lebar, height: tinggi });
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await page.addInitScript(() => {
        window.__cls = 0;
        new PerformanceObserver((d) => {
          for (const e of d.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
        }).observe({ type: "layout-shift", buffered: true });
      });
      await page.goto("baca-ham.html#peta-pasal");
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(1500);
      expect(await page.evaluate(() => window.__cls), `${lebar}×${tinggi}`).toBeLessThanOrEqual(0.1);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
    }
  });

  for (const tema of ["light", "dark"]) {
    test(`axe kegiatan selesai dan dialog pasal terbuka (tema ${tema})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: tema });
      const cek = async (nama) => {
        // Sama dengan aksesibilitas.spec.mjs: ukur setelah animasi masuk (muncul, gelembung, dialog) selesai
        await page.waitForLoadState("networkidle");
        await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running" || a.effect?.getTiming().iterations === Infinity || (a.timeline && !(a.timeline instanceof DocumentTimeline))));
        const hasil = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
        const berat = hasil.violations.filter((v) => ["serious", "critical"].includes(v.impact));
        expect(berat.map((v) => `${nama}: ${v.id} ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
      };
      await page.goto("baca-permasalahan.html#isi");
      await page.locator(".kartu-masalah summary").first().click();
      await cek("Kartu Masalah");
      await page.goto("baca-upaya.html#isi");
      await kartuPasangan(page, "hak", PS[0].hak).click();
      await kartuPasangan(page, "kewajiban", PS[1].kewajiban).click();
      await cek("Pasangan keliru");
      await mainkanPasangan(page);
      await cek("Pasangan selesai");
      await page.goto("baca-ham.html#isi");
      await page.locator(".kotak-pasal").first().click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await cek("dialog pasal");
      await page.goto("baca-penegakan-hukum.html#isi");
      await page.locator("nw-siapa .sm-pilihan").first().click();
      await cek("Siapa umpan balik");
      await page.locator(".pohon summary", { hasText: "Peradilan Umum" }).click();
      await mainkanSiapa(page);
      await cek("Siapa hasil");
    });
  }
});
