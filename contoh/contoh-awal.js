/* contoh-awal.js · GT-02: skrip klasik di <head> halaman contoh, berjalan sebelum halaman tergambar.
   Dimuat SETELAH ../assets/js/tema-awal.js (yang memasang data-js dan hanya MEMBACA tema tersimpan).
   - ?pola=a|b|c mengganti <html data-pola> hanya di contoh Mulai (data-pola-ganti). Bawaan: pola C. Pola tidak disimpan.
   - ?tema=terang|gelap|otomatis mengganti isi <meta name="color-scheme"> untuk kunjungan ini saja. Tidak disimpan.
   Contoh tidak menulis apa pun ke localStorage (docs/spek/GT-02.md R1 butir 3). */
(function () {
  var akar = document.documentElement;
  var cari = new URLSearchParams(location.search);

  // Hanya contoh Mulai (data-pola-ganti) yang punya tiga pola; contoh Tahap 2 hanya dibuat dengan pola C.
  var pola = (cari.get("pola") || "").toLowerCase();
  if (akar.hasAttribute("data-pola-ganti") && (pola === "a" || pola === "b" || pola === "c")) akar.setAttribute("data-pola", pola);

  var tema = cari.get("tema");
  var isi = tema === "terang" ? "light" : tema === "gelap" ? "dark" : tema === "otomatis" ? "light dark" : "";
  if (isi) {
    document.querySelector('meta[name="color-scheme"]').content = isi;
    if (tema !== "otomatis") {
      var warna = tema === "terang" ? "#FBF8F3" : "#0F1720";
      var daftar = document.querySelectorAll('meta[name="theme-color"]');
      for (var i = 0; i < daftar.length; i++) daftar[i].content = warna;
    }
  }
})();
