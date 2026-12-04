#!/usr/bin/env python3
"""Membangun ilustrasi SVG Neraca Warga dari kode (perangkat tokoh dan adegan).

Pemakaian (dari akar repositori):
    python3 docs/aset/alat/buat-ilustrasi.py            # semua adegan
    python3 docs/aset/alat/buat-ilustrasi.py uji 404    # adegan tertentu

Keluaran: assets/gambar/<nama>.svg dan docs/aset/sumber/sampul-video.svg
(induk sampul; WebP-nya dibuat oleh buat-png.py). selidiki.svg dan
kasus-4.svg digambar langsung sebagai SVG (draf Gerbang 1 yang disetujui)
dan disunting langsung; skrip ini tidak menimpanya.

Aturan gaya ada di docs/aset/README.md dan docs/spek/NW-02.md S8.
Hanya memakai pustaka standar Python.
"""
import sys
from pathlib import Path

AKAR = Path(__file__).resolve().parents[3]
TOKEN = {
    "seimbang": ("#0E6B68", "#5CC8C2"), "hak": ("#1F4FA3", "#8DB5FF"), "kewajiban": ("#A64B0A", "#F6B26B"),
    "seimbang-muda": ("#E2F1EF", "#133332"), "hak-muda": ("#E7EEFB", "#17263F"), "kewajiban-muda": ("#FCEFE3", "#3A2614"),
    "tinta": ("#1F2328", "#E6EDF3"), "tinta-lembut": ("#57606A", "#A8B3BF"), "permukaan": ("#FFFFFF", "#17212B"),
    "garis-halus": ("#E4DED4", "#26323E"), "kertas": ("#FBF8F3", "#0F1720"), "di-atas-merek": ("#FFFFFF", "#0F1720"),
}
KULIT = {1: "#F1C8A4", 2: "#C98C5A", 3: "#8F5A36", 4: "#6B4428"}
RAMBUT, PUTIH, BIRU, DETAIL = "#2A201B", "#FFFFFF", "#1E3354", "#1F2328"
MODE = {"tetap": False}


def T(nama):
    terang, gelap = TOKEN[nama]
    return gelap if MODE["tetap"] else f"var(--warna-{nama}, {terang})"


def g(isi, **atr):
    a = "".join(f' {k.replace("_", "-")}="{v}"' for k, v in atr.items() if v is not None)
    return f"<g{a}>{isi}</g>"


def pindah(x, y, s=1, isi="", balik=False):
    sk = f" scale({-s if balik else s} {s})" if (s != 1 or balik) else ""
    return f'<g transform="translate({x} {y}){sk}">{isi}</g>'


def p(d, **atr):
    a = "".join(f' {k.replace("_", "-")}="{v}"' for k, v in atr.items() if v is not None)
    return f'<path d="{d}"{a}/>'


def c(cx, cy, r, **atr):
    a = "".join(f' {k.replace("_", "-")}="{v}"' for k, v in atr.items() if v is not None)
    return f'<circle cx="{cx}" cy="{cy}" r="{r}"{a}/>'


def e(cx, cy, rx, ry, **atr):
    a = "".join(f' {k.replace("_", "-")}="{v}"' for k, v in atr.items() if v is not None)
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}"{a}/>'


def r(x, y, w, h, rx=0, **atr):
    a = "".join(f' {k.replace("_", "-")}="{v}"' for k, v in atr.items() if v is not None)
    rr = f' rx="{rx}"' if rx else ""
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}"{rr}{a}/>'


def latar(nama):
    return r(0, 0, 360, 240, 20, fill=T(nama))


def bawah(d_atas, kanan=360, kiri=0):
    """Menutup bentuk ke tepi bawah kanvas dengan sudut bulat r 20."""
    return f"{d_atas}V220A20 20 0 0 1 340 240H20A20 20 0 0 1 0 220Z"


# ---------- bagian tokoh (koordinat lokal, pusat kepala 0,0, jari-jari kepala 21) ----------
def mata(jenis, kx=7.5, y=3):
    if jenis == "terbuka":
        return e(-kx, y, 1.9, 2.5, fill=DETAIL, stroke="none") + e(kx, y, 1.9, 2.5, fill=DETAIL, stroke="none")
    if jenis == "melirik":
        return e(-kx + 1.6, y - 0.6, 1.9, 2.5, fill=DETAIL, stroke="none") + e(kx + 1.6, y - 0.6, 1.9, 2.5, fill=DETAIL, stroke="none")
    if jenis == "senang":
        return p(f"M{-kx-3} {y+1}Q{-kx} {y-3} {-kx+3} {y+1}M{kx-3} {y+1}Q{kx} {y-3} {kx+3} {y+1}", fill="none", stroke=DETAIL, stroke_width="1.8")
    if jenis == "pejam":
        return p(f"M{-kx-3} {y}Q{-kx} {y+2.6} {-kx+3} {y}M{kx-3} {y}Q{kx} {y+2.6} {kx+3} {y}", fill="none", stroke=DETAIL, stroke_width="1.8")
    raise ValueError(jenis)


def alis(jenis, kx=7.5, y=-5.5):
    if jenis == "biasa":
        return p(f"M{-kx-3.5} {y}Q{-kx} {y-2.4} {-kx+3.5} {y-0.2}M{kx+3.5} {y}Q{kx} {y-2.4} {kx-3.5} {y-0.2}", fill="none", stroke=DETAIL, stroke_width="1.8")
    if jenis == "naik":
        return p(f"M{-kx-3.5} {y-1.5}Q{-kx} {y-4.2} {-kx+3.5} {y-1.7}M{kx+3.5} {y-1.5}Q{kx} {y-4.2} {kx-3.5} {y-1.7}", fill="none", stroke=DETAIL, stroke_width="1.8")
    return ""


