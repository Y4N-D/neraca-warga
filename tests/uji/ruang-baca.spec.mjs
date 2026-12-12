// Uji NW-05 Ruang Baca (docs/spek/NW-05.md S11): UJ-D1, UJ-D3, UJ-D4, UJ-D5, UJ-D8, UJ-D9, UJ-R2, UJ-R6,
// kartu yang menunggu kegiatan NW-07, kalimat penutup, kartu hub, cetak, dan tanpa JavaScript.
// Status naskah dipaksa "disetujui" lewat page.route, sehingga uji tidak bergantung pada status sungguhan.
import { test, expect } from "@playwright/test";
import { ubahData, semuaStatus, isiPenyimpanan, bacaPenyimpanan, tungguKartu, tungguTanggapan, gantiPenyimpanan, tombolTab } from "./bantu.mjs";
import { PASANGAN, mainkanPasangan, mainkanSiapa } from "./bantu-baca.mjs";

const BAGIAN = [
  { berkas: "baca-permasalahan.html", naskah: "baca-permasalahan", kunci: "permasalahan", n: 1, pertama: "N-RB1-01", menunggu: ["N-RB1-06"] },
  { berkas: "baca-upaya.html", naskah: "baca-upaya", kunci: "upaya", n: 2, pertama: "N-RB2-01", menunggu: ["N-RB2-05", "N-RB2-06"] },
  { berkas: "baca-ham.html", naskah: "baca-ham", kunci: "ham", n: 3, pertama: "N-RB3-01", menunggu: ["N-RB3-05"] },
  { berkas: "baca-penegakan-hukum.html", naskah: "baca-penegakan-hukum", kunci: "penegakanHukum", n: 4, pertama: "N-RB4-01", menunggu: ["N-RB4-04", "N-RB4-05"] },
];

/** Memaksa semua naskah Ruang Baca (dan penutupnya) berstatus disetujui. */
async function setujuiNaskah(page) {
  for (const nama of ["ruang-baca", ...BAGIAN.map((b) => b.naskah)]) {
    await ubahData(page, `percakapan/${nama}`, (n) => {
      semuaStatus("disetujui")(n);
      if (n.penutup) n.penutup.status = "disetujui";
      return n;
    });
  }
}

/** Mencatat peringatan dan galat konsol. */
function pantauKonsol(page) {
  const pesan = [];
  page.on("console", (m) => {
    if (m.type() === "warning" || m.type() === "error") pesan.push(`${m.type()}: ${m.text()}`);
  });
  page.on("pageerror", (g) => pesan.push(`pageerror: ${g}`));
  return pesan;
}

/** Menjawab kartu aktif dengan pilihan pertama (atau mencentang semua dan mengisi kolom), lalu menunggu tanggapan. */
async function jawabAktif(page) {
  const aktif = page.locator('nw-tanya[data-keadaan="aktif"]').last();
  const tombol = aktif.locator(".tombol-pilihan:not([aria-disabled])").first();
  const centang = aktif.locator('input[type="checkbox"]');
  const kolom = aktif.locator("textarea");
  if (await centang.count()) {
    const n = await centang.count();
    for (let i = 0; i < n - 1; i++) await centang.nth(i).check();
    await aktif.getByRole("button", { name: "Kirim jawaban" }).click();
  } else if (await kolom.count()) {
    for (let i = 0; i < (await kolom.count()); i++) await kolom.nth(i).fill(`Jawaban ${i + 1}`);
    await aktif.getByRole("button", { name: "Kirim jawaban" }).click();
  } else {
    await tombol.click();
  }
  await tungguTanggapan(page);
  await page.evaluate(() => document.activeElement?.blur());
}

/** Menjawab semua kartu sampai kalimat penutup bagian tampil. Kartu yang menunggu kegiatan (NW-07) dilanjutkan
    dengan memainkan kegiatannya; tombol Lanjut kartu yang ditaruh di bawah peta ditekan. */
