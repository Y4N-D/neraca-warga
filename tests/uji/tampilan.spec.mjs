// AU-07, zoom 200%, anggaran layar pertama, target sentuh, forced colors, gerak berkurang
// (docs/spek/NW-01.md S4.4, S7.5, S11.5).
import { test, expect } from "@playwright/test";
import { HALAMAN, HALAMAN_SISWA } from "../halaman.mjs";
import { bukaLaci } from "./bantu.mjs";

async function lebarBerlebih(page) {
  return page.evaluate(() => {
    const el = document.scrollingElement;
    return el.scrollWidth - el.clientWidth;
  });
}

test.describe("AU-07 lebar 320 px", () => {
  test.use({ viewport: { width: 320, height: 640 } });
  for (const h of HALAMAN) {
    test(`${h.berkas} tanpa gulir horizontal`, async ({ page }) => {
      await page.goto(h.berkas);
      expect(await lebarBerlebih(page)).toBeLessThanOrEqual(0);
    });
  }

  test("laci terbuka tanpa gulir horizontal halaman", async ({ page }) => {
    await page.goto("tentang.html");
    await bukaLaci(page);
    expect(await lebarBerlebih(page)).toBeLessThanOrEqual(0);
    const lembar = await page.locator(".laci-lembar").boundingBox();
    expect(lembar.x + lembar.width).toBeLessThanOrEqual(321);
  });
});

test.describe("zoom 200% (setara 1280×768)", () => {
  test.use({ viewport: { width: 640, height: 384 } });
  for (const h of HALAMAN) {
    test(`${h.berkas} tanpa gulir horizontal dan judul utuh`, async ({ page }) => {
      await page.goto(h.berkas);
      expect(await lebarBerlebih(page)).toBeLessThanOrEqual(0);
      const terpotong = await page.evaluate(() =>
        [...document.querySelectorAll("h1, h2, h3, p, li, a, button, td, th")]
          .filter((el) => el.offsetParent !== null && !el.closest(".visually-hidden, dialog"))
          .filter((el) => {
            const gaya = getComputedStyle(el);
            return gaya.overflow !== "visible" && el.scrollWidth > el.clientWidth + 1 && !el.closest(".tabel-responsif");
          })
          .map((el) => el.outerHTML.slice(0, 80)),
      );
      expect(terpotong).toEqual([]);
    });
  }
});

test.describe("anggaran layar pertama untuk kartu Nara (360×740, sentuh)", () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
  for (const h of HALAMAN_SISWA) {
    test(`${h.berkas}: ruang kartu Nara cukup`, async ({ page }, testInfo) => {
      await page.goto(h.berkas);
      const ukur = await page.evaluate(() => {
        const pembuka = document.querySelector(".pembuka") ?? document.querySelector(".hero .subjudul");
        const bilah = document.querySelector(".bilah-bawah");
        return {
          bawahPembuka: pembuka.getBoundingClientRect().bottom,
          tinggiBilah: bilah ? bilah.getBoundingClientRect().height : 0,
          atasBilah: bilah ? bilah.getBoundingClientRect().top : innerHeight,
        };
      });
      testInfo.annotations.push({ type: "anggaran", description: `${h.berkas}: pembuka ${Math.round(ukur.bawahPembuka)} px, bilah ${Math.round(ukur.tinggiBilah)} px, sisa ${Math.round(740 - ukur.bawahPembuka - ukur.tinggiBilah)} px` });
      expect(ukur.bawahPembuka, "tepi bawah pembuka").toBeLessThanOrEqual(300);
      expect(ukur.tinggiBilah, "tinggi bilah bawah").toBeLessThanOrEqual(80);
      expect(740 - ukur.bawahPembuka - ukur.tinggiBilah, "sisa ruang kartu Nara").toBeGreaterThanOrEqual(360);
      if (h.kiri || h.kanan) expect(ukur.atasBilah + ukur.tinggiBilah).toBeLessThanOrEqual(741);
    });
  }
});

test.describe("target sentuh ≥ 44 px pada layar sentuh", () => {
  const PEMILIH = [".logo", ".kepala-nav a", ".tombol-menu", ".bilah-bawah a", ".tombol", ".kartu-tautan", ".kaki a", ".daftar-bagian a", ".isi-halaman a"];
  for (const lebar of [360, 1024]) {
    test.describe(`lebar ${lebar}`, () => {
      test.use({ viewport: { width: lebar, height: 800 }, hasTouch: true, isMobile: lebar === 360 });
      for (const berkas of ["index.html", "amati.html", "ruang-baca.html", "tentang.html", "guru.html"]) {
        test(berkas, async ({ page }) => {
          await page.goto(berkas);
          const kecil = await page.evaluate((pemilih) =>
            pemilih.flatMap((p) =>
              [...document.querySelectorAll(p)]
                .filter((el) => el.offsetParent !== null || getComputedStyle(el).position === "fixed")
                .map((el) => ({ p, r: el.getBoundingClientRect() }))
                .filter(({ r }) => r.width > 0 && (r.height < 43.5 || r.width < 43.5))
                .map(({ p, r }) => `${p} ${Math.round(r.width)}×${Math.round(r.height)}`),
            ), PEMILIH);
          expect(kecil).toEqual([]);
        });
      }

      test(`isi laci (lebar ${lebar})`, async ({ page }) => {
        await page.goto("amati.html");
        await bukaLaci(page);
        const kecil = await page.evaluate(() =>
          [...document.querySelectorAll(".laci-nav a, .pilihan-tema label, .laci-tutup")]
            .map((el) => ({ t: el.textContent.trim().slice(0, 30), r: el.getBoundingClientRect() }))
            .filter(({ r }) => r.height < 43.5 || r.width < 43.5)
            .map(({ t, r }) => `${t} ${Math.round(r.width)}×${Math.round(r.height)}`));
        expect(kecil).toEqual([]);
      });
    });
  }
});

