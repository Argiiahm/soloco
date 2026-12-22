import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, urut } from "./practice-build"

/* Praktik Keamanan Siber course 39-40 (16 lesson):
   Security Architecture dan Zero Trust.
   Defensif dan legal: malware hanya analisis aman di lab terisolasi
   tanpa membuat atau menyebarkan malware, social engineering untuk
   kesadaran dan verifikasi. */

export const PRACTICE_CYBER_T: Record<number, PracticeSession[]> = {
  39: [
    // Threat Modeling
    sesi(
      "Memikirkan serangan sebelum dibangun",
      "Aplikasi pembayaran kampus akan dibangun. Kamu memodelkan ancamannya sebelum kode ditulis.",
      "Kamu bisa mengenali bukti Threat Modeling, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Threat Modeling",
          "Tandai baris yang menjadi bukti atau tanda penting Threat Modeling pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Aset: saldo dan data mahasiswa", "yang dilindungi"],
            ["Penyerang bisa memanipulasi nominal dari klien", "ancaman nyata"],
            ["Batas kepercayaan antara aplikasi dan bank", "titik rawan"],
            ["Warna tombol bayar", "bukan ancaman"],
            ["Nama maskot aplikasi", "bukan ancaman"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Threat Modeling dari aktivitas normal di daftar itu.", "Ancaman dipikirkan saat desain."],
          "Ancaman dipikirkan saat desain. Baris yang ditandai adalah buktinya.",
          "Bukti Threat Modeling terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Threat Modeling",
          "Threat modeling dilakukan kapan agar murah?",
          [
            ["Saat desain, sebelum dibangun, ketika perubahan masih murah", true, "Benar. Ancaman dipikirkan saat desain."],
            ["Setelah insiden", false, "Belum tepat. Aset dan batas kepercayaan adalah awal."],
            ["Setelah rilis setahun", false, "Belum tepat. Ancaman jadi kontrol teruji."],
          ],
          ["Ingat tujuan Threat Modeling pada konteks di atas.", "Ancaman dipikirkan saat desain."],
          "Saat desain, sebelum dibangun, ketika perubahan masih murah.",
          "Keputusan Threat Modeling diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Threat Modeling",
          "Isi keputusan penerapan Threat Modeling untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Model ancaman dimulai dari", terima: ["aset, penyerang, dan batas kepercayaan"], opsi: ["Daftar alat keamanan", "Daftar fitur", "Aset, penyerang, dan batas kepercayaan"] },
            { label: "Setiap ancaman penting diterjemahkan menjadi", terima: ["kontrol dan uji keamanan yang"], opsi: ["Catatan saja", "Diabaikan", "Kontrol dan uji keamanan yang terverifikasi"] },
          ],
          "Model ancaman dimulai dari: {{0}}; Setiap ancaman penting diterjemahkan menjadi: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Ancaman jadi kontrol teruji."],
          "Ancaman jadi kontrol teruji.",
          "Penerapan Threat Modeling tercatat sebagai keputusan tim."
        ),
      ],
      "Ancaman dipikirkan saat desain. Aset dan batas kepercayaan adalah awal.",
      ["Ancaman dipikirkan saat desain", "Aset dan batas kepercayaan adalah awal", "Ancaman jadi kontrol teruji"]
    ),
    // STRIDE
    sesi(
      "Enam kategori ancaman STRIDE",
      "Kamu mengklasifikasikan ancaman aplikasi pembayaran dengan STRIDE.",
      "Kamu bisa mengenali bukti STRIDE, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: STRIDE",
          "Tandai baris yang menjadi bukti atau tanda penting STRIDE pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Pengguna menyamar sebagai mahasiswa lain", "Spoofing"],
            ["Nominal pembayaran diubah di tengah jalan", "Tampering"],
            ["Mahasiswa menyangkal pernah membayar", "Repudiation"],
            ["Data saldo bocor ke pengguna lain", "Information Disclosure"],
            ["Layanan pembayaran dibanjiri sampai mati", "Denial of Service"],
            ["Mahasiswa login sah dengan MFA", "bukan ancaman"],
          ],
          [0, 1, 2, 3, 4],
          ["Pisahkan tanda STRIDE dari aktivitas normal di daftar itu.", "STRIDE memastikan tidak ada kategori terlewat."],
          "STRIDE memastikan tidak ada kategori terlewat. Baris yang ditandai adalah buktinya.",
          "Bukti STRIDE terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: STRIDE",
          "Kategori STRIDE yang belum muncul di daftar adalah?",
          [
            ["Spoofing lagi", false, "Belum tepat. Klasifikasi mengarah ke kontrol."],
            ["Tampering lagi", false, "Belum tepat. Elevation of Privilege sering terlupa."],
            ["Elevation of Privilege: pengguna biasa menjadi admin", true, "Benar. STRIDE memastikan tidak ada kategori terlewat."],
          ],
          ["Ingat tujuan STRIDE pada konteks di atas.", "STRIDE memastikan tidak ada kategori terlewat."],
          "Elevation of Privilege: pengguna biasa menjadi admin.",
          "Keputusan STRIDE diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan STRIDE",
          "Isi keputusan penerapan STRIDE untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Setiap kategori STRIDE dipasangkan dengan", terima: ["kontrol penangkalnya di desain"], opsi: ["Hanya label", "Kontrol penangkalnya di desain", "Tidak ada tindak lanjut"] },
            { label: "Ancaman elevation of privilege dicegah dengan", terima: ["otorisasi di server dan least"], opsi: ["Kepercayaan pada klien", "Otorisasi di server dan least privilege", "Menyembunyikan menu admin"] },
          ],
          "Setiap kategori STRIDE dipasangkan dengan: {{0}}; Ancaman elevation of privilege dicegah dengan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Elevation of Privilege sering terlupa."],
          "Elevation of Privilege sering terlupa.",
          "Penerapan STRIDE tercatat sebagai keputusan tim."
        ),
      ],
      "STRIDE memastikan tidak ada kategori terlewat. Klasifikasi mengarah ke kontrol.",
      ["STRIDE memastikan tidak ada kategori terlewat", "Klasifikasi mengarah ke kontrol", "Elevation of Privilege sering terlupa"]
    ),
    // Security Zone
    sesi(
      "Zona yang membatasi ledakan",
      "Jaringan rumah sakit datar: PC pendaftaran bisa menjangkau server rekam medis langsung. Kamu merancang zona.",
      "Kamu bisa mengenali bukti Security Zone, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Security Zone",
          "Tandai baris yang menjadi bukti atau tanda penting Security Zone pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["PC pendaftaran hanya perlu aplikasi pendaftaran", "kebutuhan terbatas"],
            ["Server rekam medis hanya diakses aplikasi resmi", "zona sensitif"],
            ["Perangkat medis lama tidak bisa dipatch", "perlu isolasi zona"],
            ["Semua perangkat satu jaringan datar", "desain berisiko"],
            ["Wi-Fi tamu menyatu jaringan internal", "desain berisiko"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Security Zone dari aktivitas normal di daftar itu.", "Zona membatasi radius ledakan."],
          "Zona membatasi radius ledakan. Baris yang ditandai adalah buktinya.",
          "Bukti Security Zone terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Security Zone",
          "Prinsip zonasi yang benar?",
          [
            ["Zona sebanyak perangkat", false, "Belum tepat. Perangkat rapuh diisolasi."],
            ["Kelompokkan aset selevel sensitivitas, aliran antar-zona hanya yang perlu lewat kontrol", true, "Benar. Zona membatasi radius ledakan."],
            ["Satu jaringan untuk semua agar mudah", false, "Belum tepat. Aliran antar-zona seminimal perlu."],
          ],
          ["Ingat tujuan Security Zone pada konteks di atas.", "Zona membatasi radius ledakan."],
          "Kelompokkan aset selevel sensitivitas, aliran antar-zona hanya yang perlu lewat kontrol.",
          "Keputusan Security Zone diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Security Zone",
          "Isi keputusan penerapan Security Zone untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Aliran dari pendaftaran ke rekam medis", terima: ["hanya lewat aplikasi resmi yang"], opsi: ["Hanya lewat aplikasi resmi yang dikontrol", "Langsung ke database", "Bebas"] },
            { label: "Wi-Fi tamu ditempatkan di", terima: ["zona terpisah tanpa akses internal"], opsi: ["Zona terpisah tanpa akses internal", "Jaringan server", "Jaringan rekam medis"] },
          ],
          "Aliran dari pendaftaran ke rekam medis: {{0}}; Wi-Fi tamu ditempatkan di: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Perangkat rapuh diisolasi."],
          "Perangkat rapuh diisolasi.",
          "Penerapan Security Zone tercatat sebagai keputusan tim."
        ),
      ],
      "Zona membatasi radius ledakan. Aliran antar-zona seminimal perlu.",
      ["Zona membatasi radius ledakan", "Aliran antar-zona seminimal perlu", "Perangkat rapuh diisolasi"]
    ),
    // Reference Architecture
    sesi(
      "Pola arsitektur yang terbukti",
      "Setiap cabang perusahaan membangun jaringan sendiri-sendiri tanpa standar. Kamu menyusun reference architecture.",
      "Kamu bisa mengenali bukti Reference Architecture, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Reference Architecture",
          "Tandai baris yang menjadi bukti atau tanda penting Reference Architecture pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Pola zonasi dan identitas yang sama di semua cabang", "standar terbukti"],
            ["Pengecualian dicatat dan ditinjau", "penyimpangan terkendali"],
            ["Kontrol keamanan bawaan sejak desain", "secure by default"],
            ["Tiap cabang bebas memilih tanpa standar", "inkonsistensi berisiko"],
            ["Arsitektur hanya di kepala satu orang", "tidak bisa diwariskan"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Reference Architecture dari aktivitas normal di daftar itu.", "Pola baku membuat keamanan konsisten."],
          "Pola baku membuat keamanan konsisten. Baris yang ditandai adalah buktinya.",
          "Bukti Reference Architecture terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Reference Architecture",
          "Manfaat reference architecture?",
          [
            ["Keamanan konsisten, audit lebih mudah, dan cabang baru tidak mulai dari nol", true, "Benar. Pola baku membuat keamanan konsisten."],
            ["Semua cabang identik tanpa kecuali", false, "Belum tepat. Pengecualian terkendali."],
            ["Tidak perlu arsitek lagi", false, "Belum tepat. Arsitektur hidup mengikuti ancaman."],
          ],
          ["Ingat tujuan Reference Architecture pada konteks di atas.", "Pola baku membuat keamanan konsisten."],
          "Keamanan konsisten, audit lebih mudah, dan cabang baru tidak mulai dari nol.",
          "Keputusan Reference Architecture diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Reference Architecture",
          "Isi keputusan penerapan Reference Architecture untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Penyimpangan dari pola baku", terima: ["dicatat, beralasan, dan ditinjau berkala"], opsi: ["Diam-diam saja", "Dilarang selamanya tanpa kecuali", "Dicatat, beralasan, dan ditinjau berkala"] },
            { label: "Pola baku diperbarui dari", terima: ["pelajaran insiden dan ancaman baru"], opsi: ["Tidak pernah", "Selera vendor", "Pelajaran insiden dan ancaman baru"] },
          ],
          "Penyimpangan dari pola baku: {{0}}; Pola baku diperbarui dari: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Arsitektur hidup mengikuti ancaman."],
          "Arsitektur hidup mengikuti ancaman.",
          "Penerapan Reference Architecture tercatat sebagai keputusan tim."
        ),
      ],
      "Pola baku membuat keamanan konsisten. Pengecualian terkendali.",
      ["Pola baku membuat keamanan konsisten", "Pengecualian terkendali", "Arsitektur hidup mengikuti ancaman"]
    ),
    // Resilience
    sesi(
      "Tetap jalan saat sebagian jatuh",
      "Satu server aplikasi tumbang dan seluruh layanan pelanggan berhenti. Kamu merancang resilience.",
      "Kamu bisa mengenali bukti Resilience, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Resilience",
          "Tandai baris yang menjadi bukti atau tanda penting Resilience pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Layanan kritis punya cadangan di lokasi lain", "redundansi"],
            ["Backup teruji restore secara berkala", "pemulihan terbukti"],
            ["Mode degradasi: fitur inti tetap jalan", "bertahan sebagian"],
            ["Satu server untuk semua layanan", "titik gagal tunggal"],
            ["Backup belum pernah diuji", "pemulihan belum terbukti"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Resilience dari aktivitas normal di daftar itu.", "Resilience = tetap jalan atau pulih cepat."],
          "Resilience = tetap jalan atau pulih cepat. Baris yang ditandai adalah buktinya.",
          "Bukti Resilience terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Resilience",
          "Resilience berbeda dari sekadar backup karena?",
          [
            ["Backup lebih besar", false, "Belum tepat. Redundansi dan degradasi anggun."],
            ["Server lebih mahal", false, "Belum tepat. Uji kegagalan sebelum kejadian."],
            ["Layanan dirancang tetap berjalan atau pulih cepat saat komponen gagal, bukan hanya data tersimpan", true, "Benar. Resilience = tetap jalan atau pulih cepat."],
          ],
          ["Ingat tujuan Resilience pada konteks di atas.", "Resilience = tetap jalan atau pulih cepat."],
          "Layanan dirancang tetap berjalan atau pulih cepat saat komponen gagal, bukan hanya data tersimpan.",
          "Keputusan Resilience diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Resilience",
          "Isi keputusan penerapan Resilience untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Uji kegagalan dilakukan dengan", terima: ["simulasi mematikan komponen di lingkungan"], opsi: ["Tidak diuji", "Simulasi mematikan komponen di lingkungan uji", "Menunggu kegagalan asli"] },
            { label: "Target pemulihan ditetapkan sebagai", terima: ["rto dan rpo yang disepakati"], opsi: ["Tidak ditetapkan", "RTO dan RPO yang disepakati bisnis", "Secepatnya tanpa angka"] },
          ],
          "Uji kegagalan dilakukan dengan: {{0}}; Target pemulihan ditetapkan sebagai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Uji kegagalan sebelum kejadian."],
          "Uji kegagalan sebelum kejadian.",
          "Penerapan Resilience tercatat sebagai keputusan tim."
        ),
      ],
      "Resilience = tetap jalan atau pulih cepat. Redundansi dan degradasi anggun.",
      ["Resilience = tetap jalan atau pulih cepat", "Redundansi dan degradasi anggun", "Uji kegagalan sebelum kejadian"]
    ),
    // Single Point of Failure
    sesi(
      "Satu titik yang menjatuhkan semua",
      "Seluruh cabang bergantung pada satu firewall tua tanpa cadangan. Kamu memetakan single point of failure.",
      "Kamu bisa mengenali bukti Single Point of Failure, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Single Point of Failure",
          "Tandai baris yang menjadi bukti atau tanda penting Single Point of Failure pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Satu firewall untuk semua cabang, tanpa cadangan", "titik gagal tunggal"],
            ["Satu admin tahu semua password kritis", "titik gagal manusia"],
            ["Satu jalur internet untuk layanan kritis", "titik gagal jaringan"],
            ["Dua server aplikasi berbagi beban", "redundansi sehat"],
            ["Backup di dua lokasi", "redundansi sehat"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Single Point of Failure dari aktivitas normal di daftar itu.", "Satu titik jatuh, semua berhenti."],
          "Satu titik jatuh, semua berhenti. Baris yang ditandai adalah buktinya.",
          "Bukti Single Point of Failure terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Single Point of Failure",
          "Cara menemukan SPOF yang sistematis?",
          [
            ["Melihat yang paling mahal", false, "Belum tepat. Redundansi untuk yang kritis."],
            ["Telusuri tiap layanan kritis dan tanyakan komponen tunggal apa yang bila jatuh menghentikannya", true, "Benar. Satu titik jatuh, semua berhenti."],
            ["Menunggu komponen jatuh", false, "Belum tepat. Manusia juga bisa jadi SPOF."],
          ],
          ["Ingat tujuan Single Point of Failure pada konteks di atas.", "Satu titik jatuh, semua berhenti."],
          "Telusuri tiap layanan kritis dan tanyakan komponen tunggal apa yang bila jatuh menghentikannya.",
          "Keputusan Single Point of Failure diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Single Point of Failure",
          "Isi keputusan penerapan Single Point of Failure untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "SPOF paling kritis ditangani dengan", terima: ["redundansi atau rencana pemulihan yang"], opsi: ["Redundansi atau rencana pemulihan yang teruji", "Doa dan harapan", "Dibiarkan"] },
            { label: "Pengetahuan kritis satu orang diatasi dengan", terima: ["dokumentasi dan berbagi peran yang"], opsi: ["Dokumentasi dan berbagi peran yang terlatih", "Password bersama", "Tidak diatasi"] },
          ],
          "SPOF paling kritis ditangani dengan: {{0}}; Pengetahuan kritis satu orang diatasi dengan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Redundansi untuk yang kritis."],
          "Redundansi untuk yang kritis.",
          "Penerapan Single Point of Failure tercatat sebagai keputusan tim."
        ),
      ],
      "Satu titik jatuh, semua berhenti. Manusia juga bisa jadi SPOF.",
      ["Satu titik jatuh, semua berhenti", "Manusia juga bisa jadi SPOF", "Redundansi untuk yang kritis"]
    ),
    // Data-Flow Diagram
    sesi(
      "Menggambar aliran data",
      "Sebelum menilai keamanan aplikasi, kamu menggambar data-flow diagram-nya.",
      "Kamu bisa mengenali bukti Data-Flow Diagram, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Data-Flow Diagram",
          "Tandai baris yang menjadi bukti atau tanda penting Data-Flow Diagram pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Aliran data pembayaran dari aplikasi ke bank", "aliran sensitif"],
            ["Batas kepercayaan antara internet dan aplikasi", "titik pemeriksaan"],
            ["Penyimpanan data nasabah di database", "aset data"],
            ["Logo perusahaan di halaman", "bukan aliran data"],
            ["Warna latar aplikasi", "bukan aliran data"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Data-Flow Diagram dari aktivitas normal di daftar itu.", "Aliran data menunjukkan titik rawan."],
          "Aliran data menunjukkan titik rawan. Baris yang ditandai adalah buktinya.",
          "Bukti Data-Flow Diagram terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Data-Flow Diagram",
          "DFD membantu keamanan karena?",
          [
            ["Menunjukkan data sensitif mengalir ke mana dan melewati batas kepercayaan mana, tempat kontrol harus ada", true, "Benar. Aliran data menunjukkan titik rawan."],
            ["Gambar terlihat profesional", false, "Belum tepat. Batas kepercayaan adalah tempat kontrol."],
            ["Menggantikan pengujian", false, "Belum tepat. DFD hidup mengikuti arsitektur."],
          ],
          ["Ingat tujuan Data-Flow Diagram pada konteks di atas.", "Aliran data menunjukkan titik rawan."],
          "Menunjukkan data sensitif mengalir ke mana dan melewati batas kepercayaan mana, tempat kontrol harus ada.",
          "Keputusan Data-Flow Diagram diambil dan dicatat untuk tim."
        ),
        urut(
          "Tantangan: Urutkan membuat DFD",
          "Susun langkah menggambar data-flow diagram aplikasi pembayaran. Klik langkah dalam urutan yang benar.",
          ["Identifikasi aktor, proses, dan penyimpanan data", "Gambar aliran data antar komponen", "Tandai batas kepercayaan yang dilewati aliran", "Analisis ancaman tiap aliran dan proses", "Tentukan kontrol untuk ancaman yang ditemukan"],
          ["Mulai dari yang paling mendasar dan aman.", "DFD hidup mengikuti arsitektur."],
          "DFD hidup mengikuti arsitektur.",
          "Urutan kerja Data-Flow Diagram tersusun dan siap dijalankan."
        ),
      ],
      "Aliran data menunjukkan titik rawan. Batas kepercayaan adalah tempat kontrol.",
      ["Aliran data menunjukkan titik rawan", "Batas kepercayaan adalah tempat kontrol", "DFD hidup mengikuti arsitektur"]
    ),
    // Secure Design
    sesi(
      "Desain aman sejak awal",
      "Kamu meninjau desain fitur transfer baru sebelum dibangun.",
      "Kamu bisa mengenali bukti Secure Design, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Secure Design",
          "Tandai baris yang menjadi bukti atau tanda penting Secure Design pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Otorisasi diperiksa di server tiap transaksi", "desain aman"],
            ["Nominal dihitung ulang server, bukan dari klien", "desain aman"],
            ["Batas transaksi dan deteksi anomali bawaan", "desain aman"],
            ["Keamanan ditambah setelah rilis", "desain berisiko"],
            ["Percaya data dari aplikasi klien", "desain berisiko"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Secure Design dari aktivitas normal di daftar itu.", "Aman sejak desain, bukan tambalan."],
          "Aman sejak desain, bukan tambalan. Baris yang ditandai adalah buktinya.",
          "Bukti Secure Design terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Secure Design",
          "Prinsip secure design yang paling mendasar?",
          [
            ["Tambahkan keamanan di akhir", false, "Belum tepat. Server yang memutuskan."],
            ["Sembunyikan fitur berbahaya", false, "Belum tepat. Gagal secara aman."],
            ["Jangan percaya klien, least privilege, dan gagal secara aman sejak desain", true, "Benar. Aman sejak desain, bukan tambalan."],
          ],
          ["Ingat tujuan Secure Design pada konteks di atas.", "Aman sejak desain, bukan tambalan."],
          "Jangan percaya klien, least privilege, dan gagal secara aman sejak desain.",
          "Keputusan Secure Design diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Secure Design",
          "Isi keputusan penerapan Secure Design untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Fitur baru melewati", terima: ["tinjauan desain keamanan sebelum dibangun"], opsi: ["Tinjauan setelah insiden", "Tinjauan desain keamanan sebelum dibangun", "Langsung rilis"] },
            { label: "Kegagalan sistem dirancang untuk", terima: ["menolak transaksi, bukan meloloskannya"], opsi: ["Diam tanpa catatan", "Menolak transaksi, bukan meloloskannya", "Meloloskan semua"] },
          ],
          "Fitur baru melewati: {{0}}; Kegagalan sistem dirancang untuk: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Gagal secara aman."],
          "Gagal secara aman.",
          "Penerapan Secure Design tercatat sebagai keputusan tim."
        ),
      ],
      "Aman sejak desain, bukan tambalan. Server yang memutuskan.",
      ["Aman sejak desain, bukan tambalan", "Server yang memutuskan", "Gagal secara aman"]
    ),
  ],
  40: [
    // Zero Trust
    sesi(
      "Tidak percaya hanya karena di dalam",
      "VPN karyawan memberi akses datar ke semua server internal. Kamu memulai zero trust.",
      "Kamu bisa mengenali bukti Zero Trust, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Zero Trust",
          "Tandai baris yang menjadi bukti atau tanda penting Zero Trust pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["VPN masuk langsung bisa menjangkau semua server", "kepercayaan implisit"],
            ["Akun sah dari laptop pribadi tanpa enkripsi membuka data nasabah", "tanpa verifikasi perangkat"],
            ["Sesi login berlaku berbulan-bulan", "tanpa verifikasi ulang"],
            ["Akses per aplikasi dengan verifikasi identitas dan perangkat", "zero trust"],
            ["Server hanya menerima dari gateway resmi", "zero trust"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Zero Trust dari aktivitas normal di daftar itu.", "Lokasi bukan kepercayaan."],
          "Lokasi bukan kepercayaan. Baris yang ditandai adalah buktinya.",
          "Bukti Zero Trust terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Zero Trust",
          "Inti zero trust adalah?",
          [
            ["Tidak ada kepercayaan implisit dari lokasi jaringan; setiap akses diverifikasi identitas, perangkat, dan konteks", true, "Benar. Lokasi bukan kepercayaan."],
            ["Membeli produk bernama zero trust", false, "Belum tepat. Verifikasi tiap akses."],
            ["Menghapus semua VPN besok", false, "Belum tepat. Akses seminimal perlu."],
          ],
          ["Ingat tujuan Zero Trust pada konteks di atas.", "Lokasi bukan kepercayaan."],
          "Tidak ada kepercayaan implisit dari lokasi jaringan; setiap akses diverifikasi identitas, perangkat, dan konteks.",
          "Keputusan Zero Trust diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Zero Trust",
          "Isi keputusan penerapan Zero Trust untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Akses diberikan", terima: ["per aplikasi, seminimal perlu untuk"], opsi: ["Ke seluruh jaringan", "Selamanya", "Per aplikasi, seminimal perlu untuk tugasnya"] },
            { label: "Verifikasi dilakukan", terima: ["setiap akses dan berkelanjutan selama"], opsi: ["Sekali saat login saja", "Tidak perlu", "Setiap akses dan berkelanjutan selama sesi"] },
          ],
          "Akses diberikan: {{0}}; Verifikasi dilakukan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Akses seminimal perlu."],
          "Akses seminimal perlu.",
          "Penerapan Zero Trust tercatat sebagai keputusan tim."
        ),
      ],
      "Lokasi bukan kepercayaan. Verifikasi tiap akses.",
      ["Lokasi bukan kepercayaan", "Verifikasi tiap akses", "Akses seminimal perlu"]
    ),
    // Policy Decision Point
    sesi(
      "Otak yang memutuskan akses",
      "Kamu merancang policy decision point untuk akses aplikasi keuangan.",
      "Kamu bisa mengenali bukti Policy Decision Point, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Policy Decision Point",
          "Tandai baris yang menjadi bukti atau tanda penting Policy Decision Point pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Mesin kebijakan menilai identitas, perangkat, dan risiko", "keputusan berbasis konteks"],
            ["Kebijakan terpusat konsisten untuk semua aplikasi", "konsistensi"],
            ["Keputusan dicatat untuk audit", "akuntabilitas"],
            ["Tiap aplikasi memutuskan sendiri tanpa standar", "inkonsisten"],
            ["Keputusan berdasarkan IP kantor saja", "kepercayaan lokasi"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Policy Decision Point dari aktivitas normal di daftar itu.", "PDP adalah otak keputusan."],
          "PDP adalah otak keputusan. Baris yang ditandai adalah buktinya.",
          "Bukti Policy Decision Point terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Policy Decision Point",
          "Policy decision point bertugas apa?",
          [
            ["Meneruskan paket jaringan", false, "Belum tepat. Konteks menentukan hasil."],
            ["Menyimpan password", false, "Belum tepat. Kebijakan terpusat dan teraudit."],
            ["Menilai konteks akses terhadap kebijakan dan memutuskan izinkan, tolak, atau minta verifikasi tambahan", true, "Benar. PDP adalah otak keputusan."],
          ],
          ["Ingat tujuan Policy Decision Point pada konteks di atas.", "PDP adalah otak keputusan."],
          "Menilai konteks akses terhadap kebijakan dan memutuskan izinkan, tolak, atau minta verifikasi tambahan.",
          "Keputusan Policy Decision Point diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Policy Decision Point",
          "Isi keputusan penerapan Policy Decision Point untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Masukan keputusan mencakup", terima: ["identitas, perangkat, dan risiko sesi"], opsi: ["Hanya jam akses", "Identitas, perangkat, dan risiko sesi", "Hanya alamat IP"] },
            { label: "Kebijakan dikelola", terima: ["terpusat dan berversi dengan audit"], opsi: ["Tanpa catatan", "Terpusat dan berversi dengan audit perubahan", "Berserakan di tiap aplikasi"] },
          ],
          "Masukan keputusan mencakup: {{0}}; Kebijakan dikelola: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Kebijakan terpusat dan teraudit."],
          "Kebijakan terpusat dan teraudit.",
          "Penerapan Policy Decision Point tercatat sebagai keputusan tim."
        ),
      ],
      "PDP adalah otak keputusan. Konteks menentukan hasil.",
      ["PDP adalah otak keputusan", "Konteks menentukan hasil", "Kebijakan terpusat dan teraudit"]
    ),
    // Policy Enforcement Point
    sesi(
      "Penjaga di depan aplikasi",
      "Server aplikasi menerima koneksi langsung yang memutar gateway resmi. Kamu memasang policy enforcement point.",
      "Kamu bisa mengenali bukti Policy Enforcement Point, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Policy Enforcement Point",
          "Tandai baris yang menjadi bukti atau tanda penting Policy Enforcement Point pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Gateway di depan aplikasi menegakkan keputusan PDP", "penegakan akses"],
            ["Koneksi langsung memutar gateway masih bisa", "celah penegakan"],
            ["Aplikasi hanya menerima dari gateway resmi", "jalur tunggal terkontrol"],
            ["Aplikasi terbuka dari mana saja", "tanpa penegakan"],
            ["Keputusan PDP tidak diteruskan ke mana pun", "keputusan tanpa gigi"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Policy Enforcement Point dari aktivitas normal di daftar itu.", "Keputusan butuh penegakan."],
          "Keputusan butuh penegakan. Baris yang ditandai adalah buktinya.",
          "Bukti Policy Enforcement Point terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Policy Enforcement Point",
          "PEP tanpa menutup jalur langsung akan bagaimana?",
          [
            ["Lebih cepat dan aman", false, "Belum tepat. PEP dekat sumber daya."],
            ["Penyerang memutar lewat jalur langsung dan keputusan PDP tidak berarti", true, "Benar. Keputusan butuh penegakan."],
            ["Tetap aman", false, "Belum tepat. Jalur memutar harus ditutup."],
          ],
          ["Ingat tujuan Policy Enforcement Point pada konteks di atas.", "Keputusan butuh penegakan."],
          "Penyerang memutar lewat jalur langsung dan keputusan PDP tidak berarti.",
          "Keputusan Policy Enforcement Point diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Policy Enforcement Point",
          "Isi keputusan penerapan Policy Enforcement Point untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Server aplikasi dikonfigurasi hanya menerima dari", terima: ["gateway resmi sebagai policy enforcement"], opsi: ["Gateway resmi sebagai policy enforcement point", "Internet langsung", "Jaringan mana pun"] },
            { label: "PEP ditempatkan", terima: ["sedekat mungkin dengan sumber daya"], opsi: ["Sedekat mungkin dengan sumber daya yang dilindungi", "Jauh di tepi saja", "Tidak ditempatkan"] },
          ],
          "Server aplikasi dikonfigurasi hanya menerima dari: {{0}}; PEP ditempatkan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "PEP dekat sumber daya."],
          "PEP dekat sumber daya.",
          "Penerapan Policy Enforcement Point tercatat sebagai keputusan tim."
        ),
      ],
      "Keputusan butuh penegakan. Jalur memutar harus ditutup.",
      ["Keputusan butuh penegakan", "Jalur memutar harus ditutup", "PEP dekat sumber daya"]
    ),
    // Device Posture
    sesi(
      "Perangkat ikut dinilai",
      "Akun sah dari laptop pribadi tanpa enkripsi membuka data nasabah. Kamu menambahkan penilaian postur perangkat.",
      "Kamu bisa mengenali bukti Device Posture, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Device Posture",
          "Tandai baris yang menjadi bukti atau tanda penting Device Posture pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Laptop tanpa enkripsi disk mengakses data nasabah", "postur buruk"],
            ["Perangkat terkelola dengan EDR sehat", "postur baik"],
            ["Sistem operasi kedaluwarsa tanpa patch", "postur buruk"],
            ["Sertifikat perangkat perusahaan terpasang", "postur terverifikasi"],
            ["Ponsel jailbreak mengakses email kantor", "postur buruk"],
          ],
          [0, 2, 4],
          ["Pisahkan tanda Device Posture dari aktivitas normal di daftar itu.", "Identitas sah belum cukup."],
          "Identitas sah belum cukup. Baris yang ditandai adalah buktinya.",
          "Bukti Device Posture terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Device Posture",
          "Akses data sensitif dari perangkat berpostur buruk sebaiknya?",
          [
            ["Ditolak atau dibatasi sampai perangkat memenuhi syarat, meski identitas pengguna sah", true, "Benar. Identitas sah belum cukup."],
            ["Diizinkan karena password benar", false, "Belum tepat. Postur perangkat ikut memutuskan."],
            ["Diizinkan dengan peringatan saja selamanya", false, "Belum tepat. Perangkat buruk, akses dibatasi."],
          ],
          ["Ingat tujuan Device Posture pada konteks di atas.", "Identitas sah belum cukup."],
          "Ditolak atau dibatasi sampai perangkat memenuhi syarat, meski identitas pengguna sah.",
          "Keputusan Device Posture diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Device Posture",
          "Isi keputusan penerapan Device Posture untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Syarat postur minimal mencakup", terima: ["enkripsi disk, patch mutakhir, dan"], opsi: ["Hanya merek perangkat", "Tidak ada syarat", "Enkripsi disk, patch mutakhir, dan EDR sehat"] },
            { label: "Perangkat pribadi untuk data nasabah", terima: ["dibatasi atau dilarang sesuai kebijakan"], opsi: ["Bebas", "Selalu diizinkan", "Dibatasi atau dilarang sesuai kebijakan risiko"] },
          ],
          "Syarat postur minimal mencakup: {{0}}; Perangkat pribadi untuk data nasabah: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Perangkat buruk, akses dibatasi."],
          "Perangkat buruk, akses dibatasi.",
          "Penerapan Device Posture tercatat sebagai keputusan tim."
        ),
      ],
      "Identitas sah belum cukup. Postur perangkat ikut memutuskan.",
      ["Identitas sah belum cukup", "Postur perangkat ikut memutuskan", "Perangkat buruk, akses dibatasi"]
    ),
    // Microsegmentation
    sesi(
      "Sekat kecil di antara beban kerja",
      "Server aplikasi bisa menjangkau database pembayaran dan server lain tanpa batas. Kamu menerapkan microsegmentation.",
      "Kamu bisa mengenali bukti Microsegmentation, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Microsegmentation",
          "Tandai baris yang menjadi bukti atau tanda penting Microsegmentation pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Aplikasi hanya boleh ke database-nya pada port perlu", "sekat halus"],
            ["Server web tidak bisa menjangkau server keuangan", "gerakan lateral dibatasi"],
            ["Kebijakan mengikuti beban kerja, bukan hanya IP", "sekat berbasis identitas"],
            ["Semua server satu segmen datar", "tanpa sekat"],
            ["Aturan izinkan semua antar-server", "tanpa sekat"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Microsegmentation dari aktivitas normal di daftar itu.", "Sekat halus membatasi lateral movement."],
          "Sekat halus membatasi lateral movement. Baris yang ditandai adalah buktinya.",
          "Bukti Microsegmentation terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Microsegmentation",
          "Microsegmentation menghentikan apa?",
          [
            ["Semua serangan phishing", false, "Belum tepat. Aliran seminimal perlu."],
            ["Kebutuhan patch", false, "Belum tepat. Identitas beban kerja, bukan sekadar IP."],
            ["Gerakan lateral: kompromi satu beban kerja tidak bebas menjangkau yang lain", true, "Benar. Sekat halus membatasi lateral movement."],
          ],
          ["Ingat tujuan Microsegmentation pada konteks di atas.", "Sekat halus membatasi lateral movement."],
          "Gerakan lateral: kompromi satu beban kerja tidak bebas menjangkau yang lain.",
          "Keputusan Microsegmentation diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Microsegmentation",
          "Isi keputusan penerapan Microsegmentation untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Aturan antar beban kerja ditulis", terima: ["seminimal aliran yang benar-benar perlu"], opsi: ["Berdasarkan tebakan", "Seminimal aliran yang benar-benar perlu", "Izinkan semua internal"] },
            { label: "Kebijakan sekat diuji dengan", terima: ["simulasi gerakan lateral di lingkungan"], opsi: ["Menunggu insiden", "Simulasi gerakan lateral di lingkungan uji", "Tidak diuji"] },
          ],
          "Aturan antar beban kerja ditulis: {{0}}; Kebijakan sekat diuji dengan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Identitas beban kerja, bukan sekadar IP."],
          "Identitas beban kerja, bukan sekadar IP.",
          "Penerapan Microsegmentation tercatat sebagai keputusan tim."
        ),
      ],
      "Sekat halus membatasi lateral movement. Aliran seminimal perlu.",
      ["Sekat halus membatasi lateral movement", "Aliran seminimal perlu", "Identitas beban kerja, bukan sekadar IP"]
    ),
    // Continuous Verification
    sesi(
      "Verifikasi tidak berhenti di login",
      "Sesi login berlaku berbulan-bulan tanpa verifikasi ulang. Kamu menerapkan verifikasi berkelanjutan.",
      "Kamu bisa mengenali bukti Continuous Verification, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Continuous Verification",
          "Tandai baris yang menjadi bukti atau tanda penting Continuous Verification pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Sesi berbulan-bulan tanpa cek ulang", "kepercayaan basi"],
            ["Perilaku sesi berubah drastis di tengah jalan", "sinyal risiko baru"],
            ["Perangkat tiba-tiba tidak sehat saat sesi aktif", "postur berubah"],
            ["Login pagi dengan MFA dari perangkat terkelola", "awal yang sah"],
            ["Aktivitas kerja wajar sepanjang hari", "normal"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Continuous Verification dari aktivitas normal di daftar itu.", "Kepercayaan bisa basi."],
          "Kepercayaan bisa basi. Baris yang ditandai adalah buktinya.",
          "Bukti Continuous Verification terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Continuous Verification",
          "Verifikasi berkelanjutan berarti apa?",
          [
            ["Password diganti tiap jam", false, "Belum tepat. Sesi sensitif berumur pendek."],
            ["Risiko sesi dinilai terus; perubahan konteks bisa memicu verifikasi ulang atau pencabutan sesi", true, "Benar. Kepercayaan bisa basi."],
            ["Login berulang tiap menit", false, "Belum tepat. Konteks berubah, keputusan berubah."],
          ],
          ["Ingat tujuan Continuous Verification pada konteks di atas.", "Kepercayaan bisa basi."],
          "Risiko sesi dinilai terus; perubahan konteks bisa memicu verifikasi ulang atau pencabutan sesi.",
          "Keputusan Continuous Verification diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Continuous Verification",
          "Isi keputusan penerapan Continuous Verification untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Sesi berisiko tinggi ditangani dengan", terima: ["verifikasi ulang atau cabut sesi"], opsi: ["Verifikasi ulang atau cabut sesi", "Dibiarkan sampai kedaluwarsa berbulan-bulan", "Diabaikan"] },
            { label: "Masa berlaku sesi ditetapkan", terima: ["sesuai sensitivitas aplikasi, bukan berbulan-bulan"], opsi: ["Sesuai sensitivitas aplikasi, bukan berbulan-bulan", "Selamanya", "Sama untuk semua"] },
          ],
          "Sesi berisiko tinggi ditangani dengan: {{0}}; Masa berlaku sesi ditetapkan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Sesi sensitif berumur pendek."],
          "Sesi sensitif berumur pendek.",
          "Penerapan Continuous Verification tercatat sebagai keputusan tim."
        ),
      ],
      "Kepercayaan bisa basi. Konteks berubah, keputusan berubah.",
      ["Kepercayaan bisa basi", "Konteks berubah, keputusan berubah", "Sesi sensitif berumur pendek"]
    ),
    // ZTNA
    sesi(
      "Akses aplikasi tanpa VPN datar",
      "Karyawan jarak jauh butuh aplikasi internal tanpa membuka seluruh jaringan. Kamu menerapkan ZTNA.",
      "Kamu bisa mengenali bukti ZTNA, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: ZTNA",
          "Tandai baris yang menjadi bukti atau tanda penting ZTNA pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Karyawan mengakses aplikasi per aplikasi lewat gateway", "akses terbatas"],
            ["Identitas dan perangkat diverifikasi sebelum aplikasi terlihat", "sembunyi sebelum sah"],
            ["Aplikasi tidak terekspos langsung ke internet", "permukaan serangan kecil"],
            ["VPN datar ke semua server", "model lama berisiko"],
            ["Port aplikasi dibuka ke internet", "eksposur langsung"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda ZTNA dari aktivitas normal di daftar itu.", "Per aplikasi, bukan per jaringan."],
          "Per aplikasi, bukan per jaringan. Baris yang ditandai adalah buktinya.",
          "Bukti ZTNA terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: ZTNA",
          "ZTNA berbeda dari VPN tradisional karena?",
          [
            ["Memberi akses ke aplikasi tertentu setelah verifikasi, bukan ke seluruh jaringan", true, "Benar. Per aplikasi, bukan per jaringan."],
            ["Lebih lambat", false, "Belum tepat. Sembunyi sebelum terverifikasi."],
            ["Tanpa verifikasi", false, "Belum tepat. Migrasi bertahap."],
          ],
          ["Ingat tujuan ZTNA pada konteks di atas.", "Per aplikasi, bukan per jaringan."],
          "Memberi akses ke aplikasi tertentu setelah verifikasi, bukan ke seluruh jaringan.",
          "Keputusan ZTNA diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan ZTNA",
          "Isi keputusan penerapan ZTNA untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Migrasi dari VPN dilakukan", terima: ["bertahap per aplikasi, mulai yang"], opsi: ["Semalam untuk semua", "Tidak pernah", "Bertahap per aplikasi, mulai yang kritis"] },
            { label: "Aplikasi di belakang ZTNA", terima: ["tidak terlihat sebelum pengguna terverifikasi"], opsi: ["Terbuka untuk dipindai", "Tanpa autentikasi", "Tidak terlihat sebelum pengguna terverifikasi"] },
          ],
          "Migrasi dari VPN dilakukan: {{0}}; Aplikasi di belakang ZTNA: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Migrasi bertahap."],
          "Migrasi bertahap.",
          "Penerapan ZTNA tercatat sebagai keputusan tim."
        ),
      ],
      "Per aplikasi, bukan per jaringan. Sembunyi sebelum terverifikasi.",
      ["Per aplikasi, bukan per jaringan", "Sembunyi sebelum terverifikasi", "Migrasi bertahap"]
    ),
    // Implicit Trust
    sesi(
      "Memburu kepercayaan implisit",
      "Kamu mengaudit kepercayaan implisit yang tersembunyi di arsitektur perusahaan.",
      "Kamu bisa mengenali bukti Implicit Trust, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Implicit Trust",
          "Tandai baris yang menjadi bukti atau tanda penting Implicit Trust pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Server percaya semua dari jaringan internal", "kepercayaan implisit"],
            ["API internal tanpa autentikasi karena di dalam", "kepercayaan implisit"],
            ["Akun layanan berhak admin untuk semua", "kelebihan kepercayaan"],
            ["API internal tetap memakai autentikasi dan otorisasi", "zero trust"],
            ["Akses antar layanan seminimal perlu", "zero trust"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Implicit Trust dari aktivitas normal di daftar itu.", "Di dalam bukan berarti aman."],
          "Di dalam bukan berarti aman. Baris yang ditandai adalah buktinya.",
          "Bukti Implicit Trust terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Implicit Trust",
          "Kenapa kepercayaan implisit berbahaya?",
          [
            ["Membuat jaringan lambat", false, "Belum tepat. Satu kompromi membuka semua bila implisit."],
            ["Tidak berbahaya", false, "Belum tepat. Verifikasi juga di dalam."],
            ["Satu host terkompromi di dalam langsung dipercaya menjangkau segalanya", true, "Benar. Di dalam bukan berarti aman."],
          ],
          ["Ingat tujuan Implicit Trust pada konteks di atas.", "Di dalam bukan berarti aman."],
          "Satu host terkompromi di dalam langsung dipercaya menjangkau segalanya.",
          "Keputusan Implicit Trust diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Implicit Trust",
          "Isi keputusan penerapan Implicit Trust untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Audit kepercayaan implisit mencari", terima: ["jalur tanpa verifikasi di dalam"], opsi: ["Jumlah server", "Jalur tanpa verifikasi di dalam jaringan", "Warna kabel"] },
            { label: "API internal diperlakukan seperti", terima: ["tetap butuh autentikasi dan otorisasi"], opsi: ["Hanya dari IP internal", "Tetap butuh autentikasi dan otorisasi penuh", "Bebas karena internal"] },
          ],
          "Audit kepercayaan implisit mencari: {{0}}; API internal diperlakukan seperti: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Verifikasi juga di dalam."],
          "Verifikasi juga di dalam.",
          "Penerapan Implicit Trust tercatat sebagai keputusan tim."
        ),
      ],
      "Di dalam bukan berarti aman. Satu kompromi membuka semua bila implisit.",
      ["Di dalam bukan berarti aman", "Satu kompromi membuka semua bila implisit", "Verifikasi juga di dalam"]
    ),
  ],
}
