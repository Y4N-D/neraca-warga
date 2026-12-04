#!/usr/bin/env python3
"""Memeriksa bahwa huruf situs memuat semua karakter teks situs (uji A-06).

Pemakaian (dari akar repositori):
    python3 docs/aset/alat/periksa-huruf.py

Teks yang diperiksa: semua *.html di akar, docs/02-SPESIFIKASI-KONTEN.md
(tanpa blok kode), serta assets/data/*.json dan assets/data/percakapan/*.json
bila sudah ada. Prasyarat: pip install fonttools brotli
"""
import glob
import re
import sys
import unicodedata
from pathlib import Path

from fontTools.ttLib import TTFont

AKAR = Path(__file__).resolve().parents[3]
HURUF = AKAR / "assets/font/plus-jakarta-sans-var-latin.woff2"
BATAS_KB = 90


def teks_berkas():
    pola = ["*.html", "assets/data/*.json", "assets/data/percakapan/*.json"]
    for p in pola:
        for nama in sorted(glob.glob(str(AKAR / p))):
            yield Path(nama), Path(nama).read_text(encoding="utf-8")
    konten = AKAR / "docs/02-SPESIFIKASI-KONTEN.md"
    if konten.exists():
        isi = re.sub(r"```.*?```", "", konten.read_text(encoding="utf-8"), flags=re.S)
        yield konten, isi


def main():
    if not HURUF.exists():
        sys.exit(f"Berkas huruf tidak ada: {HURUF.relative_to(AKAR)}")
    cmap = TTFont(HURUF).getBestCmap()
    hilang = {}
    jumlah_berkas = 0
    for berkas, isi in teks_berkas():
        jumlah_berkas += 1
        for ch in isi:
            if ch in "\n\r\t" or unicodedata.category(ch) in ("Cc", "Cf"):
                continue
            if ord(ch) not in cmap:
                hilang.setdefault(ch, set()).add(str(berkas.relative_to(AKAR)))
    berat = HURUF.stat().st_size
    gagal = False
    if berat > BATAS_KB * 1024:
        print(f"GAGAL: berat huruf {berat} B melebihi {BATAS_KB} KB")
        gagal = True
    if hilang:
        gagal = True
        for ch, asal in sorted(hilang.items(), key=lambda x: ord(x[0])):
            print(f"GAGAL: U+{ord(ch):04X} {unicodedata.name(ch, '?')} tidak ada di huruf; dipakai di {', '.join(sorted(asal))}")
    if gagal:
        sys.exit(1)
    print(f"A-06 lulus: {jumlah_berkas} berkas diperiksa, semua karakter tersedia; huruf {berat} B (batas {BATAS_KB} KB).")


if __name__ == "__main__":
    main()
