// Konfigurasi Playwright Neraca Warga (docs/spek/NW-01.md S11.5).
// - Lokal dan CI: server uji meniru GitHub Pages di /neraca-warga/.
// - ALAMAT_SITUS diisi: menguji situs yang sudah terbit (proyek "terbit").
// - CI: Firefox dan WebKit menjalankan uji bertanda @lintas.
import { defineConfig, devices } from "@playwright/test";

const ALAMAT_SITUS = process.env.ALAMAT_SITUS;
const DI_CI = Boolean(process.env.CI);
const PORT = 4173;

const proyek = ALAMAT_SITUS
  ? [{ name: "terbit", use: { ...devices["Desktop Chrome"] }, grep: /@terbit/ }]
  : [
      { name: "chromium", use: { ...devices["Desktop Chrome"] }, grepInvert: /@terbit/ },
      ...(DI_CI
        ? [
            { name: "firefox", use: { ...devices["Desktop Firefox"] }, grep: /@lintas/ },
            { name: "webkit", use: { ...devices["Desktop Safari"] }, grep: /@lintas/ },
          ]
        : []),
    ];

export default defineConfig({
  testDir: "tests/uji",
  fullyParallel: true,
  forbidOnly: DI_CI,
  retries: DI_CI ? 1 : 0,
  workers: DI_CI ? 2 : undefined,
  timeout: 30_000,
  reporter: DI_CI ? [["list"], ["html", { open: "never" }]] : [["list"]],
  use: {
    baseURL: ALAMAT_SITUS ?? `http://localhost:${PORT}/neraca-warga/`,
    locale: "id-ID",
    trace: DI_CI ? "retain-on-failure" : "off",
  },
  projects: proyek,
  webServer: ALAMAT_SITUS
    ? undefined
    : {
        command: `node tests/server-uji.mjs ${PORT}`,
        url: `http://localhost:${PORT}/neraca-warga/`,
        reuseExistingServer: !DI_CI,
        stdout: "ignore",
        stderr: "pipe",
      },
});
