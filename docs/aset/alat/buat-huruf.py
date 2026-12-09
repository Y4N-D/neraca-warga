#!/usr/bin/env python3
"""Membuat huruf situs Neraca Warga versi kecil (subset).

Pemakaian (dari akar repositori):
    python3 docs/aset/alat/buat-huruf.py <PlusJakartaSans[wght].ttf>
    python3 docs/aset/alat/buat-huruf.py --judul <LeagueSpartan[wght].ttf>

Huruf isi: Plus Jakarta Sans dari repositori Google Fonts, ofl/plusjakartasans/PlusJakartaSans[wght].ttf
(versi 2.071, commit a3ce071). Sumbu berat dibatasi 400-800.

Huruf judul halaman depan dan Beranda (GT-01 S7): League Spartan dari repositori Google Fonts,
ofl/leaguespartan/LeagueSpartan[wght].ttf (versi 2.002, sumber googlefonts/league-spartan commit 27341b9).
Dibuat satu instance statis tebal 700, karena judul hanya memakai berat itu.

Keduanya berlisensi SIL OFL 1.1 tanpa Reserved Font Name, sehingga hasil subset boleh tetap memakai nama aslinya.
Prasyarat: pip install fonttools brotli
"""
import io
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

AKAR = Path(__file__).resolve().parents[3]
KELUARAN_ISI = AKAR / "assets/font/plus-jakarta-sans-var-latin.woff2"
KELUARAN_JUDUL = AKAR / "assets/font/league-spartan-judul-latin.woff2"
PEMAKAIAN = ("Pemakaian: python3 docs/aset/alat/buat-huruf.py <PlusJakartaSans[wght].ttf>\n"
             "      atau python3 docs/aset/alat/buat-huruf.py --judul <LeagueSpartan[wght].ttf>")

# Rentang karakter (spesifikasi NW-02 S7). Huruf judul memakai rentang yang sama (GT-01 S7).
RENTANG = [
    (0x0020, 0x007E), (0x00A0, 0x00FF), (0x0131, 0x0131), (0x0152, 0x0153),
    (0x2009, 0x2009), (0x2013, 0x2014), (0x2018, 0x201A), (0x201C, 0x201E),
    (0x2022, 0x2022), (0x2026, 0x2026), (0x2032, 0x2033), (0x2039, 0x203A),
    (0x2190, 0x2193), (0x2212, 0x2212), (0x2264, 0x2265),
]
FITUR = ["kern", "liga", "calt", "ccmp", "locl", "mark", "tnum", "case"]


def kode_titik():
    for awal, akhir in RENTANG:
        yield from range(awal, akhir + 1)


def pangkas_dan_simpan(huruf, keluaran):
    # Simpan lalu muat ulang agar tabel hasil instancer lengkap sebelum di-subset.
    penyangga = io.BytesIO()
    huruf.save(penyangga)
    penyangga.seek(0)
    huruf = TTFont(penyangga, recalcTimestamp=False)
    opsi = subset.Options()
    opsi.layout_features = FITUR
    opsi.flavor = "woff2"
    opsi.name_IDs = ["*"]          # pertahankan nama, hak cipta, dan pemberitahuan lisensi
    opsi.name_languages = ["*"]
    opsi.notdef_outline = True
    opsi.hinting = False
    opsi.desubroutinize = True
    penyaring = subset.Subsetter(options=opsi)
    penyaring.populate(unicodes=list(kode_titik()))
    penyaring.subset(huruf)
    keluaran.parent.mkdir(parents=True, exist_ok=True)
    huruf.flavor = "woff2"
    huruf.save(keluaran)
    print(f"{keluaran.relative_to(AKAR)}: {keluaran.stat().st_size} B")


def main():
    argumen = sys.argv[1:]
    judul = argumen[:1] == ["--judul"]
    if judul:
        argumen = argumen[1:]
    if len(argumen) != 1:
        sys.exit(PEMAKAIAN)
    # recalcTimestamp=False: tanggal di tabel head tetap dari sumber, sehingga hasil selalu sama persis.
    huruf = TTFont(argumen[0], recalcTimestamp=False)
    if judul:
        # Satu berat 700 (judul GT-01); nama gaya ikut menjadi "Bold" lewat tabel STAT.
        huruf = instancer.instantiateVariableFont(huruf, {"wght": 700}, updateFontNames=True)
    else:
        # Batasi sumbu berat ke 400-800 (berat yang dipakai situs, 03 §2.3).
        huruf = instancer.instantiateVariableFont(huruf, {"wght": (400, 800)})
    huruf.recalcTimestamp = False
    pangkas_dan_simpan(huruf, KELUARAN_JUDUL if judul else KELUARAN_ISI)


if __name__ == "__main__":
    main()
