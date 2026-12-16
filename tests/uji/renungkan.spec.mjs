// Uji NW-10 Renungkan (docs/spek/NW-10.md S10; 05 §4 NW-10; 06 §4.7, §4.10, §4.11).
// Tanda @lintas: juga dijalankan di Firefox dan WebKit (06 §2 D3). Waktu napas memakai jam palsu Playwright.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { isiPenyimpanan, bacaPenyimpanan, tungguKartu, tungguTanggapan, tombolTab, KUNCI_SIMPAN } from "./bantu.mjs";

const kartu = (page, id) => page.locator(`nw-tanya[kartu="${id}"]`);
const napas = (page) => page.locator("nw-napas");
const aba = (page) => page.locator(".napas-aba");
const hitung = (page) => page.locator(".napas-hitung");

/** Memilih label di kartu id lalu menunggu tanggapan (jam palsu dimajukan bila dipasang). */
async function pilih(page, id, label, jam = false) {
  await kartu(page, id).getByRole("button", { name: label, exact: true }).click();
  if (jam) await page.clock.runFor(1500);
  else if (label !== "Mulai") await tungguTanggapan(page);
}

/** Pencatat layout-shift (addInitScript) dan CLS jendela sesi terbesar (page.evaluate). */
function pasangPencatatCls() {
  window.__e = [];
  new PerformanceObserver((d) => {
    for (const e of d.getEntries()) {
      if (!e.hadRecentInput) window.__e.push({ v: e.value, t: e.startTime, s: e.sources.map((x) => `${x.node?.id || x.node?.className || "?"} ${Math.round(x.previousRect.y)}→${Math.round(x.currentRect.y)} h${Math.round(x.currentRect.height)}`).join(" · ") });
    }
  }).observe({ type: "layout-shift", buffered: true });
}
function clsSesi() {
  let maks = 0, jendela = 0, awal = -1e9, akhir = -1e9;
  for (const x of window.__e) {
    if (x.t - akhir > 1000 || x.t - awal > 5000) { jendela = 0; awal = x.t; }
    jendela += x.v;
    akhir = x.t;
    maks = Math.max(maks, jendela);
  }
  return maks;
}

async function isi(page, id, teks) {
  await kartu(page, id).locator("textarea").fill(teks);
  await kartu(page, id).getByRole("button", { name: "Kirim jawaban" }).click();
  await tungguTanggapan(page);
}

async function lewatiIsian(page, id) {
  await kartu(page, id).getByRole("button", { name: "Lewati", exact: true }).click();
  await tungguTanggapan(page);
}

/** Jam palsu berhenti (waktu hanya maju lewat runFor); dipanggil setelah setiap goto. */
async function hentikanJam(page) {
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
}

/** Sampai pertanyaan STOP: N-REN-01 dan N-REN-02 dijawab. */
async function sampaiStop(page, jam = false) {
  await page.goto("renungkan.html");
  if (jam) {
    await hentikanJam(page);
    await page.clock.runFor(1500);
  }
  await tungguKartu(page, "N-REN-01");
  await pilih(page, "N-REN-01", "Berubah sedikit", jam);
  await pilih(page, "N-REN-02", "Seimbang", jam);
  await tungguKartu(page, "N-REN-03");
}

/** Sampai refleksi a: STOP dilewati. */
async function sampaiRefleksi(page) {
  await sampaiStop(page);
  await pilih(page, "N-REN-03", "Lewati");
  await tungguKartu(page, "N-REN-04");
}

