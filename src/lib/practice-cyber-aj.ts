import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 71-72 (16 lesson): Secrets Management dan Backup & Recovery. Defensif lab legal. */

export const PRACTICE_CYBER_AJ: Record<number, PracticeSession[]> = {
  71: [
    sesi(
      "Vault untuk API pembayaran",
      "Startup logistik di Jakarta menyimpan API key pembayaran dan password database di file .env yang tersalin ke laptop tiga developer dan image container. Kamu diminta memindahkannya ke vault terpusat.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Vault untuk API pembayaran",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["File .env ada di tiga laptop developer", "salinan tak terkendali"],
            ["Aplikasi membuktikan identitas ke vault", "autentikasi workload yang benar"],
            ["API key ikut ter-build ke image container", "siapa pun penarik image bisa membaca"],
            ["Policy membatasi path secret per aplikasi", "least privilege diterapkan"],
            ["Tidak ada catatan siapa memakai secret", "akses tak teraudit"],
          ],
          [0, 2, 4],
          ["Secret butuh pemilik, policy, dan audit.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Vault menyimpan secret terenkripsi dengan policy per identitas, audit akses, dan kemampuan mencabut, jauh melampaui file .env yang tersebar tanpa ingatan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Vault untuk API pembayaran",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pindahkan secret ke vault dengan policy per identitas aplikasi, cabut salinan lama, dan aktifkan audit akses", true, "Benar. Vault menyimpan secret terenkripsi dengan policy per identitas, audit akses, dan kemampuan mencabut, jauh melampaui file .env yang tersebar tanpa ingatan."],
            ["Enkripsi file .env lalu tetap bagikan ke laptop", false, "Belum tepat. salinan tetap menyebar tanpa audit dan pencabutan"],
            ["Simpan secret di variabel CI saja selamanya", false, "Belum tepat. CI bukan vault dan aksesnya terlalu luas"],
          ],
          ["Secret butuh pemilik, policy, dan audit.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Vault menyimpan secret terenkripsi dengan policy per identitas, audit akses, dan kemampuan mencabut, jauh melampaui file .env yang tersebar tanpa ingatan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Vault untuk API pembayaran",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sumber secret", terima: ["Vault dengan policy per identitas aplikasi"], opsi: ["Vault dengan policy per identitas aplikasi", "File .env di laptop"] },
            { label: "Salinan lama", terima: ["Dicabut dan dirotasi setelah migrasi"], opsi: ["Dicabut dan dirotasi setelah migrasi", "Dibiarkan sebagai cadangan"] },
          ],
          "Sumber secret: {0}. Salinan lama: {1}.",
          ["Secret butuh pemilik, policy, dan audit.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Vault menyimpan secret terenkripsi dengan policy per identitas, audit akses, dan kemampuan mencabut, jauh melampaui file .env yang tersebar tanpa ingatan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Vault menyimpan secret terenkripsi dengan policy per identitas, audit akses, dan kemampuan mencabut, jauh melampaui file .env yang tersebar tanpa ingatan.",
      ["Vault terpusat teraudit", "Policy per identitas", "Cabut salinan lama"]
    ),
    sesi(
      "Rotasi password database bocor",
      "Password database aplikasi klinik di Surabaya terlanjur terkirim ke grup chat. Tim mengusulkan menghapus pesan saja karena passwordnya kuat dan belum tentu dibaca orang lain.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Rotasi password database bocor",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Password dibuat acak panjang oleh generator", "kualitas secret baik"],
            ["Password terkirim ke grup chat", "eksposur sudah terjadi"],
            ["Usulan hanya menghapus pesan", "secret tetap hidup"],
            ["Database hanya bisa diakses jaringan internal", "lapisan pembatas membantu"],
            ["Log pemakaian belum diperiksa", "penyalahgunaan belum diketahui"],
          ],
          [1, 2, 4],
          ["Menghapus pesan tidak menghapus pengetahuan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Secret yang terekspos dianggap bocor; rotasi segera dan pemeriksaan log pemakaian menutup jendela penyalahgunaan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Rotasi password database bocor",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Rotasi password sekarang, periksa log pemakaian sejak eksposur, dan umumkan kanal aman untuk berbagi secret", true, "Benar. Secret yang terekspos dianggap bocor; rotasi segera dan pemeriksaan log pemakaian menutup jendela penyalahgunaan."],
            ["Hapus pesan dan pantau saja", false, "Belum tepat. password bocor tetap bisa dipakai"],
            ["Ganti password bulan depan saat maintenance", false, "Belum tepat. jendela risiko dibiarkan terbuka"],
          ],
          ["Menghapus pesan tidak menghapus pengetahuan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Secret yang terekspos dianggap bocor; rotasi segera dan pemeriksaan log pemakaian menutup jendela penyalahgunaan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Rotasi password database bocor",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Tindakan pertama", terima: ["Rotasi password dan periksa log pemakaian"], opsi: ["Rotasi password dan periksa log pemakaian", "Hapus pesan chat saja"] },
            { label: "Pencegahan", terima: ["Berbagi secret lewat vault, bukan chat"], opsi: ["Berbagi secret lewat vault, bukan chat", "Password dibuat lebih panjang saja"] },
          ],
          "Tindakan pertama: {0}. Pencegahan: {1}.",
          ["Menghapus pesan tidak menghapus pengetahuan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Secret yang terekspos dianggap bocor; rotasi segera dan pemeriksaan log pemakaian menutup jendela penyalahgunaan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Secret yang terekspos dianggap bocor; rotasi segera dan pemeriksaan log pemakaian menutup jendela penyalahgunaan.",
      ["Eksposur berarti rotasi", "Periksa log pemakaian", "Kanal berbagi yang aman"]
    ),
    sesi(
      "Dynamic secret untuk laporan",
      "Aplikasi laporan keuangan di Bandung memakai satu akun database bersama untuk semua job. Auditor meminta kredensial berumur pendek yang terikat pada tiap job.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Dynamic secret untuk laporan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Satu akun bersama semua job", "tidak ada atribusi per job"],
            ["Password akun tidak pernah diganti", "kebocoran berdampak selamanya"],
            ["Vault bisa menerbitkan kredensial database", "mekanisme dynamic secret tersedia"],
            ["Job laporan punya hak tulis penuh", "melebihi kebutuhan baca"],
            ["Job berjalan terjadwal dan teridentifikasi", "identitas per job jelas"],
          ],
          [0, 1, 3],
          ["Kredensial sekali pakai lebih aman.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Dynamic secret diterbitkan vault per permintaan dengan TTL singkat dan dicabut otomatis, sehingga kebocoran berumur pendek dan teratribusi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Dynamic secret untuk laporan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Terbitkan kredensial dynamic per job dengan TTL singkat dan hak baca saja, cabut akun bersama", true, "Benar. Dynamic secret diterbitkan vault per permintaan dengan TTL singkat dan dicabut otomatis, sehingga kebocoran berumur pendek dan teratribusi."],
            ["Buat password bersama yang lebih panjang", false, "Belum tepat. atribusi dan umur secret tidak berubah"],
            ["Beri tiap job akun permanen sendiri", false, "Belum tepat. kredensial permanen menumpuk"],
          ],
          ["Kredensial sekali pakai lebih aman.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Dynamic secret diterbitkan vault per permintaan dengan TTL singkat dan dicabut otomatis, sehingga kebocoran berumur pendek dan teratribusi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Dynamic secret untuk laporan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Kredensial job", terima: ["Dynamic dari vault, TTL singkat, hak baca saja"], opsi: ["Dynamic dari vault, TTL singkat, hak baca saja", "Akun bersama permanen hak penuh"] },
            { label: "Akun lama", terima: ["Dicabut setelah migrasi terverifikasi"], opsi: ["Dicabut setelah migrasi terverifikasi", "Tetap aktif untuk jaga-jaga"] },
          ],
          "Kredensial job: {0}. Akun lama: {1}.",
          ["Kredensial sekali pakai lebih aman.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Dynamic secret diterbitkan vault per permintaan dengan TTL singkat dan dicabut otomatis, sehingga kebocoran berumur pendek dan teratribusi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Dynamic secret diterbitkan vault per permintaan dengan TTL singkat dan dicabut otomatis, sehingga kebocoran berumur pendek dan teratribusi.",
      ["TTL singkat membatasi bocor", "Atribusi per job", "Hak seminimal kebutuhan"]
    ),
    sesi(
      "Leak scanning di repositori",
      "Secret scanning menemukan token cloud aktif di commit lama repositori aplikasi e-commerce. Developer mengusulkan force-push menghapus commit itu agar bersih.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Leak scanning di repositori",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Token cloud aktif di commit lama", "secret hidup terekspos"],
            ["Secret scanning aktif di repositori", "deteksi bekerja"],
            ["Usulan force-push sebagai satu-satunya tindakan", "token tetap berlaku"],
            ["Token terikat satu layanan saja", "dampak lebih terbatas"],
            ["Belum ada pre-commit scanning", "kebocoran bisa berulang"],
          ],
          [0, 2, 4],
          ["Rotasi dulu, bersih-bersih kemudian.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Token yang pernah ter-commit dianggap bocor: cabut dan rotasi dulu, periksa log, baru bersihkan riwayat dan pasang pencegahan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Leak scanning di repositori",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Cabut dan rotasi token, periksa log pemakaian, bersihkan riwayat, dan aktifkan scanning pencegahan", true, "Benar. Token yang pernah ter-commit dianggap bocor: cabut dan rotasi dulu, periksa log, baru bersihkan riwayat dan pasang pencegahan."],
            ["Force-push saja lalu selesai", false, "Belum tepat. token bocor tetap bisa dipakai siapa pun yang menyalinnya"],
            ["Tunggu token kedaluwarsa sendiri", false, "Belum tepat. jendela penyalahgunaan dibiarkan"],
          ],
          ["Rotasi dulu, bersih-bersih kemudian.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Token yang pernah ter-commit dianggap bocor: cabut dan rotasi dulu, periksa log, baru bersihkan riwayat dan pasang pencegahan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Leak scanning di repositori",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Urutan respons", terima: ["Cabut dan rotasi, periksa log, bersihkan riwayat"], opsi: ["Cabut dan rotasi, periksa log, bersihkan riwayat", "Hapus commit lalu diam"] },
            { label: "Pencegahan", terima: ["Pre-commit dan CI secret scanning"], opsi: ["Pre-commit dan CI secret scanning", "Peringatan lisan ke developer"] },
          ],
          "Urutan respons: {0}. Pencegahan: {1}.",
          ["Rotasi dulu, bersih-bersih kemudian.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Token yang pernah ter-commit dianggap bocor: cabut dan rotasi dulu, periksa log, baru bersihkan riwayat dan pasang pencegahan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Token yang pernah ter-commit dianggap bocor: cabut dan rotasi dulu, periksa log, baru bersihkan riwayat dan pasang pencegahan.",
      ["Commit berarti bocor", "Rotasi sebelum cleanup", "Scanning mencegah ulang"]
    ),
    sesi(
      "Workload identity tanpa kunci statis",
      "Layanan di cloud perusahaan manufaktur memakai file kunci service account yang diunduh dan disimpan di server. Kunci itu tidak pernah kedaluwarsa dan sudah tersalin ke backup.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Workload identity tanpa kunci statis",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Platform cloud mendukung identitas workload", "jalur migrasi tersedia"],
            ["File kunci service account di server", "kredensial statis bisa disalin"],
            ["Kunci tidak pernah kedaluwarsa", "risiko tanpa batas waktu"],
            ["Layanan berjalan di platform yang sama", "token platform bisa diterbitkan"],
            ["Kunci ikut masuk backup", "salinan menyebar"],
          ],
          [1, 2, 4],
          ["Tanpa kunci statis, tanpa salinan bocor.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Workload identity memberi token berumur pendek dari platform tanpa kunci statis yang bisa disalin dan bocor.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Workload identity tanpa kunci statis",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Migrasi ke workload identity bertoken pendek, lalu hapus dan cabut kunci statis lama", true, "Benar. Workload identity memberi token berumur pendek dari platform tanpa kunci statis yang bisa disalin dan bocor."],
            ["Rotasi file kunci tiap tahun saja", false, "Belum tepat. kunci statis tetap bisa disalin"],
            ["Simpan kunci di folder tersembunyi", false, "Belum tepat. penyembunyian bukan kontrol"],
          ],
          ["Tanpa kunci statis, tanpa salinan bocor.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Workload identity memberi token berumur pendek dari platform tanpa kunci statis yang bisa disalin dan bocor.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Workload identity tanpa kunci statis",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Identitas layanan", terima: ["Token platform berumur pendek"], opsi: ["Token platform berumur pendek", "File kunci statis di server"] },
            { label: "Kunci lama", terima: ["Dicabut setelah migrasi terverifikasi"], opsi: ["Dicabut setelah migrasi terverifikasi", "Disimpan untuk keadaan darurat"] },
          ],
          "Identitas layanan: {0}. Kunci lama: {1}.",
          ["Tanpa kunci statis, tanpa salinan bocor.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Workload identity memberi token berumur pendek dari platform tanpa kunci statis yang bisa disalin dan bocor.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Workload identity memberi token berumur pendek dari platform tanpa kunci statis yang bisa disalin dan bocor.",
      ["Token pendek dari platform", "Hapus kunci statis", "Verifikasi sebelum cabut"]
    ),
    sesi(
      "Break glass saat vault tumbang",
      "Vault perusahaan ritel di Semarang tumbang saat promo besar dan aplikasi tidak bisa mengambil secret. Prosedur break glass ada tetapi belum pernah diuji dan segelnya tidak tercatat.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Break glass saat vault tumbang",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Prosedur break glass belum pernah diuji", "krisis pertama jadi uji coba"],
            ["Segel kredensial darurat tidak tercatat", "pemakaian tak terdeteksi"],
            ["Prosedur break glass tertulis", "dasar pengendalian ada"],
            ["Tidak ada alarm saat akses darurat dipakai", "penyalahgunaan senyap"],
            ["Vault punya mode ketersediaan tinggi", "gangguan lebih jarang"],
          ],
          [0, 1, 3],
          ["Darurat tetap harus tercatat.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Break glass adalah akses darurat terkendali: tersegel, tercatat, beralarm, dan diuji berkala agar krisis tidak berubah jadi kebocoran.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Break glass saat vault tumbang",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Gunakan break glass sesuai prosedur dengan pencatatan dan alarm, lalu rotasi kredensial darurat dan uji ulang prosedurnya", true, "Benar. Break glass adalah akses darurat terkendali: tersegel, tercatat, beralarm, dan diuji berkala agar krisis tidak berubah jadi kebocoran."],
            ["Bagikan password admin ke semua tim", false, "Belum tepat. akses darurat tak terkendali"],
            ["Matikan autentikasi vault sementara", false, "Belum tepat. membuka semua secret"],
          ],
          ["Darurat tetap harus tercatat.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Break glass adalah akses darurat terkendali: tersegel, tercatat, beralarm, dan diuji berkala agar krisis tidak berubah jadi kebocoran.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Break glass saat vault tumbang",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Akses darurat", terima: ["Tersegel, tercatat, beralarm, diuji berkala"], opsi: ["Tersegel, tercatat, beralarm, diuji berkala", "Password admin dibagikan bebas"] },
            { label: "Setelah krisis", terima: ["Rotasi kredensial darurat dan tinjau log"], opsi: ["Rotasi kredensial darurat dan tinjau log", "Lupakan karena layanan sudah pulih"] },
          ],
          "Akses darurat: {0}. Setelah krisis: {1}.",
          ["Darurat tetap harus tercatat.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Break glass adalah akses darurat terkendali: tersegel, tercatat, beralarm, dan diuji berkala agar krisis tidak berubah jadi kebocoran.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Break glass adalah akses darurat terkendali: tersegel, tercatat, beralarm, dan diuji berkala agar krisis tidak berubah jadi kebocoran.",
      ["Segel dan alarm darurat", "Uji prosedur berkala", "Rotasi setelah dipakai"]
    ),
    sesi(
      "Audit akses secret",
      "Audit menemukan akun layanan lama masih membaca secret produksi tiap malam padahal aplikasinya sudah dimatikan setahun lalu. Tidak ada yang tahu siapa pemiliknya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Audit akses secret",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Akun layanan aplikasi mati masih membaca secret", "akses yatim aktif"],
            ["Audit log vault lengkap", "bukti akses tersedia"],
            ["Pemilik policy tidak diketahui", "tidak ada penanggung jawab"],
            ["Secret terpisah per lingkungan", "produksi terisolasi"],
            ["Tinjauan akses belum pernah dilakukan", "akses menumpuk"],
          ],
          [0, 2, 4],
          ["Akses tanpa pemilik harus dicabut.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Audit log vault menunjukkan siapa membaca secret apa; akses yatim dicabut dan kepemilikan tiap policy ditinjau berkala.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Audit akses secret",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Cabut akses akun yatim, tetapkan pemilik tiap policy, dan jadwalkan tinjauan akses berkala", true, "Benar. Audit log vault menunjukkan siapa membaca secret apa; akses yatim dicabut dan kepemilikan tiap policy ditinjau berkala."],
            ["Biarkan karena mungkin masih dibutuhkan", false, "Belum tepat. akses tak dikenal ke secret produksi"],
            ["Ganti nama akun agar terlihat resmi", false, "Belum tepat. masalah kepemilikan tidak selesai"],
          ],
          ["Akses tanpa pemilik harus dicabut.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Audit log vault menunjukkan siapa membaca secret apa; akses yatim dicabut dan kepemilikan tiap policy ditinjau berkala.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Audit akses secret",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Akses yatim", terima: ["Dicabut dan diverifikasi tidak ada dampak"], opsi: ["Dicabut dan diverifikasi tidak ada dampak", "Dibiarkan sampai ada yang protes"] },
            { label: "Tinjauan akses", terima: ["Berkala dengan pemilik policy yang jelas"], opsi: ["Berkala dengan pemilik policy yang jelas", "Sekali saat audit saja"] },
          ],
          "Akses yatim: {0}. Tinjauan akses: {1}.",
          ["Akses tanpa pemilik harus dicabut.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Audit log vault menunjukkan siapa membaca secret apa; akses yatim dicabut dan kepemilikan tiap policy ditinjau berkala.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Audit log vault menunjukkan siapa membaca secret apa; akses yatim dicabut dan kepemilikan tiap policy ditinjau berkala.",
      ["Log audit adalah bukti", "Cabut akses yatim", "Pemilik policy jelas"]
    ),
    sesi(
      "Expiry token integrasi",
      "Token integrasi mitra pembayaran perusahaan travel tidak punya tanggal kedaluwarsa dan sudah dipakai empat tahun. Mitra menolak rotasi karena takut layanan putus.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Expiry token integrasi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Mitra mendukung dua token aktif", "tumpang tindih memungkinkan rotasi mulus"],
            ["Token tanpa kedaluwarsa empat tahun", "umur secret tak terbatas"],
            ["Rotasi ditolak karena takut putus", "tidak ada rencana transisi"],
            ["Pemakaian token tercatat di log", "transisi bisa dipantau"],
            ["Token yang sama untuk semua lingkungan", "uji coba menyentuh produksi"],
          ],
          [1, 2, 4],
          ["Rotasi bisa tanpa putus layanan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Expiry dan rotasi terjadwal dengan masa tumpang tindih menjaga layanan tetap jalan sambil membatasi umur secret.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Expiry token integrasi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Rotasi dengan dua token tumpang tindih, pantau log sampai token lama sepi, lalu cabut dan tetapkan expiry", true, "Benar. Expiry dan rotasi terjadwal dengan masa tumpang tindih menjaga layanan tetap jalan sambil membatasi umur secret."],
            ["Biarkan token selamanya demi stabilitas", false, "Belum tepat. kebocoran berdampak tanpa batas"],
            ["Cabut token lama mendadak malam ini", false, "Belum tepat. layanan putus tanpa transisi"],
          ],
          ["Rotasi bisa tanpa putus layanan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Expiry dan rotasi terjadwal dengan masa tumpang tindih menjaga layanan tetap jalan sambil membatasi umur secret.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Expiry token integrasi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Cara rotasi", terima: ["Token baru tumpang tindih, pantau, cabut lama"], opsi: ["Token baru tumpang tindih, pantau, cabut lama", "Cabut mendadak tanpa pemberitahuan"] },
            { label: "Kebijakan token", terima: ["Expiry dan rotasi terjadwal"], opsi: ["Expiry dan rotasi terjadwal", "Tanpa kedaluwarsa selamanya"] },
          ],
          "Cara rotasi: {0}. Kebijakan token: {1}.",
          ["Rotasi bisa tanpa putus layanan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Expiry dan rotasi terjadwal dengan masa tumpang tindih menjaga layanan tetap jalan sambil membatasi umur secret.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Expiry dan rotasi terjadwal dengan masa tumpang tindih menjaga layanan tetap jalan sambil membatasi umur secret.",
      ["Tumpang tindih anti putus", "Expiry membatasi umur", "Pantau log transisi"]
    ),
  ],
  72: [
    sesi(
      "Aturan 3-2-1 untuk data klinik",
      "Klinik di Yogyakarta menyimpan backup rekam medis hanya di NAS yang sama dengan server utama. Ransomware atau kebakaran akan menghapus data dan backup sekaligus.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Aturan 3-2-1 untuk data klinik",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Backup hanya di NAS ruang server yang sama", "bencana yang sama menghapus keduanya"],
            ["Backup berjalan otomatis tiap malam", "jadwal konsisten"],
            ["Hanya satu salinan backup", "tidak ada cadangan bila rusak"],
            ["Backup terenkripsi", "kerahasiaan terjaga"],
            ["Backup terhubung selalu ke jaringan", "ransomware bisa menjangkau"],
          ],
          [0, 2, 4],
          ["Satu lokasi berarti satu titik gagal.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Aturan 3-2-1: tiga salinan, dua media berbeda, satu di lokasi lain, agar satu bencana tidak menghapus semuanya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Aturan 3-2-1 untuk data klinik",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tambah salinan di media berbeda dan satu salinan di luar lokasi, lalu uji restore-nya", true, "Benar. Aturan 3-2-1: tiga salinan, dua media berbeda, satu di lokasi lain, agar satu bencana tidak menghapus semuanya."],
            ["Beli NAS lebih besar di ruangan sama", false, "Belum tepat. titik gagal lokasi tidak berubah"],
            ["Backup dua kali sehari ke NAS sama", false, "Belum tepat. frekuensi tidak mengganti pemisahan lokasi"],
          ],
          ["Satu lokasi berarti satu titik gagal.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Aturan 3-2-1: tiga salinan, dua media berbeda, satu di lokasi lain, agar satu bencana tidak menghapus semuanya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Aturan 3-2-1 untuk data klinik",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Susunan salinan", terima: ["Tiga salinan, dua media, satu di luar lokasi"], opsi: ["Tiga salinan, dua media, satu di luar lokasi", "Satu salinan di NAS yang sama"] },
            { label: "Verifikasi", terima: ["Uji restore berkala terdokumentasi"], opsi: ["Uji restore berkala terdokumentasi", "Percaya laporan backup sukses saja"] },
          ],
          "Susunan salinan: {0}. Verifikasi: {1}.",
          ["Satu lokasi berarti satu titik gagal.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Aturan 3-2-1: tiga salinan, dua media berbeda, satu di lokasi lain, agar satu bencana tidak menghapus semuanya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Aturan 3-2-1: tiga salinan, dua media berbeda, satu di lokasi lain, agar satu bencana tidak menghapus semuanya.",
      ["3-2-1 memisah risiko", "Luar lokasi wajib", "Uji restore membuktikan"]
    ),
    sesi(
      "Immutable backup lawan ransomware",
      "Perusahaan distribusi di Bekasi backup-nya bisa dihapus oleh akun admin yang sama dengan produksi. Ransomware modern memburu dan menghapus backup lebih dulu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Immutable backup lawan ransomware",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Backup harian berjalan sukses", "dasar pemulihan ada"],
            ["Akun admin produksi bisa menghapus backup", "ransomware memakai akun itu"],
            ["Tidak ada masa kunci retensi", "backup bisa dimusnahkan kapan pun"],
            ["Ada salinan di cloud", "pemisahan lokasi membantu"],
            ["Kredensial backup sama dengan produksi", "satu bocor, semua jatuh"],
          ],
          [1, 2, 4],
          ["Backup yang tak bisa dihapus admin.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Immutable backup tidak bisa diubah atau dihapus selama masa retensi, bahkan oleh admin, sehingga ransomware tidak bisa memusnahkannya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Immutable backup lawan ransomware",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Aktifkan immutability dengan masa kunci, pisahkan kredensial backup, dan uji restore dari salinan terkunci", true, "Benar. Immutable backup tidak bisa diubah atau dihapus selama masa retensi, bahkan oleh admin, sehingga ransomware tidak bisa memusnahkannya."],
            ["Sembunyikan folder backup dari admin", false, "Belum tepat. penyembunyian bukan immutability"],
            ["Backup lebih sering saja", false, "Belum tepat. frekuensi tidak mencegah penghapusan"],
          ],
          ["Backup yang tak bisa dihapus admin.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Immutable backup tidak bisa diubah atau dihapus selama masa retensi, bahkan oleh admin, sehingga ransomware tidak bisa memusnahkannya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Immutable backup lawan ransomware",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perlindungan backup", terima: ["Immutable terkunci selama retensi"], opsi: ["Immutable terkunci selama retensi", "Bisa dihapus admin kapan pun"] },
            { label: "Kredensial backup", terima: ["Terpisah dari produksi dengan MFA"], opsi: ["Terpisah dari produksi dengan MFA", "Sama dengan akun admin produksi"] },
          ],
          "Perlindungan backup: {0}. Kredensial backup: {1}.",
          ["Backup yang tak bisa dihapus admin.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Immutable backup tidak bisa diubah atau dihapus selama masa retensi, bahkan oleh admin, sehingga ransomware tidak bisa memusnahkannya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Immutable backup tidak bisa diubah atau dihapus selama masa retensi, bahkan oleh admin, sehingga ransomware tidak bisa memusnahkannya.",
      ["Immutability melawan ransomware", "Pisahkan kredensial", "Uji restore terkunci"]
    ),
    sesi(
      "Restore test yang membuktikan",
      "Laporan backup perusahaan asuransi selalu hijau selama setahun, tetapi belum pernah ada yang benar-benar me-restore. Saat server rusak, backup ternyata korup sejak lama.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Restore test yang membuktikan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Restore belum pernah diuji setahun", "keberhasilan belum terbukti"],
            ["Backup korup tidak terdeteksi", "laporan hijau menipu"],
            ["Backup terjadwal dan terpantau", "proses berjalan"],
            ["Tidak ada lingkungan uji restore", "pengujian sulit dilakukan"],
            ["Retensi backup cukup panjang", "pilihan titik pulih banyak"],
          ],
          [0, 1, 3],
          ["Backup belum teruji adalah harapan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Backup hanya terbukti saat restore berhasil; uji restore berkala ke lingkungan terisolasi membuktikan data bisa kembali.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Restore test yang membuktikan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Jadwalkan uji restore berkala ke lingkungan terisolasi dengan kriteria keberhasilan dan catat hasilnya", true, "Benar. Backup hanya terbukti saat restore berhasil; uji restore berkala ke lingkungan terisolasi membuktikan data bisa kembali."],
            ["Percaya laporan hijau saja", false, "Belum tepat. korupsi backup tidak terlihat"],
            ["Uji restore hanya saat bencana", false, "Belum tepat. terlambat menemukan masalah"],
          ],
          ["Backup belum teruji adalah harapan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Backup hanya terbukti saat restore berhasil; uji restore berkala ke lingkungan terisolasi membuktikan data bisa kembali.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Restore test yang membuktikan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Uji restore", terima: ["Berkala ke lingkungan terisolasi, hasil dicatat"], opsi: ["Berkala ke lingkungan terisolasi, hasil dicatat", "Tidak pernah, percaya laporan saja"] },
            { label: "Kriteria sukses", terima: ["Aplikasi hidup dan data terverifikasi"], opsi: ["Aplikasi hidup dan data terverifikasi", "File backup ada saja"] },
          ],
          "Uji restore: {0}. Kriteria sukses: {1}.",
          ["Backup belum teruji adalah harapan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Backup hanya terbukti saat restore berhasil; uji restore berkala ke lingkungan terisolasi membuktikan data bisa kembali.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Backup hanya terbukti saat restore berhasil; uji restore berkala ke lingkungan terisolasi membuktikan data bisa kembali.",
      ["Restore membuktikan backup", "Uji berkala terjadwal", "Kriteria sukses jelas"]
    ),
    sesi(
      "RPO dan RTO layanan kasir",
      "Ritel di Makassar belum menetapkan berapa data transaksi boleh hilang dan berapa lama kasir boleh mati. Backup harian berarti data sehari bisa hilang saat bencana.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: RPO dan RTO layanan kasir",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["RPO dan RTO belum ditetapkan", "desain tanpa target"],
            ["Transaksi tercatat di sistem pusat", "data sumber jelas"],
            ["Backup harian untuk transaksi tiap menit", "kehilangan data sehari mungkin"],
            ["Ada koneksi cadangan antar toko", "pemulihan terbantu"],
            ["Tidak ada perkiraan waktu restore", "RTO tidak diketahui"],
          ],
          [0, 2, 4],
          ["Target bisnis menentukan desain backup.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "RPO membatasi data yang boleh hilang, RTO membatasi lama layanan mati; keduanya menentukan frekuensi backup dan kecepatan restore.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: RPO dan RTO layanan kasir",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tetapkan RPO dan RTO bersama bisnis, sesuaikan frekuensi backup dan metode restore, lalu uji terhadap target", true, "Benar. RPO membatasi data yang boleh hilang, RTO membatasi lama layanan mati; keduanya menentukan frekuensi backup dan kecepatan restore."],
            ["Backup sesering mungkin tanpa target", false, "Belum tepat. biaya tanpa arah dan belum tentu cukup"],
            ["Tetapkan RTO saja tanpa RPO", false, "Belum tepat. kehilangan data tidak dibatasi"],
          ],
          ["Target bisnis menentukan desain backup.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "RPO membatasi data yang boleh hilang, RTO membatasi lama layanan mati; keduanya menentukan frekuensi backup dan kecepatan restore.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan RPO dan RTO layanan kasir",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Target pemulihan", terima: ["RPO dan RTO disepakati bisnis"], opsi: ["RPO dan RTO disepakati bisnis", "Mengikuti kebiasaan backup harian"] },
            { label: "Desain backup", terima: ["Frekuensi dan restore memenuhi target teruji"], opsi: ["Frekuensi dan restore memenuhi target teruji", "Sebisanya saja tanpa pengukuran"] },
          ],
          "Target pemulihan: {0}. Desain backup: {1}.",
          ["Target bisnis menentukan desain backup.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "RPO membatasi data yang boleh hilang, RTO membatasi lama layanan mati; keduanya menentukan frekuensi backup dan kecepatan restore.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "RPO membatasi data yang boleh hilang, RTO membatasi lama layanan mati; keduanya menentukan frekuensi backup dan kecepatan restore.",
      ["RPO soal data hilang", "RTO soal lama mati", "Uji terhadap target"]
    ),
    sesi(
      "Air gap untuk arsip penting",
      "Arsip dokumen hukum perusahaan konstruksi hanya ada di penyimpanan yang selalu terhubung jaringan. Serangan yang masuk jaringan bisa mengenkripsi arsip dan backup-nya sekaligus.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Air gap untuk arsip penting",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Arsip terenkripsi saat tersimpan", "kerahasiaan terjaga"],
            ["Semua salinan terhubung jaringan", "satu serangan menjangkau semua"],
            ["Tidak ada salinan offline", "tidak ada jalan pulih bersih"],
            ["Akses arsip terbatas dan tercatat", "kontrol akses baik"],
            ["Arsip hukum wajib simpan bertahun-tahun", "kehilangan berdampak hukum"],
          ],
          [1, 2, 4],
          ["Terputus dari jaringan, aman dari serangan jaringan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Air gap memisahkan salinan secara fisik atau logis dari jaringan sehingga serangan jaringan tidak bisa menjangkaunya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Air gap untuk arsip penting",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Buat salinan air-gapped berkala dengan prosedur rotasi media dan uji baca, simpan di lokasi aman terpisah", true, "Benar. Air gap memisahkan salinan secara fisik atau logis dari jaringan sehingga serangan jaringan tidak bisa menjangkaunya."],
            ["Tambah salinan cloud yang selalu terhubung", false, "Belum tepat. tetap terjangkau serangan jaringan"],
            ["Kompres arsip agar muat lebih banyak", false, "Belum tepat. ukuran bukan masalahnya"],
          ],
          ["Terputus dari jaringan, aman dari serangan jaringan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Air gap memisahkan salinan secara fisik atau logis dari jaringan sehingga serangan jaringan tidak bisa menjangkaunya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Air gap untuk arsip penting",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Salinan arsip", terima: ["Air-gapped, dirotasi, diuji baca berkala"], opsi: ["Air-gapped, dirotasi, diuji baca berkala", "Selalu terhubung jaringan"] },
            { label: "Penyimpanan media", terima: ["Lokasi aman terpisah dengan catatan akses"], opsi: ["Lokasi aman terpisah dengan catatan akses", "Di laci meja admin"] },
          ],
          "Salinan arsip: {0}. Penyimpanan media: {1}.",
          ["Terputus dari jaringan, aman dari serangan jaringan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Air gap memisahkan salinan secara fisik atau logis dari jaringan sehingga serangan jaringan tidak bisa menjangkaunya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Air gap memisahkan salinan secara fisik atau logis dari jaringan sehingga serangan jaringan tidak bisa menjangkaunya.",
      ["Air gap memutus jangkauan", "Rotasi media teratur", "Uji baca berkala"]
    ),
    sesi(
      "Versioning melawan penghapusan",
      "Karyawan perusahaan media di Jakarta tidak sengaja menghapus folder proyek dan sinkronisasi cloud menyebarkan penghapusan ke semua perangkat. Tidak ada versi lama yang tersisa.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Versioning melawan penghapusan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Penghapusan tersinkron ke semua perangkat", "kesalahan menyebar seketika"],
            ["Tidak ada riwayat versi", "titik pulih tidak ada"],
            ["File tersimpan di cloud terpusat", "pengelolaan mudah"],
            ["Sinkronisasi dianggap backup", "kesalahpahaman berbahaya"],
            ["Akses folder terbatas tim proyek", "paparan terbatas"],
          ],
          [0, 1, 3],
          ["Sinkronisasi bukan backup.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Versioning menyimpan riwayat versi file sehingga penghapusan dan perubahan buruk bisa dipulihkan ke titik sebelum kejadian.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Versioning melawan penghapusan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Aktifkan versioning dengan retensi cukup, latih pemulihan versi, dan pisahkan backup dari sinkronisasi", true, "Benar. Versioning menyimpan riwayat versi file sehingga penghapusan dan perubahan buruk bisa dipulihkan ke titik sebelum kejadian."],
            ["Minta karyawan lebih hati-hati saja", false, "Belum tepat. kesalahan manusia pasti terulang"],
            ["Matikan sinkronisasi sepenuhnya", false, "Belum tepat. kolaborasi rusak tanpa menyelesaikan versi"],
          ],
          ["Sinkronisasi bukan backup.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Versioning menyimpan riwayat versi file sehingga penghapusan dan perubahan buruk bisa dipulihkan ke titik sebelum kejadian.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Versioning melawan penghapusan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perlindungan file", terima: ["Versioning berretensi plus backup terpisah"], opsi: ["Versioning berretensi plus backup terpisah", "Sinkronisasi saja dianggap backup"] },
            { label: "Pemulihan", terima: ["Kembalikan versi sebelum penghapusan"], opsi: ["Kembalikan versi sebelum penghapusan", "Minta karyawan menggambar ulang"] },
          ],
          "Perlindungan file: {0}. Pemulihan: {1}.",
          ["Sinkronisasi bukan backup.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Versioning menyimpan riwayat versi file sehingga penghapusan dan perubahan buruk bisa dipulihkan ke titik sebelum kejadian.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Versioning menyimpan riwayat versi file sehingga penghapusan dan perubahan buruk bisa dipulihkan ke titik sebelum kejadian.",
      ["Versioning menyimpan riwayat", "Sinkronisasi menyebar kesalahan", "Retensi versi cukup"]
    ),
    sesi(
      "Enkripsi backup di perjalanan",
      "Backup database pelanggan perusahaan fintech dikirim ke penyimpanan luar tanpa enkripsi. Media backup yang hilang akan membocorkan seluruh data pelanggan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Enkripsi backup di perjalanan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Backup dikirim tanpa enkripsi", "data pelanggan terekspos"],
            ["Backup terjadwal dan terverifikasi", "proses pemulihan ada"],
            ["Kunci enkripsi belum ada", "tidak ada perlindungan"],
            ["Akses penyimpanan terbatas", "paparan lebih kecil"],
            ["Media backup berpindah tangan", "risiko hilang dan dicuri"],
          ],
          [0, 2, 4],
          ["Backup bocor sama dengan database bocor.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Backup harus terenkripsi saat tersimpan dan dikirim, dengan kunci yang disimpan terpisah dari backup itu sendiri.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Enkripsi backup di perjalanan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Enkripsi backup sebelum keluar, simpan kunci di vault terpisah, dan uji restore dengan kunci itu", true, "Benar. Backup harus terenkripsi saat tersimpan dan dikirim, dengan kunci yang disimpan terpisah dari backup itu sendiri."],
            ["Beri kata sandi pada nama file backup", false, "Belum tepat. bukan enkripsi"],
            ["Simpan kunci di media yang sama", false, "Belum tepat. pencuri mendapat keduanya"],
          ],
          ["Backup bocor sama dengan database bocor.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Backup harus terenkripsi saat tersimpan dan dikirim, dengan kunci yang disimpan terpisah dari backup itu sendiri.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Enkripsi backup di perjalanan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Enkripsi backup", terima: ["Terenkripsi sebelum dikirim dan disimpan"], opsi: ["Terenkripsi sebelum dikirim dan disimpan", "Polos demi kecepatan restore"] },
            { label: "Kunci enkripsi", terima: ["Di vault terpisah, teruji saat restore"], opsi: ["Di vault terpisah, teruji saat restore", "Menempel pada media backup"] },
          ],
          "Enkripsi backup: {0}. Kunci enkripsi: {1}.",
          ["Backup bocor sama dengan database bocor.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Backup harus terenkripsi saat tersimpan dan dikirim, dengan kunci yang disimpan terpisah dari backup itu sendiri.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Backup harus terenkripsi saat tersimpan dan dikirim, dengan kunci yang disimpan terpisah dari backup itu sendiri.",
      ["Enkripsi backup wajib", "Kunci terpisah dari data", "Uji restore berkunci"]
    ),
    sesi(
      "Recovery runbook tengah malam",
      "Server sekolah di Bogor rusak menjelang ujian daring. Teknisi baru tidak tahu urutan restore, lokasi kredensial, dan kontak vendor karena semuanya di kepala karyawan lama.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Recovery runbook tengah malam",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Backup tersedia dan teruji", "bahan pemulihan siap"],
            ["Urutan restore hanya di kepala satu orang", "titik gagal manusia"],
            ["Lokasi kredensial tidak tercatat aman", "pemulihan berhenti"],
            ["Teknisi baru kompeten teknis", "tinggal butuh panduan"],
            ["Kontak vendor tidak diketahui", "eskalasi terlambat"],
          ],
          [1, 2, 4],
          ["Runbook untuk orang lelah tengah malam.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Runbook pemulihan menulis urutan sistem, akses, kontak, dan kriteria verifikasi agar orang baru pun bisa memulihkan layanan di tengah krisis.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Recovery runbook tengah malam",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tulis runbook berisi urutan dependensi, akses vault, kontak, dan kriteria verifikasi, lalu uji dalam latihan", true, "Benar. Runbook pemulihan menulis urutan sistem, akses, kontak, dan kriteria verifikasi agar orang baru pun bisa memulihkan layanan di tengah krisis."],
            ["Minta karyawan lama selalu siaga telepon", false, "Belum tepat. ketergantungan satu orang berlanjut"],
            ["Tulis runbook sekali dan simpan selamanya", false, "Belum tepat. runbook usang memberi keyakinan palsu"],
          ],
          ["Runbook untuk orang lelah tengah malam.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Runbook pemulihan menulis urutan sistem, akses, kontak, dan kriteria verifikasi agar orang baru pun bisa memulihkan layanan di tengah krisis.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Recovery runbook tengah malam",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi runbook", terima: ["Urutan, akses, kontak, kriteria verifikasi"], opsi: ["Urutan, akses, kontak, kriteria verifikasi", "Daftar server saja"] },
            { label: "Pemeliharaan", terima: ["Diuji dan diperbarui tiap arsitektur berubah"], opsi: ["Diuji dan diperbarui tiap arsitektur berubah", "Ditulis sekali untuk selamanya"] },
          ],
          "Isi runbook: {0}. Pemeliharaan: {1}.",
          ["Runbook untuk orang lelah tengah malam.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Runbook pemulihan menulis urutan sistem, akses, kontak, dan kriteria verifikasi agar orang baru pun bisa memulihkan layanan di tengah krisis.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Runbook pemulihan menulis urutan sistem, akses, kontak, dan kriteria verifikasi agar orang baru pun bisa memulihkan layanan di tengah krisis.",
      ["Urutan dependensi jelas", "Akses dan kontak tercatat", "Runbook diuji berkala"]
    ),
  ],
}
