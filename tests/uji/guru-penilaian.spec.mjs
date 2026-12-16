// Uji NW-11 Mode Guru: guru-penilaian.html (docs/spek/NW-11.md S8, S9, S13; 06 UJ-T3 s.d. UJ-T6).
// Tanda @lintas: juga dijalankan di Firefox dan WebKit (06 §2 D3).
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { bacaPenyimpanan, KUNCI_SIMPAN } from "./bantu.mjs";

const baca = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");
const LKPD = JSON.parse(baca("../../assets/data/lkpd.json"));
const KUIS = JSON.parse(baca("../../assets/data/kuis.json"));
const SPEK02 = baca("../../docs/02-SPESIFIKASI-KONTEN.md");
const TAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];
const KOLOM = ["benar1", "benar2", "ind1", "ind2", "ind3"];

// 06 UJ-T3 dan docs/spek/NW-11.md S8: masukan → [TP 1, TP 2, keterangan]
const KASUS = {
  A: [[4, 5, 3, 3, 4], 78, 100, "Pengayaan, karena kedua TP tercapai dan TP 2 ≥ 86"],
  B: [[3, 2, 2, 1, 2], 53, 43, "Bimbingan tutor sebaya pada TP 1 dan TP 2"],
  C: [[1, 2, 1, 1, 1], 22, 35, "Penjelasan ulang seluruh materi TP 1 dan TP 2"],
  D: [[3, 3, 3, 3, 3], 65, 65, "Bimbingan tutor sebaya pada TP 1 dan TP 2"],
  E: [[4, 4, 2, 1, 4], 66, 87, "Pengayaan, karena kedua TP tercapai dan TP 2 ≥ 86"],
  F: [[1, 0, 4, 3, 1], 43, 8, "Bimbingan tutor sebaya pada TP 1; penjelasan ulang seluruh materi TP 2"],
  G: [[5, 3, 4, 4, 1], 100, 48, "Bimbingan tutor sebaya pada TP 2. Pengayaan belum diberikan karena TP 2 belum tercapai."],
};

const nilai = (page, tp) => page.locator(`.hasil-tp[data-tp="${tp}"] output[data-nilai]`);

async function isi(page, angka) {
  for (const [i, k] of KOLOM.entries()) await page.locator(`[data-kolom="${k}"]`).fill(String(angka[i]));
}

/** Menyusun lembar seperti tombol Cetak, tanpa membuka dialog cetak peramban. */
async function siapkanCetak(page) {
  await page.addInitScript(() => {
    window.__cetak = 0;
    window.print = () => { window.__cetak++; };
  });
}

async function cetak(page, jenis) {
  await page.locator(`[data-cetak="${jenis}"]`).click();
  await expect(page.locator("html")).toHaveAttribute("data-lembar", jenis);
  await expect(page.locator("#lembar-cetak")).not.toBeEmpty();
  return page.locator("#lembar-cetak");
}

