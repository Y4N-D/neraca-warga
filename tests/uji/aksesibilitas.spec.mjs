// AU-06 · axe di semua halaman, tema terang dan gelap, laci tertutup dan terbuka.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { HALAMAN } from "../halaman.mjs";
import { bukaLaci } from "./bantu.mjs";

const TAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

async function periksa(page, testInfo, label) {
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
      await periksa(page, testInfo, `${h.berkas} ${tema}`);
    });
  }

  for (const berkas of ["index.html", "amati.html"]) {
    test(`axe ${berkas} tema ${tema} dengan laci terbuka`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.emulateMedia({ colorScheme: tema });
      await page.goto(berkas);
      await bukaLaci(page);
      await periksa(page, testInfo, `${berkas} ${tema} laci`);
    });
  }
}
