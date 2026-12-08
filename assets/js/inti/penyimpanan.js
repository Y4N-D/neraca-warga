/* Neraca Warga · inti/penyimpanan.js
   Pembungkus localStorage dengan satu kunci berversi (04 §8).
   - Salinan di memori diperbarui seketika; penulisan ke perangkat ditunda ±800 md.
   - Penulisan tertunda dituntaskan saat halaman ditinggalkan (pagehide / tersembunyi).
   - Bila localStorage diblokir atau penuh, data tetap hidup di memori dan
     peristiwa "nw:penyimpanan-gagal" dipancarkan sekali per halaman.
   - Saat data dimuat ulang (tab lain menulis), jalur yang belum dituntaskan di tab ini
     dipertahankan agar dua tab tidak saling menghapus perubahan (NW-04). */

export const KUNCI = "neraca-warga:v1";
const VERSI_DATA = 1;
const TUNDA_TULIS = 800;

let data = null;
let bisaDipakai = true;
let sudahMelaporkanGagal = false;
let pewaktu = 0;
let adaPerubahan = false;
let sudahDidengar = false;
/** Jalur yang ditulis sejak penulisan terakhir ke perangkat. */
const jalurTertunda = new Set();

function dataAwal() {
  return { versi: VERSI_DATA, pengaturan: { tema: "otomatis" } };
}

function laporkanGagal(galat) {
  bisaDipakai = false;
  if (sudahMelaporkanGagal) return;
  sudahMelaporkanGagal = true;
  window.dispatchEvent(new CustomEvent("nw:penyimpanan-gagal", { detail: { pesan: String(galat && galat.name || galat) } }));
}

function sahkan(mentah) {
  if (!mentah || typeof mentah !== "object" || Array.isArray(mentah)) return null;
  if (mentah.versi !== VERSI_DATA) return null;
  const hasil = structuredClone(mentah);
  if (!hasil.pengaturan || typeof hasil.pengaturan !== "object" || Array.isArray(hasil.pengaturan)) {
    hasil.pengaturan = { tema: "otomatis" };
  }
  if (!["otomatis", "terang", "gelap"].includes(hasil.pengaturan.tema)) {
    hasil.pengaturan.tema = "otomatis";
  }
  return hasil;
}

function bacaPerangkat() {
  try {
    const teks = localStorage.getItem(KUNCI);
    if (teks === null) return dataAwal();
    let mentah = null;
    try {
      mentah = JSON.parse(teks);
    } catch {
      mentah = null;
    }
    return sahkan(mentah) ?? dataAwal();
  } catch (galat) {
    laporkanGagal(galat);
    return dataAwal();
  }
}

function pastikanTermuat() {
  if (data === null) data = bacaPerangkat();
  if (!sudahDidengar) {
    sudahDidengar = true;
    window.addEventListener("pagehide", tuntaskan);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") tuntaskan();
    });
  }
  return data;
}

function pecahJalur(jalur) {
  return String(jalur).split(".").filter(Boolean);
}

/** true bila perangkat bisa dipakai untuk menyimpan. */
export function tersedia() {
  pastikanTermuat();
  return bisaDipakai;
}

/** Membaca nilai di jalur bertitik, misalnya "pengaturan.tema". Mengembalikan salinan. */
export function baca(jalur, cadangan = undefined) {
  let simpul = pastikanTermuat();
  for (const bagian of pecahJalur(jalur)) {
    if (simpul === null || typeof simpul !== "object" || !Object.hasOwn(simpul, bagian)) return cadangan;
    simpul = simpul[bagian];
  }
  return simpul === undefined ? cadangan : structuredClone(simpul);
}

/** Menulis nilai di jalur bertitik. Memori diperbarui seketika; perangkat menyusul (debounce). */
export function tulis(jalur, nilai) {
  const akar = pastikanTermuat();
  const bagian = pecahJalur(jalur);
  if (bagian.length === 0) return;
  let simpul = akar;
  for (const kunci of bagian.slice(0, -1)) {
    if (simpul[kunci] === null || typeof simpul[kunci] !== "object" || Array.isArray(simpul[kunci])) {
      simpul[kunci] = {};
    }
    simpul = simpul[kunci];
  }
  simpul[bagian.at(-1)] = structuredClone(nilai);
  jalurTertunda.add(bagian.join("."));
  adaPerubahan = true;
  clearTimeout(pewaktu);
  pewaktu = setTimeout(tuntaskan, TUNDA_TULIS);
}

/** Menulis perubahan tertunda ke perangkat sekarang juga. */
export function tuntaskan() {
  clearTimeout(pewaktu);
  pewaktu = 0;
  if (!adaPerubahan || data === null) return;
  adaPerubahan = false;
  jalurTertunda.clear();
  if (!bisaDipakai) return;
  try {
    localStorage.setItem(KUNCI, JSON.stringify(data));
  } catch (galat) {
    laporkanGagal(galat);
  }
}

/**
 * Membaca ulang dari perangkat (misalnya setelah tab lain mengubah data).
 * Jalur yang belum dituntaskan di tab ini ditulis ulang di atas data baru, kecuali
 * pertahankanTertunda bernilai false (misalnya data dihapus dari tab lain).
 */
export function muatUlang({ pertahankanTertunda = true } = {}) {
  clearTimeout(pewaktu);
  pewaktu = 0;
  const lama = data;
  const tertunda = pertahankanTertunda && lama !== null ? [...jalurTertunda] : [];
  adaPerubahan = false;
  jalurTertunda.clear();
  data = bacaPerangkat();
  for (const jalur of tertunda) {
    let simpul = lama;
    let ada = true;
    for (const kunci of pecahJalur(jalur)) {
      if (simpul === null || typeof simpul !== "object" || !Object.hasOwn(simpul, kunci)) {
        ada = false;
        break;
      }
      simpul = simpul[kunci];
    }
    if (ada) tulis(jalur, simpul);
  }
  return structuredClone(data);
}

/** Menghapus semua data Neraca Warga di perangkat ini. */
export function hapusSemua() {
  clearTimeout(pewaktu);
  pewaktu = 0;
  adaPerubahan = false;
  jalurTertunda.clear();
  data = dataAwal();
  try {
    localStorage.removeItem(KUNCI);
  } catch (galat) {
    laporkanGagal(galat);
  }
}