def mulut(jenis, y=11):
    if jenis == "senyum":
        return p(f"M-4.5 {y}Q0 {y+4} 4.5 {y}", fill="none", stroke=DETAIL, stroke_width="1.8")
    if jenis == "lebar":
        return p(f"M-5.5 {y}Q0 {y+6.5} 5.5 {y}Z", fill=DETAIL, stroke=DETAIL, stroke_width="1.4")
    if jenis == "kecil":
        return p(f"M-3 {y+0.5}Q0 {y+2.6} 3 {y+0.5}", fill="none", stroke=DETAIL, stroke_width="1.8")
    if jenis == "datar":
        return p(f"M-3.5 {y+1}H3", fill="none", stroke=DETAIL, stroke_width="1.8")
    raise ValueError(jenis)


EKSPRESI = {
    "senyum": ("terbuka", "biasa", "senyum"),
    "ceria": ("senang", "", "lebar"),
    "gembira": ("terbuka", "naik", "lebar"),
    "fokus": ("melirik", "biasa", "kecil"),
    "tenang": ("pejam", "", "senyum"),
}


def wajah(ekspresi, kx=7.5):
    m, a, mu = EKSPRESI[ekspresi]
    return mata(m, kx) + alis(a, kx) + mulut(mu)


def kacamata(kx=8, y=3.5):
    return g(c(-kx, y, 6.5, fill=PUTIH, fill_opacity=".18") + c(kx, y, 6.5, fill=PUTIH, fill_opacity=".18")
             + p(f"M-1.5 {y-1}Q0 {y-2.5} 1.5 {y-1}M{-kx-6.5} {y-1.5}-20.5 {y-3}M{kx+6.5} {y-1.5} 20.5 {y-3}"),
             fill="none", stroke=DETAIL, stroke_width="1.8")


def rambut_belakang(gaya):
    if gaya == "bob":
        return p("M-25 8C-28-17-13-29 0-29C13-29 28-17 25 8V22Q19 27 13 22H-13Q-19 27-25 22Z", fill=RAMBUT)
    if gaya == "kepang":
        kepang = "".join(e(sx * 22, 20 + i * 9, 5.2, 5.6, fill=RAMBUT) for sx in (-1, 1) for i in range(4))
        ikat = c(-22, 54, 2.6, fill=T("kewajiban")) + c(22, 54, 2.6, fill=T("kewajiban"))
        return p("M-24 10C-27-16-13-28 0-28C13-28 27-16 24 10Z", fill=RAMBUT) + kepang + ikat
    return ""


def rambut_depan(gaya):
    if gaya == "pendek":
        return p("M-21.5 1C-24-19-10-27.5 2-27C17-26.5 25-16 21.5 1C19-7 13-12 4-12.5C-6-13-15-8-21.5 1Z", fill=RAMBUT)
    if gaya == "bob":
        return p("M-21-3C-19-20-6-25 4-24C14-23 21-15 22-3C14-10 8-12-1-10.5C-9-9-15-6.5-21-3Z", fill=RAMBUT)
    if gaya == "keriting":
        return p("M-22 2C-27-3-25-11-20-13C-21-20-14-26-7-24C-4-29 4-29 7-24C14-26 21-20 20-13C25-11 27-3 22 2"
                 "C19-6 12-10 6-9C2-12-2-12-6-9C-12-10-19-6-22 2Z", fill=RAMBUT)
    if gaya == "kepang":
        return p("M-21-2C-19-19-6-24 2-24C12-24 21-17 21-2C16-12 6-14 0-13C-8-12-15-8-21-2Z", fill=RAMBUT)
    return ""


def kepala_depan(kulit, gaya="pendek", jilbab=False, kaca=False, ekspresi="senyum"):
    if jilbab:
        kain = p("M0-29C18-29 29-15 28 4C27 17 29 27 33 36C37 48 24 59 0 61C-24 59-37 48-33 36C-29 27-27 17-28 4C-29-15-18-29 0-29Z", fill=PUTIH)
        muka = e(0, 3, 15.5, 18, fill=kulit)
        isi = kain + muka + wajah(ekspresi, kx=6.5)
        if kaca:
            isi += kacamata(kx=6.8, y=2.5).replace("20.5", "15.5")
        return isi
    isi = rambut_belakang(gaya)
    if gaya not in ("bob", "kepang"):
        isi += c(-21, 4, 5, fill=kulit) + c(21, 4, 5, fill=kulit)
    isi += c(0, 0, 21, fill=kulit) + rambut_depan(gaya) + wajah(ekspresi)
    if kaca:
        isi += kacamata()
    return isi


def badan_depan(kulit, dasi=True, panjang=100):
    isi = r(-6, 12, 12, 20, fill=kulit)
    isi += p(f"M-37 {panjang}V56Q-37 34-15 31H15Q37 34 37 56V{panjang}Z", fill=PUTIH)
    if dasi:
        isi += p("M-13 30-3 42-13 44ZM13 30 3 42 13 44Z", fill=PUTIH)
        isi += p("M-3.5 37H3.5L2.5 42 5.5 64 0 70-5.5 64-2.5 42Z", fill=BIRU)
    return isi


def anggota(d, kulit, tebal=9.5):
    """Lengan atau kaki: garis tepi tebal lalu isi warna kulit di atasnya."""
    return p(d, fill="none", stroke_width=f"{tebal + 4.5}") + p(d, fill="none", stroke=kulit, stroke_width=f"{tebal}")


def lengan_baju(sisi, sudut=0):
    """Lengan kemeja pendek di bahu. sisi -1 = kiri layar, 1 = kanan layar."""
    d = "M35 42Q46 47 46 66H33Q33 55 30 47Z"
    if sisi < 0:
        d = "M-35 42Q-46 47-46 66H-33Q-33 55-30 47Z"
    return p(d, fill=PUTIH) if not sudut else g(p(d, fill=PUTIH), transform=f"rotate({sudut} {sisi*33} 42)")


def kepal_telunjuk(x, y, kulit):
    return r(x - 3, y - 20, 6, 17, 3, fill=kulit) + r(x - 7, y - 6, 14, 13, 5.5, fill=kulit)


