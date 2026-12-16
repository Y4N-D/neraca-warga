# Desain & Interaksi — Neraca Warga

Dokumen ini menetapkan tampilan, tata letak, komponen, gerak, dan **katalog interaksi kecil**. Setiap komponen mencantumkan ID panduan *Modern Web Guidance* (MWG) yang wajib diambil agen sebelum membangunnya (lihat 04-SPESIFIKASI-TEKNIS §12 dan AGENTS.md).

## 1. Prinsip desain

1. **Konten dulu.** Siswa datang untuk belajar. Bingkai halaman kecil, tidak ada *pop-up* saat halaman dibuka, dan konten tidak bergeser ketika dibaca. (MWG: `content-first-noise-reduction`)
2. **Tenang tetapi hidup.** Selaras dengan prinsip *berkesadaran* dan *menggembirakan*: gerak singkat, lembut, dan selalu menjawab tindakan siswa. Tidak ada animasi yang berjalan sendiri lebih dari 5 detik tanpa tombol jeda. (MWG: `motion`)
3. **Seimbang.** Metafora neraca menyatukan identitas visual dan interaksi. Hak dan kewajiban selalu tampil sebagai pasangan.
4. **Inklusif dan aman.** Dapat dipakai dengan sentuhan, mouse, keyboard, dan pembaca layar. Tidak bergantung pada warna saja. Topik sensitif disajikan dengan hormat. (MWG: `accessibility`, `color`)
5. **Ringan dan tahan luring.** Ilustrasi SVG, satu keluarga huruf, tanpa pustaka pihak ketiga. (MWG: `performance`)
6. **Dua arah di setiap layar.** Situs bertanya, siswa menjawab, situs menanggapi jawaban itu, lalu berulang. Pertanyaan Nara tampil sebagai kartu di alur halaman, tidak pernah sebagai *pop-up*, dan selalu dapat dijawab dengan sentuhan, keyboard, maupun pembaca layar (02 §0.4). (MWG: `accessibility` §5 dan §8)

## 2. Identitas visual

### 2.1 Sistem warna bermakna

Warna mengikuti aturan tangan pada *ice breaking* modul: **tangan kanan = hak**, **tangan kiri = kewajiban**, **kedua tangan = keduanya**.

| Makna | Warna | Posisi tetap | Ikon pendamping (wajib, karena warna tidak boleh sendirian) |
| --- | --- | --- | --- |
| Hak | Biru | Kanan (piringan kanan neraca, tombol kanan) | Perisai (hak yang dilindungi) |
| Kewajiban | Jingga | Kiri (piringan kiri neraca, tombol kiri) | Tangan memberi |
| Keduanya / Seimbang (warna merek) | Toska | Tengah (tiang neraca, tombol tengah) | Neraca |

Biru dan jingga dipilih karena senada dengan palet modul cetak (biru tua dan jingga), sehingga situs terasa satu keluarga dengan modul. Posisi kiri/kanan untuk hak/kewajiban sengaja memakai properti fisik, tidak logis, karena terikat pada tangan (MWG `css`: "would I want this to flip in RTL?").

### 2.2 Token warna

Nilai kontras dihitung dengan rumus WCAG 2.x. Teks normal minimal 4,5:1; batas komponen UI minimal 3:1.

**Tema terang**

| Token | Nilai | Kontras pada kertas `#FBF8F3` | Catatan |
| --- | --- | --- | --- |
| `--warna-kertas` | `#FBF8F3` | — | Latar halaman (nuansa kertas) |
| `--warna-permukaan` | `#FFFFFF` | — | Kartu, dialog |
| `--warna-tinta` | `#1F2328` | 14,91 | Teks utama |
| `--warna-tinta-lembut` | `#57606A` | 6,03 | Teks sekunder |
| `--warna-garis` | `#7A838C` | 3,64 (3,85 pada putih) | Batas kolom isian, kartu interaktif |
| `--warna-garis-halus` | `#E4DED4` | dekoratif | Pemisah non-UI saja |
| `--warna-seimbang` | `#0E6B68` | 5,97 | Merek, tombol utama, "Keduanya"; teks putih 6,32 |
| `--warna-hak` | `#1F4FA3` | 7,33 | Teks putih 7,76 |
| `--warna-kewajiban` | `#A64B0A` | 5,46 | Teks putih 5,78 |
| `--warna-berhasil` | `#17763A` | 5,37 | Selalu dengan ikon centang |
| `--warna-bahaya` | `#B42318` | 6,21 | Selalu dengan ikon silang/peringatan |
| `--warna-peringatan` | `#8A5A00` | 5,59 | |
| `--warna-seimbang-muda` | `#E2F1EF` | latar | Teks toska di atasnya 5,44 |
| `--warna-hak-muda` | `#E7EEFB` | latar | Teks biru di atasnya 6,66 |
| `--warna-kewajiban-muda` | `#FCEFE3` | latar | Teks jingga di atasnya 5,12 |
| `--warna-di-atas-merek` | `#FFFFFF` | — | Teks dan ikon di atas warna merek (`--warna-seimbang`, `--warna-hak`, `--warna-kewajiban`), misalnya tombol utama |

**Tema gelap**

| Token | Nilai | Kontras pada kertas `#0F1720` | Catatan |
| --- | --- | --- | --- |
| `--warna-kertas` | `#0F1720` | — | |
| `--warna-permukaan` | `#17212B` | — | |
| `--warna-tinta` | `#E6EDF3` | 15,27 | |
| `--warna-tinta-lembut` | `#A8B3BF` | 8,48 | |
| `--warna-garis` | `#6E7A86` | 4,12 (3,72 pada permukaan) | |
| `--warna-garis-halus` | `#26323E` | dekoratif | |
| `--warna-seimbang` | `#5CC8C2` | 9,02 | Teks tombol `#0F1720` |
| `--warna-hak` | `#8DB5FF` | 8,75 | Teks tombol `#0F1720` |
| `--warna-kewajiban` | `#F6B26B` | 9,88 | Teks tombol `#0F1720` |
| `--warna-berhasil` | `#6FD08C` | 9,52 | |
| `--warna-bahaya` | `#FF8A80` | 7,90 | |
| `--warna-peringatan` | `#F2C35B` | 10,94 | |
| `--warna-seimbang-muda` | `#133332` | latar | |
| `--warna-hak-muda` | `#17263F` | latar | |
| `--warna-kewajiban-muda` | `#3A2614` | latar | |
| `--warna-di-atas-merek` | `#0F1720` | — | Teks dan ikon di atas warna merek |

Aturan penerapan:

- Deklarasikan `color-scheme: light dark` pada `:root` dan `<meta name="color-scheme" content="light dark">` di `<head>`. Token memakai `light-dark()` dengan cadangan sesuai panduan (MWG: `dark-mode`, `color`).
- Mode kontras tinggi Windows (*forced colors*): setiap kartu dan kolom isian **wajib** punya `border`, jangan hanya bayangan. Siapkan token cadangan kata kunci sistem (`CanvasText`, `ButtonText`, `Highlight`) di `@media (forced-colors: active)`.
- `accent-color: var(--warna-seimbang)` untuk kotak centang, radio, dan *slider* bawaan.
- `theme-color` dua nilai (terang `#FBF8F3`, gelap `#0F1720`) lewat `<meta name="theme-color" media="(prefers-color-scheme: …)">` (MWG: `browser-ui-theming`).

### 2.3 Tipografi

- **Huruf:** *Plus Jakarta Sans* (karya Tokotype, Jakarta; lisensi SIL OFL 1.1), versi variabel, di-*hosting* sendiri dalam format WOFF2 dengan *subset* Latin. Berat yang dipakai: 400, 600, 700, 800.
- **Huruf judul** (GT-01, GT-02): *League Spartan* tebal 700 (lisensi SIL OFL 1.1), satu berkas WOFF2 statis bersubset Latin. Ukuran ditulis langsung dengan `font-size-adjust: none` (`cqi` mengacu ke wadah `main`):
  - halaman depan `clamp(2.75rem, 1.2rem + 6cqi, 5.5rem)` dan Beranda `clamp(2.625rem, 1.2rem + 3.4cqi, 4.125rem)`, `line-height: 0.82` (GT-01);
  - `<h1>` stasiun, LKPD, halaman luring, dan 404: `clamp(2rem, 0.5rem + 6.6cqi, 4.75rem)`, `line-height: 0.95`, yaitu 32 px di HP sampai 76 px di laptop (GT-02);
  - `<h1>` halaman baca dan info (Ruang Baca, Bagian 1–4, Glosarium, Tentang, Mode Guru), yang judulnya lebih panjang: `clamp(2rem, 1.1rem + 2.8cqi, 3.25rem)`, `line-height: 1.05`, `text-wrap: balance` (GT-02);
  - angka besar (GT-02): nilai penggeser Amati, nilai hasil Uji dan kalkulator TP, angka timer Mode Guru, nomor LKPD di kartu kelompok, aba-aba napas STOP, dan nomor layanan *Butuh bantuan?*.

  Huruf cadangan bermetrik sama dari Arial Bold, jadi judul tidak bergeser saat huruf dimuat. *Hak* dan *Kewajiban* memakai miring buatan peramban karena League Spartan tidak punya versi miring (`docs/spek/GT-01.md` S7). Setiap halaman yang memakai huruf ini memuat `preload` berkasnya. Fitur pertama yang memasangnya di luar `index.html` juga memperbarui daftar baris `<head>` di `periksa-kerangka.mjs` dan pemeriksaan karakter di `periksa-huruf.py` (`docs/spek/GT-02.md` R10 butir 4).
