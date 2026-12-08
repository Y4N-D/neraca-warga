/* Neraca Warga · inti/data.js
   ambilData(nama): mengambil assets/data/{nama}.json sekali per halaman (04 §6.1).
   Alamat dihitung dari letak modul ini, sehingga tetap benar di subjalur /neraca-warga/ dan di 404.html. */

const simpanan = new Map();

/**
 * @param {string} nama misalnya "lencana" atau "percakapan/beranda"
 * @returns {Promise<any>}
 */
export function ambilData(nama) {
  if (!simpanan.has(nama)) {
    const alamat = new URL(`../../data/${nama}.json`, import.meta.url);
    const janji = fetch(alamat, { cache: "no-cache" }).then((jawaban) => {
      if (!jawaban.ok) throw new Error(`Data "${nama}" tidak dapat dimuat (status ${jawaban.status}).`);
      return jawaban.json();
    });
    simpanan.set(nama, janji);
  }
  return simpanan.get(nama);
}

/** true bila alamat memuat ?pratinjau=draf (naskah dan lencana draf ikut tampil). */
export function modePratinjau() {
  return new URLSearchParams(location.search).get("pratinjau") === "draf";
}
