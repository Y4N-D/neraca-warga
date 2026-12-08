/* Neraca Warga · inti/ikon.js
   Membuat <svg class="ikon" aria-hidden="true"><use href="assets/ikon/sprite.svg#…"></use></svg>
   tanpa innerHTML (docs/aset/README.md §4). Alamat relatif terhadap dokumen (404.html memakai <base>). */

const NS = "http://www.w3.org/2000/svg";

/** @param {string} id misalnya "ikon-hapus" */
export function ikon(id) {
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "ikon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(NS, "use");
  use.setAttribute("href", `assets/ikon/sprite.svg#${id}`);
  svg.append(use);
  return svg;
}