- **Cadangan:** `system-ui, "Segoe UI", Roboto, sans-serif` dengan `font-size-adjust` agar tinggi-x stabil saat huruf web dimuat (MWG: `visually-stable-font-fallbacks`).
- **Ukuran:** semua dalam `rem`, tanpa `px`. Akar dokumen **tidak** diberi `font-size` (MWG: `typography`, `respect-os-text-scale`).

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--teks-kecil` | `0.875rem` | Keterangan, sumber |
| `--teks-isi` | `1rem` | Paragraf (tidak boleh lebih kecil) |
| `--teks-pengantar` | `1.125rem` | Paragraf pembuka. Di HP (wadah `main` < 40rem) pengantar pembuka halaman pola C memakai `--teks-isi`, kecuali halaman luring dan 404, agar kartu Nara pertama tetap di layar pertama (GT-02) |
| `--judul-3` | `clamp(1.125rem, 1rem + 0.5vw, 1.375rem)` | H3 |
| `--judul-2` | `clamp(1.375rem, 1.1rem + 1.2vw, 1.875rem)` | H2. Judul pita pola C memakai `clamp(1.5rem, 1.1rem + 1.6cqi, 2.25rem)` (GT-02) |
| `--judul-1` | `clamp(1.75rem, 1.2rem + 2.6vw, 3rem)` | H1. Sejak GT-02 `<h1>` halaman pola C memakai ukuran huruf judul di atas |
| `--tampilan` | `clamp(2rem, 1.2rem + 4vw, 4rem)` | Judul besar. Sejak GT-01 judul `index.html` memakai ukuran League Spartan di atas |
| `--proyektor` | `clamp(2.5rem, 1rem + 6vw, 6rem)` | Mode Guru (timer, pernyataan) |

Rasio maksimum/minimum setiap `clamp()` ≤ 2,5 agar zoom 200% tetap berfungsi (MWG: `typography`).

- `line-height: 1.5` untuk isi, `1.2` untuk judul (tanpa satuan).
- Lebar teks maksimum `65ch`.
- `text-wrap: balance` hanya pada H1–H3 dan judul kartu; `text-wrap: pretty` hanya pada paragraf bacaan. Jangan pada `*` (MWG: `improve-text-layout-and-legibility`).
- Penekanan memakai **tebal**, bukan HURUF KAPITAL. Rata kiri, tanpa *justify*. Pengecualian atas permintaan YAN: judul *Jalur Belajar* di Beranda dan ajakan gulir (GT-01), serta judul pita (`<h2>` setiap pita) di semua halaman pola C (GT-02), tampil kapital. Judul *Jalur Belajar* dan judul pita juga di tengah, dengan garis tiga warna (hak · seimbang · kewajiban) 4,5rem × 4px di bawahnya. Semuanya lewat CSS (`text-transform`, `letter-spacing: 0.08em`); teks HTML tetap huruf biasa.

### 2.4 Ruang, sudut, bayangan

| Token | Nilai |
| --- | --- |
| `--ruang-1` … `--ruang-8` | `0.25rem`, `0.5rem`, `0.75rem`, `1rem`, `1.5rem`, `2rem`, `3rem`, `4rem` |
| `--sudut-kecil` / `--sudut` / `--sudut-besar` / `--sudut-pil` | `0.5rem` / `0.75rem` / `1.25rem` / `999px` |
| `--bayangan-1` | `0 1px 2px rgb(0 0 0 / 0.06), 0 2px 8px rgb(0 0 0 / 0.06)` |
| `--bayangan-2` (angkat saat *hover*/tekan) | `0 4px 16px rgb(0 0 0 / 0.12)` |

`corner-shape: squircle` boleh dipakai sebagai peningkatan progresif (MWG: `css` §9).

### 2.5 Logo dan ilustrasi

- **Logo:** neraca sederhana. Piringan kiri jingga (kewajiban), piringan kanan biru (hak), tiang dan lengan toska. *Wordmark* "Neraca Warga" dengan Plus Jakarta Sans 800. SVG dibuat dengan bagian bernama (`#lengan`, `#piring-kiri`, `#piring-kanan`) agar dapat dianimasikan.
- **Ilustrasi:** SVG datar buatan sendiri, maksimal 3 warna token + netral. Warna memakai `currentColor` atau variabel CSS agar ikut tema gelap. Ukuran ≤ 30 KB per berkas.
- **Tokoh:** siswa SMP berseragam putih–biru tua, beragam (berjilbab, berkacamata, warna kulit beragam), ekspresif tetapi tidak karikatural.
- **Larangan:** adegan kekerasan, darah, senjata, foto siswa nyata, logo/merek nyata, gambar Buku Siswa.
- **Adegan per stasiun:** Mulai (siswa mengangkat tangan kanan/kiri), Amati (kaca pembesar di atas grafik), Selidiki (meja diskusi dengan LKPD), Uji (kartu soal dan centang), Renungkan (siswa duduk tenang), Berkarya (poster kampanye). Empat kasus: HP dengan gelembung komentar, gerbang dua sekolah, persimpangan jalan dengan helm, bukit hutan dan mata air.
- Ilustrasi dekoratif diberi `aria-hidden="true"`. Ilustrasi informatif diberi `role="img"` dan `<title>` (MWG: `accessibility` §6).
- **Aturan warna gambar** (hasil NW-02, rinciannya di `docs/aset/README.md` §3):
  - Warna yang ikut tema ditulis sebagai token dengan nilai cadangan tema terang, misalnya `fill="var(--warna-hak, #1F4FA3)"`.
  - **Warna tetap** hanya untuk tokoh: empat warna kulit (`#F1C8A4`, `#C98C5A`, `#8F5A36`, `#6B4428`), rambut `#2A201B`, putih `#FFFFFF` (kemeja, jilbab, kertas), biru tua seragam `#1E3354`, detail wajah `#1F2328`, dan garis tulisan di kertas `#57606A`. Warna kulit tidak berubah karena tema.
  - Benda di atas kertas putih memakai nilai tema terang dari token, karena kertasnya tetap putih di kedua tema. Cat jalan (zebra cross, marka) dan bola memakai putih tetap.
  - Bentuk yang warnanya hampir sama dengan latar diberi garis tepi `--warna-tinta`. Setiap pasangan warna bernilai minimal 3:1.
  - Gambar **tanpa tulisan** apa pun.
  - Bidang ilustrasi berasio **3:2** (`viewBox="0 0 360 240"`).

### 2.6 Ikon

- Set **Lucide** (lisensi ISC; berkas lisensi disertakan) ditambah tiga ikon khusus: hak (perisai), kewajiban (tangan memberi), neraca.
- Wajah Cek Perasaan (`ikon-wajah-senang` … `ikon-wajah-kesal`) dan ketiga ikon khusus (`ikon-hak`, `ikon-kewajiban`, `ikon-neraca`) berada di `sprite.svg` yang sama. Semua `id` simbol berawalan `ikon-`; daftar lengkapnya di `docs/aset/README.md` §6.
- Teknik: **SVG sprite dengan `<use>`** (`assets/ikon/sprite.svg`) yang mewarisi `currentColor`. Mesin ikon berbasis *container style queries* tidak dipakai karena fiturnya masih *Newly available* (MWG: `icons`).
- Tombol yang hanya berisi ikon wajib punya nama aksesibel. Ikon dekoratif diberi `aria-hidden="true"`.

### 2.7 Nara, pemandu dua arah

- **Wujud:** neraca orisinal yang ramah. Tiang toska (`--warna-seimbang`) dengan wajah sederhana di bagian atas, lengan toska, piringan kiri jingga (kewajiban), dan piringan kanan biru (hak), sesuai §2.1. Tanpa tangan, tanpa pakaian, tanpa teks di dalam gambar.
- **Larangan:** tidak meniru tokoh film, kartun, atau acara mana pun; tidak berekspresi marah, mengejek, atau sedih berlebihan; tidak dipakai untuk menggambarkan kekerasan.
- **Berkas:** satu SVG `assets/gambar/nara/nara.svg` (≤ 15 KB) dengan bagian bernama memakai atribut `data-bagian`: `tiang`, `lengan`, `piring-kiri`, `piring-kanan`, `wajah`. Ekspresi wajah berupa kelompok alternatif `data-wajah="menyapa|bertanya|berpikir|seimbang|miring|empati"`. Berkas **tanpa** `<style>`, atribut `style`, `<script>`, atau atribut `on*`, karena SVG ini disisipkan ke halaman dan harus lolos CSP. Warna tertanam sebagai variabel token di `nara.svg` (wajah memakai `--warna-permukaan`); `utama.css` mengatur pose dan gerak.
- **Enam pose** (dipasang lewat atribut `pose` pada `<nw-nara>`):

| Pose | Lengan | Wajah | Kapan dipakai (02 §0.4) |
| --- | --- | --- | --- |
| menyapa | datar, sedikit bergoyang sekali | mata terbuka, senyum | sapaan, pendapat |
| bertanya | datar | alis sedikit naik | gelembung berisi pertanyaan |
| berpikir | bergoyang pelan ±2° (berhenti setelah 3 dtk) | mata melirik ke atas | menunggu jawaban isian atau *slider* |
| seimbang | bergoyang kecil lalu datar | senyum lebar | jawaban tepat, penutup |
| miring | miring ±8° ke satu sisi, lalu kembali datar | mulut lurus, tetap ramah | jawaban belum tepat |
| empati | datar, sedikit turun | mata lembut, senyum kecil | perasaan dan topik sensitif |

- **Ukuran:** 48 px di samping gelembung kartu percakapan; 160–220 px di Beranda. Semua pose harus terbaca jelas pada 48 px.
- **Aksesibilitas:** SVG Nara dekoratif (`aria-hidden="true"`), karena maknanya selalu ada di teks gelembung. Gelembung diawali label tersembunyi "Nara:".
- **Gerak:** lengan memakai properti `rotate` dengan `transform-origin` di poros tiang dan kurva pegas `linear()` yang ditulis langsung (§6.1). Saat gerak dikurangi, pose berganti tanpa gerak.
- Di Beranda, Nara sekaligus menjadi neraca interaktif IM-02. Logo situs tetap neraca tanpa wajah.

## 3. Tata letak dan responsif

- **Mobile-first.** Satu kolom di bawah ±48rem. Dua kolom (konten + samping) hanya di panggung LKPD: daftar langkah tegak di samping panel bila panggung ≥ 46rem; lebih sempit dari itu, daftar bergulir mendatar di atas panel. Ruang Baca tidak memakai kolom samping; navigasi antarbagian berupa pita di akhir halaman (GT-02, §11.5).
- Wadah halaman `max-inline-size: 72rem`; kolom teks `65ch`.
- **Pola C, *Panggung*** (GT-02, keputusan YAN; contoh di folder `contoh/`, rincian per halaman di §11):
  - Setiap bagian halaman adalah **pita** selebar layar: `<section>` anak langsung `<main>`, tanpa `100vw` (MWG `css-layout`). Isinya berada di wadah 72rem. Teks dan kartu Nara selebar 65ch, sedangkan panggung kegiatan (widget, tabel lebar, kisi kartu) sampai 56rem. Keduanya di tengah pita, dan teksnya rata kiri.
  - Teks satu pita dibungkus satu pembungkus, dan batas `65ch` dipasang di pembungkus itu, bukan di tiap anak. Dengan begitu tepi kiri dan kanan teks berukuran lain (pengantar, judul kecil) tetap sejajar.
  - Latar pita hanya bertukar token, tanpa `color-scheme` per pita (MWG `component-specific-light-dark-theme`). `--warna-permukaan` dan `--warna-seimbang-muda` bergantian; pita lain boleh memakai `--warna-kertas`. Pita *Butuh bantuan?* memakai `--warna-hak-muda`. Dua pita bersebelahan tidak pernah berlatar sama.
  - Semua token teks (§2.2) ≥ 4,5:1 dan `--warna-garis` ≥ 3:1 terhadap keempat latar itu, di tema terang dan gelap (dihitung di GT-02).
  - Jarak dalam pita `clamp(2rem, 1rem + 4cqi, 4rem)` atas dan bawah, dengan garis `--warna-garis-halus` di tepi atas pita.
  - Panggung kegiatan berlatar `--warna-permukaan`, bergaris `--warna-garis-halus`, dengan bayangan `--bayangan-2`.
  - **Dasar di `utama.css`** (GT-03, lapisan `pola-c` sesudah `halaman`): `<main class="halaman-babak">` (wadah *container query*), pita `section.babak` dengan isi `div.babak-isi`; pembuka `babak-pembuka` (halaman baca: `babak-pembuka-baca`; halaman luring dan 404: `babak-pembuka-khusus`); latar `babak-permukaan`, `babak-toska`, `babak-biru`; judul `judul-baca`, `judul-stasiun`, `judul-babak`; bacaan `potongan-baca`. Isi pita bertanda `data-muncul` memudar masuk saat digulir (`inti/muncul.js`, cara GT-01); isi yang berisi tautan atau tombol hanya memudar, tanpa naik. NW-06 s.d. NW-11 memakai kelas yang sama.
  - **Pita yang belum terbuka** (kartu Nara belum dicapai dan potongan `hidden="until-found"`) menciut tanpa jarak dan garis, tetapi tidak pernah `display: none`, agar *Cari di halaman* tetap menemukan potongannya. Selama kartu Nara pertama belum tergambar, pita di bawah pembuka belum terlihat (paling lama 3 detik), agar kartu yang datang belakangan tidak menggeser isi (CLS; `docs/spek/GT-03.md` S5).
- Komponen menyesuaikan diri lewat **container queries**, bukan *media query* lebar layar. *Media query* hanya untuk jenis input (`pointer: coarse`) dan preferensi pengguna (MWG: `form-factor-adaptation`).
- Kisi kartu: `grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr))`.
- Target sentuh: minimal 24×24 px, dan **44×44 px** pada `pointer: coarse` (MWG: `form-factor-adaptation`).
- Tidak ada pengguliran horizontal pada lebar 320 px. Tabel lebar boleh bergulir di wadahnya sendiri (`role="region"`, `tabindex="0"`, nama aksesibel) atau berubah menjadi tumpukan (MWG: `responsive-table`).
- **Teks diperbesar** (GT-02, layar 320 px dengan teks 200 %): kisi satu kolom ditulis `grid-template-columns: minmax(0, 1fr)`, bukan hanya `display: grid`, agar kolomnya tidak melebar mengikuti kata atau baris terpanjang. Anak kisi yang diratakan `justify-items: start` diberi `max-inline-size: 100%`. Kata panjang lalu dipatahkan oleh `overflow-wrap: break-word` situs. `overflow-wrap: anywhere` hanya untuk tautan dan kode. Tabel kunci-nilai berada di pembungkus bergulir seperti tabel lain (MWG `css-layout`, `form-factor-adaptation`, `respect-os-text-scale`; `docs/spek/GT-02.md` T6 butir 19).
- `viewport-fit=cover` + `env(safe-area-inset-*)` untuk bilah bawah. `scroll-padding-bottom` setinggi bilah agar elemen terfokus tidak tertutup.

