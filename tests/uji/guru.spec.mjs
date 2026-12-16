// Uji NW-11 Mode Guru: guru.html (docs/spek/NW-11.md S3 s.d. S7, S13; 06 UJ-T1, UJ-T2, UJ-D10).
// Tanda @lintas: juga dijalankan di Firefox dan WebKit (06 §2 D3). Timer memakai jam palsu Playwright.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { isiPenyimpanan, bacaPenyimpanan, pantau, KUNCI_SIMPAN } from "./bantu.mjs";

const ALUR = JSON.parse(readFileSync(new URL("../../assets/data/alur-guru.json", import.meta.url), "utf8"));
const HK = JSON.parse(readFileSync(new URL("../../assets/data/hak-kewajiban.json", import.meta.url), "utf8"));
const TAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

const utama = (page) => page.locator("nw-timer[data-timer-utama]");
const angka = (page) => utama(page).locator(".timer-digit");
const tombolAlih = (page) => utama(page).locator(".timer-alih");
const berikut = (page) => utama(page).locator(".timer-berikutnya");
const aktif = (page) => page.locator("li.segmen[aria-current=step]");
const mmss = (menit) => `${String(menit).padStart(2, "0")}:00`;

/** Mencatat setiap teks yang muncul di #pengumuman. */
function pasangPencatatPengumuman() {
  window.__umum = [];
  document.addEventListener("DOMContentLoaded", () => {
    const el = document.getElementById("pengumuman");
    new MutationObserver(() => {
      const t = el.textContent.trim();
      if (t) window.__umum.push(t);
    }).observe(el, { childList: true, characterData: true, subtree: true });
  });
}

async function buka(page, { jam = false } = {}) {
  if (jam) await page.clock.install();
  await page.addInitScript(pasangPencatatPengumuman);
  await page.goto("guru.html");
  await expect(page.locator(".daftar-panel[data-siap]")).toBeAttached();
}

async function sembunyikanTab(page, tersembunyi) {
  await page.evaluate((h) => {
    Object.defineProperty(document, "visibilityState", { value: h ? "hidden" : "visible", configurable: true });
    Object.defineProperty(document, "hidden", { value: h, configurable: true });
    document.dispatchEvent(new Event("visibilitychange"));
  }, tersembunyi);
}

