/* tema-awal.js: skrip klasik di <head>, berjalan sebelum halaman tergambar.
   Memasang data-js pada <html> dan tema tersimpan lewat <meta name="color-scheme">. */
(function () {
  var akar = document.documentElement;
  akar.setAttribute("data-js", "");
  try {
    var data = JSON.parse(localStorage.getItem("neraca-warga:v1"));
    var tema = data && data.versi === 1 && data.pengaturan && data.pengaturan.tema;
    if (tema === "terang" || tema === "gelap") {
      document.querySelector('meta[name="color-scheme"]').content = tema === "terang" ? "light" : "dark";
      var warna = tema === "terang" ? "#FBF8F3" : "#0F1720";
      var daftar = document.querySelectorAll('meta[name="theme-color"]');
      for (var i = 0; i < daftar.length; i++) daftar[i].content = warna;
    }
  } catch (galat) {
    /* Penyimpanan diblokir/data rusak: ikuti tema perangkat. */
  }
})();
