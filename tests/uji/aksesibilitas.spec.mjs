// AU-06 · axe di semua halaman, tema terang dan gelap, laci tertutup dan terbuka,
// serta kartu Nara, dialog, dan notifikasi NW-04; halaman depan GT-01 dengan panel terbuka dan gambar diam.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { HALAMAN } from "../halaman.mjs";
import { bukaLaci, tungguKartu, tungguTanggapan, pasangHalamanUji, isiPenyimpanan, gantiPenyimpanan, jedaHalamanDepan, HALAMAN_UJI } from "./bantu.mjs";

const TAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

async function periksa(page, testInfo, label) {
  // Kartu Nara digambar setelah mesin dan naskahnya dimuat. Tunggu jaringan tenang dulu, agar kartu yang baru
  // memudar masuk tidak diukur di tengah animasinya (kegagalan kontras sesekali saat semua uji berjalan bersamaan).
  await page.waitForLoadState("networkidle");
  // Tunggu animasi masuk (gelembung, dialog, notifikasi) selesai agar kontras diukur pada keadaan akhir.
  // Animasi yang digerakkan gulir (bilah progres baca NW-05) selalu "running" dan tidak ditunggu.
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running" || a.effect?.getTiming().iterations === Infinity || (a.timeline && !(a.timeline instanceof DocumentTimeline))));
  const hasil = await new AxeBuilder({ page }).withTags(TAG).analyze();
  const berat = hasil.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  const ringan = hasil.violations.filter((v) => !berat.includes(v));
  for (const v of ringan) {
    testInfo.annotations.push({ type: "axe-ringan", description: `${label}: ${v.id} (${v.impact}) ${v.nodes.length} elemen` });
  }
  expect(berat.map((v) => `${v.id}: ${v.help} → ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), label).toEqual([]);
}

for (const tema of ["light", "dark"]) {
  for (const h of HALAMAN) {
    test(`axe ${h.berkas} tema ${tema}`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme: tema });
      await page.goto(h.berkas);
      // GT-01: index.html tanpa jangkar adalah halaman depan; gerak dijeda agar keadaan stabil saat diukur
      if (h.berkas === "index.html") await jedaHalamanDepan(page);
      await periksa(page, testInfo, `${h.berkas} ${tema}`);
    });
  }

  test(`axe index.html#materi (Beranda) tema ${tema}`, async ({ page }, testInfo) => {
    await page.emulateMedia({ colorScheme: tema });
    await page.goto("index.html#materi");
    await periksa(page, testInfo, `Beranda ${tema}`);
  });

  for (const berkas of ["index.html#materi", "amati.html"]) {
    test(`axe ${berkas} tema ${tema} dengan laci terbuka`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.emulateMedia({ colorScheme: tema });
      await page.goto(berkas);
      await bukaLaci(page);
      await periksa(page, testInfo, `${berkas} ${tema} laci`);
    });
  }
}

/* ------------------------------ NW-04: kartu Nara, dialog, notifikasi ------------------------------ */

test.describe("NW-04", () => {
  for (const tema of ["light", "dark"]) {
    test(`axe Beranda dengan pratinjau, kartu terjawab, dialog terbuka (tema ${tema})`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme: tema });
      await page.goto("index.html?pratinjau=draf#materi");
      const el = await tungguKartu(page, "N-BER-01");
      await periksa(page, testInfo, `Beranda pratinjau ${tema}`);
      await el.getByRole("button", { name: "Neracanya tetap seimbang" }).click();
      await tungguTanggapan(page);
      await periksa(page, testInfo, `Beranda terjawab ${tema}`);
      await page.getByRole("button", { name: "Ulangi percakapan" }).click();
      await periksa(page, testInfo, `Beranda dialog Ulangi ${tema}`);
      await page.keyboard.press("Escape");
      await page.locator("main [data-hapus-data]").click();
      await periksa(page, testInfo, `Beranda dialog Hapus ${tema}`);
    });

    test(`axe notifikasi lencana dan daftar lencana (tema ${tema})`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme: tema });
      await page.goto("index.html?pratinjau=draf#materi");
      await page.evaluate(() => {
        const el = document.createElement("nw-hak-kewajiban");
        document.querySelector("main").append(el);
        el.dispatchEvent(new CustomEvent("nw:selesai", { bubbles: true }));
      });
      await expect(page.locator(".notifikasi")).toBeVisible();
      await expect(page.locator("#lencana")).toBeVisible();
      await periksa(page, testInfo, `Beranda notifikasi ${tema}`);
    });

    test(`axe halaman uji: pilihan, chip, isian, geser, pita Mode kelas (tema ${tema})`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme: tema });
      await pasangHalamanUji(page);
      await isiPenyimpanan(page, { percakapan: { selesai: ["C-01", "C-02", "C-03"] } });
      await page.goto(`${HALAMAN_UJI}?pratinjau=draf`);
      const el = await tungguKartu(page, "C-04");
      await el.getByRole("checkbox", { name: "Lainnya (tulis sendiri)" }).check();
      await periksa(page, testInfo, `halaman uji chip ${tema}`);
      await page.keyboard.type("hak bermain");
      await el.getByRole("button", { name: "Kirim jawaban" }).click();
      await tungguTanggapan(page);
      await periksa(page, testInfo, `halaman uji isian ${tema}`);
      await el.locator("textarea").fill("Jawaban uji");
      await el.getByRole("button", { name: "Kirim jawaban" }).click();
      await tungguTanggapan(page);
      await periksa(page, testInfo, `halaman uji geser ${tema}`);
      await gantiPenyimpanan(page, { pengaturan: { tema: "otomatis", modeKelas: true } });
      await tungguKartu(page, "C-01");
      await periksa(page, testInfo, `halaman uji Mode kelas ${tema}`);
    });
  }
});

