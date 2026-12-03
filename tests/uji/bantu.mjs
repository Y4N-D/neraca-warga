/* Bantuan bersama untuk uji Playwright Neraca Warga. */

/**
 * Memantau galat konsol, galat skrip, permintaan gagal, pelanggaran CSP,
 * dan permintaan ke luar asal situs selama halaman dimuat.
 */
export function pantau(page) {
  const catatan = { konsol: [], skrip: [], gagal: [], lintasAsal: [], csp: [] };
  page.on("console", (pesan) => {
    if (pesan.type() === "error") catatan.konsol.push(pesan.text());
  });
  page.on("pageerror", (galat) => catatan.skrip.push(String(galat)));
  page.on("requestfailed", (req) => catatan.gagal.push(`${req.url()} (${req.failure()?.errorText})`));
  let asal = null;
  page.on("request", (req) => {
    const url = new URL(req.url());
    if (!url.protocol.startsWith("http")) return;
    if (asal === null && req.isNavigationRequest()) asal = url.origin;
    if (asal !== null && url.origin !== asal) catatan.lintasAsal.push(req.url());
  });
  page.on("response", (res) => {
    if (res.status() >= 400 && !res.request().isNavigationRequest()) catatan.gagal.push(`${res.url()} (${res.status()})`);
  });
  return catatan;
}

/** Mencatat pelanggaran CSP sejak awal halaman. */
export async function pasangPencatatCsp(page) {
  await page.addInitScript(() => {
    window.__pelanggaranCsp = [];
    document.addEventListener("securitypolicyviolation", (e) => {
      window.__pelanggaranCsp.push(`${e.violatedDirective} ${e.blockedURI}`);
    });
  });
}

/** Tab ke elemen berikutnya; WebKit memerlukan Alt+Tab untuk tautan. */
export function tombolTab(browserName) {
  return browserName === "webkit" ? "Alt+Tab" : "Tab";
}

/** Membuka menu laci lewat tombol Menu dan menunggu laci terbuka penuh. */
export async function bukaLaci(page) {
  await page.locator(".tombol-menu").click();
  await page.locator("#laci[open]").waitFor();
  await page.waitForFunction(() => document.querySelector(".tombol-menu")?.getAttribute("aria-expanded") === "true");
}

/** Menunggu laci tertutup. */
export async function tungguLaciTertutup(page) {
  await page.waitForFunction(() => !document.getElementById("laci")?.open);
}

export const WARNA = {
  kertasTerang: "rgb(251, 248, 243)",
  kertasGelap: "rgb(15, 23, 32)",
};
