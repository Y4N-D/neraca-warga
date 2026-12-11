#!/usr/bin/env python3
"""Memeriksa bahwa huruf situs memuat semua karakter teks situs (uji A-06).

Pemakaian (dari akar repositori):
    python3 docs/aset/alat/periksa-huruf.py

Teks yang diperiksa: semua *.html di akar, docs/02-SPESIFIKASI-KONTEN.md
(tanpa blok kode), serta assets/data/*.json dan assets/data/percakapan/*.json
bila sudah ada. Huruf judul League Spartan dipakai untuk judul index.html
(h1#judul, docs/spek/GT-01.md S7) serta judul halaman pola C dan nomor layanan
di pita Butuh bantuan? (<main class="halaman-babak">, docs/spek/GT-03.md S8),
jadi huruf itu diperiksa terhadap teks tersebut. Berat kedua berkas huruf
dijumlah terhadap anggaran 04 §13. Prasyarat: pip install fonttools brotli
"""
import glob
import re
import sys
import unicodedata
from html.parser import HTMLParser
from pathlib import Path

from fontTools.ttLib import TTFont

AKAR = Path(__file__).resolve().parents[3]
HURUF = AKAR / "assets/font/plus-jakarta-sans-var-latin.woff2"
HURUF_JUDUL = AKAR / "assets/font/league-spartan-judul-latin.woff2"
BATAS_KB = 90


class TeksBantuan(HTMLParser):
    """Mengumpulkan teks <strong> di dalam .kotak-bantuan (nomor layanan, GT-03)."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.kotak = 0
        self.kuat = 0
        self.teks = []

    def handle_starttag(self, tag, attrs):
        kelas = (dict(attrs).get("class") or "").split()
        if self.kotak:
            if tag not in TeksJudul.KOSONG:
                self.kotak += 1
            if tag == "strong":
                self.kuat += 1
        elif "kotak-bantuan" in kelas:
            self.kotak = 1

    def handle_endtag(self, tag):
        if self.kotak:
            self.kotak -= 1
            if tag == "strong" and self.kuat:
                self.kuat -= 1

    def handle_data(self, data):
        if self.kuat:
            self.teks.append(data)


class TeksJudul(HTMLParser):
    """Mengumpulkan teks di dalam elemen ber-id "judul"."""

    KOSONG = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.kedalaman = 0
        self.ketemu = 0
        self.teks = []

    def handle_starttag(self, tag, attrs):
        if self.kedalaman:
            if tag not in self.KOSONG:
                self.kedalaman += 1
        elif dict(attrs).get("id") == "judul":
            self.ketemu += 1
            self.kedalaman = 1

    def handle_startendtag(self, tag, attrs):
        pass

    def handle_endtag(self, tag):
        if self.kedalaman:
            self.kedalaman -= 1

    def handle_data(self, data):
        if self.kedalaman:
            self.teks.append(data)


def teks_berkas():
    pola = ["*.html", "assets/data/*.json", "assets/data/percakapan/*.json"]
    for p in pola:
        for nama in sorted(glob.glob(str(AKAR / p))):
            yield Path(nama), Path(nama).read_text(encoding="utf-8")
    konten = AKAR / "docs/02-SPESIFIKASI-KONTEN.md"
    if konten.exists():
        isi = re.sub(r"```.*?```", "", konten.read_text(encoding="utf-8"), flags=re.S)
        yield konten, isi


def dilewati(ch):
    return ch in "\n\r\t" or unicodedata.category(ch) in ("Cc", "Cf")


def main():
    for berkas in (HURUF, HURUF_JUDUL):
        if not berkas.exists():
            sys.exit(f"Berkas huruf tidak ada: {berkas.relative_to(AKAR)}")
    cmap = TTFont(HURUF).getBestCmap()
    hilang = {}
    jumlah_berkas = 0
    for berkas, isi in teks_berkas():
        jumlah_berkas += 1
        for ch in isi:
            if dilewati(ch):
                continue
            if ord(ch) not in cmap:
                hilang.setdefault(ch, set()).add(str(berkas.relative_to(AKAR)))

    gagal = False
    pengurai = TeksJudul()
    pengurai.feed((AKAR / "index.html").read_text(encoding="utf-8"))
    judul = " ".join("".join(pengurai.teks).split())
    if pengurai.ketemu != 1 or not judul:
        print(f"GAGAL: index.html harus punya tepat satu elemen id=\"judul\" berisi teks (ditemukan {pengurai.ketemu})")
        gagal = True
    cmap_judul = TTFont(HURUF_JUDUL).getBestCmap()
    hilang_judul = sorted({ch for ch in judul if not dilewati(ch) and ord(ch) not in cmap_judul})
    for ch in hilang_judul:
        print(f"GAGAL: U+{ord(ch):04X} {unicodedata.name(ch, '?')} dari judul index.html tidak ada di League Spartan")
        gagal = True
    # Halaman pola C (GT-03 S8): judul halaman dan nomor layanan di pita Butuh bantuan?
    jumlah_pola_c = 0
    for nama in sorted(glob.glob(str(AKAR / "*.html"))):
        html = Path(nama).read_text(encoding="utf-8")
        if '<main class="halaman-babak">' not in html:
            continue
        jumlah_pola_c += 1
        p_judul, p_bantuan = TeksJudul(), TeksBantuan()
        p_judul.feed(html)
        if 'babak-bantuan' in html:
            p_bantuan.feed(html)
        teks = "".join(p_judul.teks) + "".join(p_bantuan.teks)
        for ch in sorted({ch for ch in teks if not dilewati(ch) and ord(ch) not in cmap_judul}):
            print(f"GAGAL: U+{ord(ch):04X} {unicodedata.name(ch, '?')} dari judul {Path(nama).name} tidak ada di League Spartan")
            gagal = True

    berat_isi = HURUF.stat().st_size
    berat_judul = HURUF_JUDUL.stat().st_size
    berat = berat_isi + berat_judul
    if berat > BATAS_KB * 1024:
        print(f"GAGAL: berat huruf {berat_isi} B + {berat_judul} B = {berat} B melebihi {BATAS_KB} KB")
        gagal = True
    if hilang:
        gagal = True
        for ch, asal in sorted(hilang.items(), key=lambda x: ord(x[0])):
            print(f"GAGAL: U+{ord(ch):04X} {unicodedata.name(ch, '?')} tidak ada di huruf; dipakai di {', '.join(sorted(asal))}")
    if gagal:
        sys.exit(1)
    print(
        f"A-06 lulus: {jumlah_berkas} berkas diperiksa, semua karakter tersedia; "
        f"judul index.html ({len(judul)} karakter) dan judul {jumlah_pola_c} halaman pola C tersedia di League Spartan; "
        f"huruf {berat_isi} B + {berat_judul} B = {berat} B (batas {BATAS_KB} KB)."
    )


if __name__ == "__main__":
    main()
