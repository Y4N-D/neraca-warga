// AU-07, zoom 200%, anggaran layar pertama, target sentuh, forced colors, gerak berkurang
// (docs/spek/NW-01.md S4.4, S7.5, S11.5).
import { test, expect } from "@playwright/test";
import { HALAMAN, HALAMAN_SISWA } from "../halaman.mjs";
import { bukaLaci, tungguKartu, tungguTanggapan, pasangHalamanUji, isiPenyimpanan, HALAMAN_UJI } from "./bantu.mjs";

async function lebarBerlebih(page) {
  return page.evaluate(() => {
    const el = document.scrollingElement;
    return el.scrollWidth - el.clientWidth;
  });
}

test.describe("AU-07 lebar 320 px", () => {
  test.use({ viewport: { width: 320, height: 640 } });
  for (const berkas of [...HALAMAN.map((h) => h.berkas), "index.html#materi"]) {
    test(`${berkas} tanpa gulir horizontal`, async ({ page }) => {
      await page.goto(berkas);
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
  for (const berkas of [...HALAMAN.map((h) => h.berkas), "index.html#materi"]) {
    test(`${berkas} tanpa gulir horizontal dan judul utuh`, async ({ page }) => {
      await page.goto(berkas);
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
      await page.goto(h.berkas === "index.html" ? "index.html#materi" : h.berkas);
      // GT-03 S7 K3 (catatan masalah no. 19): di halaman pola C yang diukur gelembung Nara pertama, bukan .pembuka,
      // karena pengantar dan alat baca kini ada di pita pembuka bersama kartu.
      if (await page.locator("main.halaman-babak .babak-pembuka nw-tanya").count()) {
        const gelembung = page.locator(".babak-pembuka nw-tanya .gelembung").first();
        await expect(gelembung).toBeVisible();
        await page.evaluate(() => document.fonts.ready);
        const g = await page.evaluate(() => {
          const k = document.querySelector(".babak-pembuka nw-tanya .gelembung").getBoundingClientRect();
          const bilah = document.querySelector(".bilah-bawah");
          return { atas: k.top, bawah: k.bottom, atasBilah: bilah ? bilah.getBoundingClientRect().top : innerHeight };
        });
        testInfo.annotations.push({ type: "anggaran", description: `${h.berkas}: gelembung Nara pertama ${Math.round(g.atas)}–${Math.round(g.bawah)} px, bilah bawah mulai ${Math.round(g.atasBilah)} px` });
        expect(g.atas, "tepi atas gelembung Nara pertama").toBeLessThanOrEqual(380);
        expect(g.bawah, "gelembung Nara pertama utuh di atas bilah bawah").toBeLessThanOrEqual(g.atasBilah);
        return;
      }
      const ukur = await page.evaluate(() => {
        const pembuka = document.querySelector(".pembuka") ?? document.querySelector(".sambut-sapa .tagline");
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
  const PEMILIH = [".logo", ".kepala-nav a", ".tombol-menu", ".bilah-bawah a", ".tombol", ".kartu-tautan", ".kaki a", ".daftar-bagian a", ".isi-halaman a",
    ".nav-bagian a", ".hub-bagian a", ".cari-glosarium input", ".definisi a", ".tombol-gerak", ".ajak-gulir",
    // NW-06: wajah, tombol permainan (.tombol), penggeser, sampul video, lipatan tabel data
    ".wajah", ".tebak-geser", ".video-sampul", ".rincian-data summary"];
  for (const lebar of [360, 1024]) {
    test.describe(`lebar ${lebar}`, () => {
      test.use({ viewport: { width: lebar, height: 800 }, hasTouch: true, isMobile: lebar === 360 });
      for (const berkas of ["index.html", "index.html#materi", "mulai.html", "amati.html", "ruang-baca.html", "baca-ham.html#isi", "glosarium.html", "tentang.html", "guru.html"]) {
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

      test(`komponen stasiun Mulai dan Amati terbuka (lebar ${lebar})`, async ({ page }) => {
        await isiPenyimpanan(page, { percakapan: { selesai: ["N-MUL-02", "N-AMT-01"] }, amati: { tebakan2025: 600 } });
        for (const berkas of ["mulai.html", "amati.html"]) {
          await page.goto(berkas);
          await page.locator(".babak-pembuka nw-tanya .gelembung").first().waitFor();
          if (berkas === "mulai.html") await page.locator("nw-hak-kewajiban .hk-pilih").first().waitFor();
          const kecil = await page.evaluate((pemilih) =>
            pemilih.flatMap((p) =>
              [...document.querySelectorAll(p)]
                .filter((el) => el.offsetParent !== null)
                .map((el) => ({ p, r: el.getBoundingClientRect() }))
                .filter(({ r }) => r.width > 0 && (r.height < 43.5 || r.width < 43.5))
                .map(({ p, r }) => `${p} ${Math.round(r.width)}×${Math.round(r.height)}`),
            ), PEMILIH);
          expect(kecil, berkas).toEqual([]);
        }
      });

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
      ["index.html", [".tombol-utama", ".tombol-kedua", ".tombol-gerak"]],
      ["index.html#materi", [".kartu", ".kartu-pintas", ".ajak-lingkar", ".kepala-guru a", ".tombol-menu", ".kotak-info"]],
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
      await page.goto("index.html#materi");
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
  await expect(page.locator(".kepala-nav a")).toHaveCount(4);
  expect(await lebarBerlebih(page)).toBeLessThanOrEqual(0);
  await konteks.close();
});

/* ------------------------------ NW-04: kartu Nara, Beranda, dialog, notifikasi ------------------------------ */

test.describe("NW-04 tampilan", () => {
  test("anggaran layar pertama Beranda dengan pratinjau (360×740, sentuh): pertanyaan dan semua pilihan terlihat", async ({ browser }, testInfo) => {
    const konteks = await browser.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
    const page = await konteks.newPage();
    await page.goto("index.html?pratinjau=draf#materi");
    const el = await tungguKartu(page, "N-BER-01");
    const kotak = await el.locator(".tombol-pilihan").last().boundingBox();
    testInfo.annotations.push({ type: "anggaran", description: `Beranda: tepi bawah pilihan terakhir ${Math.round(kotak.y + kotak.height)} px` });
    await expect(el.locator(".gelembung-nara").first()).toBeInViewport({ ratio: 1 });
    await expect(el.locator(".tombol-pilihan").first()).toBeInViewport({ ratio: 1 });
    await konteks.close();
  });

  test("320 px: Beranda dengan kartu terjawab dan halaman uji tanpa gulir horizontal", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("index.html?pratinjau=draf#materi");
    const el = await tungguKartu(page, "N-BER-01");
    await el.getByRole("button", { name: "Aku belum tahu" }).click();
    await tungguTanggapan(page);
    expect(await lebarBerlebih(page)).toBeLessThanOrEqual(0);
    await pasangHalamanUji(page);
    await isiPenyimpanan(page, { percakapan: { selesai: ["C-01", "C-02", "C-03"] } });
    await page.goto(HALAMAN_UJI);
    await tungguKartu(page, "C-04");
    expect(await lebarBerlebih(page)).toBeLessThanOrEqual(0);
  });

  test("320 px: notifikasi lencana di dalam layar tanpa gulir horizontal", async ({ browser }) => {
    const konteks = await browser.newContext({ viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: true });
    const page = await konteks.newPage();
    await page.goto("index.html?pratinjau=draf#materi");
    await page.evaluate(() => {
      const n = document.createElement("nw-hak-kewajiban");
      document.querySelector("main").append(n);
      n.dispatchEvent(new CustomEvent("nw:selesai", { bubbles: true }));
    });
    const notif = page.locator(".notifikasi");
    await expect(notif).toBeInViewport({ ratio: 1 });
    expect(await lebarBerlebih(page)).toBeLessThanOrEqual(0);
    expect(await page.evaluate(() => innerWidth)).toBe(320);
    await notif.getByRole("button", { name: "Tutup" }).click();
    await expect(notif).toHaveCount(0);
    await konteks.close();
  });

  test("lebar: Nara besar di kolom kanan hero; target pilihan ≥ 44 px di layar sentuh", async ({ browser }) => {
    const lebar = await browser.newContext({ viewport: { width: 1366, height: 900 } });
    const page = await lebar.newPage();
    await page.goto("index.html?pratinjau=draf#materi");
    await tungguKartu(page, "N-BER-01");
    const nara = await page.locator(".hero-nara nw-nara").boundingBox();
    const kartu = await page.locator('nw-tanya[kartu="N-BER-01"]').boundingBox();
    expect(nara.x).toBeGreaterThan(kartu.x + kartu.width);
    expect(nara.width).toBeGreaterThanOrEqual(160);
    expect(nara.width).toBeLessThanOrEqual(18 * 16 + 1);
    await lebar.close();

    const sentuh = await browser.newContext({ viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true });
    const hp = await sentuh.newPage();
    await pasangHalamanUji(hp);
    await isiPenyimpanan(hp, { percakapan: { selesai: ["C-01", "C-02", "C-03"] } });
    await hp.goto(HALAMAN_UJI);
    await tungguKartu(hp, "C-04");
    const kecil = await hp.evaluate(() =>
      [...document.querySelectorAll(".tombol-pilihan, .chip, nw-tanya .tombol, .nara-tombol")]
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width > 0 && (r.height < 43.5 || r.width < 43.5)).length);
    expect(kecil).toBe(0);
    await sentuh.close();
  });

  test("forced colors: gelembung, chip, dialog, dan notifikasi tetap berbatas", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto("index.html?pratinjau=draf#materi");
    const el = await tungguKartu(page, "N-BER-01");
    await el.getByRole("button", { name: "Aku belum tahu" }).click();
    await tungguTanggapan(page);
    await page.evaluate(() => {
      const n = document.createElement("nw-hak-kewajiban");
      document.querySelector("main").append(n);
      n.dispatchEvent(new CustomEvent("nw:selesai", { bubbles: true }));
    });
    await expect(page.locator(".notifikasi")).toBeVisible();
    await page.locator("main [data-hapus-data]").click();
    for (const p of [".gelembung-nara", ".gelembung-jawaban", ".notifikasi", "#dialog-hapus"]) {
      const g = await page.locator(p).first().evaluate((n) => ({ gaya: getComputedStyle(n).borderTopStyle, tebal: parseFloat(getComputedStyle(n).borderTopWidth) }));
      expect(g.gaya, p).not.toBe("none");
      expect(g.tebal, p).toBeGreaterThan(0);
    }
  });

  test("gerak berkurang: dialog tanpa skala, Nara tanpa animasi lengan", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("index.html#materi");
    await page.getByRole("button", { name: "Miringkan ke hak" }).click();
    expect(await page.locator(".hero-nara nw-nara").evaluate((n) => n.getAnimations({ subtree: true }).length)).toBe(0);
    await expect(page.locator(".nara-label-hak")).toBeVisible();
    await page.locator("main [data-hapus-data]").click();
    expect(await page.locator("#dialog-hapus").evaluate((d) => getComputedStyle(d).scale)).toMatch(/^(none|1)$/);
  });

  test("tanpa gerak berkurang: lengan Nara berputar saat diketuk", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("index.html#materi");
    await page.getByRole("button", { name: "Miringkan ke kewajiban" }).click();
    const nama = await page.locator(".hero-nara nw-nara").evaluate((n) => n.getAnimations({ subtree: true }).map((a) => a.animationName));
    expect(nama).toContain("nara-lengan-kewajiban");
  });
});

/* ------------------------------ NW-05: Ruang Baca dan Glosarium ------------------------------ */

test.describe("NW-05 tampilan", () => {
  const BACA = ["ruang-baca.html", "baca-permasalahan.html", "baca-upaya.html", "baca-ham.html", "baca-penegakan-hukum.html"];

  test("320 px: semua teks terbuka dan glosarium tanpa gulir horizontal; tabel bertumpuk", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    for (const b of [...BACA.map((x) => `${x}#isi`), "glosarium.html"]) {
      await page.goto(b);
      await page.waitForLoadState("networkidle");
      expect(await lebarBerlebih(page), b).toBeLessThanOrEqual(0);
    }
    await page.goto("baca-ham.html#isi");
    for (const t of await page.locator("table.tabel-tumpuk").all()) {
      expect(await t.evaluate((el) => getComputedStyle(el).display)).toBe("block");
      const r = await t.evaluate((el) => el.closest(".tabel-responsif").scrollWidth - el.closest(".tabel-responsif").clientWidth);
      expect(r).toBeLessThanOrEqual(0);
    }
    await expect(page.locator(".tabel-pasal td").nth(0)).toHaveCSS("display", "block");
  });

  // GT-03 (03 §11.5): daftar bagian di samping diganti pita kartu Bagian Ruang Baca di akhir halaman bagian
  test("1366 px: tabel berkolom dan navigasi bagian berupa pita kartu di akhir", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto("baca-ham.html#isi");
    expect(await page.locator("table.tabel-pasal").first().evaluate((el) => getComputedStyle(el).display)).toBe("table");
    const nav = page.locator("nav.nav-bagian");
    await expect(nav).toHaveAccessibleName("Bagian Ruang Baca");
    await expect(nav.getByRole("heading", { level: 2, name: "Bagian Ruang Baca" })).toBeVisible();
    const pita = await nav.evaluate((el) => {
      const babak = el.closest("section.babak");
      const semua = [...document.querySelectorAll("main > section.babak")];
      return { terakhir: semua.at(-1) === babak, kini: el.querySelectorAll('a[aria-current="page"]').length };
    });
    expect(pita).toEqual({ terakhir: true, kini: 1 });
    const kartu = await nav.locator(".kartu-bagian").evaluateAll((el) => el.map((a) => Math.round(a.getBoundingClientRect().top)));
    expect(new Set(kartu).size, "empat kartu dalam dua baris").toBe(2);
  });

  test("definisi istilah: lembar bawah di HP, kartu tengah di laptop", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("baca-ham.html#isi");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.locator("button.istilah").first().click();
    await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running" || !(a.timeline instanceof DocumentTimeline)));
    let kotak = await page.locator(".definisi:popover-open").boundingBox();
    expect(Math.round(kotak.y + kotak.height)).toBe(740);
    expect(Math.round(kotak.width)).toBe(360);
    await page.keyboard.press("Escape");
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.locator("button.istilah").first().click();
    kotak = await page.locator(".definisi:popover-open").boundingBox();
    expect(kotak.width).toBeLessThanOrEqual(28 * 16 + 1);
    expect(Math.abs(kotak.x + kotak.width / 2 - 683)).toBeLessThan(4);
  });

  test("forced colors: tabel, kotak, definisi, butir glosarium tetap berbatas", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    await page.goto("baca-permasalahan.html#isi");
    await page.locator("button.istilah").first().click();
    for (const p of [".tabel", ".kotak-fakta", ".definisi:popover-open"]) {
      const g = await page.locator(p).first().evaluate((el) => getComputedStyle(el).borderTopStyle);
      expect(g, p).not.toBe("none");
    }
    await page.goto("glosarium.html");
    expect(await page.locator(".glosarium-butir").first().evaluate((el) => getComputedStyle(el).borderTopStyle)).not.toBe("none");
  });

  test("bilah progres baca: tampil bila didukung, hilang saat gerak dikurangi", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("baca-upaya.html#isi");
    const didukung = await page.evaluate(() => CSS.supports("animation-timeline: scroll()"));
    await expect(page.locator(".bilah-baca")).toHaveCSS("display", didukung ? "block" : "none");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(".bilah-baca")).toHaveCSS("display", "none");
  });
});

// NW-07 S9: kontrol kegiatan Ruang Baca (kartu pasangan, kotak pasal, kolom cari, summary, pilihan Siapa) ≥ 44 px.
test.describe("target sentuh kegiatan Ruang Baca (NW-07)", () => {
  const PEMILIH = [".ps-kartu", ".kotak-pasal", "#cari-pasal", ".kartu-masalah summary", ".pohon summary", ".pohon-daun", ".sm-pilihan", ".sm-lanjut"];
  for (const lebar of [360, 1024]) {
    test(`lebar ${lebar}`, async ({ browser }) => {
      const konteks = await browser.newContext({ viewport: { width: lebar, height: 800 }, hasTouch: true, isMobile: lebar === 360 });
      const page = await konteks.newPage();
      const kecil = [];
      for (const berkas of ["baca-permasalahan.html", "baca-upaya.html", "baca-ham.html", "baca-penegakan-hukum.html"]) {
        await page.goto(berkas);
        await page.locator(".babak-pembuka nw-tanya .gelembung").first().waitFor();
        // Potongan dibuka langsung: yang diuji ukuran kontrol, bukan alur kartu
        await page.evaluate(() => { for (const d of document.querySelectorAll("[data-potongan][hidden]")) d.hidden = false; });
        if (berkas === "baca-upaya.html") await page.locator("nw-pasangan .ps-kartu").first().waitFor();
        if (berkas === "baca-ham.html") await page.locator(".kotak-pasal").first().waitFor();
        if (berkas === "baca-penegakan-hukum.html") await page.locator(".sm-pilihan").first().waitFor();
        kecil.push(...await page.evaluate((pemilih) =>
          pemilih.flatMap((p) =>
            [...document.querySelectorAll(p)]
              .filter((el) => el.offsetParent !== null)
              .map((el) => ({ p, r: el.getBoundingClientRect() }))
              .filter(({ r }) => r.width > 0 && (r.height < 43.5 || r.width < 43.5))
              .map(({ p, r }) => `${location.pathname.split("/").pop()} ${p} ${Math.round(r.width)}×${Math.round(r.height)}`),
          ), PEMILIH));
      }
      await konteks.close();
      expect(kecil).toEqual([]);
    });
  }
});