## 4. Navigasi

| Bagian | Perilaku | MWG |
| --- | --- | --- |
| Kepala halaman | *Sticky*, satu baris, tinggi < 12% layar. Berisi logo, tautan Jalur, Ruang Baca, Glosarium, pil *Saya guru* (mulai lebar 768 px), tombol Menu; garis tiga warna (hak · seimbang · kewajiban) di bawahnya. Selalu tampil saat menggulir (GT-01, permintaan YAN; peningkatan "menyingkir saat menggulir turun" dihapus). Peningkatan: bayangan tipis setelah halaman digulir lewat *scroll-state query*. Tampilan halaman depan `index.html` tanpa kepala | `content-first-noise-reduction`, `navbar`, `scroll-position-aware-elements` |
| Menu (layar sempit) | Laci samping memakai `<dialog>` + `showModal()`; berisi tautan semua halaman, Mode Guru, Tentang, sakelar tema, Hapus data | `navigation-drawer` |
| Penanda stasiun | "Stasiun 3 dari 6" + enam titik berlabel; titik aktif memakai bentuk berbeda, tidak hanya warna. Pola C (GT-02): bila wadah `main` ≥ 48rem, titik menjadi jalur enam stasiun yang menampilkan nama stasiun; di HP tetap titik | `accessibility` |
| Bilah bawah (layar sempit) | Tombol *Sebelumnya* / *Berikutnya*; aman dari *safe area*. Pola C (GT-02): *Berikutnya* berupa pil hijau berhuruf putih (`--warna-pintas`, sama di kedua tema); di mode kontras tinggi bergaris 2px `ButtonText` | `form-factor-adaptation` |
| Tautan lewati | "Lewati ke konten utama", tautan pertama di halaman | `accessibility` §1 |
| Halaman aktif | `aria-current="page"` + garis bawah tebal | `navbar` |

## 5. Komponen

| Komponen | Ketentuan utama | MWG |
| --- | --- | --- |
| Tombol | `<button>` untuk aksi, `<a>` untuk pindah halaman. Keadaan *hover*, tekan (`scale: 0.97`), fokus (`outline` 3px, `outline-offset` 3px) tampak berbeda. Tidak memakai `disabled` bila fokus harus tetap, gunakan `aria-disabled` | `natural-interactions`, `accessibility` |
| Kartu stasiun/kasus | Satu tautan tujuan; seluruh kartu dapat diketuk tanpa merusak semantik; status progres berupa teks + ikon | `card` |
| *Chip* pilihan | Kotak centang asli dalam `<label>` bergaya *chip* (`label:has(:checked)`), dikelompokkan `<fieldset>` + `<legend>`. Terpilih: garis dan latar toska ditambah garis luar 2 px; tebal huruf, *padding*, dan lebar tidak berubah (NW-06, catatan masalah no. 16) | `checkbox`, `forms`, `card` |
| Ubin pilihan (wajah Cek Perasaan, tombol permainan) | Radio asli tersembunyi secara visual di dalam `<label>` (wajah) atau `<button>` asli (permainan). Terpilih ditandai kelas `dipilih` dari JavaScript: garis dan latar warna sisi, ditambah ikon centang di pojok sebagai tanda bukan-warna; di mode kontras tinggi garisnya `Highlight` (NW-06) | `card`, `child-state-based-styling`, `forms` |
| Dialog | `<dialog>` + `showModal()`; tutup dengan `<form method="dialog">`; tanpa `role="dialog"`, tanpa *focus trap* buatan; `closedby="any"` sebagai peningkatan; cegah gulir latar dengan CSS panduan | `dialog`, `animate-to-from-top-layer`, `prevent-page-scroll-under-modal-dialog`, `light-dismiss-a-dialog` |
| Definisi istilah | Tombol istilah membuka `popover="auto"` via `popovertarget`; di layar sempit tampil sebagai lembar bawah, di layar lebar sebagai kartu tengah (tanpa *anchor positioning*). Berisi istilah, definisi, tautan ke glosarium, dan tombol *Tutup*. Dibangun sebagai `<dialog popover="auto">` (non-modal); setelah istilah diaktifkan, fokus pindah ke definisi dan kembali ke istilah saat ditutup; `aria-expanded` pada tombol istilah mengikuti peristiwa `toggle` (NW-05) | `tooltip` (bagian *toggletip*; menggantikan ID lama `interest-triggered-tooltips`), `content-first-noise-reduction` |
| Notifikasi (*toast*) | `popover="manual"`; hanya untuk lencana dan pembaruan versi; isinya juga tersedia di tempat lain; tidak muncul saat dialog modal terbuka | `persistent-toast-notifications` |
| Status simpan | Teks kecil "Tersimpan di perangkat ini" di bawah kolom (`.status-simpan`, terlihat), dan diumumkan sekali per sesi ketik lewat satu *live region* halaman (`#pengumuman`), dengan *debounce* (`<nw-simpan>`, NW-06) | `accessibility` §8 |
| Akordeon | `<details>`/`<summary>`, tanpa judul di dalam `summary`; eksklusif dengan atribut `name` sebagai peningkatan; animasi buka lewat `::details-content` sebagai peningkatan | `accordion`, `animate-to-intrinsic-sizes` |
| Kegiatan Ruang Baca (NW-07) | Panggung putih `.kegiatan` seperti stasiun (`baca.css`). Keadaan terpilih dan selesai ditandai ikon, warna, dan garis luar, tanpa mengubah ukuran. Umpan balik permainan berikon (centang hijau bila tepat, info bila belum). Pilihan *Siapa* yang sudah dijawab: pilihan siswa bergaris dan bersilang bila belum tepat, jawaban tepat bergaris hijau, pilihan lain redup. Dialog pasal sama dengan dialog Hapus data | `card`, `accordion`, `dialog`, `animate-to-from-top-layer` |
| Bilah progres | `<progress>` bergaya kustom; label teks di dekatnya | `progress` |
| Cincin progres | Untuk timer dan ringkasan progres; `@property` sebagai peningkatan | `progress-ring` |
| *Slider* tebakan | `<input type="range">` asli dengan label dan nilai tampil besar; nilai berformat di `aria-valuetext`. Jalur 0,5 rem, isi toska mengikuti nilai, pegangan 1,5 rem bertepi putih seperti contoh (gaya `::-webkit-slider-*` dan `::-moz-range-*` terpisah); tinggi kotak 2,75 rem untuk target sentuh; di mode kontras tinggi kembali ke tampilan asli peramban (NW-06) | `slider`, `brand-consistent-forms` |
| Langkah LKPD | Daftar `<ol>` langkah + satu `<section>` aktif; fokus pindah ke judul langkah saat berganti karena tindakan siswa (tidak saat halaman dibuka). Langkah yang sudah dicapai menjadi tombol yang dapat diketuk; langkah aktif `aria-current="step"`; langkah selesai berikon centang dan bertulisan tersembunyi "(selesai)" (NW-08, P8) | `html` §6, `accessibility` |
| Soal kuis (NW-09) | Satu soal per layar di panggung `.kegiatan`. Teks soal `<p tabindex="-1">` menerima fokus saat soal berganti karena tindakan siswa (*Siap!*, *Soal berikutnya*, ulangan), bukan saat halaman dibuka. Empat opsi berupa `<button>` asli tinggi minimal 4,75 rem dalam `<ol>` yang dinamai teks soal (`aria-labelledby`); huruf opsi dalam lingkaran (`aria-hidden`), huruf yang terbaca ada di teks tersembunyi. Setelah memilih, keempat opsi `aria-disabled="true"` (tetap dapat difokus, klik diabaikan): pilihan tepat bergaris dan berlatar toska muda dengan ikon centang; pilihan belum tepat bergaris putus-putus warna bahaya dengan ikon silang; jawaban yang tepat ditandai bila pilihan belum tepat; opsi lain redup. Keadaan juga ditulis sebagai teks tersembunyi ("jawabanmu, tepat" dan sebagainya). Pembahasan di gelembung Nara (N-UJI-02) menerima fokus. Bilah sepuluh ruas hiasan (`aria-hidden`); posisi dibaca dari teks "Soal n dari 10" | `forms`, `accessibility` §5, `progress`, `card` |
| Hasil kuis (NW-09) | Nilai besar League Spartan dengan angka berlebar tetap (`tabular-nums`, lebar minimal 2 karakter) agar hitung naik tidak menggeser isi; batang TP dari HTML/CSS dengan angka di sampingnya (bukan warna saja); judul pita *Hasil* menerima fokus dan nilai diumumkan sekali lewat `#pengumuman` | `progress`, `accessibility` §6, §8 |
| Kolom isian | Label di atas; petunjuk di atas kolom dan dihubungkan `aria-describedby`; validasi muncul setelah interaksi (`:user-invalid`); `field-sizing: content` sebagai peningkatan dengan cadangan `rows="4"` | `forms`, `validate-input-after-interaction`, `form-fields-automatically-fit-contents`, `accessible-error-announcement` |
| Tabel | `<caption>`, `<th scope>`; tumpuk di layar sempit | `responsive-table`, `accessibility` |
| Grafik batang | HTML/CSS (bukan *canvas*), dalam `<figure>` + `<figcaption>` + tabel data alternatif di `<details>` | `accessibility` §6 |
| Tombol salin | Ikon berganti ke centang + gelembung "Disalin!" yang juga menjadi *live region*; tidak dinonaktifkan saat umpan balik | `copy-button` |
| Sakelar tema | Tiga status: Otomatis / Terang / Gelap; disimpan; tanpa kedip tema saat dimuat | `dark-mode-toggle` |
| Indikator progres baca | Bilah tipis di atas halaman Ruang Baca, dekoratif, hanya bila *scroll-driven animations* didukung | `scroll-progress-indicator` |
| Kartu percakapan (`<nw-tanya>`) | Kartu di alur halaman, bukan jendela mengambang. Gelembung Nara di kiri dengan avatar 48 px (latar `--warna-permukaan`, batas `--warna-garis`); gelembung jawaban di kanan (latar `--warna-seimbang-muda`, batas `--warna-seimbang`, teks `--warna-tinta`). Label tersembunyi "Nara:" dan "Jawabanmu:". Pertanyaan berupa teks ber-`id`; pilihan tunggal adalah `<button>` asli dalam grup `role="group"` + `aria-labelledby`; pilihan banyak memakai `fieldset` + kotak centang + tombol *Kirim jawaban*; *slider* dan isian memakai kontrol asli + *Kirim jawaban*. Setelah menjawab, kontrol diganti gelembung jawaban (bukan sekadar dinonaktifkan), lalu fokus pindah ke gelembung tanggapan (`tabindex="-1"`). Ucapan Nara **tidak** dimasukkan ke *live region*, karena fokus sudah membacakannya. Indikator berpikir (tiga titik, ≤ 600 md) diberi `aria-hidden` dan dilewati saat gerak dikurangi. Kartu draf hanya tampil dengan `?pratinjau=draf` | `accessibility` (§5 kelola fokus, §8 jangan umumkan keadaan antara), `natural-interactions`, `animate-element-entry-exit`, `forms`, `checkbox`, `slider`, `custom-elements`, `accessible-web-components` |
| Potongan teks (baca sambil ditanya) | Potongan berikutnya diberi `hidden="until-found"` sebagai peningkatan agar tetap dapat ditemukan lewat *Cari di halaman*; pengendali `beforematch` menandai potongan itu terbuka. Jangan memberi `display`/`visibility` pada elemen bertanda; batas dan latar dipasang di pembungkus anak. Tanpa dukungan, dipakai `hidden` biasa. Tombol *Tampilkan semua teks* selalu ada di bawah judul bagian | `search-hidden-content` |
| Rekap perjalanan | Daftar `<ol>` bernomor dengan ikon stasiun dan teks; baris tanpa data tidak dirender | `accessibility`, `motion` |