/* ------------------------------ NW-05: Ruang Baca dan Glosarium ------------------------------ */

test.describe("NW-05", () => {
  for (const tema of ["light", "dark"]) {
    for (const berkas of ["ruang-baca.html", "baca-permasalahan.html", "baca-upaya.html", "baca-ham.html", "baca-penegakan-hukum.html"]) {
      test(`axe ${berkas} semua teks terbuka, kartu terjawab, definisi terbuka (tema ${tema})`, async ({ page }, testInfo) => {
        await page.emulateMedia({ colorScheme: tema });
        await page.goto(`${berkas}#isi`);
        const kartu = page.locator('nw-tanya[data-keadaan="aktif"]').first();
        await kartu.locator(".gelembung").first().waitFor();
        await periksa(page, testInfo, `${berkas} terbuka ${tema}`);
        if (berkas !== "ruang-baca.html") {
          await kartu.locator(".tombol-pilihan").first().click();
          await tungguTanggapan(page);
          await page.getByRole("button", { name: "Tandai sudah dibaca" }).click();
          await periksa(page, testInfo, `${berkas} terjawab ${tema}`);
        }
        const istilah = page.locator("button.istilah").first();
        await istilah.click();
        await expect(page.locator(".definisi:popover-open")).toBeVisible();
        await periksa(page, testInfo, `${berkas} definisi ${tema}`);
      });
    }

    test(`axe glosarium tersaring dan tanpa hasil (tema ${tema})`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme: tema });
      await page.goto("glosarium.html#hak");
      await page.getByLabel("Cari istilah").fill("hak");
      await periksa(page, testInfo, `glosarium tersaring ${tema}`);
      await page.getByLabel("Cari istilah").fill("zzz");
      await periksa(page, testInfo, `glosarium kosong ${tema}`);
    });
  }
});

/* ------------------------------ GT-01: halaman depan ------------------------------ */

test.describe("GT-01", () => {
  for (const tema of ["light", "dark"]) {
    test(`axe halaman depan dengan panel permainan terbuka (tema ${tema})`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme: tema });
      await page.goto("index.html");
      await jedaHalamanDepan(page);
      await page.getByRole("button", { name: "Pilih permainan" }).click();
      await expect(page.locator("#panel-permainan")).toBeVisible();
      await periksa(page, testInfo, `halaman depan panel ${tema}`);
    });

    test(`axe halaman depan saat gerak dikurangi, gambar diam (tema ${tema})`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme: tema, reducedMotion: "reduce" });
      await page.goto("index.html");
      await expect(page.locator(".panggung .balon .sisi-hak .balon-isi")).not.toBeEmpty();
      await periksa(page, testInfo, `halaman depan diam ${tema}`);
    });
  }
});

// NW-06 S9: Mulai dan Amati di keadaan semua kartu terjawab (kartu ringkas, permainan, grafik terungkap, PISA terbuka)
test.describe("NW-06 semua kartu terjawab", () => {
  test.use({ reducedMotion: "reduce" });
  for (const tema of ["light", "dark"]) {
    for (const [berkas, awalan] of [["mulai.html", "N-MUL-"], ["amati.html", "N-AMT-"]]) {
      test(`axe ${berkas} tema ${tema}`, async ({ page }, testInfo) => {
        const { readFileSync } = await import("node:fs");
        const nama = berkas.replace(".html", "");
        const naskah = JSON.parse(readFileSync(new URL(`../../assets/data/percakapan/${nama}.json`, import.meta.url), "utf8"));
        await isiPenyimpanan(page, {
          percakapan: { selesai: naskah.kartu.map((k) => k.id).filter((id) => id !== "N-MUL-01"), ingat: { misiMenantang: "keduanya", ideKampanye: "poster" } },
          mulai: { catatanPemantik: { 1: "Catatan." } },
          amati: { tebakan2025: 600, tanggapan: { hak: ["rasa-aman"], kewajiban: ["menaati-hukum"], teks: "Tanggapan." } },
        });
        await page.emulateMedia({ colorScheme: tema });
        await page.goto(berkas);
        const pertama = await tungguKartu(page, `${awalan}01`);
        if (berkas === "mulai.html") {
          await pertama.locator(".wajah").first().click();
          await tungguTanggapan(page);
        }
        await periksa(page, testInfo, `${berkas} ${tema} terjawab`);
      });
    }
  }
});