test.describe("forced colors", () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
  });

  test("kartu, tombol, kotak, label prinsip, dan titik penanda tetap berbatas", async ({ page }) => {
    for (const [berkas, pemilih] of [
      ["index.html", [".kartu", ".tombol-utama", ".tombol-menu", ".kotak-info"]],
      ["amati.html", [".chip-prinsip", ".penanda-titik li"]],
      ["tentang.html", [".tabel", ".kotak-bantuan"]],
    ]) {
      await page.goto(berkas);
      for (const p of pemilih) {
        const gaya = await page.locator(p).first().evaluate((el) => {
          const g = getComputedStyle(el);
          return { gaya: g.borderTopStyle, tebal: parseFloat(g.borderTopWidth) };
        });
        expect(gaya.gaya, `${berkas} ${p}`).not.toBe("none");
        expect(gaya.tebal, `${berkas} ${p}`).toBeGreaterThan(0);
      }
    }
  });

  test("cincin fokus terlihat", async ({ page }) => {
    await page.goto("amati.html");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    const garis = await page.evaluate(() => {
      const g = getComputedStyle(document.activeElement);
      return { gaya: g.outlineStyle, tebal: parseFloat(g.outlineWidth) };
    });
    expect(garis.gaya).toBe("solid");
    expect(garis.tebal).toBeGreaterThanOrEqual(3);
  });
});

test.describe("cincin fokus di dua tema", () => {
  for (const tema of ["light", "dark"]) {
    test(`tema ${tema}: kontras cincin fokus ≥ 3:1 terhadap kertas`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: tema });
      await page.goto("index.html");
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      const rasio = await page.evaluate(() => {
        const parse = (c) => c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
        const lum = ([r, g, b]) => {
          const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
          return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
        };
        const a = lum(parse(getComputedStyle(document.activeElement).outlineColor));
        const b = lum(parse(getComputedStyle(document.body).backgroundColor));
        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      });
      expect(rasio).toBeGreaterThanOrEqual(3);
    });
  }
});

test.describe("gerak berkurang", () => {
  test.use({ viewport: { width: 360, height: 740 } });
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
  });

  test("laci terbuka tanpa gulir halus", async ({ page }) => {
    await page.goto("amati.html");
    expect(await page.locator(".laci-gulir").evaluate((el) => getComputedStyle(el).scrollBehavior)).toBe("auto");
    const mulai = Date.now();
    await bukaLaci(page);
    expect(Date.now() - mulai).toBeLessThan(1000);
  });

  test("tombol tidak berubah skala saat ditekan dan tanpa transisi", async ({ page }) => {
    await page.goto("index.html");
    const tombol = page.locator(".tombol-utama");
    await tombol.hover();
    await page.mouse.down();
    const hasil = await tombol.evaluate((el) => ({ skala: getComputedStyle(el).scale, transisi: getComputedStyle(el).transitionProperty }));
    await page.mouse.up();
    expect(["1", "none"]).toContain(hasil.skala);
    expect(hasil.transisi).toBe("all");
  });
});

test("tanpa gerak berkurang, tombol mengecil saat ditekan (IM-01)", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("index.html");
  const tombol = page.locator(".tombol-utama");
  await tombol.hover();
  await page.mouse.down();
  await page.waitForTimeout(200);
  const skala = await tombol.evaluate((el) => getComputedStyle(el).scale);
  await page.mouse.up();
  expect(skala).toBe("0.97");
});

test("tanpa JavaScript: tombol Menu disembunyikan dan tautan kepala tampil di layar sempit", async ({ browser }) => {
  const konteks = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
  const page = await konteks.newPage();
  await page.goto("amati.html");
  await expect(page.locator(".tombol-menu")).toBeHidden();
  await expect(page.locator(".kepala-nav")).toBeVisible();
  await expect(page.locator(".kepala-nav a")).toHaveCount(3);
  expect(await lebarBerlebih(page)).toBeLessThanOrEqual(0);
  await konteks.close();
});