def telapak(x, y, kulit, putar=0):
    bentuk = p("M-6-8Q-6-11-3-11Q0-11 0-8V-10Q0-13 3-13Q6-13 6-10V2Q6 8 0 8Q-7 8-7 2V-4Q-10-6-10-2V1",
               fill=kulit)
    return f'<g transform="translate({x} {y}) rotate({putar})">{bentuk}</g>'


def mitten(x, y, kulit, putar=0, s=1):
    bentuk = p("M0-7Q7-7 8.5-1.5Q9.5 4 3.5 6H-3Q-7.5 5.5-7 1L-6-3.5Q-4.5-7 0-7Z", fill=kulit)
    return f'<g transform="translate({x} {y}) rotate({putar}) scale({s})">{bentuk}</g>'


# ---------- benda kecil ----------
def lencana(x, y, ikon, rr=15):
    """Lingkaran permukaan berisi ikon hak / kewajiban / neraca."""
    isi = c(0, 0, rr, fill=T("permukaan"), stroke_width="2")
    if ikon == "hak":
        isi += p("M0-9 7.5-6V-.5C7.5 4.5 4 8 0 10C-4 8-7.5 4.5-7.5-.5V-6Z", fill=T("hak"), stroke="none")
    elif ikon == "kewajiban":
        isi += g(p("M0-2.5C-6.5-6.5-4.5-12 0-8.6C4.5-12 6.5-6.5 0-2.5Z")
                 + p("M-11.5 1.8H-3Q0 1.8 0 4Q0 5.9-2.6 6H2.6L8.4 2.4Q10.4 1.3 11.3 2.8Q12 4.2 10.5 5.5L4.6 10.4H-11.5Z"),
                 fill=T("kewajiban"), stroke="none")
    elif ikon == "neraca":
        isi += g(p("M0-7V8M-4.5 8H4.5M-9-3H9M-9-3-11.5 3M-9-3-6.5 3M9-3 6.5 3M9-3 11.5 3")
                 + p("M-12 3Q-9 6.5-6 3M6 3Q9 6.5 12 3", fill=T("seimbang")),
                 stroke=T("seimbang"), stroke_width="2.2", fill="none")
    elif ikon == "hati":
        isi += p("M0 7C-9 1-7-7-0-3C7-7 9 1 0 7Z", fill=T("kewajiban"), stroke="none")
    return pindah(x, y, isi=isi)


def neraca(x, y, s=1, miring=0, wajah_ada=False):
    """Neraca bentuk logo (tanpa wajah), koordinat logo 120, poros (60,45)."""
    S, K, H = T("seimbang"), T("kewajiban"), T("hak")
    lengan = (r(10, 40, 100, 10, 5, fill=S, stroke="none")
              + g(p("M19 45 8 76M19 45 30 76", fill="none", stroke=S, stroke_width="4") + p("M2 75H36A17 12 0 0 1 2 75Z", fill=K, stroke="none"),
                  transform=f"rotate({-miring} 19 45)" if miring else None)
              + g(p("M101 45 90 76M101 45 112 76", fill="none", stroke=S, stroke_width="4") + p("M84 75H118A17 12 0 0 1 84 75Z", fill=H, stroke="none"),
                  transform=f"rotate({-miring} 101 45)" if miring else None))
    if miring:
        lengan = g(lengan, transform=f"rotate({miring} 60 45)")
    tiang = g(r(55, 20, 10, 86, 5) + p("M34 114C34 105 45 100 60 100S86 105 86 114Z") + c(60, 45, 8) + c(60, 17, 10), fill=S, stroke="none")
    return f'<g transform="translate({x} {y}) scale({s}) translate(-60 -60)" stroke-linecap="round" stroke-linejoin="round">{lengan}{tiang}</g>'


def bungkus(isi, nama_berkas, komentar):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 240" width="360" height="240">\n'
            f"<!-- {komentar} Neraca Warga, CC BY-NC-SA 4.0. -->\n"
            f'<g id="gambar" stroke-linecap="round" stroke-linejoin="round">{isi}</g>\n</svg>\n')


def garis_tepi(isi, lebar="2.5"):
    return g(isi, stroke=T("tinta"), stroke_width=lebar)


# ---------- adegan ----------
def tokoh_belakang(kulit, gaya, angkat):
    """Siswa dilihat dari belakang. angkat: 'kiri' (lengan kiri layar), 'kanan', atau 'dua'."""
    isi = ""
    sisi_angkat = {"kiri": [-1], "kanan": [1], "dua": [-1, 1]}[angkat]
    # lengan yang turun (di bawah bingkai)
    for s in (-1, 1):
        if s not in sisi_angkat:
            isi += anggota(f"M{s*34} 50 {s*40} 120", kulit)
    isi += r(-7, 12, 14, 24, fill=kulit)
    isi += p("M-41 120V62Q-41 38-16 34H16Q41 38 41 62V120Z", fill=PUTIH)
    isi += p("M-14 33Q0 39 14 33", fill="none", stroke_width="2")
    for s in (-1, 1):
        if s not in sisi_angkat:
            isi += p(f"M{s*36} 40Q{s*48} 46 {s*47} 66H{s*34}Q{s*34} 54 {s*31} 46Z", fill=PUTIH)
    # lengan terangkat
    for s in sisi_angkat:
        isi += anggota(f"M{s*30} 50Q{s*50} 30 {s*50} -22", kulit)
        isi += g(p("M-8 0Q-9 -12-2-13 4-13 9-8 10-2 9 8 1 10-7 9-9 4-8 0Z", fill=kulit)
                 + p("M-3-12V-19M1-13V-20M5-11V-17", fill="none", stroke=kulit, stroke_width="3.2"),
                 transform=f"translate({s*50} -28)")
        isi += p(f"M{s*28} 52Q{s*39} 41 {s*41.5} 31", fill="none", stroke_width="21") + p(f"M{s*28} 52Q{s*39} 41 {s*41.5} 31", fill="none", stroke=PUTIH, stroke_width="16.5")
    # kepala dari belakang
    if gaya == "jilbab":
        isi += p("M0-26C16-26 26-14 26 0C26 14 30 26 38 40C42 50 30 62 0 64C-30 62-42 50-38 40C-30 26-26 14-26 0C-26-14-16-26 0-26Z", fill=PUTIH)
    else:
        isi += c(-22, 2, 5, fill=kulit) + c(22, 2, 5, fill=kulit)
        isi += c(0, 0, 22, fill=kulit)
        if gaya == "pendek":
            isi += p("M-22.5 3C-24-18-11-26 0-26C11-26 24-18 22.5 3C21 11 13 15 0 15C-13 15-21 11-22.5 3Z", fill=RAMBUT)
        elif gaya == "kuncir":
            isi += p("M-22.5 5C-24-18-11-26 0-26C11-26 24-18 22.5 5C21 13 13 17 0 17C-13 17-21 13-22.5 5Z", fill=RAMBUT)
            isi += p("M-6 6C-10 20-8 40 0 54C8 40 10 20 6 6Z", fill=RAMBUT)
            isi += r(-6.5, 3, 13, 6, 3, fill=T("seimbang"))
    return isi