## 6. Gerak

### 6.1 Token

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--durasi-cepat` | `120ms` | Warna, tekan tombol |
| `--durasi` | `200ms` | Muncul/hilang komponen |
| `--durasi-lambat` | `320ms` | Kartu permainan, dialog |
| `--durasi-grafik` | `600ms` | Batang grafik tumbuh |
| `--ease-keluar` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Umum |

Kurva pegas ditulis **langsung** di deklarasi, didahului cadangan kata kunci, dan **tidak** lewat variabel CSS (MWG: `natural-interactions`, `physics-based-easing`):

```css
.token-jatuh {
  animation: jatuh var(--durasi-lambat) ease-out both;
  animation: jatuh var(--durasi-lambat) linear(0, 0.45 15%, 1.08 35%, 0.97 55%, 1.01 75%, 1) both;
}
```

### 6.2 Aturan

1. Animasikan hanya `transform` (lebih disukai properti individual `translate`, `rotate`, `scale`) dan `opacity` (MWG: `motion`, `individual-transform-properties`).
2. Gerak spasial hanya aktif di dalam `@media (prefers-reduced-motion: no-preference)`. Perubahan warna dan opasitas boleh tetap ada. **Jangan** memakai `animation-duration: 0.01ms` global (MWG: `motion`).
3. Saat gerak dimatikan, elemen tetap berakhir di keadaan akhirnya. Kode yang menunggu `animationend` harus tetap melanjutkan bila `getAnimations()` kosong.
4. Tidak ada kedip lebih dari 3 kali per detik, dalam kondisi apa pun.
5. Animasi yang berjalan lebih dari 5 detik (napas STOP, timer) hanya mulai setelah diketuk dan selalu punya tombol jeda. **Pengecualian tertulis (GT-01, keputusan YAN P5):** animasi dekoratif di halaman depan (kerumunan warga, IM-34) boleh mulai sendiri bila (a) tombol jeda terlihat di layar pertama dan menjadi kontrol pertama, (b) gerak berhenti sendiri saat tab tidak terlihat atau panggung di luar layar, (c) tidak ada yang berkedip, dan (d) gerak dikurangi menampilkan gambar diam.
6. Masuk/keluar komponen memakai `@starting-style` + `transition-behavior: allow-discrete` (ditulis terpisah dari *shorthand*) + `overlay` untuk lapisan atas (MWG: `animate-element-entry-exit`, `animate-to-from-top-layer`).
7. Transisi antarhalaman memakai *cross-document view transitions*, hanya dalam `no-preference`; arah **maju** (ke stasiun berikutnya) bergeser ke kiri, **mundur** bergeser ke kanan (MWG: `cross-document-transitions`, `directional-navigation-transitions`, `consistent-cross-document-transitions`).
8. Gelembung percakapan masuk dengan geser 8 px + `opacity` dalam `--durasi`. Lengan Nara hanya memakai `rotate`. Goyangan pose *berpikir* berhenti sendiri setelah 3 detik.
9. Pindah dari halaman depan ke Beranda di `index.html` memakai *View Transitions* satu dokumen (judul berpindah, kepala turun), dengan cadangan `@starting-style` yang hanya berjalan saat pindah, bukan saat halaman dimuat. Gerak dikurangi: langsung tanpa animasi (GT-01).
10. Efek muncul saat masuk layar (GT-01) memudar dan naik paling jauh 26 px, **sekali**, dalam 1,2 detik. Kelasnya dipasang skrip, jadi tanpa JavaScript, saat gerak dikurangi, dan saat dicetak isi langsung tampil. Elemen yang menerima fokus langsung tampil. Di halaman pola C (GT-02), efek ini dipasang pada setiap anak isi pita yang belum terlihat saat halaman dibuka. Garis tiga warna judul pita tergambar dari tengah (`scale`, 0,8 detik, jeda 0,35 detik), hanya di `no-preference`.
11. Isi yang dimuat belakangan tidak boleh menggeser isi yang sudah terlihat (anggaran CLS 04 §13). Contoh: pembuka Beranda mulai dari atas, bukan di tengah, dan Nara besar serta ajakan gulir baru tampak setelah kartu Nara tergambar (GT-01). Penahan gulir bawaan peramban dibiarkan aktif, sehingga Beranda yang dibuka ke `#jalur` tetap menampilkan *Jalur Belajar* tepat di bawah kepala walau kartu Nara di atasnya tergambar belakangan (04 §11).

## 7. Suara dan getar

Versi 1.0 tidak memakai suara. Opsi suara (P2) bawaannya mati dan hanya untuk Mode Guru (bunyi lembut saat timer habis). Getar perangkat tidak dipakai.

## 8. Mode proyektor (Mode Guru)

- Tombol **Tampilan proyektor** menambah kelas `mode-proyektor` pada `<html>`. Huruf memakai `--proyektor`, kontras dinaikkan (teks `--warna-tinta` di atas `--warna-permukaan`), dan semua elemen dekoratif disembunyikan.
- Timer terbaca dari belakang kelas: angka minimal setinggi `--proyektor`.
- Dapat dikendalikan dengan keyboard: `Spasi` mulai/jeda timer, `→` segmen berikutnya, `←` segmen sebelumnya. Pintasan hanya aktif saat fokus tidak berada di kolom isian dan diumumkan di bantuan layar.
- **Sejak NW-11** (`docs/spek/NW-11.md` S5, keputusan YAN P10 dan G2-2): pintasan hanya berlaku di tampilan proyektor; `Esc` keluar dari tampilan proyektor dan fokus kembali ke tombolnya. Pintasan tidak berlaku saat fokus di tombol, tautan, ringkasan lipatan, kolom isian, daftar tab, atau dialog, dan tidak dengan tombol pengubah. Barisnya tampil di pembuka ringkas sebagai `<kbd>`. Tampilan proyektor menyembunyikan kepala, kaki, pita selain *Segmen yang berjalan*, dan teks keterangan yang tidak dibaca kelas (keterangan sakelar, kalimat kegiatan panel, petunjuk *ice breaking*, tautan halaman siswa), sehingga ketujuh panel muat tanpa gulir di 1280 × 720 dan 1920 × 1080.
- **Mode kelas** (sakelar di `guru.html`, disimpan di pengaturan) mengubah perilaku kartu percakapan di halaman siswa sesuai 02 §15.10: guru mengetuk jawaban kelas, kartu isian memakai tombol *Ungkap*, dan tidak ada jawaban yang disimpan. Halaman siswa menampilkan pita kecil "Mode kelas aktif: jawaban tidak disimpan" dengan tombol *Matikan*.

## 9. Cetak

`assets/css/cetak.css` dimuat dengan `media="print"` (MWG: `performance`: pisahkan CSS lewat atribut `media`).

- Sembunyikan navigasi, tombol, ilustrasi dekoratif, dan bilah.
- Ukuran isi 11–12 pt, A4, margin 2 cm, kepala cetak: "Neraca Warga · LKPD {n} · Kelompok …".
- **LKPD kosong:** teks kasus + pertanyaan + garis jawaban.
- **LKPD terisi (Ringkasan):** jawaban kelompok + pasal + upaya + evaluasi.
- Soal kuis tanpa kunci (versi siswa) dan dengan kunci (versi guru).
- Rubrik dalam tabel penuh.
- Hindari pemenggalan di tengah kartu/tabel (`break-inside: avoid`).

## 10. Katalog interaksi kecil

Kolom **Gerak berkurang** menjelaskan perilaku saat `prefers-reduced-motion: reduce`.

