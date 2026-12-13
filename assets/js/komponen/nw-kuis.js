/* Neraca Warga · komponen/nw-kuis.js · Kuis latihan Uji (docs/spek/NW-09.md S3; 02 §6; IM-19, IM-20). */

import { ambilData } from "../inti/data.js";
import { ikon } from "../inti/ikon.js";
import { umumkan } from "../inti/pengumuman.js";
import { gerakDikurangi } from "../inti/gerak.js";
import { bangunUcapan } from "../inti/isian.js";
import { modeKelas } from "../inti/progres.js";
import * as penyimpanan from "../inti/penyimpanan.js";
import { tampilkanKartu, daftarkanSumber } from "../inti/percakapan.js";
import { TEKS_UJI as T } from "../inti/teks-uji.js";

const BAGIAN = ["permasalahan", "upaya", "ham", "penegakanHukum"];

function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;
  return el;
}

class NwKuis extends HTMLElement {
  #ac = null;
  #d = null;
  #penanda = null;
  #el = {};
  #h = {};
  #urutan = [];
  #ke = 0;
  #jawab = new Map();
  #ulang = false;
  #hasil = null;
  #hasilUlang = null;
  #janji = null;
  #tanya = null;
  #tunda = null;

  connectedCallback() {
    if (this.#ac) return;
    this.#ac = new AbortController();
    const sinyal = { signal: this.#ac.signal };
    const q = (s, akar = this) => akar.querySelector(s);
    this.#el = {
      cadangan: q(".kuis-cadangan"),
      kemajuan: q(".kuis-kemajuan"),
      nomor: q("[data-nomor]"),
      ruas: [...this.querySelectorAll(".kemajuan-soal li")],
      soal: q(".soal"),
      teks: q(".soal-teks"),
      opsi: q(".opsi-daftar"),
      nara: q(".kuis-nara"),
      tombol: q(".kuis-tombol"),
      berikut: q('[data-kuis="berikut"]'),
      lihat: q('[data-kuis="hasil"]'),
    };
    const h = document.getElementById("hasil");
    if (h) {
      this.#h = { pita: h, judul: q("#judul-hasil", h), skor: q("[data-skor]", h), pesan: q("[data-pesan]", h), tp: [...h.querySelectorAll(".batang-tp li")], nara: q(".hasil-nara", h), saran: q("#rekomendasi", h), daftar: q("[data-saran]", h), ulangi: q(".hasil-tombol", h) };
      h.addEventListener("click", (e) => e.target.closest('[data-kuis="ulangi"]') && this.mulai(), sinyal);
    }
    daftarkanSumber("kuis", (s) => this.#sumber(s));
    this.addEventListener("click", (e) => this.#klik(e), sinyal);
    // Pita terbuka bersama ketukan pilihan N-UJI-01 (CLS, S1)
    document.addEventListener("click", (e) => e.target.closest?.('nw-tanya[kartu="N-UJI-01"] .tombol-pilihan') && this.#buka(), sinyal);
    document.addEventListener("nw:kartu-selesai", (e) => e.detail?.kartu === "N-UJI-01" && this.#buka(), sinyal);
    Promise.all([ambilData("kuis"), ambilData("percakapan/uji").catch(() => null)])
      .then(([d, n]) => {
        if (this.#d) return;
        this.#d = d;
        this.#penanda = n?.kartu?.find((k) => k.id === "N-UJI-02")?.langkah?.[0]?.penandaSoal ?? null;
        this.#el.cadangan.hidden = true;
        this.dataset.siap = "";
        if (this.#tunda) this.mulai(this.#tunda);
        else if (!n) this.#buka(); // naskah gagal (S8)
      })
      .catch((g) => console.warn(g));
  }

  disconnectedCallback() {
    this.#ac?.abort();
    this.#ac = null;
  }

  mulai({ mode } = {}) {
    if (!this.#d) {
      this.#tunda = { mode };
      return;
    }
    this.#tunda = null;
    if (!mode && !this.#hasil && this.#urutan.length) return; // S1 butir 4
    const fokus = !!this.#hasil;
    this.#ulang = mode === "belum-tepat" && !!this.#hasil;
    const semua = this.#d.butir.map((b) => b.no);
    this.#urutan = this.#ulang ? semua.filter((n) => !this.#hasil.benar.has(n)) : semua;
    this.#ke = 0;
    this.#jawab.clear();
    this.#el.nara.replaceChildren();
    this.#tanya = null;
    if (!this.#ulang) {
      this.#hasil = this.#hasilUlang = null;
      if (this.#h.pita) this.#h.pita.hidden = true;
      this.#h.nara?.replaceChildren();
      this.#janji = tampilkanKartu("N-UJI-02", this.#el.nara, { fokus: false });
      this.#tanya = this.#el.nara.querySelector("nw-tanya");
    }
    if (!this.#tanya) {
      this.#tanya = document.createElement("nw-tanya");
      this.#tanya.dataset.dalam = "";
      this.#el.nara.append(this.#tanya);
      this.#tanya.siapkan();
    }
    this.#buka();
    this.#el.kemajuan.hidden = this.#el.soal.hidden = false;
    this.#soal(fokus);
  }

  #buka() {
    this.closest(".babak")?.setAttribute("data-terbuka", "");
    if (!this.#urutan.length) this.mulai();
  }

  #soal(fokus) {
    const n = this.#urutan[this.#ke];
    const b = this.#d.butir[n - 1];
    this.#el.nomor.textContent = n;
    this.#el.ruas.forEach((li, i) => {
      const no = i + 1;
      const k = this.#urutan.indexOf(no);
      li.className = no === n ? "kini" : (k < 0 ? this.#ulang : k < this.#ke) ? "terjawab" : "";
    });
    this.#el.teks.textContent = b.soal;
    this.#el.teks.dataset.asal = "modul";
    this.#el.opsi.replaceChildren(...["a", "b", "c", "d"].map((h) => {
      const t = buat("button", "opsi");
      t.type = "button";
      t.dataset.huruf = h;
      const huruf = buat("span", "opsi-huruf", h);
      huruf.setAttribute("aria-hidden", "true");
      const isi = buat("span", "opsi-teks");
      const o = buat("span", "", b.opsi[h]);
      o.dataset.asal = "modul";
      isi.append(buat("span", "visually-hidden", `${h}. `), o);
      t.append(huruf, isi);
      const li = buat("li");
      li.append(t);
      return li;
    }));
    this.#el.nara.hidden = this.#el.tombol.hidden = true;
    if (fokus) this.#el.teks.focus();
  }

  #klik(e) {
    const o = e.target.closest(".opsi");
    if (o) return this.#pilih(o);
    const t = e.target.closest("[data-kuis]");
    if (t === this.#el.berikut) {
      this.#ke++;
      this.#soal(true);
    } else if (t === this.#el.lihat) this.#selesai();
  }

  #pilih(o) {
    const n = this.#urutan[this.#ke];
    if (!n || this.#jawab.has(n)) return;
    const b = this.#d.butir[n - 1];
    const tepat = o.dataset.huruf === b.kunci;
    this.#jawab.set(n, o.dataset.huruf);
    for (const t of this.#el.opsi.querySelectorAll(".opsi")) {
      const kunci = t.dataset.huruf === b.kunci;
      t.setAttribute("aria-disabled", "true");
      if (t === o) t.classList.add("dipilih");
      if (kunci || t === o) {
        t.classList.add(kunci ? "opsi-tepat" : "opsi-belum");
        t.lastChild.append(buat("span", "visually-hidden", kunci ? (t === o ? T.tepat : T.kunci) : T.belum));
        const tanda = ikon(kunci ? "ikon-centang" : "ikon-tutup");
        tanda.classList.add("opsi-tanda");
        t.append(tanda);
      } else t.classList.add("opsi-redup");
    }
    if (!gerakDikurangi()) this.#gerak(o, tepat);

    // N-UJI-02 (02 §15.7)
    const p = this.#penanda;
    const cari = (daftar) => daftar?.find((x) => x.soal?.includes(n))?.teks;
    const seg = [];
    const tanda = cari(p?.[tepat ? "tepat" : "belum"]);
    if (tanda) seg.push({ teks: `**${tanda}**` });
    if (!tepat && p?.jawabanTepat?.[0]) seg.push(p.jawabanTepat[0]);
    seg.push({ teks: b.pembahasan.teks });
    const { blok } = bangunUcapan(seg, { isian: (x) => (x === "opsi" ? `${b.kunci}. ${b.opsi[b.kunci]}` : null), syarat: () => true });
    const r = buat("p", "rujukan-soal");
    const tautan = buat("span");
    b.pembahasan.rujukan.forEach((x, i) => {
      const a = buat("a", "", x.label);
      a.href = x.href;
      tautan.append(...(i ? [" · ", a] : [a]));
    });
    r.append(ikon("ikon-ruang-baca"), tautan);
    blok.push(r);
    this.#el.nara.hidden = false;
    this.#tanya.alur?.replaceChildren();
    this.#tanya.pose(tepat ? "seimbang" : "miring", tepat ? "seimbang" : "miring");
    const akhir = this.#ke === this.#urutan.length - 1;
    this.#el.berikut.hidden = akhir;
    this.#el.lihat.hidden = !akhir;
    this.#el.tombol.hidden = false;
    this.#tanya.tambahNara(blok, { fokus: true });
  }

  #gerak(o, tepat) {
    o.dataset.gerak = tepat ? "tepat" : "belum";
    if (tepat) {
      const s = buat("span", "semburan");
      s.setAttribute("aria-hidden", "true");
      for (let i = 0; i < 8; i++) {
        const t = buat("i");
        t.style.setProperty("--i", i);
        s.append(t);
      }
      o.append(s);
    }
    setTimeout(() => {
      delete o.dataset.gerak;
      o.querySelector(".semburan")?.remove();
    }, 700);
  }

  async #selesai() {
    this.#el.tombol.hidden = true;
    const benar = new Set(this.#urutan.filter((n) => this.#jawab.get(n) === this.#d.butir[n - 1].kunci));
    if (this.#ulang) {
      this.#hasilUlang = { jumlah: this.#urutan.length, tepat: benar.size };
      this.#ulang = false;
      this.#kirim({ ulang: true, ...this.#hasilUlang });
      await new Promise((r) => setTimeout(r));
      const g = [...(this.#h.nara?.querySelectorAll(".gelembung-nara") ?? [])].pop();
      if (g) {
        g.tabIndex = -1;
        g.focus();
      }
      return;
    }
    const jml = (a, z) => [...benar].filter((n) => n >= a && n <= z).length;
    const r = { skor: benar.size * 10, tp1: jml(1, 5) * 20, tp2: jml(6, 10) * 20 };
    this.#hasil = { ...r, benar };
    this.#simpan(r);
    this.#tampilHasil(r);
    // Nilai diumumkan sebelum lencana (S1 butir 3)
    await new Promise((s) => setTimeout(s));
    this.#kirim(r);
    if ((await this.#janji) && this.#hasil?.skor === r.skor && this.#h.nara) tampilkanKartu("N-UJI-03", this.#h.nara, { fokus: false });
  }

  #kirim(detail) {
    this.dispatchEvent(new CustomEvent("nw:selesai", { bubbles: true, detail }));
  }

  #tampilHasil(r) {
    const h = this.#h;
    if (!h.pita) return;
    h.pesan.textContent = this.#d.hasil.pesan.find((p) => r.skor >= p.min && r.skor <= p.max)?.teks ?? "";
    [r.tp1, r.tp2].forEach((v, i) => {
      h.tp[i].querySelector(".tp-nilai").textContent = v;
      h.tp[i].style.setProperty("--tp", v);
    });
    const perlu = new Set();
    for (const b of this.#d.butir) if (!this.#hasil.benar.has(b.no)) for (const x of b.pembahasan.rujukan) perlu.add(x.bagian);
    const urut = Object.keys(this.#d.bagian).filter((k) => perlu.has(k));
    h.daftar.replaceChildren(...urut.map((k) => {
      const bg = this.#d.bagian[k];
      const i = BAGIAN.indexOf(k);
      const a = buat("a", "", i < 0 ? bg.judul : T.bagian(i + 1, bg.judul));
      a.href = bg.href;
      const li = buat("li");
      li.append(a);
      return li;
    }));
    h.saran.hidden = !urut.length;
    h.ulangi.hidden = r.skor === 100; // P3
    h.pita.hidden = false;
    this.#hitungNaik(h.skor, r.skor);
    h.judul.focus();
    umumkan(T.nilai(r.skor), { tunda: 0 });
  }

  #hitungNaik(el, nilai) {
    if (gerakDikurangi()) {
      el.textContent = nilai;
      return;
    }
    const awal = performance.now();
    const langkah = (t) => {
      const p = Math.min(1, (t - awal) / 800);
      el.textContent = Math.round(nilai * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(langkah);
    };
    el.textContent = 0;
    requestAnimationFrame(langkah);
  }

  #simpan(r) {
    if (modeKelas()) return;
    const lama = penyimpanan.baca("kuis");
    const riwayat = Array.isArray(lama?.riwayat) ? lama.riwayat : [];
    const d = new Date();
    const tanggal = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, "0")).join("-");
    penyimpanan.tulis("kuis", { terbaik: Math.max(r.skor, Number(lama?.terbaik) || 0), riwayat: [...riwayat, { tanggal, ...r }].slice(-5) });
  }

  #sumber(s) {
    const benar = this.#hasil?.benar;
    const jml = (a, z) => (benar ? [...benar].filter((n) => n >= a && n <= z).length : undefined);
    const b = this.#d?.butir[this.#urutan[this.#ke] - 1];
    const misi = penyimpanan.baca("percakapan.ingat.misiMenantang");
    return {
      opsiKunci: b && `${b.kunci}. ${b.opsi[b.kunci]}`,
      benarTp1: jml(1, 5),
      benarTp2: jml(6, 10),
      benarMisi: misi === "misi1" ? jml(1, 5) : misi === "misi2" ? jml(6, 10) : undefined,
      ulangJumlah: this.#hasilUlang?.jumlah,
      ulangTepat: this.#hasilUlang?.tepat,
    }[s];
  }
}

customElements.define("nw-kuis", NwKuis);
