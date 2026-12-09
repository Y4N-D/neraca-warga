"""Membuat assets/gambar/kerumunan.svg: delapan tokoh warga yang berjalan (GT-01; tampak tiga perempat, menghadap kanan).

Pemakaian (dari akar repositori):
    python3 docs/aset/alat/buat-kerumunan.py [berkas-keluaran.svg]

Memakai perangkat tokoh dari docs/aset/alat/buat-ilustrasi.py (token warna, kulit, wajah) agar gayanya sama
dengan ilustrasi Neraca Warga. Keluaran: satu SVG berisi <svg data-tokoh="..."> per tokoh, tanpa id, style,
atau script (aturan aset). Warna kulit memakai var(--kulit, nilai tetap) agar tiap orang bisa memakai salah satu
dari empat warna kulit tetap.

Koordinat lokal: pusat kepala (0, 0), jari-jari kepala 21, telapak kaki di y = 156.
"""
import sys
from importlib.machinery import SourceFileLoader
from pathlib import Path

AKAR = Path(__file__).resolve().parents[3]
kit = SourceFileLoader("kit", str(AKAR / "docs/aset/alat/buat-ilustrasi.py")).load_module()
T, g, p, c, e, r = kit.T, kit.g, kit.p, kit.c, kit.e, kit.r
RAMBUT, PUTIH, BIRU, DETAIL = kit.RAMBUT, kit.PUTIH, kit.BIRU, kit.DETAIL
KULIT = kit.KULIT
GARIS = "var(--warna-garis, #7A838C)"


def kulit(n):
    return f"var(--kulit, {KULIT[n]})"


def tebal(d, warna, lebar=12.5):
    """Anggota badan atau kain berbentuk garis tebal: garis tepi lalu isi di atasnya."""
    return p(d, fill="none", stroke_width=f"{lebar + 4.5}") + p(d, fill="none", stroke=warna, stroke_width=f"{lebar}")


def bayangan(rx=27):
    return e(2, 157, rx, 4.5, fill=T("tinta"), fill_opacity=".12", stroke="none")


def sepatu(x, warna=RAMBUT, y=157):
    return p(f"M{x-8} {y}V{y-4}Q{x-8} {y-9} {x-2} {y-9}H{x+2}Q{x+10} {y-8} {x+10} {y-2}V{y}Z", fill=warna)


def sandal(x, k):
    return p(f"M{x-6} 154Q{x-6} 149 {x} 149Q{x+7} 150 {x+8} 154Z", fill=k) + r(x - 8, 154, 18, 3.4, 1.6, fill=RAMBUT)


def kaki(celana, k=None, sampai_lutut=False, alas="sepatu", warna_alas=RAMBUT):
    """Dua kaki melangkah. celana: warna celana; sampai_lutut: celana digulung, betis telanjang."""
    isi = ""
    for (x0, x1, xs) in ((-5, -17, -15), (6, 20, 22)):
        d = f"M{x0} 94 {x1} 150"
        if sampai_lutut:
            isi += tebal(d, k, 10.5)
            xl = x0 + (x1 - x0) * 0.5
            isi += tebal(f"M{x0} 94 {xl} 122", celana, 13.5)
        else:
            isi += tebal(d, celana)
        isi += sepatu(xs, warna_alas) if alas == "sepatu" else sandal(xs, k)
    return isi


def lengan(sisi, k, baju, panjang="pendek", titik=None):
    """sisi -1 = lengan belakang (kiri), 1 = lengan depan (kanan). titik = (bahu, kontrol, tangan)."""
    if titik is None:
        titik = ((-10, 42), (-17, 62), (-21, 82)) if sisi < 0 else ((10, 42), (17, 62), (21, 81))
    (x0, y0), (cx, cy), (hx, hy) = titik
    d = f"M{x0} {y0}Q{cx} {cy} {hx} {hy}"
    if panjang == "panjang":
        isi = tebal(d, baju, 11.5)
    else:
        isi = tebal(d, k, 10)
        isi += tebal(f"M{x0} {y0}Q{x0 + (cx - x0) * 0.45:.1f} {y0 + (cy - y0) * 0.45:.1f} {x0 + (cx - x0) * 0.8:.1f} {y0 + (cy - y0) * 0.8:.1f}", baju, 14)
    return isi + c(hx, hy, 5.6, fill=k)


def badan(baju, bawah=100, kerah=True):
    isi = p(f"M-21 {bawah}V56Q-21 36-6 33H8Q23 36 23 56V{bawah}Z", fill=baju)
    if kerah:
        isi += p("M-7 33.5 1 42 9 33.5", fill="none", stroke_width="2")
    return isi


