/* Neraca Warga · modul halaman uji percakapan (NW-04 S13.2).
   Disajikan uji lewat page.route di assets/js/halaman/contoh-uji.js; tidak diterbitkan.
   - <nw-contoh-tunggu>: elemen tiruan untuk langkah "tunggu"; tombolnya memancarkan nw:selesai.
   - Pemeriksa tiruan untuk langkah "periksa": hasilnya diatur lewat window.__periksaContoh. */
import { daftarkanPemeriksa } from "../inti/percakapan.js";

class NwContohTunggu extends HTMLElement {
  connectedCallback() {
    if (this.querySelector("button")) return;
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "tombol tombol-kedua";
    tombol.textContent = "Selesaikan tugas contoh";
    tombol.addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("nw:selesai", { bubbles: true, detail: { skor: 100 } }));
    });
    this.append(tombol);
  }
}

if (!customElements.get("nw-contoh-tunggu")) customElements.define("nw-contoh-tunggu", NwContohTunggu);

const hasil = () => window.__periksaContoh ?? { kolomKosong: true, isianTambahanKosong: false };
daftarkanPemeriksa("kolomKosong", () => ({ cocok: Boolean(hasil().kolomKosong) }));
daftarkanPemeriksa("isianTambahanKosong", () => ({ cocok: Boolean(hasil().isianTambahanKosong) }));
