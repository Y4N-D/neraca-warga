#!/usr/bin/env python3
"""Membuat huruf Plus Jakarta Sans versi kecil (subset) untuk Neraca Warga.

Pemakaian (dari akar repositori):
    python3 docs/aset/alat/buat-huruf.py <berkas-sumber.ttf>

Sumber: repositori Google Fonts, ofl/plusjakartasans/PlusJakartaSans[wght].ttf
(versi 2.071, commit a3ce071). Lisensi SIL OFL 1.1 tanpa Reserved Font Name,
sehingga hasil subset boleh tetap memakai nama aslinya.
Prasyarat: pip install fonttools brotli
"""
import io
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

AKAR = Path(__file__).resolve().parents[3]
KELUARAN = AKAR / "assets/font/plus-jakarta-sans-var-latin.woff2"

# Rentang karakter (spesifikasi NW-02 S7).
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


def main():
    if len(sys.argv) != 2:
        sys.exit("Pemakaian: python3 docs/aset/alat/buat-huruf.py <PlusJakartaSans[wght].ttf>")
    # recalcTimestamp=False: tanggal di tabel head tetap dari sumber, sehingga hasil selalu sama persis.
    huruf = TTFont(sys.argv[1], recalcTimestamp=False)
    # Batasi sumbu berat ke 400-800 (berat yang dipakai situs, 03 §2.3).
    huruf = instancer.instantiateVariableFont(huruf, {"wght": (400, 800)})
    huruf.recalcTimestamp = False
    # Simpan lalu muat ulang agar tabel variasi lengkap sebelum di-subset.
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
    KELUARAN.parent.mkdir(parents=True, exist_ok=True)
    huruf.flavor = "woff2"
    huruf.save(KELUARAN)
    print(f"{KELUARAN.relative_to(AKAR)}: {KELUARAN.stat().st_size} B")


if __name__ == "__main__":
    main()