def leher(k):
    return r(-5.5, 12, 11, 23, fill=k)


def wajah34(ekspresi="senyum", kaca=False):
    isi = kit.wajah(ekspresi, kx=5.6)
    if kaca:
        isi += g(c(-5.6, 3.5, 5.6, fill=PUTIH, fill_opacity=".18") + c(5.6, 3.5, 5.6, fill=PUTIH, fill_opacity=".18")
                 + p("M-1.6 2.5Q0 1.2 1.6 2.5M-11.2 2.6-19 0.5"), fill="none", stroke=DETAIL, stroke_width="1.7")
    return g(isi, transform="translate(5 1)")


def kepala(k, rambut="pendek", ekspresi="senyum", kaca=False, telinga=True):
    isi = ""
    if rambut == "bob":
        isi += p("M-25 8C-28-17-12-29 2-29C16-29 28-17 25 8V22Q19 27 13 22H-11Q-18 27-25 22Z", fill=RAMBUT)
    isi += c(0, 0, 21, fill=k)
    if rambut == "pendek":
        isi += p("M-22 7C-25-14-11-27 4-26.5C17-26 25-16 21.5-1C17-9 10-12 3-12C-5-12-10-7-12-1C-14 4-18 8-22 7Z", fill=RAMBUT)
    elif rambut == "bob":
        isi += p("M-21-2C-19-19-5-25 5-24C15-23 22-15 22-2C14-10 8-12 1-11C-8-10-14-6-21-2Z", fill=RAMBUT)
    elif rambut == "keriting":
        isi += p("M-22 6C-28 1-26-9-20-12C-21-20-13-27-6-24C-2-30 6-30 9-24C16-26 23-19 21-11C24-8 24-3 21 1"
                 "C17-6 11-9 5-8C1-11-3-11-7-8C-11-8-14-5-15-1C-17 4-19 7-22 6Z", fill=RAMBUT)
    elif rambut == "uban":
        isi += p("M-21 6C-24-6-19-14-13-16L-11-2C-14 3-17 7-21 6Z", fill=PUTIH)
    if telinga and rambut not in ("bob",):
        isi += e(-18.2, 5, 4.2, 5.2, fill=k)
        isi += p("M-19.4 3.2Q-17.2 4.8-19 7", fill="none", stroke_width="1.4")
    return isi + wajah34(ekspresi, kaca)


def jilbab(warna, k, ekspresi="senyum"):
    kain = p("M2-29C20-29 30-15 29 4C28 17 31 27 34 36C37 48 25 60 1 62C-23 60-36 49-33 37C-30 27-29 17-29 4C-30-15-16-29 2-29Z", fill=warna)
    lipat = p("M-18 44Q0 52 24 44", fill="none", stroke_width="1.6")
    muka = e(5, 3, 13.5, 17.5, fill=k)
    return kain + lipat + muka + wajah34(ekspresi)


def tokoh(nama, isi, kotak="-50 -40 100 205"):
    return (f'<svg data-tokoh="{nama}" viewBox="{kotak}">'
            f'{g(isi, stroke=T("tinta"), stroke_width="2.5", stroke_linecap="round", stroke_linejoin="round")}</svg>')


# ---------- delapan tokoh ----------
def siswa():
    k = kulit(2)
    isi = bayangan()
    isi += r(-36, 38, 18, 44, 7, fill=T("seimbang"))  # tas punggung
    isi += lengan(-1, k, PUTIH)
    isi += kaki(BIRU)
    isi += leher(k) + badan(PUTIH)
    isi += p("M9 52H18", fill="none", stroke_width="2")  # saku
    isi += p("M-21 96H23", fill="none", stroke=BIRU, stroke_width="5")  # sabuk/celana
    isi += lengan(1, k, PUTIH)
    isi += p("M-6 34Q-14 52-15 74", fill="none", stroke=T("seimbang"), stroke_width="4.5")  # tali tas
    isi += kepala(k, "pendek", "senyum")
    return tokoh("siswa", isi)


def siswi():
    k = kulit(1)
    isi = bayangan()
    isi += lengan(-1, k, PUTIH, "panjang")
    isi += sepatu(-15) + sepatu(22)
    isi += p("M-20 92H22L33 150Q6 154-27 150Z", fill=BIRU)  # rok panjang
    isi += badan(PUTIH, 96, kerah=False)
    isi += lengan(1, k, PUTIH, "panjang", ((10, 42), (20, 58), (17, 72)))
    isi += g(r(8, 58, 17, 22, 2, fill=T("kewajiban")) + p("M11 58V80", fill="none", stroke_width="1.6"),
             transform="rotate(-8 16 69)")  # buku
    isi += jilbab(PUTIH, k, "ceria")
    return tokoh("siswi", isi)


