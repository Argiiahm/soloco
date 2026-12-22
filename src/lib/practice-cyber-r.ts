import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 35-36 (16 lesson):
   Digital Forensics dan Malware Analysis Fundamentals.
   Defensif dan legal: malware hanya analisis aman di lab terisolasi
   tanpa membuat atau menyebarkan malware, social engineering untuk
   kesadaran dan verifikasi. */

export const PRACTICE_CYBER_R: Record<number, PracticeSession[]> = {
  35: [
    // Chain of Custody
    sesi(
      "Rantai penguasaan bukti",
      "Laptop karyawan diduga membocorkan data perusahaan di Jakarta. Kamu menjaga agar bukti bisa dipertanggungjawabkan.",
      "Kamu bisa mengenali bukti Chain of Custody, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Chain of Custody",
          "Tandai baris yang menjadi bukti atau tanda penting Chain of Custody pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Catatan siapa mengambil laptop, kapan, dari siapa", "rantai penguasaan"],
            ["Foto kondisi laptop dan layar saat ditemukan", "dokumentasi awal"],
            ["Segel dan label bukti bernomor", "integritas fisik"],
            ["Laptop dipakai bergantian tanpa catatan", "rantai putus"],
            ["Berkas disalin ke flashdisk pribadi", "penguasaan tak tercatat"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Chain of Custody dari aktivitas normal di daftar itu.", "Bukti tanpa rantai penguasaan lemah."],
          "Bukti tanpa rantai penguasaan lemah. Baris yang ditandai adalah buktinya.",
          "Bukti Chain of Custody terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Chain of Custody",
          "Kenapa chain of custody menentukan nilai bukti?",
          [
            ["Tanpa catatan penguasaan yang utuh, bukti bisa diragukan keasliannya dan ditolak", true, "Benar. Bukti tanpa rantai penguasaan lemah."],
            ["Agar laptop terlihat rapi", false, "Belum tepat. Dokumentasi sejak menit pertama."],
            ["Hanya formalitas administrasi", false, "Belum tepat. Analisis di salinan, asli tersegel."],
          ],
          ["Ingat tujuan Chain of Custody pada konteks di atas.", "Bukti tanpa rantai penguasaan lemah."],
          "Tanpa catatan penguasaan yang utuh, bukti bisa diragukan keasliannya dan ditolak.",
          "Keputusan Chain of Custody diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Chain of Custody",
          "Isi keputusan penerapan Chain of Custody untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Setiap perpindahan bukti dicatat dengan", terima: ["nama, waktu, dan tujuan perpindahan"], opsi: ["Ingatan saja", "Tidak dicatat", "Nama, waktu, dan tujuan perpindahan"] },
            { label: "Bukti asli disimpan", terima: ["tersegel, analisis dilakukan di salinan"], opsi: ["Dipakai harian", "Di meja analis", "Tersegel, analisis dilakukan di salinan kerja"] },
          ],
          "Setiap perpindahan bukti dicatat dengan: {{0}}; Bukti asli disimpan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Analisis di salinan, asli tersegel."],
          "Analisis di salinan, asli tersegel.",
          "Penerapan Chain of Custody tercatat sebagai keputusan tim."
        ),
      ],
      "Bukti tanpa rantai penguasaan lemah. Dokumentasi sejak menit pertama.",
      ["Bukti tanpa rantai penguasaan lemah", "Dokumentasi sejak menit pertama", "Analisis di salinan, asli tersegel"]
    ),
    // Forensic Image
    sesi(
      "Menyalin bit demi bit",
      "Kamu membuat forensic image disk laptop agar analisis tidak mengubah bukti asli.",
      "Kamu bisa mengenali bukti Forensic Image, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Forensic Image",
          "Tandai baris yang menjadi bukti atau tanda penting Forensic Image pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Image mencakup ruang kosong dan berkas terhapus", "salinan bit demi bit"],
            ["Hash image cocok dengan hash sumber", "verifikasi salinan"],
            ["Analisis dilakukan pada image, bukan disk asli", "asli terjaga"],
            ["Menyalin folder dokumen saja", "bukan forensic image"],
            ["Membuka berkas di disk asli untuk melihat", "mengubah bukti"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Forensic Image dari aktivitas normal di daftar itu.", "Image bit demi bit menangkap yang terhapus."],
          "Image bit demi bit menangkap yang terhapus. Baris yang ditandai adalah buktinya.",
          "Bukti Forensic Image terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Forensic Image",
          "Forensic image berbeda dari salinan berkas biasa karena?",
          [
            ["Lebih cepat", false, "Belum tepat. Hash membuktikan kesamaan."],
            ["Hanya berkas penting", false, "Belum tepat. Disk asli tidak disentuh analisis."],
            ["Menyalin seluruh bit disk termasuk ruang kosong dan sisa berkas terhapus, lalu diverifikasi hash", true, "Benar. Image bit demi bit menangkap yang terhapus."],
          ],
          ["Ingat tujuan Forensic Image pada konteks di atas.", "Image bit demi bit menangkap yang terhapus."],
          "Menyalin seluruh bit disk termasuk ruang kosong dan sisa berkas terhapus, lalu diverifikasi hash.",
          "Keputusan Forensic Image diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Forensic Image",
          "Isi keputusan penerapan Forensic Image untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Image dibuat lewat", terima: ["write blocker ke media tujuan"], opsi: ["Flashdisk bekas", "Write blocker ke media tujuan yang bersih", "Kabel biasa tanpa perlindungan"] },
            { label: "Setelah image jadi, langkah wajib", terima: ["verifikasi hash image terhadap sumber"], opsi: ["Hapus catatan", "Verifikasi hash image terhadap sumber", "Langsung format disk asli"] },
          ],
          "Image dibuat lewat: {{0}}; Setelah image jadi, langkah wajib: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Disk asli tidak disentuh analisis."],
          "Disk asli tidak disentuh analisis.",
          "Penerapan Forensic Image tercatat sebagai keputusan tim."
        ),
      ],
      "Image bit demi bit menangkap yang terhapus. Hash membuktikan kesamaan.",
      ["Image bit demi bit menangkap yang terhapus", "Hash membuktikan kesamaan", "Disk asli tidak disentuh analisis"]
    ),
    // Write Blocker
    sesi(
      "Jangan menulis ke bukti",
      "Disk bukti harus dibaca tanpa satu bit pun berubah. Kamu memasang write blocker.",
      "Kamu bisa mengenali bukti Write Blocker, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Write Blocker",
          "Tandai baris yang menjadi bukti atau tanda penting Write Blocker pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Write blocker mencegah perintah tulis ke disk bukti", "perlindungan bukti"],
            ["Sistem operasi bisa mengubah timestamp saat mount biasa", "risiko perubahan"],
            ["Hash sebelum dan sesudah sama", "bukti utuh"],
            ["Mount read-write untuk mempercepat", "merusak bukti"],
            ["Menjalankan antivirus di disk asli", "mengubah bukti"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Write Blocker dari aktivitas normal di daftar itu.", "Satu tulisan bisa merusak bukti."],
          "Satu tulisan bisa merusak bukti. Baris yang ditandai adalah buktinya.",
          "Bukti Write Blocker terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Write Blocker",
          "Tanpa write blocker, apa risikonya?",
          [
            ["Tidak ada risiko", false, "Belum tepat. Verifikasi hash membuktikan keutuhan."],
            ["Sistem bisa menulis metadata dan mengubah bukti, merusak integritas dan nilai hukumnya", true, "Benar. Satu tulisan bisa merusak bukti."],
            ["Disk jadi lebih lambat", false, "Belum tepat. Write blocker adalah pagar."],
          ],
          ["Ingat tujuan Write Blocker pada konteks di atas.", "Satu tulisan bisa merusak bukti."],
          "Sistem bisa menulis metadata dan mengubah bukti, merusak integritas dan nilai hukumnya.",
          "Keputusan Write Blocker diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Write Blocker",
          "Isi keputusan penerapan Write Blocker untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Disk bukti selalu diakses lewat", terima: ["write blocker yang terverifikasi berfungsi"], opsi: ["Write blocker yang terverifikasi berfungsi", "Koneksi langsung", "Komputer karyawan"] },
            { label: "Fungsi write blocker diuji dengan", terima: ["media uji sebelum dipakai pada"], opsi: ["Media uji sebelum dipakai pada bukti", "Tidak perlu diuji", "Disk bukti itu sendiri"] },
          ],
          "Disk bukti selalu diakses lewat: {{0}}; Fungsi write blocker diuji dengan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Verifikasi hash membuktikan keutuhan."],
          "Verifikasi hash membuktikan keutuhan.",
          "Penerapan Write Blocker tercatat sebagai keputusan tim."
        ),
      ],
      "Satu tulisan bisa merusak bukti. Write blocker adalah pagar.",
      ["Satu tulisan bisa merusak bukti", "Write blocker adalah pagar", "Verifikasi hash membuktikan keutuhan"]
    ),
    // Volatility
    sesi(
      "Yang hilang duluan diambil duluan",
      "Laptop masih menyala dan terhubung jaringan. Kamu mengurutkan bukti dari yang paling volatil.",
      "Kamu bisa mengenali bukti Volatility, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Volatility",
          "Tandai baris yang menjadi bukti atau tanda penting Volatility pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Isi RAM dan proses berjalan", "paling volatil"],
            ["Koneksi jaringan aktif dan sesi login", "volatil"],
            ["Berkas di disk", "lebih awet"],
            ["Backup minggu lalu", "paling awet"],
            ["Catatan kertas di meja", "awet"],
          ],
          [0, 1],
          ["Pisahkan tanda Volatility dari aktivitas normal di daftar itu.", "Volatilitas menentukan urutan."],
          "Volatilitas menentukan urutan. Baris yang ditandai adalah buktinya.",
          "Bukti Volatility terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Volatility",
          "Urutan pengumpulan yang benar mengikuti apa?",
          [
            ["Dari paling volatil (RAM, koneksi) ke paling awet (disk, backup) sebelum hilang", true, "Benar. Volatilitas menentukan urutan."],
            ["Dari yang paling mudah", false, "Belum tepat. RAM sebelum disk."],
            ["Disk dulu, RAM belakangan", false, "Belum tepat. Daya mati menghapus bukti hidup."],
          ],
          ["Ingat tujuan Volatility pada konteks di atas.", "Volatilitas menentukan urutan."],
          "Dari paling volatil (RAM, koneksi) ke paling awet (disk, backup) sebelum hilang.",
          "Keputusan Volatility diambil dan dicatat untuk tim."
        ),
        urut(
          "Tantangan: Urutkan pengumpulan bukti",
          "Susun langkah menangani laptop menyala yang diduga membocorkan data. Klik langkah dalam urutan yang benar.",
          ["Dokumentasikan kondisi dan mulai chain of custody", "Tangkap bukti volatil: RAM, proses, koneksi aktif", "Isolasi laptop dari jaringan tanpa mematikan daya", "Buat forensic image lewat write blocker dan verifikasi hash", "Analisis salinan kerja dan susun laporan"],
          ["Mulai dari yang paling mendasar dan aman.", "Daya mati menghapus bukti hidup."],
          "Daya mati menghapus bukti hidup.",
          "Urutan kerja Volatility tersusun dan siap dijalankan."
        ),
      ],
      "Volatilitas menentukan urutan. RAM sebelum disk.",
      ["Volatilitas menentukan urutan", "RAM sebelum disk", "Daya mati menghapus bukti hidup"]
    ),
    // Memory Forensics
    sesi(
      "Membaca isi RAM",
      "Image RAM dari laptop menunjukkan proses asing yang tidak ada berkasnya di disk. Kamu menganalisisnya di lab.",
      "Kamu bisa mengenali bukti Memory Forensics, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Memory Forensics",
          "Tandai baris yang menjadi bukti atau tanda penting Memory Forensics pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Proses berjalan tanpa berkas induk di disk", "fileless malware"],
            ["Koneksi C2 aktif dari proses asing", "komunikasi penyerang"],
            ["Kredensial tersisa di memori proses", "bukti pencurian"],
            ["Dokumen kerja terbuka normal", "aktivitas sah"],
            ["Browser dengan tab berita", "aktivitas sah"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Memory Forensics dari aktivitas normal di daftar itu.", "Fileless hidup di memori."],
          "Fileless hidup di memori. Baris yang ditandai adalah buktinya.",
          "Bukti Memory Forensics terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Memory Forensics",
          "Kenapa memory forensics penting untuk malware fileless?",
          [
            ["RAM lebih besar dari disk", false, "Belum tepat. Proses dan koneksi adalah bukti."],
            ["Disk tidak bisa dianalisis", false, "Belum tepat. Indikator dari RAM menyebar ke hunting."],
            ["Malware yang hanya hidup di RAM tidak meninggalkan berkas; memorilah satu-satunya tempat buktinya", true, "Benar. Fileless hidup di memori."],
          ],
          ["Ingat tujuan Memory Forensics pada konteks di atas.", "Fileless hidup di memori."],
          "Malware yang hanya hidup di RAM tidak meninggalkan berkas; memorilah satu-satunya tempat buktinya.",
          "Keputusan Memory Forensics diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Memory Forensics",
          "Isi keputusan penerapan Memory Forensics untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Temuan proses asing dilanjutkan dengan", terima: ["ekstrak indikator dan cari di"], opsi: ["Format laptop langsung", "Ekstrak indikator dan cari di host lain", "Abaikan karena tanpa berkas"] },
            { label: "Image RAM diperlakukan sebagai", terima: ["bukti dengan chain of custody"], opsi: ["Boleh dibagikan bebas", "Bukti dengan chain of custody yang sama", "Berkas biasa"] },
          ],
          "Temuan proses asing dilanjutkan dengan: {{0}}; Image RAM diperlakukan sebagai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Indikator dari RAM menyebar ke hunting."],
          "Indikator dari RAM menyebar ke hunting.",
          "Penerapan Memory Forensics tercatat sebagai keputusan tim."
        ),
      ],
      "Fileless hidup di memori. Proses dan koneksi adalah bukti.",
      ["Fileless hidup di memori", "Proses dan koneksi adalah bukti", "Indikator dari RAM menyebar ke hunting"]
    ),
    // File Carving
    sesi(
      "Mengangkat berkas terhapus",
      "Dokumen yang diduga dibocorkan sudah dihapus dan recycle bin dikosongkan. Kamu melakukan file carving pada image.",
      "Kamu bisa mengenali bukti File Carving, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: File Carving",
          "Tandai baris yang menjadi bukti atau tanda penting File Carving pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Header berkas PDF ditemukan di ruang tak teralokasi", "sisa berkas terhapus"],
            ["Nama berkas hilang tetapi isi utuh", "carving bekerja dari isi"],
            ["Berkas terfragmentasi sebagian rusak", "keterbatasan carving"],
            ["Berkas aktif di folder dokumen", "bukan carving"],
            ["Shortcut di desktop", "bukan isi berkas"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda File Carving dari aktivitas normal di daftar itu.", "Carving mengangkat dari ruang kosong."],
          "Carving mengangkat dari ruang kosong. Baris yang ditandai adalah buktinya.",
          "Bukti File Carving terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: File Carving",
          "File carving bekerja berdasarkan apa?",
          [
            ["Izin pengguna", false, "Belum tepat. Keterbatasan diakui di laporan."],
            ["Tanda tangan header/footer dan struktur isi berkas di ruang kosong, tanpa bergantung nama atau entri direktori", true, "Benar. Carving mengangkat dari ruang kosong."],
            ["Nama berkas", false, "Belum tepat. Isi, bukan nama."],
          ],
          ["Ingat tujuan File Carving pada konteks di atas.", "Carving mengangkat dari ruang kosong."],
          "Tanda tangan header/footer dan struktur isi berkas di ruang kosong, tanpa bergantung nama atau entri direktori.",
          "Keputusan File Carving diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan File Carving",
          "Isi keputusan penerapan File Carving untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Carving dilakukan pada", terima: ["forensic image, bukan disk asli"], opsi: ["Forensic image, bukan disk asli", "Disk asli langsung", "Komputer karyawan"] },
            { label: "Hasil carving yang rusak sebagian", terima: ["didokumentasikan keterbatasannya di laporan"], opsi: ["Didokumentasikan keterbatasannya di laporan", "Diklaim utuh", "Dibuang tanpa catatan"] },
          ],
          "Carving dilakukan pada: {{0}}; Hasil carving yang rusak sebagian: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Keterbatasan diakui di laporan."],
          "Keterbatasan diakui di laporan.",
          "Penerapan File Carving tercatat sebagai keputusan tim."
        ),
      ],
      "Carving mengangkat dari ruang kosong. Isi, bukan nama.",
      ["Carving mengangkat dari ruang kosong", "Isi, bukan nama", "Keterbatasan diakui di laporan"]
    ),
    // Artifact
    sesi(
      "Jejak kecil yang bercerita",
      "Kamu mengumpulkan artifact Windows untuk membuktikan program apa berjalan dan kapan.",
      "Kamu bisa mengenali bukti Artifact, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Artifact",
          "Tandai baris yang menjadi bukti atau tanda penting Artifact pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Prefetch menunjukkan program asing pernah jalan", "artifact eksekusi"],
            ["Registry Run key menunjuk berkas di AppData", "artifact persistence"],
            ["Riwayat USB menunjukkan flashdisk asing", "artifact perangkat"],
            ["Wallpaper desktop perusahaan", "bukan artifact forensik"],
            ["Ikon aplikasi resmi di taskbar", "normal"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Artifact dari aktivitas normal di daftar itu.", "Artifact kecil menyusun cerita besar."],
          "Artifact kecil menyusun cerita besar. Baris yang ditandai adalah buktinya.",
          "Bukti Artifact terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Artifact",
          "Artifact yang kuat untuk laporan itu seperti apa?",
          [
            ["Beberapa artifact independen yang saling menguatkan cerita yang sama dengan timestamp konsisten", true, "Benar. Artifact kecil menyusun cerita besar."],
            ["Satu jejak tunggal", false, "Belum tepat. Koroborasi antarartifact."],
            ["Dugaan analis", false, "Belum tepat. Timestamp mengikat semuanya."],
          ],
          ["Ingat tujuan Artifact pada konteks di atas.", "Artifact kecil menyusun cerita besar."],
          "Beberapa artifact independen yang saling menguatkan cerita yang sama dengan timestamp konsisten.",
          "Keputusan Artifact diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Artifact",
          "Isi keputusan penerapan Artifact untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Setiap artifact dicatat dengan", terima: ["sumber, waktu, dan maknanya"], opsi: ["Hanya kesimpulan", "Tanpa waktu", "Sumber, waktu, dan maknanya"] },
            { label: "Artifact yang bertentangan", terima: ["diteliti penyebabnya, bukan disembunyikan"], opsi: ["Dihapus dari laporan", "Diabaikan", "Diteliti penyebabnya, bukan disembunyikan"] },
          ],
          "Setiap artifact dicatat dengan: {{0}}; Artifact yang bertentangan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Timestamp mengikat semuanya."],
          "Timestamp mengikat semuanya.",
          "Penerapan Artifact tercatat sebagai keputusan tim."
        ),
      ],
      "Artifact kecil menyusun cerita besar. Koroborasi antarartifact.",
      ["Artifact kecil menyusun cerita besar", "Koroborasi antarartifact", "Timestamp mengikat semuanya"]
    ),
    // Hash Verification
    sesi(
      "Hash membuktikan tidak berubah",
      "Kamu memverifikasi hash forensic image sebelum dan sesudah analisis untuk laporan.",
      "Kamu bisa mengenali bukti Hash Verification, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Hash Verification",
          "Tandai baris yang menjadi bukti atau tanda penting Hash Verification pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["SHA-256 image cocok dengan catatan awal", "integritas terbukti"],
            ["Hash disk asli sama sebelum dan sesudah imaging", "asli tak berubah"],
            ["Satu bit berubah membuat hash berbeda total", "sensitivitas hash"],
            ["Nama berkas sama", "bukan bukti integritas"],
            ["Ukuran berkas sama", "belum cukup"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Hash Verification dari aktivitas normal di daftar itu.", "Hash adalah sidik jari data."],
          "Hash adalah sidik jari data. Baris yang ditandai adalah buktinya.",
          "Bukti Hash Verification terpetakan untuk langkah berikutnya."
        ),
        term(
          "Hitung hash image di terminal lab",
          "Di terminal lab, hitung SHA-256 berkas laptop.img memakai sha256sum.",
          "Stasiun forensik lab\nBerkas: laptop.img\nTujuan: hash SHA-256 untuk chain of custody.",
          ["sha256sum\\s+laptop\\.img"],
          ["Perintahnya singkat dan langsung menyasar buktinya.", "Hash SHA-256 laptop.img tampil dan cocok dengan catatan chain of custody."],
          "Cocok berarti tak berubah.",
          "Hasil perintah tampil di workspace dan menguatkan bukti. ",
          [["sha256sum laptop.img", "Perintah itu belum menyasar bukti yang diminta; periksa lagi tugasnya."]]
        ),
        isi(
          "Tantangan: terapkan Hash Verification",
          "Isi keputusan penerapan Hash Verification untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Algoritma hash yang dipakai", terima: ["sha-256 atau lebih kuat"], opsi: ["Tanpa hash", "SHA-256 atau lebih kuat", "CRC32 saja"] },
            { label: "Hash dicatat di", terima: ["chain of custody dan laporan"], opsi: ["Nama berkas saja", "Chain of custody dan laporan forensik", "Ingatan analis"] },
          ],
          "Algoritma hash yang dipakai: {{0}}; Hash dicatat di: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Dicatat sejak awal."],
          "Dicatat sejak awal.",
          "Penerapan Hash Verification tercatat sebagai keputusan tim."
        ),
      ],
      "Hash adalah sidik jari data. Cocok berarti tak berubah.",
      ["Hash adalah sidik jari data", "Cocok berarti tak berubah", "Dicatat sejak awal"]
    ),
  ],
  36: [
    // Static Analysis
    sesi(
      "Memeriksa tanpa menjalankan",
      "Sampel mencurigakan dari email karyawan diperiksa di lab terisolasi tanpa dieksekusi. Kamu melakukan analisis statis aman.",
      "Kamu bisa mengenali bukti Static Analysis, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Static Analysis",
          "Tandai baris yang menjadi bukti atau tanda penting Static Analysis pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Hash berkas dicocokkan ke reputasi dikenal", "identifikasi sampel"],
            ["String menunjukkan domain dan path registry", "petunjuk perilaku"],
            ["Header PE dan import fungsi jaringan terlihat", "kemampuan berkas"],
            ["Menjalankan sampel di laptop kerja", "berbahaya, bukan statis"],
            ["Mengirim sampel ke grup chat umum", "penyebaran berbahaya"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Static Analysis dari aktivitas normal di daftar itu.", "Statis = periksa tanpa menjalankan."],
          "Statis = periksa tanpa menjalankan. Baris yang ditandai adalah buktinya.",
          "Bukti Static Analysis terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Static Analysis",
          "Prinsip keselamatan analisis malware yang benar?",
          [
            ["Hanya di lab terisolasi, sampel tidak dijalankan di sistem produksi dan tidak disebarkan", true, "Benar. Statis = periksa tanpa menjalankan."],
            ["Coba dulu di laptop sendiri", false, "Belum tepat. Lab terisolasi adalah syarat."],
            ["Bagikan agar orang lain memeriksa", false, "Belum tepat. String dan import memberi petunjuk."],
          ],
          ["Ingat tujuan Static Analysis pada konteks di atas.", "Statis = periksa tanpa menjalankan."],
          "Hanya di lab terisolasi, sampel tidak dijalankan di sistem produksi dan tidak disebarkan.",
          "Keputusan Static Analysis diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Static Analysis",
          "Isi keputusan penerapan Static Analysis untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Sampel disimpan", terima: ["terenkripsi di lab terisolasi dengan"], opsi: ["Di folder bersama kantor", "Di email pribadi", "Terenkripsi di lab terisolasi dengan akses terbatas"] },
            { label: "Hasil statis awal dipakai untuk", terima: ["menentukan indikator dan langkah dinamis"], opsi: ["Menyimpulkan tanpa bukti", "Menghapus semua log", "Menentukan indikator dan langkah dinamis yang aman"] },
          ],
          "Sampel disimpan: {{0}}; Hasil statis awal dipakai untuk: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "String dan import memberi petunjuk."],
          "String dan import memberi petunjuk.",
          "Penerapan Static Analysis tercatat sebagai keputusan tim."
        ),
      ],
      "Statis = periksa tanpa menjalankan. Lab terisolasi adalah syarat.",
      ["Statis = periksa tanpa menjalankan", "Lab terisolasi adalah syarat", "String dan import memberi petunjuk"]
    ),
    // Dynamic Analysis
    sesi(
      "Mengamati perilaku di sandbox",
      "Sampel dijalankan hanya di sandbox lab terputus dari jaringan produksi untuk mengamati perilakunya.",
      "Kamu bisa mengenali bukti Dynamic Analysis, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Dynamic Analysis",
          "Tandai baris yang menjadi bukti atau tanda penting Dynamic Analysis pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Sampel membuat scheduled task di sandbox", "perilaku persistence"],
            ["Sampel mencoba koneksi ke domain asing", "perilaku C2"],
            ["Sampel mengubah berkas uji di sandbox", "perilaku enkripsi"],
            ["Sandbox terhubung ke file server produksi", "desain berbahaya"],
            ["Sampel dijalankan di PC kasir", "berbahaya"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Dynamic Analysis dari aktivitas normal di daftar itu.", "Dinamis mengamati perilaku nyata."],
          "Dinamis mengamati perilaku nyata. Baris yang ditandai adalah buktinya.",
          "Bukti Dynamic Analysis terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Dynamic Analysis",
          "Dynamic analysis yang aman mensyaratkan apa?",
          [
            ["Jaringan kantor biasa", false, "Belum tepat. Isolasi dan reset wajib."],
            ["Akun admin domain", false, "Belum tepat. Perilaku jadi indikator deteksi."],
            ["Lingkungan terisolasi yang bisa di-reset, tanpa akses ke produksi atau data asli", true, "Benar. Dinamis mengamati perilaku nyata."],
          ],
          ["Ingat tujuan Dynamic Analysis pada konteks di atas.", "Dinamis mengamati perilaku nyata."],
          "Lingkungan terisolasi yang bisa di-reset, tanpa akses ke produksi atau data asli.",
          "Keputusan Dynamic Analysis diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Dynamic Analysis",
          "Isi keputusan penerapan Dynamic Analysis untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Setelah pengamatan, sandbox", terima: ["di-reset ke snapshot bersih"], opsi: ["Dibiarkan terinfeksi", "Di-reset ke snapshot bersih", "Dipakai kerja lagi"] },
            { label: "Perilaku teramati dicatat sebagai", terima: ["indikator untuk deteksi di produksi"], opsi: ["Tidak dicatat", "Indikator untuk deteksi di produksi", "Rahasia analis"] },
          ],
          "Setelah pengamatan, sandbox: {{0}}; Perilaku teramati dicatat sebagai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Perilaku jadi indikator deteksi."],
          "Perilaku jadi indikator deteksi.",
          "Penerapan Dynamic Analysis tercatat sebagai keputusan tim."
        ),
      ],
      "Dinamis mengamati perilaku nyata. Isolasi dan reset wajib.",
      ["Dinamis mengamati perilaku nyata", "Isolasi dan reset wajib", "Perilaku jadi indikator deteksi"]
    ),
    // Sandbox
    sesi(
      "Kotak pasir yang benar-benar terpisah",
      "Kamu merancang sandbox analisis untuk tim keamanan kampus.",
      "Kamu bisa mengenali bukti Sandbox, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Sandbox",
          "Tandai baris yang menjadi bukti atau tanda penting Sandbox pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Jaringan sandbox terpisah dari produksi", "isolasi jaringan"],
            ["Snapshot bersih untuk reset tiap analisis", "bisa diulang aman"],
            ["Tidak ada data asli atau kredensial nyata", "tanpa umpan berbahaya"],
            ["Sandbox memakai akun domain admin", "risiko lompat ke produksi"],
            ["Folder bersama ke file server", "jembatan berbahaya"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Sandbox dari aktivitas normal di daftar itu.", "Isolasi adalah inti sandbox."],
          "Isolasi adalah inti sandbox. Baris yang ditandai adalah buktinya.",
          "Bukti Sandbox terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Sandbox",
          "Sandbox gagal melindungi bila apa?",
          [
            ["Analisis terlalu lama", false, "Belum tepat. Bagikan indikator, bukan sampel."],
            ["Ada jalur dari sandbox ke produksi: jaringan, kredensial, atau folder bersama", true, "Benar. Isolasi adalah inti sandbox."],
            ["Snapshot terlalu bersih", false, "Belum tepat. Snapshot bersih tiap sesi."],
          ],
          ["Ingat tujuan Sandbox pada konteks di atas.", "Isolasi adalah inti sandbox."],
          "Ada jalur dari sandbox ke produksi: jaringan, kredensial, atau folder bersama.",
          "Keputusan Sandbox diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Sandbox",
          "Isi keputusan penerapan Sandbox untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Akses internet sandbox", terima: ["dikendalikan dan dicatat, atau disimulasikan"], opsi: ["Dikendalikan dan dicatat, atau disimulasikan", "Bebas tanpa catatan", "Lewat jaringan produksi"] },
            { label: "Hasil sandbox dibagikan sebagai", terima: ["laporan indikator, bukan sampelnya"], opsi: ["Laporan indikator, bukan sampelnya", "Sampel ke semua orang", "Tidak dibagikan"] },
          ],
          "Akses internet sandbox: {{0}}; Hasil sandbox dibagikan sebagai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Bagikan indikator, bukan sampel."],
          "Bagikan indikator, bukan sampel.",
          "Penerapan Sandbox tercatat sebagai keputusan tim."
        ),
      ],
      "Isolasi adalah inti sandbox. Snapshot bersih tiap sesi.",
      ["Isolasi adalah inti sandbox", "Snapshot bersih tiap sesi", "Bagikan indikator, bukan sampel"]
    ),
    // Packer
    sesi(
      "Berkas yang menyembunyikan isinya",
      "Sampel terlihat kecil, entropi tinggi, dan string-nya acak. Kamu menduga packer.",
      "Kamu bisa mengenali bukti Packer, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Packer",
          "Tandai baris yang menjadi bukti atau tanda penting Packer pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Entropi seksi sangat tinggi", "isi terkompresi/terenkripsi"],
            ["Import hanya sedikit fungsi pemuat", "ciri packed"],
            ["String bermakna hampir tidak ada", "isi tersembunyi"],
            ["String domain terbaca jelas", "tidak packed"],
            ["Berkas dokumen biasa", "bukan eksekutabel"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Packer dari aktivitas normal di daftar itu.", "Packer menyembunyikan kode asli."],
          "Packer menyembunyikan kode asli. Baris yang ditandai adalah buktinya.",
          "Bukti Packer terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Packer",
          "Packer menyulitkan analisis statis karena?",
          [
            ["Kode asli tersembunyi terkompresi dan baru terbuka di memori saat berjalan", true, "Benar. Packer menyembunyikan kode asli."],
            ["Berkas jadi lebih besar", false, "Belum tepat. Entropi dan import adalah petunjuk."],
            ["Antivirus menyukainya", false, "Belum tepat. Perilaku di sandbox membuka kedok."],
          ],
          ["Ingat tujuan Packer pada konteks di atas.", "Packer menyembunyikan kode asli."],
          "Kode asli tersembunyi terkompresi dan baru terbuka di memori saat berjalan.",
          "Keputusan Packer diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Packer",
          "Isi keputusan penerapan Packer untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Pendekatan aman untuk sampel packed", terima: ["amati perilaku di sandbox lab"], opsi: ["Jalankan di produksi", "Abaikan", "Amati perilaku di sandbox lab terisolasi"] },
            { label: "Entropi tinggi saja", terima: ["petunjuk, bukan vonis malware"], opsi: ["Bukti pasti jahat", "Bukti pasti aman", "Petunjuk, bukan vonis malware"] },
          ],
          "Pendekatan aman untuk sampel packed: {{0}}; Entropi tinggi saja: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Perilaku di sandbox membuka kedok."],
          "Perilaku di sandbox membuka kedok.",
          "Penerapan Packer tercatat sebagai keputusan tim."
        ),
      ],
      "Packer menyembunyikan kode asli. Entropi dan import adalah petunjuk.",
      ["Packer menyembunyikan kode asli", "Entropi dan import adalah petunjuk", "Perilaku di sandbox membuka kedok"]
    ),
    // Persistence
    sesi(
      "Cara malware menetap",
      "Setelah restart, proses asing muncul lagi di host gudang. Kamu mencari mekanisme persistence-nya.",
      "Kamu bisa mengenali bukti Persistence, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Persistence",
          "Tandai baris yang menjadi bukti atau tanda penting Persistence pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Scheduled task dari folder Downloads", "persistence task"],
            ["Registry Run key ke AppData", "persistence registry"],
            ["Service baru bernama mirip layanan resmi", "persistence service"],
            ["Dokumen terbuka di Word", "bukan persistence"],
            ["Shortcut browser di desktop", "bukan persistence"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Persistence dari aktivitas normal di daftar itu.", "Persistence adalah jangkar penyerang."],
          "Persistence adalah jangkar penyerang. Baris yang ditandai adalah buktinya.",
          "Bukti Persistence terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Persistence",
          "Kenapa persistence harus dicabut sebelum host dinyatakan bersih?",
          [
            ["Agar restart lebih cepat", false, "Belum tepat. Banyak lokasi, periksa semua."],
            ["Tidak berpengaruh", false, "Belum tepat. Temuan jadi deteksi."],
            ["Tanpa mencabutnya, malware hidup lagi setiap restart meski berkas utamanya dihapus", true, "Benar. Persistence adalah jangkar penyerang."],
          ],
          ["Ingat tujuan Persistence pada konteks di atas.", "Persistence adalah jangkar penyerang."],
          "Tanpa mencabutnya, malware hidup lagi setiap restart meski berkas utamanya dihapus.",
          "Keputusan Persistence diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Persistence",
          "Isi keputusan penerapan Persistence untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Pemeriksaan persistence mencakup", terima: ["task, run key, service, dan"], opsi: ["Hanya browser", "Task, Run key, service, dan folder startup", "Hanya desktop"] },
            { label: "Temuan persistence diubah menjadi", terima: ["rule deteksi untuk host lain"], opsi: ["Tidak ditindaklanjuti", "Rule deteksi untuk host lain", "Rahasia"] },
          ],
          "Pemeriksaan persistence mencakup: {{0}}; Temuan persistence diubah menjadi: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Temuan jadi deteksi."],
          "Temuan jadi deteksi.",
          "Penerapan Persistence tercatat sebagai keputusan tim."
        ),
      ],
      "Persistence adalah jangkar penyerang. Banyak lokasi, periksa semua.",
      ["Persistence adalah jangkar penyerang", "Banyak lokasi, periksa semua", "Temuan jadi deteksi"]
    ),
    // C2
    sesi(
      "Denyut ke server penyerang",
      "Host gudang mengirim paket kecil tiap 60 detik ke IP asing. Kamu menilai pola command and control.",
      "Kamu bisa mengenali bukti C2, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: C2",
          "Tandai baris yang menjadi bukti atau tanda penting C2 pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Beacon berkala dengan interval sangat teratur", "pola C2"],
            ["Domain baru berumur sehari, reputasi buruk", "infrastruktur penyerang"],
            ["Paket kecil dua arah tanpa aktivitas pengguna", "komunikasi tersembunyi"],
            ["Streaming video karyawan jam istirahat", "lalu lintas sah"],
            ["Update Windows terjadwal", "lalu lintas sah"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda C2 dari aktivitas normal di daftar itu.", "Beacon teratur adalah denyut C2."],
          "Beacon teratur adalah denyut C2. Baris yang ditandai adalah buktinya.",
          "Bukti C2 terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: C2",
          "Tindakan terhadap C2 yang tepat urutannya?",
          [
            ["Biarkan untuk ditonton berbulan-bulan", false, "Belum tepat. Satu host menunjuk host lain."],
            ["Catat indikator, blokir di tepi, isolasi host, lalu cari host lain yang menghubungi indikator sama", true, "Benar. Beacon teratur adalah denyut C2."],
            ["Blokir tanpa mencatat, selesai", false, "Belum tepat. Blokir dan hunting bersamaan."],
          ],
          ["Ingat tujuan C2 pada konteks di atas.", "Beacon teratur adalah denyut C2."],
          "Catat indikator, blokir di tepi, isolasi host, lalu cari host lain yang menghubungi indikator sama.",
          "Keputusan C2 diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan C2",
          "Isi keputusan penerapan C2 untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Indikator C2 disebarkan ke", terima: ["firewall, dns, dan hunting host"], opsi: ["Firewall, DNS, dan hunting host lain", "Hanya catatan pribadi", "Tidak disebarkan"] },
            { label: "Host yang ber-beacon", terima: ["diisolasi untuk analisis forensik"], opsi: ["Diisolasi untuk analisis forensik", "Dibiarkan bekerja", "Dimatikan tanpa catatan"] },
          ],
          "Indikator C2 disebarkan ke: {{0}}; Host yang ber-beacon: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Satu host menunjuk host lain."],
          "Satu host menunjuk host lain.",
          "Penerapan C2 tercatat sebagai keputusan tim."
        ),
      ],
      "Beacon teratur adalah denyut C2. Blokir dan hunting bersamaan.",
      ["Beacon teratur adalah denyut C2", "Blokir dan hunting bersamaan", "Satu host menunjuk host lain"]
    ),
    // IOC
    sesi(
      "Indikator yang bisa diburu",
      "Dari analisis sampel, kamu menyusun IOC untuk diburu di seluruh perusahaan.",
      "Kamu bisa mengenali bukti IOC, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: IOC",
          "Tandai baris yang menjadi bukti atau tanda penting IOC pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Hash SHA-256 sampel", "IOC berkas"],
            ["Domain dan IP C2", "IOC jaringan"],
            ["Path scheduled task persistence", "IOC host"],
            ["Nama karyawan penerima email", "bukan IOC teknis"],
            ["Warna ikon berkas", "bukan IOC"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda IOC dari aktivitas normal di daftar itu.", "IOC untuk diburu, bukan dikoleksi."],
          "IOC untuk diburu, bukan dikoleksi. Baris yang ditandai adalah buktinya.",
          "Bukti IOC terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: IOC",
          "IOC yang baik itu seperti apa?",
          [
            ["Spesifik, terverifikasi dari analisis, dan disertai konteks serta masa berlaku", true, "Benar. IOC untuk diburu, bukan dikoleksi."],
            ["Sebanyak mungkin tanpa verifikasi", false, "Belum tepat. Konteks dan masa berlaku penting."],
            ["Hanya hash saja selamanya", false, "Belum tepat. Hash mudah berubah, perilaku lebih awet."],
          ],
          ["Ingat tujuan IOC pada konteks di atas.", "IOC untuk diburu, bukan dikoleksi."],
          "Spesifik, terverifikasi dari analisis, dan disertai konteks serta masa berlaku.",
          "Keputusan IOC diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan IOC",
          "Isi keputusan penerapan IOC untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "IOC diburu di", terima: ["log historis dan host saat"], opsi: ["Hanya hari ini", "Tidak diburu", "Log historis dan host saat ini"] },
            { label: "IOC lama yang sudah tidak relevan", terima: ["ditinjau dan diberi kedaluwarsa"], opsi: ["Dibiarkan memblokir selamanya", "Dihapus tanpa catatan", "Ditinjau dan diberi kedaluwarsa"] },
          ],
          "IOC diburu di: {{0}}; IOC lama yang sudah tidak relevan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Hash mudah berubah, perilaku lebih awet."],
          "Hash mudah berubah, perilaku lebih awet.",
          "Penerapan IOC tercatat sebagai keputusan tim."
        ),
      ],
      "IOC untuk diburu, bukan dikoleksi. Konteks dan masa berlaku penting.",
      ["IOC untuk diburu, bukan dikoleksi", "Konteks dan masa berlaku penting", "Hash mudah berubah, perilaku lebih awet"]
    ),
    // YARA
    sesi(
      "Rule YARA untuk berburu sampel",
      "Kamu menulis rule YARA sederhana dari string khas sampel untuk memindai berkas di lab.",
      "Kamu bisa mengenali bukti YARA, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: YARA",
          "Tandai baris yang menjadi bukti atau tanda penting YARA pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["String domain C2 khas dalam sampel", "ciri unik"],
            ["Nama mutex khas yang dibuat sampel", "ciri unik"],
            ["Kombinasi dua string lebih spesifik", "mengurangi false positive"],
            ["String 'the' yang ada di semua berkas", "terlalu umum"],
            ["Ukuran berkas saja", "terlalu umum"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda YARA dari aktivitas normal di daftar itu.", "YARA berburu keluarga, bukan satu berkas."],
          "YARA berburu keluarga, bukan satu berkas. Baris yang ditandai adalah buktinya.",
          "Bukti YARA terpetakan untuk langkah berikutnya."
        ),
        kode(
          "Tulis rule YARA di lab",
          "Lengkapi rule YARA: dua string khas sampel dan kondisi keduanya harus ada.",
          "yara",
          "rule Sampel_Gudang {\n  strings:\n    $a = \"c2-contoh-aman.example\"\n    // TODO: string kedua\n  condition:\n    // TODO: kondisi\n}\n",
          [["string mutex", "\\$b\\s*=.*mutex"], ["kondisi keduanya", "condition:[\\s\\S]*\\$a\\s+and\\s+\\$b"]],
          "rule Sampel_Gudang {\n  strings:\n    $a = \"c2-contoh-aman.example\"\n    $b = \"mutex_gudang_07\"\n  condition:\n    $a and $b\n}\n",
          ["Lengkapi bagian TODO mengikuti pola YARA yang dibahas.", "Uji positif dan negatif."],
          "Uji positif dan negatif.",
          "Rule selesai dan lulus pemeriksaan workspace."
        ),
        isi(
          "Tantangan: terapkan YARA",
          "Isi keputusan penerapan YARA untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Rule diuji terhadap", terima: ["sampel positif dan berkas bersih"], opsi: ["Hanya sampel positif", "Sampel positif dan berkas bersih", "Tidak diuji"] },
            { label: "Kondisi rule memakai", terima: ["kombinasi string khas sampel"], opsi: ["Tanpa kondisi", "Kombinasi string khas sampel", "Satu kata umum"] },
          ],
          "Rule diuji terhadap: {{0}}; Kondisi rule memakai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "String khas adalah kuncinya."],
          "String khas adalah kuncinya.",
          "Penerapan YARA tercatat sebagai keputusan tim."
        ),
      ],
      "YARA berburu keluarga, bukan satu berkas. Uji positif dan negatif.",
      ["YARA berburu keluarga, bukan satu berkas", "Uji positif dan negatif", "String khas adalah kuncinya"]
    ),
  ],
}
