// Uji progres, Beranda, lencana, notifikasi, hapus data, dan privasi (NW-04 S13.3).
// Status lencana dipaksa lewat page.route agar uji tidak bergantung pada status sungguhan.
import { test, expect } from "@playwright/test";
import {
  bukaLaci, ubahData, isiPenyimpanan, bacaPenyimpanan, pasangHalamanUji, tungguKartu, tungguTanggapan,
  KUNCI_SIMPAN, HALAMAN_UJI,
} from "./bantu.mjs";

const semuaLencana = (status) => (data) => {
  for (const l of data.lencana) l.status = status;
  return data;
};

/** Memancarkan nw:selesai dari elemen nw-hak-kewajiban tiruan (pemicu lencana Siap Belajar). */
async function selesaikanHakKewajiban(page) {
  await page.evaluate(() => {
    const el = document.createElement("nw-hak-kewajiban");
    document.querySelector("main").append(el);
    el.dispatchEvent(new CustomEvent("nw:selesai", { bubbles: true }));
  });
}

test("kunjungan stasiun menjadi Sedang dan terakhir; Ruang Baca tidak mengubah terakhir", async ({ page }) => {
  await page.goto("amati.html");
  await page.goto("baca-ham.html");
  const data = await bacaPenyimpanan(page);
  expect(data.progres.stasiun).toEqual({ amati: "sedang" });
  expect(data.progres.terakhir).toBe("amati.html");
  await page.goto("kasus-2.html");
  expect((await bacaPenyimpanan(page)).progres).toEqual({ stasiun: { amati: "sedang", selidiki: "sedang" }, terakhir: "kasus-2.html" });
});

test("Beranda: status stasiun, Lanjutkan di N-BER-02, Ruang Baca n dari 4; progres bertahan setelah muat ulang", async ({ page }) => {
  await isiPenyimpanan(page, {
    progres: { stasiun: { mulai: "selesai", amati: "sedang" }, terakhir: "kasus-1.html", ruangBaca: { permasalahan: true, ham: true } },
  });
  await page.goto("index.html#materi");
  const status = page.locator("article[data-stasiun] .status-stasiun");
  await expect(status).toHaveText(["Selesai", "Sedang", "Belum mulai", "Belum mulai", "Belum mulai", "Belum mulai"]);
  await expect(page.locator('[data-stasiun="mulai"] .status-stasiun')).toHaveAttribute("data-status", "selesai");
  // GT-01 S9: tombol Lanjutkan tidak ada lagi; N-BER-02 menawarkan stasiun terakhir
  const kembali = await tungguKartu(page, "N-BER-02");
  await expect(kembali).toContainText("Terakhir kamu berada di stasiun Selidiki.");
  await expect(kembali.getByRole("button", { name: "Lanjutkan: Selidiki" })).toBeVisible();
  await expect(page.locator("[data-tombol-utama]")).toHaveCount(0);
  await expect(page.locator(".progres-baca")).toContainText("2 dari 4 bagian sudah dibaca");
  await expect(page.locator(".progres-baca progress")).toHaveAttribute("aria-hidden", "true");

  await page.goto("amati.html");
  await page.goto("index.html#materi");
  const lanjutAmati = page.locator('nw-tanya[kartu="N-BER-02"]').getByRole("button", { name: "Lanjutkan: Amati" });
  await expect(lanjutAmati).toBeVisible();
  await page.reload();
  await expect(lanjutAmati).toBeVisible();
  await expect(status.nth(0)).toHaveText("Selesai");
});

