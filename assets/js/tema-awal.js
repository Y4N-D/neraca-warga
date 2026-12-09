/* tema-awal.js: skrip klasik di <head>, berjalan sebelum halaman tergambar.
   Memasang data-js pada <html> dan tema tersimpan lewat <meta name="color-scheme">. */
(function () {
  var akar = document.documentElement;
  akar.setAttribute("data-js", "");
  /* Beranda (GT-01): alamat berjangkar selain #judul (misalnya index.html#materi dari tautan Beranda) langsung
     tampil sebagai Beranda sejak gambar pertama. Tanpa ini, gambar pertama masih halaman depan, karena :target
     baru berlaku sesudahnya dan beranda.js baru memasang body[data-tampilan] setelah halaman selesai diurai.
     Aturannya sama dengan tampilanDariAlamat() di sambut.js; hanya CSS Beranda yang memakainya. */
  if (/\/(index\.html)?$/.test(location.pathname) && location.hash && location.hash !== "#judul") {
    akar.setAttribute("data-tampilan-awal", "materi");
  }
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
