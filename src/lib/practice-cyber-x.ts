import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, urut } from "./practice-build"

/* Praktik Keamanan Siber course 47-48 (16 lesson): Privacy & Data Protection dan Secure Software Development.
   Pentest dan CTF hanya lab legal berizin dan target simulasi:
   fokus metodologi, scope, bukti, dan remediasi. */

export const PRACTICE_CYBER_X: Record<number, PracticeSession[]> = {
  47: [
    // Personal Data
    sesi(
      "Data pribadi itu apa saja",
      "Toko online mengumpulkan nama, nomor HP, alamat, riwayat belanja, dan lokasi pelanggan.",
      "Kamu bisa mengenali bukti Personal Data, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Personal Data",
          "Tandai baris yang menjadi bukti atau tanda penting Personal Data pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Nomor HP dan alamat rumah pelanggan", "data pribadi"],
            ["Riwayat belanja yang terhubung ke akun", "data pribadi"],
            ["Jumlah total penjualan agregat tanpa identitas", "bukan pribadi"],
            ["Data kesehatan dan biometrik karyawan", "data spesifik sensitif"],
            ["Nama menu di katalog toko", "bukan pribadi"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Personal Data dari aktivitas normal di daftar itu.", "Data pribadi lebih luas dari KTP."],
          "Data pribadi lebih luas dari KTP. Baris yang ditandai adalah buktinya.",
          "Bukti Personal Data terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Personal Data",
          "Data pribadi adalah data yang bagaimana?",
          [
            ["Data yang mengidentifikasi atau bisa mengidentifikasi seseorang", true, "Benar. Data pribadi lebih luas dari KTP."],
            ["Hanya nomor KTP saja", false, "Belum tepat. Data spesifik butuh perlindungan ekstra."],
            ["Semua data di komputer perusahaan", false, "Belum tepat. Data spesifik butuh perlindungan ekstra."],
          ],
          ["Ingat tujuan Personal Data pada konteks di atas.", "Data pribadi lebih luas dari KTP."],
          "Data yang mengidentifikasi atau bisa mengidentifikasi seseorang.",
          "Keputusan Personal Data diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Personal Data",
          "Isi keputusan penerapan Personal Data untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Data spesifik seperti kesehatan dan biometrik", terima: ["Perlindungan dan persetujuan lebih ketat"], opsi: ["Boleh disebar bebas", "Tidak diatur UU PDP", "Perlindungan dan persetujuan lebih ketat"] },
            { label: "UU PDP Indonesia mengatur", terima: ["Hak subjek data dan kewajiban pengendali data"], opsi: ["Hanya perusahaan asing", "Hanya data kertas", "Hak subjek data dan kewajiban pengendali data"] },
          ],
          "Data spesifik seperti kesehatan dan biometrik: {0}; UU PDP Indonesia mengatur: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "UU PDP memberi hak ke subjek data."],
          "UU PDP memberi hak ke subjek data.",
          "Penerapan Personal Data tercatat sebagai keputusan tim."
        ),
      ],
      "Data pribadi lebih luas dari KTP. Data spesifik butuh perlindungan ekstra.",
      ["Data pribadi lebih luas dari KTP", "Data spesifik butuh perlindungan ekstra", "UU PDP memberi hak ke subjek data"]
    ),
    // Minimization
    sesi(
      "Minimisasi: jangan rakus data",
      "Formulir pendaftaran lomba lari meminta nomor KTP, agama, dan golongan darah semua peserta.",
      "Kamu bisa mengenali bukti Minimization, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Minimization",
          "Tandai baris yang menjadi bukti atau tanda penting Minimization pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Nama dan kontak untuk keperluan lomba", "perlu"],
            ["Agama peserta lomba lari", "tidak perlu"],
            ["Kondisi kesehatan relevan untuk keselamatan lomba", "perlu terbatas"],
            ["Nomor KTP semua peserta tanpa alasan", "berlebihan"],
            ["Ukuran kaus peserta", "perlu"],
          ],
          [0, 2, 4],
          ["Pisahkan tanda Minimization dari aktivitas normal di daftar itu.", "Data yang tidak dikumpulkan tidak bisa bocor."],
          "Data yang tidak dikumpulkan tidak bisa bocor. Baris yang ditandai adalah buktinya.",
          "Bukti Minimization terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Minimization",
          "Minimisasi data berarti apa?",
          [
            ["Kumpulkan semua, siapa tahu berguna", false, "Belum tepat. Keperluan menentukan data yang sah."],
            ["Tidak mengumpulkan data apa pun selamanya", false, "Belum tepat. Keperluan menentukan data yang sah."],
            ["Kumpulkan hanya data yang benar-benar perlu untuk tujuan", true, "Benar. Data yang tidak dikumpulkan tidak bisa bocor."],
          ],
          ["Ingat tujuan Minimization pada konteks di atas.", "Data yang tidak dikumpulkan tidak bisa bocor."],
          "Kumpulkan hanya data yang benar-benar perlu untuk tujuan.",
          "Keputusan Minimization diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Minimization",
          "Isi keputusan penerapan Minimization untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Data berlebih yang terlanjur terkumpul", terima: ["Dihapus atau dianonimkan sesuai kebijakan"], opsi: ["Dijual ke pihak lain", "Dihapus atau dianonimkan sesuai kebijakan", "Disimpan selamanya diam-diam"] },
            { label: "Formulir yang minim data membuat", terima: ["Risiko bocor lebih kecil dan kepercayaan naik"], opsi: ["Peserta bingung", "Risiko bocor lebih kecil dan kepercayaan naik", "Lomba tidak bisa berjalan"] },
          ],
          "Data berlebih yang terlanjur terkumpul: {0}; Formulir yang minim data membuat: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Rakus data menambah risiko tanpa manfaat."],
          "Rakus data menambah risiko tanpa manfaat.",
          "Penerapan Minimization tercatat sebagai keputusan tim."
        ),
      ],
      "Data yang tidak dikumpulkan tidak bisa bocor. Keperluan menentukan data yang sah.",
      ["Data yang tidak dikumpulkan tidak bisa bocor", "Keperluan menentukan data yang sah", "Rakus data menambah risiko tanpa manfaat"]
    ),
    // Purpose Limitation
    sesi(
      "Batas tujuan penggunaan",
      "Data pelanggan untuk pengiriman paket tiba-tiba dipakai tim untuk kampanye politik.",
      "Kamu bisa mengenali bukti Purpose Limitation, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Purpose Limitation",
          "Tandai baris yang menjadi bukti atau tanda penting Purpose Limitation pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Alamat dipakai mengirim pesanan pelanggan", "sesuai tujuan"],
            ["Nomor HP dipakai kampanye di luar persetujuan", "melanggar tujuan"],
            ["Data dipakai analitik layanan yang disetujui", "sesuai tujuan"],
            ["Data dijual ke broker tanpa izin", "melanggar"],
            ["Pelanggan diberi tahu tujuan pengumpulan", "transparansi"],
          ],
          [0, 1, 2, 3, 4],
          ["Pisahkan tanda Purpose Limitation dari aktivitas normal di daftar itu.", "Data terikat pada tujuan awalnya."],
          "Data terikat pada tujuan awalnya. Baris yang ditandai adalah buktinya.",
          "Bukti Purpose Limitation terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Purpose Limitation",
          "Batas tujuan melarang apa?",
          [
            ["Menghapus data setelah tujuan selesai", false, "Belum tepat. Tujuan baru butuh dasar baru."],
            ["Memakai data untuk tujuan lain di luar yang disetujui subjek data", true, "Benar. Data terikat pada tujuan awalnya."],
            ["Memakai data sesuai janji awal", false, "Belum tepat. Tujuan baru butuh dasar baru."],
          ],
          ["Ingat tujuan Purpose Limitation pada konteks di atas.", "Data terikat pada tujuan awalnya."],
          "Memakai data untuk tujuan lain di luar yang disetujui subjek data.",
          "Keputusan Purpose Limitation diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Purpose Limitation",
          "Isi keputusan penerapan Purpose Limitation untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Tujuan baru yang sah membutuhkan", terima: ["Persetujuan atau dasar hukum baru yang jelas"], opsi: ["Persetujuan atau dasar hukum baru yang jelas", "Keputusan sepihak tim pemasaran", "Tidak perlu apa-apa"] },
            { label: "Persetujuan yang sah bersifat", terima: ["Spesifik, jelas, dan bisa ditarik kembali"], opsi: ["Spesifik, jelas, dan bisa ditarik kembali", "Sekali untuk semua tujuan selamanya", "Tersembunyi di syarat panjang"] },
          ],
          "Tujuan baru yang sah membutuhkan: {0}; Persetujuan yang sah bersifat: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Persetujuan harus spesifik dan bisa ditarik."],
          "Persetujuan harus spesifik dan bisa ditarik.",
          "Penerapan Purpose Limitation tercatat sebagai keputusan tim."
        ),
      ],
      "Data terikat pada tujuan awalnya. Tujuan baru butuh dasar baru.",
      ["Data terikat pada tujuan awalnya", "Tujuan baru butuh dasar baru", "Persetujuan harus spesifik dan bisa ditarik"]
    ),
    // Classification
    sesi(
      "Klasifikasi data perusahaan",
      "Semua berkas perusahaan diperlakukan sama: daftar harga publik dan database gaji di folder yang sama.",
      "Kamu bisa mengenali bukti Classification, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Classification",
          "Tandai baris yang menjadi bukti atau tanda penting Classification pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Database gaji karyawan", "rahasia"],
            ["Daftar harga yang dipublikasikan", "publik"],
            ["Rencana merger belum diumumkan", "rahasia"],
            ["Brosur produk untuk pelanggan", "publik"],
            ["Kredensial server produksi", "sangat rahasia"],
          ],
          [0, 2, 4],
          ["Pisahkan tanda Classification dari aktivitas normal di daftar itu.", "Tidak semua data sama sensitifnya."],
          "Tidak semua data sama sensitifnya. Baris yang ditandai adalah buktinya.",
          "Bukti Classification terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Classification",
          "Klasifikasi data berguna untuk apa?",
          [
            ["Menentukan perlindungan sesuai tingkat sensitivitas tiap data", true, "Benar. Tidak semua data sama sensitifnya."],
            ["Membuat folder terlihat rapi saja", false, "Belum tepat. Klasifikasi menentukan kontrol."],
            ["Menghindari backup", false, "Belum tepat. Klasifikasi menentukan kontrol."],
          ],
          ["Ingat tujuan Classification pada konteks di atas.", "Tidak semua data sama sensitifnya."],
          "Menentukan perlindungan sesuai tingkat sensitivitas tiap data.",
          "Keputusan Classification diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Classification",
          "Isi keputusan penerapan Classification untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Data rahasia dilindungi dengan", terima: ["Enkripsi, akses terbatas, dan pencatatan akses"], opsi: ["Folder bersama semua karyawan", "Kata sandi yang sama untuk semua", "Enkripsi, akses terbatas, dan pencatatan akses"] },
            { label: "Karyawan menangani data sesuai", terima: ["Label klasifikasi dan pelatihan yang diterima"], opsi: ["Perasaan masing-masing", "Jabatan tertinggi saja", "Label klasifikasi dan pelatihan yang diterima"] },
          ],
          "Data rahasia dilindungi dengan: {0}; Karyawan menangani data sesuai: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Label tanpa pelatihan tidak bekerja."],
          "Label tanpa pelatihan tidak bekerja.",
          "Penerapan Classification tercatat sebagai keputusan tim."
        ),
      ],
      "Tidak semua data sama sensitifnya. Klasifikasi menentukan kontrol.",
      ["Tidak semua data sama sensitifnya", "Klasifikasi menentukan kontrol", "Label tanpa pelatihan tidak bekerja"]
    ),
    // Pseudonymization
    sesi(
      "Pseudonimisasi mengurangi risiko",
      "Tim analitik rumah sakit ingin meneliti pola penyakit tanpa melihat identitas pasien.",
      "Kamu bisa mengenali bukti Pseudonymization, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Pseudonymization",
          "Tandai baris yang menjadi bukti atau tanda penting Pseudonymization pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Nama diganti kode, kunci pemetaan disimpan terpisah", "pseudonimisasi"],
            ["Analitik berjalan tanpa identitas langsung", "manfaat"],
            ["Data pseudonim tetap bisa dihubungkan kembali dengan kunci", "masih data pribadi"],
            ["Menghapus nama saja lalu menyebut anonim total", "keliru"],
            ["Kunci pemetaan dijaga akses sangat terbatas", "kontrol kunci"],
          ],
          [0, 1, 2, 4],
          ["Pisahkan tanda Pseudonymization dari aktivitas normal di daftar itu.", "Pseudonim mengurangi paparan identitas."],
          "Pseudonim mengurangi paparan identitas. Baris yang ditandai adalah buktinya.",
          "Bukti Pseudonymization terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Pseudonymization",
          "Pseudonimisasi berbeda dari anonimisasi bagaimana?",
          [
            ["Pseudonim menghapus semua data", false, "Belum tepat. Kunci pemetaan adalah titik kritis."],
            ["Anonim masih menyimpan kunci rahasia", false, "Belum tepat. Kunci pemetaan adalah titik kritis."],
            ["Pseudonim masih bisa dihubungkan kembali dengan kunci terpisah, anonim tidak", true, "Benar. Pseudonim mengurangi paparan identitas."],
          ],
          ["Ingat tujuan Pseudonymization pada konteks di atas.", "Pseudonim mengurangi paparan identitas."],
          "Pseudonim masih bisa dihubungkan kembali dengan kunci terpisah, anonim tidak.",
          "Keputusan Pseudonymization diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Pseudonymization",
          "Isi keputusan penerapan Pseudonymization untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Data pseudonim tetap diperlakukan", terima: ["Sebagai data pribadi dengan perlindungan penuh"], opsi: ["Tanpa aturan apa pun", "Sebagai data pribadi dengan perlindungan penuh", "Bebas disebar publik"] },
            { label: "Analitik yang aman memakai", terima: ["Data seminim mungkin dengan identitas tersamar"], opsi: ["Tangkapan layar rekam medis", "Data seminim mungkin dengan identitas tersamar", "Database asli lengkap di laptop analis"] },
          ],
          "Data pseudonim tetap diperlakukan: {0}; Analitik yang aman memakai: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Pseudonim bukan anonim."],
          "Pseudonim bukan anonim.",
          "Penerapan Pseudonymization tercatat sebagai keputusan tim."
        ),
      ],
      "Pseudonim mengurangi paparan identitas. Kunci pemetaan adalah titik kritis.",
      ["Pseudonim mengurangi paparan identitas", "Kunci pemetaan adalah titik kritis", "Pseudonim bukan anonim"]
    ),
    // Data Rights
    sesi(
      "Hak subjek data",
      "Pelanggan meminta salinan datanya dan penghapusan akun dari aplikasi belanja.",
      "Kamu bisa mengenali bukti Data Rights, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Data Rights",
          "Tandai baris yang menjadi bukti atau tanda penting Data Rights pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Hak mengakses data pribadi miliknya", "hak subjek data"],
            ["Hak meminta penghapusan data", "hak subjek data"],
            ["Hak menghapus data orang lain", "bukan haknya"],
            ["Hak menarik persetujuan pemasaran", "hak subjek data"],
            ["Hak mengakses server perusahaan", "bukan haknya"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Data Rights dari aktivitas normal di daftar itu.", "Subjek data punya hak atas datanya."],
          "Subjek data punya hak atas datanya. Baris yang ditandai adalah buktinya.",
          "Bukti Data Rights terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Data Rights",
          "Permintaan hak data pelanggan ditangani bagaimana?",
          [
            ["Dipenuhi tanpa verifikasi ke siapa pun yang meminta", false, "Belum tepat. Verifikasi melindungi dari permintaan palsu."],
            ["Diverifikasi identitasnya lalu dipenuhi dalam batas waktu dan aturan", true, "Benar. Subjek data punya hak atas datanya."],
            ["Diabaikan sampai pelanggan menyerah", false, "Belum tepat. Verifikasi melindungi dari permintaan palsu."],
          ],
          ["Ingat tujuan Data Rights pada konteks di atas.", "Subjek data punya hak atas datanya."],
          "Diverifikasi identitasnya lalu dipenuhi dalam batas waktu dan aturan.",
          "Keputusan Data Rights diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Data Rights",
          "Isi keputusan penerapan Data Rights untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Penghapusan data bisa ditolak bila", terima: ["Ada kewajiban hukum menyimpan, dijelaskan ke subjek data"], opsi: ["Ada kewajiban hukum menyimpan, dijelaskan ke subjek data", "Perusahaan sedang sibuk", "Data masih menguntungkan"] },
            { label: "Jalur permintaan hak data harus", terima: ["Jelas, mudah ditemukan, dan tercatat prosesnya"], opsi: ["Jelas, mudah ditemukan, dan tercatat prosesnya", "Tersembunyi dan berbelit", "Hanya lewat surat fisik ke luar negeri"] },
          ],
          "Penghapusan data bisa ditolak bila: {0}; Jalur permintaan hak data harus: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Penolakan harus beralasan hukum."],
          "Penolakan harus beralasan hukum.",
          "Penerapan Data Rights tercatat sebagai keputusan tim."
        ),
      ],
      "Subjek data punya hak atas datanya. Verifikasi melindungi dari permintaan palsu.",
      ["Subjek data punya hak atas datanya", "Verifikasi melindungi dari permintaan palsu", "Penolakan harus beralasan hukum"]
    ),
    // Privacy by Design
    sesi(
      "Privasi sejak desain",
      "Fitur lokasi aplikasi ojek dirancang: lokasi hanya saat perjalanan, bukan sepanjang hari.",
      "Kamu bisa mengenali bukti Privacy by Design, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Privacy by Design",
          "Tandai baris yang menjadi bukti atau tanda penting Privacy by Design pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Lokasi dikumpulkan hanya saat layanan berjalan", "privacy by design"],
            ["Pengaturan bawaan paling privat", "privacy by design"],
            ["Privasi ditambahkan setelah aplikasi rilis", "terlambat"],
            ["Penilaian dampak privasi sebelum fitur besar", "privacy by design"],
            ["Semua data dikumpulkan dulu, urusan privasi nanti", "melanggar"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Privacy by Design dari aktivitas normal di daftar itu.", "Privasi dirancang, bukan ditambal."],
          "Privasi dirancang, bukan ditambal. Baris yang ditandai adalah buktinya.",
          "Bukti Privacy by Design terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Privacy by Design",
          "Privacy by design berarti apa?",
          [
            ["Perlindungan privasi dibangun sejak perancangan, bukan tambalan akhir", true, "Benar. Privasi dirancang, bukan ditambal."],
            ["Kebijakan privasi ditulis panjang", false, "Belum tepat. Bawaan paling privat melindungi semua."],
            ["Fitur privasi dijual sebagai tambahan berbayar", false, "Belum tepat. Bawaan paling privat melindungi semua."],
          ],
          ["Ingat tujuan Privacy by Design pada konteks di atas.", "Privasi dirancang, bukan ditambal."],
          "Perlindungan privasi dibangun sejak perancangan, bukan tambalan akhir.",
          "Keputusan Privacy by Design diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Privacy by Design",
          "Isi keputusan penerapan Privacy by Design untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Pengaturan bawaan yang benar", terima: ["Paling melindungi privasi tanpa pengguna harus mencari"], opsi: ["Paling terbuka agar data banyak", "Berubah diam-diam tiap pembaruan", "Paling melindungi privasi tanpa pengguna harus mencari"] },
            { label: "Penilaian dampak privasi dilakukan", terima: ["Sebelum pengolahan berisiko tinggi dimulai"], opsi: ["Setelah kebocoran terjadi", "Tidak pernah", "Sebelum pengolahan berisiko tinggi dimulai"] },
          ],
          "Pengaturan bawaan yang benar: {0}; Penilaian dampak privasi dilakukan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Dampak dinilai sebelum risiko berjalan."],
          "Dampak dinilai sebelum risiko berjalan.",
          "Penerapan Privacy by Design tercatat sebagai keputusan tim."
        ),
      ],
      "Privasi dirancang, bukan ditambal. Bawaan paling privat melindungi semua.",
      ["Privasi dirancang, bukan ditambal", "Bawaan paling privat melindungi semua", "Dampak dinilai sebelum risiko berjalan"]
    ),
    // Breach Notification
    sesi(
      "Notifikasi kebocoran data",
      "Database pelanggan bocor dan beredar. Manajemen ingin diam saja agar tidak panik.",
      "Kamu bisa mengenali bukti Breach Notification, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Breach Notification",
          "Tandai baris yang menjadi bukti atau tanda penting Breach Notification pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Kebocoran data pribadi terkonfirmasi", "wajib dinilai lapor"],
            ["Subjek data berisiko penipuan lanjutan", "dampak nyata"],
            ["Diam agar reputasi aman", "melanggar kewajiban"],
            ["Notifikasi ke otoritas sesuai UU PDP", "kewajiban"],
            ["Panduan langkah aman untuk pelanggan", "tanggung jawab"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda Breach Notification dari aktivitas normal di daftar itu.", "Kebocoran wajib ditangani terbuka sesuai aturan."],
          "Kebocoran wajib ditangani terbuka sesuai aturan. Baris yang ditandai adalah buktinya.",
          "Bukti Breach Notification terpetakan untuk langkah berikutnya."
        ),
        urut(
          "Urutkan proses: Breach Notification",
          "Kebocoran data pribadi ditangani bagaimana?",
          [
            "Tahan kebocoran dan amankan bukti",
            "Nilai data dan subjek yang terdampak",
            "Beritahu otoritas sesuai kewajiban UU PDP",
            "Beritahu subjek data dengan panduan perlindungan",
            "Perbaiki akar masalah dan catat pelajaran",
          ],
          ["Mulai dari langkah yang membuat langkah berikutnya aman dan sah.", "Subjek data berhak tahu risikonya."],
          "Subjek data berhak tahu risikonya. Urutan ini menjaga bukti dan izin tetap utuh.",
          "Urutan Breach Notification tersusun dan siap dijalankan."
        ),
        isi(
          "Tantangan: terapkan Breach Notification",
          "Isi keputusan penerapan Breach Notification untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Isi notifikasi yang berguna", terima: ["Data apa yang bocor, dampaknya, dan langkah perlindungan pelanggan"], opsi: ["Menyalahkan pelanggan", "Data apa yang bocor, dampaknya, dan langkah perlindungan pelanggan", "Permintaan maaf tanpa informasi"] },
            { label: "Persiapan sebelum bocor meliputi", terima: ["Playbook respons dan kontak otoritas yang jelas"], opsi: ["Hanya berharap tidak bocor", "Playbook respons dan kontak otoritas yang jelas", "Tidak ada persiapan"] },
          ],
          "Isi notifikasi yang berguna: {0}; Persiapan sebelum bocor meliputi: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Playbook disiapkan sebelum kejadian."],
          "Playbook disiapkan sebelum kejadian.",
          "Penerapan Breach Notification tercatat sebagai keputusan tim."
        ),
      ],
      "Kebocoran wajib ditangani terbuka sesuai aturan. Subjek data berhak tahu risikonya.",
      ["Kebocoran wajib ditangani terbuka sesuai aturan", "Subjek data berhak tahu risikonya", "Playbook disiapkan sebelum kejadian"]
    ),
  ],
  48: [
    // Secure SDLC
    sesi(
      "Keamanan di setiap tahap SDLC",
      "Tim hanya menguji keamanan seminggu sebelum rilis besar dan menemukan masalah desain mendasar.",
      "Kamu bisa mengenali bukti Secure SDLC, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Secure SDLC",
          "Tandai baris yang menjadi bukti atau tanda penting Secure SDLC pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Requirement keamanan saat perencanaan fitur", "SDLC aman"],
            ["Threat modeling saat desain", "SDLC aman"],
            ["Uji keamanan hanya di akhir proyek", "terlambat"],
            ["Test keamanan di pipeline tiap perubahan", "SDLC aman"],
            ["Respons laporan kerentanan setelah rilis", "SDLC aman"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda Secure SDLC dari aktivitas normal di daftar itu.", "Keamanan menyatu di seluruh SDLC."],
          "Keamanan menyatu di seluruh SDLC. Baris yang ditandai adalah buktinya.",
          "Bukti Secure SDLC terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Secure SDLC",
          "Secure SDLC menempatkan keamanan di mana?",
          [
            ["Di setiap tahap: rencana, desain, bangun, uji, rilis, dan operasi", true, "Benar. Keamanan menyatu di seluruh SDLC."],
            ["Hanya sebelum rilis", false, "Belum tepat. Dini lebih murah daripada akhir."],
            ["Hanya setelah insiden", false, "Belum tepat. Dini lebih murah daripada akhir."],
          ],
          ["Ingat tujuan Secure SDLC pada konteks di atas.", "Keamanan menyatu di seluruh SDLC."],
          "Di setiap tahap: rencana, desain, bangun, uji, rilis, dan operasi.",
          "Keputusan Secure SDLC diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Secure SDLC",
          "Isi keputusan penerapan Secure SDLC untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Masalah desain ditemukan saat desain", terima: ["Murah diperbaiki sebelum kode terlanjur banyak"], opsi: ["Sama mahalnya kapan pun", "Tidak perlu diperbaiki", "Murah diperbaiki sebelum kode terlanjur banyak"] },
            { label: "Keamanan sebagai gerbang akhir saja membuat", terima: ["Rilis tertunda dan perbaikan mahal"], opsi: ["Tim lebih cepat selalu", "Celah hilang sendiri", "Rilis tertunda dan perbaikan mahal"] },
          ],
          "Masalah desain ditemukan saat desain: {0}; Keamanan sebagai gerbang akhir saja membuat: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Operasi setelah rilis bagian dari SDLC."],
          "Operasi setelah rilis bagian dari SDLC.",
          "Penerapan Secure SDLC tercatat sebagai keputusan tim."
        ),
      ],
      "Keamanan menyatu di seluruh SDLC. Dini lebih murah daripada akhir.",
      ["Keamanan menyatu di seluruh SDLC", "Dini lebih murah daripada akhir", "Operasi setelah rilis bagian dari SDLC"]
    ),
    // Security Champion
    sesi(
      "Security champion di tim produk",
      "Tim keamanan pusat kewalahan meninjau 20 tim produk. Satu pengembang tiap tim dilatih jadi champion.",
      "Kamu bisa mengenali bukti Security Champion, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Security Champion",
          "Tandai baris yang menjadi bukti atau tanda penting Security Champion pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Champion jadi kontak keamanan pertama timnya", "peran champion"],
            ["Champion dilatih threat modeling dan review", "bekal champion"],
            ["Champion menggantikan seluruh tim keamanan", "keliru"],
            ["Champion menyebarkan praktik aman ke rekan", "peran champion"],
            ["Champion diberi waktu khusus, bukan sambilan tanpa jam", "dukungan nyata"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda Security Champion dari aktivitas normal di daftar itu.", "Champion menyebarkan keamanan ke tim."],
          "Champion menyebarkan keamanan ke tim. Baris yang ditandai adalah buktinya.",
          "Bukti Security Champion terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Security Champion",
          "Security champion berfungsi sebagai apa?",
          [
            ["Polisi yang menghukum pengembang", false, "Belum tepat. Peran butuh waktu dan pelatihan."],
            ["Satu-satunya orang yang peduli keamanan", false, "Belum tepat. Peran butuh waktu dan pelatihan."],
            ["Penghubung dan penggerak praktik aman di dalam tim produk", true, "Benar. Champion menyebarkan keamanan ke tim."],
          ],
          ["Ingat tujuan Security Champion pada konteks di atas.", "Champion menyebarkan keamanan ke tim."],
          "Penghubung dan penggerak praktik aman di dalam tim produk.",
          "Keputusan Security Champion diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Security Champion",
          "Isi keputusan penerapan Security Champion untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Champion yang efektif butuh", terima: ["Pelatihan, waktu, dan dukungan manajemen"], opsi: ["Beban tambahan tanpa pengurangan kerja", "Pelatihan, waktu, dan dukungan manajemen", "Hanya gelar tanpa wewenang"] },
            { label: "Tim keamanan pusat tetap berperan", terima: ["Standar, alat, dan pendampingan kasus sulit"], opsi: ["Meninjau semua baris kode sendiri", "Standar, alat, dan pendampingan kasus sulit", "Menghilang setelah champion ada"] },
          ],
          "Champion yang efektif butuh: {0}; Tim keamanan pusat tetap berperan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Pusat dan champion saling melengkapi."],
          "Pusat dan champion saling melengkapi.",
          "Penerapan Security Champion tercatat sebagai keputusan tim."
        ),
      ],
      "Champion menyebarkan keamanan ke tim. Peran butuh waktu dan pelatihan.",
      ["Champion menyebarkan keamanan ke tim", "Peran butuh waktu dan pelatihan", "Pusat dan champion saling melengkapi"]
    ),
    // Design Review
    sesi(
      "Review desain sebelum kode",
      "Fitur pembayaran baru langsung dikodekan tanpa review aliran data dan batas kepercayaan.",
      "Kamu bisa mengenali bukti Design Review, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Design Review",
          "Tandai baris yang menjadi bukti atau tanda penting Design Review pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Diagram aliran data fitur pembayaran", "bahan review"],
            ["Batas kepercayaan antara aplikasi dan bank", "titik rawan"],
            ["Warna tombol bayar", "bukan keamanan"],
            ["Abuse case manipulasi nominal", "bahan review"],
            ["Review setelah kode selesai setahun", "terlambat"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Design Review dari aktivitas normal di daftar itu.", "Desain ditinjau sebelum dibangun."],
          "Desain ditinjau sebelum dibangun. Baris yang ditandai adalah buktinya.",
          "Bukti Design Review terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Design Review",
          "Review desain keamanan memeriksa apa?",
          [
            ["Nama variabel pengembang", false, "Belum tepat. Batas kepercayaan adalah titik rawan."],
            ["Aliran data, batas kepercayaan, dan ancaman sebelum kode ditulis", true, "Benar. Desain ditinjau sebelum dibangun."],
            ["Gaya penulisan kode saja", false, "Belum tepat. Batas kepercayaan adalah titik rawan."],
          ],
          ["Ingat tujuan Design Review pada konteks di atas.", "Desain ditinjau sebelum dibangun."],
          "Aliran data, batas kepercayaan, dan ancaman sebelum kode ditulis.",
          "Keputusan Design Review diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Design Review",
          "Isi keputusan penerapan Design Review untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Temuan review desain menjadi", terima: ["Requirement dan test keamanan fitur"], opsi: ["Requirement dan test keamanan fitur", "Catatan yang dilupakan", "Alasan membatalkan fitur selalu"] },
            { label: "Desain berubah besar di tengah jalan", terima: ["Review ulang bagian yang berubah"], opsi: ["Review ulang bagian yang berubah", "Tidak perlu dilihat lagi", "Dirahasiakan dari keamanan"] },
          ],
          "Temuan review desain menjadi: {0}; Desain berubah besar di tengah jalan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Temuan desain jadi test."],
          "Temuan desain jadi test.",
          "Penerapan Design Review tercatat sebagai keputusan tim."
        ),
      ],
      "Desain ditinjau sebelum dibangun. Batas kepercayaan adalah titik rawan.",
      ["Desain ditinjau sebelum dibangun", "Batas kepercayaan adalah titik rawan", "Temuan desain jadi test"]
    ),
    // Definition of Done
    sesi(
      "Definition of done yang aman",
      "Fitur dinyatakan selesai padahal test otorisasi belum ada dan secret tertanam di kode.",
      "Kamu bisa mengenali bukti Definition of Done, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Definition of Done",
          "Tandai baris yang menjadi bukti atau tanda penting Definition of Done pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Test keamanan fitur lulus di pipeline", "selesai aman"],
            ["Tidak ada secret di repositori", "selesai aman"],
            ["Fitur tampil di layar demo", "belum cukup"],
            ["Dokumentasi dan audit log fitur ada", "selesai aman"],
            ["Tiket ditutup karena tenggat", "belum cukup"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Definition of Done dari aktivitas normal di daftar itu.", "Selesai berarti aman, bukan hanya jalan."],
          "Selesai berarti aman, bukan hanya jalan. Baris yang ditandai adalah buktinya.",
          "Bukti Definition of Done terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Definition of Done",
          "Definition of done yang aman mencakup apa?",
          [
            ["Kriteria keamanan yang terpenuhi, bukan hanya fitur berfungsi", true, "Benar. Selesai berarti aman, bukan hanya jalan."],
            ["Fitur terlihat jalan di demo", false, "Belum tepat. Secret di kode adalah insiden kecil."],
            ["Kode sudah digabung ke main", false, "Belum tepat. Secret di kode adalah insiden kecil."],
          ],
          ["Ingat tujuan Definition of Done pada konteks di atas.", "Selesai berarti aman, bukan hanya jalan."],
          "Kriteria keamanan yang terpenuhi, bukan hanya fitur berfungsi.",
          "Keputusan Definition of Done diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Definition of Done",
          "Isi keputusan penerapan Definition of Done untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Secret tertanam di kode ditemukan", terima: ["Dicabut, dirotasi, dan dicegah pemindai secret"], opsi: ["Dibiarkan karena repositori privat", "Diganti namanya saja", "Dicabut, dirotasi, dan dicegah pemindai secret"] },
            { label: "Kriteria selesai disepakati", terima: ["Tim produk, pengembang, dan keamanan bersama"], opsi: ["Satu orang sepihak", "Setelah rilis", "Tim produk, pengembang, dan keamanan bersama"] },
          ],
          "Secret tertanam di kode ditemukan: {0}; Kriteria selesai disepakati: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Kriteria bersama mencegah debat akhir."],
          "Kriteria bersama mencegah debat akhir.",
          "Penerapan Definition of Done tercatat sebagai keputusan tim."
        ),
      ],
      "Selesai berarti aman, bukan hanya jalan. Secret di kode adalah insiden kecil.",
      ["Selesai berarti aman, bukan hanya jalan", "Secret di kode adalah insiden kecil", "Kriteria bersama mencegah debat akhir"]
    ),
    // Release Gate
    sesi(
      "Release gate yang tegas",
      "Pipeline menemukan celah kritis dan secret aktif, tapi rilis tetap dipaksa jalan demi jadwal.",
      "Kamu bisa mengenali bukti Release Gate, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Release Gate",
          "Tandai baris yang menjadi bukti atau tanda penting Release Gate pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Temuan kritis memblokir rilis otomatis", "release gate"],
            ["Pengecualian rilis ditandatangani pemilik risiko", "jalur resmi"],
            ["Gate dimatikan diam-diam", "melanggar"],
            ["Hasil pemindaian tercatat per rilis", "bukti gate"],
            ["Semua temuan rendah memblokir selamanya", "tidak seimbang"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Release Gate dari aktivitas normal di daftar itu.", "Gate tegas untuk yang kritis."],
          "Gate tegas untuk yang kritis. Baris yang ditandai adalah buktinya.",
          "Bukti Release Gate terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Release Gate",
          "Release gate yang sehat bekerja bagaimana?",
          [
            ["Semua rilis selalu lolos", false, "Belum tepat. Pengecualian resmi, bukan jalan pintas."],
            ["Semua temuan memblokir tanpa kecuali", false, "Belum tepat. Pengecualian resmi, bukan jalan pintas."],
            ["Temuan kritis memblokir, pengecualian resmi dan berbatas waktu", true, "Benar. Gate tegas untuk yang kritis."],
          ],
          ["Ingat tujuan Release Gate pada konteks di atas.", "Gate tegas untuk yang kritis."],
          "Temuan kritis memblokir, pengecualian resmi dan berbatas waktu.",
          "Keputusan Release Gate diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Release Gate",
          "Isi keputusan penerapan Release Gate untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Gate yang terlalu bising membuat", terima: ["Tim mengabaikan dan mencari jalan pintas"], opsi: ["Rilis makin aman", "Tim mengabaikan dan mencari jalan pintas", "Keamanan otomatis sempurna"] },
            { label: "Pengecualian gate yang sah", terima: ["Risiko diterima tertulis dengan rencana perbaikan"], opsi: ["Selamanya tanpa tinjauan", "Risiko diterima tertulis dengan rencana perbaikan", "Persetujuan lisan di lorong"] },
          ],
          "Gate yang terlalu bising membuat: {0}; Pengecualian gate yang sah: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Gate bising kehilangan wibawa."],
          "Gate bising kehilangan wibawa.",
          "Penerapan Release Gate tercatat sebagai keputusan tim."
        ),
      ],
      "Gate tegas untuk yang kritis. Pengecualian resmi, bukan jalan pintas.",
      ["Gate tegas untuk yang kritis", "Pengecualian resmi, bukan jalan pintas", "Gate bising kehilangan wibawa"]
    ),
    // Disclosure
    sesi(
      "Disclosure yang bertanggung jawab",
      "Peneliti luar melaporkan celah aplikasi perusahaan lewat email dengan bukti dan tenggat wajar.",
      "Kamu bisa mengenali bukti Disclosure, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Disclosure",
          "Tandai baris yang menjadi bukti atau tanda penting Disclosure pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Laporan diterima dan diverifikasi tim keamanan", "disclosure sehat"],
            ["Peneliti diberi kabar perkembangan perbaikan", "disclosure sehat"],
            ["Peneliti diancam hukum karena melapor", "merusak kepercayaan"],
            ["Kebijakan disclosure dan kontak jelas di situs", "jalur resmi"],
            ["Celah diperbaiki lalu diumumkan seperlunya", "penutup sehat"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda Disclosure dari aktivitas normal di daftar itu.", "Peneliti beritikad baik adalah sekutu."],
          "Peneliti beritikad baik adalah sekutu. Baris yang ditandai adalah buktinya.",
          "Bukti Disclosure terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Disclosure",
          "Laporan kerentanan dari luar ditangani bagaimana?",
          [
            ["Dibalas ancaman agar diam", false, "Belum tepat. Jalur disclosure jelas mengundang laporan."],
            ["Diterima, diverifikasi, diperbaiki, dan peneliti dihargai komunikasinya", true, "Benar. Peneliti beritikad baik adalah sekutu."],
            ["Diabaikan sampai dipublikasikan peneliti", false, "Belum tepat. Jalur disclosure jelas mengundang laporan."],
          ],
          ["Ingat tujuan Disclosure pada konteks di atas.", "Peneliti beritikad baik adalah sekutu."],
          "Diterima, diverifikasi, diperbaiki, dan peneliti dihargai komunikasinya.",
          "Keputusan Disclosure diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Disclosure",
          "Isi keputusan penerapan Disclosure untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Kebijakan disclosure yang baik memuat", terima: ["Kontak, ruang lingkup, dan janji tidak menuntut peneliti beritikad baik"], opsi: ["Kontak, ruang lingkup, dan janji tidak menuntut peneliti beritikad baik", "Larangan melaporkan apa pun", "Hadiah untuk semua laporan tanpa verifikasi"] },
            { label: "Setelah perbaikan rilis", terima: ["Ucapkan terima kasih dan catat pelajaran prosesnya"], opsi: ["Ucapkan terima kasih dan catat pelajaran prosesnya", "Sangkal pernah ada celah", "Hapus semua catatan laporan"] },
          ],
          "Kebijakan disclosure yang baik memuat: {0}; Setelah perbaikan rilis: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Komunikasi menjaga kepercayaan."],
          "Komunikasi menjaga kepercayaan.",
          "Penerapan Disclosure tercatat sebagai keputusan tim."
        ),
      ],
      "Peneliti beritikad baik adalah sekutu. Jalur disclosure jelas mengundang laporan.",
      ["Peneliti beritikad baik adalah sekutu", "Jalur disclosure jelas mengundang laporan", "Komunikasi menjaga kepercayaan"]
    ),
    // Patch Management
    sesi(
      "Patch management aplikasi sendiri",
      "Library aplikasi memakai versi lama bercelah kritis, tidak ada yang tahu siapa pemilik pembaruannya.",
      "Kamu bisa mengenali bukti Patch Management, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Patch Management",
          "Tandai baris yang menjadi bukti atau tanda penting Patch Management pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Inventaris dependensi dan versinya tercatat", "patch terkelola"],
            ["Pembaruan keamanan rutin di pipeline", "patch terkelola"],
            ["Dependensi tidak pernah diperbarui", "risiko menumpuk"],
            ["Pemilik tiap layanan jelas", "tanggung jawab"],
            ["Pembaruan besar tanpa test regresi", "berisiko"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Patch Management dari aktivitas normal di daftar itu.", "Dependensi adalah kode kita juga."],
          "Dependensi adalah kode kita juga. Baris yang ditandai adalah buktinya.",
          "Bukti Patch Management terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Patch Management",
          "Patch management yang sehat butuh apa?",
          [
            ["Inventaris dependensi, pemilik, jadwal, dan test setelah pembaruan", true, "Benar. Dependensi adalah kode kita juga."],
            ["Menunggu insiden baru memperbarui", false, "Belum tepat. Inventaris membuat patch mungkin."],
            ["Memperbarui semua tanpa pengujian", false, "Belum tepat. Inventaris membuat patch mungkin."],
          ],
          ["Ingat tujuan Patch Management pada konteks di atas.", "Dependensi adalah kode kita juga."],
          "Inventaris dependensi, pemilik, jadwal, dan test setelah pembaruan.",
          "Keputusan Patch Management diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Patch Management",
          "Isi keputusan penerapan Patch Management untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Celah kritis di library populer", terima: ["Prioritas pembaruan darurat dengan test cepat"], opsi: ["Antre tahun depan", "Abaikan karena bukan kode sendiri", "Prioritas pembaruan darurat dengan test cepat"] },
            { label: "Dependensi tak terawat lagi", terima: ["Diganti alternatif yang didukung"], opsi: ["Dipertahankan selamanya", "Disembunyikan dari pemindai", "Diganti alternatif yang didukung"] },
          ],
          "Celah kritis di library populer: {0}; Dependensi tak terawat lagi: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Test menjaga pembaruan tidak merusak."],
          "Test menjaga pembaruan tidak merusak.",
          "Penerapan Patch Management tercatat sebagai keputusan tim."
        ),
      ],
      "Dependensi adalah kode kita juga. Inventaris membuat patch mungkin.",
      ["Dependensi adalah kode kita juga", "Inventaris membuat patch mungkin", "Test menjaga pembaruan tidak merusak"]
    ),
    // Maturity Model
    sesi(
      "Model kematangan keamanan",
      "Manajemen bertanya seberapa matang keamanan pengembangan perusahaan dan langkah berikutnya.",
      "Kamu bisa mengenali bukti Maturity Model, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Maturity Model",
          "Tandai baris yang menjadi bukti atau tanda penting Maturity Model pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Praktik keamanan dinilai per domain dengan bukti", "model kematangan"],
            ["Target tingkat berikutnya dipilih realistis", "peta jalan"],
            ["Skor kematangan untuk pamer saja", "tidak berguna"],
            ["Kesenjangan terbesar diprioritaskan", "peta jalan"],
            ["Penilaian ulang berkala menunjukkan kemajuan", "model kematangan"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda Maturity Model dari aktivitas normal di daftar itu.", "Kematangan dipetakan dengan bukti."],
          "Kematangan dipetakan dengan bukti. Baris yang ditandai adalah buktinya.",
          "Bukti Maturity Model terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Maturity Model",
          "Model kematangan dipakai untuk apa?",
          [
            ["Menghukum tim dengan skor rendah", false, "Belum tepat. Langkah berikutnya realistis dan terprioritas."],
            ["Mengganti semua kontrol keamanan", false, "Belum tepat. Langkah berikutnya realistis dan terprioritas."],
            ["Memetakan posisi sekarang dan langkah perbaikan berikutnya yang realistis", true, "Benar. Kematangan dipetakan dengan bukti."],
          ],
          ["Ingat tujuan Maturity Model pada konteks di atas.", "Kematangan dipetakan dengan bukti."],
          "Memetakan posisi sekarang dan langkah perbaikan berikutnya yang realistis.",
          "Keputusan Maturity Model diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Maturity Model",
          "Isi keputusan penerapan Maturity Model untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Target kematangan dipilih berdasarkan", terima: ["Risiko bisnis dan sumber daya yang ada"], opsi: ["Angka tertinggi secepatnya", "Risiko bisnis dan sumber daya yang ada", "Meniru perusahaan terbesar dunia persis"] },
            { label: "Kemajuan kematangan dibuktikan dengan", terima: ["Praktik yang berjalan konsisten, bukan dokumen saja"], opsi: ["Sertifikat di dinding saja", "Praktik yang berjalan konsisten, bukan dokumen saja", "Presentasi yang indah"] },
          ],
          "Target kematangan dipilih berdasarkan: {0}; Kemajuan kematangan dibuktikan dengan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Praktik konsisten mengalahkan dokumen."],
          "Praktik konsisten mengalahkan dokumen.",
          "Penerapan Maturity Model tercatat sebagai keputusan tim."
        ),
      ],
      "Kematangan dipetakan dengan bukti. Langkah berikutnya realistis dan terprioritas.",
      ["Kematangan dipetakan dengan bukti", "Langkah berikutnya realistis dan terprioritas", "Praktik konsisten mengalahkan dokumen"]
    ),
  ],
}
