# Spesifikasi Teknis — Neraca Warga

## 1. Ringkasan arsitektur

Neraca Warga adalah **situs statis multi-halaman (MPA)** yang ditulis dengan HTML, CSS, dan JavaScript murni (*vanilla*), tanpa *build step* dan tanpa *framework*. Teks bacaan ditulis langsung di HTML. Data terstruktur (soal, permainan, pasal, glosarium, **naskah percakapan Nara**) disimpan sebagai berkas JSON dan dirender oleh *custom elements*. Percakapan dua arah dijalankan satu mesin percakapan yang membaca naskah per halaman. Progres siswa disimpan di `localStorage` perangkat. *Service worker* membuat situs bisa dipakai luring. Situs di-*hosting* gratis di GitHub Pages.

```mermaid
flowchart TB
  subgraph P["Perangkat siswa atau guru"]
    H["Halaman HTML"] --> C["CSS utama + cetak"]
    H --> J["app.js + modul halaman"]
    J --> K["Custom elements nw-*"]
    K --> D[("JSON di assets/data")]
    J --> PC["Mesin percakapan percakapan.js"]
    PC --> K
    PC --> DP[("Naskah percakapan/*.json")]
    J --> S[("localStorage neraca-warga:v1")]
    SW["Service worker sw.js"] --> CA[("Cache Storage")]
  end
  GP["GitHub Pages"] -->|"HTTPS, kunjungan pertama"| SW
  K -.->|"hanya setelah klik"| YT["youtube-nocookie.com"]
```

## 2. Keputusan arsitektur (ADR)

| ID | Keputusan | Alasan | Konsekuensi |
| --- | --- | --- | --- |
| ADR-01 | HTML/CSS/JS murni, tanpa *framework*, tanpa *build* | Ringan untuk HP kelas bawah; dapat dipelihara agen tanpa memaksa YAN menjalankan perintah; panduan MWG berbasis *vanilla* | Kepala/kaki halaman diduplikasi di setiap HTML; konsistensinya dijaga skrip pemeriksa di CI |
| ADR-02 | MPA (satu berkas HTML per halaman) | Setiap halaman bisa dibuka dan di-*cache* sendiri; transisi antarhalaman memakai *cross-document view transitions*; *bfcache* bekerja | Status antarhalaman lewat `localStorage` |
| ADR-03 | Teks bacaan di HTML, data terstruktur di JSON | Teks terbaca tanpa JS, LCP cepat, mudah dicetak; data permainan/kuis cukup satu sumber | Widget memerlukan JS; tersedia pesan cadangan |
| ADR-04 | *Custom elements* (*light DOM*, awalan `nw-`) untuk widget | Siklus hidup jelas (`connectedCallback`/`disconnectedCallback`), dapat dipakai ulang, gaya global tetap berlaku | Kontrol di dalamnya tetap elemen asli (`button`, `input`) agar aksesibel |
| ADR-05 | `localStorage` dengan satu kunci berversi; tanpa data pribadi | Tanpa server; hak privasi siswa | Data hilang bila dihapus; tidak sinkron antarperangkat (memang disengaja) |
| ADR-06 | Service worker buatan sendiri (tanpa Workbox) | Tanpa *build*; logika kecil | Daftar *precache* harus diperbarui; diperiksa CI |
| ADR-07 | GitHub Pages di subjalur `/neraca-warga/` | Gratis; terhubung dengan alur GitHub Desktop YAN | **Semua URL relatif** (tanpa `/` di depan); tidak bisa mengatur *header* HTTP, sehingga CSP dipasang lewat `<meta>` |
| ADR-08 | Fitur inti hanya fitur *Baseline Widely available*; fitur lebih baru sebagai peningkatan progresif | Gawai siswa beragam | Ada tabel cadangan (§11); polifil hanya untuk Popover, di-*vendor* lokal dan dimuat bersyarat |
| ADR-09 | Percakapan dua arah berbasis data: naskah JSON per halaman dijalankan satu mesin (`inti/percakapan.js`) dengan elemen `<nw-tanya>` dan `<nw-nara>`; logika pemeriksaan LKPD berupa fungsi bernama, teksnya tetap di naskah; tanpa AI dan tanpa teks buatan mesin | Ucapan Nara dapat diperiksa YAN (02 §15) dan diuji otomatis; perilaku sama di semua halaman; menambah kartu tidak perlu menulis kode baru | Setiap perubahan naskah lewat JSON; pemeriksa naskah di CI (AU-11, AU-12); halaman tetap utuh tanpa JS |

## 3. Struktur repositori

```text
neraca-warga/
├─ index.html  mulai.html  amati.html  selidiki.html
├─ kasus-1.html  kasus-2.html  kasus-3.html  kasus-4.html
├─ uji.html  renungkan.html  berkarya.html
├─ ruang-baca.html  baca-permasalahan.html  baca-upaya.html  baca-ham.html  baca-penegakan-hukum.html
├─ glosarium.html  guru.html  guru-penilaian.html  tentang.html  offline.html  404.html
├─ manifest.webmanifest
├─ sw.js                       ← di akar agar cakupannya seluruh situs
├─ .nojekyll                   ← matikan pemrosesan Jekyll di GitHub Pages
├─ assets/
│  ├─ css/   utama.css  stasiun.css  baca.css  guru.css  cetak.css
│  ├─ js/
│  │  ├─ tema-awal.js          ← skrip klasik kecil, memasang tema sebelum render
│  │  ├─ app.js                ← modul global setiap halaman
│  │  ├─ versi.js              ← export const VERSI = "0.1.0"
│  │  ├─ inti/   penyimpanan.js  pengumuman.js  gerak.js  data.js  progres.js  polifil.js  istilah.js  baca.js
│  │  │          percakapan.js  isian.js  teks.js  periksa-lkpd.js
│  │  ├─ komponen/   nw-*.js   (lihat §6.2)
│  │  └─ halaman/    beranda.js  sambut.js  mulai.js  amati.js  …  (satu per halaman yang butuh widget;
│  │                 sambut.js dimuat beranda.js hanya di halaman depan, GT-01)
│  ├─ data/  *.json            (lihat §7)
│  │  └─ percakapan/  beranda.json  mulai.json  amati.json  ruang-baca.json  baca-*.json
│  │                  selidiki.json  lkpd.json  uji.json  renungkan.json  berkarya.json
│  ├─ font/  plus-jakarta-sans-var-latin.woff2  OFL.txt  league-spartan-judul-latin.woff2  OFL-league-spartan.txt
│  ├─ ikon/  sprite.svg  favicon.svg  ikon-192.png  ikon-512.png  ikon-maskable-512.png  apple-touch-icon.png  LISENSI-LUCIDE.txt
│  ├─ gambar/  logo.svg  mulai.svg  amati.svg  selidiki.svg  uji.svg  renungkan.svg  berkarya.svg
│  │  │         kasus-1.svg  kasus-2.svg  kasus-3.svg  kasus-4.svg  404.svg  sampul-video.webp
│  │  │         kerumunan.svg  (warga halaman depan, GT-01)
│  │  └─ nara/  nara.svg       (pemandu; bagian bernama, tanpa style/script; 03 §2.7)
│  └─ vendor/  popover-polyfill.min.js   LISENSI-popover-polyfill.txt
├─ docs/                        ← dokumen perencanaan (paket ini) + laporan
│  ├─ 01-PRD.md … 07-PROMPT-AGEN.md
│  ├─ sumber/  modul-ajar.pdf  modul-ajar.txt  modul-ajar-tata-letak.txt
│  ├─ aset/    README.md  nara-lembar-pose.png
│  │  ├─ alat/    pembuat dan pemeriksa aset (periksa-aset.mjs, periksa-huruf.py, …)
│  │  └─ sumber/  sumber SVG ikon aplikasi, ikon khusus, dan sampul video
│  ├─ spek/    NW-xx.md         (spesifikasi rinci per fitur, Gerbang 2)
│  └─ laporan/ NW-xx-uji.md  verifikasi-konten.md  catatan-masalah.md
├─ tests/                       ← Playwright, skrip pemeriksa (tidak dipakai situs)
├─ .github/workflows/periksa.yml
├─ package.json                 ← hanya alat pengembangan & uji
├─ README.md  AGENTS.md  CLAUDE.md  CHANGELOG.md  LICENSE
└─ .gitignore                   ← node_modules/, test-results/, playwright-report/, __pycache__/
```

## 4. Templat halaman

Setiap halaman memakai kerangka yang sama. Bagian `<header>` dan `<footer>` identik di semua halaman, kecuali `aria-current`.

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; media-src 'self'; frame-src https://www.youtube-nocookie.com; object-src 'none'; base-uri 'self'; form-action 'self'; manifest-src 'self'; worker-src 'self'">
  <!-- hanya 404.html: <base href="/neraca-warga/"> -->
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>Amati: Apa yang sedang terjadi? | Neraca Warga</title>
  <meta name="description" content="Stasiun 2: amati data kasus kekerasan di satuan pendidikan dan video materi.">
  <meta name="text-scale" content="scale">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#FBF8F3" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0F1720" media="(prefers-color-scheme: dark)">
  <link rel="manifest" href="manifest.webmanifest">
  <link rel="icon" href="assets/ikon/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="assets/ikon/apple-touch-icon.png">
  <link rel="preload" href="assets/font/plus-jakarta-sans-var-latin.woff2" as="font" type="font/woff2" crossorigin>
  <script src="assets/js/tema-awal.js"></script>
  <link rel="stylesheet" href="assets/css/utama.css">
  <link rel="stylesheet" href="assets/css/cetak.css" media="print">
  <script type="module" src="assets/js/app.js"></script>
  <script type="module" src="assets/js/halaman/amati.js"></script>
</head>
<body data-halaman="amati" data-stasiun="2">
  <a class="lewati" href="#judul">Lewati ke konten utama</a>
  <header class="kepala"><!-- logo, nav aria-label="Utama", tombol Menu --></header>
  <main>
    <h1 id="judul" tabindex="-1">Amati: Apa yang sedang terjadi?</h1>
    <!-- isi -->
  </main>
  <footer class="kaki"><!-- Tentang, versi, lisensi --></footer>
  <div id="pengumuman" class="visually-hidden" role="status" aria-live="polite"></div>
</body>
</html>
```

Ketentuan:

- `lang="id"`. Kutipan berbahasa Inggris (misalnya *Stop, Take a breath, Observe, Proceed*) diberi `lang="en"`.
- Judul unik dengan pola `{Judul halaman} | Neraca Warga`.
- Tidak ada `<style>`, atribut `style`, `<script>` *inline*, atau `onclick` (CSP). Nilai dinamis dikirim ke CSS lewat `element.style.setProperty('--nilai', n)` dari JS.
- Jangan pernah menonaktifkan zoom (`user-scalable=no` dilarang).
- Halaman siswa yang memakai percakapan memberi `<body>` atribut `data-percakapan="{nama naskah}"`. Kartu ditempatkan di HTML sebagai jangkar kosong, dan potongan teks Ruang Baca dibungkus elemen ber-`data-potongan`. Teks modul tetap utuh di HTML sehingga terbaca tanpa JS:

```html
<body data-halaman="baca-permasalahan" data-percakapan="baca-permasalahan">
  …
  <nw-tanya kartu="N-RB1-01"></nw-tanya>
  <div data-potongan="rb1-p0"><p data-asal="modul">Beberapa permasalahan …</p></div>
  <div data-potongan="rb1-pa"><p data-asal="modul">…</p></div>
  <nw-tanya kartu="N-RB1-02"></nw-tanya>
  …
