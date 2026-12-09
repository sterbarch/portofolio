/* Semua teks website ada di sini. Baris/isi yang dikosongkan ("") tidak ditampilkan. */
const SITE = {
  umum: {
    nama: "Atanasius Anjar Wirawan",
    brand: "Atanasius",
    menu: { tentang: "Tentang", proyek: "Proyek", prediksi: "Prediksi", kontak: "Kontak" },
    // Kolom profil di sisi kiri semua halaman
    profil: {
      foto: "assets/foto-profil.jpg",
      peran: ["Mahasiswa Elektromedis"],
      lokasi: "Universitas Sanata Dharma"
    }
  },

  tentang: {
    judulTab: "Tentang | Atanasius Anjar Wirawan",
    metaDeskripsi: "Portofolio Atanasius Anjar Wirawan, mahasiswa Elektromedis Universitas Sanata Dharma.",
    judul: "Tentang",
    // Tanda **teks** membuat tebal
    paragraf: [
      "Saya mahasiswa **Elektromedis** di Universitas Sanata Dharma. Saya tertarik pada **elektronika** dan **Internet of Things (IoT)**, dan belajar lewat pengalaman langsung: merakit, menguji coba, lalu mengevaluasi."
    ],
    judulBiodata: "Biodata",
    baris: [
      ["Nama", "Atanasius Anjar Wirawan"],
      ["NIM", "261313003"],
      ["Tanggal lahir", "5 Mei 2008"],
      ["Asal daerah", "Lampung"],
      ["Kampus", "Universitas Sanata Dharma"],
      ["Jurusan", "Elektromedis"],
      ["Email", "atananjar@gmail.com"],
      ["Minat", "Elektronika, Internet of Things, pcb, dan pemrograman"],
      ["Keterampilan", "ESP32, MQTT, Schematic & PCB Layout"]
    ]
  },

  proyek: {
    judulTab: "Proyek | Atanasius Anjar Wirawan",
    metaDeskripsi: "Proyek Atanasius Anjar Wirawan.",
    judul: "Proyek",
    // FOTO DOKUMENTASI: simpan foto di folder assets, lalu isi, contoh:
    // foto: ["assets/timbangan-1.jpg", "assets/timbangan-2.jpg"]
    daftar: [
      { judul: "Timbangan Digital IoT", deskripsi: "Timbangan dengan ESP32, load cell, dan HX711; data berat dipantau lewat dashboard web.", tag: ["ESP32","Loadcell", "HX711", "PHP & MySQL"], status: "Pengujian", foto: ["assets/timbangan-1.jpg"] },
      { judul: "Lampu Jalan Otomatis", deskripsi: "Simulasi lampu yang menyala sesuai cahaya menggunakan sensor LDR.", tag: ["PCB", "LDR", "Relay"], status: "Simulasi", foto: ["assets/lampu-jalan-1.jpg"] },
    ]
  },

  prediksi: {
    judulTab: "Prediksi Nilai | Atanasius Anjar Wirawan",
    metaDeskripsi: "Prediksi nilai akhir Atanasius Anjar Wirawan.",
    judul: "Prediksi",
    nilai: "A",
    keterangan: "Target nilai akhir",
    alasan: [
      "Memahami materi yang diberikan dan sekaligus praktek langsung guna menguji dan melatih diri.",
      "Menyelesaikan seluruh tugas yang diberikan.",
      "Terus memperbaiki kesalahan dan evaluasi."
    ]
  },

  kontak: {
    judulTab: "Kontak | Atanasius Anjar Wirawan",
    metaDeskripsi: "Kontak Atanasius Anjar Wirawan.",
    judul: "Kontak",
    daftar: [
      { nama: "WhatsApp", teks: "081532203372", link: "https://wa.me/6281532203372" },
      { nama: "Telegram", teks: "081532203372", link: "https://t.me/+6281532203372" },
      { nama: "Email", teks: "atananjar@gmail.com", link: "mailto:atananjar@gmail.com" }
    ]
  }
};