test.describe("NW-11 guru-penilaian.html", () => {
  test("UJ-T3: kasus A–G, uraian hitung, predikat sikap, galat setelah interaksi @lintas", async ({ page }) => {
    await page.goto("guru-penilaian.html");
    await expect(page.locator("[data-keterangan]")).toHaveText("Isi kelima kolom untuk melihat nilai TP.");
    for (const [nama, [masuk, tp1, tp2, ket]] of Object.entries(KASUS)) {
      await isi(page, masuk);
      await expect(nilai(page, 1), `kasus ${nama} TP 1`).toHaveText(String(tp1));
      await expect(nilai(page, 2), `kasus ${nama} TP 2`).toHaveText(String(tp2));
      await expect(page.locator("[data-keterangan]"), `kasus ${nama}`).toContainText(ket);
    }
    await isi(page, KASUS.A[0]);
    await expect(page.locator('.hasil-tp[data-tp="1"] [data-uraian]')).toHaveText("(2×80 + 75) : 3 = 78,33 → 78");
    await expect(page.locator('.hasil-tp[data-tp="2"] [data-uraian]')).toHaveText("(2×100 + 100) : 3 = 100");
    await expect(page.locator('.hasil-tp[data-tp="1"]')).toHaveAttribute("data-tercapai", "true");
    // predikat sikap (02 §10.3)
    await expect(page.locator("[data-sikap-hasil]")).toHaveText("Isi keempat kolom untuk melihat predikat.");
    for (const [i, v] of [4, 3, 3, 3].entries()) await page.locator(`#k-sikap-${i + 1}`).fill(String(v));
    await expect(page.locator("[data-sikap-hasil]")).toHaveText("Rata-rata 3,25 · Baik");
    // galat: baru tampil setelah keluar kolom; aria-invalid dan aria-describedby ikut
    const b1 = page.locator("#k-benar-1");
    await b1.fill("7");
    await expect(b1).not.toHaveAttribute("aria-invalid", /.*/);
    await page.locator("#k-benar-2").focus();
    await expect(page.locator("#k-benar-1-g")).toBeVisible();
    await expect(b1).toHaveAttribute("aria-invalid", "");
    await expect(b1).toHaveAttribute("aria-describedby", "k-benar-1-p k-benar-1-g");
    await expect(nilai(page, 1)).toHaveText("–");
    await b1.fill("4");
    await page.locator("#k-benar-2").focus();
    await expect(b1).not.toHaveAttribute("aria-invalid", /.*/);
    await expect(page.locator("#k-benar-1-g")).toBeHidden();
    await expect(nilai(page, 1)).toHaveText("78");
  });

  test("pengumuman hasil sekali setelah berhenti mengetik", async ({ page }) => {
    await page.clock.install();
    await page.goto("guru-penilaian.html");
    await isi(page, KASUS.A[0]);
    await page.clock.runFor(2000);
    await expect(page.locator("#pengumuman")).toHaveText("Nilai TP 1: 78, sudah mencapai. Nilai TP 2: 100, sudah mencapai.");
  });

  test("UJ-T4: kalkulator kosong setelah muat ulang; tidak ada angka di penyimpanan @lintas", async ({ page }) => {
    await page.goto("guru-penilaian.html");
    await isi(page, KASUS.A[0]);
    for (const [i, v] of [4, 3, 3, 3].entries()) await page.locator(`#k-sikap-${i + 1}`).fill(String(v));
    await page.waitForTimeout(1200);
    await page.reload();
    for (const k of KOLOM) await expect(page.locator(`[data-kolom="${k}"]`)).toHaveValue("");
    for (let i = 1; i <= 4; i++) await expect(page.locator(`#k-sikap-${i}`)).toHaveValue("");
    await expect(nilai(page, 1)).toHaveText("–");
    const mentah = await page.evaluate((k) => localStorage.getItem(k), KUNCI_SIMPAN);
    expect(mentah ?? "").not.toMatch(/kalkulator|benar1|sikap|78/);
    expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k !== "neraca-warga:v1"))).toEqual([]);
    expect(await page.evaluate(() => Object.keys(sessionStorage))).toEqual([]);
  });

  test("UJ-T5: rambu hanya butir disetujui, tanpa (M), LKPD 1 terbuka", async ({ page }) => {
    await page.goto("guru-penilaian.html");
    const lipat = page.locator("details.rambu-lkpd");
    await expect(lipat).toHaveCount(4);
    await expect(lipat.first()).toHaveAttribute("open", "");
    for (const k of LKPD.kasus) {
      const disetujui = k.rambu.butir.filter((b) => b.status === "disetujui");
      const d = lipat.nth(k.id - 1);
      await expect(d.locator("summary")).toContainText(`LKPD ${k.id}`);
      await expect(d.locator("summary")).toContainText(k.tema);
      await expect(d.locator(".rambu-butir")).toHaveCount(disetujui.length);
      for (const b of k.rambu.butir.filter((x) => x.status !== "disetujui")) await expect(d.locator(`[data-kode="${b.kode}"]`)).toHaveCount(0);
    }
    expect(await page.locator("[data-rambu]").textContent()).not.toContain("(M)");
  });

  test("UJ-T6: lembar LKPD 1–4 sama dengan halaman kasus dan lkpd.json; hanya lembar yang tercetak; afterprint membersihkan", async ({ page, context }) => {
    await siapkanCetak(page);
    await page.goto("guru-penilaian.html");
    const kasus = await context.newPage();
    for (const k of LKPD.kasus) {
      await kasus.goto(`kasus-${k.id}.html`);
      const teks = (await kasus.locator(".teks-kasus p").allTextContents()).map((t) => t.replace(/\s+/g, " ").trim());
      const lembar = await cetak(page, `lkpd-${k.id}`);
      await expect(lembar.locator(".lembar-kepala")).toHaveText(`Neraca Warga · LKPD ${k.id} · Kelompok …`);
      await expect(lembar.locator(".lembar-judul")).toHaveText("LEMBAR KERJA PESERTA DIDIK (LKPD)");
      await expect(lembar.locator(".lembar-tema")).toHaveText(`Tema kasus: ${k.tema}`);
      await expect(lembar.locator(".lembar-kasus")).toHaveText(teks);
      await expect(lembar.locator("h3")).toHaveText(["A. Petunjuk Pengerjaan", "Kasus", "B. Pertanyaan", `Kolom jawaban LKPD ${k.id}`]);
      await expect(lembar.locator("h3 + ol").nth(1).locator("li")).toHaveText(k.pertanyaan);
      await expect(lembar.locator(".lembar-jawaban-label")).toHaveText(k.labelKolom.map((l, i) => `${i + 1}. ${l}`));
      await expect(lembar).toContainText("bahan bacaan pada Lampiran 2");
      await expect(lembar.locator("a")).toHaveCount(0);
      expect(await page.evaluate(() => window.__cetak)).toBe(k.id);
      // saat dicetak hanya lembar yang tampil
      await page.emulateMedia({ media: "print" });
      const tampak = await page.evaluate(() => [...document.body.children].filter((e) => getComputedStyle(e).display !== "none").map((e) => e.id || e.tagName));
      expect(tampak).toEqual(["lembar-cetak"]);
      expect(await page.locator("#lembar-cetak").evaluate((e) => e.getBoundingClientRect().height)).toBeGreaterThan(400);
      await page.emulateMedia({ media: "screen" });
      await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
      await expect(page.locator("html")).not.toHaveAttribute("data-lembar", /.*/);
      await expect(page.locator("#lembar-cetak")).toBeHidden();
    }
  });

  test("UJ-T6: lembar soal tanpa kunci tidak memuat kunci; dengan kunci tabel sama dengan kuis.json", async ({ page }) => {
    await siapkanCetak(page);
    await page.goto("guru-penilaian.html");
    let lembar = await cetak(page, "soal");
    await expect(lembar.locator(".lembar-kepala")).toHaveText("Neraca Warga · Soal post-test");
    await expect(lembar.locator(".lembar-petunjuk")).toHaveText("Petunjuk: pilihlah satu jawaban yang paling tepat!");
    await expect(lembar.locator(".lembar-butir")).toHaveCount(KUIS.butir.length);
    for (const [i, b] of KUIS.butir.entries()) {
      await expect(lembar.locator(".lembar-butir").nth(i).locator(".lembar-opsi li")).toHaveText(["a", "b", "c", "d"].map((h) => b.opsi[h]));
    }
    await expect(lembar.locator(".lembar-kunci, .lembar-kunci-tabel, strong")).toHaveCount(0);
    await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
    lembar = await cetak(page, "soal-kunci");
    await expect(lembar.locator(".lembar-kunci")).toHaveCount(KUIS.butir.length);
    for (const [i, b] of KUIS.butir.entries()) await expect(lembar.locator(".lembar-butir").nth(i).locator(".lembar-kunci")).toHaveText(b.opsi[b.kunci]);
    await expect(lembar.locator(".lembar-kunci-tabel h3")).toHaveText("Kunci Jawaban");
    const sel = await lembar.locator(".lembar-kunci-tabel tr").evaluateAll((tr) => tr.map((r) => [...r.cells].map((c) => c.textContent)));
    expect(sel[0]).toEqual(["Nomor", ...KUIS.butir.map((b) => String(b.no))]);
    expect(sel[1]).toEqual(["Kunci", ...KUIS.butir.map((b) => b.kunci.toUpperCase())]);
  });

  test("teks [MODUL] lembar cetak sama dengan 02 §5.12 dan §6.4", async () => {
    const js = baca("../../assets/js/inti/cetak-guru.js");
    for (const t of ["LEMBAR KERJA PESERTA DIDIK (LKPD)", "Tema kasus:", "A. Petunjuk Pengerjaan", "B. Pertanyaan", "Kolom jawaban LKPD", "Nama anggota:",
      "Petunjuk: pilihlah satu jawaban yang paling tepat!", "Kunci Jawaban", "Neraca Warga · Soal post-test", "bahan bacaan pada Lampiran 2"]) {
      expect(SPEK02, t).toContain(t);
      expect(js, t).toContain(t);
    }
  });

  for (const tema of ["light", "dark"]) {
    test(`axe guru-penilaian.html tema ${tema}: hasil terisi dan kalkulator bergalat`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme: tema });
      await page.goto("guru-penilaian.html");
      await isi(page, KASUS.G[0]);
      await page.locator("#k-ind-1").fill("9");
      await page.locator("#k-ind-2").focus();
      // warna diperiksa setelah transisi selesai (warna di tengah transisi bukan keadaan akhir)
      await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))));
      const h = await new AxeBuilder({ page }).withTags(TAG).analyze();
      const berat = h.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(berat.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
      testInfo.annotations.push({ type: "axe", description: `${tema}: ${h.violations.length} temuan ringan` });
    });
  }

  for (const lebar of [320, 360, 1024]) {
    test(`target sentuh ≥ 44 px lebar ${lebar}: kolom angka, tombol cetak, lipatan rambu`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: lebar, height: 800 }, hasTouch: true, isMobile: lebar < 1024 });
      const page = await ctx.newPage();
      await page.goto("guru-penilaian.html");
      const kecil = await page.evaluate(() => [...document.querySelectorAll("main input, main button, main summary")]
        .filter((e) => e.checkVisibility()).map((e) => [e.id || e.className || e.tagName, e.getBoundingClientRect()])
        .filter(([, r]) => r.height < 43.5 || r.width < 43.5).map(([s, r]) => `${s} ${Math.round(r.width)}×${Math.round(r.height)}`));
      expect(kecil).toEqual([]);
      await ctx.close();
    });
  }

  test("tanpa JavaScript: rubrik, tabel, dan pesan cadangan terbaca; tombol cetak tidak tampil", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("guru-penilaian.html");
    await expect(page.locator("table.tabel-rubrik")).toHaveCount(2);
    await expect(page.locator("#kalkulator .cadangan")).toBeVisible();
    await expect(page.locator("[data-rambu] .cadangan")).toBeVisible();
    await expect(page.locator("[data-cetak]").first()).toBeHidden();
    await ctx.close();
  });

  test("halaman penilaian tidak menulis apa pun ke penyimpanan", async ({ page }) => {
    await page.goto("guru-penilaian.html");
    await isi(page, KASUS.B[0]);
    await page.locator("details.rambu-lkpd").nth(2).locator("summary").click();
    await page.waitForTimeout(1200);
    expect(await bacaPenyimpanan(page)).toBeNull();
  });
});
