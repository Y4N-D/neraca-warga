// Uji NW-09 Uji: kuis latihan (docs/spek/NW-09.md S10; 06 §4.6, §4.10, §4.11).
// Tanda @lintas: juga dijalankan di Firefox dan WebKit (06 §2 D3).
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { isiPenyimpanan, bacaPenyimpanan, tungguKartu, tungguTanggapan, pantau, tombolTab, KUNCI_SIMPAN } from "./bantu.mjs";

const KUIS = JSON.parse(readFileSync(new URL("../../assets/data/kuis.json", import.meta.url), "utf8"));
const NASKAH = JSON.parse(readFileSync(new URL("../../assets/data/percakapan/uji.json", import.meta.url), "utf8"));
const PENANDA = NASKAH.kartu.find((k) => k.id === "N-UJI-02").langkah[0].penandaSoal;
const KUNCI = KUIS.butir.map((b) => b.kunci);
const SEMUA = KUIS.butir.map((b) => b.no);
const penanda = (jenis, n) => PENANDA[jenis].find((x) => x.soal.includes(n)).teks;
const pesan = (skor) => KUIS.hasil.pesan.find((p) => skor >= p.min && skor <= p.max).teks;
const salah = (n) => (KUNCI[n - 1] === "a" ? "b" : "a");
const misi = (m) => ({ percakapan: { ingat: { misiMenantang: m } } });

async function buka(page) {
  await page.goto("uji.html");
  await page.locator("nw-kuis[data-siap]").waitFor({ state: "attached" });
  return tungguKartu(page, "N-UJI-01");
}

async function siap(page) {
  const k = await buka(page);
  await k.getByRole("button", { name: "Siap!" }).click();
  await expect(page.locator("#kuis")).toBeVisible();
  await tungguTanggapan(page);
}

/** Menjawab soal n (tepat atau tidak) setelah soal itu tampil. */
async function jawab(page, n, tepat = true) {
  await expect(page.locator("[data-nomor]")).toHaveText(String(n));
  await page.locator(`.opsi[data-huruf="${tepat ? KUNCI[n - 1] : salah(n)}"]`).click();
  await expect(page.locator(".kuis-nara .gelembung-nara")).toBeVisible();
}

/** Mengerjakan satu putaran (nomor-nomor), soal dalam `belum` dijawab belum tepat, sampai Lihat hasil. */
async function putaran(page, nomor = SEMUA, belum = []) {
  for (const [i, n] of nomor.entries()) {
    await jawab(page, n, !belum.includes(n));
    await page.locator(i < nomor.length - 1 ? '[data-kuis="berikut"]' : '[data-kuis="hasil"]').click();
  }
}

async function kerjakan(page, belum = []) {
  await putaran(page, SEMUA, belum);
  await expect(page.locator("#judul-hasil")).toBeFocused();
}

const hasilN03 = (page) => page.locator(".hasil-nara nw-tanya");
const bagian = (k) => (k === "pengantar" ? KUIS.bagian[k].judul : `Bagian ${["permasalahan", "upaya", "ham", "penegakanHukum"].indexOf(k) + 1} — ${KUIS.bagian[k].judul}`);

async function hasilnya(page, skor, tp1, tp2) {
  await expect(page.locator("[data-skor]")).toHaveText(String(skor));
  await expect(page.locator('[data-tp="1"]')).toHaveText(String(tp1));
  await expect(page.locator('[data-tp="2"]')).toHaveText(String(tp2));
  await expect(page.locator("[data-pesan]")).toHaveText(pesan(skor));
}

