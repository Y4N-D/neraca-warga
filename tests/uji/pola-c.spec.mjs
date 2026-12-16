// GT-03: gaya pola C (Panggung) untuk halaman yang sudah jadi (docs/spek/GT-03.md S7 K4 s.d. K12).
import { test, expect } from "@playwright/test";
import { isiPenyimpanan, tungguKartu } from "./bantu.mjs";

const LKPD = ["selidiki.html", "kasus-1.html", "kasus-2.html", "kasus-3.html", "kasus-4.html"];
const POLA_C = ["mulai.html", "amati.html", "ruang-baca.html", "baca-permasalahan.html", "baca-upaya.html", "baca-ham.html", "baca-penegakan-hukum.html",
  ...LKPD, "uji.html", "renungkan.html", "berkarya.html", "glosarium.html", "tentang.html", "offline.html", "404.html", "guru.html", "guru-penilaian.html"];
const BERKARTU = ["mulai.html", "amati.html", "ruang-baca.html", "baca-permasalahan.html", "baca-upaya.html", "baca-ham.html", "baca-penegakan-hukum.html", ...LKPD, "uji.html", "renungkan.html", "berkarya.html"];

test.describe("susunan pita (K5, K6)", () => {
  for (const berkas of POLA_C) {
    test(`${berkas}: pita anak langsung main, satu h1, judul berurutan, latar bergantian, judul League Spartan @lintas`, async ({ page }) => {
      for (const tema of ["light", "dark"]) {
        await page.emulateMedia({ colorScheme: tema });
        await page.goto(berkas);
        await page.evaluate(() => document.fonts.ready);
        const u = await page.evaluate(() => {
          const main = document.querySelector("main.halaman-babak");
          const pita = [...document.querySelectorAll("section.babak")];
          const latar = pita.filter((p) => !p.classList.contains("babak-pembuka")).map((p) => getComputedStyle(p).backgroundColor);
          const sama = latar.filter((w, i) => i > 0 && w === latar[i - 1]).length;
          const tingkat = [...document.querySelectorAll("main h1, main h2, main h3, main h4")].map((h) => Number(h.tagName[1]));
          const lompat = tingkat.filter((t, i) => i > 0 && t > tingkat[i - 1] + 1).length;
          const h1 = document.querySelectorAll("h1");
          return {
            semuaAnakMain: pita.every((p) => p.parentElement === main),
            pembukaPertama: main.querySelector(":scope > section").classList.contains("babak-pembuka"),
            jumlahH1: h1.length,
            lompat,
            sama,
            huruf: getComputedStyle(h1[0]).fontFamily.split(",")[0].replaceAll('"', ""),
            termuat: [...document.fonts].some((f) => f.family.replaceAll('"', "") === "League Spartan" && f.status === "loaded"),
            preload: !!document.querySelector('link[rel="preload"][href$="league-spartan-judul-latin.woff2"][crossorigin]'),
          };
        });
        expect(u, tema).toEqual({ semuaAnakMain: true, pembukaPertama: true, jumlahH1: 1, lompat: 0, sama: 0, huruf: "League Spartan", termuat: true, preload: true });
      }
    });
  }
});

test.describe("geser tata letak saat dimuat (K4)", () => {
  for (const [lebar, tinggi] of [[360, 740], [1440, 900]]) {
    for (const berkas of [...BERKARTU, "glosarium.html", "guru.html", "guru-penilaian.html"]) {
      test(`${berkas} ${lebar}×${tinggi}: CLS ≤ 0,1`, async ({ page, browserName }) => {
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
        await page.goto(berkas);
        await page.waitForLoadState("networkidle");
        await page.waitForTimeout(1500);
        expect(await page.evaluate(() => window.__cls)).toBeLessThanOrEqual(0.1);
      });
    }
  }
});

test.describe("pita yang belum terbuka (K7)", () => {
  test("pita berisi kartu dan potongan tersembunyi menciut, tidak disembunyikan; Tampilkan semua teks membukanya", async ({ page }) => {
    await page.goto("baca-ham.html");
    await tungguKartu(page, "N-RB3-01");
    const keadaan = () => page.evaluate(() => [...document.querySelectorAll("main > section.babak:not(.babak-pembuka)")].map((p) => {
      const g = getComputedStyle(p);
      return { tampil: g.display !== "none", ciut: g.paddingTop === "0px" && g.borderTopWidth === "0px" };
    }));
    const awal = await keadaan();
    expect(awal.every((p) => p.tampil)).toBe(true);
    expect(awal.filter((p) => p.ciut).length).toBeGreaterThan(0);
    await page.getByRole("button", { name: "Tampilkan semua teks" }).click();
    await expect(page.locator("[data-potongan][hidden]")).toHaveCount(0);
    const akhir = await keadaan();
    // Kartu yang belum dicapai tetap kosong, tetapi setiap pita kini berisi potongan yang terbuka
    expect(akhir.filter((p) => p.ciut)).toEqual([]);
  });

  test("Cari di halaman (fragmen teks) membuka potongan di pita yang menciut", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "hidden=until-found dan fragmen teks diuji di Chromium");
    await page.goto("baca-ham.html");
    await tungguKartu(page, "N-RB3-01");
    await expect(page.locator('[data-potongan="rb3-p3"]')).toHaveAttribute("hidden", "until-found");
    await page.goto("baca-ham.html#:~:text=kewajiban%20dasar%20manusia");
    await expect(page.locator('[data-potongan="rb3-p3"]')).not.toHaveAttribute("hidden");
    const pita = await page.locator('[data-potongan="rb3-p3"]').evaluate((el) => getComputedStyle(el.closest("section.babak")).paddingTop);
    expect(pita).not.toBe("0px");
  });
});

