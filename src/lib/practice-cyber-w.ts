import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 45-46 (16 lesson): Mobile Security dan IoT Security.
   Pentest dan CTF hanya lab legal berizin dan target simulasi:
   fokus metodologi, scope, bukti, dan remediasi. */

export const PRACTICE_CYBER_W: Record<number, PracticeSession[]> = {
  45: [
    // App Sandbox
    sesi(
      "Sandbox membatasi aplikasi",
      "Aplikasi catatan di ponsel karyawan ternyata bisa membaca berkas aplikasi perbankan di perangkat uji.",
      "Kamu bisa mengenali bukti App Sandbox, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: App Sandbox",
          "Tandai baris yang menjadi bukti atau tanda penting App Sandbox pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Tiap aplikasi punya ruang penyimpanan terpisah", "sandbox"],
            ["Aplikasi lain tidak bisa membaca data privat tetangga", "sandbox"],
            ["Semua aplikasi berbagi satu folder bebas", "melanggar sandbox"],
            ["Akses antar aplikasi lewat izin dan API resmi", "sandbox"],
            ["Sandbox membuat kata sandi tidak perlu", "keliru"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda App Sandbox dari aktivitas normal di daftar itu.", "Sandbox memisahkan data antar aplikasi."],
          "Sandbox memisahkan data antar aplikasi. Baris yang ditandai adalah buktinya.",
          "Bukti App Sandbox terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: App Sandbox",
          "Sandbox aplikasi melindungi apa?",
          [
            ["Data satu aplikasi dari aplikasi lain di perangkat yang sama", true, "Benar. Sandbox memisahkan data antar aplikasi."],
            ["Pengguna dari phishing", false, "Belum tepat. Folder bersama mengkhianati sandbox."],
            ["Server dari serangan jaringan", false, "Belum tepat. Folder bersama mengkhianati sandbox."],
          ],
          ["Ingat tujuan App Sandbox pada konteks di atas.", "Sandbox memisahkan data antar aplikasi."],
          "Data satu aplikasi dari aplikasi lain di perangkat yang sama.",
          "Keputusan App Sandbox diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan App Sandbox",
          "Isi keputusan penerapan App Sandbox untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Data sensitif aplikasi disimpan", terima: ["Di penyimpanan privat aplikasi, bukan folder bersama"], opsi: ["Di folder unduhan bersama", "Di nama berkas yang mudah ditebak", "Di penyimpanan privat aplikasi, bukan folder bersama"] },
            { label: "Sandbox melemah bila perangkat", terima: ["Di-root atau jailbreak sehingga batas sistem runtuh"], opsi: ["Dipakai untuk menelepon", "Memakai casing pelindung", "Di-root atau jailbreak sehingga batas sistem runtuh"] },
          ],
          "Data sensitif aplikasi disimpan: {0}; Sandbox melemah bila perangkat: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Root meruntuhkan batas perlindungan."],
          "Root meruntuhkan batas perlindungan.",
          "Penerapan App Sandbox tercatat sebagai keputusan tim."
        ),
      ],
      "Sandbox memisahkan data antar aplikasi. Folder bersama mengkhianati sandbox.",
      ["Sandbox memisahkan data antar aplikasi", "Folder bersama mengkhianati sandbox", "Root meruntuhkan batas perlindungan"]
    ),
    // Permission
    sesi(
      "Izin seperlunya saja",
      "Aplikasi senter meminta izin kontak, lokasi, dan mikrofon saat pertama dibuka.",
      "Kamu bisa mengenali bukti Permission, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Permission",
          "Tandai baris yang menjadi bukti atau tanda penting Permission pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Senter hanya butuh akses lampu kilat", "izin seperlunya"],
            ["Izin lokasi untuk aplikasi peta saat dipakai", "izin wajar"],
            ["Semua izin diminta di awal agar praktis", "praktik buruk"],
            ["Pengguna bisa mencabut izin kapan saja", "kontrol pengguna"],
            ["Izin kontak untuk senter", "tidak masuk akal"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Permission dari aktivitas normal di daftar itu.", "Izin minimum adalah perlindungan privasi."],
          "Izin minimum adalah perlindungan privasi. Baris yang ditandai adalah buktinya.",
          "Bukti Permission terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Permission",
          "Prinsip izin aplikasi yang benar apa?",
          [
            ["Minta semua izin di awal", false, "Belum tepat. Minta saat dibutuhkan, bukan di awal."],
            ["Sembunyikan alasan permintaan izin", false, "Belum tepat. Minta saat dibutuhkan, bukan di awal."],
            ["Minta izin minimum, saat dibutuhkan, dengan alasan yang jelas", true, "Benar. Izin minimum adalah perlindungan privasi."],
          ],
          ["Ingat tujuan Permission pada konteks di atas.", "Izin minimum adalah perlindungan privasi."],
          "Minta izin minimum, saat dibutuhkan, dengan alasan yang jelas.",
          "Keputusan Permission diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Permission",
          "Isi keputusan penerapan Permission untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Pengguna menolak izin penting", terima: ["Fitur terkait nonaktif dengan penjelasan, aplikasi tetap jalan"], opsi: ["Data diambil lewat jalan lain", "Fitur terkait nonaktif dengan penjelasan, aplikasi tetap jalan", "Aplikasi memaksa sampai pengguna menyerah"] },
            { label: "Izin berlebih berisiko karena", terima: ["Data pribadi terkumpul tanpa kebutuhan dan bisa bocor"], opsi: ["Pengguna makin percaya", "Data pribadi terkumpul tanpa kebutuhan dan bisa bocor", "Ponsel jadi lebih cepat"] },
          ],
          "Pengguna menolak izin penting: {0}; Izin berlebih berisiko karena: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Penolakan izin harus dihormati."],
          "Penolakan izin harus dihormati.",
          "Penerapan Permission tercatat sebagai keputusan tim."
        ),
      ],
      "Izin minimum adalah perlindungan privasi. Minta saat dibutuhkan, bukan di awal.",
      ["Izin minimum adalah perlindungan privasi", "Minta saat dibutuhkan, bukan di awal", "Penolakan izin harus dihormati"]
    ),
    // Secure Storage
    sesi(
      "Token bukan di folder unduhan",
      "Token login aplikasi dompet digital disimpan sebagai teks polos di folder bersama.",
      "Kamu bisa mengenali bukti Secure Storage, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Secure Storage",
          "Tandai baris yang menjadi bukti atau tanda penting Secure Storage pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Token di Keychain atau Keystore perangkat", "penyimpanan aman"],
            ["Token terenkripsi dengan kunci perangkat keras", "penyimpanan aman"],
            ["Token teks polos di folder unduhan", "berbahaya"],
            ["Kata sandi pengguna disimpan apa adanya", "berbahaya"],
            ["Sesi berakhir dan token dicabut saat logout", "praktik aman"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Secure Storage dari aktivitas normal di daftar itu.", "Keystore menjaga rahasia aplikasi."],
          "Keystore menjaga rahasia aplikasi. Baris yang ditandai adalah buktinya.",
          "Bukti Secure Storage terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Secure Storage",
          "Penyimpanan aman di mobile memakai apa?",
          [
            ["Catatan di aplikasi memo", false, "Belum tepat. Teks polos bersama sama dengan bocor."],
            ["Keystore atau Keychain sistem, bukan berkas teks polos bersama", true, "Benar. Keystore menjaga rahasia aplikasi."],
            ["Folder unduhan agar mudah dicadangkan", false, "Belum tepat. Teks polos bersama sama dengan bocor."],
          ],
          ["Ingat tujuan Secure Storage pada konteks di atas.", "Keystore menjaga rahasia aplikasi."],
          "Keystore atau Keychain sistem, bukan berkas teks polos bersama.",
          "Keputusan Secure Storage diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Secure Storage",
          "Isi keputusan penerapan Secure Storage untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Yang tidak boleh disimpan di perangkat", terima: ["Kata sandi asli pengguna"], opsi: ["Kata sandi asli pengguna", "Preferensi tema aplikasi", "Bahasa antarmuka"] },
            { label: "Perangkat hilang, token aman karena", terima: ["Terenkripsi dan bisa dicabut dari server"], opsi: ["Terenkripsi dan bisa dicabut dari server", "Tersembunyi di folder bersama", "Namanya sulit ditebak"] },
          ],
          "Yang tidak boleh disimpan di perangkat: {0}; Perangkat hilang, token aman karena: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Logout harus mencabut sesi."],
          "Logout harus mencabut sesi.",
          "Penerapan Secure Storage tercatat sebagai keputusan tim."
        ),
      ],
      "Keystore menjaga rahasia aplikasi. Teks polos bersama sama dengan bocor.",
      ["Keystore menjaga rahasia aplikasi", "Teks polos bersama sama dengan bocor", "Logout harus mencabut sesi"]
    ),
    // Root Detection
    sesi(
      "Root detection bukan tembok",
      "Aplikasi perbankan menolak berjalan di ponsel root, tapi penyerang tetap bisa memalsukan sinyalnya.",
      "Kamu bisa mengenali bukti Root Detection, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Root Detection",
          "Tandai baris yang menjadi bukti atau tanda penting Root Detection pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Sinyal root dan integritas perangkat diperiksa", "deteksi root"],
            ["Pemeriksaan integritas dari layanan platform", "sinyal kuat"],
            ["Deteksi root menjamin aplikasi aman", "keliru"],
            ["Keputusan penting tetap divalidasi server", "pertahanan berlapis"],
            ["Pengguna root selalu penjahat", "keliru"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Root Detection dari aktivitas normal di daftar itu.", "Deteksi root adalah sinyal, bukan jaminan."],
          "Deteksi root adalah sinyal, bukan jaminan. Baris yang ditandai adalah buktinya.",
          "Bukti Root Detection terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Root Detection",
          "Root detection diperlakukan sebagai apa?",
          [
            ["Sinyal risiko untuk keputusan server, bukan jaminan keamanan tunggal", true, "Benar. Deteksi root adalah sinyal, bukan jaminan."],
            ["Tembok yang tidak bisa ditembus", false, "Belum tepat. Server tetap memvalidasi keputusan penting."],
            ["Alasan mengabaikan keamanan server", false, "Belum tepat. Server tetap memvalidasi keputusan penting."],
          ],
          ["Ingat tujuan Root Detection pada konteks di atas.", "Deteksi root adalah sinyal, bukan jaminan."],
          "Sinyal risiko untuk keputusan server, bukan jaminan keamanan tunggal.",
          "Keputusan Root Detection diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Root Detection",
          "Isi keputusan penerapan Root Detection untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Perangkat terindikasi root pada transaksi besar", terima: ["Minta verifikasi tambahan atau batasi transaksi"], opsi: ["Izinkan semua tanpa catatan", "Hapus akun pengguna langsung", "Minta verifikasi tambahan atau batasi transaksi"] },
            { label: "Rahasia di dalam aplikasi mobile", terima: ["Dianggap bisa dibaca penyerang yang menguasai perangkat"], opsi: ["Aman karena aplikasi terkompilasi", "Cukup disembunyikan namanya", "Dianggap bisa dibaca penyerang yang menguasai perangkat"] },
          ],
          "Perangkat terindikasi root pada transaksi besar: {0}; Rahasia di dalam aplikasi mobile: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Rahasia di klien bukan rahasia."],
          "Rahasia di klien bukan rahasia.",
          "Penerapan Root Detection tercatat sebagai keputusan tim."
        ),
      ],
      "Deteksi root adalah sinyal, bukan jaminan. Server tetap memvalidasi keputusan penting.",
      ["Deteksi root adalah sinyal, bukan jaminan", "Server tetap memvalidasi keputusan penting", "Rahasia di klien bukan rahasia"]
    ),
    // MDM
    sesi(
      "MDM mengelola perangkat kerja",
      "Perusahaan logistik membagikan tablet ke 200 kurir tanpa cara menghapus data bila hilang.",
      "Kamu bisa mengenali bukti MDM, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: MDM",
          "Tandai baris yang menjadi bukti atau tanda penting MDM pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Tablet terdaftar dan kebijakan kata sandi terpasang", "MDM"],
            ["Hapus data perusahaan jarak jauh saat hilang", "MDM"],
            ["Kurir memasang aplikasi apa pun bebas", "tanpa pengelolaan"],
            ["Aplikasi kerja terpisah dari data pribadi", "profil kerja"],
            ["MDM membaca semua pesan pribadi karyawan", "melampaui batas"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda MDM dari aktivitas normal di daftar itu.", "MDM mengendalikan data kerja, bukan pribadi."],
          "MDM mengendalikan data kerja, bukan pribadi. Baris yang ditandai adalah buktinya.",
          "Bukti MDM terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: MDM",
          "MDM yang sehat memberi perusahaan apa?",
          [
            ["Hak membaca seluruh isi ponsel pribadi", false, "Belum tepat. Hapus jarak jauh menyelamatkan data hilang."],
            ["Jaminan perangkat tidak pernah hilang", false, "Belum tepat. Hapus jarak jauh menyelamatkan data hilang."],
            ["Kontrol atas data dan aplikasi kerja tanpa menguasai kehidupan pribadi", true, "Benar. MDM mengendalikan data kerja, bukan pribadi."],
          ],
          ["Ingat tujuan MDM pada konteks di atas.", "MDM mengendalikan data kerja, bukan pribadi."],
          "Kontrol atas data dan aplikasi kerja tanpa menguasai kehidupan pribadi.",
          "Keputusan MDM diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan MDM",
          "Isi keputusan penerapan MDM untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Tablet kurir hilang, langkah pertama", terima: ["Kunci dan hapus data kerja jarak jauh, cabut sesi"], opsi: ["Umumkan kata sandi ke grup", "Kunci dan hapus data kerja jarak jauh, cabut sesi", "Tunggu seminggu siapa tahu ketemu"] },
            { label: "BYOD yang adil memakai", terima: ["Profil kerja terpisah yang bisa dihapus tanpa menyentuh data pribadi"], opsi: ["Tanpa kebijakan tertulis", "Profil kerja terpisah yang bisa dihapus tanpa menyentuh data pribadi", "Hapus seluruh ponsel pribadi karyawan"] },
          ],
          "Tablet kurir hilang, langkah pertama: {0}; BYOD yang adil memakai: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Profil kerja memisahkan dua dunia."],
          "Profil kerja memisahkan dua dunia.",
          "Penerapan MDM tercatat sebagai keputusan tim."
        ),
      ],
      "MDM mengendalikan data kerja, bukan pribadi. Hapus jarak jauh menyelamatkan data hilang.",
      ["MDM mengendalikan data kerja, bukan pribadi", "Hapus jarak jauh menyelamatkan data hilang", "Profil kerja memisahkan dua dunia"]
    ),
    // Certificate Validation
    sesi(
      "Validasi sertifikat tidak dimatikan",
      "Validasi sertifikat dimatikan sejak pengembangan dan ikut terbawa ke rilis aplikasi belanja.",
      "Kamu bisa mengenali bukti Certificate Validation, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Certificate Validation",
          "Tandai baris yang menjadi bukti atau tanda penting Certificate Validation pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Aplikasi memeriksa sertifikat server yang sah", "validasi TLS"],
            ["Koneksi ditolak bila sertifikat tidak cocok", "validasi TLS"],
            ["Semua sertifikat diterima agar tidak error", "berbahaya"],
            ["Pinning sertifikat untuk layanan kritis", "perlindungan ekstra"],
            ["HTTP polos untuk data pembayaran", "berbahaya"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Certificate Validation dari aktivitas normal di daftar itu.", "TLS tanpa validasi sama dengan tanpa perlindungan."],
          "TLS tanpa validasi sama dengan tanpa perlindungan. Baris yang ditandai adalah buktinya.",
          "Bukti Certificate Validation terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Certificate Validation",
          "Validasi sertifikat yang dimatikan membuka apa?",
          [
            ["Pengguna lebih mudah login", false, "Belum tepat. Sertifikat buruk berarti berhenti."],
            ["Penyadapan dan pemalsuan server di jaringan yang tidak tepercaya", true, "Benar. TLS tanpa validasi sama dengan tanpa perlindungan."],
            ["Aplikasi jadi lebih cepat saja", false, "Belum tepat. Sertifikat buruk berarti berhenti."],
          ],
          ["Ingat tujuan Certificate Validation pada konteks di atas.", "TLS tanpa validasi sama dengan tanpa perlindungan."],
          "Penyadapan dan pemalsuan server di jaringan yang tidak tepercaya.",
          "Keputusan Certificate Validation diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Certificate Validation",
          "Isi keputusan penerapan Certificate Validation untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Sertifikat tidak valid saat aplikasi berjalan", terima: ["Koneksi dihentikan dan pengguna diberi tahu"], opsi: ["Koneksi dihentikan dan pengguna diberi tahu", "Lanjut diam-diam", "Pengguna diminta mengabaikan selalu"] },
            { label: "Pengaturan longgar pengembangan", terima: ["Tidak boleh ikut ke rilis produksi"], opsi: ["Tidak boleh ikut ke rilis produksi", "Wajar ikut rilis", "Diperiksa setelah insiden saja"] },
          ],
          "Sertifikat tidak valid saat aplikasi berjalan: {0}; Pengaturan longgar pengembangan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Pengaturan dev jangan sampai rilis."],
          "Pengaturan dev jangan sampai rilis.",
          "Penerapan Certificate Validation tercatat sebagai keputusan tim."
        ),
      ],
      "TLS tanpa validasi sama dengan tanpa perlindungan. Sertifikat buruk berarti berhenti.",
      ["TLS tanpa validasi sama dengan tanpa perlindungan", "Sertifikat buruk berarti berhenti", "Pengaturan dev jangan sampai rilis"]
    ),
    // Deep Link
    sesi(
      "Deep link yang menyiapkan transfer",
      "Tautan asing membuka aplikasi bank dengan formulir transfer sudah terisi tujuan penyerang.",
      "Kamu bisa mengenali bukti Deep Link, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Deep Link",
          "Tandai baris yang menjadi bukti atau tanda penting Deep Link pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Deep link membawa parameter tujuan dan nominal", "risiko deep link"],
            ["Pengguna harus memeriksa dan mengonfirmasi manual", "kontrol aman"],
            ["Transfer terkirim otomatis dari tautan", "berbahaya"],
            ["Parameter deep link divalidasi seperti input asing", "kontrol aman"],
            ["Tautan dari aplikasi resmi terverifikasi", "jalur sah"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Deep Link dari aktivitas normal di daftar itu.", "Deep link adalah input asing."],
          "Deep link adalah input asing. Baris yang ditandai adalah buktinya.",
          "Bukti Deep Link terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Deep Link",
          "Deep link aman diperlakukan bagaimana?",
          [
            ["Sebagai input tidak tepercaya: tampilkan, validasi, minta konfirmasi pengguna", true, "Benar. Deep link adalah input asing."],
            ["Sebagai perintah tepercaya dari sistem", false, "Belum tepat. Konfirmasi manual menyelamatkan transfer."],
            ["Otomatis menjalankan aksi finansial", false, "Belum tepat. Konfirmasi manual menyelamatkan transfer."],
          ],
          ["Ingat tujuan Deep Link pada konteks di atas.", "Deep link adalah input asing."],
          "Sebagai input tidak tepercaya: tampilkan, validasi, minta konfirmasi pengguna.",
          "Keputusan Deep Link diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Deep Link",
          "Isi keputusan penerapan Deep Link untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Aksi sensitif dari deep link", terima: ["Selalu butuh autentikasi dan konfirmasi eksplisit"], opsi: ["Cukup satu ketukan tautan", "Tanpa menampilkan tujuan", "Selalu butuh autentikasi dan konfirmasi eksplisit"] },
            { label: "Tautan aplikasi terverifikasi membantu", terima: ["Memastikan tautan membuka aplikasi yang benar"], opsi: ["Menghilangkan kebutuhan konfirmasi transfer", "Membuat nominal tidak bisa diubah penyerang", "Memastikan tautan membuka aplikasi yang benar"] },
          ],
          "Aksi sensitif dari deep link: {0}; Tautan aplikasi terverifikasi membantu: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Otomatisasi aksi finansial dari tautan itu berbahaya."],
          "Otomatisasi aksi finansial dari tautan itu berbahaya.",
          "Penerapan Deep Link tercatat sebagai keputusan tim."
        ),
      ],
      "Deep link adalah input asing. Konfirmasi manual menyelamatkan transfer.",
      ["Deep link adalah input asing", "Konfirmasi manual menyelamatkan transfer", "Otomatisasi aksi finansial dari tautan itu berbahaya"]
    ),
    // Store Vetting
    sesi(
      "Store vetting bukan jaminan",
      "Aplikasi lolos toko aplikasi, lalu pembaruan berikutnya diam-diam meminta izin baru yang luas.",
      "Kamu bisa mengenali bukti Store Vetting, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Store Vetting",
          "Tandai baris yang menjadi bukti atau tanda penting Store Vetting pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Toko memeriksa aplikasi sebelum terbit", "vetting"],
            ["Pembaruan bisa mengubah perilaku aplikasi", "risiko lanjutan"],
            ["Lolos toko berarti pasti aman selamanya", "keliru"],
            ["Izin baru muncul setelah pembaruan", "perlu ditinjau"],
            ["Ulasan pengguna melaporkan perilaku aneh", "sinyal tambahan"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Store Vetting dari aktivitas normal di daftar itu.", "Vetting toko adalah saringan awal."],
          "Vetting toko adalah saringan awal. Baris yang ditandai adalah buktinya.",
          "Bukti Store Vetting terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Store Vetting",
          "Store vetting memberi jaminan apa?",
          [
            ["Aplikasi bebas malware selamanya", false, "Belum tepat. Pembaruan bisa mengubah risiko."],
            ["Pengembang tidak perlu mengamankan aplikasi", false, "Belum tepat. Pembaruan bisa mengubah risiko."],
            ["Pemeriksaan awal yang membantu, bukan jaminan keamanan selamanya", true, "Benar. Vetting toko adalah saringan awal."],
          ],
          ["Ingat tujuan Store Vetting pada konteks di atas.", "Vetting toko adalah saringan awal."],
          "Pemeriksaan awal yang membantu, bukan jaminan keamanan selamanya.",
          "Keputusan Store Vetting diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Store Vetting",
          "Isi keputusan penerapan Store Vetting untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Setelah aplikasi terbit, perusahaan tetap", terima: ["Memantau izin, pembaruan, dan reputasi aplikasi yang dipakai"], opsi: ["Melarang semua pembaruan", "Memantau izin, pembaruan, dan reputasi aplikasi yang dipakai", "Percaya penuh tanpa tinjauan"] },
            { label: "Aplikasi internal perusahaan didistribusikan lewat", terima: ["Jalur terkelola MDM dengan penandatanganan resmi"], opsi: ["Berkas kiriman grup chat", "Jalur terkelola MDM dengan penandatanganan resmi", "Tautan unduhan publik tanpa verifikasi"] },
          ],
          "Setelah aplikasi terbit, perusahaan tetap: {0}; Aplikasi internal perusahaan didistribusikan lewat: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Pemantauan berlanjut tetap perlu."],
          "Pemantauan berlanjut tetap perlu.",
          "Penerapan Store Vetting tercatat sebagai keputusan tim."
        ),
      ],
      "Vetting toko adalah saringan awal. Pembaruan bisa mengubah risiko.",
      ["Vetting toko adalah saringan awal", "Pembaruan bisa mengubah risiko", "Pemantauan berlanjut tetap perlu"]
    ),
  ],
  46: [
    // IoT Device
    sesi(
      "Perangkat IoT adalah komputer",
      "Kantor memasang kamera, printer, dan sensor suhu tanpa mencatatnya sebagai aset IT.",
      "Kamu bisa mengenali bukti IoT Device, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: IoT Device",
          "Tandai baris yang menjadi bukti atau tanda penting IoT Device pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Kamera punya sistem operasi dan layanan jaringan", "komputer kecil"],
            ["Sensor suhu mengirim data lewat Wi-Fi kantor", "aset jaringan"],
            ["Perangkat kecil tidak bisa diserang", "keliru"],
            ["Printer menyimpan salinan dokumen yang dicetak", "risiko data"],
            ["Perangkat IoT tidak perlu inventaris", "keliru"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda IoT Device dari aktivitas normal di daftar itu.", "IoT adalah komputer yang sering dilupakan."],
          "IoT adalah komputer yang sering dilupakan. Baris yang ditandai adalah buktinya.",
          "Bukti IoT Device terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: IoT Device",
          "Perangkat IoT diperlakukan sebagai apa?",
          [
            ["Aset IT penuh: inventaris, patch, kredensial, dan segmentasi", true, "Benar. IoT adalah komputer yang sering dilupakan."],
            ["Peralatan rumah tangga tanpa risiko", false, "Belum tepat. Inventaris adalah awal perlindungan."],
            ["Bukan urusan tim keamanan", false, "Belum tepat. Inventaris adalah awal perlindungan."],
          ],
          ["Ingat tujuan IoT Device pada konteks di atas.", "IoT adalah komputer yang sering dilupakan."],
          "Aset IT penuh: inventaris, patch, kredensial, dan segmentasi.",
          "Keputusan IoT Device diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan IoT Device",
          "Isi keputusan penerapan IoT Device untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Langkah pertama mengamankan IoT kantor", terima: ["Inventaris semua perangkat dan pemiliknya"], opsi: ["Matikan semua perangkat selamanya", "Biarkan apa adanya", "Inventaris semua perangkat dan pemiliknya"] },
            { label: "Perangkat tak dikenal di jaringan", terima: ["Diinvestigasi dan diisolasi sampai jelas pemiliknya"], opsi: ["Dibiarkan karena kecil", "Diberi akses penuh", "Diinvestigasi dan diisolasi sampai jelas pemiliknya"] },
          ],
          "Langkah pertama mengamankan IoT kantor: {0}; Perangkat tak dikenal di jaringan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Perangkat tak dikenal harus diisolasi."],
          "Perangkat tak dikenal harus diisolasi.",
          "Penerapan IoT Device tercatat sebagai keputusan tim."
        ),
      ],
      "IoT adalah komputer yang sering dilupakan. Inventaris adalah awal perlindungan.",
      ["IoT adalah komputer yang sering dilupakan", "Inventaris adalah awal perlindungan", "Perangkat tak dikenal harus diisolasi"]
    ),
    // Default Credential
    sesi(
      "Kata sandi bawaan kamera",
      "Kamera CCTV gudang masih kata sandi bawaan pabrik dan panel adminnya menghadap internet.",
      "Kamu bisa mengenali bukti Default Credential, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Default Credential",
          "Tandai baris yang menjadi bukti atau tanda penting Default Credential pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Kata sandi bawaan diketahui publik dari manual", "bahaya nyata"],
            ["Panel admin bisa diakses dari internet", "paparan langsung"],
            ["Kamera hanya merekam, tidak berisiko", "keliru"],
            ["Kredensial unik per perangkat dipasang", "praktik aman"],
            ["Nama kamera diganti jadi lucu", "bukan perlindungan"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Default Credential dari aktivitas normal di daftar itu.", "Kata sandi bawaan adalah pintu terbuka."],
          "Kata sandi bawaan adalah pintu terbuka. Baris yang ditandai adalah buktinya.",
          "Bukti Default Credential terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Default Credential",
          "Perbaikan pertama kamera ini apa?",
          [
            ["Ganti nama kamera", false, "Belum tepat. Panel internet mengundang pemindaian bot."],
            ["Tambah kamera lagi", false, "Belum tepat. Panel internet mengundang pemindaian bot."],
            ["Ganti kredensial unik dan tutup akses panel dari internet", true, "Benar. Kata sandi bawaan adalah pintu terbuka."],
          ],
          ["Ingat tujuan Default Credential pada konteks di atas.", "Kata sandi bawaan adalah pintu terbuka."],
          "Ganti kredensial unik dan tutup akses panel dari internet.",
          "Keputusan Default Credential diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Default Credential",
          "Isi keputusan penerapan Default Credential untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Kredensial bawaan berbahaya karena", terima: ["Daftar kata sandi bawaan beredar dan dipindai bot otomatis"], opsi: ["Kamera tidak terhubung jaringan", "Daftar kata sandi bawaan beredar dan dipindai bot otomatis", "Hanya admin yang tahu"] },
            { label: "Akses jarak jauh kamera yang aman", terima: ["Lewat VPN atau layanan vendor terautentikasi kuat"], opsi: ["Tanpa kata sandi agar praktis", "Lewat VPN atau layanan vendor terautentikasi kuat", "Port admin terbuka ke internet"] },
          ],
          "Kredensial bawaan berbahaya karena: {0}; Akses jarak jauh kamera yang aman: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Kredensial unik per perangkat wajib."],
          "Kredensial unik per perangkat wajib.",
          "Penerapan Default Credential tercatat sebagai keputusan tim."
        ),
      ],
      "Kata sandi bawaan adalah pintu terbuka. Panel internet mengundang pemindaian bot.",
      ["Kata sandi bawaan adalah pintu terbuka", "Panel internet mengundang pemindaian bot", "Kredensial unik per perangkat wajib"]
    ),
    // Firmware
    sesi(
      "Firmware lama yang ditinggal vendor",
      "Firmware printer lama tidak lagi didukung vendor dan ada celah publik yang belum tertambal.",
      "Kamu bisa mengenali bukti Firmware, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Firmware",
          "Tandai baris yang menjadi bukti atau tanda penting Firmware pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Vendor berhenti memberi pembaruan keamanan", "akhir dukungan"],
            ["Celah publik tanpa patch tersedia", "risiko menetap"],
            ["Printer tua pasti aman karena tua", "keliru"],
            ["Pembaruan firmware bertanda tangan resmi", "praktik aman"],
            ["Firmware dari situs acak di internet", "berbahaya"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Firmware dari aktivitas normal di daftar itu.", "Firmware tanpa patch adalah risiko menetap."],
          "Firmware tanpa patch adalah risiko menetap. Baris yang ditandai adalah buktinya.",
          "Bukti Firmware terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Firmware",
          "Perangkat tanpa dukungan firmware ditangani bagaimana?",
          [
            ["Diperbarui dari sumber tidak resmi", false, "Belum tepat. Isolasi atau ganti perangkat akhir dukungan."],
            ["Diisolasi ketat atau diganti, risikonya dicatat resmi", true, "Benar. Firmware tanpa patch adalah risiko menetap."],
            ["Dibiarkan di jaringan utama", false, "Belum tepat. Isolasi atau ganti perangkat akhir dukungan."],
          ],
          ["Ingat tujuan Firmware pada konteks di atas.", "Firmware tanpa patch adalah risiko menetap."],
          "Diisolasi ketat atau diganti, risikonya dicatat resmi.",
          "Keputusan Firmware diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Firmware",
          "Isi keputusan penerapan Firmware untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Pembaruan firmware yang aman", terima: ["Dari vendor resmi, terverifikasi tanda tangannya"], opsi: ["Dari vendor resmi, terverifikasi tanda tangannya", "Dari tautan grup chat", "Tanpa memeriksa versi"] },
            { label: "Siklus hidup perangkat direncanakan", terima: ["Sejak pembelian: masa dukungan dan penggantian"], opsi: ["Sejak pembelian: masa dukungan dan penggantian", "Setelah celah dieksploitasi", "Tidak pernah"] },
          ],
          "Pembaruan firmware yang aman: {0}; Siklus hidup perangkat direncanakan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Pembaruan resmi bertanda tangan saja."],
          "Pembaruan resmi bertanda tangan saja.",
          "Penerapan Firmware tercatat sebagai keputusan tim."
        ),
      ],
      "Firmware tanpa patch adalah risiko menetap. Isolasi atau ganti perangkat akhir dukungan.",
      ["Firmware tanpa patch adalah risiko menetap", "Isolasi atau ganti perangkat akhir dukungan", "Pembaruan resmi bertanda tangan saja"]
    ),
    // Device Segmentation
    sesi(
      "Segmentasi perangkat gedung",
      "Kamera CCTV berada di jaringan yang sama dengan komputer keuangan perusahaan.",
      "Kamu bisa mengenali bukti Device Segmentation, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Device Segmentation",
          "Tandai baris yang menjadi bukti atau tanda penting Device Segmentation pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Kamera bisa menjangkau server keuangan", "jaringan datar"],
            ["VLAN khusus perangkat IoT terpisah", "segmentasi"],
            ["Aturan firewall hanya jalur yang dibutuhkan", "segmentasi"],
            ["Semua perangkat satu jaringan agar mudah", "berbahaya"],
            ["Kamera mengakses internet bebas", "paparan"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Device Segmentation dari aktivitas normal di daftar itu.", "Segmentasi membatasi ledakan kompromi."],
          "Segmentasi membatasi ledakan kompromi. Baris yang ditandai adalah buktinya.",
          "Bukti Device Segmentation terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Device Segmentation",
          "Segmentasi IoT yang benar seperti apa?",
          [
            ["Jaringan terpisah dengan akses minimum ke layanan yang dibutuhkan", true, "Benar. Segmentasi membatasi ledakan kompromi."],
            ["Satu jaringan datar untuk semua", false, "Belum tepat. Jaringan datar menghubungkan kamera ke keuangan."],
            ["Kamera diberi akses admin server", false, "Belum tepat. Jaringan datar menghubungkan kamera ke keuangan."],
          ],
          ["Ingat tujuan Device Segmentation pada konteks di atas.", "Segmentasi membatasi ledakan kompromi."],
          "Jaringan terpisah dengan akses minimum ke layanan yang dibutuhkan.",
          "Keputusan Device Segmentation diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Device Segmentation",
          "Isi keputusan penerapan Device Segmentation untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Kamera terkompromi di segmen terpisah", terima: ["Tidak bisa melompat ke komputer keuangan"], opsi: ["Bebas bergerak ke mana saja", "Otomatis mematikan perusahaan", "Tidak bisa melompat ke komputer keuangan"] },
            { label: "Akses keluar IoT ke internet", terima: ["Dibatasi hanya ke layanan vendor yang perlu"], opsi: ["Bebas ke semua tujuan", "Tanpa pencatatan", "Dibatasi hanya ke layanan vendor yang perlu"] },
          ],
          "Kamera terkompromi di segmen terpisah: {0}; Akses keluar IoT ke internet: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Akses minimum berlaku juga untuk perangkat."],
          "Akses minimum berlaku juga untuk perangkat.",
          "Penerapan Device Segmentation tercatat sebagai keputusan tim."
        ),
      ],
      "Segmentasi membatasi ledakan kompromi. Jaringan datar menghubungkan kamera ke keuangan.",
      ["Segmentasi membatasi ledakan kompromi", "Jaringan datar menghubungkan kamera ke keuangan", "Akses minimum berlaku juga untuk perangkat"]
    ),
    // Botnet
    sesi(
      "Botnet dari perangkat lemah",
      "Ribuan kamera berkredensial bawaan direkrut botnet untuk menyerang layanan publik.",
      "Kamu bisa mengenali bukti Botnet, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Botnet",
          "Tandai baris yang menjadi bukti atau tanda penting Botnet pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Perangkat lemah dipindai otomatis skala internet", "rekrutmen botnet"],
            ["Perangkat terinfeksi mengirim lalu lintas serangan", "botnet beraksi"],
            ["Satu kamera kecil tidak berarti apa-apa", "keliru dalam skala"],
            ["Lalu lintas keluar aneh dari segmen IoT", "tanda infeksi"],
            ["Botnet hanya menyerang pemilik perangkat", "keliru"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Botnet dari aktivitas normal di daftar itu.", "Perangkat kecil berbahaya dalam skala besar."],
          "Perangkat kecil berbahaya dalam skala besar. Baris yang ditandai adalah buktinya.",
          "Bukti Botnet terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Botnet",
          "Kenapa perangkat IoT lemah berbahaya bagi orang lain?",
          [
            ["Mereka hanya merugikan pemiliknya", false, "Belum tepat. Botnet merekrut yang berkredensial bawaan."],
            ["Kamera tidak bisa mengirim lalu lintas", false, "Belum tepat. Botnet merekrut yang berkredensial bawaan."],
            ["Dalam jumlah besar mereka jadi botnet penyerang layanan publik", true, "Benar. Perangkat kecil berbahaya dalam skala besar."],
          ],
          ["Ingat tujuan Botnet pada konteks di atas.", "Perangkat kecil berbahaya dalam skala besar."],
          "Dalam jumlah besar mereka jadi botnet penyerang layanan publik.",
          "Keputusan Botnet diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Botnet",
          "Isi keputusan penerapan Botnet untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Tanda perangkat ikut botnet", terima: ["Lalu lintas keluar melonjak ke tujuan asing"], opsi: ["Gambar kamera jernih", "Lalu lintas keluar melonjak ke tujuan asing", "Lampu indikator menyala"] },
            { label: "Pencegahan botnet di kantor", terima: ["Kredensial unik, segmentasi, batasi lalu lintas keluar"], opsi: ["Matikan pencatatan jaringan", "Kredensial unik, segmentasi, batasi lalu lintas keluar", "Biarkan panel terbuka"] },
          ],
          "Tanda perangkat ikut botnet: {0}; Pencegahan botnet di kantor: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Lalu lintas keluar aneh adalah alarm."],
          "Lalu lintas keluar aneh adalah alarm.",
          "Penerapan Botnet tercatat sebagai keputusan tim."
        ),
      ],
      "Perangkat kecil berbahaya dalam skala besar. Botnet merekrut yang berkredensial bawaan.",
      ["Perangkat kecil berbahaya dalam skala besar", "Botnet merekrut yang berkredensial bawaan", "Lalu lintas keluar aneh adalah alarm"]
    ),
    // Secure Element
    sesi(
      "Secure element menjaga kunci",
      "Perangkat pembayaran lapangan menyimpan kunci kriptografi di memori biasa yang bisa dibaca.",
      "Kamu bisa mengenali bukti Secure Element, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Secure Element",
          "Tandai baris yang menjadi bukti atau tanda penting Secure Element pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Kunci disimpan di secure element tahan tamper", "perlindungan kunci"],
            ["Operasi kripto terjadi di dalam elemen aman", "perlindungan kunci"],
            ["Kunci sama untuk semua perangkat", "berbahaya"],
            ["Identitas unik per perangkat dari pabrik", "identitas kuat"],
            ["Kunci ditulis di label perangkat", "berbahaya"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Secure Element dari aktivitas normal di daftar itu.", "Kunci perangkat butuh rumah yang tahan tamper."],
          "Kunci perangkat butuh rumah yang tahan tamper. Baris yang ditandai adalah buktinya.",
          "Bukti Secure Element terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Secure Element",
          "Secure element melindungi apa?",
          [
            ["Jaringan dari kemacetan", false, "Belum tepat. Identitas unik membatasi dampak bocor."],
            ["Kunci dan identitas perangkat dari pembacaan dan penyalinan", true, "Benar. Kunci perangkat butuh rumah yang tahan tamper."],
            ["Perangkat dari jatuh fisik", false, "Belum tepat. Identitas unik membatasi dampak bocor."],
          ],
          ["Ingat tujuan Secure Element pada konteks di atas.", "Kunci perangkat butuh rumah yang tahan tamper."],
          "Kunci dan identitas perangkat dari pembacaan dan penyalinan.",
          "Keputusan Secure Element diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Secure Element",
          "Isi keputusan penerapan Secure Element untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Kunci unik per perangkat membuat", terima: ["Satu perangkat bocor tidak membahayakan semua"], opsi: ["Satu perangkat bocor tidak membahayakan semua", "Semua perangkat harus diganti bila satu bocor", "Kunci tidak perlu dijaga"] },
            { label: "Perangkat tanpa elemen aman untuk data sensitif", terima: ["Risikonya dinilai dan dikompensasi kontrol lain"], opsi: ["Risikonya dinilai dan dikompensasi kontrol lain", "Dianggap sama aman", "Diberi kunci utama perusahaan"] },
          ],
          "Kunci unik per perangkat membuat: {0}; Perangkat tanpa elemen aman untuk data sensitif: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Kunci bersama adalah kegagalan massal."],
          "Kunci bersama adalah kegagalan massal.",
          "Penerapan Secure Element tercatat sebagai keputusan tim."
        ),
      ],
      "Kunci perangkat butuh rumah yang tahan tamper. Identitas unik membatasi dampak bocor.",
      ["Kunci perangkat butuh rumah yang tahan tamper", "Identitas unik membatasi dampak bocor", "Kunci bersama adalah kegagalan massal"]
    ),
    // MQTT
    sesi(
      "MQTT tanpa kata sandi",
      "Broker MQTT gedung tanpa autentikasi, topik perintah pintu dan AC bisa ditulis siapa pun di jaringan.",
      "Kamu bisa mengenali bukti MQTT, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: MQTT",
          "Tandai baris yang menjadi bukti atau tanda penting MQTT pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Broker menerima koneksi tanpa kredensial", "bahaya nyata"],
            ["Topik perintah bisa diterbitkan klien asing", "kontrol hilang"],
            ["Sensor hanya membaca suhu", "risiko lebih kecil"],
            ["TLS dan kredensial per perangkat di broker", "praktik aman"],
            ["Nama topik sulit ditebak", "bukan perlindungan"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda MQTT dari aktivitas normal di daftar itu.", "Broker tanpa autentikasi menyerahkan kendali gedung."],
          "Broker tanpa autentikasi menyerahkan kendali gedung. Baris yang ditandai adalah buktinya.",
          "Bukti MQTT terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: MQTT",
          "Broker MQTT yang aman dikonfigurasi bagaimana?",
          [
            ["Autentikasi per perangkat, TLS, dan hak topik seperlunya", true, "Benar. Broker tanpa autentikasi menyerahkan kendali gedung."],
            ["Tanpa kata sandi agar sensor mudah terhubung", false, "Belum tepat. Hak topik seperlunya membatasi perintah."],
            ["Semua klien boleh menulis semua topik", false, "Belum tepat. Hak topik seperlunya membatasi perintah."],
          ],
          ["Ingat tujuan MQTT pada konteks di atas.", "Broker tanpa autentikasi menyerahkan kendali gedung."],
          "Autentikasi per perangkat, TLS, dan hak topik seperlunya.",
          "Keputusan MQTT diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan MQTT",
          "Isi keputusan penerapan MQTT untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Hak akses topik yang benar", terima: ["Sensor suhu hanya menerbitkan data suhunya"], opsi: ["Sensor boleh memerintah pintu", "Semua topik terbuka untuk semua", "Sensor suhu hanya menerbitkan data suhunya"] },
            { label: "Perintah fisik lewat MQTT perlu", terima: ["Validasi dan pencatatan siapa yang memerintah"], opsi: ["Tanpa catatan", "Dari klien anonim", "Validasi dan pencatatan siapa yang memerintah"] },
          ],
          "Hak akses topik yang benar: {0}; Perintah fisik lewat MQTT perlu: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "TLS melindungi perintah di perjalanan."],
          "TLS melindungi perintah di perjalanan.",
          "Penerapan MQTT tercatat sebagai keputusan tim."
        ),
      ],
      "Broker tanpa autentikasi menyerahkan kendali gedung. Hak topik seperlunya membatasi perintah.",
      ["Broker tanpa autentikasi menyerahkan kendali gedung", "Hak topik seperlunya membatasi perintah", "TLS melindungi perintah di perjalanan"]
    ),
    // Physical Access
    sesi(
      "Akses fisik ke perangkat",
      "Switch dan kamera di area publik bisa dicabut dan diganti perangkat asing oleh siapa pun.",
      "Kamu bisa mengenali bukti Physical Access, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Physical Access",
          "Tandai baris yang menjadi bukti atau tanda penting Physical Access pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Port jaringan di ruang publik aktif tanpa kontrol", "risiko fisik"],
            ["Perangkat asing bisa menyamar sebagai kamera", "risiko fisik"],
            ["Kunci ruang server dan rak jaringan", "kontrol fisik"],
            ["Keamanan fisik bukan urusan keamanan siber", "keliru"],
            ["Tanda segel rusak pada perangkat kritis", "tanda tamper"],
          ],
          [0, 1, 2, 4],
          ["Pisahkan tanda Physical Access dari aktivitas normal di daftar itu.", "Fisik dan digital adalah satu keamanan."],
          "Fisik dan digital adalah satu keamanan. Baris yang ditandai adalah buktinya.",
          "Bukti Physical Access terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Physical Access",
          "Akses fisik tak terkendali membuka apa?",
          [
            ["Hanya risiko pencurian barang", false, "Belum tepat. Port publik aktif adalah pintu jaringan."],
            ["Tidak ada risiko digital", false, "Belum tepat. Port publik aktif adalah pintu jaringan."],
            ["Penyadapan, penggantian perangkat, dan masuk jaringan menyamar", true, "Benar. Fisik dan digital adalah satu keamanan."],
          ],
          ["Ingat tujuan Physical Access pada konteks di atas.", "Fisik dan digital adalah satu keamanan."],
          "Penyadapan, penggantian perangkat, dan masuk jaringan menyamar.",
          "Keputusan Physical Access diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Physical Access",
          "Isi keputusan penerapan Physical Access untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Port publik yang tidak dipakai", terima: ["Dimatikan atau diberi autentikasi perangkat"], opsi: ["Diberi akses server keuangan", "Dimatikan atau diberi autentikasi perangkat", "Dibiarkan aktif bebas"] },
            { label: "Perangkat kritis di area terbuka", terima: ["Dikunci, disegel, dan dipantau tanda tamper"], opsi: ["Diberi kata sandi bawaan", "Dikunci, disegel, dan dipantau tanda tamper", "Dibiarkan tanpa pengawasan"] },
          ],
          "Port publik yang tidak dipakai: {0}; Perangkat kritis di area terbuka: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Segel dan kunci memberi bukti tamper."],
          "Segel dan kunci memberi bukti tamper.",
          "Penerapan Physical Access tercatat sebagai keputusan tim."
        ),
      ],
      "Fisik dan digital adalah satu keamanan. Port publik aktif adalah pintu jaringan.",
      ["Fisik dan digital adalah satu keamanan", "Port publik aktif adalah pintu jaringan", "Segel dan kunci memberi bukti tamper"]
    ),
  ],
}