| ID | Interaksi & tempat | Pemicu → respons | Aksesibilitas | Gerak berkurang | MWG | P |
| --- | --- | --- | --- | --- | --- | --- |
| IM-01 | **Umpan balik tombol** (semua tombol & kartu) | *Hover*: bayangan naik; tekan: `scale 0.97`; fokus: cincin `outline`. Kombinasi keadaan tetap terbedakan | Cincin fokus kontras ≥ 3:1; tidak bergantung *hover* | Tanpa `scale`; warna tetap | `natural-interactions` | P0 |
| IM-02 | **Neraca Beranda** (Nara) | Ketuk/arahkan ke salah satu piringan Nara → lengan miring ±6° ke arah itu lalu kembali seimbang dengan kurva pegas; label "Hak" atau "Kewajiban" muncul di bawah piringan | Tombol dengan nama "Miringkan ke hak" / "Miringkan ke kewajiban"; dapat dengan keyboard | Lengan tidak berputar; hanya label muncul | `physics-based-easing`, `individual-transform-properties` | P1 |
| IM-03 | **Cek Perasaan** (Mulai) | Pilih wajah → wajah membesar sedikit dengan pegas, respons muncul pelan di bawah | Grup radio asli; respons di `role="status"` | Tanpa membesar; respons langsung | `forms`, `physics-based-easing` | P0 |
| IM-04 | **Kartu Hak atau Kewajiban?** (Mulai) | Pilih tombol → kartu meluncur ke arah pilihan (kanan = hak, kiri = kewajiban, atas = keduanya), token jatuh ke piringan **jawaban yang tepat** (butir keduanya: satu token ke setiap piringan), kartu berikutnya masuk. Benar: ikon centang + warna; belum tepat: ikon info + penjelasan. Opsional (P2): geser kartu ke kanan/kiri dengan `touch-action: pan-y` | Tiga `<button>` selalu ada; hasil diumumkan lewat `role="status"`; fokus kembali ke kartu baru | Kartu berganti tanpa meluncur; token muncul tanpa jatuh | `animate-element-entry-exit`, `physics-based-easing` | P0 |
| IM-05 | **Neraca seimbang** (akhir permainan) | Setelah 14 kartu, lengan neraca bergoyang kecil lalu diam datar; teks "Seimbang!" | Ringkasan skor sebagai teks | Neraca langsung datar | `motion` | P0 |
| IM-06 | **Tebak dulu!** (Amati) | Geser *slider* → angka tebakan berubah langsung; tekan *Lihat kenyataannya* → batang 2025 tumbuh ke 641, garis tebakan tetap terlihat sebagai pembanding, pesan muncul | *Slider* asli berlabel; pesan di `role="status"`; tabel data alternatif | Batang langsung tampil penuh | `slider`, `motion` | P0 |
| IM-07 | **Batang tumbuh saat terlihat** (grafik JPPI & PISA) | Batang tumbuh dari 0 ketika grafik masuk layar | Nilai selalu tertulis di batang | Batang langsung penuh; peningkatan hanya bila `animation-timeline: view()` didukung | `scroll-entry-exit-effects` | P1 |
| IM-08 | **Fasad video** (Amati) | Ketuk gambar sampul (berkas lokal) → *iframe* `youtube-nocookie.com` dimuat dan siap diputar; fokus pindah ke *iframe* | Tombol "Putar video: …"; *iframe* ber-`title`; ringkasan teks di bawah | Tanpa transisi | `lazy-load-video-and-audio`, `privacy` | P0 |
| IM-09 | **Chip tanggapan** (Amati, LKPD) | Ketuk *chip* → ikon centang "muncul" dan warna berubah | Kotak centang asli dalam `fieldset` | Tanpa efek muncul | `checkbox` | P0 |
| IM-10 | **Kartu Masalah** (Ruang Baca 1) | Ketuk kartu → isi masalah terbuka di tempat dengan transisi tinggi; tombol "Selidiki kasusnya" muncul | Tombol `aria-expanded` atau `<details>`; isi tetap ada di DOM | Buka tanpa transisi | `accordion`, `animate-to-intrinsic-sizes` | P1 |
| IM-11 | **Pasangan Seimbang** (Ruang Baca 2) | Ketuk hak (terpilih, terangkat) → ketuk kewajiban. Tepat: kedua kartu menyatu, neraca mini tetap datar, "Seimbang!". Belum tepat: kartu bergoyang pelan, neraca mini miring sesaat. (P2: seret dengan *pointer capture* sebagai alternatif) | Semua kartu `<button>` dengan `aria-pressed`; hasil di `role="status"`; urutan fokus sama dengan urutan tampil (kolom Kewajiban lalu Hak), boleh mulai dari kolom mana pun (NW-07 P4) | Tanpa goyang/miring; hanya ikon + teks | `physics-based-easing`; P2: `drag-and-drop` (pola *pointer capture* & `Escape`), tidak dibuat di NW-07 (P5) | P0 |
| IM-12 | **Peta Pasal** (Ruang Baca 3, LKPD) | Kotak 28A–28J + pasal lain; ketuk → dialog berisi pokok pengaturan dan jenis (hak/kewajiban/keduanya); kotak yang sudah dibuka diberi centang; kolom cari menyaring kotak secara langsung | `<search>` + label; dialog native; jumlah hasil diumumkan dengan *debounce* | Dialog muncul tanpa membesar | `dialog`, `html` (`<search>`), `accessibility` §8 | P0 |
| IM-13 | **Pohon Peradilan** (Ruang Baca 4) | Cabang dapat dibuka-tutup; garis cabang tergambar saat dibuka | `<details>` bersarang, tanpa judul di `summary` | Tanpa gambar garis bergerak | `accordion` | P1 |
| IM-14 | **Siapa yang Menangani?** (Ruang Baca 4) | Kartu situasi + pilihan lembaga; pilih → umpan balik + alasan; skor akhir | Grup tombol; hasil di `role="status"` | Tanpa transisi kartu | `animate-element-entry-exit` | P1 |
| IM-15 | **Istilah bertitik** (bacaan & kasus) | Ketuk istilah → lembar definisi muncul dari bawah (layar sempit) atau kartu tengah (layar lebar) | Tombol istilah; `popover="auto"`; `Esc` menutup; fokus kembali | Muncul tanpa geser | `tooltip` (bagian *toggletip*), `content-first-noise-reduction` | P1 |
| IM-16 | **Langkah LKPD** (Selidiki) | Lanjut → langkah aktif berganti dengan geser pendek; daftar langkah mencentang langkah selesai; *Butuh petunjuk?* membuka satu petunjuk per ketukan dengan penghitung "Petunjuk 1/3" | Fokus ke judul langkah baru; petunjuk di `role="status"` | Berganti tanpa geser | `animate-element-entry-exit`, `html` §6 | P0 |
| IM-17 | **Penghitung upaya** (LKPD L6) | Setiap upaya ditambah → lencana "2 upaya ✓ minimal terpenuhi" berubah dari abu-abu ke toska | Teks berubah + ikon; diumumkan sekali saat syarat terpenuhi | Tanpa animasi warna | `forms` | P0 |
| IM-18 | **Status tersimpan** (LKPD, refleksi) | Setelah berhenti mengetik ±800 md → "Tersimpan di perangkat ini" muncul pelan lalu meredup | Satu `role="status"` per halaman, *debounce* | Tanpa memudar | `accessibility` §8 | P0 |
| IM-19 | **Umpan balik kuis** (Uji) | Pilih jawaban → opsi terkunci. Benar: centang memantul + semburan kecil 8 titik toska (≤ 600 md). Belum tepat: kartu bergoyang 2 kali (≤ 300 md), jawaban benar ditandai, pembahasan terbuka | Pembahasan dibacakan karena fokus pindah ke gelembung Nara (bukan lewat *live region*, sesuai ketentuan kartu percakapan §5); keadaan opsi ditulis sebagai teks tersembunyi; ikon + teks, bukan warna saja (NW-09) | Tanpa pantul, semburan, dan goyang | `motion`, `physics-based-easing` | P0 |
| IM-20 | **Hitung naik skor** (Uji) | Angka skor naik dari 0 ke nilai akhir (≤ 800 md), batang TP 1 & TP 2 terisi | Nilai akhir diumumkan sekali lewat `#pengumuman` ("Nilai latihan n dari 100."), sebelum pengumuman lencana; angka berlebar tetap sehingga hitung naik tidak menggeser isi (NW-09) | Angka langsung tampil, batang langsung penuh | `motion` | P1 |
| IM-21 | **Lencana didapat** (semua stasiun) | Saat syarat terpenuhi → notifikasi kecil dengan ikon lencana "muncul"; daftar lencana di Beranda | `popover="manual"`; teks juga tampil di Beranda; ditunda bila dialog terbuka | Muncul tanpa membesar | `persistent-toast-notifications` | P1 |
| IM-22 | **Napas STOP** (Renungkan) | Tekan *Mulai* → lingkaran membesar 4 dtk (Tarik napas), diam 2 dtk (Tahan), mengecil 6 dtk (Hembuskan), 3 siklus; piringan Nara naik dan turun mengikuti napas; tombol *Jeda*. Dibangun di NW-10 (`komponen/nw-napas.js`): tab tersembunyi menjeda napas; hitungan memakai `performance.now()`. | Aba-aba teks besar berganti; tidak diumumkan berulang; tombol jeda tanpa `aria-pressed` bila label berganti | Lingkaran diam; hanya aba-aba teks dan hitung mundur | `motion` | P1 |
| IM-23 | **Catatan Tempel** (Renungkan) | Kartu bergaya kertas tempel sedikit miring (−1,5°); saat difokus menjadi lurus. Dibangun di NW-10 (`stasiun.css`, kertas `--warna-kewajiban-muda`, selotip `::before`). | Kolom berlabel; tombol salin | Tanpa rotasi | `copy-button` | P1 |
| IM-24 | **Tombol salin** (Berkarya, Ringkasan) | Ketuk → ikon salin berubah menjadi centang + gelembung "Disalin!" ±2 dtk. Dibangun di NW-10 (`komponen/nw-salin.js`, dipakai bersama LKPD; atribut `nama` untuk Salin BD-n). | Gelembung sekaligus *live region*; tombol tidak dinonaktifkan | Gelembung memudar saja | `copy-button` | P1 |
| IM-25 | **Transisi stasiun** (antarhalaman jalur) | Maju: halaman lama bergeser ke kiri dan halaman baru masuk dari kanan; mundur sebaliknya; halaman lain memakai *cross-fade* | Judul halaman unik; fokus normal | Tanpa transisi (opt-in hanya di `no-preference`) | `cross-document-transitions`, `directional-navigation-transitions`, `consistent-cross-document-transitions` | P1 |
| IM-26 | **Timer kelas** (Mode Guru) | Batang mendatar (`<progress>`) menghitung mundur di bawah angka mm:ss (NW-11 P2 = A, mengikuti contoh); 1 menit terakhir berubah jingga + ikon jam; habis: batang berdenyut lembut 2 kali (tanpa kedip) + teks "Waktu habis" | Diumumkan hanya pada 5 menit, 1 menit, dan habis | Tanpa denyut | `progress`, `progress-ring`, `motion` | P1 |
| IM-27 | **Roda giliran** (Mode Guru) | Tekan *Acak* → empat kartu kelompok berputar urutan ±1,2 dtk lalu berhenti pada urutan presentasi | Urutan akhir tampil sebagai daftar bernomor dan diumumkan | Urutan langsung tampil | `motion` | P2 |
| IM-28 | **Nara bertanya** (semua halaman siswa) | Kartu muncul → gelembung masuk, Nara berpose *bertanya*. Setelah menjawab: indikator berpikir ≤ 600 md → gelembung tanggapan + pose sesuai nilai jawaban | Grup tombol asli berlabel pertanyaan; fokus pindah ke gelembung tanggapan; indikator tidak diumumkan | Tanpa geser; indikator dilewati | `animate-element-entry-exit`, `accessibility` | P0 |
| IM-29 | **Konten terbuka setelah menjawab** (Ruang Baca, stasiun) | Setelah tanggapan, potongan berikutnya terbuka dengan transisi tinggi singkat; tombol *Tampilkan semua teks* membuka semuanya | `hidden="until-found"` + `beforematch` sebagai peningkatan; isi selalu ada di DOM | Terbuka tanpa transisi | `search-hidden-content`, `animate-to-intrinsic-sizes` | P0 |
| IM-30 | **Gema jawaban** (kartu isian, LKPD) | Setelah mengirim isian, gelembung jawaban menampilkan tulisan siswa dan Nara mengutip 80 karakter pertamanya | Selalu `textContent`; gelembung berlabel "Jawabanmu:" | Tanpa efek | `security`, `forms` | P0 |
| IM-31 | **Lengan Nara miring/seimbang** (setiap tanggapan) | Tepat: lengan bergoyang kecil lalu datar. Belum tepat: lengan miring ±8° sesaat lalu kembali datar. Pendapat: anggukan kecil | Makna selalu juga tertulis di tanggapan | Pose berganti tanpa gerak | `physics-based-easing`, `individual-transform-properties` | P0 |
| IM-32 | **Rekap perjalanan** (Renungkan) | Baris rekap muncul berurutan (jeda 80 md, paling banyak 5 baris), lalu Nara menanyakan bagian favorit. Dibangun di NW-10 (`stasiun.css`, `@keyframes rekap-masuk`). | Daftar `<ol>`; fokus ke judul rekap | Langsung tampil | `animate-element-entry-exit`, `motion` | P1 |
| IM-34 | **Kerumunan warga** (halaman depan) | Warga berjalan di panggung bawah. Satu urutan 9 detik berulang: Nara menyapa, busur putus-putus dari seorang warga ke Nara, balon *Hak* (PS-1 s.d. PS-7) berbalik menjadi *Kewajiban*, kata *Hak* lalu *Kewajiban* di judul disorot, Nara seimbang. Tombol *Jeda gerakan* / *Lanjutkan gerakan* | Panggung `aria-hidden` dan tidak dapat diklik; tombol jeda `<button>` asli, kontrol pertama, terlihat di layar pertama 320–1440 px; berhenti sendiri saat tab tersembunyi atau panggung di luar layar | Gambar diam: warga berdiri berjajar, busur, dan satu balon berisi hak dan kewajiban PS-2; tombol jeda disembunyikan | `motion`, `individual-transform-properties`, `efficient-background-processing` | P1 |
| IM-35 | **Masuk ke materi** (halaman depan → Beranda) | Ketuk → judul berpindah ke tempatnya di Beranda, kepala turun, isi Beranda masuk; tombol *Kembali* peramban kembali ke halaman depan | Tautan asli `href="#materi"`; fokus pindah ke judul; tanpa JavaScript tetap berfungsi lewat `:target` | Langsung tanpa animasi | `same-document-transitions`, `animate-element-entry-exit` | P1 |
| IM-36 | **Ajakan gulir** (Beranda, tengah bawah layar pembuka) | Lingkaran panah memantul dan cincinnya melebar tiga kali, berhenti sebelum 5 detik; ketuk → judul Jalur Belajar | Tautan asli ke `#judul-jalur` (`tabindex="-1"`), fokus ikut pindah; tidak tertutup kepala | Tanpa pantul dan cincin; warna dan garis bawah saat disorot tetap | `motion`, `individual-transform-properties` | P1 |
| IM-37 | **Kartu muncul saat masuk layar** (Beranda: kartu Jalur Belajar dan tombol hijau; sejak GT-02 juga isi pita halaman pola C, §6.2 aturan 10) | Kartu memudar masuk sambil naik 26 px sekali dalam 1,2 detik; kolom kedua dan ketiga menyusul 150 dan 300 md | Kartu yang menerima fokus langsung tampil; tanpa JavaScript dan saat dicetak selalu tampil | Langsung tampil | `scroll-entry-exit-effects` (dasar cadangan `IntersectionObserver`), `dynamic-sibling-animations` | P1 |
| IM-38 | **Panel permainan** (halaman depan) | *Pilih permainan* → panel berisi dua tautan permainan Ruang Setara; `Esc`, ketuk di luar, atau *Tutup* menutup | `popover` deklaratif dengan polifil bersyarat; fokus kembali ke tombol; tanpa JavaScript tetap dapat dibuka dan ditutup dengan Popover bawaan | Muncul tanpa geser | `declarative-dialog-popover-control`, `animate-to-from-top-layer` | P1 |
| IM-33 | **Jeda video bersegmen** (Amati, bila PRD K-12 diisi) | Segmen video berhenti di titik jeda; kartu Nara muncul; setelah menjawab, tombol *Putar bagian berikutnya* memuat ulang *iframe* dengan `start`/`end` berikutnya | Tombol berlabel; fokus ke kartu; ringkasan video tetap tersedia | Tanpa transisi | `lazy-load-video-and-audio`, `privacy` | P2 |