test.describe("gerak dan mode kontras tinggi (K8, K9)", () => {
  test("gerak dikurangi: tanpa efek muncul, garis judul pita utuh", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("tentang.html");
    await page.waitForLoadState("networkidle");
    expect(await page.locator(".muncul").count()).toBe(0);
    const skala = await page.locator(".judul-babak").first().evaluate((el) => getComputedStyle(el, "::after").scale);
    expect(["none", "1"]).toContain(skala);
  });

  test("tanpa gerak dikurangi: isi pita di bawah layar diberi efek muncul, isi bertautan hanya memudar", async ({ page }) => {
    await page.goto("tentang.html");
    await page.waitForLoadState("networkidle");
    expect(await page.locator(".muncul").count()).toBeGreaterThan(0);
    expect(await page.locator(".muncul:has(a[href], button)").count()).toBe(await page.locator(".muncul-pudar:has(a[href], button)").count());
  });

  test("forced colors: tombol utama satu kotak bergaris, pita bantuan berbatas, kartu bagian aktif bergaris", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto("404.html");
    const tombol = await page.locator(".tombol-utama").evaluate((el) => {
      const g = getComputedStyle(el);
      return { garis: g.borderTopWidth, gaya: g.borderTopStyle, latar: g.backgroundColor, kertas: getComputedStyle(document.body).backgroundColor };
    });
    expect(tombol.garis).toBe("2px");
    expect(tombol.gaya).toBe("solid");
    expect(tombol.latar).toBe(tombol.kertas);
    await page.goto("tentang.html");
    expect(await page.locator(".babak-bantuan .kotak-bantuan").evaluate((el) => getComputedStyle(el).borderTopWidth)).toBe("2px");
    await page.goto("baca-ham.html");
    expect(await page.locator('.kartu-bagian[aria-current="page"]').evaluate((el) => getComputedStyle(el).borderTopWidth)).toBe("2px");
  });
});

test.describe("320 px dengan teks 200 % (K10)", () => {
  for (const berkas of POLA_C) {
    test(`${berkas}: judul dan kartu tidak keluar layar @lintas`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(berkas);
      await page.waitForLoadState("networkidle");
      await page.evaluate(() => {
        document.documentElement.style.fontSize = "200%";
      });
      const keluar = await page.evaluate(() =>
        [...document.querySelectorAll("main :is(h1, h2, h3, .kartu, .kartu-bagian, .kartu-info, .kartu-privasi, .pembuka, .tombol, .kotak-bantuan, .glosarium-butir, .kartu-kasus, .langkah-panel, .isian-lkpd, .kuis-cadangan, .catatan-latihan)")]
          .filter((el) => {
            const k = el.getBoundingClientRect();
            return k.width > 0 && (k.left < -0.5 || k.right > 320.5) && !el.closest(".tabel-responsif");
          })
          .map((el) => el.outerHTML.slice(0, 70)),
      );
      expect(keluar).toEqual([]);
    });
  }
});

test.describe("Glosarium dan Ruang Baca (K11, K12)", () => {
  test("Glosarium: kolom cari di pita pembuka, penyaringan tetap bekerja @lintas", async ({ page }) => {
    await page.goto("glosarium.html");
    const kolom = page.locator(".babak-pembuka #cari-istilah");
    await expect(kolom).toBeVisible();
    await expect(page.getByLabel("Cari istilah")).toHaveCount(1);
    await kolom.fill("hakim");
    await expect(page.locator(".glosarium-butir:not([hidden])")).toHaveCount(1);
    await expect(page.locator(".babak-pembuka .hasil-cari")).toHaveText("1 istilah ditemukan.");
  });

  test("Ruang Baca: status Sudah dibaca di kaki kartu bagian, ringkasan berikon @lintas", async ({ page }) => {
    await isiPenyimpanan(page, { progres: { ruangBaca: { permasalahan: true, ham: true } } });
    await page.goto("ruang-baca.html");
    await expect(page.locator(".kartu-bagian .kartu-kaki .status-dibaca")).toHaveCount(2);
    await expect(page.locator('.kartu-bagian[href="baca-ham.html"] .status-dibaca')).toHaveText("Sudah dibaca");
    await expect(page.locator("[data-ringkasan-baca]")).toHaveText("2 dari 4 bagian sudah dibaca");
    await expect(page.locator("[data-ringkasan-baca] .ikon")).toHaveCount(1);
    await expect(page.locator(".hub-bagian")).toHaveAccessibleName("Bagian Ruang Baca");
  });
});
