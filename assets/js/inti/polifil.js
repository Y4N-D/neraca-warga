/* Neraca Warga · inti/polifil.js
   Polifil Popover dimuat HANYA bila peramban belum mendukung Popover API
   (04 §6.1, ADR-08; MWG persistent-toast-notifications: deteksi pada HTMLElement.prototype). */

let janji = null;

/** Selesai setelah Popover API siap dipakai (bawaan atau polifil). */
export function siapkanPopover() {
  if (Object.hasOwn(HTMLElement.prototype, "popover")) return Promise.resolve();
  janji ??= import("../../vendor/popover-polyfill.min.js").catch((galat) => {
    console.warn("Polifil Popover gagal dimuat.", galat);
  });
  return janji;
}
