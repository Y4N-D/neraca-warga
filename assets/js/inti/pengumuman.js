/* Neraca Warga · inti/pengumuman.js
   Satu live region "polite" per halaman (#pengumuman).
   Panggilan beruntun digabung (debounce); teks yang sama tetap dibacakan ulang;
   pengumuman ditahan selama ada dialog modal yang terbuka (04 §6.1, MWG accessibility §8). */

let pewaktu = 0;
let teksTertunda = "";
let menungguDialog = false;

function wilayah() {
  return document.getElementById("pengumuman");
}

function dialogModal() {
  return document.querySelector("dialog:modal");
}

function tampilkan() {
  const el = wilayah();
  if (!el) return;
  const dialog = dialogModal();
  if (dialog) {
    if (!menungguDialog) {
      menungguDialog = true;
      dialog.addEventListener("close", () => {
        menungguDialog = false;
        clearTimeout(pewaktu);
        pewaktu = setTimeout(tampilkan, 150);
      }, { once: true });
    }
    return;
  }
  const teks = teksTertunda;
  el.textContent = "";
  requestAnimationFrame(() => {
    setTimeout(() => {
      el.textContent = teks;
    }, 50);
  });
}

/**
 * Mengumumkan teks kepada pembaca layar.
 * @param {string} teks
 * @param {{tunda?: number}} [pilihan]
 */
export function umumkan(teks, { tunda = 150 } = {}) {
  if (!wilayah()) return;
  teksTertunda = String(teks);
  clearTimeout(pewaktu);
  pewaktu = setTimeout(tampilkan, tunda);
}