def adegan_mulai():
    """Menghasilkan mulai.svg."""
    papan = r(58, 12, 244, 96, 10, fill=T("permukaan"))
    garis_papan = p("M80 32H116M80 42H106M244 32H280M254 42H280", fill="none", stroke=T("tinta-lembut"), stroke_width="2.5")
    isi = latar("seimbang-muda")
    isi += garis_tepi(papan) + garis_papan + garis_tepi(neraca(180, 58, 0.56), "2")
    isi += garis_tepi(
        pindah(86, 170, isi=tokoh_belakang(KULIT[3], "pendek", "kiri"))
        + pindah(180, 172, isi=tokoh_belakang(KULIT[2], "jilbab", "dua"))
        + pindah(274, 170, isi=tokoh_belakang(KULIT[1], "kuncir", "kanan")))
    isi += garis_tepi(lencana(36, 110, "kewajiban") + lencana(180, 124, "neraca") + lencana(324, 110, "hak"), "2")
    return bungkus(isi, "mulai.svg", "Ilustrasi Stasiun Mulai: siswa mengangkat tangan.")


def siswa_amati():
    k = KULIT[4]
    isi = anggota("M-40 62-41 140", k)
    isi += badan_depan(k, panjang=140)
    isi += lengan_baju(-1)
    isi += anggota("M31 47 38 86 15 30", k)
    isi += p("M35 42Q46 47 46 64H33Q33 55 30 47Z", fill=PUTIH)
    isi += kepala_depan(k, "pendek", kaca=True, ekspresi="fokus")
    isi += mitten(13, 25, k, putar=-60, s=1.05)
    return isi


def adegan_amati():
    """Menghasilkan amati.svg."""
    grafik = r(148, 24, 190, 176, 12, fill=T("permukaan"))
    sumbu = p("M170 44V176H320", fill="none", stroke=T("tinta-lembut"), stroke_width="2.5")
    batang = "".join(r(178 + i * 28, 176 - h, 18, h, 3, fill=T("hak")) for i, h in enumerate((34, 50, 66, 92, 118)))
    kaca_pembesar = (p("M288 122 322 158", fill="none", stroke_width="17") + p("M288 122 322 158", fill="none", stroke=T("seimbang"), stroke_width="12")
                     + c(262, 96, 36, fill=T("hak-muda"), fill_opacity=".45", stroke_width="13")
                     + c(262, 96, 36, fill="none", stroke=T("seimbang"), stroke_width="8")
                     + p("M244 80Q250 70 262 68", fill="none", stroke=T("permukaan"), stroke_width="4"))
    isi = latar("hak-muda")
    isi += c(70, 60, 30, fill=T("permukaan"), fill_opacity=".55") + c(112, 34, 12, fill=T("permukaan"), fill_opacity=".55")
    isi += garis_tepi(grafik) + sumbu + garis_tepi(batang, "2")
    isi += garis_tepi(kaca_pembesar)
    isi += garis_tepi(pindah(80, 118, isi=siswa_amati()))
    return bungkus(isi, "amati.svg", "Ilustrasi Stasiun Amati: kaca pembesar di atas grafik.")


def siswa_uji():
    k = KULIT[3]
    isi = anggota("M40 62 41 140", k)
    isi += badan_depan(k, panjang=140)
    isi += lengan_baju(1)
    isi += anggota("M-31 45-51 34V2", k)
    isi += p("M-27 33-41 26Q-49 29-47 39L-33 50Z", fill=PUTIH)
    isi += g(p("M-6 22 8-20", fill="none", stroke_width="7.5") + p("M-4 16 8-20", fill="none", stroke=T("kewajiban"), stroke_width="4", stroke_linecap="butt")
             + p("M-7.5 24.5-5.6 18.4-1.8 19.6Z", fill=T("kewajiban-muda"), stroke_width="1.5"), transform="translate(-51 -4)")
    isi += r(-58, -8, 14, 13, 5.5, fill=k)
    isi += kepala_depan(k, "keriting", ekspresi="gembira")
    return isi