test.describe("NW-11 guru.html", () => {
  test("UJ-T1: tujuh segmen berurutan sesuai alur-guru.json, jumlah 120 menit, timer mengikuti segmen @lintas", async ({ page }) => {
    const catatan = pantau(page);
    await buka(page);
    expect(ALUR.segmen.reduce((j, s) => j + s.menit, 0)).toBe(120);
    const li = page.locator("li.segmen");
    await expect(li).toHaveCount(ALUR.segmen.length);
    for (const [i, s] of ALUR.segmen.entries()) {
      await expect(li.nth(i)).toHaveAttribute("data-segmen", s.id);
      await expect(li.nth(i).locator(".segmen-nama")).toHaveText(new RegExp(`^${s.nama.replace(/[.]/g, "\\.")}`));
      await expect(li.nth(i).locator(".chip-segmen")).toHaveText(s.prinsip);
    }
    for (const [i, s] of ALUR.segmen.entries()) {
      await expect(aktif(page)).toHaveCount(1);
      await expect(aktif(page)).toHaveAttribute("data-segmen", s.id);
      await expect(aktif(page).locator(".segmen-status")).toHaveText("Sedang berjalan");
      await expect(angka(page)).toHaveText(mmss(s.menit));
      await expect(page.locator(`[data-panel="${s.id}"]`)).toBeVisible();
      await expect(page.locator(".panel-segmen:visible")).toHaveCount(1);
      // segmen yang sudah lewat bertanda (selesai) bagi pembaca layar
      await expect(page.locator("li.segmen.selesai")).toHaveCount(i);
      if (i > 0) await expect(li.nth(i - 1).locator(".tanda-selesai")).toHaveText(/\(selesai\)/);
      if (i < ALUR.segmen.length - 1) await berikut(page).click();
    }
    // memilih segmen langsung dari daftar
    await page.locator('li.segmen[data-segmen="inti-3"] .segmen-pilih').click();
    await expect(angka(page)).toHaveText("25:00");
    expect([...catatan.konsol, ...catatan.skrip, ...catatan.gagal, ...catatan.csp]).toEqual([]);
  });

  test("UJ-T2: tampilan proyektor dengan papan ketik saja; pintasan mati di tampilan biasa @lintas", async ({ page }) => {
    await buka(page, { jam: true });
    const proyektor = page.locator("[data-proyektor]");
    // tampilan biasa: Spasi pada area kosong tidak memulai timer
    await page.locator("#judul-segmen-aktif, .panel-judul:visible").first().click();
    await page.keyboard.press("Space");
    await expect(utama(page)).toHaveAttribute("data-keadaan", "siap");
    await proyektor.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("html")).toHaveClass(/mode-proyektor/);
    await expect(proyektor).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".kepala")).toBeHidden();
    await expect(page.locator(".bantuan-pintasan")).toBeVisible();
    // → dari tombol proyektor: panah tidak dipakai tombol, jadi pintasan berlaku
    await page.keyboard.press("ArrowRight");
    await expect(aktif(page)).toHaveAttribute("data-segmen", "inti-1");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowLeft");
    await expect(aktif(page)).toHaveAttribute("data-segmen", "inti-1");
    // Spasi pada tombol menjalankan tombol itu saja (tidak dobel): tampilan proyektor mati
    await page.keyboard.press("Space");
    await expect(page.locator("html")).not.toHaveClass(/mode-proyektor/);
    await expect(utama(page)).toHaveAttribute("data-keadaan", "siap");
    await page.keyboard.press("Space");
    await expect(page.locator("html")).toHaveClass(/mode-proyektor/);
    // Spasi di luar kontrol: mulai, jeda, lanjut
    await page.locator(".panel-judul:visible").click();
    await page.keyboard.press("Space");
    await expect(utama(page)).toHaveAttribute("data-keadaan", "jalan");
    await page.keyboard.press("Space");
    await expect(utama(page)).toHaveAttribute("data-keadaan", "jeda");
    await page.keyboard.press("Space");
    await expect(utama(page)).toHaveAttribute("data-keadaan", "jalan");
    // Esc keluar, fokus kembali ke tombol
    await page.keyboard.press("Escape");
    await expect(page.locator("html")).not.toHaveClass(/mode-proyektor/);
    await expect(proyektor).toBeFocused();
    await expect(proyektor).toHaveAttribute("aria-pressed", "false");
  });

  test("pintasan tidak berlaku di daftar tab Pendahuluan @lintas", async ({ page }) => {
    await buka(page);
    await page.locator("[data-proyektor]").click();
    await page.locator("#tab-hk").focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.locator("#tab-pemantik")).toBeFocused();
    await expect(page.locator("#tab-pemantik")).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#isi-tab-pemantik")).toBeVisible();
    await expect(aktif(page)).toHaveAttribute("data-segmen", "pendahuluan");
    await page.keyboard.press("Home");
    await expect(page.locator("#tab-hk")).toHaveAttribute("aria-selected", "true");
  });

  test("timer tepat: mulai, jeda, lanjut, ulang, dan tab tersembunyi 3 menit @lintas", async ({ page }) => {
    await buka(page, { jam: true });
    await page.locator('li.segmen[data-segmen="inti-3"] .segmen-pilih').click();
    await tombolAlih(page).click();
    await expect(tombolAlih(page)).toHaveText("Jeda");
    await page.clock.runFor(61_000);
    await tombolAlih(page).click();
    await expect(tombolAlih(page)).toHaveText("Lanjutkan");
    await expect(angka(page)).toHaveText("23:59");
    await page.clock.runFor(30_000);
    await expect(angka(page)).toHaveText("23:59");
    await tombolAlih(page).click();
    await sembunyikanTab(page, true);
    await page.clock.runFor(180_000);
    await sembunyikanTab(page, false);
    await expect(angka(page)).toHaveText("20:59");
    // batang menunjukkan waktu yang sudah berjalan, seperti contoh (25:00 − 20:59 = 241 dtk)
    const nilai = await utama(page).locator("progress").evaluate((p) => [p.value, p.max]);
    expect(nilai[1]).toBe(1500);
    expect(nilai[0]).toBeGreaterThanOrEqual(241);
    expect(nilai[0]).toBeLessThanOrEqual(246);
    await utama(page).locator(".timer-ulang").click();
    await expect(angka(page)).toHaveText("25:00");
    await expect(tombolAlih(page)).toHaveText("Mulai");
  });

  test("timer habis: 00:00, Waktu habis, tiga pengumuman tepat sekali", async ({ page }) => {
    await buka(page, { jam: true });
    await page.locator('li.segmen[data-segmen="inti-3"] .segmen-pilih').click();
    await tombolAlih(page).click();
    await page.clock.runFor(25 * 60_000 + 2000);
    await expect(angka(page)).toHaveText("00:00");
    await expect(utama(page)).toHaveAttribute("data-keadaan", "habis");
    await expect(utama(page).locator(".timer-habis")).toBeVisible();
    await expect(utama(page).locator(".timer-habis")).toHaveText("Waktu habis");
    await page.clock.runFor(2000);
    const umum = await page.evaluate(() => window.__umum);
    for (const t of ["Sisa 5 menit.", "Sisa 1 menit.", "Waktu habis."]) expect(umum.filter((u) => u === t), t).toHaveLength(1);
    // dari habis, Mulai lagi memakai durasi penuh
    await tombolAlih(page).click();
    await expect(utama(page)).toHaveAttribute("data-keadaan", "jalan");
    await page.clock.runFor(1500);
    await expect(angka(page)).toHaveText("24:59");
  });

  test("P1: segmen dan timer pulih setelah muat ulang dan setelah membuka halaman siswa; yang lewat menjadi habis", async ({ page }) => {
    await buka(page, { jam: true });
    await page.locator('li.segmen[data-segmen="inti-3"] .segmen-pilih').click();
    await tombolAlih(page).click();
    await page.clock.runFor(60_000);
    await expect.poll(async () => (await bacaPenyimpanan(page))?.guru?.timer?.keadaan).toBe("jalan");
    await page.goto("mulai.html");
    await page.clock.runFor(120_000);
    await page.goto("guru.html");
    await expect(aktif(page)).toHaveAttribute("data-segmen", "inti-3");
    await expect(angka(page)).toHaveText(/^22:0\d$/);
    await expect(utama(page)).toHaveAttribute("data-keadaan", "jalan");
    await page.clock.runFor(30 * 60_000);
    await page.reload();
    await expect(utama(page)).toHaveAttribute("data-keadaan", "habis");
    await expect(angka(page)).toHaveText("00:00");
    const d = await bacaPenyimpanan(page);
    expect(Object.keys(d.guru.timer).sort()).toEqual(["berakhir", "keadaan", "menit", "segmen", "sisa"]);
  });

  test("timer kegiatan Inti 4: 10, 4, 2 menit; timer utama tidak berubah", async ({ page }) => {
    await buka(page);
    await page.locator('li.segmen[data-segmen="inti-4"] .segmen-pilih').click();
    const kecil = page.locator("nw-timer.timer-kecil .timer-digit");
    await expect(kecil).toHaveText("10:00");
    for (const [label, waktu] of [["Presentasi", "04:00"], ["Tanggapan", "02:00"], ["Poster", "10:00"]]) {
      await page.locator(".pilih-kegiatan label").filter({ hasText: label }).click();
      await expect(kecil).toHaveText(waktu);
      await expect(angka(page)).toHaveText("35:00");
    }
  });

  test("UJ-D10: sakelar Mode kelas, pita di Mulai, Matikan menyelaraskan sakelar; tidak ada jawaban tersimpan @lintas", async ({ page, context }) => {
    await buka(page);
    const sakelar = page.locator("#mode-kelas");
    await expect(sakelar).toHaveAttribute("role", "switch");
    await expect(sakelar).not.toBeChecked();
    await page.locator('label[for="mode-kelas"]').click();
    await expect(sakelar).toBeChecked();
    await expect.poll(async () => (await bacaPenyimpanan(page))?.pengaturan?.modeKelas).toBe(true);
    const siswa = await context.newPage();
    await siswa.goto("mulai.html");
    const pita = siswa.locator('.pita[data-pita="mode-kelas"]');
    await expect(pita).toBeVisible();
    await siswa.goto("kasus-1.html");
    await expect(siswa.locator('.pita[data-pita="mode-kelas"]')).toBeVisible();
    const d = await bacaPenyimpanan(siswa);
    expect(d.lkpd ?? {}).toEqual({});
    expect(d.mulai ?? {}).toEqual({});
    await siswa.locator('.pita[data-pita="mode-kelas"]').getByRole("button", { name: "Matikan" }).click();
    await expect(siswa.locator('.pita[data-pita="mode-kelas"]')).toHaveCount(0);
    await expect(sakelar).not.toBeChecked();
  });

  test("ice breaking proyektor: 14 pernyataan unik, ungkap, Seimbang!, Main lagi; tidak menyimpan", async ({ page }) => {
    await buka(page);
    const hk = page.locator("nw-hk-proyektor");
    const tombol = hk.locator(".hkp-tombol");
    await expect(tombol).toHaveText("Ungkap jawaban");
    const dilihat = new Set();
    for (let i = 0; i < HK.butir.length; i++) {
      await expect(hk.locator(".hkp-hitung")).toContainText(`${i + 1}`);
      dilihat.add(await hk.locator(".hkp-pernyataan").textContent());
      await tombol.click();
      await expect(hk.locator(".hkp-umpan")).toBeVisible();
      await expect(hk.locator(".hkp-aturan li.tepat")).toHaveCount(1);
      await expect(tombol).toBeFocused();
      await tombol.click();
    }
    expect(dilihat.size).toBe(HK.butir.length);
    await expect(hk.locator(".hkp-seimbang")).toHaveText("Seimbang!");
    await expect(tombol).toHaveText(HK.tombolAkhir.mainLagi);
    await tombol.click();
    await expect(tombol).toHaveText("Ungkap jawaban");
    const d = await bacaPenyimpanan(page);
    expect(Object.keys(d ?? {}).filter((k) => !["versi", "pengaturan", "guru"].includes(k))).toEqual([]);
    expect(d?.lencana ?? []).toEqual([]);
  });

  test("roda giliran: urutan baru berisi empat kelompok, satu pengumuman, fokus tetap; gerak dikurangi tanpa animasi", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await buka(page);
    await page.locator('li.segmen[data-segmen="inti-4"] .segmen-pilih').click();
    const tombol = page.locator(".roda-tombol button");
    await expect(tombol).toHaveText("Acak urutan");
    await tombol.click();
    await expect(tombol).toBeFocused();
    await expect.poll(() => page.evaluate(() => window.__umum.filter((u) => u.startsWith("Urutan presentasi:")).length)).toBe(1);
    const daftar = await page.locator(".roda-daftar li").allTextContents();
    expect(daftar.map((t) => t.trim()).sort()).toEqual(["Kelompok 1", "Kelompok 2", "Kelompok 3", "Kelompok 4"]);
    expect(await page.evaluate(() => document.getAnimations().filter((a) => a.effect?.target?.closest?.("nw-roda")).length)).toBe(0);
  });

  for (const [w, h] of [[1280, 720], [1920, 1080]]) {
    test(`tampilan proyektor ${w}×${h}: ketujuh panel muat tanpa gulir, angka timer besar @lintas`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await buka(page);
      await page.locator("[data-proyektor]").click();
      for (let i = 0; i < ALUR.segmen.length; i++) {
        const u = await page.evaluate(() => ({
          tinggi: document.documentElement.scrollHeight - innerHeight,
          lebar: document.documentElement.scrollWidth - innerWidth,
          angka: document.querySelector("nw-timer[data-timer-utama] .timer-digit").getBoundingClientRect().height,
        }));
        expect(u.tinggi, `segmen ${i + 1} bergulir`).toBeLessThanOrEqual(1);
        expect(u.lebar, `segmen ${i + 1} gulir mendatar`).toBeLessThanOrEqual(0);
        expect(u.angka).toBeGreaterThanOrEqual(w >= 1920 ? 150 : 100);
        if (i < ALUR.segmen.length - 1) await berikut(page).click();
      }
    });
  }

  for (const lebar of [320, 360, 1024]) {
    test(`target sentuh ≥ 44 px lebar ${lebar}: tombol segmen, timer, tab, radio, sakelar (label)`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: lebar, height: 800 }, hasTouch: true, isMobile: lebar < 1024 });
      const page = await ctx.newPage();
      await page.goto("guru.html");
      await page.locator('li.segmen[data-segmen="inti-4"] .segmen-pilih').click();
      const kecil = await page.evaluate(() => {
        const sel = [".segmen-pilih", "nw-timer .tombol", ".tombol-proyektor", ".pilih-kegiatan label", ".roda-tombol button", ".label-sakelar", ".tombol-berikutnya"];
        return sel.flatMap((s) => [...document.querySelectorAll(s)].filter((e) => e.checkVisibility()).map((e) => [s, e.getBoundingClientRect()]))
          .filter(([, r]) => r.height < 43.5 || r.width < 43.5).map(([s, r]) => `${s} ${Math.round(r.width)}×${Math.round(r.height)}`);
      });
      expect(kecil).toEqual([]);
      await page.locator('li.segmen[data-segmen="pendahuluan"] .segmen-pilih').click();
      const tab = await page.locator("[role=tab]").evaluateAll((t) => t.map((e) => e.getBoundingClientRect().height));
      expect(Math.min(...tab)).toBeGreaterThanOrEqual(43.5);
      const s = await page.locator("#mode-kelas").boundingBox();
      expect(s.height).toBeGreaterThanOrEqual(31.5);
      await ctx.close();
    });
  }

  for (const tema of ["light", "dark"]) {
    test(`axe guru.html tema ${tema}: biasa, proyektor, ice breaking terungkap, Inti 4`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme: tema });
      await buka(page);
      const periksa = async (label) => {
        // warna diperiksa setelah transisi selesai (warna di tengah transisi bukan keadaan akhir)
        await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))));
        const h = await new AxeBuilder({ page }).withTags(TAG).analyze();
        const berat = h.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
        expect(berat.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), label).toEqual([]);
        testInfo.annotations.push({ type: "axe", description: `${label}: ${h.violations.length} temuan ringan` });
      };
      await periksa("biasa");
      await page.locator(".hkp-tombol").click();
      await page.locator("[data-proyektor]").click();
      await periksa("proyektor, terungkap");
      await page.keyboard.press("Escape");
      await page.locator('li.segmen[data-segmen="inti-4"] .segmen-pilih').click();
      await periksa("Inti 4");
    });
  }

  test("tanpa JavaScript: daftar segmen dan semua panel terbaca; sakelar dan tombol proyektor tidak tampil", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("guru.html");
    await expect(page.locator("li.segmen")).toHaveCount(7);
    await expect(page.locator(".panel-segmen")).toHaveCount(7);
    for (const p of await page.locator(".panel-segmen").all()) await expect(p).toBeVisible();
    await expect(page.locator(".sakelar-kelas")).toBeHidden();
    await expect(page.locator("[data-proyektor]")).toBeHidden();
    await expect(page.locator("details[name=penuntun]")).toHaveCount(5);
    await ctx.close();
  });

  test("penyimpanan setelah semua kegiatan hanya pengaturan dan guru.timer", async ({ page }) => {
    await isiPenyimpanan(page, { versi: 1, pengaturan: { tema: "otomatis", modeKelas: false } });
    await buka(page);
    await page.locator(".hkp-tombol").click();
    await page.locator("[data-proyektor]").click();
    await page.keyboard.press("Escape");
    await page.locator('li.segmen[data-segmen="inti-4"] .segmen-pilih').click();
    await page.locator(".pilih-kegiatan label").filter({ hasText: "Presentasi" }).click();
    await page.locator("nw-timer.timer-kecil .timer-alih").click();
    await page.locator(".roda-tombol button").click();
    await page.waitForTimeout(1200);
    const mentah = await page.evaluate((k) => localStorage.getItem(k), KUNCI_SIMPAN);
    const d = JSON.parse(mentah);
    expect(Object.keys(d).sort()).toEqual(["guru", "pengaturan", "versi"]);
    expect(Object.keys(d.guru)).toEqual(["timer"]);
    expect(mentah).not.toMatch(/Kelompok|proyektor|Presentasi/);
    expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([KUNCI_SIMPAN]);
  });
});