test.describe("NW-09 kuis", () => {
  test("UJ-U1: semua tepat, 100, tanpa bacaan; N-UJI-03 Ke Renungkan · Ulangi kuis memulai percobaan baru @lintas", async ({ page }) => {
    const pantauan = pantau(page);
    await siap(page);
    await kerjakan(page);
    await hasilnya(page, 100, 100, 100);
    await expect(page.locator("#rekomendasi")).toBeHidden();
    await expect(page.locator(".hasil-tombol")).toBeHidden();
    const k = hasilN03(page);
    await expect(k.getByRole("button", { name: "Ke Renungkan" })).toBeVisible();
    await k.getByRole("button", { name: "Ulangi kuis" }).click();
    await expect(page.locator(".soal-teks")).toBeFocused();
    await expect(page.locator("[data-nomor]")).toHaveText("1");
    await expect(page.locator("#hasil")).toBeHidden();
    const d = await bacaPenyimpanan(page);
    expect(d.kuis.terbaik).toBe(100);
    expect(d.kuis.riwayat).toHaveLength(1);
    expect(pantauan.konsol.concat(pantauan.skrip)).toEqual([]);
  });

  test("UJ-U2: hanya soal 1–5 tepat, 50 / 100 / 0, bacaan Bagian 2 dan 4 tanpa duplikat @lintas", async ({ page }) => {
    await siap(page);
    await kerjakan(page, [6, 7, 8, 9, 10]);
    await hasilnya(page, 50, 100, 0);
    await expect(page.locator("[data-saran] li")).toHaveText([bagian("upaya"), bagian("penegakanHukum")]);
    await expect(page.locator("[data-saran] a").first()).toHaveAttribute("href", KUIS.bagian.upaya.href);
    await expect(page.locator(".hasil-tombol").getByRole("button", { name: "Ulangi kuis" })).toBeVisible();
  });

  test("campuran (soal 4, 8, 9): 70 / 80 / 60, bacaan Bagian 3 dan 4, ingatan misi1; UJ-U3 tanpa label KKTP", async ({ page }) => {
    await isiPenyimpanan(page, misi("misi1"));
    const k = await buka(page);
    await expect(k).toContainText("Di stasiun Mulai, kamu memilih Misi 1: membedah kasus sebagai misi paling menantang.");
    await k.getByRole("button", { name: "Siap!" }).click();
    await kerjakan(page, [4, 8, 9]);
    await hasilnya(page, 70, 80, 60);
    await expect(page.locator("[data-saran] li")).toHaveText([bagian("ham"), bagian("penegakanHukum")]);
    await expect(hasilN03(page)).toContainText("Misi yang kamu anggap paling menantang adalah Misi 1: membedah kasus. Di soal misi itu, kamu menjawab 4 dari 5 dengan tepat.");
    await expect(hasilN03(page).getByRole("button")).toHaveText(["Ulangi yang belum tepat", "Lihat bacaan yang disarankan", "Lanjut ke Renungkan"]);
    await expect(page.locator("#hasil")).not.toContainText("KKTP");
    await expect(page.locator("#hasil .keterangan")).toHaveText(KUIS.hasil.catatan);
  });

  test("ingatan keduanya dan tanpa data: kalimat cadangan, tanpa { } mentah", async ({ page }) => {
    await isiPenyimpanan(page, misi("keduanya"));
    let k = await buka(page);
    await expect(k).toContainText("kamu memilih Dua-duanya sebagai misi paling menantang");
    await k.getByRole("button", { name: "Siap!" }).click();
    await kerjakan(page, [1, 6, 7]);
    await expect(hasilN03(page)).toContainText("Misi 1: 4 dari 5 tepat. Misi 2: 3 dari 5 tepat.");
    expect(await page.locator("main").innerText()).not.toMatch(/[{}]/);
    // no. 32: tutup halaman pertama dulu agar tulisan tertundanya (pagehide) tidak mengisi lagi
    // penyimpanan sesudah dihapus; penghapusan dilakukan dari halaman yang tidak menulis apa pun.
    const konteks = page.context();
    await page.close();
    const p2 = await konteks.newPage();
    await p2.goto("tentang.html");
    await p2.evaluate((kunci) => localStorage.removeItem(kunci), KUNCI_SIMPAN);
    await p2.goto("uji.html");
    k = await tungguKartu(p2, "N-UJI-01");
    await expect(k).toContainText("Soal 1–5 melatih Misi 1, soal 6–10 melatih Misi 2.");
    await expect(k).not.toContainText("Di stasiun Mulai");
  });

  test("kesetiaan modul: sepuluh soal dan opsi sama dengan kuis.json; kunci C, A, D, B, C, A, D, B, A, C (02 §6.2)", async ({ page }) => {
    expect(KUNCI.join(", ").toUpperCase()).toBe("C, A, D, B, C, A, D, B, A, C");
    await siap(page);
    for (const b of KUIS.butir) {
      await expect(page.locator("[data-nomor]")).toHaveText(String(b.no));
      await expect(page.locator(".soal-teks")).toHaveText(b.soal);
      await expect(page.locator('.opsi [data-asal="modul"]')).toHaveText(["a", "b", "c", "d"].map((h) => b.opsi[h]));
      await page.locator(`.opsi[data-huruf="${b.kunci}"]`).click();
      await expect(page.locator(".opsi-tepat")).toHaveAttribute("data-huruf", b.kunci);
      await page.locator(b.no < 10 ? '[data-kuis="berikut"]' : '[data-kuis="hasil"]').click();
    }
  });

  test("pembahasan N-UJI-02: penanda tebal, jawaban yang tepat, pembahasan, rujukan, keterangan opsi", async ({ page }) => {
    await siap(page);
    await jawab(page, 1);
    await page.locator('[data-kuis="berikut"]').click();
    await jawab(page, 2);
    const g = page.locator(".kuis-nara .gelembung-nara");
    await expect(g.locator("strong").first()).toHaveText(penanda("tepat", 2));
    await expect(g).toContainText(KUIS.butir[1].pembahasan.teks.replaceAll("**", ""));
    await expect(g).not.toContainText("Jawaban yang tepat");
    await expect(page.locator(".opsi.dipilih")).toContainText("(jawabanmu, tepat)");
    await expect(g).toBeFocused();
    for (const n of [3, 4]) {
      await page.locator('[data-kuis="berikut"]').click();
      await expect(page.locator(".soal-teks")).toBeFocused();
      await jawab(page, n, n !== 4);
    }
    const b = KUIS.butir[3];
    await expect(g.locator("strong").first()).toHaveText(penanda("belum", 4));
    await expect(g).toContainText(`Jawaban yang tepat: ${b.kunci}. ${b.opsi[b.kunci]}.`);
    await expect(g.locator(".rujukan-soal a")).toHaveText(b.pembahasan.rujukan.map((r) => r.label));
    await expect(g.locator(".rujukan-soal a").first()).toHaveAttribute("href", b.pembahasan.rujukan[0].href);
    await expect(page.locator(".opsi.dipilih")).toContainText("(jawabanmu, belum tepat)");
    await expect(page.locator(".opsi-tepat")).toContainText("(jawaban yang tepat)");
    await expect(page.locator(".opsi[aria-disabled]")).toHaveCount(4);
    await expect(page.locator(".opsi-redup")).toHaveCount(2);
    await expect(page.locator(".kemajuan-soal li.kini")).toHaveCount(1);
    await expect(page.locator(".kemajuan-soal li.terjawab")).toHaveCount(3);
  });

  test("UJ-U5, K1: Ulangi yang belum tepat hanya soal 4, 8, 9; hasil terpisah; nilai, riwayat, status, lencana tetap @lintas", async ({ page }) => {
    await siap(page);
    await kerjakan(page, [4, 8, 9]);
    await expect.poll(async () => (await bacaPenyimpanan(page))?.lencana ?? []).toContain("penguji-diri");
    const sebelum = await bacaPenyimpanan(page);
    expect(sebelum.progres.stasiun.uji).toBe("selesai");
    // Status dibuat "sedang" agar terlihat bila putaran ulang menandai Selesai lagi. Lencana dihitung dari
    // progres.peristiwa, yang sudah tercatat pada percobaan pertama: keduanya harus tetap, tanpa notifikasi baru.
    await page.evaluate(async () => (await import("./assets/js/inti/penyimpanan.js")).tulis("progres.stasiun.uji", "sedang"));
    await page.evaluate(() => document.querySelector(".wadah-notifikasi")?.replaceChildren());
    await hasilN03(page).getByRole("button", { name: "Ulangi yang belum tepat" }).click();
    await expect(page.locator(".soal-teks")).toBeFocused();
    const tampil = [];
    for (const [i, n] of [4, 8, 9].entries()) {
      await expect(page.locator(".opsi:not([aria-disabled])")).toHaveCount(4);
      tampil.push(Number(await page.locator("[data-nomor]").textContent()));
      await jawab(page, n, n !== 9);
      await page.locator(i < 2 ? '[data-kuis="berikut"]' : '[data-kuis="hasil"]').click();
    }
    expect(tampil).toEqual([4, 8, 9]);
    const t = hasilN03(page).locator(".gelembung-nara").last();
    await expect(t).toHaveText(/Dari 3 soal yang tadi belum tepat, sekarang 2 kamu jawab dengan tepat\. Nilai latihanmu tetap dari percobaan pertama\./);
    await expect(t).toBeFocused();
    await hasilnya(page, 70, 80, 60);
    const sesudah = await bacaPenyimpanan(page);
    expect(sesudah.kuis).toEqual(sebelum.kuis);
    expect(sesudah.progres.stasiun.uji).toBe("sedang");
    expect(sesudah.lencana).toEqual(sebelum.lencana);
    expect(sesudah.progres.peristiwa).toEqual(sebelum.progres.peristiwa);
    await expect(page.locator(".wadah-notifikasi")).toBeEmpty();
  });

  test("UJ-U4: enam percobaan, riwayat lima terakhir, nilai terbaik tetap", async ({ page }) => {
    test.slow();
    await siap(page);
    const urutan = [[], [1, 2, 3, 4, 5, 6, 7], [1, 2, 3, 4, 5], [1, 2, 3, 4], [1, 2, 3], [1, 2]];
    for (const [i, belum] of urutan.entries()) {
      if (i) {
        const ulangi = page.locator(".hasil-tombol").getByRole("button", { name: "Ulangi kuis" });
        await (urutan[i - 1].length ? ulangi : hasilN03(page).getByRole("button", { name: "Ulangi kuis" })).click();
      }
      await kerjakan(page, belum);
      await expect(page.locator("[data-skor]")).toHaveText(String(100 - belum.length * 10));
    }
    const d = await bacaPenyimpanan(page);
    expect(d.kuis.terbaik).toBe(100);
    expect(d.kuis.riwayat.map((r) => r.skor)).toEqual([30, 50, 60, 70, 80]);
    expect(Object.keys(d.kuis.riwayat[0])).toEqual(["tanggal", "skor", "tp1", "tp2"]);
    expect(d.kuis.riwayat[0].tanggal).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test("UJ-D10: Mode kelas tidak menyimpan nilai, riwayat, status, lencana, maupun kartu @lintas", async ({ page }) => {
    await isiPenyimpanan(page, { pengaturan: { tema: "otomatis", modeKelas: true } });
    await siap(page);
    await kerjakan(page, [4]);
    await hasilnya(page, 90, 80, 100);
    await expect(hasilN03(page).getByRole("button").first()).toBeVisible();
    const d = await bacaPenyimpanan(page);
    expect(d.kuis).toBeUndefined();
    expect(d.progres?.stasiun?.uji).not.toBe("selesai");
    expect(d.lencana ?? []).not.toContain("penguji-diri");
    expect(d.percakapan?.selesai ?? []).toEqual([]);
  });

  test("UJ-D8: kuis, hasil, dan ulangan dengan keyboard saja; nilai diumumkan sebelum lencana; tanpa ucapan Nara di live region @lintas", async ({ page, browserName }) => {
    await page.addInitScript(() => {
      window.__umum = [];
      addEventListener("DOMContentLoaded", () => {
        const w = document.getElementById("pengumuman");
        new MutationObserver(() => { const t = w.textContent.trim(); if (t && t !== window.__umum.at(-1)) window.__umum.push(t); }).observe(w, { childList: true, characterData: true, subtree: true });
      });
    });
    const k = await buka(page);
    await k.getByRole("button", { name: "Siap!" }).focus();
    await page.keyboard.press("Enter");
    await tungguTanggapan(page);
    const tab = tombolTab(browserName);
    await page.keyboard.press(tab);
    await expect(page.locator('.opsi[data-huruf="a"]')).toBeFocused();
    for (const n of SEMUA) {
      await expect(page.locator("[data-nomor]")).toHaveText(String(n));
      const huruf = n === 4 ? salah(n) : KUNCI[n - 1];
      await page.locator(`.opsi[data-huruf="${huruf}"]`).focus();
      await page.keyboard.press(n % 2 ? "Enter" : "Space");
      await expect(page.locator(".kuis-nara .gelembung-nara")).toBeFocused();
      await page.locator(n < 10 ? '[data-kuis="berikut"]' : '[data-kuis="hasil"]').focus();
      await page.keyboard.press("Enter");
      expect(await page.evaluate(() => document.activeElement !== document.body)).toBe(true);
    }
    await expect(page.locator("#judul-hasil")).toBeFocused();
    await expect.poll(() => page.evaluate(() => window.__umum.join(" | "))).toContain("Lencana baru");
    const umum = await page.evaluate(() => window.__umum);
    expect(umum.findIndex((t) => t.startsWith("Nilai latihan 90 dari 100."))).toBeLessThan(umum.findIndex((t) => t.startsWith("Lencana baru")));
    await hasilN03(page).getByRole("button", { name: "Ulangi yang belum tepat" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".soal-teks")).toBeFocused();
    await page.locator(`.opsi[data-huruf="${KUNCI[3]}"]`).focus();
    await page.keyboard.press("Enter");
    await page.locator('[data-kuis="hasil"]').focus();
    await page.keyboard.press("Enter");
    await expect(hasilN03(page).locator(".gelembung-nara").last()).toBeFocused();
    const semua = (await page.evaluate(() => window.__umum)).join(" ");
    for (const nara of [penanda("tepat", 1), KUIS.butir[0].pembahasan.teks.slice(0, 30), "Dari 1 soal"]) expect(semua).not.toContain(nara);
  });

  test("UJ-D9: gerak berkurang, tanpa animasi saat menjawab dan saat hasil; angka dan batang langsung akhir", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await siap(page);
    await jawab(page, 1, true);
    expect(await page.evaluate(() => document.querySelector(".kuis").getAnimations({ subtree: true }).filter((a) => a.transitionProperty !== "opacity").length)).toBe(0);
    await expect(page.locator(".semburan")).toHaveCount(0);
    await page.locator('[data-kuis="berikut"]').click();
    await jawab(page, 2, false);
    expect(await page.evaluate(() => document.querySelector(".kuis").getAnimations({ subtree: true }).filter((a) => a.transitionProperty !== "opacity").length)).toBe(0);
    await page.locator('[data-kuis="berikut"]').click();
    await putaran(page, SEMUA.slice(2), [5]);
    await expect(page.locator("[data-skor]")).toHaveText("80");
    expect(await page.evaluate(() => document.getElementById("hasil").getAnimations({ subtree: true }).filter((a) => a.transitionProperty !== "opacity").length)).toBe(0);
    expect(await page.locator(".tp-isi").first().evaluate((el) => getComputedStyle(el).scale)).toBe("none");
  });

  test("IM-19, IM-20: tanpa gerak berkurang, semburan dan goyang berjalan lalu hilang; angka naik ke nilai akhir", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await siap(page);
    await page.locator(`.opsi[data-huruf="${KUNCI[0]}"]`).click();
    await expect(page.locator(".opsi.dipilih .semburan i")).toHaveCount(8);
    await expect(page.locator(".opsi.dipilih")).toHaveAttribute("data-gerak", "tepat");
    await expect(page.locator(".semburan")).toHaveCount(0, { timeout: 2000 });
    await expect(page.locator(".opsi.dipilih")).not.toHaveAttribute("data-gerak");
    await page.locator('[data-kuis="berikut"]').click();
    await page.locator(`.opsi[data-huruf="${salah(2)}"]`).click();
    await expect(page.locator(".opsi.dipilih")).toHaveAttribute("data-gerak", "belum");
    expect(await page.locator(".opsi.dipilih").evaluate((el) => el.getAnimations().map((a) => a.animationName))).toContain("kuis-goyang");
    await page.locator('[data-kuis="berikut"]').click();
    await putaran(page, SEMUA.slice(2));
    await expect(page.locator("[data-skor]")).toHaveText("90");
  });

  test("UJ-D1: gelembung N-UJI-01 di layar pertama 360 × 740, kunjungan pertama dan kedua, ingatan terpanjang", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    await isiPenyimpanan(page, misi("misi2"));
    for (const kunjungan of [1, 2]) {
      await page.goto("uji.html");
      const k = await tungguKartu(page, "N-UJI-01");
      await expect(k.getByRole("button", { name: "Siap!" })).toBeVisible();
      const u = await page.evaluate(() => ({
        atas: document.querySelector('nw-tanya[kartu="N-UJI-01"] .gelembung').getBoundingClientRect().top,
        bawah: [...document.querySelectorAll('nw-tanya[kartu="N-UJI-01"] .tombol-pilihan')].at(-1).getBoundingClientRect().bottom,
        bilah: document.querySelector(".bilah-bawah").getBoundingClientRect().top,
      }));
      expect(u.atas, `kunjungan ${kunjungan}`).toBeLessThanOrEqual(380);
      expect(u.bawah, `kunjungan ${kunjungan}`).toBeLessThanOrEqual(u.bilah);
      if (kunjungan === 1) await k.getByRole("button", { name: "Siap!" }).click();
      await page.waitForTimeout(300);
    }
    await ctx.close();
  });

  test("P2: Aku mau membaca ulang dulu, tautan Ruang Baca, pita Kuis terbuka tanpa merebut fokus", async ({ page }) => {
    const k = await buka(page);
    await expect(page.locator("#kuis")).toBeHidden();
    await k.getByRole("button", { name: "Aku mau membaca ulang dulu" }).click();
    await tungguTanggapan(page);
    await expect(k.getByRole("link", { name: "Ruang Baca" })).toHaveAttribute("href", "ruang-baca.html");
    await expect(page.locator("#kuis")).toBeVisible();
    await expect(page.locator("[data-nomor]")).toHaveText("1");
    await expect(page.locator(".opsi")).toHaveCount(4);
    await expect(k.locator(".gelembung-nara").last()).toBeFocused();
  });

  test("N-UJI-03: Lihat bacaan yang disarankan memfokus daftar; Lanjut ke Renungkan membuka renungkan.html", async ({ page }) => {
    await siap(page);
    await kerjakan(page, [2]);
    await hasilN03(page).getByRole("button", { name: "Lihat bacaan yang disarankan" }).click();
    await expect(page.locator("#rekomendasi")).toBeFocused();
    await expect(page.locator("[data-saran] li")).toHaveText([bagian("permasalahan"), bagian("ham")]);
    await page.reload();
    await siap(page);
    await kerjakan(page, [2]);
    await hasilN03(page).getByRole("button", { name: "Lanjut ke Renungkan" }).click();
    await expect(page).toHaveURL(/renungkan\.html$/);
  });

  test("S8: naskah gagal dimuat, kuis tetap bisa dikerjakan sampai hasil", async ({ page }) => {
    await page.route("**/assets/data/percakapan/uji.json", (r) => r.fulfill({ status: 404, body: "" }));
    await page.goto("uji.html");
    await page.locator("nw-kuis[data-siap]").waitFor({ state: "attached" });
    await expect(page.locator("#kuis")).toBeVisible();
    await page.locator(`.opsi[data-huruf="${salah(1)}"]`).click();
    const g = page.locator(".kuis-nara .gelembung-nara");
    await expect(g).toContainText(KUIS.butir[0].pembahasan.teks.replaceAll("**", "").slice(0, 40));
    await expect(g).not.toContainText("Jawaban yang tepat");
    await page.locator('[data-kuis="berikut"]').click();
    await putaran(page, SEMUA.slice(1));
    await expect(page.locator("#judul-hasil")).toBeFocused();
    await expect(page.locator("[data-skor]")).toHaveText("90");
    await expect(page.locator(".hasil-nara nw-tanya")).toHaveCount(0);
  });

  test("tanpa JavaScript: sepuluh soal dan opsi terbaca sama dengan kuis.json; pesan cadangan; pita Hasil tidak tampil", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("uji.html");
    await expect(page.locator("#kuis")).toBeVisible();
    await expect(page.locator(".soal-cadangan > li > p")).toHaveText(KUIS.butir.map((b) => b.soal));
    await expect(page.locator(".soal-cadangan > li").nth(6).locator("li")).toHaveText(["a", "b", "c", "d"].map((h) => KUIS.butir[6].opsi[h]));
    await expect(page.locator("nw-kuis .nw-cadangan")).toBeVisible();
    await expect(page.locator("#hasil")).toBeHidden();
    await expect(page.locator(".catatan-latihan")).toHaveText(KUIS.keterangan.teks);
    await ctx.close();
  });

  test("UJ-V1, UJ-V4: satu kunci; isi penyimpanan hanya yang diizinkan setelah percobaan dan ulangan @lintas", async ({ page }) => {
    await isiPenyimpanan(page, misi("misi2"));
    await siap(page);
    await kerjakan(page, [9]);
    await hasilN03(page).getByRole("button", { name: "Ulangi yang belum tepat" }).click();
    await putaran(page, [9]);
    await expect(hasilN03(page).locator(".gelembung-nara").last()).toBeFocused();
    expect(Object.keys(await page.evaluate(() => ({ ...localStorage })))).toEqual([KUNCI_SIMPAN]);
    const d = await bacaPenyimpanan(page);
    expect(Object.keys(d).sort()).toEqual(["kuis", "lencana", "pengaturan", "percakapan", "progres", "versi"]);
    expect(Object.keys(d.kuis).sort()).toEqual(["riwayat", "terbaik"]);
    expect(d.kuis.riwayat).toHaveLength(1);
    expect(Object.keys(d.percakapan).sort()).toEqual(["ingat", "selesai"]);
    expect(d.percakapan.ingat).toEqual({ misiMenantang: "misi2" });
    expect(d.percakapan.selesai).toEqual(expect.arrayContaining(["N-UJI-01", "N-UJI-02", "N-UJI-03"]));
  });

  for (const [lebar, tinggi] of [[360, 740], [1440, 900]]) {
    test(`CLS ≤ 0,1 saat dimuat, berganti soal, pembahasan terbuka, hasil tampil ${lebar}×${tinggi}`, async ({ page, browserName }) => {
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
      await page.goto("uji.html");
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(1500);
      expect(await page.evaluate(() => window.__cls), "dimuat").toBeLessThanOrEqual(0.1);
      await (await tungguKartu(page, "N-UJI-01")).getByRole("button", { name: "Siap!" }).click();
      await kerjakan(page, [3, 6]);
      await page.waitForTimeout(1500);
      expect(await page.evaluate(() => window.__cls), "kuis dan hasil").toBeLessThanOrEqual(0.1);
    });
  }

  for (const lebar of [320, 360, 1024]) {
    test(`target sentuh ≥ 44 px lebar ${lebar}: opsi terpanjang (soal 7), tombol, pilihan N-UJI-03`, async ({ browser }) => {
      test.slow();
      const ctx = await browser.newContext({ viewport: { width: lebar, height: 800 }, hasTouch: true, isMobile: lebar < 1000 });
      const page = await ctx.newPage();
      await siap(page);
      for (const n of SEMUA.slice(0, 6)) {
        await jawab(page, n);
        await page.locator('[data-kuis="berikut"]').click();
      }
      await expect(page.locator("[data-nomor]")).toHaveText("7");
      const kecil = async (sel) => page.locator(sel).evaluateAll((els) => els.filter((e) => e.offsetParent).map((e) => e.getBoundingClientRect()).filter((r) => r.height < 44 || r.width < 44).length);
      expect(await kecil(".opsi")).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await putaran(page, SEMUA.slice(6), [7]);
      expect(await kecil('.kuis-tombol .tombol, .hasil-tombol .tombol, .hasil-nara .tombol-pilihan')).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await ctx.close();
    });
  }

  for (const tema of ["light", "dark"]) {
    test(`axe Uji tema ${tema}: pembuka, soal tepat, soal belum tepat, hasil dengan lencana, hasil ulangan`, async ({ page }, testInfo) => {
      test.slow();
      await page.emulateMedia({ colorScheme: tema, reducedMotion: "reduce" });
      const periksa = async (label) => {
        await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running"));
        const hasil = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
        const berat = hasil.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
        for (const v of hasil.violations.filter((x) => !berat.includes(x))) testInfo.annotations.push({ type: "axe-ringan", description: `${label}: ${v.id} (${v.impact})` });
        expect(berat.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), label).toEqual([]);
      };
      await buka(page);
      await periksa("pembuka");
      await page.getByRole("button", { name: "Siap!" }).click();
      await jawab(page, 1, true);
      await periksa("soal tepat");
      await page.locator('[data-kuis="berikut"]').click();
      await jawab(page, 2, false);
      await periksa("soal belum tepat");
      await page.locator('[data-kuis="berikut"]').click();
      await putaran(page, SEMUA.slice(2));
      await expect(page.locator(".wadah-notifikasi")).not.toBeEmpty();
      await expect(hasilN03(page).getByRole("button").first()).toBeVisible();
      await periksa("hasil dengan lencana");
      await hasilN03(page).getByRole("button", { name: "Ulangi yang belum tepat" }).click();
      await putaran(page, [2]);
      await expect(hasilN03(page).locator(".gelembung-nara").last()).toBeFocused();
      await periksa("hasil ulangan");
    });
  }
});