test("lencana disetujui: notifikasi muncul dan daftar Beranda diperbarui @lintas", async ({ page }) => {
  await ubahData(page, "lencana", semuaLencana("disetujui"));
  await page.goto("index.html#materi");
  await expect(page.locator("#lencana")).toHaveCount(0);
  await selesaikanHakKewajiban(page);
  const notif = page.locator(".notifikasi");
  await expect(notif).toBeVisible();
  await expect(notif).toContainText("Lencana baru: Siap Belajar");
  await expect(notif).toContainText("Menyelesaikan permainan Hak atau Kewajiban?");
  await expect(page.locator("#pengumuman")).toContainText("Lencana baru: Siap Belajar");
  await expect(page.locator("#lencana")).toContainText("Siap Belajar");
  await expect(page.locator("#lencana h2")).toHaveText("Lencanamu");
  await notif.getByRole("button", { name: "Tutup" }).click();
  await expect(notif).toHaveCount(0);
  expect((await bacaPenyimpanan(page)).lencana).toEqual(["siap-belajar"]);
  await page.reload();
  await expect(page.locator("#lencana li")).toHaveCount(1);
});

test("lencana draf tetap tercatat tetapi tidak tampil tanpa pratinjau; tampil dengan pratinjau", async ({ page }) => {
  await ubahData(page, "lencana", semuaLencana("draf"));
  await page.goto("index.html#materi");
  await selesaikanHakKewajiban(page);
  await expect.poll(async () => (await bacaPenyimpanan(page))?.lencana).toEqual(["siap-belajar"]);
  await page.waitForTimeout(300);
  await expect(page.locator(".notifikasi")).toHaveCount(0);
  await expect(page.locator("#lencana")).toHaveCount(0);
  await page.goto("index.html?pratinjau=draf#materi");
  await expect(page.locator("#lencana")).toContainText("Siap Belajar");
});

test("notifikasi ditunda selama dialog terbuka", async ({ page }) => {
  await ubahData(page, "lencana", semuaLencana("disetujui"));
  await page.goto("index.html#materi");
  await page.locator("#privasi [data-hapus-data], .kotak-info [data-hapus-data]").first().click();
  await expect(page.locator("#dialog-hapus")).toBeVisible();
  await selesaikanHakKewajiban(page);
  await page.waitForTimeout(600);
  await expect(page.locator(".notifikasi")).toHaveCount(0);
  await page.locator("#dialog-hapus").getByRole("button", { name: "Batal" }).click();
  await expect(page.locator(".notifikasi")).toBeVisible();
  expect(await bacaPenyimpanan(page)).not.toBeNull();
});

for (const asal of ["Menu", "Beranda", "Tentang"]) {
  test(`UJ-G5: hapus data dari ${asal} @lintas`, async ({ page }) => {
    await isiPenyimpanan(page, { progres: { stasiun: { amati: "sedang" }, terakhir: "amati.html" }, lencana: ["siap-belajar"] });
    if (asal === "Menu") {
      await page.goto("amati.html");
      await bukaLaci(page);
      await page.locator("#laci [data-hapus-data]").click();
    } else if (asal === "Beranda") {
      await page.goto("index.html#materi");
      await page.locator("main [data-hapus-data]").click();
    } else {
      await page.goto("tentang.html");
      await page.locator("main [data-hapus-data]").click();
    }
    const dialog = page.locator("#dialog-hapus");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Batal" })).toBeFocused();
    await dialog.getByRole("button", { name: "Hapus data" }).click();
    await expect(page.locator('.pita[data-pita="dihapus"]')).toHaveText("Data di perangkat ini sudah dihapus.");
    expect(page.url()).not.toContain("dihapus=");
    expect(await page.evaluate((k) => localStorage.getItem(k), KUNCI_SIMPAN)).toBeNull();
    await page.goto("index.html#materi");
    // GT-01: Beranda kembali menyapa dengan N-BER-01 (06 UJ-G5), bukan tombol Mulai Belajar
    await tungguKartu(page, "N-BER-01");
    await expect(page.locator('nw-tanya[kartu="N-BER-02"] .gelembung')).toHaveCount(0);
  });
}

