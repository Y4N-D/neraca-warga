// Pembantu uji kegiatan Ruang Baca (docs/spek/NW-07.md S9): memainkan Pasangan Seimbang dan Siapa yang Menangani?
import { readFileSync } from "node:fs";
import { expect } from "@playwright/test";

const data = (nama) => JSON.parse(readFileSync(new URL(`../../assets/data/${nama}.json`, import.meta.url), "utf8"));
export const PASANGAN = data("pasangan");
export const SKENARIO = data("skenario");
export const PASAL = data("pasal");

/** Kartu pasangan berdasarkan teksnya (bukan urutan, karena kewajiban diacak). */
export function kartuPasangan(page, sisi, teks) {
  return page.locator(`nw-pasangan .ps-kelompok-${sisi} .ps-kartu`).filter({ hasText: teks }).first();
}

/** Memainkan Pasangan Seimbang sampai selesai dengan pasangan yang tepat. */
export async function mainkanPasangan(page) {
  await expect(page.locator("nw-pasangan .ps-kartu").first()).toBeVisible();
  for (const p of PASANGAN.pasangan) {
    if ((await page.locator(`nw-pasangan .ps-pasangan`).filter({ hasText: p.hak }).count()) > 0) continue;
    const terpilih = page.locator('nw-pasangan .ps-kartu[aria-pressed="true"]');
    if (await terpilih.count()) await terpilih.click();
    await kartuPasangan(page, "hak", p.hak).click();
    await kartuPasangan(page, "kewajiban", p.kewajiban).click();
  }
  await expect(page.locator("nw-pasangan .ps-pasangan")).toHaveCount(PASANGAN.pasangan.length);
}

/** Jawaban tepat untuk teks situasi yang tampil. */
export function jawabanSituasi(teks) {
  return SKENARIO.situasi.find((s) => s.teks === teks)?.jawaban;
}

/**
 * Memainkan Siapa yang Menangani? sampai hasil. `keliru` berisi indeks situasi (0–9) yang sengaja dijawab keliru.
 * Mengembalikan jumlah jawaban tepat.
 */
export async function mainkanSiapa(page, { keliru = [] } = {}) {
  let benar = 0;
  for (let i = 0; i < 10; i++) {
    const teks = (await page.locator("nw-siapa .sm-situasi").textContent()).trim();
    const tepat = jawabanSituasi(teks);
    const tombol = page.locator("nw-siapa .sm-pilihan");
    if (await page.locator("nw-siapa .umpan-kegiatan").isVisible()) {
      // situasi ini sudah dijawab sebelum fungsi dipanggil
      if (await page.locator("nw-siapa .sm-pilihan.dipilih.jawaban-tepat").count()) benar++;
    } else if (keliru.includes(i)) {
      await tombol.filter({ hasNotText: tepat }).first().click();
    } else {
      await tombol.filter({ hasText: new RegExp(`^${tepat}$`) }).click();
      benar++;
    }
    await page.locator("nw-siapa .sm-lanjut").click();
  }
  await expect(page.locator("nw-siapa .sm-hasil")).toBeVisible();
  return benar;
}