def guru():
    k = kulit(3)
    isi = bayangan()
    isi += lengan(-1, k, T("seimbang-muda"), "panjang")
    isi += kaki(T("tinta-lembut"))
    isi += leher(k) + badan(T("seimbang-muda"), 104)
    motif = "".join(g(e(x, y, 3.2, 1.8) + e(x, y, 1.8, 3.2), fill="none", stroke=T("seimbang"), stroke_width="1.6")
                    for x, y in ((-12, 50), (4, 48), (15, 62), (-8, 68), (8, 80), (-14, 86), (14, 94), (-2, 96)))
    isi += motif
    isi += lengan(1, k, T("seimbang-muda"), "panjang", ((10, 42), (24, 60), (9, 66)))
    isi += g(r(-4, 50, 18, 25, 2.5, fill=T("hak")) + p("M-1 50V75", fill="none", stroke_width="1.6"),
             transform="rotate(-10 5 62)")  # buku dipeluk
    isi += c(9, 66, 5.6, fill=k)
    isi += kepala(k, "bob", "senyum", kaca=True)
    return tokoh("guru", isi)


def petani():
    k = kulit(4)
    isi = bayangan()
    isi += lengan(-1, k, T("hak-muda"))
    isi += kaki(T("tinta-lembut"), k, sampai_lutut=True, alas="sandal")
    isi += leher(k) + badan(T("hak-muda"), 100, kerah=False)
    isi += p("M-6 33.5Q1 39 8 33.5", fill="none", stroke_width="2")
    # cangkul dipanggul: gagang dari tangan depan ke belakang kepala, mata cangkul di ujung belakang
    isi += tebal("M25 47-40 4", T("kewajiban"), 4.2)
    isi += p("M-47 0-37-2-34 19-46 21Z", fill=GARIS)
    isi += lengan(1, k, T("hak-muda"), "pendek", ((10, 42), (28, 60), (24, 47)))
    isi += kepala(k, "pendek", "ceria")
    caping = p("M-37-3L3-35L41-3Q3 7-37-3Z", fill=T("kewajiban-muda"))
    anyam = p("M-24-2 3-30M-10 1 3-30M17 1 3-30M30-1 3-30M-30-3Q3 4 35-2", fill="none", stroke=T("kewajiban"), stroke_width="1.4")
    isi += caping + anyam
    return tokoh("petani", isi)


def nakes():
    k = kulit(2)
    isi = bayangan()
    isi += lengan(-1, k, PUTIH, "panjang")
    isi += kaki(T("seimbang"), alas="sepatu", warna_alas=PUTIH)
    isi += leher(k)
    isi += p("M-21 112V56Q-21 36-6 33H8Q23 36 23 56V112Z", fill=PUTIH)  # jas
    isi += p("M-4 33.5 2 46 8 33.5Z", fill=T("seimbang"))  # baju dalam
    isi += p("M2 46V112M-4 34 2 52M8 34 2 52", fill="none", stroke_width="2")
    isi += r(10, 76, 9, 10, 2, fill=PUTIH) + p("M13 72V80", fill="none", stroke=T("hak"), stroke_width="2.4")  # saku dan pena
    isi += p("M-5 35Q-9 58 1 62Q11 58 9 35", fill="none", stroke=T("tinta-lembut"), stroke_width="2.6")  # stetoskop
    isi += c(1, 64, 3.6, fill=GARIS)
    isi += lengan(1, k, PUTIH, "panjang")
    isi += kepala(k, "pendek", "senyum")
    return tokoh("nakes", isi)


def lansia():
    k = kulit(3)
    isi = bayangan(30)
    atas = lengan(-1, k, T("garis-halus"), "panjang")
    sarung = p("M-20 92H22L27 150Q4 154-23 150Z", fill=T("hak"))
    kotak = p("M-14 96-17 150M-3 96-5 152M9 96 10 152M19 96 22 150M-21 110H24M-22 126H26M-23 140H26",
              fill="none", stroke=T("hak-muda"), stroke_width="1.8")
    kaki_sandal = sandal(-14, k) + sandal(21, k)
    badan_atas = leher(k) + badan(T("garis-halus"), 98, kerah=False)
    badan_atas += p("M-5 33.5H9M2 34V70", fill="none", stroke_width="2") + c(2, 46, 1.4, fill=DETAIL, stroke="none") + c(2, 58, 1.4, fill=DETAIL, stroke="none")
    tongkat = tebal("M30 84 34 156", T("kewajiban"), 4) + p("M30 84Q30 76 23 78", fill="none", stroke=T("kewajiban"), stroke_width="4.5")
    depan = lengan(1, k, T("garis-halus"), "panjang", ((10, 42), (22, 62), (26, 82)))
    kpl = kepala(k, "uban", "tenang")
    peci = p("M-17-13Q-17-26 3-26Q22-26 21-13V-8Q3-11-17-8Z", fill=RAMBUT)
    tubuh_atas = g(atas + badan_atas + depan + kpl + peci, transform="rotate(5 0 100)")
    isi += kaki_sandal + sarung + kotak + tongkat + tubuh_atas
    return tokoh("lansia", isi)