## 11. Wireframe teks (urutan blok di layar sempit)

Sejak GT-02, halaman materi mengikuti contoh di folder `contoh/` (pola C, *Panggung*; keputusan YAN di `docs/spek/GT-02.md`). Contoh menjadi acuan letak dan gaya. Isinya tetap dari 02 dan naskah 02 §15. Widget yang belum dibangun di contoh hanya tiruan. Urutan blok di bawah adalah urutan baca, dan kata **pita** merujuk ke pita pola C (§3). Judul pita bertanda [DRAF] di contoh sudah disetujui YAN dan masuk 02 saat halamannya dibangun (`docs/spek/GT-02.md` T3 dan Keputusan YAN di Tahap 2). Bila contoh berbeda dengan bagian ini, bagian ini yang berlaku, dan perbedaannya dicatat di spesifikasi fitur.

### 11.1 Beranda (`index.html`)

`index.html` punya dua tampilan (GT-01, rincian `docs/spek/GT-01.md` S2, S4): **halaman depan** di alamat utama, tanpa kepala, dan **Beranda** di `#materi`, tujuan semua tautan Beranda dari halaman lain. Keduanya memakai satu `<h1>`.

Halaman depan:

1. Tombol *Jeda gerakan* (kontrol pertama setelah tautan lewati).
2. Judul nama subbab (*Hak* dan *Kewajiban* berwarna, League Spartan), pengantar H-BER-02, tombol *Masuk ke materi* (IM-35) dan *Pilih permainan* (IM-38).
3. Panggung kerumunan warga bersama Nara dan balon hak → kewajiban (IM-34).
4. Kaki halaman.

Beranda:

1. Kepala halaman.
2. *Pembuka* setinggi satu layar: judul nama subbab, tagline *Seimbangkan hak dan kewajibanmu*, kartu percakapan N-BER-01 atau N-BER-02 (*Lanjutkan: {stasiun}*), **Nara sebagai neraca interaktif (IM-02)**, dan ajakan gulir H-BER-06 di tengah bawah (IM-36). Tidak ada tombol utama dan tidak ada pilihan peran (GT-01, keputusan YAN; *Saya guru* pindah ke kepala).
3. **Jalur Belajar** (judul kapital di tengah): enam kartu stasiun (nomor, ikon, nama, satu kalimat, status), muncul saat masuk layar (IM-37).
4. Tombol hijau **Ruang Baca** (progres 0–4 bagian) dan **Glosarium**, berlatar toska tua dan berhuruf putih di kedua tema.
5. Lencana (bila ada).
6. Kotak privasi singkat + *Hapus data di perangkat ini* + *Pasang di perangkat* (bila didukung).
7. Kaki halaman: Tentang, versi, lisensi.

Layar lebar: pembuka dua kolom (judul, tagline, dan kartu Nara di kiri; Nara besar di kanan), rata atas; tepi kiri judul sejajar logo dan tepi kanan Nara sejajar tombol Menu. Jalur Belajar 3 × 2; dua tombol hijau berdampingan.

Layar sempit: kartu Nara (dengan avatar 48 px) tepat di bawah tagline agar pertanyaannya terlihat di layar pertama; Nara besar dan ajakan gulir di bawah kartu.

Pembuka mulai dari atas, bukan di tengah, dan Nara besar serta ajakan gulir baru tampak setelah kartu Nara tergambar. Kartu dimuat belakangan, jadi dengan cara ini tidak ada yang melompat saat kartu muncul (§6.2 aturan 11). Di laptop jarak atas pembuka dihitung dari tinggi layar, sehingga isinya tetap tampak di tengah.

### 11.2 Stasiun (pola umum)

Kepala → penanda stasiun → judul + *chip* prinsip → kartu Nara pertama (masih di layar pertama) → blok kegiatan yang diselingi kartu Nara → kotak *Butuh bantuan?* (stasiun tertentu) → kartu penutup Nara + tombol *Berikutnya* → bilah bawah. Tombol *Ulangi percakapan* di kaki konten.

Dengan pola C (GT-02; contoh `contoh/mulai.html`, pola C bawaan, sedangkan `?pola=a` dan `?pola=b` hanya untuk perbandingan):

1. **Kepala** (GT-01).
2. **Pita pembuka.** Latar `--warna-kertas` dengan dua rona lembut, seperti pembuka Beranda: `--warna-seimbang-muda` di kanan dan `--warna-hak-muda` di kiri atas. Isinya berurutan: penanda stasiun (§4), judul League Spartan (§2.3), *chip* prinsip, pengantar dari 02 (bila ada), lalu kartu Nara pertama.
   - Bila wadah `main` ≥ 56rem, ilustrasi stasiun atau kasus tampil di kolom kanan, sedangkan judul dan kartu di kiri. Pada wadah yang lebih sempit (HP dan tablet tegak) ilustrasi disembunyikan.
   - Kartu Nara pertama harus terlihat di layar pertama HP 360 × 740: tepi bawah pembuka ≤ 300 px (NW-01 S4.4). Karena itu, di HP judul 32 px, pengantar 16 px (§2.3), dan jarak atas pembuka kecil (`clamp(0.5rem, 2cqi, 1.5rem)`).
   - Teks panjang yang menyertai kartu pertama (keterangan latihan Uji, tugas Berkarya, petunjuk LKPD) berada tepat di bawah kartu atau di bawah pembuka, tidak di dalam pembuka.
   - Gradasi ditulis dengan ruang warna `in oklab` beserta cadangan `@supports` (MWG `visual-effects`). Contoh dan pembuka Beranda (GT-01) belum melakukannya.
3. **Satu kegiatan, satu pita.** Setiap pita diawali judul `<h2>` kapital di tengah dengan garis tiga warna (§2.3). Kartu Nara pembuka kegiatan berada di awal pita, dan kegiatannya di bawah. Kartu Nara berikutnya menyela di dalam pita sesuai urutan naskah. Latar dan lebar mengikuti §3 (pola C).
4. **Pita *Butuh bantuan?*** (halaman yang memilikinya): latar `--warna-hak-muda`, judul berikon di tengah, dan nomor layanan dicetak 1,5 kali lebih besar dengan huruf judul. Satu nomor tidak terpenggal, kecuali lebih lebar dari barisnya.
5. **Pita penutup** (`--warna-seimbang-muda`): kartu Nara penutup, tombol hijau besar ke halaman berikutnya, lalu tombol *Ulangi percakapan*. Tombol hijau memakai komponen `.kartu-pintas` GT-01. Label kecilnya (*Berikutnya* atau *Kembali ke*) berada di atas judul tujuan, juga di HP. Pita penutup langsung bersambung ke bilah bawah.
6. **Bilah bawah** (HP): *Sebelumnya* berupa tautan teks, *Berikutnya* berupa pil hijau (§4).

Pilihan Nara penutup, tombol hijau, dan bilah bawah tetap ketiganya ada (keputusan YAN, GT-02 Tahap 1). Isi setiap pita muncul saat masuk layar (§6.2 aturan 10).

### 11.3 Mulai (`mulai.html`)

N-MUL-01 Cek Perasaan → N-MUL-02 ajakan → Hak atau Kewajiban? (kartu besar di tengah, tiga tombol di bawah: Kewajiban | Keduanya | Hak; neraca di atas kartu; penghitung 1/14) → N-MUL-03 → Tujuan belajar + N-MUL-04 → Pemantik N-MUL-05 s.d. N-MUL-08 (catatan keselamatan di gelembung pertama) → N-MUL-09 penutup.

Pita (GT-02; contoh `contoh/mulai.html`):

1. **Pembuka:** pengantar 02 §2.1 dan N-MUL-01. Enam wajah Cek Perasaan tersusun 3 × 2 di kartu sempit dan 6 × 1 di kartu lebar, tidak pernah 5 + 1.
2. ***Hak atau Kewajiban?***: N-MUL-02, permainan, N-MUL-03.
3. ***Tujuan belajar***: N-MUL-04, lalu *Yang akan kamu lakukan* dan tautan *Lihat rumusan resmi tujuan pembelajaran* (02 §2.4). Dua misi sudah tampil di gelembung N-MUL-04, jadi daftar *Setelah belajar di sini, kamu bisa* tidak diulang di luar kartu.
4. ***Pertanyaan pemantik***: N-MUL-05 s.d. N-MUL-08.
5. ***Butuh bantuan?***
6. **Penutup:** N-MUL-09 dan tombol hijau ke Amati.