async function selesaikanBagian(page) {
  for (let i = 0; i < 20; i++) {
    if (await page.locator("[data-penutup-percakapan] .gelembung").count()) return;
    const kontrol = page.locator('nw-tanya[data-keadaan="aktif"] :is(.tombol-pilihan, input, textarea), [data-tombol-kartu] button');
    try {
      await kontrol.first().waitFor({ timeout: 2500 });
    } catch {
      if (await page.locator("nw-pasangan .ps-kartu").first().isVisible()) await mainkanPasangan(page);
      else if (await page.locator("nw-siapa .sm-pilihan").first().isVisible()) await mainkanSiapa(page);
      else throw new Error("tidak ada kartu atau kegiatan yang bisa dijawab");
      continue;
    }
    if (await page.locator("[data-tombol-kartu] button").count()) {
      await page.locator("[data-tombol-kartu] button").click();
      await page.locator('nw-tanya[data-keadaan="aktif"] .tombol-pilihan').first().waitFor();
      continue;
    }
    await jawabAktif(page);
  }
  throw new Error("kalimat penutup tidak muncul");
}

test.describe("Ruang Baca", () => {
  test.beforeEach(async ({ page }) => {
    await setujuiNaskah(page);
  });

  test("UJ-D1: kartu berisi pertanyaan terlihat di layar pertama (hub dan empat bagian)", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    for (const [berkas, id] of [["ruang-baca.html", "N-RBH-01"], ...BAGIAN.map((b) => [b.berkas, b.pertama])]) {
      await page.goto(berkas);
      const el = await tungguKartu(page, id);
      await expect(el.locator(".gelembung-nara").first(), berkas).toBeInViewport({ ratio: 1 });
      await expect(el.locator(".tombol-pilihan").first(), berkas).toBeInViewport({ ratio: 1 });
      expect(await page.locator(":popover-open").count(), berkas).toBe(0);
    }
  });

  test("UJ-D3: butir a–d tersembunyi lalu rb1-p0 dan rb1-pa terbuka setelah N-RB1-01 @lintas", async ({ page }) => {
    await page.goto("baca-permasalahan.html");
    const el = await tungguKartu(page, "N-RB1-01");
    for (const id of ["rb1-p0", "rb1-pa", "rb1-pb", "rb1-pc", "rb1-pd"]) await expect(page.locator(`[data-potongan="${id}"]`)).toBeHidden();
    await el.locator(".tombol-pilihan").first().click();
    await tungguTanggapan(page);
    await expect(page.locator('[data-potongan="rb1-p0"]')).toBeVisible();
    await expect(page.locator('[data-potongan="rb1-pa"]')).toBeVisible();
    await expect(page.locator('[data-potongan="rb1-pb"]')).toBeHidden();
    expect(await page.evaluate(() => document.activeElement?.closest("nw-tanya")?.getAttribute("kartu"))).toBe("N-RB1-01");
  });

  test("UJ-D4: Tampilkan semua teks membuka semua potongan, kartu tetap bisa dijawab", async ({ page }) => {
    await page.goto("baca-upaya.html");
    const el = await tungguKartu(page, "N-RB2-01");
    await page.getByRole("button", { name: "Tampilkan semua teks" }).click();
    expect(await page.locator("[data-potongan][hidden]").count()).toBe(0);
    expect(await page.evaluate(() => document.activeElement?.dataset.potongan)).toBe("rb2-p1a");
    await expect(page.getByRole("button", { name: "Tampilkan semua teks" })).toHaveCount(0);
    await el.locator(".tombol-pilihan").first().click();
    await tungguTanggapan(page);
    await expect(el).toContainText("Tepat!");
  });

  test("UJ-D4: tautan baca-ham.html#peta-pasal membuka semua teks dan Peta Pasal 17 kotak terlihat @lintas", async ({ page }) => {
    await page.goto("baca-ham.html#peta-pasal");
    await tungguKartu(page, "N-RB3-01");
    expect(await page.locator("[data-potongan][hidden]").count()).toBe(0);
    await expect(page.locator("#peta-pasal .kotak-pasal")).toHaveCount(17);
    await expect(page.locator("#peta-pasal .kotak-pasal").first()).toBeVisible();
    await expect(page.locator("#peta-pasal table")).toHaveCount(0);
    await expect(page.locator("#judul-peta-pasal")).toBeVisible();
  });

  test("UJ-D5: N-RB1-05 menyebut tebakan 400; tanpa data memakai cadangan", async ({ page }) => {
    const sebelum = { percakapan: { selesai: ["N-RB1-01", "N-RB1-02", "N-RB1-03", "N-RB1-04"] } };
    await isiPenyimpanan(page, { ...sebelum, amati: { tebakan2025: 400 } });
    await page.goto("baca-permasalahan.html");
    const el = await tungguKartu(page, "N-RB1-05");
    await el.locator(".tombol-pilihan").first().click();
    await tungguTanggapan(page);
    await expect(el).toContainText("Di stasiun Amati, kamu menebak 400 kasus untuk 2025.");
    await gantiPenyimpanan(page, sebelum);
    const el2 = await tungguKartu(page, "N-RB1-05");
    await el2.locator(".tombol-pilihan").first().click();
    await tungguTanggapan(page);
    await expect(el2).toContainText("Kotak berikut memuat data yang juga ada di stasiun Amati.");
    expect(await page.locator("main").innerText()).not.toMatch(/[{}]/);
  });

  for (const b of BAGIAN) {
    test(`alur penuh ${b.berkas}: kartu kegiatan NW-07 tampil, kalimat penutup, kunjungan ulang`, async ({ page }) => {
      const konsol = pantauKonsol(page);
      await page.goto(b.berkas);
      await tungguKartu(page, b.pertama);
      await selesaikanBagian(page);
      await expect(page.locator("[data-penutup-percakapan]")).toContainText(`Bagian ${b.n} selesai! Ketuk Tandai sudah dibaca, lalu lanjut ke bagian berikutnya.`);
      for (const id of b.menunggu) {
        await expect(page.locator(`nw-tanya[kartu="${id}"]`)).not.toHaveAttribute("data-nanti");
        expect(await page.locator(`nw-tanya[kartu="${id}"]`).evaluate((e) => e.childElementCount)).toBeGreaterThan(0);
      }
      expect(await page.locator("[data-potongan][hidden]").count()).toBe(0);
      await expect(page.getByRole("button", { name: "Ulangi percakapan" })).toBeVisible();
      expect(await page.locator("main").innerText()).not.toMatch(/[{}]/);
      expect(konsol).toEqual([]);
      // kunjungan ulang: semua teks terbuka, penutup dan Ulangi tetap ada
      await page.reload();
      await expect(page.locator("[data-penutup-percakapan] .gelembung")).toBeVisible();
      expect(await page.locator("[data-potongan][hidden]").count()).toBe(0);
      await expect(page.getByRole("button", { name: "Ulangi percakapan" })).toBeVisible();
    });
  }

  test("UJ-D8: kartu Bagian 2 dijawab dengan keyboard saja; fokus tidak hilang @lintas", async ({ page, browserName }) => {
    const tab = tombolTab(browserName);
    await page.goto("baca-upaya.html");
    await tungguKartu(page, "N-RB2-01");
    const tabKe = async (cek, arg, mundur = false) => {
      for (let i = 0; i < 200; i++) {
        await page.keyboard.press(mundur ? tab.replace("Tab", "Shift+Tab") : tab);
        if (await page.evaluate(cek, arg)) return;
      }
      throw new Error("fokus tidak sampai");
    };
    for (let k = 0; k < 3; k++) {
      await tabKe(() => document.activeElement?.matches('nw-tanya[data-keadaan="aktif"] .tombol-pilihan'));
      await page.keyboard.press("Enter");
      await tungguTanggapan(page);
    }
    // N-RB2-04: dua kolom isian, lalu pertanyaan lanjutan
    await tabKe(() => document.activeElement?.matches('nw-tanya[kartu="N-RB2-04"] textarea'));
    await page.keyboard.type("Belajar di kelas");
    await tabKe(() => document.activeElement?.matches('nw-tanya[kartu="N-RB2-04"] textarea') && document.activeElement.value === "");
    await page.keyboard.type("Menghormati guru");
    await tabKe(() => document.activeElement?.textContent === "Kirim jawaban");
    await page.keyboard.press("Enter");
    await tungguTanggapan(page);
    await expect(page.locator('nw-tanya[kartu="N-RB2-04"]')).toContainText('Hakmu: "Belajar di kelas"');
    await tabKe(() => document.activeElement?.matches('nw-tanya[kartu="N-RB2-04"] .tombol-pilihan'));
    await page.keyboard.press("Enter");
    await tungguTanggapan(page);
    // NW-07: N-RB2-05 membuka Pasangan Seimbang dan menunggu sampai selesai; kartu dimainkan dengan Tab dan Enter.
    await tabKe(() => document.activeElement?.matches('nw-tanya[kartu="N-RB2-05"] .tombol-pilihan'));
    await page.keyboard.press("Enter");
    await tungguTanggapan(page);
    // Kolom Kewajiban berada sebelum kolom Hak (P4): dari kartu hak ke kartu kewajiban dengan Shift+Tab.
    // Setelah pasangan tepat, fokus sudah berada di kartu hak berikutnya, jadi diperiksa dulu sebelum menekan Tab.
    const diKartu = ([s, t]) => document.activeElement?.matches(`nw-pasangan .ps-kelompok-${s} .ps-kartu`) && document.activeElement.textContent.includes(t);
    for (const p of PASANGAN.pasangan) {
      for (const [sisi, teks] of [["hak", p.hak], ["kewajiban", p.kewajiban]]) {
        if (!(await page.evaluate(diKartu, [sisi, teks]))) await tabKe(diKartu, [sisi, teks], sisi === "kewajiban");
        await page.keyboard.press("Enter");
      }
    }
    await expect(page.locator("nw-pasangan .ps-pasangan")).toHaveCount(PASANGAN.pasangan.length);
    await tabKe(() => document.activeElement?.matches('nw-tanya[kartu="N-RB2-06"] input[type="checkbox"]'));
    await page.keyboard.press("Space");
    await tabKe(() => document.activeElement?.closest('nw-tanya[kartu="N-RB2-06"]') && document.activeElement.textContent === "Kirim jawaban");
    await page.keyboard.press("Enter");
    await tungguTanggapan(page);
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(false);
    const pengumuman = await page.locator("#pengumuman").textContent();
    expect(pengumuman).not.toContain("Kamu sudah memahami");
    await expect(page.locator("[data-penutup-percakapan]")).toContainText("Bagian 2 selesai!");
  });

  test("UJ-D9: gerak berkurang tanpa indikator berpikir dan tanpa putaran lengan", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(() => {
      window.__berpikir = 0;
      new MutationObserver((d) => { for (const m of d) for (const n of m.addedNodes) if (n instanceof Element && n.classList.contains("berpikir")) window.__berpikir++; })
        .observe(document, { subtree: true, childList: true });
    });
    await page.goto("baca-ham.html");
    const el = await tungguKartu(page, "N-RB3-01");
    await el.getByRole("button", { name: "Ya, hanya di negara maju" }).click();
    await tungguTanggapan(page);
    expect(await page.evaluate(() => window.__berpikir)).toBe(0);
    await expect(el.locator(".tanya-avatar")).toHaveAttribute("pose", "miring");
    expect(await el.locator(".tanya-avatar").evaluate((n) => n.getAnimations({ subtree: true }).length)).toBe(0);
  });

  test("N-RBH-01 tampil setiap kunjungan, memakai ingatan, dan membuka bagian yang dipilih", async ({ page }) => {
    await page.goto("ruang-baca.html");
    let el = await tungguKartu(page, "N-RBH-01");
    await expect(el).toContainText("Ruang Baca punya empat bagian. Mau mulai dari mana?");
    await el.getByRole("button", { name: "Nanti saja" }).click();
    await tungguTanggapan(page);
    await expect(el).toContainText("Baik. Ruang Baca selalu terbuka saat kamu butuh.");
    await expect(page.getByRole("button", { name: "Ulangi percakapan" })).toHaveCount(0);
    await gantiPenyimpanan(page, { progres: { ruangBaca: { permasalahan: true, upaya: true } }, percakapan: { selesai: ["N-RBH-01"] } });
    el = await tungguKartu(page, "N-RBH-01");
    await expect(el).toContainText("Kamu sudah membaca 2 dari 4 bagian. Mau lanjut ke bagian mana?");
    await expect(page.locator("[data-ringkasan-baca]")).toHaveText("2 dari 4 bagian sudah dibaca");
    await el.getByRole("button", { name: "Upaya Menghormati Hak dan Kewajiban Warga Negara" }).click();
    await expect(page).toHaveURL(/baca-upaya\.html$/);
  });

  test("UJ-R2: istilah dibuka dengan Enter, ditutup dengan Esc, fokus kembali; juga ketuk dan Tutup @lintas", async ({ page }) => {
    await page.goto("baca-ham.html#isi");
    await tungguKartu(page, "N-RB3-01");
    const istilah = page.locator('button.istilah[data-istilah="ham"]');
    await expect(istilah).toHaveText("hak asasi manusia");
    await expect(istilah).toHaveAttribute("aria-expanded", "false");
    await istilah.focus();
    await page.keyboard.press("Enter");
    const def = page.locator("#definisi-ham");
    await expect(def).toBeVisible();
    await expect(istilah).toHaveAttribute("aria-expanded", "true");
    await expect.poll(() => page.evaluate(() => Boolean(document.activeElement?.closest(".definisi")))).toBe(true);
    await expect(def.locator(".definisi-judul")).toHaveText("hak asasi manusia (HAM)");
    await expect(def.getByRole("link", { name: "Lihat di Glosarium" })).toHaveAttribute("href", "glosarium.html#ham");
    await page.keyboard.press("Escape");
    await expect(def).toBeHidden();
    await expect(istilah).toBeFocused();
    await expect(istilah).toHaveAttribute("aria-expanded", "false");
    await istilah.click();
    await expect(def).toBeVisible();
    await def.getByRole("button", { name: "Tutup" }).click();
    await expect(def).toBeHidden();
    await expect(istilah).toBeFocused();
  });

  test("istilah bertitik: satu tombol per istilah, hanya kemunculan pertama, teks kalimat tidak berubah", async ({ page }) => {
    await page.goto("baca-permasalahan.html#isi");
    await page.locator("button.istilah").first().waitFor();
    const id = await page.locator("button.istilah").evaluateAll((d) => d.map((b) => b.dataset.istilah));
    expect(new Set(id).size).toBe(id.length);
    expect(await page.locator("span[data-istilah]").count()).toBe(0);
    await expect(page.locator("#masalah-b")).toContainText("Contohnya adalah tawuran antarpelajar, perundungan (bullying) di sekolah");
    await expect(page.locator('#masalah-b i[lang="en"]')).toHaveText("bullying");
  });

  test("UJ-R6: Tandai sudah dibaca di keempat bagian → lencana Penjelajah Pasal dan 4 dari 4 @lintas", async ({ page }) => {
    await ubahData(page, "lencana", (d) => { for (const l of d.lencana) l.status = "disetujui"; return d; });
    for (const b of BAGIAN) {
      await page.goto(b.berkas);
      const tombol = page.getByRole("button", { name: "Tandai sudah dibaca" });
      await tombol.click();
      const status = page.locator(".tandai-dibaca .status-dibaca");
      await expect(status).toHaveText("Sudah dibaca");
      await expect(status).toBeFocused();
      await expect(tombol).toHaveCount(0);
      await page.waitForLoadState("networkidle");
    }
    await expect.poll(async () => (await bacaPenyimpanan(page)).lencana ?? []).toContain("penjelajah-pasal");
    const data = await bacaPenyimpanan(page);
    expect(data.progres.ruangBaca).toEqual({ permasalahan: true, upaya: true, ham: true, penegakanHukum: true });
    await page.goto("ruang-baca.html");
    await expect(page.locator("[data-ringkasan-baca]")).toHaveText("4 dari 4 bagian sudah dibaca");
    await expect(page.locator(".hub-bagian .status-dibaca")).toHaveCount(4);
    await page.goto("index.html#materi");
    await expect(page.locator("[data-ruang-baca]")).toContainText("4 dari 4 bagian sudah dibaca");
    await page.goto("baca-ham.html");
    await expect(page.locator(".tandai-dibaca .status-dibaca")).toHaveText("Sudah dibaca");
    await expect(page.getByRole("button", { name: "Tandai sudah dibaca" })).toHaveCount(0);
  });

  test("cetak: semua teks bacaan ikut, kartu dan tombol tidak; sesudahnya potongan tertutup lagi", async ({ page }) => {
    await page.goto("baca-permasalahan.html");
    await tungguKartu(page, "N-RB1-01");
    await page.emulateMedia({ media: "print" });
    await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
    expect(await page.locator("[data-potongan][hidden]").count()).toBe(0);
    await expect(page.locator("#masalah-d")).toBeVisible();
    await expect(page.locator('nw-tanya[kartu="N-RB1-01"]')).toBeHidden();
    await expect(page.locator(".tandai-dibaca")).toBeHidden();
    await expect(page.locator(".nav-bagian")).toBeHidden();
    await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
    await page.emulateMedia({ media: "screen" });
    await expect(page.locator('[data-potongan="rb1-pa"]')).toBeHidden();
  });
});

test.describe("tanpa JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("semua teks bacaan terbaca, tombol Tandai tidak tampil", async ({ page }) => {
    for (const b of BAGIAN) {
      await page.goto(b.berkas);
      for (const p of await page.locator("[data-potongan]").all()) {
        if (await p.evaluate((e) => e.textContent.trim() !== "")) await expect(p).toBeVisible();
      }
      await expect(page.locator("[data-tandai-dibaca]")).toBeHidden();
    }
  });
});