def kartu_soal():
    belakang = (g(r(176, 40, 150, 170, 12, fill=T("permukaan")), transform="rotate(7 251 125)")
                + g(r(170, 36, 150, 170, 12, fill=T("permukaan")), transform="rotate(-4 245 121)"))
    depan = r(166, 30, 156, 180, 12, fill=T("permukaan"))
    garis = p("M186 54H270M186 64H240", fill="none", stroke=T("tinta-lembut"), stroke_width="3")
    baris = ""
    for i, y in enumerate((92, 124, 156, 188)):
        if i == 2:
            baris += r(178, y - 13, 132, 26, 13, fill=T("seimbang-muda"), stroke="none")
            baris += c(194, y, 9, fill=T("seimbang"), stroke=T("seimbang"), stroke_width="2.5")
            baris += p(f"M189.5 {y}l3 3.2 6-6.4", fill="none", stroke=T("permukaan"), stroke_width="2.6")
        else:
            baris += c(194, y, 8, fill="none", stroke=T("tinta-lembut"), stroke_width="2.5")
        baris += p(f"M218 {y}H{290 if i % 2 else 298}", fill="none", stroke=T("tinta-lembut"), stroke_width="3")
    titik = "".join(c(194 + 17 * dx, 156 + 17 * dy, 2.2, fill=T("seimbang"), stroke="none")
                    for dx, dy in ((0, -1), (0.72, -0.72), (1, 0), (0.72, 0.72), (0, 1), (-0.72, 0.72), (-1, 0), (-0.72, -0.72)))
    return garis_tepi(belakang + depan) + garis + baris + titik


def adegan_uji():
    """Menghasilkan uji.svg."""
    isi = latar("kewajiban-muda")
    isi += c(300, 214, 40, fill=T("permukaan"), fill_opacity=".5") + c(40, 40, 22, fill=T("permukaan"), fill_opacity=".5")
    isi += kartu_soal()
    isi += garis_tepi(pindah(92, 120, isi=siswa_uji()))
    return bungkus(isi, "uji.svg", "Ilustrasi Stasiun Uji: kartu soal dan centang.")


def siswi_duduk():
    k = KULIT[4]
    isi = anggota("M-15 110-17 146", k) + anggota("M15 110 17 146", k)
    isi += e(-18, 151, 9, 5, fill=RAMBUT) + e(18, 151, 9, 5, fill=RAMBUT)
    isi += badan_depan(k, panjang=88)
    isi += p("M-36 82H36L46 114Q0 122-46 114Z", fill=BIRU)
    for s in (-1, 1):
        isi += anggota(f"M{s*39} 60 {s*38} 86 {s*15} 96", k)
        isi += lengan_baju(s)
    isi += mitten(-12, 97, k, putar=10) + mitten(12, 97, k, putar=170)
    isi += kepala_depan(k, "kepang", ekspresi="tenang")
    return isi


def adegan_renungkan():
    """Menghasilkan renungkan.svg."""
    isi = latar("seimbang-muda")
    for rr, op in ((96, ".35"), (74, ".5"), (52, ".7")):
        isi += c(128, 74, rr, fill=T("permukaan"), fill_opacity=op)
    isi += p(bawah("M0 212H360"), fill=T("permukaan"), fill_opacity=".55")
    bangku = (r(48, 164, 270, 12, 6, fill=T("kewajiban-muda"))
              + r(64, 176, 9, 38, 3, fill=T("kewajiban-muda")) + r(292, 176, 9, 38, 3, fill=T("kewajiban-muda")))
    buku = (g(r(214, 148, 54, 14, 3, fill=T("hak")) + p("M220 155H262", fill="none", stroke=T("permukaan"), stroke_width="2"), transform="rotate(-3 241 155)")
            + g(r(232, 128, 22, 22, 2, fill=T("kewajiban-muda")) + p("M236 136H250M236 142H246", fill="none", stroke=T("tinta-lembut"), stroke_width="2"), transform="rotate(8 243 139)"))
    tanaman = (p("M304 214h28l-4-26h-20z", fill=T("kewajiban"))
               + p("M318 188C312 176 300 172 294 160C306 160 316 170 318 182Z", fill=T("seimbang"))
               + p("M318 188C322 172 332 164 342 156C342 170 332 180 320 186Z", fill=T("seimbang"))
               + p("M318 188V156", fill="none", stroke=T("seimbang"), stroke_width="3"))
    isi += garis_tepi(bangku + buku + tanaman)
    isi += garis_tepi(pindah(128, 64, 0.92, siswi_duduk()))
    return bungkus(isi, "renungkan.svg", "Ilustrasi Stasiun Renungkan: siswi duduk tenang.")


def siswi_berdiri():
    k = KULIT[1]
    isi = anggota("M-40 62-44 132", k)
    isi += p("M-40 150H40L46 196H-46Z", fill=BIRU)
    isi += e(-16, 199, 11, 5, fill=RAMBUT) + e(16, 199, 11, 5, fill=RAMBUT)
    isi += badan_depan(k, dasi=False, panjang=154)
    isi += p("M-40 150H40L46 196H-46Z", fill=BIRU)
    isi += lengan_baju(-1)
    isi += anggota("M31 46Q54 34 60 -2", k)
    isi += p("M28 52Q39 41 41.5 31", fill="none", stroke_width="21") + p("M28 52Q39 41 41.5 31", fill="none", stroke=PUTIH, stroke_width="16.5")
    isi += g(p("M-8 0Q-9-12-2-13 4-13 9-8 10-2 9 8 1 10-7 9-9 4-8 0Z", fill=k), transform="translate(61 -8) rotate(8)")
    isi += kepala_depan(k, jilbab=True, kaca=True, ekspresi="ceria")
    return isi


def siswa_kursi_roda():
    k = KULIT[2]
    roda = ""
    for s in (-1, 1):
        roda += e(s * 52, 104, 10, 36, fill=T("garis-halus")) + e(s * 52, 104, 6, 28, fill="none", stroke=T("tinta-lembut"), stroke_width="2") + c(s * 52, 104, 3, fill=T("tinta"))
    rangka = (p("M-40 26V92M40 26V92", fill="none", stroke=T("hak"), stroke_width="5")
              + p("M-46 24H-34M34 24H46", fill="none", stroke=T("hak"), stroke_width="5"))
    isi = rangka + roda
    isi += anggota("M-16 112-16 144", BIRU, 13) + anggota("M16 112 16 144", BIRU, 13)
    isi += r(-32, 148, 64, 6, 3, fill=T("tinta-lembut"))
    isi += e(-17, 147, 10, 5, fill=RAMBUT) + e(17, 147, 10, 5, fill=RAMBUT)
    isi += c(-40, 158, 5, fill=T("garis-halus")) + c(40, 158, 5, fill=T("garis-halus"))
    isi += badan_depan(k, panjang=90)
    isi += p("M-37 84H37L42 114H-42Z", fill=BIRU) + p("M0 94V114", fill="none", stroke_width="2")
    isi += p("M-50 84H-34M34 84H50", fill="none", stroke=T("hak"), stroke_width="5")
    isi += anggota("M38 60 40 84 26 92", k) + lengan_baju(1)
    isi += anggota("M-31 46Q-52 40-55 22", k)
    isi += p("M-28 52Q-39 41-41.5 31", fill="none", stroke_width="21") + p("M-28 52Q-39 41-41.5 31", fill="none", stroke=PUTIH, stroke_width="16.5")
    isi += mitten(-56, 16, k, putar=-100, s=1.05) + mitten(26, 92, k, putar=180)
    isi += kepala_depan(k, "pendek", ekspresi="gembira")
    return isi


