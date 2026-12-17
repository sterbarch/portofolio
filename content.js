/* Semua teks website ada di sini. Baris/isi yang dikosongkan ("") tidak ditampilkan. */
const SITE = {
  umum: {
    nama: "Atanasius Anjar Wirawan",
    brand: "Atanasius",
    menu: { tentang: "Tentang", karya: "Karya", prediksi: "Prediksi", kontak: "Kontak" },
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
      "Saya mahasiswa **Elektromedis** di Universitas Sanata Dharma. Saya tertarik pada **elektronika** dan **Internet of Things (IoT)**. Saya belajar dengan merakit, menguji coba, lalu mengevaluasi hasilnya.",
      "Di kuliah, saya membiasakan diri mempraktikkan materi segera setelah selesai kelas. Saya menyelesaikan setiap tugas sampai tuntas, memeriksa hasil kerja, dan memperbaiki kesalahan.",
      "Saya penasaran dan suka mencoba hal baru, dan saya terus mencoba ketika rangkaian atau program belum jalan atau memiliki masalah. Saya menerima evaluasi dengan terbuka. Ke depan, saya ingin memperdalam elektronika dan IoT serta kemampuan menggunakan komputer dalam problem solving."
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

  karya: {
    judulTab: "Karya | Atanasius Anjar Wirawan",
    metaDeskripsi: "Karya dan pencapaian Atanasius Anjar Wirawan.",
    judul: "Karya",
    judulProyek: "Hasil Project dan Keterampilan",
    // FOTO DOKUMENTASI: simpan foto di folder assets, lalu isi, contoh:
    // foto: ["assets/timbangan-1.jpg", "assets/timbangan-2.jpg"]
    daftar: [
      { judul: "Timbangan Digital IoT", deskripsi: "Timbangan dengan ESP32, load cell, dan HX711; data berat dipantau lewat dashboard web.", tag: ["ESP32","Loadcell", "HX711", "PHP & MySQL"], status: "Pengujian", foto: ["assets/timbangan-1.jpg"] },
      { judul: "Lampu Jalan Otomatis", deskripsi: "Simulasi lampu yang menyala sesuai cahaya menggunakan sensor LDR.", tag: ["PCB", "LDR", "Relay"], status: "Simulasi", foto: ["assets/lampu-jalan-1.jpg"] },
      { judul: "Aplikasi MIT App Inventor + HiveMQ", deskripsi: "Pembuatan aplikasi Android dengan MIT App Inventor yang terhubung ke broker HiveMQ lewat MQTT.", tag: ["MIT App Inventor", "HiveMQ", "MQTT"], status: "", foto: ["assets/app-inventor-hivemq.jpg"] },
      { judul: "Rancangan 3D Body TWS", deskripsi: "Pembuatan rancangan 3D body True Wireless Stereo (TWS) menggunakan SOLIDWORKS.", tag: ["SOLIDWORKS", "Desain 3D", "TWS"], status: "", foto: ["assets/tws-3d.jpg"] },
      { judul: "Schematic & PCB Layout", deskripsi: "Perancangan skematik rangkaian dan tata letak (layout) PCB.", tag: ["Schematic", "PCB Layout"], status: "", foto: ["assets/schematic-pcb.jpg"] },
      { judul: "Pembuatan PCB", deskripsi: "Proses pembuatan PCB dari desain layout hingga menjadi papan rangkaian.", tag: ["PCB"], status: "", foto: ["assets/pembuatan-pcb.jpg"] },
    ],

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