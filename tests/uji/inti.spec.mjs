// Modul inti (fondasi NW-04): penyimpanan, pengumuman, gerak (docs/spek/NW-01.md S8.3–S8.5).
import { test, expect } from "@playwright/test";

const KUNCI = "neraca-warga:v1";

async function impor(page, nama) {
  // Mengimpor modul yang sama dengan yang dipakai app.js (URL sama = instans sama).
  await page.evaluate(async (n) => {
    window.__modul ??= {};
    window.__modul[n] = await import(new URL(`assets/js/inti/${n}.js`, location.href).href);
  }, nama);
}

test.describe("penyimpanan.js", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("index.html");
    await impor(page, "penyimpanan");
  });

  test("baca/tulis jalur bertitik, salinan, dan debounce ±800 md", async ({ page }) => {
    const hasil = await page.evaluate(async (k) => {
      const m = window.__modul.penyimpanan;
      const awal = m.baca("pengaturan.tema");
      m.tulis("pengaturan.tema", "gelap");
      m.tulis("uji.dalam.sekali", { a: [1, 2] });
      const salinan = m.baca("uji.dalam.sekali");
      salinan.a.push(3);
      const segera = localStorage.getItem(k);
      await new Promise((r) => setTimeout(r, 400));
      const setengah = localStorage.getItem(k);
      await new Promise((r) => setTimeout(r, 600));
      return {
        awal, segera, setengah,
        akhir: JSON.parse(localStorage.getItem(k)),
        memori: m.baca("pengaturan.tema"),
        tidakAda: m.baca("tidak.ada", "cadangan"),
        tetap: m.baca("uji.dalam.sekali").a.length,
      };
    }, KUNCI);
    expect(hasil.awal).toBe("otomatis");
    expect(hasil.segera).toBeNull();
    expect(hasil.setengah).toBeNull();
    expect(hasil.akhir).toEqual({ versi: 1, pengaturan: { tema: "gelap" }, uji: { dalam: { sekali: { a: [1, 2] } } } });
    expect(hasil.memori).toBe("gelap");
    expect(hasil.tidakAda).toBe("cadangan");
    expect(hasil.tetap).toBe(2);
  });

  test("perubahan tertunda dituntaskan saat pagehide", async ({ page }) => {
    const nilai = await page.evaluate((k) => {
      window.__modul.penyimpanan.tulis("pengaturan.tema", "terang");
      window.dispatchEvent(new PageTransitionEvent("pagehide"));
      return JSON.parse(localStorage.getItem(k)).pengaturan.tema;
    }, KUNCI);
    expect(nilai).toBe("terang");
  });

  test("data rusak atau versi lain dibuang dengan aman tanpa ditimpa", async ({ page }) => {
    const hasil = await page.evaluate((k) => {
      const m = window.__modul.penyimpanan;
      localStorage.setItem(k, "{rusak");
      m.muatUlang();
      const a = [m.baca("pengaturan.tema"), localStorage.getItem(k)];
      localStorage.setItem(k, JSON.stringify({ versi: 2, pengaturan: { tema: "gelap" } }));
      m.muatUlang();
      const b = m.baca("pengaturan.tema");
      localStorage.setItem(k, JSON.stringify({ versi: 1, pengaturan: { tema: "ungu" } }));
      m.muatUlang();
      const c = m.baca("pengaturan.tema");
      localStorage.setItem(k, "[1,2]");
      m.muatUlang();
      return { a, b, c, d: m.baca("pengaturan.tema") };
    }, KUNCI);
    expect(hasil.a).toEqual(["otomatis", "{rusak"]);
    expect(hasil.b).toBe("otomatis");
    expect(hasil.c).toBe("otomatis");
    expect(hasil.d).toBe("otomatis");
  });

  test("hapusSemua menghapus kunci dan membatalkan penulisan tertunda", async ({ page }) => {
    const hasil = await page.evaluate(async (k) => {
      const m = window.__modul.penyimpanan;
      m.tulis("pengaturan.tema", "gelap");
      m.tuntaskan();
      const ada = localStorage.getItem(k) !== null;
      m.tulis("pengaturan.tema", "terang");
      m.hapusSemua();
      await new Promise((r) => setTimeout(r, 1000));
      return { ada, sesudah: localStorage.getItem(k), tema: m.baca("pengaturan.tema"), kunci: Object.keys(localStorage) };
    }, KUNCI);
    expect(hasil.ada).toBe(true);
    expect(hasil.sesudah).toBeNull();
    expect(hasil.tema).toBe("otomatis");
    expect(hasil.kunci).toEqual([]);
  });

  test("tidak ada kunci lain selain neraca-warga:v1", async ({ page }) => {
    const kunci = await page.evaluate(() => {
      const m = window.__modul.penyimpanan;
      m.tulis("pengaturan.tema", "gelap");
      m.tuntaskan();
      return Object.keys(localStorage);
    });
    expect(kunci).toEqual([KUNCI]);
  });
});

