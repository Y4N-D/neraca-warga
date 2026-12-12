/* Neraca Warga · komponen/lkpd-pasal.js · Langkah L4 LKPD: pemilih pasal + alasan per pasal
   (02 §5.6 L4; IM-12; docs/spek/NW-08.md). Dimuat nw-lkpd dengan import() saat L4 dicapai. */

import { ambilData } from "../inti/data.js";
import { TEKS_LKPD as T } from "../inti/teks-lkpd.js";
import { buat, kolom } from "./nw-lkpd.js";
import { JENIS, labelJenis } from "./nw-peta-pasal.js";

const { pasal } = await ambilData("pasal");

export function bangun(lkpd) {
  lkpd.pasal = pasal;
  const j = lkpd.jawaban;
  j.L4 ??= { pasal: [], alasan: {} };
  j.L4.alasan ??= {};
  const petunjuk = buat("p", "label-kolom", T.pilihPasal);
  const peta = document.createElement("nw-peta-pasal");
  peta.setAttribute("mode", "pilih");
  // Mode pilih (NW-08 S6): satu kisi tanpa judul kelompok, seperti contoh; setiap kotak berisi kotak centang asli
  // (memilih) dan tombol nama pasal (membuka pokok pengaturan). Membuka pasal di sini tidak dicatat ke Ruang Baca.
  peta.kelompok = [["pilih", "", () => true]];
  peta.isiKotak = (li, p, buka, sinyal) => {
    li.className = "kotak-pasal kotak-pilih";
    li.dataset.jenis = p.jenis;
    const sasaran = buat("label", "pilih-sasaran");
    const c = buat("input");
    c.type = "checkbox";
    c.checked = j.L4.pasal.includes(p.id);
    c.addEventListener("change", () => {
      peta.dispatchEvent(new CustomEvent("nw:pasal-dipilih", { bubbles: true, detail: { id: p.id, dipilih: c.checked } }));
    }, sinyal);
    sasaran.append(c, buat("span", "visually-hidden", `${p.label}, ${JENIS[p.jenis][1]}`));
    const b = buat("button", "pasal-label", p.label);
    b.type = "button";
    b.setAttribute("aria-label", T.pokokPasal(p.label));
    b.addEventListener("click", buka, sinyal);
    const jenis = labelJenis(p.jenis);
    jenis.setAttribute("aria-hidden", "true");
    li.append(sasaran, b, jenis);
    return b;
  };
  const daftar = buat("ol", "alasan-pasal");
  daftar.setAttribute("role", "list");
  const gambar = () => {
    const urut = pasal.filter((p) => j.L4.pasal.includes(p.id));
    daftar.replaceChildren(...urut.map((p) => {
      const li = buat("li");
      li.append(kolom(T.alasan(p.label), j.L4.alasan[p.id], (v) => { j.L4.alasan[p.id] = v; }, { baris: 2 }));
      return li;
    }));
    daftar.hidden = urut.length === 0;
  };
  peta.addEventListener("nw:pasal-dipilih", (e) => {
    const { id, dipilih } = e.detail;
    const set = new Set(j.L4.pasal);
    if (dipilih) set.add(id);
    else set.delete(id);
    j.L4.pasal = pasal.filter((p) => set.has(p.id)).map((p) => p.id);
    gambar();
    lkpd.simpan(true);
  });
  gambar();
  return [petunjuk, peta, daftar];
}
