/* Neraca Warga · inti/periksa-lkpd.js
   Fungsi pemeriksaan bernama untuk kartu `periksa` LKPD (04 §6.1; 02 §15.6 N-LK-04 s.d. N-LK-08).
   Fungsi hanya mengembalikan { cocok, data }; teks tanggapan selalu dari naskah. Pemeriksaan hanya melihat
   kelengkapan, tidak pernah ketepatan isi (02 §0.4 R9), dan tidak pernah menghalangi siswa (NW-08 R3). */

const isi = (t) => typeof t === "string" && t.trim() !== "";
const tanpaPasal = (label) => label.replace(/^Pasal\s+/, "");

/** @param {() => {kasus: object, jawaban: object, pasal: object[]}} ambil keadaan LKPD saat ini */
export function pemeriksaLkpd(ambil) {
  const pasalTerpilih = () => {
    const { jawaban, pasal } = ambil();
    const ids = jawaban.L4?.pasal ?? [];
    return pasal.filter((p) => ids.includes(p.id));
  };
  const upayaBerisi = () => (ambil().jawaban.L6 ?? []).filter((u) => isi(u?.teks));

  return {
    kolomKosong: ({ kartu }) => {
      const { jawaban } = ambil();
      return { cocok: !isi(kartu === "N-LK-05" ? jawaban.L3 : jawaban.L2) };
    },
    isianTambahanKosong: () => {
      const { kasus, jawaban } = ambil();
      return { cocok: Boolean(kasus.isianTambahanL2) && !isi(jawaban.L2tambahan) };
    },
    pasalKosong: () => ({ cocok: pasalTerpilih().length === 0 }),
    alasanKosong: () => {
      const alasan = ambil().jawaban.L4?.alasan ?? {};
      const kosong = pasalTerpilih().filter((p) => !isi(alasan[p.id]));
      return { cocok: kosong.length > 0, data: { daftar: kosong.map((p) => tanpaPasal(p.label)) } };
    },
    tanpaPasalHak: () => ({ cocok: !pasalTerpilih().some((p) => p.jenis === "hak" || p.jenis === "keduanya") }),
    tanpaPasalKewajiban: () => ({ cocok: !pasalTerpilih().some((p) => p.jenis === "kewajiban" || p.jenis === "keduanya") }),
    satuPasal: () => ({ cocok: pasalTerpilih().length === 1 }),
    pihakDampakKosong: () => {
      const { kasus, jawaban } = ambil();
      const kosong = kasus.pihakDampak.filter((p) => !isi(jawaban.L5?.[p]));
      return { cocok: kosong.length > 0, data: { daftarPihak: kosong } };
    },
    pihakUpayaBelum: () => {
      const { kasus } = ambil();
      const ada = new Set(upayaBerisi().flatMap((u) => u.pihak ?? []));
      const belum = kasus.pihakUpaya.filter((p) => !ada.has(p));
      return { cocok: belum.length > 0, data: { daftarPihak: belum } };
    },
    tanpaPenegakanHukum: () => ({ cocok: !upayaBerisi().some((u) => u.hukum === true) }),
  };
}
