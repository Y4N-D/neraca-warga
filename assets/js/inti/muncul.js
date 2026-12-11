/* Neraca Warga · inti/muncul.js
   Pita pola C memudar masuk sambil naik saat masuk layar (docs/spek/GT-03.md S3.5). Cara kerjanya sama dengan
   kode YAN di Beranda (GT-01, beranda.js): anak langsung [data-muncul] yang belum terlihat saat halaman dibuka
   diberi kelas .muncul, lalu .tampak sekali lewat IntersectionObserver; CSS memberi transisi 1,2 detik.
   Hanya berjalan bila gerak tidak dikurangi. Kartu Nara dan potongan bacaan dilewati: keduanya punya gerak masuk
   sendiri dari mesin percakapan (NW-04), dan potongan bisa tersembunyi (hidden="until-found"). Elemen tanpa
   tinggi juga dilewati. Isi yang berisi tautan atau tombol hanya memudar (kelas .muncul-pudar), agar sasaran
   ketuk tidak bergeser di bawah jari atau penunjuk.
   Tanpa skrip atau tanpa IntersectionObserver kelas tidak dipasang, jadi semua isi langsung tampak. */

export function siapkanMuncul() {
  if (!("IntersectionObserver" in window)) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("screen").matches) return;
  const pengamat = new IntersectionObserver((entri) => {
    for (const e of entri) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("tampak");
      pengamat.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -10% 0px" });
  const tinggi = window.innerHeight;
  for (const el of document.querySelectorAll("[data-muncul] > *")) {
    if (el.hidden || el.matches("nw-tanya, [data-potongan]")) continue;
    const kotak = el.getBoundingClientRect();
    if (kotak.height === 0 || kotak.top < tinggi) continue;
    el.classList.add("muncul");
    // Isi yang berisi tautan atau tombol hanya memudar, tanpa naik: sasaran ketuk tidak bergeser saat diketuk
    if (el.querySelector("a[href], button, input, select, textarea, summary, [tabindex], [data-istilah]")) el.classList.add("muncul-pudar");
    pengamat.observe(el);
  }
}

siapkanMuncul();