test("Batal tidak menghapus apa pun; Esc menutup dialog", async ({ page }) => {
  await isiPenyimpanan(page, { progres: { stasiun: { amati: "sedang" }, terakhir: "amati.html" } });
  await page.goto("index.html#materi");
  const tombol = page.locator("main [data-hapus-data]");
  await tombol.click();
  await page.keyboard.press("Escape");
  await expect(page.locator("#dialog-hapus")).toBeHidden();
  await expect(tombol).toBeFocused();
  await tombol.click();
  await page.locator("#dialog-hapus").getByRole("button", { name: "Batal" }).click();
  expect((await bacaPenyimpanan(page)).progres.terakhir).toBe("amati.html");
});

test("localStorage diblokir: pita sekali, kartu tetap bisa dijawab", async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new DOMException("diblokir", "SecurityError"); };
  });
  await pasangHalamanUji(page);
  await page.goto(HALAMAN_UJI);
  const el = await tungguKartu(page, "C-01");
  await el.getByRole("button", { name: "Muncul pertikaian dan konflik" }).click();
  await tungguTanggapan(page);
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  const pita = page.locator('.pita[data-pita="penyimpanan"]');
  await expect(pita).toHaveText("Jawaban tidak dapat disimpan di perangkat ini. Salin jawabanmu agar tidak hilang.");
  const c2 = await tungguKartu(page, "C-02");
  await c2.getByRole("button", { name: "Senang" }).click();
  await tungguTanggapan(page);
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await expect(pita).toHaveCount(1);
});

test("UJ-V2, UJ-V4: tanpa cookie; percakapan hanya berisi daftar selesai dan variabel terizinkan; tanpa nama", async ({ page }) => {
  await pasangHalamanUji(page);
  await page.goto(`${HALAMAN_UJI}?pratinjau=draf`);
  const jawab = async (id, nama) => {
    const el = await tungguKartu(page, id);
    await el.getByRole("button", { name: nama, exact: true }).click();
    await tungguTanggapan(page);
    return el;
  };
  await jawab("C-01", "Muncul pertikaian dan konflik");
  await jawab("C-02", "Senang");
  await jawab("C-02", "Belum pernah");
  await jawab("C-03", "Hak atas lingkungan hidup yang baik dan sehat");
  const c4 = await tungguKartu(page, "C-04");
  await c4.getByRole("checkbox", { name: "Hak atas rasa aman" }).check();
  await c4.getByRole("button", { name: "Kirim jawaban" }).click();
  await tungguTanggapan(page);
  await c4.locator("textarea").fill("Namaku Budi");
  await c4.getByRole("button", { name: "Kirim jawaban" }).click();
  await tungguTanggapan(page);
  await c4.getByRole("slider").fill("500");
  await c4.getByRole("button", { name: "Kirim jawaban" }).click();
  await tungguTanggapan(page);
  await page.getByRole("button", { name: "Selesaikan tugas contoh" }).click();
  await page.locator('nw-tanya[kartu="C-05"]').getByRole("button", { name: "Lanjut" }).click();
  await jawab("C-06", "Lanjut saja");
  await jawab("C-07", "Neracanya jadi miring");

  expect(await page.evaluate(() => document.cookie)).toBe("");
  const data = await bacaPenyimpanan(page);
  expect(Object.keys(data.percakapan)).toEqual(["selesai"]);
  expect(data.percakapan.selesai).toEqual(["C-01", "C-02", "C-03", "C-04", "C-05", "C-06", "C-07"]);
  const teks = JSON.stringify(data);
  expect(teks).not.toContain("Budi");
  expect(teks).not.toMatch(/"nama"/);
  // progres.peristiwa mencatat nw:selesai dari elemen tiruan <nw-contoh-tunggu>; tidak ada jawaban di luar percakapan
  expect(Object.keys(data).sort()).toEqual(["pengaturan", "percakapan", "progres", "versi"]);
  expect(Object.keys(data.progres)).toEqual(["peristiwa"]);
});