Dibangun di NW-06 (`docs/spek/NW-06.md` S2). Judul pita dan isi tetap selalu tampil; kartu, permainan, dan kolom catatan muncul saat dicapai (P4 = A). Wajah Cek Perasaan dipasang di dalam kartu N-MUL-01 dan ditanyakan setiap kunjungan. Daftar misi HTML 02 §2.4 hanya tampil tanpa JavaScript atau bila naskah gagal dimuat. Setiap pemantik N-MUL-06 s.d. N-MUL-08 diikuti kolom *Catatanmu (opsional)* yang tersimpan otomatis (`mulai.catatanPemantik`); N-MUL-05 tidak punya kolom. Neraca permainan memakai Nara (P5); kalimat akhir dan tombol *Main lagi*/*Lanjut* milik permainan hanya tampil bila kartu N-MUL-03 tidak berjalan (catatan masalah no. 3).

### 11.4 Amati (`amati.html`)

Grafik JPPI + N-AMT-01 (*slider*) → N-AMT-02, N-AMT-03 → N-AMT-04 → Video (fasad) + ringkasan → N-AMT-05 → Rujukan Gambar 2.9 + N-AMT-06 → Tanggapan awal N-AMT-07 s.d. N-AMT-09 → N-AMT-10 → Data PISA (grafik + catatan) → N-AMT-11 → N-AMT-12 penutup.

Pita (GT-02; contoh `contoh/amati.html`):

1. **Pembuka:** pengantar 02 §3.1 dan N-AMT-01 dengan *slider* tebakan.
2. ***Tebak dulu!***: grafik JPPI (IM-06) dan N-AMT-02, N-AMT-03. Garis tebakan tetap terlihat sebagai pembanding. Tabel data ada di lipatan *Lihat tabel data*.
3. ***Video materi***: N-AMT-04, video (fasad bersampul; saat luring, pesan luring §12), ringkasan isi video, N-AMT-05, rujukan Gambar 2.9, dan N-AMT-06.
4. ***Tanggapan awal***: N-AMT-07 s.d. N-AMT-09.
5. ***Bentuk perundungan***: N-AMT-10, data PISA (grafik batang mendatar dan catatan; tabel data di lipatan), dan N-AMT-11.
6. ***Butuh bantuan?***
7. **Penutup:** N-AMT-12 dan tombol hijau ke Selidiki.

Dibangun di NW-06 (`docs/spek/NW-06.md` S3). Penggeser N-AMT-01 berada di grafik pita 2 (di atas batang, seperti contoh); jawabannya tampil di kartu pembuka. Grafik JPPI dan PISA lengkap di HTML (tanpa JavaScript tetap terbaca); kendali tebak dan sampul video disembunyikan tanpa JavaScript. Ringkasan video (YAN-01) diberi `data-ritme="rujukan"`. Sampul video berbingkai `1px solid var(--warna-garis)` (catatan masalah no. 1).

### 11.5 Ruang Baca — contoh `baca-ham.html`

Bilah progres baca → judul bagian → tombol *Tampilkan semua teks* → N-RB3-01 → potongan teks dan kartu Nara bergantian (N-RB3-02 s.d. N-RB3-07): perbandingan dua kolom, kutipan UU 39/1999 (`figure` + `blockquote`), **Peta Pasal** (cari + kotak), paragraf pasal di luar Bab XA → kalimat penutup Nara → *Tandai sudah dibaca* → navigasi bagian sebelumnya/berikutnya. Sejak GT-02 tidak ada daftar isi bagian di samping, juga di layar lebar; navigasinya berupa pita di akhir halaman.

Pita (GT-02; contoh `contoh/baca-ham.html`, mewakili Bagian 1–4):

1. **Pembuka** tanpa ilustrasi: judul halaman baca (§2.3), tombol *Tampilkan semua teks* di bawah judul, dan N-RB3-01.
2. **Satu pita per potongan teks**, dengan latar bergantian. Kartu Nara N-RB3-02 s.d. N-RB3-06 berada di pita potongannya.
3. ***Peta Pasal***: judul pita, kartu Tebak Pasal (N-RB3-05), lalu Peta Pasal di panggung putih, dan tombol *Lanjut* Tebak Pasal di bawah peta (02 §15.5). Peta Pasal asli memuat 17 entri dalam dua kelompok, *Bab XA UUD NRI Tahun 1945* (10) dan *Pasal di luar Bab XA* (7, termasuk Pasal 24 ayat (2) berjenis *Kelembagaan* dengan ikon gedung), sejak awal (NW-07 P3). Tiruan di contoh hanya memuat 10 pasal. Judul pita dan pitanya menciut sampai kartu N-RB3-05 dicapai (`data-judul-kartu`).
4. **Penutup:** N-RB3-07, kalimat penutup Nara, dan *Tandai sudah dibaca*.
5. ***Bagian Ruang Baca***: empat kartu bagian, kartu halaman ini `aria-current="page"` (garis tepi lebih tebal). Judul pitanya terlihat (H-RB-07; di halaman NW-05 hanya `aria-label`).

Sejak GT-03 keempat halaman bagian memakai susunan ini. Potongan setelah kartu pertama menjadi pita pertama; setiap kartu Nara berikutnya membuka pita bersama potongan yang dibukanya; latar bergantian sampai pita *Bagian Ruang Baca*. Judul *Peta Pasal* serta *a.* dan *b.* Bagian 4 tampil sebagai judul pita di dalam potongannya; *Fakta Terkini* tetap judul kotak (`docs/spek/GT-03.md` S4.2, keputusan P3).

Hub `ruang-baca.html` (NW-05): judul → pengantar hub (H-RB-01) → kartu N-RBH-01 (di layar pertama; tampil setiap kunjungan) → daftar empat bagian dengan estimasi, status *Sudah dibaca*, dan "{n} dari 4 bagian sudah dibaca" → Pengantar bahan bacaan (02 §4.0) → Sumber belajar (02 §4.5) → Kotak pengayaan (02 §4.6). Daftar bagian, Sumber belajar, dan Kotak pengayaan bertanda `data-ritme="rujukan"` (bukan teks naratif, AU-12).

Pita hub (GT-02; contoh `contoh/ruang-baca.html`):

1. **Pembuka** tanpa ilustrasi: judul, pengantar hub, dan N-RBH-01. Pengantar berada di dalam pembuka, agar uji layar pertama ikut mengukurnya.
2. ***Bagian Ruang Baca***: empat kartu bagian dan ringkasan baca.
3. **Pengantar bahan bacaan.**
4. **Sumber belajar** dan kotak pengayaan.

Hub dan keempat bagian memakai pola C sejak GT-03 (`docs/spek/GT-03.md` S4.1, S4.2). Status *Sudah dibaca* tampil di kaki kartu bagian; tinggi kakinya dicadangkan agar kartu tidak berubah tinggi.

Kegiatan NW-07 (`docs/spek/NW-07.md`; rancangan keempat kegiatan tanpa contoh disetujui YAN lewat purwarupa di Gerbang 2):

- **Bagian 1, Kartu Masalah** (pita N-RB1-06): panggung berjudul *Kartu Masalah* dengan empat lipatan `<details>` (dua kolom di panggung lebar). Ringkasan lipatan: huruf butir dan judul H-RB-02; isinya butir modul a–d dan tautan *Selidiki kasusnya di LKPD {n}*. Tidak eksklusif, tertutup saat dibuka.
- **Bagian 2, Pasangan Seimbang** (pita N-RB2-05): di bawah daftar a–f. Kolom *Kewajiban* (kiri, diacak) dan *Hak* (kanan) di semua lebar (P4), Nara kecil sebagai neraca mini, penghitung, baris pasangan yang sudah seimbang di atas kolom. N-RB2-06 baru muncul setelah ketujuh pasangan seimbang.
- **Bagian 4, Pohon Peradilan**: panggung setelah tabel lingkungan peradilan, lipatan bersarang bergaris toska; akar dan Mahkamah Agung terbuka sejak awal. ***Siapa yang Menangani?***: pita sendiri berjudul seperti *Peta Pasal*, kartu N-RB4-04, lalu permainan dua babak. N-RB4-05 muncul setelah hasil.
- Tanpa JavaScript: Peta Pasal berupa tabel Bab XA, lipatan tetap bekerja, Pasangan Seimbang dan *Siapa* menampilkan pesan butuh JavaScript.

### 11.6 Selidiki — `selidiki.html` dan `kasus-n.html`

Judul LKPD + tema → daftar langkah (horizontal bergulir di layar sempit, vertikal di samping pada layar lebar) → langkah aktif (judul, kartu Nara bila ada, pertanyaan, kolom, *Butuh petunjuk?*, tautan Ruang Baca terkait) → *Sebelumnya / Lanjut* (kartu pemeriksaan Nara muncul di atas tombol saat *Lanjut* ditekan; pemeriksaan hanya menanggapi, tidak pernah menghalangi, kecuali syarat minimal dua upaya di L6) → status tersimpan. Timer diskusi tidak ada di LKPD siswa; ditunda ke Mode Guru NW-11 (keputusan YAN K2). Ringkasan: N-LK-11 + dokumen siap cetak + *Cetak/Simpan PDF* + *Salin teks*.

Pita `kasus-n.html` (GT-02; contoh `contoh/kasus-1.html`, mewakili LKPD 1–4):

1. **Pembuka:** judul LKPD dan tema, *chip* prinsip, kartu N-LK-01 (pertanyaan peran) di bawah judul dan *chip*, dan ilustrasi kasus di kanan pada layar lebar (keputusan YAN K1 dan P1, NW-08). Memilih peran tidak memindah LKPD: LKPD tetap di Langkah 1.
2. Lipatan *Petunjuk pengerjaan* (02 §5.3) di bawah kartu N-LK-01, tertutup. Lipatan dan ilustrasi baru terlihat setelah kartu tergambar, agar tidak tergeser.
3. **Panggung LKPD** dalam satu pita. L4 memakai Peta Pasal mode `pilih`: satu kisi tanpa judul kelompok dan tanpa Pasal 24 ayat (2); setiap kotak berisi kotak centang asli untuk memilih dan tombol nama pasal untuk membuka pokok pengaturannya (IM-12); kolom alasan muncul untuk setiap pasal terpilih. Daftar langkah bergulir mendatar di HP, dan daftar itu digeser agar langkah aktif terlihat (IM-16). Bila panggung ≥ 46rem, daftar itu tegak di samping panel. Isian kelompok, kelas, dan nama hanya untuk lembar cetak dan tidak disimpan (aturan mutlak 9). Langkah terakhir menampilkan pratinjau lembar cetak A4.
4. ***Butuh bantuan?***
5. **Penutup:** tombol hijau ke Uji.

Contoh menampilkan langkah 1 bersama daftar 11 langkah, lalu keadaan penting langkah 2–11, masing-masing satu pita, agar semua keadaan terlihat. Halaman asli tetap menampilkan satu langkah sekaligus.

`selidiki.html` (GT-02; contoh `contoh/selidiki.html`):

1. **Pembuka:** pengantar 02 §5.1 dan N-SEL-01. Memilih kasus langsung membuka LKPD kelompok.
2. ***Empat kasus***: kartu kasus berilustrasi yang seluruhnya dapat diketuk. Di panggung lebar tersusun 2 × 2 (tidak pernah 3 + 1). Di HP satu kolom, dengan gambar kecil di samping teks.
3. ***Peran kelompok***.

### 11.7 Uji (`uji.html`)

N-UJI-01 + catatan latihan → bilah progres soal → kartu soal (nomor, pertanyaan, 4 opsi sebagai tombol besar) → pembahasan dalam gelembung Nara (N-UJI-02) → *Soal berikutnya* → Hasil (skor, batang TP 1 & TP 2, pesan, rekomendasi) + N-UJI-03 (*Ulangi yang belum tepat* · *Ulangi kuis*).

Pita (GT-02; contoh `contoh/uji.html`):

1. **Pembuka:** pengantar 02 §6.1 dan N-UJI-01. Keterangan latihan tepat di bawah N-UJI-01.
2. ***Kuis***: bilah progres sepuluh ruas (yang terjawab terisi, soal sekarang bergaris tebal), kartu soal, dan pembahasan. Setelah dijawab, opsi terkunci: jawaban tepat bercentang, pilihan yang belum tepat bersilang, opsi lain redup.
3. ***Hasil***: nilai besar, batang TP 1 dan TP 2 dengan angkanya, pesan, bacaan yang disarankan, dan N-UJI-03.
4. **Penutup:** tombol hijau ke Renungkan.

Kuis dan hasil memakai satu kolom 46rem, agar baris soal tidak terlalu panjang. Contoh menampilkan soal 2 (tepat) dan soal 4 (belum tepat) di dua pita.

Halaman jadi (NW-09) berbeda dari contoh di butir berikut, semuanya disetujui YAN di Gerbang 1 dan 2 (`docs/spek/NW-09.md`):

- Pita *Kuis* baru tampak setelah siswa memilih di N-UJI-01 (*Siap!* atau *Aku mau membaca ulang dulu*). Contoh menampilkannya sejak awal hanya untuk peragaan.
- Soal terakhir memakai tombol *Lihat hasil* sebagai pengganti *Soal berikutnya*.
- Pita *Hasil* berlatar kertas (pita bergantian GT-03) dan memiliki tombol kedua *Ulangi kuis* di bawah bacaan. Tombol itu tidak tampil bila nilai 100, karena N-UJI-03 sudah menawarkannya (P3).
- Hasil *Ulangi yang belum tepat* tampil sebagai tanggapan Nara di bawah N-UJI-03; nilai di layar tetap dari percobaan pertama.
- Kartu N-UJI-02 dan N-UJI-03 tidak memiliki tombol *Ulangi percakapan*.
- Tinggi opsi 4,75 rem sama dengan contoh. Tombol *Soal berikutnya* di contoh lebih tinggi hanya karena label [DRAF]; di halaman jadi tombol memakai ukuran situs.

### 11.8 Renungkan (`renungkan.html`)

N-REN-01 → N-REN-02 + simpulan → N-REN-03 Napas STOP → Refleksi a–d satu per satu (N-REN-04 s.d. N-REN-07) → Catatan Tempel (N-REN-08) → *Salin refleksi* / *Cetak* → Rekap perjalanan (N-REN-09).

Pita (GT-02; contoh `contoh/renungkan.html`):

1. **Pembuka:** N-REN-01. 02 §7 tidak memuat pengantar stasiun.
2. ***Satu kata***: N-REN-02 dan simpulan.
3. ***Teknik STOP***: N-REN-03 dan napas STOP (IM-22).
4. ***Refleksi 4P***: pengantar 02 §7.3, lalu N-REN-04 s.d. N-REN-07, satu pertanyaan per kartu.
5. ***Catatan Tempel***: N-REN-08, lalu *Salin refleksi* dan *Cetak*.
6. ***Rekap perjalanan***: N-REN-09.
7. ***Butuh bantuan?***
8. **Penutup:** tombol hijau ke Berkarya.

Dibangun di NW-10. Perbedaan dengan contoh (`docs/spek/NW-10.md` S1, B1 s.d. B5): tanpa pita CONTOH, label *tiruan*, dan pengalih pola; panggung napas masuk ke kartu N-REN-03 saat *Mulai* diketuk dan menampilkan "Siklus n dari 3 · d detik" di kedua mode gerak (G2-4); *Cetak* hanya muncul bila JavaScript berjalan; lembar refleksi (sumber *Salin refleksi* dan *Cetak*) tersembunyi secara visual selama mesin percakapan berjalan; titik berpikir Nara 250 md (`data-jeda-berpikir`, CLS).

### 11.9 Berkarya (`berkarya.html`)

Tugas + N-BRK-01 (bentuk karya) → kriteria (tabel rubrik) → N-BRK-02 dan N-BRK-03 + bank data & pasal (kartu dengan tombol salin) → ceklis rencana → N-BRK-04 penutup → (opsional) tautan pengayaan.

Pita (GT-02; contoh `contoh/berkarya.html`):

1. **Pembuka:** N-BRK-01. Tugas (02 §8.1) tepat di bawah N-BRK-01. Bila tugas diletakkan di dalam pembuka, kartu itu terdorong keluar dari layar pertama HP.
2. ***Kriteria penilaian***: tabel rubrik selebar panggung, bertumpuk menjadi kartu berlabel di HP.
3. ***Bank data dan pasal***: N-BRK-02, N-BRK-03, dan kartu bank data dengan tombol salin.
4. ***Ceklis rencana karya***: ceklis. Bila lengkap, N-BRK-04 dan lencana muncul.
5. **Penutup:** tombol hijau *Kembali ke* Beranda, karena perjalanan selesai.

Tautan pengayaan baru ditampilkan bila 02 memuat isinya.

Dibangun di NW-10. Perbedaan dengan contoh: tanpa pita CONTOH, label *tiruan*, dan tanda [DRAF]; paragraf tugas baru terlihat setelah kartu N-BRK-01 tergambar (paling lama 3 detik; langsung bila tanpa JavaScript); tombol salin bank data bernama "Salin BD-n" bagi pembaca layar; ceklis tersimpan otomatis dengan status *Tersimpan di perangkat ini*; titik berpikir Nara 250 md.

### 11.10 Mode Guru (`guru.html`, `guru-penilaian.html`)

`guru.html`: tombol *Tampilan proyektor* + sakelar *Mode kelas* → daftar segmen alur (aktif disorot) → timer besar → panel segmen aktif (misalnya *ice breaking* proyektor, pemantik, pembagian kelompok) → roda giliran (P2).
`guru-penilaian.html`: tab/bagian Rubrik Sikap · Rubrik Keterampilan · Kalkulator Nilai TP · Remedial dan pengayaan · Rambu Jawaban LKPD · Cetak (LKPD kosong 1–4, soal post-test).

Pita `guru.html` (GT-02; contoh `contoh/guru.html`):

1. **Pembuka** tanpa ilustrasi: judul halaman info (§2.3), tombol *Tampilan proyektor*, dan sakelar *Mode kelas*.
2. ***Segmen pembelajaran***: garis alur yang panjang ruasnya sebanding dengan menit setiap segmen, di atas daftar tujuh segmen. Segmen aktif disorot, segmen yang sudah lewat bercentang.
3. ***Segmen yang berjalan***: timer besar (*Jeda*, *Segmen berikutnya*) dan panel segmen aktif, berdampingan bila panggung cukup lebar.
4. ***Kelompok, LKPD, dan peran***: empat kartu kelompok dan daftar peran.
5. ***Refleksi guru***.
6. **Penutup:** tombol hijau ke penilaian.

Roda giliran (P2) belum digambar di contoh; di halaman asli ada di panel Inti 4 sebagai *Urutan presentasi* (NW-11).

Perbedaan halaman asli dengan contoh (NW-11, `docs/spek/NW-11.md` S1):

- Tidak ada pita CONTOH, label *tiruan*, tanda [DRAF], atau sakelar pola.
- Sakelar *Mode kelas* punya kalimat kedua (H-GURU-14).
- Timer punya *Mulai*/*Jeda*/*Lanjutkan* dan *Ulang*; batangnya `<progress>` yang terisi sesuai waktu berjalan (IM-26).
- Panel Pendahuluan punya dua tab: *Hak atau Kewajiban?* (*ice breaking* proyektor) dan *Pertanyaan pemantik*.
- Panel Inti 4 punya timer kegiatan (10, 4, 2 menit) dan *Urutan presentasi*.
- Kalkulator punya bagian *Predikat sikap*; kartu soal post-test punya tombol *Tanpa kunci* dan *Dengan kunci*.
- Tampilan proyektor (§8).

Pita `guru-penilaian.html` (GT-02; contoh `contoh/guru-penilaian.html`). Bagian halaman berupa pita berurutan dengan daftar isi berupa pil di pembuka, bukan tab:

1. **Pembuka** dengan daftar isi pil.
2. **Rubrik Sikap.**
3. **Rubrik Keterampilan.** Tabel KKTP selebar panggung, bertumpuk di HP.
4. **Kalkulator Nilai TP:** lima kolom angka, dan dua kartu nilai TP dengan kategori serta tindak lanjutnya. Masukan tidak pernah disimpan.
5. ***Remedial dan pengayaan*** (02 §10.6), tepat setelah kalkulator karena isinya tindak lanjut nilai (keputusan YAN, GT-02).
6. **Rambu Jawaban LKPD:** kalimat pembuka 02 §5.11, lalu satu lipatan `<details>` per LKPD. Hanya butir berstatus `disetujui` yang tampil. Tanda (M) tidak ditampilkan, karena semua pasal di rambu tertulis di modul (keputusan YAN, GT-02).
7. **Cetak:** lima kartu (LKPD kosong 1–4 dan soal post-test).
8. **Penutup:** tombol hijau *Kembali ke* alur.

### 11.11 Glosarium (`glosarium.html`)

Halaman NW-05. Pita (GT-02; contoh `contoh/glosarium.html`):

1. **Pembuka** tanpa ilustrasi: judul halaman baca (§2.3) dan kolom cari (`<search>`). Kolom cari kosong saat dibuka; jumlah hasil diumumkan saat mengetik.
2. **Daftar istilah:** 19 istilah sebagai kartu. Di panggung lebar tersusun dua kolom seperti kamus: urutan abjad turun per kolom, dan kartu tidak terpotong antarkolom. Di HP satu kolom.
3. **Keterangan sumber**, rata kiri sejajar daftar.

Memakai pola C sejak GT-03. Kolom cari dipasang `nw-glosarium` di tempat yang disiapkan di pembuka (atribut `tempat-cari`), dan tempat itu dicadangkan setinggi kolom agar daftar tidak bergeser (`docs/spek/GT-03.md` S4.3).

### 11.12 Tentang dan Lisensi (`tentang.html`)

Halaman NW-01 dan NW-05. Lisensi adalah bagian halaman ini (`tentang.html#lisensi`), bukan halaman sendiri. Pita (GT-02; contoh `contoh/tentang.html`):

1. **Pembuka** tanpa ilustrasi: judul halaman info dan daftar isi berupa deretan pil.
2. **Satu pita per bagian 02 §1**, berurutan:
   - Identitas modul;
   - Kompetensi awal;
   - Dimensi profil lulusan;
   - Pendekatan, model, metode, berupa tiga kartu;
   - Capaian Pembelajaran;
   - Tujuan pembelajaran;
   - Pemahaman bermakna, berupa pernyataan besar;
   - Cakupan materi;
   - Sumber belajar;
   - Pengembang dan Lisensi, berupa dua kartu. `#lisensi` tetap menjadi tujuan tautan *Lisensi* di kaki halaman;
   - Privasi, berupa empat kartu dan tombol *Hapus data di perangkat ini*;
   - *Butuh bantuan?*;
   - Daftar pustaka.

Daftar pustaka memakai indentasi gantung tanpa tanda butir, dan versi menjadi catatan kecil di akhirnya. Judul tabel yang sama dengan judul pitanya disembunyikan secara visual, tetapi tetap dibaca pembaca layar. Tabel kunci-nilai berada di pembungkus bergulir (§3). Memakai pola C sejak GT-03.

### 11.13 Halaman luring dan 404 (`offline.html`, `404.html`)

Pita (GT-02; contoh `contoh/offline.html` dan `contoh/404.html`). Satu pita **pembuka** setinggi minimal 70 % layar (`70svh`), dengan isi di tengah:

1. Judul dengan ukuran judul stasiun (§2.3).
2. Pesan 02 §12. Pengantar tetap 18 px, juga di HP.
3. Tombol *Ke Beranda*.
4. Gambar: di kanan pada layar lebar, di bawah tombol di HP. Halaman 404 memakai `404.svg` (neraca miring, §12). Halaman luring memakai lingkaran berikon luring (keputusan YAN, GT-02).

Tanpa kartu Nara, karena 02 §15 tidak punya ucapan untuk halaman ini. Tanpa bilah bawah. Memakai pola C sejak GT-03; perilaku luring final di NW-12.

## 12. Keadaan khusus

| Keadaan | Tampilan |
| --- | --- |
| Pertama kali (belum ada progres) | Alamat utama menampilkan halaman depan; Beranda menampilkan sapaan Nara N-BER-01; kartu stasiun berstatus *Belum mulai*. Siswa yang kembali ditawari *Lanjutkan: {stasiun}* (N-BER-02) |
| Luring | Pita kecil non-modal "Kamu sedang luring…"; video menampilkan pesan luring + ringkasan |
| Penyimpanan tidak tersedia (mode privat/penuh) | Pesan sekali per halaman: "Jawaban tidak dapat disimpan di perangkat ini. Salin jawabanmu agar tidak hilang." Semua fitur tetap jalan di memori |
| JavaScript mati | Teks bacaan dan kasus tetap terbaca dan **semua potongan terbuka**; kartu Nara tidak tampil; widget menampilkan pesan cadangan (`nw-*:not(:defined)`). Halaman depan tanpa kerumunan; *Masuk ke materi* dan tautan Beranda tetap membuka Beranda lewat `:target` |
| Percakapan suatu halaman sudah selesai | Semua teks terbuka; kartu yang jawabannya disimpan tampil ringkas (pertanyaan, jawaban, tanggapan); tombol *Ulangi percakapan* |
| Mode kelas aktif | Pita kecil "Mode kelas aktif: jawaban tidak disimpan" + *Matikan* di halaman siswa |
| Naskah kartu masih draf | Kartu tidak tampil dan halaman berperilaku seperti percakapan selesai, kecuali alamat memuat `?pratinjau=draf` |
| Versi baru tersedia | Notifikasi "Versi baru tersedia · Muat ulang" |
| Data dihapus | Pesan konfirmasi; progres kembali kosong |
| Halaman tidak ada | `404.html` dengan ilustrasi neraca miring dan tombol ke Beranda (§11.13) |

## 13. Daftar periksa desain (*Definition of Done* visual)

- [ ] Semua pasangan teks/latar ≥ 4,5:1; batas UI ≥ 3:1 (tema terang & gelap)
- [ ] Hak/kewajiban/keduanya selalu disertai ikon dan teks
- [ ] Tidak ada pengguliran horizontal di 320 px; zoom 200% tanpa kehilangan konten
- [ ] Target sentuh ≥ 44 px pada layar sentuh
- [ ] Mode *forced colors*: batas kartu dan fokus tetap terlihat
- [ ] Semua gerak spasial hilang di `prefers-reduced-motion: reduce`, keadaan akhir tetap benar
- [ ] Tidak ada animasi otomatis > 5 dtk tanpa tombol jeda; tidak ada kedip > 3/dtk
- [ ] Ilustrasi ≤ 30 KB, dekoratif diberi `aria-hidden`
- [ ] Gaya cetak LKPD dan ringkasan rapi di A4
- [ ] Setiap kartu percakapan dapat dijawab dengan sentuhan, keyboard, dan pembaca layar; fokus pindah ke gelembung tanggapan
- [ ] Pose Nara tidak pernah menjadi satu-satunya pembawa makna; enam pose terbaca pada 48 px
- [ ] Gelembung Nara dan gelembung jawaban memenuhi kontras di tema terang dan gelap
- [ ] Halaman pola C sesuai contohnya di folder `contoh/` (§11) di 390 dan 1440 px, tema terang dan gelap; perbedaan dicatat di spesifikasi fitur
