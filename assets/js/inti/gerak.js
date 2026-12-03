/* Neraca Warga · inti/gerak.js
   Bantuan gerak: deteksi gerak berkurang dan penunggu animasi yang tidak pernah menggantung. */

const kueriGerak = matchMedia("(prefers-reduced-motion: reduce)");

/** true bila pengguna meminta gerak berkurang. */
export function gerakDikurangi() {
  return kueriGerak.matches;
}

/**
 * Selesai setelah semua animasi elemen selesai; langsung selesai bila tidak ada animasi.
 * Animasi yang dibatalkan tidak dianggap galat.
 * @param {Element} el
 * @returns {Promise<void>}
 */
export async function setelahAnimasi(el) {
  const daftar = el?.getAnimations?.() ?? [];
  if (daftar.length === 0) return;
  await Promise.allSettled(daftar.map((animasi) => animasi.finished));
}
