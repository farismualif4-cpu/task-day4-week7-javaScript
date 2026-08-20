function prosesTransaksi(dataMentah) {
  const nama = dataMentah.namaSantri
    .trim()
    .split(/\s+/)
    .map((kata) => kata[0].toUpperCase() + kata.slice(1).toLowerCase())
    .join(" ");

  const totalSebelumDiskon = Number(dataMentah.totalBelanja);
  const kodeKupon = String(dataMentah.kodeKupon ?? "");
  const hasilKupon = kodeKupon.match(/diskon\s*(\d+(?:[.,]\d+)?)/i);
  const diskonPersen = hasilKupon ? Number(hasilKupon[1].replace(",", ".")) : 0;
  const totalAkhir = (totalSebelumDiskon * (1 - diskonPersen / 100)).toFixed(2);

  return {
    nama,
    totalSebelumDiskon,
    diskonPersen,
    totalAkhir,
  };
}

const transaksi1 = {
  namaSantri: "  ahmad fauzi  ",
  kodeKupon: "diskon15",
  totalBelanja: "45000.75",
};

const transaksi2 = {
  namaSantri: " siti aminah ",
  kodeKupon: "DISKON10",
  totalBelanja: "25000",
};

const transaksi3 = {
  namaSantri: "  budi santoso ",
  kodeKupon: "",
  totalBelanja: "12500.5",
};

console.log(prosesTransaksi(transaksi1));
console.log(prosesTransaksi(transaksi2));
console.log(prosesTransaksi(transaksi3));

function buatTabunganSantri(namaSantri, saldoAwal) {
  let saldo = saldoAwal;

  function jumlahValid(jumlah) {
    return typeof jumlah === "number" && Number.isFinite(jumlah) && jumlah > 0;
  }

  return {
    setor(jumlah) {
      if (!jumlahValid(jumlah)) {
        console.log("Jumlah tidak valid.");
        return;
      }

      saldo += jumlah;
      console.log(`${namaSantri} berhasil setor. Saldo terbaru: ${saldo}`);
      return saldo;
    },

    tarik(jumlah) {
      if (!jumlahValid(jumlah)) {
        console.log("Jumlah tidak valid.");
        return;
      }

      if (jumlah > saldo) {
        console.log("Saldo tidak mencukupi.");
        return;
      }

      saldo -= jumlah;
      console.log(`${namaSantri} berhasil tarik. Saldo terbaru: ${saldo}`);
      return saldo;
    },

    cekSaldo() {
      console.log(`Saldo ${namaSantri}: ${saldo}`);
      return saldo;
    },
  };
}

const tabunganAhmad = buatTabunganSantri("Ahmad", 100000);
const tabunganUsman = buatTabunganSantri("Usman", 50000);

console.log("Saldo langsung Ahmad:", tabunganAhmad.saldo);
tabunganAhmad.setor(25000);
tabunganAhmad.tarik(10000);
tabunganAhmad.tarik(200000);
tabunganAhmad.setor(-5000);
tabunganAhmad.cekSaldo();
tabunganUsman.cekSaldo();
tabunganUsman.setor(10000);
tabunganUsman.cekSaldo();
tabunganAhmad.cekSaldo();


function catatTransaksi(namaSantri, nominal) {
  const tanggalTransaksi = new Date();
  const hariIndonesia = ["Minggu", "Senin", "Selasa","Rabu","Kamis","Jumat", "Sabtu",];
  const tanggal = String(tanggalTransaksi.getDate()).padStart(2, "0");
  const bulan = String(tanggalTransaksi.getMonth() + 1).padStart(2, "0");
  const tahun = tanggalTransaksi.getFullYear();

  return {
    nama: namaSantri,
    nominal,
    tanggal: `${tanggal}/${bulan}/${tahun}`,
    hari: hariIndonesia[tanggalTransaksi.getDay()],
  };
}

function hariMenujuJatuhTempo(tanggalJatuhTempo) {
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);

  const tanggalTempo = new Date(`${tanggalJatuhTempo}T00:00:00`);
  tanggalTempo.setHours(0, 0, 0, 0);

  const selisihHari = Math.round(
    (tanggalTempo - hariIni) / (1000 * 60 * 60 * 24),
  );

  if (selisihHari > 0) {
    return `${selisihHari} hari lagi`;
  }

  if (selisihHari === 0) {
    return "Jatuh tempo hari ini!";
  }

  return `Sudah lewat ${Math.abs(selisihHari)} hari`;
}

console.log(catatTransaksi("Ahmad Fauzi", 25000));
console.log(hariMenujuJatuhTempo("2026-09-01"));

function jalankanSimulasiKasir() {
  const tabungan = {
    "Ahmad Fauzi": buatTabunganSantri("Ahmad Fauzi", 100000),
    "Usman Ali": buatTabunganSantri("Usman Ali", 75000),
    "Siti Aminah": buatTabunganSantri("Siti Aminah", 50000),
  };

  const dataTransaksi = [
    {
      namaSantri: "  ahmad fauzi  ",
      kodeKupon: "diskon15",
      totalBelanja: "45000.75",
    },
    {
      namaSantri: " usman ali ",
      kodeKupon: "diskon20",
      totalBelanja: "75000",
    },
    {
      namaSantri: " siti aminah ",
      kodeKupon: "",
      totalBelanja: "60000",
    },
  ];

  const riwayatTransaksi = dataTransaksi.map((dataMentah) => {
    const transaksi = prosesTransaksi(dataMentah);
    const catatan = catatTransaksi(
      transaksi.nama,
      Number(transaksi.totalAkhir),
    );

    tabungan[transaksi.nama].setor(catatan.nominal);
    return catatan;
  });

  console.log("\n=== Riwayat Transaksi Koperasi ===");
  riwayatTransaksi.forEach((transaksi, indeks) => {
    console.log(`${indeks + 1}. ${transaksi.nama} | Rp ${transaksi.nominal.toFixed(2)} | ${transaksi.tanggal} (${transaksi.hari})`,);
  });

  console.log( "\nStatus jatuh tempo iuran:", hariMenujuJatuhTempo("2026-09-01"),);
  return riwayatTransaksi;
}

jalankanSimulasiKasir();