test.describe("NW-11 pita Mode kelas di halaman siswa", () => {
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    test(`Mulai ${w}: tepi kiri pita sejajar isi halaman; Matikan ≥ 44 px di layar sentuh @lintas`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1024, isMobile: w < 1024 });
      const page = await ctx.newPage();
      await isiPenyimpanan(page, { versi: 1, pengaturan: { tema: "otomatis", modeKelas: true } });
      await page.goto("mulai.html");
      const pita = page.locator('.pita[data-pita="mode-kelas"]');
      await expect(pita).toBeVisible();
      const u = await page.evaluate(() => {
        const pita = document.querySelector('.pita[data-pita="mode-kelas"]');
        const isi = document.querySelector("main .babak-isi");
        const r = isi.getBoundingClientRect();
        const cs = getComputedStyle(isi);
        return {
          ikon: pita.querySelector("svg").getBoundingClientRect().left,
          tombol: pita.querySelector("button").getBoundingClientRect().right,
          kiri: r.left + parseFloat(cs.paddingInlineStart),
          kanan: r.right - parseFloat(cs.paddingInlineEnd),
        };
      });
      expect(Math.abs(u.ikon - u.kiri), JSON.stringify(u)).toBeLessThanOrEqual(1);
      expect(u.tombol, JSON.stringify(u)).toBeLessThanOrEqual(u.kanan + 1);
      if (w >= 1024) expect(Math.abs(u.tombol - u.kanan), JSON.stringify(u)).toBeLessThanOrEqual(1);
      if (w < 1024) expect((await pita.getByRole("button", { name: "Matikan" }).boundingBox()).height).toBeGreaterThanOrEqual(43.5);
      await ctx.close();
    });
  }
});