def adegan_berkarya():
    """Menghasilkan berkarya.svg."""
    poster = (r(122, 22, 128, 150, 6, fill=T("permukaan"))
              + g(r(118, 16, 18, 8, 2, fill=T("seimbang-muda")), transform="rotate(-25 127 20)")
              + g(r(236, 16, 18, 8, 2, fill=T("seimbang-muda")), transform="rotate(25 245 20)"))
    hati = p("M186 84C170 74 160 64 160 54A12 12 0 0 1 186 48A12 12 0 0 1 212 54C212 64 202 74 186 84Z", fill=T("kewajiban"))
    tangan = (c(168, 100, 7, fill=T("seimbang")) + c(204, 100, 7, fill=T("seimbang"))
              + p("M156 130Q156 110 168 110Q180 110 180 130Z", fill=T("seimbang"))
              + p("M192 130Q192 110 204 110Q216 110 216 130Z", fill=T("seimbang"))
              + p("M176 118H196", fill="none", stroke_width="4"))
    toa = (p("M144 150 160 142V166L144 158Z", fill=T("hak")) + r(136, 147, 9, 14, 2, fill=T("hak"))
           + p("M166 146Q172 154 166 162M172 141Q182 154 172 167", fill="none", stroke_width="2.2"))
    teks_tiruan = p("M196 148H232M196 156H224M196 164H230", fill="none", stroke=T("tinta-lembut"), stroke_width="3")
    isi = latar("kewajiban-muda")
    isi += p(bawah("M0 206H360"), fill=T("permukaan"), fill_opacity=".55")
    isi += garis_tepi(poster + hati + tangan + toa) + teks_tiruan
    isi += garis_tepi(pindah(70, 52, 0.84, siswi_berdiri()))
    isi += garis_tepi(pindah(298, 90, 0.86, siswa_kursi_roda()))
    return bungkus(isi, "berkarya.svg", "Ilustrasi Stasiun Berkarya: dua siswa memasang poster kampanye.")


def gelembung(x, y, w, h, warna, ekor="kiri", garis=2):
    ex = x + 12 if ekor == "kiri" else x + w - 12
    arah = -1 if ekor == "kiri" else 1
    isi = p(f"M{ex} {y+h-1}l{arah*-2} 9 {arah*10}-9Z", fill=warna) + r(x, y, w, h, 10, fill=warna)
    isi += p(f"M{ex-1} {y+h-2.5}h{arah*9}", fill="none", stroke=warna, stroke_width="4")
    baris = "".join(p(f"M{x+10} {y+12+i*8}H{x+w-(14 if i else 10)}", fill="none", stroke=T("tinta-lembut"), stroke_width="2.5") for i in range(garis))
    return isi + baris


def adegan_kasus_1():
    """Menghasilkan kasus-1.svg."""
    k1 = latar("hak-muda")
    k1 += c(52, 196, 34, fill=T("permukaan"), fill_opacity=".5") + c(318, 40, 26, fill=T("permukaan"), fill_opacity=".5")
    ponsel = r(118, 14, 124, 212, 20, fill=T("tinta-lembut")) + r(128, 30, 104, 180, 10, fill=T("permukaan")) + r(166, 20, 28, 5, 2.5, fill=T("tinta"), stroke="none")
    layar = (gelembung(138, 42, 70, 30, T("hak-muda"))
             + gelembung(156, 84, 66, 30, T("seimbang-muda"), "kanan")
             + gelembung(138, 126, 74, 30, T("kewajiban-muda"))
             + r(138, 170, 38, 20, 10, fill=T("garis-halus")) + c(149, 180, 2.4, fill=T("tinta-lembut"), stroke="none")
             + c(157, 180, 2.4, fill=T("tinta-lembut"), stroke="none") + c(165, 180, 2.4, fill=T("tinta-lembut"), stroke="none"))
    luar = (p("M40 54H104Q112 54 112 62V92Q112 100 104 100H82L74 110 72 100H40Q32 100 32 92V62Q32 54 40 54Z", fill=T("permukaan"))
            + p("M72 63 82 67V75C82 81 78 85 72 87C66 85 62 81 62 75V67Z", fill=T("hak"), stroke="none")
            + p("M256 124H320Q328 124 328 132V162Q328 170 320 170H290L284 180 280 170H256Q248 170 248 162V132Q248 124 256 124Z", fill=T("permukaan"))
            + p("M288 160C276 152 272 146 272 140A7 7 0 0 1 288 136A7 7 0 0 1 304 140C304 146 300 152 288 160Z", fill=T("kewajiban"), stroke="none"))
    k1 += garis_tepi(ponsel) + garis_tepi(layar, "2") + garis_tepi(luar)
    return bungkus(k1, "kasus-1.svg", "Ilustrasi Kasus 1: ponsel dengan gelembung komentar.")