def kursi_roda():
    k = kulit(1)
    rangka = GARIS
    isi = e(4, 157, 40, 4.5, fill=T("tinta"), fill_opacity=".12", stroke="none")
    isi += p("M-28 104-32 56H-42", fill="none", stroke=rangka, stroke_width="4.5")  # sandaran dan pegangan
    isi += lengan(-1, k, T("seimbang"), "pendek", ((-6, 64), (-12, 82), (-14, 98)))
    isi += p("M-17 106V60Q-17 44-4 42H8Q20 44 20 60V106Z", fill=T("seimbang"))  # badan duduk
    isi += p("M-4 42.5Q3 47 10 42.5", fill="none", stroke_width="2")
    isi += tebal("M-6 104H24", T("tinta-lembut"), 13)  # paha
    isi += tebal("M24 104 30 140", T("tinta-lembut"), 11)  # betis
    isi += sepatu(34, y=146)
    isi += p("M-24 110H26M22 110 28 146M26 146H44", fill="none", stroke=rangka, stroke_width="4")  # dudukan, rangka depan, pijakan
    isi += c(30, 151, 6, fill="none", stroke_width="3")  # roda depan kecil
    roda = (c(-8, 126, 29, fill="none", stroke_width="5.5") + c(-8, 126, 23, fill="none", stroke=rangka, stroke_width="2.2")
            + p("M-8 103V149M-31 126H15M-24.3 109.7 8.3 142.3M-24.3 142.3 8.3 109.7", fill="none", stroke=rangka, stroke_width="1.6")
            + c(-8, 126, 4, fill=rangka))
    isi += g(roda, data_roda="")
    isi += lengan(1, k, T("seimbang"), "pendek", ((9, 64), (13, 86), (4, 104)))
    isi += leher(k).replace('y="12"', 'y="34"').replace('height="23"', 'height="10"')
    isi += g(kepala(k, "keriting", "ceria"), transform="translate(2 22)")
    return tokoh("kursi-roda", isi, kotak="-56 -18 112 183")


def ibu():
    k = kulit(2)
    isi = bayangan()
    isi += lengan(-1, k, T("kewajiban-muda"), "panjang")
    isi += sepatu(-15) + sepatu(22)
    isi += p("M-20 96H22L31 150Q5 154-25 150Z", fill=T("tinta-lembut"))
    isi += p("M-21 108V56Q-21 36-6 33H8Q23 36 23 56V108Z", fill=T("kewajiban-muda"))
    isi += lengan(1, k, T("kewajiban-muda"), "panjang", ((10, 42), (19, 64), (21, 84)))
    keranjang = (p("M12 90Q21 72 30 90", fill="none", stroke=T("seimbang"), stroke_width="3")
                 + p("M8 90H34L31 113H11Z", fill=T("seimbang-muda"))
                 + p("M10 98H32M10.5 106H31.5M16 90 17 113M24 90 24 113", fill="none", stroke=T("seimbang"), stroke_width="1.5"))
    isi += keranjang + c(21, 84, 5.6, fill=k)
    isi += jilbab(T("kewajiban"), k, "senyum")
    return tokoh("ibu", isi)


TOKOH = [siswa, siswi, guru, petani, nakes, lansia, kursi_roda, ibu]


def main(keluar):
    isi = "".join(f() for f in TOKOH)
    teks = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true">\n'
            "<!-- Kerumunan warga untuk halaman depan Neraca Warga (GT-01). CC BY-NC-SA 4.0. -->\n"
            f"{isi}\n</svg>\n")
    Path(keluar).write_text(teks, encoding="utf-8", newline="\n")  # LF juga di Windows
    print(f"{keluar}: {len(teks.encode('utf-8'))} bita")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else str(AKAR / "assets/gambar/kerumunan.svg"))