</body>
```

- JS (bukan HTML) yang menyembunyikan potongan saat halaman dimuat, sehingga tanpa JS semua teks tetap terlihat.
- Atribut jangkar tambahan (NW-05): `data-nanti="NW-xx"` menandai jangkar kartu yang widgetnya belum dibangun; mesin melewatinya seperti kartu tanpa jangkar (potongan dibuka, rantai berlanjut), sementara pemeriksa naskah tetap melihat urutan jangkar lengkap. Atribut dihapus oleh fitur pemilik widget (NW-07 menghapus keenam jangkar Ruang Baca, jadi kini tidak ada halaman yang memakainya). `data-setiap-kunjungan` membuat kartu dijalankan ulang setiap kunjungan seperti sapaan (dipakai N-RBH-01). Elemen kosong `[data-penutup-percakapan]` menjadi tempat kalimat penutup bagian Ruang Baca (`penutup` naskah).
- Atribut tambahan (NW-07): `data-tombol-kartu="{id kartu}"` menandai tempat barisan tombol kartu (`k.tombol`) dipindah setelah kartu selesai, misalnya *Lanjut* Tebak Pasal di bawah Peta Pasal; isinya dikosongkan *Ulangi percakapan*. `data-judul-kartu` pada judul pita membuat judul itu dan pitanya menciut selama kartu sesudahnya belum dicapai dan potongannya masih tersembunyi (`baca.css`; `docs/spek/NW-07.md` S5.1, S6.4).
- `<meta name="text-scale" content="scale">` dipakai di semua halaman (sejak NW-01), sehingga akar dokumen sama sekali tidak boleh diberi `font-size` (MWG: `respect-os-text-scale`).
- CSP berada sebelum `<base>` dan sebelum skrip pertama. `tema-awal.js` berada tepat setelah ketiga `<meta>` tema karena mengubah isinya.
- Hanya `404.html` memakai `<base href="/neraca-warga/">`, agar halaman 404 tetap bergaya pada alamat salah di "subfolder" GitHub Pages. Bila nama repositori berubah, baris ini ikut diubah.
- Halaman stasiun pola C (NW-06 dst.) memuat `<link rel="stylesheet" href="assets/css/stasiun.css">` tepat setelah `utama.css` (diperiksa AU-02; `docs/spek/NW-06.md` P1).
- Urutan gaya di `kasus-1…4.html` (NW-08): `utama.css`, `stasiun.css`, `pasal.css`, `lkpd.css`, lalu `cetak.css` (`media="print"`); modul halamannya `halaman/kasus.js`. Di `baca-ham.html`: `utama.css`, `baca.css`, `pasal.css`, `cetak.css` (diperiksa AU-02).
- `manifest`, `icon`, `apple-touch-icon`, dan `preload` huruf dipasang sejak NW-04, setelah berkas aset NW-02 ada (urutan lengkap: docs/spek/NW-01.md S2.1). Halaman yang punya modul halaman memuatnya tepat setelah `app.js`.
- **Huruf** (NW-02, `docs/aset/README.md` §7). Plus Jakarta Sans variabel 400–800, dengan wajah cadangan bermetrik sama dan `font-size-adjust` agar teks tidak bergeser saat huruf termuat (MWG: `visually-stable-font-fallbacks`):

```css
@font-face {
  font-family: "Plus Jakarta Sans";
  src: url("../font/plus-jakarta-sans-var-latin.woff2") format("woff2");
  font-weight: 400 800;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Plus Jakarta Sans Cadangan";
  src: local("Arial"), local("ArialMT");
  ascent-override: 98.88%;
  descent-override: 21.15%;
  line-gap-override: 0%;
  size-adjust: 104.98%;
}
:root { --huruf-isi: "Plus Jakarta Sans", "Plus Jakarta Sans Cadangan", system-ui, "Segoe UI", Roboto, sans-serif; }
body { font-size-adjust: 0.536; }
```

- **Huruf judul** (GT-01, `docs/spek/GT-01.md` S7; GT-03 S3.2). League Spartan 700, satu berkas statis bersubset Latin, untuk `h1#judul` di halaman depan dan Beranda, serta judul halaman (`h1.judul-baca`, `h1.judul-stasiun`) dan nomor layanan *Butuh bantuan?* di halaman pola C (`<main class="halaman-babak">`). `index.html` dan setiap halaman pola C memuat *preload* kedua, tepat setelah *preload* Plus Jakarta Sans (diperiksa AU-02; karakternya diperiksa A-06):

```html
<link rel="preload" href="assets/font/league-spartan-judul-latin.woff2" as="font" type="font/woff2" crossorigin>
```

  Cadangan bermetrik sama "League Spartan Cadangan" dari `local("Arial Bold"), local("Arial-BoldMT")` dengan `size-adjust: 94.08%`, `ascent-override: 74.40%`, `descent-override: 23.38%`, `line-gap-override: 0%`. Judul memakai `font-size-adjust: none` dan ukuran yang ditulis langsung, karena `font-size-adjust` milik `body` dihitung untuk Plus Jakarta Sans (satu cara penstabil per elemen).

## 5. Arsitektur CSS

- Satu berkas `utama.css` tanpa `@import`. Lapisan dideklarasikan di baris pertama:

```css
@layer reset, token, dasar, tata-letak, komponen, halaman, pola-c, utilitas;
```

- `token`: semua variabel dari 03-DESAIN-INTERAKSI §2 dan §6.
- `pola-c` (GT-03): dasar pola C (03 §3), sesudah `halaman` agar menimpa gaya halaman lama tanpa menaikkan spesifisitas. Semua pemilihnya bertumpu pada `main.halaman-babak` atau kelas `babak`, jadi halaman lain tidak terpengaruh.
- `reset`: reset terarah per elemen, **tanpa** selektor `*` (MWG: `css` "No global resets").
- Selektor memakai `:where()` untuk *default* yang mudah ditimpa, `:has()` untuk gaya berdasarkan anak, dan *nesting* asli. Tanpa konvensi BEM.
- Properti logis (`margin-inline`, `padding-block`) kecuali posisi hak (kanan) dan kewajiban (kiri) yang sengaja fisik.
- *Container queries* untuk komponen; *media query* hanya untuk `pointer`, `prefers-*`, `forced-colors`, `print`.
- `stasiun.css` (NW-06, P1) hanya dimuat di halaman stasiun pola C. Berkas ini tidak mendeklarasikan lapisan baru; aturannya masuk lapisan `komponen` (wajah, permainan, grafik, video, catatan berikon, gerak IM-03 s.d. IM-07), `pola-c` (penanda jalur bernama, panggung `.kegiatan`, tombol hijau penutup), dan satu aturan `utilitas` (nama stasiun di penanda lebar). Batas 16 KB terkompresi (§13).
- `baca.css` (NW-07, P2) hanya dimuat di empat halaman bagian Ruang Baca, tepat setelah `utama.css` (diperiksa AU-02). Isinya gaya kegiatan Kartu Masalah, Pasangan Seimbang, Peta Pasal, Pohon Peradilan, dan *Siapa yang Menangani?*, di lapisan `komponen` dan `pola-c` yang sudah dinyatakan `utama.css`. Batas 8 KB terkompresi (§13). Sejak NW-08 gaya dasar Peta Pasal tidak lagi di sini, tetapi di `pasal.css`.
- `pasal.css` (NW-08, P4 = A) berisi gaya dasar Peta Pasal (kolom cari, kisi kotak pasal, dialog), dipindah utuh dari `baca.css`. Dimuat `baca-ham.html` (sesudah `baca.css`) dan `kasus-1…4.html` (sesudah `stasiun.css`), lapisan `komponen` (diperiksa AU-02).
- `lkpd.css` (NW-08, P4 = A) hanya dimuat di `kasus-1…4.html`, sesudah `pasal.css`: gaya LKPD, Peta Pasal mode `pilih`, dan `<nw-salin>`, di lapisan `komponen` dan `pola-c`. Batas 8 KB terkompresi (§13). Gaya Selidiki (kartu kasus, peran) ada di `stasiun.css`.
- `guru.css` (NW-11) hanya dimuat di `guru.html` dan `guru-penilaian.html`, tepat setelah `utama.css` (diperiksa AU-02): garis alur, timer, panel segmen, *ice breaking* proyektor, roda, sakelar, kalkulator, rambu, kartu cetak, dan tampilan proyektor (`html.mode-proyektor`), di lapisan `komponen` dan `pola-c`. Aturan panggung `.kegiatan` dan tombol hijau `.tombol-berikutnya` disalin dari `stasiun.css`, karena `stasiun.css` hanya untuk halaman stasiun. Batas 8 KB terkompresi (§13). `cetak.css` dengan `media="print"`.
- Cadangan *pseudo-class* yang mungkin belum didukung memakai `:is()`/`:where()`, misalnya `[popover]:is(:popover-open, .\:popover-open)`.

## 6. Arsitektur JavaScript

### 6.1 Modul inti

| Berkas | Tanggung jawab |
| --- | --- |
| `tema-awal.js` | Skrip klasik kecil di `<head>` (< 1 KB terkompresi): memasang atribut `data-js` pada `<html>`; di `index.html` dengan jangkar selain `#judul` (misalnya `#materi` dari tautan Beranda) juga `data-tampilan-awal="materi"`, agar Beranda tampil sejak gambar pertama tanpa geser tata letak (GT-01); membaca preferensi tema dari `localStorage`, lalu mengisi `<meta name="color-scheme">` (`light`/`dark`) dan kedua `theme-color` sebelum render (tanpa kedip). CSS memetakan isi `<meta>` itu ke properti `color-scheme` (MWG: `dark-mode-toggle`). Dibungkus `try/catch` |
| `app.js` | Dijalankan di setiap halaman: menu laci, sakelar tema, penanda stasiun, bilah bawah, status luring, pendaftaran *service worker*, notifikasi pembaruan, lencana (`inti/notifikasi.js` dimuat dengan `import()` saat lencana pertama datang, NW-06 S11), istilah glosarium, pemuat polifil, dan pemuat mesin percakapan bila ada `body[data-percakapan]`. Di halaman depan `index.html` mesin itu baru dimuat saat Beranda akan tampil: peristiwa `nw:siapkan-beranda` dari `sambut.js` atau alamat yang berpindah ke Beranda (GT-01) |
| `inti/penyimpanan.js` | Pembungkus `localStorage` (§8): `baca(jalur)`, `tulis(jalur, nilai)`, `hapusSemua()`, `tersedia()`; cadangan di memori bila penyimpanan diblokir |
| `inti/pengumuman.js` | Satu *live region* `polite` per halaman: `umumkan(teks, {tunda})` dengan *debounce* dan jeda kecil agar tidak bertabrakan dengan pengumuman fokus; menahan pengumuman saat dialog modal terbuka |
| `inti/gerak.js` | `gerakDikurangi()` (`matchMedia`), `setelahAnimasi(el)` yang langsung selesai bila `el.getAnimations()` kosong |
| `inti/data.js` | `ambilData(nama)`: `fetch` JSON relatif dari `assets/data/`, validasi ringan, pesan galat ramah |
| `inti/progres.js` | Status stasiun, Ruang Baca, dan syarat lencana; memancarkan peristiwa `nw:lencana` |
| `inti/polifil.js` | `if (!Object.hasOwn(HTMLElement.prototype, "popover")) await import("../../vendor/popover-polyfill.min.js")`; dipanggil sebelum komponen yang memakai `popover` |
| `inti/istilah.js` | Mengubah `<span data-istilah="id">` pada teks menjadi tombol + `popover` definisi dari `glosarium.json` (hanya kemunculan pertama per halaman). Dimuat `app.js` hanya bila halaman punya `[data-istilah]` (NW-05) |
| `inti/baca.js` | Tombol *Tandai sudah dibaca* di halaman bagian Ruang Baca: memanggil `tandaiRuangBaca(bagian)` dan menampilkan status *Sudah dibaca*. Dimuat `app.js` hanya bila ada `[data-tandai-dibaca]` (NW-05) |
| `inti/isian.js` | Pengisi `{…}` dan pembangun teks ucapan: membaca sumber isian (§7.6), menerapkan `ubah` (`gema`, `daftar`) dan peta `teks`, mengubah `*miring*` dan `**tebal**` menjadi elemen; tidak pernah mengembalikan teks yang masih memuat `{…}` |
| `inti/teks.js` | Satu tempat untuk teks antarmuka yang dibuat JavaScript (02 §12 dan butir `H-` di laporan verifikasi), agar mudah diperiksa |
| `inti/teks-baca.js` | Teks antarmuka kegiatan Ruang Baca (02 §12 H-RB-08 s.d. H-RB-17, NW-07). Dipisah dari `teks.js` agar hanya dimuat komponen Ruang Baca, bukan oleh `app.js` di semua halaman (anggaran §13) |
| `inti/percakapan.js` | Mesin percakapan: memuat `percakapan/{nama}.json` sesuai `data-percakapan`; menentukan kartu aktif dari daftar kartu selesai; menyembunyikan dan membuka potongan (`hidden="until-found"` bila didukung, `hidden` bila tidak; `beforematch` menandai potongan terbuka); menunggu peristiwa widget (`nw:selesai`, `nw:terungkap`); mengisi teks `{…}` dari variabel terizinkan atau detail peristiwa, dengan cadangan; *Tampilkan semua teks*, *Ulangi percakapan*, Mode kelas, pratinjau draf (`?pratinjau=draf`); membuka semua potongan bila alamat memuat jangkar; memancarkan `nw:kartu-selesai`; sejak NW-07 juga memindah barisan tombol kartu ke `[data-tombol-kartu]`, membuka `buka` milik langkah `tanya-pilih`, dan membuka lipatan Kartu Masalah serta Pohon Peradilan saat mencetak |
| `inti/teks-lkpd.js` | Teks antarmuka LKPD (02 §12 H-SEL-04 s.d. H-SEL-18 dan teks 02 §5 yang dibuat JavaScript). Dipisah dari `teks.js` agar hanya dimuat halaman LKPD (§13). Teks salin dipindah ke `teks-salin.js` di NW-10 |
| `inti/teks-salin.js` | *Disalin!* dan *Gagal menyalin…* (02 §12) untuk `<nw-salin>`, yang dipakai LKPD, Renungkan, dan Berkarya. Hanya dimuat `nw-salin.js` (NW-10 P3) |
| `inti/teks-renungkan.js` | Teks napas STOP yang berganti saat napas berjalan (02 §12 H-REN-05 s.d. H-REN-07). Hanya dimuat `renungkan.html` (NW-10) |
| `inti/teks-guru.js` | Teks antarmuka Mode Guru yang dibuat JavaScript (02 §12 H-GURU-12 s.d. H-GURU-23). Hanya dimuat `guru*.html` (NW-11) |
| `inti/cetak-guru.js` | Penyusun lembar LKPD kosong dan soal post-test (02 §5.12, §6.4). Dimuat `halaman/guru-penilaian.js` dengan `import()` saat kartu cetak pertama ditekan (NW-11) |
| `inti/teks-uji.js` | Teks antarmuka kuis Uji yang dibuat JavaScript: pengumuman nilai (H-UJI-02), keterangan tersembunyi opsi (H-UJI-08 s.d. H-UJI-10), dan judul bacaan "Bagian n — …" (H-UJI-11). Dipisah dari `teks.js` agar hanya dimuat `uji.html` (NW-09, K2) |
| `inti/periksa-lkpd.js` | Fungsi pemeriksaan bernama untuk kartu `periksa` (02 §15.6): `kolomKosong`, `isianTambahanKosong`, `pasalKosong`, `alasanKosong`, `tanpaPasalHak`, `tanpaPasalKewajiban`, `satuPasal`, `pihakDampakKosong`, `pihakUpayaBelum`, `tanpaPenegakanHukum`. Fungsi hanya mengembalikan hasil dan data pengisi (misalnya daftar pihak); teks tanggapan diambil dari naskah. Dimuat `nw-lkpd` dengan `import()` saat *Lanjut* pertama di langkah berpemeriksaan (NW-08) |