test("penyimpanan diblokir: cadangan memori dan peristiwa gagal tepat sekali", async ({ page }) => {
  await page.addInitScript(() => {
    window.__gagal = 0;
    window.addEventListener("nw:penyimpanan-gagal", () => window.__gagal++);
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      get() { throw new DOMException("Diblokir", "SecurityError"); },
    });
  });
  await page.goto("index.html");
  await impor(page, "penyimpanan");
  const hasil = await page.evaluate(() => {
    const m = window.__modul.penyimpanan;
    m.tulis("pengaturan.tema", "gelap");
    m.tuntaskan();
    m.tulis("pengaturan.tema", "terang");
    m.tuntaskan();
    return { tema: m.baca("pengaturan.tema"), tersedia: m.tersedia(), gagal: window.__gagal };
  });
  expect(hasil).toEqual({ tema: "terang", tersedia: false, gagal: 1 });
});

test("kuota penuh saat menulis: beralih ke memori, peristiwa gagal sekali", async ({ page }) => {
  await page.addInitScript(() => {
    window.__gagal = 0;
    window.addEventListener("nw:penyimpanan-gagal", () => window.__gagal++);
    Storage.prototype.setItem = function () {
      throw new DOMException("Penuh", "QuotaExceededError");
    };
  });
  await page.goto("index.html");
  await impor(page, "penyimpanan");
  const hasil = await page.evaluate(() => {
    const m = window.__modul.penyimpanan;
    m.tulis("pengaturan.tema", "gelap");
    m.tuntaskan();
    m.tulis("pengaturan.tema", "terang");
    m.tuntaskan();
    return { tema: m.baca("pengaturan.tema"), tersedia: m.tersedia(), gagal: window.__gagal };
  });
  expect(hasil).toEqual({ tema: "terang", tersedia: false, gagal: 1 });
});

test.describe("pengumuman.js", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("amati.html");
    await impor(page, "pengumuman");
  });

  test("panggilan beruntun digabung; hanya teks terakhir diumumkan", async ({ page }) => {
    await page.evaluate(() => {
      const m = window.__modul.pengumuman;
      m.umumkan("satu");
      m.umumkan("dua");
      m.umumkan("tiga");
    });
    await expect(page.locator("#pengumuman")).toHaveText("tiga");
  });

  test("teks yang sama diumumkan ulang (wilayah dikosongkan dulu)", async ({ page }) => {
    const urutan = await page.evaluate(async () => {
      const el = document.getElementById("pengumuman");
      const catat = [];
      new MutationObserver(() => catat.push(el.textContent)).observe(el, { childList: true, characterData: true, subtree: true });
      const m = window.__modul.pengumuman;
      m.umumkan("Tersimpan");
      await new Promise((r) => setTimeout(r, 500));
      m.umumkan("Tersimpan");
      await new Promise((r) => setTimeout(r, 500));
      return catat;
    });
    expect(urutan.filter((t) => t === "Tersimpan").length).toBe(2);
    expect(urutan).toContain("");
  });

  test("ditahan selama dialog modal terbuka, lalu diumumkan setelah ditutup", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.locator(".tombol-menu").click();
    await page.locator("#laci[open]").waitFor();
    await page.evaluate(() => window.__modul.pengumuman.umumkan("Setelah dialog"));
    await page.waitForTimeout(600);
    await expect(page.locator("#pengumuman")).toHaveText("");
    await page.keyboard.press("Escape");
    await expect(page.locator("#pengumuman")).toHaveText("Setelah dialog", { timeout: 3000 });
  });
});

test.describe("gerak.js", () => {
  test("setelahAnimasi langsung selesai tanpa animasi dan menunggu animasi yang berjalan", async ({ page }) => {
    await page.goto("index.html");
    await impor(page, "gerak");
    const hasil = await page.evaluate(async () => {
      const m = window.__modul.gerak;
      // GT-01: judul Beranda bergerak masuk saat dimuat, jadi elemen tanpa animasi diambil dari kaki halaman
      const el = document.querySelector(".kaki p");
      let t = performance.now();
      await m.setelahAnimasi(el);
      const tanpa = performance.now() - t;
      el.animate([{ opacity: 1 }, { opacity: 0.5 }], { duration: 300 });
      t = performance.now();
      await m.setelahAnimasi(el);
      const dengan = performance.now() - t;
      const a = el.animate([{ opacity: 1 }, { opacity: 0.5 }], { duration: 5000 });
      setTimeout(() => a.cancel(), 50);
      t = performance.now();
      await m.setelahAnimasi(el);
      const batal = performance.now() - t;
      return { tanpa, dengan, batal, kosong: await m.setelahAnimasi(null) };
    });
    expect(hasil.tanpa).toBeLessThan(50);
    expect(hasil.dengan).toBeGreaterThan(200);
    expect(hasil.batal).toBeLessThan(1000);
    expect(hasil.kosong).toBeUndefined();
  });

  test("gerakDikurangi mengikuti preferensi pengguna", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("index.html");
    await impor(page, "gerak");
    expect(await page.evaluate(() => window.__modul.gerak.gerakDikurangi())).toBe(true);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    expect(await page.evaluate(() => window.__modul.gerak.gerakDikurangi())).toBe(false);
  });
});
