#!/usr/bin/env python3
"""Merender ikon aplikasi PNG dan sampul video WebP dari berkas induk SVG.

Pemakaian (dari akar repositori):
    python3 docs/aset/alat/buat-png.py

Induk: docs/aset/sumber/ikon-aplikasi.svg (grup id="tanda") dan
docs/aset/sumber/sampul-video.svg. Prasyarat: rsvg-convert (librsvg) dan Pillow.
"""
import io
import re
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

AKAR = Path(__file__).resolve().parents[3]
SUMBER = AKAR / "docs/aset/sumber"
IKON = AKAR / "assets/ikon"
GAMBAR = AKAR / "assets/gambar"
TOSKA = "#0E6B68"


def render(svg_teks, lebar, tinggi):
    with tempfile.NamedTemporaryFile("w", suffix=".svg", delete=False) as f:
        f.write(svg_teks)
        jalur = f.name
    png = subprocess.run(["rsvg-convert", "-w", str(lebar), "-h", str(tinggi), jalur],
                         check=True, capture_output=True).stdout
    Path(jalur).unlink()
    return Image.open(io.BytesIO(png))


def tanda():
    induk = (SUMBER / "ikon-aplikasi.svg").read_text(encoding="utf-8")
    return re.search(r'<g id="tanda".*?</g></g>|<g id="tanda".*?</g>(?=\s*</g>)', induk, re.S).group(0)


def komposisi(isi_tanda, skala, ubin):
    # Tanda dalam koordinat 120 dengan pusat (60; 60,5) diletakkan di tengah kanvas 512.
    latar = (f'<rect width="512" height="512" rx="{512 * 0.22:.2f}" fill="{TOSKA}"/>' if ubin
             else f'<rect width="512" height="512" fill="{TOSKA}"/>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">'
            f'{latar}<g transform="translate(256 256) scale({skala}) translate(-60 -60.5)">{isi_tanda}</g></svg>')


def simpan_png(gambar, jalur, alfa):
    if alfa:
        hasil = gambar.convert("RGBA").quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    else:
        hasil = gambar.convert("RGB").quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    hasil.save(jalur, optimize=True)
    print(f"{jalur.relative_to(AKAR)}: {gambar.size[0]}x{gambar.size[1]}, {jalur.stat().st_size} B")


def main():
    isi = tanda()
    biasa = komposisi(isi, 2.9, ubin=True)
    penuh = komposisi(isi, 2.45, ubin=False)
    simpan_png(render(biasa, 192, 192), IKON / "ikon-192.png", alfa=True)
    simpan_png(render(biasa, 512, 512), IKON / "ikon-512.png", alfa=True)
    simpan_png(render(penuh, 512, 512), IKON / "ikon-maskable-512.png", alfa=False)
    simpan_png(render(penuh, 180, 180), IKON / "apple-touch-icon.png", alfa=False)
    sampul = SUMBER / "sampul-video.svg"
    if sampul.exists():
        gambar = render(sampul.read_text(encoding="utf-8"), 1280, 720).convert("RGB")
        keluaran = GAMBAR / "sampul-video.webp"
        gambar.save(keluaran, "WEBP", quality=82, method=6)
        print(f"{keluaran.relative_to(AKAR)}: 1280x720, {keluaran.stat().st_size} B")
    else:
        print("Lewati sampul: docs/aset/sumber/sampul-video.svg belum ada")


if __name__ == "__main__":
    main()