Modul halaman (`halaman/{nama}.js`) dimuat tepat setelah `app.js` (§4). `halaman/beranda.js` memuat `halaman/sambut.js` dengan `import()` hanya bila halaman depan tampil, yaitu alamat tanpa jangkar atau `#judul`. Beranda yang dibuka langsung (`index.html#materi`) tidak memuatnya; `beranda.js` sendiri memasang `body[data-tampilan="materi"]` (GT-01, `docs/spek/GT-01.md` R5, S8, dan Catatan Bangun butir 15). Bila jangkarnya berada di bawah pembuka (misalnya `#jalur`) dan halaman dibuka dari tautan atau alamat (bukan dimuat ulang atau lewat Kembali/Maju), `beranda.js` juga memasang penjaga jangkar `jagaJangkar()` di semua peramban (§11; Catatan Bangun butir 16 dan 20). `sambut.js` mengatur dua tampilan `index.html` (`body[data-tampilan]`, `pushState`/`popstate`, *View Transitions* dengan cadangan `@starting-style`), kerumunan warga dari `assets/gambar/kerumunan.svg` beserta balon PS-1 s.d. PS-7 dari `pasangan.json` (isi lewat `textContent`), tombol jeda dengan tiga alasan berhenti, dan panel permainan (`popover`). Gerak kerumunan sepenuhnya animasi CSS; skrip hanya mengatur awal dan akhir urutan. Saat siswa mengarahkan penunjuk ke, memfokuskan, atau menekan *Masuk ke materi*, `sambut.js` memancarkan `nw:siapkan-beranda`, dan `app.js` mulai memuat mesin percakapan (anggaran JS §13).

### 6.2 *Custom elements*

Semua elemen *light DOM*, didaftarkan sekali (`customElements.define`), membersihkan *listener* lewat `AbortController` di `disconnectedCallback`, dan menampilkan pesan cadangan sebelum terdefinisi:

```css
:where(nw-hak-kewajiban, nw-kuis, nw-lkpd /* … */):not(:defined) > .nw-cadangan { display: block; }
```

