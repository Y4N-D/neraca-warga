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

/* ------------------------------ NW-04: percakapan, progres, lencana ------------------------------ */

const CONTOH = new URL("./contoh/", import.meta.url);
export const KUNCI_SIMPAN = "neraca-warga:v1";
export const HALAMAN_UJI = "contoh-percakapan.html";

/**
 * Menyajikan halaman uji percakapan (S13.2) beserta naskah dan modulnya lewat page.route.
 * ubahNaskah(naskah) boleh mengubah salinan naskah sebelum disajikan.
 */
export async function pasangHalamanUji(page, { ubahNaskah } = {}) {
  const { readFile } = await import("node:fs/promises");
  const html = await readFile(new URL("contoh-percakapan.html", CONTOH), "utf8");
  const modul = await readFile(new URL("contoh-uji.js", CONTOH), "utf8");
  const naskah = JSON.parse(await readFile(new URL("contoh-uji.json", CONTOH), "utf8"));
  if (ubahNaskah) ubahNaskah(naskah);
  await page.route(/\/neraca-warga\/contoh-percakapan\.html(\?.*)?(#.*)?$/, (r) =>
    r.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: html }));
  await page.route(/\/assets\/js\/halaman\/contoh-uji\.js$/, (r) =>
    r.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: modul }));
  await page.route(/\/assets\/data\/percakapan\/contoh-uji\.json$/, (r) =>
    r.fulfill({ status: 200, contentType: "application/json; charset=utf-8", body: JSON.stringify(naskah) }));
}

/**
 * Menyajikan salinan berkas data sungguhan yang diubah (misalnya status naskah atau lencana dipaksa).
 * Berkas di assets/data/ tidak pernah ditulis.
 */
export async function ubahData(page, nama, ubah) {
  await page.route(new RegExp(`/assets/data/${nama.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}\\.json$`), async (r) => {
    try {
      const jawaban = await r.fetch();
      const data = await jawaban.json();
      const hasil = ubah(data) ?? data;
      await r.fulfill({ response: jawaban, body: JSON.stringify(hasil) });
    } catch {
      // Halaman sudah berpindah sebelum permintaan selesai (NW-05, WebKit): permintaan lama diabaikan.
    }
  });
}

/** Status semua kartu naskah menjadi status yang diminta. */
export function semuaStatus(status) {
  return (naskah) => {
    for (const k of naskah.kartu) k.status = status;
    return naskah;
  };
}

/** Mengisi localStorage sekali sebelum halaman pertama dimuat (tidak diulang saat muat ulang). */
export async function isiPenyimpanan(page, data) {
  await page.addInitScript(([kunci, teks]) => {
    if (sessionStorage.getItem("__terisi")) return;
    sessionStorage.setItem("__terisi", "1");
    localStorage.setItem(kunci, teks);
  }, [KUNCI_SIMPAN, JSON.stringify({ versi: 1, pengaturan: { tema: "otomatis" }, ...data })]);
}

/** Menuntaskan penulisan tertunda lalu membaca isi penyimpanan. */
export async function bacaPenyimpanan(page) {
  return page.evaluate((kunci) => {
    window.dispatchEvent(new Event("pagehide"));
    const teks = localStorage.getItem(kunci);
    return teks === null ? null : JSON.parse(teks);
  }, KUNCI_SIMPAN);
}

/**
 * Halaman depan (GT-01): menunggu kerumunan tersusun lalu menekan Jeda gerakan, agar keadaan stabil saat diukur.
 * Saat gerak dikurangi tombolnya tersembunyi dan tidak ada yang bergerak, jadi tidak ada yang perlu dijeda.
 */
export async function jedaHalamanDepan(page) {
  await page.locator(".panggung .kerumunan").waitFor({ state: "attached" });
  const tombol = page.locator("[data-tombol-gerak]");
  if (await tombol.isHidden()) return;
  await tombol.click();
  await page.waitForFunction(() => document.querySelector(".sambut")?.hasAttribute("data-diam"));
}

/** Menunggu kartu <nw-tanya> siap (ada isi dan keadaan aktif atau ringkas). */
export async function tungguKartu(page, id) {
  const el = page.locator(`nw-tanya[kartu="${id}"]`);
  await el.locator(".gelembung").first().waitFor();
  return el;
}

/** Menunggu tanggapan selesai tampil: kontrol hilang dan fokus berada di gelembung Nara. */
export async function tungguTanggapan(page) {
  await page.waitForFunction(() => document.activeElement?.classList.contains("gelembung-nara"));
}

/** Menuntaskan penulisan tertunda, mengganti isi penyimpanan, lalu memuat ulang halaman. */
export async function gantiPenyimpanan(page, data) {
  await page.evaluate(([kunci, teks]) => {
    window.dispatchEvent(new Event("pagehide"));
    localStorage.setItem(kunci, teks);
  }, [KUNCI_SIMPAN, JSON.stringify({ versi: 1, pengaturan: { tema: "otomatis" }, ...data })]);
  await page.reload();
}