test.describe("NW-10 Renungkan", () => {
  test("UJ-N1: napas mulai hanya setelah diketuk; 3 siklus 4–2–6 detik; Jeda dan Lanjutkan; lingkaran di antara kedua pertanyaan @lintas", async ({ page }) => {
    await page.clock.install();
    await sampaiStop(page, true);
    await expect(napas(page)).toBeHidden();
    expect(await page.evaluate(() => document.querySelector(".napas-lingkaran").getAnimations().length)).toBe(0);
    await page.clock.runFor(10000);
    await expect(napas(page)).toBeHidden();

    await kartu(page, "N-REN-03").getByRole("button", { name: "Mulai", exact: true }).click();
    await page.clock.runFor(600);
    await expect(napas(page)).toBeVisible();
    await expect(aba(page)).toHaveText("Tarik napas");
    await expect(hitung(page)).toHaveText("Siklus 1 dari 3 · 4 detik");
    // Letak: di dalam kartu N-REN-03, sesudah jawaban "Mulai"
    expect(await page.evaluate(() => document.querySelector("nw-napas").closest('nw-tanya[kartu="N-REN-03"]') !== null)).toBe(true);
    await page.clock.runFor(4000);
    await expect(aba(page)).toHaveText("Tahan");
    await expect(hitung(page)).toHaveText("Siklus 1 dari 3 · 2 detik");
    await page.clock.runFor(2000);
    await expect(aba(page)).toHaveText("Hembuskan");
    await expect(hitung(page)).toHaveText("Siklus 1 dari 3 · 6 detik");
    await page.clock.runFor(3000);
    await expect(hitung(page)).toHaveText("Siklus 1 dari 3 · 3 detik");

    const tombol = napas(page).getByRole("button");
    await expect(tombol).toHaveText("Jeda");
    expect(await tombol.getAttribute("aria-pressed")).toBeNull();
    await tombol.click();
    await expect(tombol).toHaveText("Lanjutkan");
    await page.clock.runFor(5000);
    await expect(hitung(page)).toHaveText("Siklus 1 dari 3 · 3 detik");
    await expect(aba(page)).toHaveText("Hembuskan");
    await tombol.click();
    await expect(tombol).toHaveText("Jeda");
    await page.clock.runFor(3000);
    await expect(aba(page)).toHaveText("Tarik napas");
    await expect(hitung(page)).toHaveText("Siklus 2 dari 3 · 4 detik");
    await expect(kartu(page, "N-REN-03").getByText("Apa yang kamu rasakan sekarang?")).toHaveCount(0);

    await page.clock.runFor(24000);
    await page.clock.runFor(1500);
    const tanya = kartu(page, "N-REN-03").getByText("Apa yang kamu rasakan sekarang?");
    await expect(tanya).toBeVisible();
    await expect(tombol).toHaveText("Mulai");
    await expect(aba(page)).toHaveText("");
    // Urutan DOM: pertanyaan STOP → panggung napas → pertanyaan perasaan
    expect(await page.evaluate(() => {
      const k = document.querySelector('nw-tanya[kartu="N-REN-03"]');
      const n = k.querySelector("nw-napas");
      const p = [...k.querySelectorAll(".gelembung-nara")].find((g) => g.textContent.includes("Apa yang kamu rasakan"));
      return !!(n.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING);
    })).toBe(true);
    await expect(page.locator(".napas-langkah li.kini")).toHaveAttribute("aria-current", "step");
  });

  test("IM-22: tanpa gerak berkurang lingkaran dan Nara beranimasi; tab tersembunyi menjeda napas", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.clock.install();
    await sampaiStop(page, true);
    await pilih(page, "N-REN-03", "Mulai", true);
    expect(await page.evaluate(() => document.querySelector(".napas-lingkaran").getAnimations().length)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.querySelector(".napas-lingkaran nw-nara").getAnimations().length)).toBeGreaterThan(0);
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await expect(napas(page).getByRole("button")).toHaveText("Lanjutkan");
  });

  test("UJ-N2: gerak berkurang → lingkaran dan Nara diam, aba-aba dan hitung mundur tetap berganti", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.clock.install();
    await sampaiStop(page, true);
    await kartu(page, "N-REN-03").getByRole("button", { name: "Mulai", exact: true }).click();
    await page.clock.runFor(100);
    const diam = () => page.evaluate(() => {
      const l = document.querySelector(".napas-lingkaran");
      return { animasi: l.getAnimations().length + l.querySelector("nw-nara").getAnimations().length, skala: getComputedStyle(l).scale };
    });
    expect(await diam()).toEqual({ animasi: 0, skala: "0.82" });
    await expect(aba(page)).toHaveText("Tarik napas");
    await page.clock.runFor(4000);
    await expect(aba(page)).toHaveText("Tahan");
    await page.clock.runFor(3000);
    await expect(aba(page)).toHaveText("Hembuskan");
    await expect(hitung(page)).toHaveText("Siklus 1 dari 3 · 5 detik");
    expect(await diam()).toEqual({ animasi: 0, skala: "0.82" });
  });

  test("UJ-D6: jawaban perasaan tidak disimpan; Masih gelisah menautkan Butuh bantuan?", async ({ browser }) => {
    for (const label of ["Lebih tenang", "Biasa saja", "Masih gelisah"]) {
      const ctx = await browser.newContext();
      const page = await ctx.newPage();
      await page.clock.install();
      await sampaiStop(page, true);
      await pilih(page, "N-REN-03", "Mulai", true);
      await page.clock.runFor(37000);
      await pilih(page, "N-REN-03", label, true);
      const teks = await page.evaluate((k) => localStorage.getItem(k), KUNCI_SIMPAN);
      for (const kata of ["tenang", "biasa", "gelisah"]) expect(teks ?? "", label).not.toContain(kata);
      if (label === "Masih gelisah") {
        await expect(kartu(page, "N-REN-03").getByRole("link", { name: "Butuh bantuan?" })).toHaveAttribute("href", "#butuh-bantuan");
      } else {
        await expect(kartu(page, "N-REN-03").getByRole("link", { name: "Butuh bantuan?" })).toHaveCount(0);
      }
      await ctx.close();
    }
  });

  test("no. 29: gema tanpa titik ganda; tanda tanya dan seru tetap @lintas", async ({ page }) => {
    await sampaiRefleksi(page);
    await isi(page, "N-REN-04", "Diskusi kasus kelompok.");
    await expect(kartu(page, "N-REN-04")).toContainText('Kamu menulis: "Diskusi kasus kelompok". Kenangan itu');
    await expect(kartu(page, "N-REN-04")).not.toContainText('.".');
    const hasil = await page.evaluate(async () => {
      const { gema } = await import("./assets/js/inti/isian.js");
      return [gema("Hak dan kewajiban harus seimbang."), gema("Kenapa harus antre?"), gema("Seru sekali!"), gema("Tiga titik...")];
    });
    expect(hasil).toEqual(["Hak dan kewajiban harus seimbang", "Kenapa harus antre?", "Seru sekali!", "Tiga titik"]);
  });

  test("UJ-N3: refleksi a–d satu per satu, tersimpan, pulih; lembar refleksi; Renungkan Selesai; Perenung Bijak @lintas", async ({ page }) => {
    await sampaiRefleksi(page);
    const jawab = ["Diskusi kasus kelompok.", "Senang dan sedikit tegang.", "Hak harus seimbang dengan kewajiban.", "Antre dengan tertib."];
    for (const [i, id] of ["N-REN-04", "N-REN-05", "N-REN-06", "N-REN-07"].entries()) {
      const berikut = ["N-REN-05", "N-REN-06", "N-REN-07", "N-REN-08"][i];
      await expect(kartu(page, berikut).locator(".gelembung")).toHaveCount(0);
      await isi(page, id, jawab[i]);
    }
    await tungguKartu(page, "N-REN-08");
    await expect(page.locator('#lembar-refleksi dd[data-jawaban="c"]')).toHaveText(jawab[2]);
    let d = await bacaPenyimpanan(page);
    expect(d.renungkan).toEqual({ a: jawab[0], b: jawab[1], c: jawab[2], d: jawab[3] });
    expect(d.progres.stasiun.renungkan).toBe("selesai");
    await expect.poll(async () => (await bacaPenyimpanan(page))?.lencana ?? []).toContain("perenung-bijak");
    await page.reload();
    await pilih(page, "N-REN-01", "Tidak berubah");
    await pilih(page, "N-REN-03", "Lewati");
    for (const [i, id] of ["N-REN-04", "N-REN-05", "N-REN-06", "N-REN-07"].entries()) {
      await expect(kartu(page, id)).toHaveAttribute("data-keadaan", "ringkas");
      await expect(kartu(page, id).locator(".gelembung-jawaban")).toContainText(jawab[i]);
    }
    await expect(page.locator('#lembar-refleksi dd[data-jawaban="a"]')).toHaveText(jawab[0]);
    d = await bacaPenyimpanan(page);
    expect(d.progres.stasiun.renungkan).toBe("selesai");
  });

  test("Salin refleksi: papan klip berisi lembar refleksi lengkap; Cetak hanya judul dan lembar", async ({ page, browserName, context }) => {
    test.skip(browserName !== "chromium", "Izin membaca papan klip hanya di Chromium");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await isiPenyimpanan(page, { renungkan: { a: "Diskusi kasus.", b: "Senang.", c: "Hak dan kewajiban.", d: "Antre.", e: "Memilih pasal." } });
    await page.goto("renungkan.html");
    await tungguKartu(page, "N-REN-01");
    await page.getByRole("button", { name: "Salin refleksi" }).click();
    await expect(page.locator("#catatan-tempel .salin-tip")).toHaveText("Disalin!");
    const salin = await page.evaluate(() => navigator.clipboard.readText());
    expect(salin).toContain("Lembar refleksi");
    for (const t of ["a. Peristiwa — Kegiatan apa yang paling kamu ingat dari pembelajaran hari ini?", "Diskusi kasus.", "e. Catatan Tempel — Bagian materi mana", "Memilih pasal."]) expect(salin).toContain(t);
    await expect(page.getByRole("button", { name: "Salin refleksi" })).toBeEnabled();

    await page.emulateMedia({ media: "print" });
    await expect(page.locator("#lembar-refleksi")).toBeVisible();
    await expect(page.locator("#lembar-refleksi dd").first()).toHaveText("Diskusi kasus.");
    for (const sel of ["#stop", "#refleksi", "#rekap", "#butuh-bantuan", ".aksi-refleksi", "nw-tanya", "header.kepala"]) await expect(page.locator(sel).first(), sel).toBeHidden();
    await expect(page.locator("h1")).toBeVisible();
    const pdf = await page.pdf({ format: "A4" });
    expect(pdf.length).toBeGreaterThan(1000);
  });

  test("UJ-N4: rekap hanya baris yang datanya ada, tanpa { } mentah @lintas", async ({ page }) => {
    await isiPenyimpanan(page, {
      lkpd: { 3: { langkah: "L10", jauh: "L10", jawaban: {}, diperbarui: "2026-12-15T09:00:00+08:00" }, 1: { langkah: "L2", jauh: "L2", jawaban: {}, diperbarui: "2026-12-14T09:00:00+08:00" } },
      kuis: { terbaik: 70, riwayat: [] },
      amati: { tebakan2025: 620 },
      percakapan: { selesai: [], ingat: { misiMenantang: "misi1" } },
    });
    await sampaiRefleksi(page);
    for (const id of ["N-REN-04", "N-REN-05"]) await isi(page, id, "Jawaban");
    for (const id of ["N-REN-06", "N-REN-07", "N-REN-08"]) await lewatiIsian(page, id);
    const rekap = await tungguKartu(page, "N-REN-09");
    await expect(rekap.locator("ol > li")).toHaveText([
      "Mulai: misi paling menantang menurutmu, Misi 1: membedah kasus.",
      "Amati: tebakanmu 620 kasus, kenyataannya 641 kasus.",
      "Selidiki: kasus 3, Pelanggaran Lalu Lintas oleh Pelajar.",
      "Uji: nilai latihan 70.",
      "Renungkan: 2 dari 4 refleksi terisi.",
    ]);
    await expect(rekap).not.toContainText("{");
  });

  test("UJ-N4: tanpa data apa pun rekap tidak punya baris dan tidak memuat { } mentah @lintas", async ({ page }) => {
    await sampaiRefleksi(page);
    for (const id of ["N-REN-04", "N-REN-05", "N-REN-06", "N-REN-07", "N-REN-08"]) await lewatiIsian(page, id);
    const kosong = await tungguKartu(page, "N-REN-09");
    await expect(kosong.locator("ol > li")).toHaveCount(0);
    await expect(kosong).toContainText("Lihat perjalanan kita hari ini:");
    await expect(kosong).toContainText("Dari semua itu, bagian mana yang paling kamu sukai?");
    await expect(kosong).not.toContainText("{");
  });

  test("UJ-D5: ingatan N-REN-01 (teks, chip saja, kosong) dan N-REN-08 berhuruf kecil, tanpa { } mentah", async ({ browser }) => {
    const buka = async (data) => {
      const ctx = await browser.newContext();
      const page = await ctx.newPage();
      await isiPenyimpanan(page, data);
      return { ctx, page };
    };
    const kasus = [
      [{ amati: { tanggapan: { teks: "Korban kehilangan rasa aman" } } }, 'Di stasiun Amati, kamu menulis: "Korban kehilangan rasa aman".'],
      [{ amati: { tanggapan: { hak: ["rasa-aman", "pendidikan"] } } }, /Di stasiun Amati, kamu memilih hak yang terganggu: \S.+\./],
      [{}, "Ingat tanggapan awalmu di stasiun Amati?"],
    ];
    for (const [data, harap] of kasus) {
      const { ctx, page } = await buka(data);
      await page.goto("renungkan.html");
      const k = await tungguKartu(page, "N-REN-01");
      await expect(k.locator(".gelembung-nara").first()).toContainText(harap);
      await expect(k).not.toContainText("{");
      await ctx.close();
    }
    const bentuk = { "hak-kewajiban": "menemukan hak dan kewajiban", pasal: "memilih pasal", dampak: "menjelaskan dampak", upaya: "merumuskan upaya", "kerja-sama": "bekerja sama" };
    for (const [id, teks] of Object.entries(bentuk)) {
      const { ctx, page } = await buka({ percakapan: { selesai: ["N-REN-02", "N-REN-04", "N-REN-05", "N-REN-06", "N-REN-07"], ingat: { bagianTersulit: id } } });
      await page.goto("renungkan.html");
      await pilih(page, "N-REN-01", "Tidak berubah");
      await pilih(page, "N-REN-03", "Lewati");
      const k = await tungguKartu(page, "N-REN-08");
      await expect(k).toContainText(`Saat menyelidiki, kelompokmu merasa ${teks} paling sulit.`);
      await ctx.close();
    }
  });

  test("UJ-D10: Mode kelas → Ungkap di refleksi, tanpa pertanyaan perasaan, tanpa simpan, status, lencana @lintas", async ({ page }) => {
    await isiPenyimpanan(page, { pengaturan: { tema: "otomatis", modeKelas: true } });
    await page.clock.install();
    await sampaiStop(page, true);
    await pilih(page, "N-REN-03", "Mulai", true);
    await page.clock.runFor(37000);
    await page.clock.runFor(1500);
    await expect(kartu(page, "N-REN-03")).not.toContainText("Apa yang kamu rasakan sekarang?");
    const a = await tungguKartu(page, "N-REN-04");
    await expect(a.getByRole("button", { name: "Ungkap" })).toBeVisible();
    await expect(a.locator("textarea")).toHaveCount(0);
    await expect(page.locator('.pita[data-pita="mode-kelas"]')).toContainText("Mode kelas aktif");
    const d = await bacaPenyimpanan(page);
    expect(d.renungkan).toBeUndefined();
    expect(d.progres?.stasiun?.renungkan).not.toBe("selesai");
    expect(d.lencana ?? []).not.toContain("perenung-bijak");
    expect(d.percakapan?.selesai ?? []).toEqual([]);
  });

  test("UJ-D8: seluruh alur dengan papan ketik; fokus tidak jatuh ke body; live region tanpa ucapan Nara @lintas", async ({ page, browserName }) => {
    await page.addInitScript(() => {
      window.__umum = [];
      addEventListener("DOMContentLoaded", () => {
        const w = document.getElementById("pengumuman");
        new MutationObserver(() => { const t = w.textContent.trim(); if (t) window.__umum.push(t); }).observe(w, { childList: true, characterData: true, subtree: true });
      });
    });
    await page.goto("renungkan.html");
    await tungguKartu(page, "N-REN-01");
    const tekan = async (id, label, tombol = "Enter") => {
      await kartu(page, id).getByRole("button", { name: label, exact: true }).focus();
      await page.keyboard.press(tombol);
      await tungguTanggapan(page);
      expect(await page.evaluate(() => document.activeElement !== document.body), `${id} ${label}`).toBe(true);
    };
    await tekan("N-REN-01", "Berubah banyak");
    await tekan("N-REN-02", "Menuntut", "Space");
    await tekan("N-REN-03", "Lewati");
    for (const id of ["N-REN-04", "N-REN-05", "N-REN-06", "N-REN-07", "N-REN-08"]) {
      await tungguKartu(page, id);
      await kartu(page, id).locator("textarea").focus();
      await page.keyboard.type("Jawaban singkat");
      await page.keyboard.press(tombolTab(browserName));
      await expect(kartu(page, id).getByRole("button", { name: "Kirim jawaban" })).toBeFocused();
      await page.keyboard.press("Enter");
      await tungguTanggapan(page);
    }
    await tekan("N-REN-09", "Ruang Baca");
    await page.getByRole("button", { name: "Salin refleksi" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: "Salin refleksi" })).toBeFocused();
    const umum = (await page.evaluate(() => window.__umum)).join(" ");
    for (const nara of ["Kamu menulis", "Lihat perjalanan kita", "Seimbang", "Neracaku miring", "Terima kasih sudah"]) expect(umum).not.toContain(nara);
  });

  test("UJ-D1: gelembung N-REN-01 di layar pertama 360 × 740, kunjungan pertama dan kedua, ingatan terpanjang", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    await isiPenyimpanan(page, { amati: { tanggapan: { hak: ["rasa-aman", "kehormatan", "pendidikan", "perlindungan-anak", "lainnya"], hakLainnya: "Hak untuk bermain dengan teman sekelas" } } });
    for (const kunjungan of [1, 2]) {
      await page.goto("renungkan.html");
      const k = await tungguKartu(page, "N-REN-01");
      await expect(k.getByRole("button", { name: "Berubah banyak" })).toBeVisible();
      const u = await page.evaluate(() => ({
        atas: document.querySelector('nw-tanya[kartu="N-REN-01"] .gelembung').getBoundingClientRect().top,
        gelembung: [...document.querySelectorAll('nw-tanya[kartu="N-REN-01"] .gelembung-nara')].at(-1).getBoundingClientRect().bottom,
        bilah: document.querySelector(".bilah-bawah").getBoundingClientRect().top,
      }));
      expect(u.atas, `kunjungan ${kunjungan}`).toBeLessThanOrEqual(380);
      expect(u.gelembung, `kunjungan ${kunjungan}`).toBeLessThanOrEqual(u.bilah);
      if (kunjungan === 1) await pilih(page, "N-REN-01", "Berubah banyak");
    }
    await ctx.close();
  });

  test("P1 dan P7: N-REN-01, N-REN-03, N-REN-09 diulang setiap kunjungan; Ulangi percakapan mengembalikan napas ke tempatnya", async ({ page }) => {
    await page.clock.install();
    await sampaiStop(page, true);
    await pilih(page, "N-REN-03", "Mulai", true);
    await page.clock.runFor(37000);
    await pilih(page, "N-REN-03", "Biasa saja", true);
    for (const id of ["N-REN-04", "N-REN-05", "N-REN-06", "N-REN-07", "N-REN-08"]) {
      await kartu(page, id).getByRole("button", { name: "Lewati", exact: true }).click();
      await page.clock.runFor(1500);
    }
    await pilih(page, "N-REN-09", "Amati", true);
    const ulangi = page.getByRole("button", { name: "Ulangi percakapan" });
    await expect(ulangi).toBeVisible();
    await page.clock.resume(); // dialog Ulangi menunggu animasi penutupnya (waktu nyata)
    await ulangi.click();
    await page.locator("dialog[open]").getByRole("button", { name: "Mulai lagi" }).click();
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await expect(kartu(page, "N-REN-01").getByRole("button", { name: "Tidak berubah" })).toBeVisible();
    expect(await page.evaluate(() => {
      const n = document.querySelector("nw-napas");
      return { diKartu: !!n.closest("nw-tanya"), keadaan: n.dataset.keadaan, tampil: n.checkVisibility() };
    })).toEqual({ diKartu: false, keadaan: "diam", tampil: false });
    await expect(kartu(page, "N-REN-01").getByRole("button", { name: "Tidak berubah" })).toBeVisible();
    await page.reload();
    await pilih(page, "N-REN-01", "Tidak berubah");
    await expect(kartu(page, "N-REN-02").getByRole("button", { name: "Seimbang", exact: true })).toBeVisible();
  });

  test("naskah gagal dimuat dan tanpa JavaScript: naskah STOP, simpulan, dan lembar pertanyaan a–e terbaca", async ({ page, browser }) => {
    await page.route("**/assets/data/percakapan/renungkan.json", (r) => r.fulfill({ status: 404, body: "" }));
    await page.goto("renungkan.html");
    await expect(page.locator("html")).toHaveAttribute("data-percakapan-gagal", /.*/);
    for (const p of [page]) {
      await expect(p.locator(".napas-langkah li")).toHaveCount(4);
      await expect(p.locator(".napas-langkah")).toBeVisible();
      await expect(p.locator(".napas-latihan")).toBeHidden();
      await expect(p.locator("#lembar-refleksi")).toBeVisible();
      await expect(p.locator("#lembar-refleksi dt")).toHaveCount(5);
      await expect(p.locator("#simpulan .tanpa-js")).toBeVisible();
    }
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const p = await ctx.newPage();
    await p.goto("renungkan.html");
    await expect(p.locator(".napas-langkah")).toBeVisible();
    await expect(p.locator("#lembar-refleksi dt")).toHaveText([/^a\. Peristiwa/, /^b\. Perasaan/, /^c\. Pembelajaran/, /^d\. Penerapan/, /^e\. Catatan Tempel/]);
    await expect(p.locator("#simpulan .tanpa-js")).toBeVisible();
    await expect(p.locator("[data-cetak]")).toBeHidden();
    await ctx.close();
  });

  test("UJ-V1, UJ-V4: satu kunci; isi penyimpanan hanya yang diizinkan setelah alur penuh @lintas", async ({ page }) => {
    await isiPenyimpanan(page, { percakapan: { selesai: [], ingat: { bagianTersulit: "pasal", misiMenantang: "misi2" } } });
    await sampaiRefleksi(page);
    for (const id of ["N-REN-04", "N-REN-05", "N-REN-06", "N-REN-07", "N-REN-08"]) await isi(page, id, "isi");
    await pilih(page, "N-REN-09", "Mulai");
    expect(Object.keys(await page.evaluate(() => ({ ...localStorage })))).toEqual([KUNCI_SIMPAN]);
    const d = await bacaPenyimpanan(page);
    expect(Object.keys(d).sort()).toEqual(["lencana", "pengaturan", "percakapan", "progres", "renungkan", "versi"]);
    expect(Object.keys(d.renungkan).sort()).toEqual(["a", "b", "c", "d", "e"]);
    expect(Object.keys(d.percakapan).sort()).toEqual(["ingat", "selesai"]);
    expect(d.percakapan.ingat).toEqual({ bagianTersulit: "pasal", misiMenantang: "misi2" });
  });

  // CLS menurut definisinya (jendela sesi: jeda < 1 dtk, paling lama 5 dtk; pergeseran < 500 md setelah masukan
  // tidak dihitung). Antarlangkah diberi jeda baca 1,2 dtk seperti siswa sungguhan.
  for (const [lebar, tinggi] of [[360, 740], [1440, 900]]) {
    test(`CLS ≤ 0,1 saat dimuat, napas mulai, refleksi bertambah, Catatan Tempel, dan rekap ${lebar}×${tinggi}`, async ({ page, browserName }) => {
      test.skip(browserName !== "chromium", "PerformanceObserver layout-shift hanya di Chromium");
      test.slow();
      await page.setViewportSize({ width: lebar, height: tinggi });
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await page.addInitScript(pasangPencatatCls);
      const baca = async (langkah) => {
        await page.waitForTimeout(1200);
        expect(await page.evaluate(clsSesi), langkah).toBeLessThanOrEqual(0.1);
      };
      await page.goto("renungkan.html");
      await page.waitForLoadState("networkidle");
      await baca("dimuat");
      await pilih(page, "N-REN-01", "Berubah sedikit");
      await baca("N-REN-01");
      await pilih(page, "N-REN-02", "Seimbang");
      await baca("N-REN-02");
      await kartu(page, "N-REN-03").getByRole("button", { name: "Mulai", exact: true }).click();
      await page.waitForTimeout(2500);
      await baca("napas mulai");
      await page.reload();
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(1200);
      await page.evaluate(() => { window.__e = []; });
      await pilih(page, "N-REN-01", "Tidak berubah");
      await page.waitForTimeout(1200);
      await pilih(page, "N-REN-03", "Lewati");
      await page.waitForTimeout(1200);
      for (const id of ["N-REN-04", "N-REN-05", "N-REN-06", "N-REN-07", "N-REN-08"]) {
        await isi(page, id, "Jawaban refleksi singkat");
        await baca(id);
      }
      await pilih(page, "N-REN-09", "Amati");
      await baca("rekap dijawab");
    });
  }

  for (const lebar of [320, 360, 1024]) {
    test(`target sentuh ≥ 44 px lebar ${lebar}: pilihan kartu, tombol napas, Salin refleksi, Cetak`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: lebar, height: 800 }, hasTouch: true, isMobile: lebar < 1000 });
      const page = await ctx.newPage();
      await page.clock.install();
      await sampaiStop(page, true);
      const kecil = (sel) => page.locator(sel).evaluateAll((els) => els.filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect()).filter((r) => r.height < 44 || r.width < 44).length);
      expect(await kecil('nw-tanya[kartu="N-REN-03"] .tombol-pilihan')).toBe(0);
      await pilih(page, "N-REN-03", "Mulai", true);
      expect(await kecil("nw-napas .tombol")).toBe(0);
      expect(await kecil(".aksi-refleksi .tombol")).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await ctx.close();
    });
  }

  for (const tema of ["light", "dark"]) {
    test(`axe Renungkan tema ${tema}: pembuka, napas berjalan, refleksi terisi, Catatan Tempel, rekap`, async ({ page }, testInfo) => {
      test.slow();
      await page.emulateMedia({ colorScheme: tema, reducedMotion: "reduce" });
      const periksa = async (label) => {
        const hasil = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
        const berat = hasil.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
        for (const v of hasil.violations.filter((x) => !berat.includes(x))) testInfo.annotations.push({ type: "axe-ringan", description: `${label}: ${v.id} (${v.impact})` });
        expect(berat.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), label).toEqual([]);
      };
      await sampaiStop(page);
      await periksa("pembuka dan STOP");
      await kartu(page, "N-REN-03").getByRole("button", { name: "Mulai", exact: true }).click();
      await expect(hitung(page)).toContainText("Siklus 1 dari 3");
      await periksa("napas berjalan");
      await napas(page).getByRole("button", { name: "Jeda" }).click();
      await periksa("napas dijeda");
      await page.reload();
      await pilih(page, "N-REN-01", "Tidak berubah");
      await pilih(page, "N-REN-03", "Lewati");
      for (const id of ["N-REN-04", "N-REN-05", "N-REN-06", "N-REN-07"]) await isi(page, id, "Jawaban");
      await periksa("refleksi terisi, Catatan Tempel terbuka");
      await isi(page, "N-REN-08", "Catatan");
      await tungguKartu(page, "N-REN-09");
      await page.waitForTimeout(800);
      await periksa("rekap dan lencana");
    });
  }
});