def gerbang(warna, belakang=False):
    """Gerbang sekolah, koordinat lokal: tengah dasar di (0,0)."""
    sisi_pagar = (1,) if belakang else (-1, 1)
    pagar = "".join(p(f"M{sx*dx} 0V-34", fill="none", stroke=T("tinta-lembut"), stroke_width="3") for sx in sisi_pagar for dx in (52, 62, 72, 82))
    pagar += "".join(p(f"M{sx*86}-28H{sx*44}", fill="none", stroke=T("tinta-lembut"), stroke_width="3") for sx in sisi_pagar)
    tiang = r(-44, -62, 14, 62, 3, fill=T("permukaan")) + r(30, -62, 14, 62, 3, fill=T("permukaan"))
    papan = r(-50, -82, 100, 24, 5, fill=warna)
    if not belakang:
        papan += r(-36, -76, 72, 12, 3, fill=T("permukaan"))
    sisi = -1 if belakang else 1
    jeruji = p(f"M{sisi*6} 0V-44H{sisi*30}V0", fill="none", stroke=T("tinta-lembut"), stroke_width="2.5")
    jeruji += p(f"M{sisi*6}-22H{sisi*30}M{sisi*14}-44V0M{sisi*22}-44V0", fill="none", stroke=T("tinta-lembut"), stroke_width="2")
    return pagar + jeruji + tiang + papan


def pohon(x, y, s=1):
    return pindah(x, y, s, r(-3, 0, 6, 26, 2, fill=T("kewajiban")) + c(0, -10, 18, fill=T("seimbang")) + c(-12, 2, 11, fill=T("seimbang")) + c(12, 2, 11, fill=T("seimbang")))


def adegan_kasus_2():
    """Menghasilkan kasus-2.svg."""
    k2 = latar("hak-muda")
    k2 += c(214, 34, 14, fill=T("permukaan"), fill_opacity=".8") + c(318, 46, 22, fill=T("permukaan"), fill_opacity=".8")
    k2 += p("M0 132H360V156H0Z", fill=T("seimbang-muda"))
    k2 += garis_tepi(pohon(30, 104, 0.95) + pohon(196, 102, 1.05) + pohon(330, 104, 0.95))
    k2 += p("M0 132H360", fill="none", stroke=T("tinta"), stroke_width="2.5")
    k2 += garis_tepi(pindah(98, 150, 0.96, gerbang(T("seimbang"))))
    k2 += p("M0 156H360V196H0Z", fill=T("garis-halus"))
    k2 += p("M14 176H40M70 176H96M126 176H150M214 176H236M266 176H292M318 176H342", fill="none", stroke=PUTIH, stroke_width="3.5")
    k2 += p(bawah("M0 196H360"), fill=T("seimbang-muda"))
    k2 += p("M0 156H360M0 196H360", fill="none", stroke=T("tinta"), stroke_width="2.5")
    bola = pindah(10, 2, 1, c(170, 176, 12, fill=PUTIH) + p("M170 170 175.5 174 173.5 180.5H166.5L164.5 174Z", fill=DETAIL, stroke="none") + p("M170 164V170M181.5 172.5 175.5 174M178 186 173.5 180.5M162 186 166.5 180.5M158.5 172.5 164.5 174", fill="none", stroke=DETAIL, stroke_width="1.6"))
    k2 += garis_tepi(bola, "2.2")
    k2 += garis_tepi(pindah(268, 220, 1.26, gerbang(T("hak"), belakang=True)), "2")
    return bungkus(k2, "kasus-2.svg", "Ilustrasi Kasus 2: dua gerbang sekolah berhadapan dan bola futsal.")


def adegan_kasus_3():
    """Menghasilkan kasus-3.svg."""
    k3 = latar("hak-muda")
    k3 += c(236, 40, 18, fill=T("permukaan"), fill_opacity=".8")
    k3 += p("M150 116Q182 92 214 104Q244 88 286 112V162H150Z", fill=T("seimbang"), fill_opacity=".22")
    gedung = (r(14, 48, 70, 114, 4, fill=T("permukaan")) + r(92, 74, 58, 88, 4, fill=T("permukaan")) + r(286, 60, 60, 102, 4, fill=T("permukaan")))
    jendela = "".join(r(x, y, 12, 12, 2, fill=T("hak-muda")) for x in (26, 44, 62) for y in (60, 82, 104, 126)) \
            + "".join(r(x, y, 12, 12, 2, fill=T("hak-muda")) for x in (104, 126) for y in (86, 108, 130)) \
            + "".join(r(x, y, 12, 12, 2, fill=T("hak-muda")) for x in (298, 320) for y in (72, 94, 116))
    k3 += garis_tepi(gedung) + garis_tepi(jendela, "1.8")
    k3 += p("M175 162 209 104H221L255 162Z", fill=T("garis-halus")) + p("M175 162 209 104M221 104 255 162", fill="none", stroke=T("tinta"), stroke_width="2.5")
    k3 += p("M215 110V113M215 120V125M215 133V141M215 149V158", fill="none", stroke=PUTIH, stroke_width="3")
    k3 += p("M0 162H360V214H0Z", fill=T("garis-halus"))
    k3 += p("M0 162H175M255 162H360M0 214H360", fill="none", stroke=T("tinta"), stroke_width="2.5")
    k3 += "".join(r(x, 167, 11, 42, 2, fill=PUTIH, stroke="none") for x in (176, 193, 210, 227, 244))
    k3 += p("M12 188H42M72 188H102M132 188H160M284 188H314M336 188H352", fill="none", stroke=PUTIH, stroke_width="3.5")
    k3 += p(bawah("M0 214H360"), fill=T("permukaan"))
    k3 += p("M0 214H360", fill="none", stroke=T("tinta"), stroke_width="2.5")
    lampu = (r(147, 116, 6, 104, 3, fill=T("tinta-lembut")) + r(138, 72, 24, 54, 6, fill=T("tinta-lembut"))
             + c(150, 84, 6, fill=T("permukaan")) + c(150, 99, 6, fill=T("permukaan")) + c(150, 114, 6, fill=T("seimbang")))
    rambu = r(265, 118, 6, 44, 3, fill=T("tinta-lembut")) + c(268, 106, 15, fill=T("hak")) + p("M260 106H275M269 99 276 106 269 113", fill="none", stroke=T("permukaan"), stroke_width="3")
    motor = (p("M316 214 309 226", fill="none", stroke_width="3")
             + c(276, 222, 12, fill=T("tinta-lembut")) + c(276, 222, 4, fill=T("permukaan"))
             + c(332, 222, 12, fill=T("tinta-lembut")) + c(332, 222, 4, fill=T("permukaan"))
             + p("M282 214 274 178Q272 170 280 170L288 172Q292 174 292 180L294 204H304Q306 188 322 186H340Q352 188 350 204L346 214Z", fill=T("seimbang"))
             + p("M280 170 282 161M272 161H292", fill="none", stroke=T("tinta"), stroke_width="3.5")
             + c(271, 182, 3.5, fill=T("permukaan"))
             + r(306, 178, 38, 9, 4.5, fill=T("tinta-lembut")))
    helm = p("M310 178Q310 155 327 155Q344 155 344 178Z", fill=T("kewajiban")) + p("M312 168H329", fill="none", stroke=T("hak-muda"), stroke_width="4")
    k3 += garis_tepi(lampu + rambu + motor + helm)
    return bungkus(k3, "kasus-3.svg", "Ilustrasi Kasus 3: persimpangan jalan dan helm.")


