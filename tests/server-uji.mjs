/* Server statis untuk uji. Meniru GitHub Pages pada subjalur /neraca-warga/:
   - /neraca-warga dialihkan ke /neraca-warga/
   - alamat folder melayani index.html
   - alamat yang tidak ada di bawah /neraca-warga/ dijawab 404.html dengan status 404
   - alamat di luar /neraca-warga/ dijawab 404 polos
   Tanpa dependensi. Dipakai playwright.config.mjs (webServer). */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const AKAR = resolve(fileURLToPath(new URL("..", import.meta.url)));
const AWALAN = "/neraca-warga/";
const PORT = Number(process.env.PORT_UJI ?? process.argv[2] ?? 4173);
const TERLARANG = new Set(["node_modules", ".git", "tests", "test-results", "playwright-report", ".github"]);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

async function berkasAda(jalur) {
  try {
    return (await stat(jalur)).isFile();
  } catch {
    return false;
  }
}

async function kirim(res, status, jalur) {
  const isi = await readFile(jalur);
  res.writeHead(status, {
    "Content-Type": MIME[extname(jalur)] ?? "application/octet-stream",
    "Cache-Control": "no-store",
  });
  res.end(isi);
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    let jalur = decodeURIComponent(url.pathname);

    if (jalur === "/neraca-warga") {
      res.writeHead(301, { Location: AWALAN });
      res.end();
      return;
    }
    if (!jalur.startsWith(AWALAN)) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404");
      return;
    }

    let relatif = jalur.slice(AWALAN.length);
    if (relatif === "" || relatif.endsWith("/")) relatif += "index.html";
    const bagian = normalize(relatif).split(sep);
    const dilarang = bagian.some((b) => b === ".." || TERLARANG.has(b));
    const lengkap = resolve(AKAR, ...bagian);

    if (!dilarang && lengkap.startsWith(AKAR + sep) && (await berkasAda(lengkap))) {
      await kirim(res, 200, lengkap);
      return;
    }
    // Folder tanpa garis miring di akhir: GitHub Pages mengalihkan ke versi bergaris miring.
    if (!dilarang && (await berkasAda(join(lengkap, "index.html")))) {
      res.writeHead(301, { Location: `${jalur}/` });
      res.end();
      return;
    }
    await kirim(res, 404, join(AKAR, "404.html"));
  } catch (galat) {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(String(galat));
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Server uji: http://localhost:${PORT}${AWALAN}`);
});