| Elemen | Halaman | Data | Peristiwa keluar |
| --- | --- | --- | --- |
| `<nw-neraca>` | Mulai, Ruang Baca 2 | — (memakai `<nw-nara>` sebagai neraca: pose `bertanya`, `miring`, `seimbang` dan `gerak()`; NW-06 P5) | — ; metode `miring(arah)`, `tambahToken(sisi)`, `seimbangkan()`, `kosongkan()`; seluruhnya hiasan (`aria-hidden`) |
| `<nw-cek-perasaan>` | Mulai | `perasaan.json` | `nw:dipilih` `{id}` (agar N-MUL-01 tahu pilihan siswa; tidak menyimpan apa pun); metode `siapkanTanya()`. Dipasang di dalam kartu N-MUL-01 (`data-dalam-kartu`, NW-06 S5.1) |
| `<nw-hak-kewajiban>` | Mulai, Mode Guru (`mode="proyektor"`) | `hak-kewajiban.json` | `nw:selesai` `{benar, total}` (menyusul ±0,6 detik setelah hasil diumumkan); metode `mulai()` untuk *Main lagi*; skor terbaik dan jumlah main ke `mulai.hakKewajiban` `{terbaik, dimainkan}` kecuali di Mode kelas |
| `<nw-grafik-tebak>` | Amati | Batang, penggeser, dan tombol sudah lengkap di HTML (angka dari `jppi.json`, dicek AU-04); atribut `label-nilai` | `nw:terungkap` `{tebakan}`; metode `siapkanTanya()`, `pulihkan(n)` |
| `<nw-grafik-batang>` | Ruang Baca 1 (rencana) | `pisa.json` | — . Di Amati tidak dipakai: grafik PISA ditulis statis di HTML dan digerakkan CSS (IM-07), agar JS Amati tetap di bawah anggaran (NW-06, Catatan Bangun) |
| `<nw-video>` | Amati | atribut `id-video`, `judul`; sampul `<img>` dan tombol fasad di HTML | — ; *iframe* `youtube-nocookie.com` dibuat setelah diketuk, fokus ke *iframe*; pesan luring mengikuti `online`/`offline` |
| `<nw-simpan>` | Mulai (Renungkan memakai kartu `tanya-teks`, Berkarya memakai `<nw-ceklis>`, NW-10) | atribut `kunci` (jalur penyimpanan) | `nw:tersimpan`; menyimpan otomatis kontrol bernama di dalamnya ke `{kunci}.{name}` (jeda 600 md, langsung saat `change` dan `pagehide`), kecuali yang bertanda `data-jangan-simpan` atau berada di dalam `<nw-tanya>`; status *Tersimpan di perangkat ini*; tidak menyimpan di Mode kelas |
| `<nw-pasangan>` | Ruang Baca 2 | `pasangan.json` | `nw:selesai` `{pasangan}` (menyusul 0,6 detik setelah hasil diumumkan); metode `mulai()` (*Main lagi*); kewajiban diacak; petunjuk setelah 2 kali keliru pada hak yang sama; `ruangBaca.pasanganSelesai` kecuali Mode kelas (`docs/spek/NW-07.md` S4.1) |
| `<nw-peta-pasal>` | Ruang Baca 3 (`mode="jelajah"`, NW-07), LKPD (`mode="pilih"`, NW-08) | `pasal.json` (17 entri; mode `pilih` tanpa `kelembagaan`) | Jelajah: `nw:pasal-dibuka` `{id}`; kotak yang dibuka dicatat di `ruangBaca.pasalDibuka` kecuali Mode kelas; pencarian `<search>`, dialog modal. Pilih: `nw:pasal-dipilih` `{id, dipilih}`; kotak pilih dibuat `komponen/lkpd-pasal.js` lewat dua kait, `kelompok` (satu kisi tanpa judul) dan `isiKotak(li, pasal, buka, sinyal)`, agar kode LKPD tidak ikut dimuat Bagian 3; membuka pasal di mode pilih tidak dicatat ke `ruangBaca.pasalDibuka` (NW-08 S6). Tabel Bab XA di HTML adalah cadangan tanpa JS dan diganti kisi saat data siap (`docs/spek/NW-07.md` S4.2) |
| `<nw-siapa>` | Ruang Baca 4 | `skenario.json` | `nw:selesai` `{benar, total}` (menyusul 0,6 detik setelah hasil); metode `mulai()` (*Main lagi*); `ruangBaca.siapaSkor` (hasil terakhir) kecuali Mode kelas (`docs/spek/NW-07.md` S4.3) |
| `<nw-lkpd>` | `kasus-n.html` (atribut `kasus="n"`) | `lkpd.json`, `pasal.json` | `nw:selesai` saat L10 dicapai (`halaman/kasus.js` lalu menandai Selidiki *Selesai* kecuali Mode kelas; lencana *Detektif Kasus*, K3); `nw:tersimpan`; metode `pindah(L)`, `simpan(status)`. L0–L10 satu langkah sekaligus; isi L2–L9 dari `komponen/lkpd-langkah.js`, L4 `lkpd-pasal.js`, L6 `lkpd-upaya.js`, L10 `lkpd-ringkasan.js`, semuanya `import()` saat langkah itu dicapai. Kartu `dalam` N-LK-02 s.d. N-LK-11 dijalankan lewat `tampilkanKartu` (§7.6); N-LK-01 ada di pembuka halaman sebagai `<nw-tanya>` biasa. Isian L0 hanya di memori (`data-jangan-simpan`, `autocomplete="off"`). Rincian: `docs/spek/NW-08.md` S2 s.d. S5 |
| `<nw-kuis>` | Uji (dimuat `halaman/uji.js`) | `kuis.json`; `penandaSoal` dari naskah `percakapan/uji` | `nw:selesai` `{skor, tp1, tp2}` satu giliran setelah nilai diumumkan, ditambah `{ulang: true, jumlah, tepat}` setelah mengulang soal yang belum tepat; metode `mulai({ mode })` (`mode: "belum-tepat"`; tanpa `mode` tidak memulai ulang percobaan pertama yang sedang berjalan); menjalankan kartu N-UJI-02 lewat `tampilkanKartu()` dan menulis gelembung pembahasan per soal ke dalamnya, lalu menampilkan N-UJI-03 di pita Hasil; sumber isian `kuis.*`; `kuis.terbaik` dan `kuis.riwayat` kecuali Mode kelas (`docs/spek/NW-09.md` S3) |
| `<nw-napas>` | Renungkan (dimuat `halaman/renungkan.js`) | — (teks fase dari `inti/teks-renungkan.js`) | `nw:selesai` setelah tiga siklus 4–2–6 detik; metode `mulai()` (dipanggil `tindakan` pilihan *Mulai* N-REN-03). Atribut `data-dalam-kartu="N-REN-03"`: komponen memasang dirinya ke kartu itu lewat `pasangKomponen()` sudah pada ketukan *Mulai* (tanpa mulai menghitung), lalu `mulai()` menjalankan hitungan (NW-10 P7, B1). Tombol *Jeda*/*Lanjutkan* tanpa `aria-pressed`; dijeda otomatis saat tab tersembunyi; gerak (Web Animations API) hanya di `no-preference`. Rincian `docs/spek/NW-10.md` S4 |
| `<nw-ceklis>` | Berkarya (dimuat `halaman/berkarya.js`) | atribut `kunci` (`berkarya.ceklis`) | `nw:tersimpan`; `nw:selesai` saat butir terakhir dicentang (modul halaman lalu memanggil `pemicu({ceklis: "lengkap"})` dan menandai Berkarya *Selesai*); properti `lengkap`. Kotak centang asli di `fieldset`; hanya jalur kunci yang ditulis; tidak menyimpan di Mode kelas (NW-10 P5, S5) |
| `<nw-timer>` | Mode Guru (dimuat `halaman/guru.js`) | atribut `menit`, `label`, `tombol-berikutnya` | `nw:timer` (perubahan keadaan), `nw:habis`, `nw:berikutnya`; metode `setel(menit)`, `ulang()`, `alih()`, `pulihkan()`. Menghitung dari waktu berakhir (`Date.now()`), dihitung ulang saat `visibilitychange`; batang `<progress>`; pengumuman hanya sisa 5 menit, 1 menit, habis (IM-26; `docs/spek/NW-11.md` S3) |
| `<nw-alur-guru>` | `guru.html` | daftar segmen di HTML (`alur-guru.json`) | `nw:segmen`; metode `pilih()`, `berikutnya()`, `sebelumnya()`. Segmen aktif `aria-current="step"`, panel lain `hidden` (S4) |
| `<nw-hk-proyektor>` | `guru.html`, panel Pendahuluan (`import()` saat pertama tampil) | `hak-kewajiban.json` | Tidak menyimpan, tidak memicu lencana; satu tombol *Ungkap jawaban* / *Pernyataan berikutnya* / *Main lagi* (FR-101, S6) |
| `<nw-roda>` | `guru.html`, panel Inti 4 (`import()`) | daftar kelompok di HTML | Mengacak urutan presentasi dengan `crypto.getRandomValues`, memindah simpul, satu pengumuman; tidak menyimpan (FR-103, IM-27) |
| `<nw-kalkulator-tp>` | `guru-penilaian.html` | `rubrik.json` (interval) | Menghitung nilai TP dan predikat sikap langsung saat kolom berubah; tidak pernah menyimpan (FR-105, UJ-T4; S8) |
| `<nw-salin>` | Ringkasan LKPD (NW-08), Renungkan (*Salin refleksi*), Berkarya (enam kartu bank data) (NW-10) | atribut `untuk="#id"` (salin `innerText` elemen itu), `label` (tulisan tombol), `nama` (tambahan tersembunyi agar beberapa tombol dapat dibedakan pembaca layar, misalnya "BD-1"; NW-10 P10); teks dari `inti/teks-salin.js` | — ; gelembung `role="status"` di luar tombol, tombol tidak pernah dinonaktifkan, pesan cadangan bila *clipboard* gagal |
| `<nw-timer>` | Mode Guru (NW-11). Timer diskusi LKPD (FR-57) ditunda dari NW-08 ke NW-11 (keputusan YAN K2, 12 Desember 2026) | atribut `menit` | `nw:habis` |
| `<nw-alur-guru>` | Mode Guru | `alur-guru.json` | — |
| `<nw-roda>` | Mode Guru (P2) | — | — |
| `<nw-kalkulator-tp>` | Mode Guru | `rubrik.json` (parameter KKTP) | — ; **tidak menyimpan apa pun** |
| `<nw-glosarium>` | Glosarium | Daftar `<dl>` di HTML, disalin dari `glosarium.json`; uji otomatis memastikan keduanya sama (NW-05 P5). Komponen menambahkan pencarian `<search>` | — |
| `<nw-nara>` | Beranda, stasiun, Ruang Baca, LKPD | `assets/gambar/nara/nara.svg` (diambil sekali, diurai dengan `DOMParser` sebagai `image/svg+xml`, lalu `importNode`; tanpa `innerHTML`) | — ; atribut `pose` (enam pose 03 §2.7), `ukuran` (`kecil` 48 px atau `besar`), `interaktif` (neraca IM-02 di Beranda, rincian `docs/spek/NW-04.md`); metode `gerak(nilai)` |
| `<nw-tanya>` | Semua halaman siswa | naskah lewat `inti/percakapan.js`; atribut `kartu`; `<body data-jeda-berpikir="md">` memendekkan titik berpikir di bawah 500 md (Renungkan dan Berkarya: 250, agar pergeseran sesudah ketukan masih dalam jendela masukan CLS; NW-10 B2) | `nw:kartu-selesai` `{kartu, nilai}` |

Peristiwa `nw:selesai` dan `nw:terungkap` menggelembung (`bubbles: true`) agar `inti/progres.js` dapat mencatatnya untuk pemicu lencana (`progres.peristiwa`, §8).

### 6.3 Konvensi kode

- ES2022+ modul (`type="module"`). Tanpa dependensi *runtime*.
- Pengait JS memakai atribut `data-*`, bukan kelas gaya.
- Teks dari siswa **selalu** ditampilkan dengan `textContent`. Tidak memakai `innerHTML` dengan data apa pun. Struktur dibangun dengan `<template>` + `cloneNode` atau `document.createElement` (MWG: `security` §1.2). Ucapan Nara dari naskah juga disisipkan sebagai teks; penekanan (*miring* untuk kutipan modul) dibangun dengan elemen, bukan dengan menafsirkan HTML dari JSON.
- Tugas berat (> 50 md) dipecah dengan `scheduler.yield()` berpenggantian `setTimeout` (MWG: `performance`, `break-up-long-tasks`). Dalam praktik, semua data kecil; jangan menambah kerja yang tidak perlu.
- Pembacaan dan penulisan *layout* dikelompokkan (hindari *layout thrashing*).
- Deteksi fitur, bukan *user-agent* (MWG: `privacy` §6).
- Penamaan berbahasa Indonesia untuk berkas, kelas CSS, kunci data, dan fungsi domain (`ambilData`, `tandaiSelesai`).

## 7. Skema data (`assets/data/*.json`)

Setiap berkas memuat `"versi"` dan `"sumber"`. Butir yang teksnya kutipan modul diberi `"asal": "modul"` agar diperiksa CI (§17). Penanda `asal` berlaku untuk semua teks di dalam objeknya, kecuali objek di dalamnya menulis `asal` sendiri: `"adaptasi"` untuk teks `[ADAPTASI]`, `"baru"` untuk teks `[DRAF]` di dalam objek `modul` (misalnya pembahasan kuis). Butir yang belum disetujui YAN diberi `"status": "draf"` dan **tidak dirender** kecuali di Mode Guru dengan label "Draf". Setiap objek yang punya `status` juga punya `kode` yang sama dengan kode di `docs/laporan/verifikasi-konten.md` (misalnya `KUIS-PB-01`, `LCN-siap-belajar`). Glosarium dan teks lain yang memuat istilah asing memakai peta `"asing": { "bullying": "en" }` agar istilah itu diberi `lang` yang tepat. Rincian lengkap kunci dan kode: `docs/spek/NW-03.md` S3 dan S4. Di HTML, elemen yang isinya kutipan modul diberi atribut `data-asal="modul"`.

### 7.1 `hak-kewajiban.json`

```json
{
  "versi": 1,
  "sumber": "02-SPESIFIKASI-KONTEN §2.3",
  "butir": [
    { "id": "HK-01", "pernyataan": "Mengeluarkan pendapat", "jawaban": "hak",
      "dasar": "Kebebasan berserikat, berkumpul, dan mengeluarkan pendapat (Pasal 28E)" }
  ]
}
```

`jawaban` ∈ `hak` | `kewajiban` | `keduanya`. Validasi: 14 butir; 6 hak, 6 kewajiban, 2 keduanya. Berkas juga memuat `petunjuk`, `tombol`, `umpanBalik` (`kode: "HK-UB"`, berstatus) dan `tombolAkhir` (`kode: "HK-TOMBOL"`).

### 7.2 `pasal.json`

```json
{
  "versi": 1,
  "pasal": [
    { "id": "28E", "label": "Pasal 28E", "bab": "XA", "jenis": "hak",
      "pokok": { "teks": "Kebebasan memeluk agama, … serta kebebasan berserikat, berkumpul, dan mengeluarkan pendapat.", "asal": "modul" } },
    { "id": "27-1", "label": "Pasal 27 ayat (1)", "bab": null, "jenis": "kewajiban",
      "pokok": { "teks": "Kewajiban menjunjung hukum dan pemerintahan", "asal": "adaptasi" } }
  ]
}
```

Validasi: 10 pasal Bab XA (28A–28J) + 6 pasal di luar Bab XA + `24-2` (kekuasaan kehakiman, `jenis: "kelembagaan"`). `bab` bernilai `null` untuk pasal di luar Bab XA. `pokok` berupa objek `{ "teks", "asal" }`, karena label pasal tidak selalu tertulis persis di modul.

### 7.3 `kuis.json`

```json
{
  "versi": 1,
  "butir": [
    { "no": 1, "tp": 1, "asal": "modul",
      "soal": "Pelaksanaan hak dan kewajiban yang tidak seimbang dapat menyebabkan ....",
      "opsi": { "a": "…", "b": "…", "c": "pertikaian, konflik, permusuhan, dan kekerasan", "d": "…" },
      "kunci": "c",
      "pembahasan": { "kode": "KUIS-PB-01", "asal": "baru", "status": "draf", "teks": "…",
        "rujukan": [{ "bagian": "pengantar", "label": "Ruang Baca: pengantar", "href": "ruang-baca.html#pengantar" }] } }
  ]
}
```

Validasi: 10 butir; `tp` = 1 untuk no 1–5 dan 2 untuk no 6–10; kunci = C, A, D, B, C, A, D, B, A, C. `rujukan` berupa daftar. Berkas juga memuat `keterangan` (`KUIS-KET`), `bobot`, peta `bagian`, dan `hasil` (`KUIS-HASIL`, pesan per rentang skor).

### 7.4 `lkpd.json`

```json
{
  "versi": 1,
  "kasus": [
    { "id": 1, "asal": "…", "tema": "Kebebasan Berekspresi di Media Sosial",
      "halamanBukuSiswa": "49, 55-58, dan 60",
      "pertanyaan": "…", "labelKolom": "…",
      "isianTambahanL2": null,
      "pihakDampak": ["korban", "pelaku", "kelas", "sekolah"],
      "pihakUpaya": ["pelajar"],
      "ruangBaca": ["baca-permasalahan.html#masalah-a", "baca-ham.html#peta-pasal"],
      "rambu": { "asal": "baru", "butir": [
        { "kode": "RB-L1-1", "status": "draf", "aspek": "Hak terganggu", "teks": "…",
          "pasal": [{ "id": "28G", "tanda": "M" }] } ] } }
  ],
  "peran": { "butir": [{ "id": "ketua", "nama": "Ketua", "asal": "modul",
    "tugas": { "kode": "LK-PERAN-ketua", "status": "draf", "asal": "baru", "teks": "…" } }] },
  "judulLangkah": { "kode": "LK-JUDUL", "status": "draf", "…": "…" },
  "penuntun": { "L2": { "kode": "LK-PENUNTUN-L2", "status": "draf", "butir": ["…", "…", "…"] }, "L3": { "…": "…" } },
  "cekMandiri": ["…"],
  "kerangkaPoster": ["Judul poster", "Masalah", "…"],
  "evaluasiProses": ["Ketepatan sumber yang digunakan", "…"]
}
```

`isianTambahanL2` berupa objek `{ "teks", "asal" }` berisi "Hak yang ingin dipenuhi siswa dan orang tua" (kasus 3) dan "Hak yang dituntut warga pembuka lahan" (kasus 4), atau `null`. Rambu ditulis per aspek, dan setiap butir rambu punya `kode` dan `status` sendiri. Teks kasus **tidak** ada di JSON; teks itu ditulis di `kasus-n.html` agar terbaca tanpa JS dan bisa dicetak.

### 7.5 Berkas lain

| Berkas | Isi | Sumber konten |
| --- | --- | --- |
| `perasaan.json` | 6 pilihan perasaan + respons | 02 §2.2 |
| `jppi.json` | 6 tahun + jumlah kasus + sumber; `tebak` (`JPPI-TEBAK`: pertanyaan, `geser` `{min, max, langkah, awal}`, respons per rentang) | 02 §3.2 |
| `pisa.json` | 7 bentuk + proporsi + catatan | 02 §3.6 |
| `pasangan.json` | 7 pasangan hak–kewajiban | 02 §4.2 |
| `skenario.json` | Dua `babak` (`SM-BABAK-1`, `SM-BABAK-2`), masing-masing lima pilihan lembaga dan lima situasi; 10 situasi (`SM-01` s.d. `SM-10`) + jawaban + alasan | 02 §4.4 |
| `glosarium.json` | 19 istilah; peta `asing` untuk istilah asing | 02 §9 |
| `alur-guru.json` | 7 segmen + durasi + prinsip + kegiatan | 02 §10.1 |
| `rubrik.json` | Rubrik sikap, keterampilan, produk + parameter KKTP + interval; `rumus` berupa objek `{ "teks", "asal"? }`; `contohHitungan` (`RUB-CONTOH`) | 02 §8.2, §10.3–10.5 |
| `lencana.json` | 8 lencana: `nama`, `syaratTeks` (teks 02), `pemicu` (kode mesin: `selesai:`, `terungkap:`, `isi:`, `lengkap:`, `lencana:semua`), `kode`, `status` | 02 §12 |
| `percakapan/*.json` | Naskah kartu per halaman (§7.6) | 02 §15 |

### 7.6 `percakapan/{nama}.json`

```json
{
  "versi": 1,
  "sumber": "02-SPESIFIKASI-KONTEN §15.3",
  "halaman": "mulai",
  "kartu": [
    {
      "id": "N-MUL-07", "p": 0, "status": "draf",
      "langkah": [
        { "jenis": "tanya-pilih",
          "nara": [{ "teks": "Apa yang akan terjadi apabila setiap orang hanya menuntut haknya tanpa melaksanakan kewajibannya?", "asal": "modul" }],
          "pilihan": [
            { "id": "senang", "label": "Semua orang jadi lebih senang", "nilai": "belum",
              "tanggapan": [{ "teks": "Belum tepat. Bayangkan semua orang menuntut, tetapi tidak ada yang mau menjalankan kewajiban." }] },
            { "id": "konflik", "label": "Muncul pertikaian dan konflik", "nilai": "tepat",
              "tanggapan": [{ "teks": "Tepat!" },
                            { "syarat": "selesai:N-BER-01", "teks": "Seperti aku tadi di Beranda: kalau satu sisi terus diisi, aku miring.",
                              "cadangan": "Seperti neraca: kalau satu sisi terus diisi, neraca miring." }] },
            { "id": "sama", "label": "Tidak ada bedanya", "nilai": "belum",
              "tanggapan": [{ "teks": "Hmm, belum pas. Hak seseorang hanya terjaga bila orang lain menjalankan kewajibannya." }] }
          ],
          "tanggapanBersama": [{ "teks": "Pelaksanaan hak dan kewajiban yang tidak seimbang dapat menyebabkan pertikaian, konflik, permusuhan, dan kekerasan.", "asal": "modul", "gaya": "kutipan" }] }
      ],
      "simpan": null, "buka": [], "lanjut": "N-MUL-08"
    }
  ]
}
```

Ketentuan:

- `jenis` langkah: `info`, `tanya-pilih`, `tanya-banyak`, `tanya-geser`, `tanya-teks`, `periksa`, `tunggu`. Langkah `tunggu` berisi `{"elemen": "nw-pasangan", "peristiwa": "nw:selesai"}`.
- `nilai` pilihan: `tepat`, `sebagian`, `belum`, `pendapat`; pose Nara diturunkan dari nilai (02 §0.4), kecuali ditimpa `"pose"`.
- `tanya-banyak` dan `periksa` memakai daftar `aturan` yang dibaca berurutan; aturan pertama yang cocok dipakai. Kosakata syarat `tanya-banyak` tetap: `semua-tepat`, `semua`, `memilih:<id>`, `tidak-memilih:<id>`, `lainnya`. Syarat `periksa` berupa nama fungsi di `inti/periksa-lkpd.js`.
- `tanya-geser` memakai daftar rentang `{"min": 591, "max": 691, "tanggapan": […]}`.
- Teks `{nama}` hanya boleh merujuk variabel terizinkan (02 §15.1), data progres yang disebut di naskah, atau detail peristiwa widget. Setiap teks yang memuat `{…}` dari ingatan wajib punya `cadangan`.
- `simpan` berisi nama variabel terizinkan atau `null`. Kartu dengan `"sensitif": true` tidak pernah menyimpan jawaban.
- `buka` berisi ID `data-potongan` di halaman yang sama. Potongan yang memang panjang (tabel rujukan) diberi tanda di naskah: `"potonganPanjang": ["rb4-lembaga"]`.
- `status`: `draf` atau `disetujui`. Kartu `draf` tidak dirender, kecuali alamat memuat `?pratinjau=draf` (dengan label **Draf**). Bila tidak ada kartu yang dirender, semua potongan terbuka.

**Perluasan dari NW-03** (rincian dan contoh: `docs/spek/NW-03.md` S5, bagian Pembangunan B2; perilaku mesin: `docs/spek/NW-04.md`):

| Unsur | Isi |
| --- | --- |
| Berkas | `halaman`; `dipakai` (hanya `lkpd.json`: keempat `kasus-n`); `bagian` (hanya `baca-*.json`); `potongan` (semua `data-potongan` halaman, berurutan); `potonganPanjang`; `penutup` (hanya `baca-*.json`, kode `RB-PENUTUP`); `kartu` |
| Kartu | `id`, `judul` (hanya untuk laporan), `p`, `status`; `sensitif`; `dalam` (`nw-lkpd`, `nw-kuis`: kartu ditampilkan komponennya, tanpa `<nw-tanya>` di HTML; di Uji N-UJI-02 dan N-UJI-03, NW-09); `pemicu`; `syarat`; `isian`; `langkah`; `tombol` `[{ "label", "tindakan" }]`; `kejujuran` (hanya N-LK-04); `simpan`; `buka`; `lanjut` (ID kartu, `null`, atau `{ "lkpd": "L1" }`) |
| Langkah | `info` (`nara`, `tombol`); `tanya-pilih` (`nara`, `pilihan`, `tanggapanBersama`, `komponen`); `tanya-banyak` (`nara`, `pilihan`, `aturan`, `tanggapanBersama`); `tanya-geser` (`nara`, `rentang`, `tanggapanBersama`, `komponen` atau `geser` `{min, max, langkah, awal}`); `tanya-teks` (`nara`, `kolom`, `tanggapan`, `lewati`); `periksa` (`aturan`); `tunggu` (`elemen`, `peristiwa`, `penandaSoal`). Kunci di semua langkah: `syarat`, `buka`, `perasaan: true`, `disimpan: true`, `modeKelas`, `luring` |
| Segmen ucapan | `{ "teks" }`; `asal`; `gaya` (`kutipan`, `keterangan`); teks bersyarat `syarat` + `atau` + `cadangan` (`null` bila kalimat tidak ditampilkan); `daftar` (`bernomor`, butir boleh bersyarat); `tautan` `{label, href}` (`#butuh-bantuan` mengarah ke `tentang.html#butuh-bantuan` bila halaman tidak memuat kotak itu); `aksi` (`miring`) |
| Pilihan | `id`, `label`, `nilai`, `pose`, `tanggapan`, `tindakan`; `tepat: true` (`tanya-banyak`); `tulisSendiri: true`; data isian (misalnya `lkpd`); `setelah` `{elemen, peristiwa, tanggapan}`. Setiap pilihan `tanya-pilih` punya `tanggapan` atau `tindakan`; pilihan yang hanya bertindakan bernilai `pendapat`. Pilihan `tanya-banyak` tidak bernilai; nilainya ada pada aturan |
| Aturan | `{ "syarat", "nilai"?, "tanggapan", "pilihan"? }`, dibaca berurutan, aturan terakhir `lainnya`; `pilihan` di dalam aturan untuk pertanyaan lanjutan (bernilai `pendapat`) |
| Syarat | `selesai:<ID kartu>`, `ada:<sumber>`, `tidak-ada:<sumber>`, `sama:<sumber>=<nilai>\|<nilai>`, `beda:<sumber>=<nilai>` |
| Sumber isian | `ingat.*`, `halaman.*`, `progres.stasiunTerakhir`, `progres.ruangBacaDibaca`, `progres.kasusTerakhir`, `progres.skorKuis`, `progres.refleksiTerisi`, `peristiwa.*`, `jawaban`, `jawaban.<kolom>`, `pilihan.*`, `langkah.tepat`, `kartu.jumlahTepat`, `periksa.*`, `lkpd.*`, `kuis.*`, `naskah.bagian`. Isian berbentuk objek `{ "sumber", "ubah"?, "teks"?, "medan"? }`, dengan `ubah` `gema` atau `daftar`. Kamus isian per kartu: `docs/spek/NW-03.md` S5.7 |
| Simpan | Daftar terizinkan dan tempatnya: `docs/spek/NW-03.md` S5.8 (ringkasnya: `amati.*`, `percakapan.ingat.*`, `renungkan.*`, `berkarya.bentuk`, atau memori halaman `halaman.*`) |
| Tindakan | `lanjut`; `buka-halaman` (`href`, atau `dari: "progres.terakhir"`); `gulir` (`ke`); `mulai` (`elemen`, `mode`); `kembali-ke-isian`; `buka-peta-pasal`; `pakai-ingatan` (`dari: "ingat.…"` menunjuk ingatan yang dipakai; tanpa `dari`, simpanan kartu; NW-10 B4); `akhiri-kartu` |
| Pemicu | `{ "progres": "kosong" \| "ada" }`; `{ "lkpd": "L0", "saat": "masuk" \| "sudah-dibaca" \| "lanjut" }`; `{ "ceklis": "lengkap" }` |

**Kartu `dalam` (NW-08).** Komponen menampilkan kartu `dalam` dengan `tampilkanKartu(id, wadah, { kejujuran, fokus })` dari `inti/percakapan.js`. Fungsi itu menghormati `syarat` kartu (misalnya N-LK-09 hanya bila judul poster terisi) dan mengembalikan `{ el, tindakan }`, dengan `tindakan` jenis tindakan terakhir yang dipilih siswa (`lanjut`, `kembali-ke-isian`, `buka-peta-pasal`), atau `null` bila kartu tidak tampil. `kejujuran: true` menampilkan kalimat `kejujuran` naskah sekali sebelum hasil pemeriksaan (`nw-lkpd` mencatat di `lkpd.{n}.kejujuran` agar kalimat itu muncul sekali per LKPD); `fokus: true` memberi fokus ke gelembung pertama, hanya untuk kartu yang muncul karena tindakan siswa. `tampilkanKartuRingkas(id, wadah)` menampilkan kartu yang sudah selesai secara ringkas (02 §15.0). Kartu `dalam` yang sedang menunggu tidak menyembunyikan *Ulangi percakapan*. *Ulangi percakapan* juga menghapus jawaban pilihan kartu `dalam` dan memancarkan `nw:percakapan-diulang` `{halaman}` di `document`, agar komponen mengosongkan kartunya dan menampilkan kartu langkah aktif lagi.

## 8. Penyimpanan di perangkat

Satu kunci: **`neraca-warga:v1`** berisi objek JSON:

```json
{
  "versi": 1,
  "pengaturan": { "tema": "otomatis", "modeKelas": false },
  "progres": {
    "stasiun": { "mulai": "selesai", "amati": "sedang", "selidiki": "belum", "uji": "belum", "renungkan": "belum", "berkarya": "belum" },
    "ruangBaca": { "permasalahan": true, "upaya": false, "ham": false, "penegakanHukum": false },
    "terakhir": "amati.html",
    "peristiwa": ["selesai:nw-hak-kewajiban", "terungkap:nw-grafik-tebak"]
  },
  "lencana": ["siap-belajar"],
  "mulai": { "hakKewajiban": { "terbaik": 12, "dimainkan": 2 }, "catatanPemantik": { "1": "…" } },
  "amati": { "tebakan2025": 400, "tanggapan": { "hak": ["rasa-aman"], "kewajiban": [], "teks": "…", "hakLainnya": "…", "kewajibanLainnya": "…" } },
  "ruangBaca": { "pasanganSelesai": true, "pasalDibuka": ["28A", "28J"], "siapaSkor": 8 },
  "lkpd": { "1": { "langkah": "L4", "jauh": "L6", "jawaban": { "L2": "…", "L3": "…", "L4": { "pasal": ["28G"], "alasan": { "28G": "…" } } },
                   "kartu": ["N-LK-02", "N-LK-03"], "kejujuran": true, "diperbarui": "2026-11-24T09:00:00+08:00" } },
  "kuis": { "terbaik": 90, "riwayat": [{ "tanggal": "2026-11-24", "skor": 80, "tp1": 80, "tp2": 80 }] },
  "renungkan": { "a": "…", "b": "…", "c": "…", "d": "…", "e": "…" },
  "berkarya": { "bentuk": "poster", "ceklis": [true, true, false, false, false, false] },
  "guru": { "timer": { "segmen": "inti-3", "menit": 25, "keadaan": "jalan", "berakhir": 1797408000000, "sisa": 1500000 } },
  "percakapan": {
    "selesai": ["N-BER-01", "N-MUL-01", "N-MUL-02"],
    "ingat": { "misiMenantang": "misi1", "ideKampanye": "poster", "masalahDekat": "b", "peran": "notulis",
               "bagianTersulit": "pasal", "jawabanPelajar": { "hak": "…", "kewajiban": "…" } }
  }
}
```

Aturan:

1. **Tidak pernah disimpan:** nama siswa/anggota kelompok, kelas, pilihan Cek Perasaan, masukan kalkulator nilai TP, jawaban kartu bertanda `sensitif` (N-MUL-05), jawaban pertanyaan perasaan (N-REN-03), dan semua jawaban percakapan saat Mode kelas aktif. Isian kelompok/kelas/nama di LKPD hanya hidup di memori untuk dicetak dan diberi `data-jangan-simpan`.
2. Riwayat kuis dibatasi 5 entri terakhir.
3. Semua akses dibungkus `try/catch` (mode privat, kuota penuh). Bila gagal, gunakan memori dan tampilkan pesan sekali per halaman.
4. **Hapus data** menghapus kunci `neraca-warga:v1` (pengaturan tema ikut terhapus) lalu memuat ulang halaman.
5. Perubahan skema menaikkan `versi` dan menambah fungsi migrasi. Data yang tidak dikenali dibuang dengan aman.
6. Penulisan memakai *debounce* ±800 md agar tidak membebani *main thread*.
7. Percakapan hanya menyimpan daftar ID kartu selesai dan variabel di daftar terizinkan (02 §15.1). Kartu yang jawabannya tersimpan ditampilkan ulang dari variabel itu; kartu lain tidak ditampilkan lagi setelah selesai. Variabel yang sudah punya tempat (`amati.tebakan2025`, `amati.tanggapan`, `renungkan.*`, `berkarya.bentuk`) dibaca dari tempat itu, tidak disalin. *Ulangi percakapan* menghapus daftar kartu selesai dan jawaban pilihan halaman itu, tetapi tidak menghapus isian teks.
8. `lkpd.{n}` (NW-08): `langkah` (langkah aktif), `jauh` (langkah terjauh yang pernah dicapai; langkah sampai di sini dapat diketuk di daftar langkah), `jawaban` (`L1` sudah dibaca `true`; `L2`, `L2tambahan` (LKPD 3 dan 4), `L3` teks; `L4` `{pasal: [id], alasan: {id: teks}}`; `L5` `{pihak: teks}`; `L6` `[{teks, pihak: [nama], hukum}]`, 2 s.d. 6 butir; `L7` `[boolean]`; `L8` dan `L9` `[teks]`), `kartu` (ID kartu `dalam` yang sudah tampil, agar tidak diulang saat langkah dibuka lagi), `kejujuran` (kalimat kejujuran sudah tampil), `diperbarui`. Isian L0 tidak pernah ikut. Mode kelas tidak menulis `lkpd` sama sekali.
9. `progres.peristiwa` berisi kode peristiwa komponen yang pernah terjadi (`selesai:<elemen>`, `terungkap:<elemen>`), hanya untuk pemicu lencana. Tidak memuat jawaban. `progres.terakhir` hanya diisi halaman stasiun (termasuk `kasus-n.html`). Teks pilihan *Lainnya (tulis sendiri)* di Tanggapan awal disimpan di `amati.tanggapan.hakLainnya` dan `amati.tanggapan.kewajibanLainnya`. Lencana tercatat saat syaratnya terpenuhi walaupun lencananya masih berstatus `draf`; yang ditunda hanya tampilannya.
10. `berkarya.ceklis` (NW-10): enam *boolean* sesuai urutan 02 §8.4, ditulis `<nw-ceklis>` hanya pada jalur itu sehingga `berkarya.bentuk` (kartu N-BRK-01) tidak tertimpa. `renungkan.a` s.d. `renungkan.e` ditulis mesin percakapan dari kartu N-REN-04 s.d. N-REN-08. Mode kelas tidak menulis keduanya.
11. `guru.timer` (NW-11, P1 = A): segmen aktif Mode Guru dan keadaan timer utama (`keadaan` `siap`/`jalan`/`jeda`/`habis`, `berakhir` waktu berakhir dalam md bila berjalan, `sisa` dalam md). Ditulis hanya saat keadaan berubah, bukan setiap detik. Bukan data siswa; tetap tercantum di penjelasan privasi (02 §1.10, H-GURU-26). Timer kegiatan, kalkulator, predikat sikap, urutan roda, *ice breaking*, dan tampilan proyektor tidak disimpan.

## 9. Service worker dan manifest

### 9.1 `sw.js`

- `const VERSI = "0.1.0"` sama dengan `assets/js/versi.js`. Nama *cache*: `neraca-warga-${VERSI}`.
- **install:** `cache.addAll(ASET)`; daftar `ASET` memuat semua halaman, CSS, JS, JSON, font, ikon, gambar, `offline.html`. **Semua** aset yang dimuat situs, termasuk berkas yang dirujuk `<use>` (`logo.svg`, `sprite.svg`, ilustrasi), `nara.svg`, dan polifil, wajib masuk daftar ini agar tetap tampil saat luring. Diperiksa CI (§17).
- **activate:** hapus *cache* versi lama; `clients.claim()`.
- **fetch:**
  - Navigasi (`request.mode === "navigate"`): *network-first* dengan batas waktu 3 detik → *cache* → `offline.html` (MWG: `performance`, NetworkFirst untuk HTML).
  - Aset sesumber (CSS/JS/JSON/font/gambar): *cache-first* (berkas berversi lewat nama *cache*).
  - Lintas sumber (YouTube): tidak di-*cache*, tidak dicegat.
  - Hanya `GET`.
- **Pembaruan:** bila SW baru menunggu, `app.js` menampilkan notifikasi "Versi baru tersedia · Muat ulang". Tombol mengirim `postMessage({ jenis: "LEWATI_TUNGGU" })`, lalu halaman dimuat ulang saat `controllerchange`.
- Pendaftaran: `navigator.serviceWorker.register("sw.js", { scope: "./" })` setelah peristiwa `load`.

### 9.2 `manifest.webmanifest`

```json
{
  "id": "./",
  "name": "Neraca Warga — Media Ajar Hak dan Kewajiban",
  "short_name": "Neraca Warga",
  "description": "Media ajar interaktif Pendidikan Pancasila Kelas IX: Tantangan Pemenuhan Hak dan Kewajiban Warga Negara.",
  "lang": "id",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "background_color": "#FBF8F3",
  "theme_color": "#0E6B68",
  "categories": ["education"],
  "icons": [
    { "src": "assets/ikon/ikon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "assets/ikon/ikon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "assets/ikon/ikon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

### 9.3 Tombol pasang

Tombol **Pasang di perangkat** disembunyikan secara bawaan. Tombol muncul hanya bila `navigator.install` tersedia atau peristiwa `beforeinstallprompt` tertangkap. Peristiwa itu bersifat sekali pakai dan dibuang sebelum menunggu pilihan pengguna. Jangan menampilkan langkah pemasangan per peramban (MWG: `install-web-app`).

## 10. Integrasi video

- Elemen `<nw-video>` menampilkan sampul **lokal** (`assets/gambar/sampul-video.webp`, dengan `width`/`height`), tombol putar, dan keterangan "Video dimuat dari YouTube". Tombol video diberi bingkai `1px solid var(--warna-garis)`, karena di tema gelap latar sampul sama dengan warna kertas halaman.
- Tidak ada permintaan ke pihak ketiga sebelum tombol diketuk (MWG: `privacy` §4, pola *façade*).
- Setelah diketuk: `<iframe src="https://www.youtube-nocookie.com/embed/uG8lYTLmUBk?autoplay=1" title="Video materi Tantangan Pemenuhan Hak dan Kewajiban Warga Negara" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin">`, dibuat dengan `createElement`, lalu fokus dipindah ke *iframe*.
- Saat luring (`navigator.onLine === false`), tombol diganti pesan luring dan ringkasan teks tetap tampil.
- **Segmen video (P2, bila PRD K-12 diisi YAN):** naskah `amati.json` memuat `"segmenVideo": [{"mulai": 0, "akhir": 95, "kartu": "N-AMT-04a"}, …]`. Setiap segmen memuat *iframe* baru dengan parameter `start` dan `end` (detik). Karena IFrame API YouTube adalah skrip pihak ketiga dan tidak dipakai, situs tidak tahu kapan segmen berakhir: siswa mengetuk *Aku sudah menonton bagian ini*, kartu Nara muncul, lalu *Putar bagian berikutnya* memuat segmen berikutnya. Tanpa `segmenVideo`, video diputar utuh.

## 11. Kebijakan dukungan peramban

**Kebijakan:** fitur inti hanya memakai fitur *Baseline Widely available*. Fitur *Newly available* atau *Limited* hanya boleh sebagai peningkatan progresif: konten dan fungsi tetap jalan tanpanya. Kode cadangan buatan sendiri maksimal ±20 baris per fitur. Tidak ada dependensi dari CDN (situs harus luring). Polifil hanya untuk Popover, di-*vendor* di `assets/vendor/` dan dimuat bersyarat.

Status di bawah ini mengikuti panduan MWG (repo `GoogleChrome/modern-web-guidance`, *commit* `2b4aa13`, 23 November 2026). Agen wajib memeriksa ulang status lewat `retrieve` saat membangun. Diperiksa ulang di GT-01 dengan *skill* `2026_12_03-43a3eefc` (9 Desember 2026): `light-dark()` kini *Widely*; peran *View Transitions*, `@starting-style`, Intersection Observer, dan *scroll-state* diperbarui; `dvh`, `font-size-adjust`, dan `overflow-anchor` ditambahkan.

| Fitur | Status | Peran di situs | Cadangan |
| --- | --- | --- | --- |
| `<dialog>` + `showModal()` | Widely (sejak 2022-03) | Inti: dialog pasal, konfirmasi hapus, menu laci, lencana | — |
| `<details>`/`<summary>` | Widely (sejak 2020-01) | Inti: akordeon, tabel data alternatif | — |
| `:has()` | Widely (sejak 2023-12) | Inti: gaya *chip*, kartu | — |
| *Container queries* (ukuran) | Widely (sejak 2023-02) | Inti: tata letak komponen | — |
| `:user-valid`/`:user-invalid` | Widely (sejak 2023-11) | Inti: validasi LKPD | — |
| `linear()` *easing* | Widely (sejak 2023-12) | Kurva pegas | Deklarasi kata kunci sebelumnya |
| `color-scheme` | Widely (sejak 2022-02) | Tema | — |
| Clipboard `writeText` | Widely (sejak 2020-03) | Tombol salin | Pesan "tekan lama untuk menyalin" |
| `import()` dinamis | Widely (sejak 2020-01) | Inti: memuat modul yang hanya perlu di sebagian halaman atau tampilan (mesin percakapan, istilah, *Tandai sudah dibaca*, dan `sambut.js` khusus halaman depan sejak GT-01) | — |
| Intersection Observer | Widely (sejak 2019-03) | Cadangan pemicu grafik; pemicu kartu muncul di Beranda dan penghenti kerumunan saat panggung di luar layar (GT-01) | Kartu langsung tampil; kerumunan tetap berjalan |
| `svh`, `lvh`, `dvh` | Widely (sejak 2022-12) | Tinggi satu layar halaman depan dan pembuka Beranda (GT-01) | Deklarasi `vh` lebih dulu |
| `light-dark()` | Widely (sejak 2024-05; *Newly* saat NW-01) | Token warna | Pola cadangan panduan `dark-mode` (tetap ada) |
| Popover API | Newly (sejak 2025-01) | Definisi istilah, notifikasi | Polifil lokal bersyarat; gaya `:is(:popover-open, .\:popover-open)` |
| *Mutually exclusive* `<details name>` | Newly (sejak 2024-09) | Akordeon eksklusif | Akordeon tidak eksklusif |
| `@starting-style`, `transition-behavior` | Newly (sejak 2024-08) | Animasi masuk/keluar; cadangan transisi halaman depan → Beranda dan panel permainan (GT-01) | Muncul/hilang tanpa animasi |
| `font-size-adjust` | Newly (sejak 2024-07) | Penstabil Plus Jakarta Sans (NW-02); dimatikan untuk judul League Spartan (GT-01) | Huruf cadangan bermetrik |
| `@property` | Newly (sejak 2024-07) | Cincin progres halus | Cincin berubah tanpa interpolasi |
| `field-sizing: content` | Newly (sejak 2026-06) | Kolom isian membesar sendiri | `rows="4"` + `resize: vertical` |
| *Scroll-driven animations* | Newly (sejak 2026-10) | Dekoratif: batang tumbuh, bilah progres baca | Tidak ada (dekoratif); dijaga `@supports` |
| *View transitions* (satu dokumen) | Newly (sejak 2025-10) | Peningkatan: pindah dari halaman depan ke Beranda di `index.html` (GT-01); tidak dipakai untuk fungsi | `@starting-style`, atau pindah langsung |
| `overflow-anchor` (penahan gulir bawaan) | Newly (sejak 2026-09; Safari 27). Tidak disebut panduan MWG; status dari data kompatibilitas MDN | Peningkatan: isi yang tergambar belakangan di atas layar tidak mendorong isi yang sedang dibaca, misalnya kartu Nara saat Beranda dibuka ke `#jalur` (GT-01). GT-01 mencabut `overflow-anchor: none` dari `body` sesuai `state-aware-sticky-headers` | Beranda: `jagaJangkar()` di `beranda.js` mengembalikan sasaran jangkar selama siswa belum menggulir. Sejak perbaikan CI 10 Desember 2026 penjaga ini berjalan di semua peramban, karena penahan bawaan WebKit 27 kadang tidak menahan; tidak dipasang saat halaman dimuat ulang atau dibuka lewat Kembali/Maju (`PerformanceNavigationTiming.type`, *Widely available*) agar pemulihan posisi gulir peramban tidak ditimpa (GT-01 Catatan Bangun 20) |
| *Cross-document view transitions* | Limited (tanpa Firefox) | Transisi antarstasiun | Navigasi biasa |
| Navigation API | Newly (sejak 2026-01) | Menentukan arah transisi | Arah dari atribut tautan (`data-arah`) atau *cross-fade* |
| *Invoker commands* (`command`, `commandfor`) | Newly (sejak 2025-12) | **Tidak dipakai** | Gunakan `showModal()` dan `popovertarget` |
| *Anchor positioning* | Belum merata | **Tidak dipakai** | Popover diletakkan tengah/lembar bawah |
| *Interest invokers*, `popover="hint"` | Limited | **Tidak dipakai** | Ketuk untuk membuka |
| `ariaNotify()` | Newly (sejak 2026-09) | **Tidak dipakai** | *Live region* |
| *Scroll-state container queries* | Limited (Chrome/Edge 144) | Bayangan kepala setelah halaman digulir (GT-01; sebelumnya kepala menyingkir saat menggulir turun) | Kepala tanpa bayangan; garis tiga warna tetap memisahkan |
| `beforeinstallprompt` / `navigator.install()` | Limited / belum didukung | Tombol pasang | Tombol disembunyikan |
| `<meta name="text-scale">` | Limited | Opsional | — |
| `hidden="until-found"` + `beforematch` | Limited (Chrome/Edge 102, Firefox 148; belum di Safari) | Potongan Ruang Baca yang belum terbuka tetap dapat ditemukan lewat *Cari di halaman* | `hidden` biasa + tombol *Tampilkan semua teks*. Catatan: panduan menyarankan cadangan yang membuka semua isi; di sini sengaja tidak, karena urutan baca sambil ditanya adalah inti pedagogi. Semua potongan tetap dibuka bila halaman dibuka dengan jangkar atau bila JS mati |
| `DOMParser` (`image/svg+xml`) | Widely | Memuat SVG Nara tanpa `innerHTML` | — |

## 12. Alur wajib *Modern Web Guidance*

Untuk setiap fitur yang menyentuh HTML/CSS/JS sisi klien, agen **wajib**:

1. **Cari** panduan dengan kueri bahasa Inggris 2–5 kata untuk satu kemampuan:
   `npx -y modern-web-guidance@latest search "<kueri>" --skill-version 2026_12_03-43a3eefc`
   (Versi *skill* `2026_12_03-43a3eefc` disetujui YAN untuk GT-01, 8 Desember 2026; fitur sebelumnya memakai `2026_11_26-0b45137d`.)
2. **Ambil** panduan yang cocok beserta panduan disiplin umumnya (`html`, `css`, `accessibility`, `performance`, …):
   `npx -y modern-web-guidance@latest retrieve "<id>,<id>"`
3. **Terapkan dan cocokkan** kode dengan aturan panduan, termasuk cadangan sesuai §11.
4. **Ungkapkan** dalam laporan serah terima lewat bagian `### Modern Web Guidance`: satu butir per ID panduan yang benar-benar dipakai, berisi pilihan yang tidak lazim beserta kutipan pendek aturan yang relevan. Bila tidak ada panduan yang dipakai, tulis satu kalimat tentang panduan yang diperiksa dan alasannya.

Bila tidak ada akses jaringan ke npm, baca berkas panduan langsung dari repositori `GoogleChrome/modern-web-guidance` (`skills/modern-web-guidance/guides/<kategori>/<id>.md`). Agen menjalankan perintah ini sendiri. **YAN tidak pernah diminta menjalankan perintah.**

**Peta panduan per area**

| Area | ID panduan |
| --- | --- |
| Struktur, semantik, aksesibilitas dasar | `html`, `accessibility`, `accessible-generated-content`, `respect-os-text-scale` |
| CSS & tata letak | `css`, `css-layout`, `responsive-design`, `fluid-scaling`, `size-aware-styling`, `child-state-based-styling`, `individual-transform-properties`, `animate-to-intrinsic-sizes` |
| Warna, tema, tipografi | `color`, `dark-mode`, `dark-mode-toggle`, `browser-ui-theming`, `typography`, `improve-text-layout-and-legibility`, `visually-stable-font-fallbacks` |
| Pengalaman pengguna | `natural-interactions`, `form-factor-adaptation`, `content-first-noise-reduction` |
| Gerak & transisi | `motion`, `physics-based-easing`, `animate-element-entry-exit`, `animate-to-from-top-layer`, `cross-document-transitions`, `consistent-cross-document-transitions`, `directional-navigation-transitions`, `scroll-entry-exit-effects`, `scroll-progress-indicator` |
| Komponen | `dialog`, `light-dismiss-a-dialog`, `prevent-page-scroll-under-modal-dialog`, `declarative-dialog-popover-control` (bagian cadangan), `accordion`, `card`, `navbar`, `navigation-drawer`, `persistent-toast-notifications`, `progress`, `progress-ring`, `copy-button`, `icons`, `responsive-table`, `checkbox`, `slider`, `tooltip` (bagian *toggletip*; menggantikan ID lama `interest-triggered-tooltips`) |
| Formulir | `forms`, `validate-input-after-interaction`, `required-field-feedback`, `form-fields-automatically-fit-contents`, `accessible-error-announcement` |
| *Web components* | `custom-elements`, `accessible-web-components`, `web-components` |
| Kinerja | `performance`, `optimize-image-priority`, `deliver-optimized-decorative-images`, `lazy-load-video-and-audio`, `break-up-long-tasks`, `identify-inp-causes`, `improve-next-page-load-performance` |
| PWA | `install-web-app` |
| Privasi & keamanan | `privacy`, `security`, `sanitize-untrusted-html` |
| JavaScript | `js` |
| Gestur seret (P2) | `drag-and-drop` (pola *pointer capture*, `Escape`, alternatif keyboard) |
| Percakapan dua arah | `accessibility` (§5 kelola fokus, §8 *live region*), `natural-interactions`, `animate-element-entry-exit`, `forms`, `checkbox`, `slider`, `custom-elements`, `accessible-web-components`, `search-hidden-content`, `physics-based-easing`, `individual-transform-properties` |

## 13. Anggaran kinerja

| Ukuran | Batas |
| --- | --- |
| Berat halaman kunjungan pertama (terkompresi, tanpa video) | ≤ 250 KB |
| HTML per halaman | ≤ 30 KB |
| `utama.css` terkompresi | ≤ 32 KB (dinaikkan dari 25 KB atas keputusan YAN di GT-03, P1; ditinjau lagi di NW-12) |
| `stasiun.css` terkompresi (halaman stasiun pola C) | ≤ 16 KB (NW-06, P1) |
| `baca.css` terkompresi (empat halaman bagian Ruang Baca) | ≤ 8 KB (NW-07, P2) |
| JS per halaman (app + komponen) terkompresi | ≤ 40 KB. Khusus `kasus-1…4.html` (keputusan YAN G2-1 = A, NW-08): ≤ 40 KB saat dibuka pertama kali, ≤ 46 KB saat dibuka di langkah mana pun, ≤ 55 KB setelah semua langkah |
| `lkpd.css` terkompresi (empat halaman LKPD) | ≤ 8 KB (NW-08) |
| `guru.css` terkompresi (dua halaman Mode Guru) | ≤ 8 KB (NW-11, P12) |
| Font WOFF2 | ≤ 90 KB, paling banyak dua berkas di-*preload*: huruf isi (variabel) dan huruf judul (League Spartan, di `index.html` dan halaman pola C; GT-01, G2-1; GT-03) |
| Gambar per halaman | ≤ 60 KB; SVG ilustrasi ≤ 30 KB per berkas |
| Total *precache* | ≤ 2 MB |
| Naskah percakapan per halaman (JSON) | ≤ 20 KB |
| SVG Nara | ≤ 15 KB |
| LCP / INP / CLS (lab, HP menengah 4G) | ≤ 2,5 dtk / ≤ 200 md / ≤ 0,1 |
| Lighthouse seluler | Performance, Accessibility, Best Practices ≥ 90 |

Ketentuan: elemen LCP berupa teks/SVG *inline* di HTML (tanpa *lazy*); gambar di bawah lipatan memakai `loading="lazy"` + `width`/`height`; skrip `type="module"`; tanpa `@import`; `content-visibility` **tidak** dipakai karena halaman kecil (MWG: `performance`).

JS per halaman dihitung dari semua skrip yang dimuat halaman itu, termasuk modul yang dimuat dengan `import()`. `index.html` dihitung per tampilan, karena modul tiap tampilan hanya dimuat bila tampilan itu tampil:

| Tampilan `index.html` | Modul yang hanya dimuat di tampilan itu | JS terukur (GT-01, gzip) |
| --- | --- | --- |
| Halaman depan | `sambut.js` | 29,6 KB |
| Beranda | mesin percakapan | 36,0 KB |

Siswa yang berpindah dari halaman depan ke Beranda memuat keduanya (MWG: `performance`, pemecahan kode).

Halaman stasiun diukur dua kali: saat dimuat, dan setelah semua kartu dijawab (termasuk modul yang menyusul dengan `import()`, misalnya `inti/notifikasi.js` saat lencana pertama datang). Angka tanpa `tema-awal.js` (skrip klasik `<head>`, 0,8 KB):

| Halaman | JS saat dimuat | JS setelah semua kartu | Terukur |
| --- | --- | --- | --- |
| `mulai.html` | 38,0 KB | 39,8 KB | NW-08, gzip -9; angka setelah semua kartu dihitung dari NW-07 (39,6 KB) ditambah 0,2 KB `percakapan.js` |
| `amati.html` | 34,2 KB | 36,0 KB | NW-08, gzip -9; dihitung seperti Mulai |
| `baca-permasalahan.html` | 35,0 KB | 36,4 KB | NW-08, gzip -9 |
| `baca-upaya.html` | 38,2 KB | 39,6 KB | NW-08, gzip -9 |
| `baca-ham.html` | 38,5 KB | 39,95 KB | NW-08, gzip -9 (`percakapan.js` +0,2 KB, kait mode `pilih` di `nw-peta-pasal.js` +0,1 KB) |
| `baca-penegakan-hukum.html` | 37,7 KB | 39,1 KB | NW-08, gzip -9 |
| `selidiki.html` | 32,2 KB | 33,6 KB | NW-08, gzip -9 |
| `uji.html` | 37,0 KB | 38,8 KB | NW-09, gzip -9; "setelah semua kartu" = sepuluh soal, hasil, N-UJI-03, ulangan, dan lencana (`notifikasi.js`, `polifil.js`) |
| `renungkan.html` | 37,0 KB | 38,8 KB | NW-10, gzip -9; "setelah semua kartu" = napas, refleksi a–e, rekap, Salin refleksi, dan lencana |
| `berkarya.html` | 35,3 KB | 37,1 KB | NW-10, gzip -9; "setelah semua kartu" = semua kartu, Salin bank data, ceklis lengkap, dan lencana |

Untuk keempat halaman bagian Ruang Baca, angka "setelah semua kartu" adalah batas atas: JS saat dimuat ditambah `inti/notifikasi.js` (1,4 KB), satu-satunya modul yang masih bisa menyusul. Kode kegiatan NW-07 (`komponen/nw-pasangan.js`, `nw-peta-pasal.js`, `nw-siapa.js`, dan `inti/teks-baca.js`) hanya dimuat di halaman yang memakainya, lewat modul halaman `halaman/baca-*.js` (S11). `baca.css` terkompresi 4,6 KB (batas 8 KB).

Mulai dan `baca-ham.html` paling dekat ke batas; komponen berikutnya tidak boleh menambah modul inti yang dimuat di semua halaman berkartu tanpa pengukuran ulang. `baca-ham.html` tinggal 0,05 KB di bawah batas pada keadaan terberat (NW-08): perubahan apa pun pada `percakapan.js`, `nw-peta-pasal.js`, atau modul lain yang dimuat Bagian 3 harus dibayar dengan penghematan di berkas yang sama.

Halaman LKPD (NW-08, gzip -9, tanpa `tema-awal.js`, keadaan disuntik untuk "dibuka di langkah"). Kode LKPD hanya termuat di `kasus-n.html`: inti `nw-lkpd.js` saat dibuka, modul langkah dengan `import()` saat langkah itu dicapai, `periksa-lkpd.js` saat *Lanjut* pertama di langkah berpemeriksaan, `istilah.js` saat teks kasus tampil (L1), dan `notifikasi.js` saat lencana datang:

| Keadaan `kasus-1.html` (LKPD 2–4 sama) | JS terukur | Batas (G2-1 = A) |
| --- | --- | --- |
| Dibuka pertama kali (L0) | 38,6 KB | 40 KB |
| Dibuka di L1 / L2, L3, L5, L7–L9 / L6 / L10 | 40,9 / 40,6 / 42,4 / 42,9 KB | 46 KB |
| Dibuka di L4 (langkah terberat: Peta Pasal dan `pasal.json` lewat `lkpd-pasal.js`) | 45,2 KB | 46 KB |
| Setelah semua langkah (L0 sampai L10, dengan pemeriksaan dan lencana) | 54,0 KB | 55 KB |

Perbaikan catatan masalah no. 28 (13 Desember 2026) menambah 0,08 KB pada `nw-lkpd.js`, jadi setiap baris tabel di atas naik paling banyak 0,1 KB (terukur: dibuka pertama kali 38,7 KB). Semua tetap di bawah batasnya.

Renungkan dan Berkarya (NW-10): kode baru hanya dimuat kedua halaman itu lewat `halaman/renungkan.js` (0,7 KB; dengan `komponen/nw-napas.js` 2,4 KB dan `inti/teks-renungkan.js` 0,3 KB) dan `halaman/berkarya.js` (0,7 KB; dengan `komponen/nw-ceklis.js` 0,9 KB). `nw-salin.js` dan teksnya (`inti/teks-salin.js` 0,2 KB) dipakai bersama LKPD; `teks-lkpd.js` berkurang 0,08 KB karena teks salin pindah. Modul bersama bertambah 42 B terkompresi (`nw-tanya.js` +30 B untuk `data-jeda-berpikir`, `percakapan.js` +12 B untuk `pakai-ingatan` `dari`), ditulis sehemat mungkin karena Bagian 3: `baca-ham.html` pada keadaan terberat kini 39,98 KB (40 935 B; batas 40 KB, sisa 25 B). Angka halaman lain yang diukur ulang di NW-10 (gzip -9 per berkas, termasuk tambahan itu): Mulai 38,3 KB, Amati 34,5 KB, Selidiki 32,5 KB, Uji 37,2 KB, `baca-upaya.html` 38,4 KB, `baca-ham.html` 38,6 KB, `kasus-1.html` 38,9 KB saat dibuka, Beranda 27,3 KB tanpa tampilan percakapan. `stasiun.css` terkompresi 10,6 KB (batas 16 KB), `cetak.css` 2,4 KB, `lkpd.css` 4,1 KB, `utama.css` tetap 26,8 KB. HTML `renungkan.html` 15,0 KB (4,1 KB terkompresi) dan `berkarya.html` 17,3 KB (4,5 KB terkompresi); berat kunjungan pertama 119 KB dan 117 KB (batas 250 KB). Catatan satuan: angka NW-10 di bagian ini memakai 1 KB = 1024 B. Angka lama `utama.css` 27,5 KB memakai 1 KB = 1000 B (26,8 KB bila 1024 B); angka lama `baca.css` 4,6 KB tidak cocok lagi dengan berkas sekarang (3 905 B, 3,8 KB).

Mode Guru (NW-11): kode baru hanya dimuat kedua halaman guru. `guru.html` 21,8 KB saat dimuat dan 25,6 KB setelah panel Pendahuluan dan Inti 4 memuat `nw-hk-proyektor.js` dan `nw-roda.js`; `guru-penilaian.html` 20,0 KB saat dimuat dan 22,2 KB setelah `cetak-guru.js` dimuat tombol cetak (gzip -9, 1 KB = 1024 B). Modul baru: `nw-kalkulator-tp.js` 3,0 KB, `nw-timer.js` 2,6 KB, `cetak-guru.js` 2,2 KB, `halaman/guru.js` 2,1 KB, `nw-hk-proyektor.js` 2,0 KB, `nw-alur-guru.js` 1,5 KB, `nw-roda.js` 1,4 KB, `halaman/guru-penilaian.js` 1,3 KB, `teks-guru.js` 0,8 KB. Modul bersama: `inti/isian.js` +15 B (catatan masalah no. 29), sehingga `baca-ham.html` pada keadaan terberat 40 950 B (batas 40 960 B). `guru.css` terkompresi 6,9 KB (batas 8 KB), `utama.css` 27,0 KB (pita Mode kelas, +195 B), `cetak.css` 3,2 KB. HTML `guru.html` 27,8 KB dan `guru-penilaian.html` 29,5 KB (batas 30 KB). Rincian: `docs/laporan/NW-11-uji.md`.

Halaman Uji (NW-09): kode kuis hanya dimuat `uji.html` lewat `halaman/uji.js` (`komponen/nw-kuis.js` 4,0 KB dan `inti/teks-uji.js` 0,4 KB terkompresi). Modul bersama tidak berubah, jadi JS halaman lain tetap. `stasiun.css` terkompresi 8,2 KB (sebelumnya 6,4 KB; batas 16 KB); `utama.css` tetap 27,5 KB. HTML `uji.html` 17,3 KB (4,7 KB terkompresi); berat kunjungan pertama 118 KB (batas 250 KB).

## 14. Ketentuan aksesibilitas (ringkas)

Target WCAG 2.2 AA. Ringkasan wajib dari MWG `accessibility`, `forms`, `motion`:

- Satu `<h1>` per halaman; hierarki judul berurutan; *landmark* lengkap; tautan lewati menuju `<h1 id="judul" tabindex="-1">`.
- Elemen asli lebih dulu (`button`, `a`, `input`, `dialog`, `details`). ARIA hanya bila tidak ada padanan asli, dan perilakunya harus sesuai perannya.
- Fokus terlihat (`:focus-visible`, kontras ≥ 3:1, `outline-offset`). Tanpa `tabindex` positif.
- Fokus berpindah ke awal konten baru yang muncul karena tindakan pengguna (langkah LKPD, hasil kuis), dan kembali ke pemicu saat dialog ditutup (otomatis oleh `<dialog>`).
- Satu *live region* `polite` per halaman; pengumuman di-*debounce*; tidak mengumumkan "memuat…".
- Semua kolom punya `<label for>`; petunjuk di atas kolom, dihubungkan `aria-describedby`; placeholder bukan label.
- Grafik punya `<figcaption>` dan tabel data alternatif; video punya ringkasan teks; ilustrasi informatif punya teks alternatif.
- Gestur geser/seret selalu punya tombol alternatif; `touch-action: pan-y` (bukan `none`) pada kartu yang bisa digeser.
- `prefers-reduced-motion` dihormati per kasus; tidak ada animasi otomatis > 5 dtk tanpa jeda; tidak ada kedip > 3/dtk.
- Kartu percakapan: pilihan berupa tombol asli dalam grup yang diberi nama oleh teks pertanyaan; setelah menjawab, fokus pindah ke gelembung tanggapan (`tabindex="-1"`); ucapan Nara tidak dimasukkan ke *live region* agar tidak terbaca dua kali; indikator berpikir `aria-hidden`; tidak ada batas waktu menjawab (WCAG 2.2.1).
- Uji manual: keyboard saja, TalkBack (Android/Chrome), NVDA (Windows/Firefox), zoom 200%, lebar 320 px, *forced colors*.

## 15. Privasi dan keamanan

- **Tanpa** analitik, cookie, akun, formulir yang mengirim data, atau skrip pihak ketiga.
- Satu-satunya sumber pihak ketiga adalah *iframe* `youtube-nocookie.com`, dan hanya setelah diketuk.
- CSP lewat `<meta>` (§4); `frame-ancestors` dan `Permissions-Policy` tidak bisa diatur di GitHub Pages (keterbatasan yang diterima). HTTPS dipaksa oleh GitHub Pages.
- Data di perangkat mengikuti §8. Halaman Tentang menjelaskan secara jelas apa yang disimpan, di mana, dan cara menghapusnya (MWG: `privacy` §2, transparansi).
- Tidak ada konten HTML dari luar yang disisipkan. Jika kelak perlu, wajib memakai `setHTML()`/Sanitizer sesuai `sanitize-untrusted-html`.
- Percakapan tidak memakai AI dan tidak mengirim jawaban ke mana pun. Nara tidak menanyakan identitas. Variabel ingatan dibatasi daftar terizinkan (02 §15.1), dan halaman Tentang menjelaskan apa saja yang diingat Nara.

## 16. Hosting dan rilis

1. Repositori publik `Y4N-D/neraca-warga` (syarat GitHub Pages pada paket gratis).
2. GitHub → *Settings* → *Pages* → *Source*: **Deploy from a branch** → *Branch*: `main`, folder `/ (root)` → *Save*. Dilakukan sekali oleh YAN lewat antarmuka web setelah NW-01 (ada `index.html`).
3. Alamat: `https://y4n-d.github.io/neraca-warga/`.
4. `.nojekyll` di akar; `404.html` khusus dipakai otomatis oleh GitHub Pages.
5. Setiap rilis: naikkan `VERSI` di `assets/js/versi.js` dan `sw.js`, perbarui `CHANGELOG.md`, beri *tag* `v0.x.y` lewat GitHub Desktop (opsional).

## 17. Pemeriksaan otomatis (CI)

`.github/workflows/periksa.yml` berjalan pada setiap *push* dan *pull request* ke `main`. YAN cukup melihat tanda ✓/✗ di GitHub; agen yang memperbaiki bila gagal.

| Langkah | Alat | Gagal bila |
| --- | --- | --- |
| Validasi HTML | `html-validate` | Ada galat HTML |
| Konsistensi kerangka | `tests/periksa-kerangka.mjs` | `<header>`/`<footer>` berbeda antarhalaman (selain `aria-current`); judul halaman ganda; ada `style=`/`<style>`/skrip *inline* |
| Data | `tests/periksa-data.mjs` (Ajv + aturan §7) | Skema tidak cocok; jumlah butir/kunci/TP salah |
| Kesetiaan konten | `tests/periksa-modul.mjs` | Teks di dalam elemen ber-`data-asal="modul"` dan medan JSON ber-`"asal": "modul"` tidak ditemukan di `docs/sumber/modul-ajar.txt` (urutan baca) maupun `docs/sumber/modul-ajar-tata-letak.txt`. Bandingkan setelah dinormalisasi: buang baris kepala/kaki halaman PDF, huruf kecil, lalu sisakan hanya huruf dan angka (tahan terhadap spasi, tanda kutip, dan tanda hubung yang rusak saat ekstraksi PDF). Potongan yang memang rusak di ekstraksi (misalnya tabel dua kolom) dicatat di `tests/skema/pengecualian-modul.json` beserta alasannya |
| *Precache* | `tests/periksa-sw.mjs` | Ada berkas situs yang tidak tercantum di `ASET`, atau sebaliknya |
| Naskah percakapan | `tests/periksa-naskah.mjs` | Ada pilihan tanpa tanggapan; kartu tidak terjangkau atau buntu; `buka` merujuk `data-potongan` yang tidak ada di HTML; `<nw-tanya kartu>` merujuk kartu yang tidak ada; `simpan` atau `{…}` di luar daftar terizinkan; teks ingatan tanpa `cadangan`; kartu `sensitif` menyimpan jawaban; stasiun tanpa ingatan; kutipan `"asal": "modul"` tidak cocok (dicek bersama pemeriksa kesetiaan konten) |
| Ritme | `tests/periksa-naskah.mjs --ritme` | Potongan berisi > 150 kata tanpa tanda `potonganPanjang`; teks naratif > 120 kata tanpa kartu di antaranya pada halaman siswa (tidak termasuk teks kasus LKPD) |
| Uji asap & aksesibilitas | Playwright + `@axe-core/playwright` (Chromium) | Galat konsol; halaman gagal dimuat; pelanggaran axe *serious/critical*; skenario kunci gagal (06 §4) |
| Aset visual | `docs/aset/alat/periksa-aset.mjs` dan `docs/aset/alat/periksa-huruf.py` (butuh Python 3 dengan `fonttools` dan `brotli`) | Berat aset melewati batas; SVG memuat `<style>`, `style`, `<script>`, atau `on*`; kontras pasangan warna < 3:1; huruf kehilangan karakter atau fitur yang dipakai |
| Anggaran (P2) | Lighthouse CI | Melewati §13 |

Alat-alat ini hanya ada di `package.json` sebagai `devDependencies` dan tidak dimuat oleh situs. `tests/skema/rapikan.mjs` (perapi format JSON) dan `tests/skema/bersama.mjs` milik Jalur B. Pemeriksa aset di `docs/aset/alat/` milik Jalur C; Jalur A hanya menjalankannya lewat `npm run periksa`.