def adegan_404():
    """Menghasilkan 404.svg."""
    h4 = latar("seimbang-muda")
    h4 += c(300, 54, 30, fill=T("permukaan"), fill_opacity=".5") + c(250, 30, 12, fill=T("permukaan"), fill_opacity=".5")
    h4 += p(bawah("M0 194H360"), fill=T("permukaan"), fill_opacity=".55")
    h4 += garis_tepi(p("M142 240C150 222 186 214 232 206C248 203 258 201 266 200H282C276 206 258 211 240 216C218 222 206 230 212 240Z", fill=T("kewajiban-muda")), "2")
    papan = (r(270, 92, 8, 110, 3, fill=T("kewajiban"))
             + p("M226 102H298L310 113 298 124H226Z", fill=T("permukaan"))
             + p("M322 132H250L238 143 250 154H322Z", fill=T("permukaan")))
    rumput = p("M40 196q4-12 8 0M46 196q4-14 9 0M318 196q4-12 8 0M326 196q3-10 7 0M96 196q3-10 6 0", fill="none", stroke=T("seimbang"), stroke_width="2.5")
    h4 += garis_tepi(papan) + rumput
    h4 += garis_tepi(neraca(128, 139, 1.05, miring=12), "2.5")
    return bungkus(h4, "404.svg", "Ilustrasi halaman 404: neraca miring dan papan penunjuk kosong.")


def siswa_sampul(kulit, gaya="pendek", jilbab=False, ekspresi="ceria"):
    isi = anggota("M-40 62-41 150", kulit) + anggota("M40 62 41 150", kulit)
    isi += badan_depan(kulit, panjang=150)
    isi += lengan_baju(-1) + lengan_baju(1)
    isi += kepala_depan(kulit, gaya, jilbab=jilbab, ekspresi=ekspresi)
    return isi


def adegan_sampul():
    """Menghasilkan docs/aset/sumber/sampul-video.svg dengan warna tetap tema gelap."""
    MODE["tetap"] = True
    try:
        isi = r(0, 0, 640, 360, fill="#0F1720")
        isi += c(150, 182, 122, fill="#133332")
        isi += p("M330 360C376 272 468 238 640 228V360Z", fill="#133332")
        isi += "".join(c(x, y, rr, fill=w, fill_opacity=".55") for x, y, rr, w in
                       ((282, 64, 5, "#8DB5FF"), (318, 300, 4, "#F6B26B"), (604, 70, 6, "#5CC8C2"), (40, 320, 4, "#8DB5FF"), (420, 96, 3.5, "#F6B26B")))
        isi += neraca(150, 180, 1.7)
        isi += garis_tepi(pindah(442, 232, 1.45, siswa_sampul(KULIT[2], jilbab=True, ekspresi="senyum")))
        isi += garis_tepi(pindah(598, 232, 1.45, siswa_sampul(KULIT[1], "bob", ekspresi="ceria")))
        isi += garis_tepi(pindah(520, 218, 1.45, siswa_sampul(KULIT[4], "pendek", ekspresi="gembira")))
        isi += c(320, 180, 42, fill=PUTIH) + p("M308 158 342 180 308 202Z", fill="#0E6B68", stroke="#0E6B68", stroke_width="6")
        svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="1280" height="720">\n'
               "<!-- Induk sampul video lokal (dirender menjadi assets/gambar/sampul-video.webp oleh buat-png.py). Neraca Warga, CC BY-NC-SA 4.0. -->\n"
               f'<g stroke-linecap="round" stroke-linejoin="round">{isi}</g>\n</svg>\n')
        return svg
    finally:
        MODE["tetap"] = False


ADEGAN = {
    "mulai": adegan_mulai, "amati": adegan_amati, "uji": adegan_uji, "renungkan": adegan_renungkan,
    "berkarya": adegan_berkarya, "kasus-1": adegan_kasus_1, "kasus-2": adegan_kasus_2, "kasus-3": adegan_kasus_3,
    "404": adegan_404, "sampul-video": adegan_sampul,
}


def main(pilihan):
    for nama in pilihan or list(ADEGAN):
        if nama not in ADEGAN:
            sys.exit(f"Adegan tidak dikenal: {nama}. Pilihan: {', '.join(ADEGAN)}")
        tujuan = AKAR / ("docs/aset/sumber/sampul-video.svg" if nama == "sampul-video" else f"assets/gambar/{nama}.svg")
        isi = ADEGAN[nama]()
        tujuan.write_text(isi, encoding="utf-8")
        print(f"{tujuan.relative_to(AKAR)}: {len(isi.encode('utf-8'))} B")


if __name__ == "__main__":
    main(sys.argv[1:])
