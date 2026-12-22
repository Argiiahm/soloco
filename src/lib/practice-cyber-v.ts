import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 43-44 (16 lesson): Vulnerability Assessment dan Security Testing.
   Pentest dan CTF hanya lab legal berizin dan target simulasi:
   fokus metodologi, scope, bukti, dan remediasi. */

export const PRACTICE_CYBER_V: Record<number, PracticeSession[]> = {
  43: [
    // Scanner
    sesi(
      "Scanner menemukan dugaan",
      "Scanner kerentanan memindai 300 server kampus dan menghasilkan 4.000 temuan mentah.",
      "Kamu bisa mengenali bukti Scanner, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Scanner",
          "Tandai baris yang menjadi bukti atau tanda penting Scanner pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Temuan terduplikasi di banyak host sejenis", "perlu deduplikasi"],
            ["Kredensial pemindaian memberi hasil lebih dalam", "scan terautentikasi"],
            ["Semua temuan pasti bisa dieksploitasi", "keliru"],
            ["Aset mati ikut dilaporkan sebagai kritis", "perlu validasi aset"],
            ["Scanner menggantikan penilaian manusia", "keliru"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Scanner dari aktivitas normal di daftar itu.", "Scanner memberi dugaan, manusia memvalidasi."],
          "Scanner memberi dugaan, manusia memvalidasi. Baris yang ditandai adalah buktinya.",
          "Bukti Scanner terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Scanner",
          "Langkah pertama setelah scan selesai apa?",
          [
            ["Validasi dan deduplikasi temuan terhadap aset yang benar-benar hidup", true, "Benar. Scanner memberi dugaan, manusia memvalidasi."],
            ["Kirim 4.000 temuan mentah ke semua tim", false, "Belum tepat. Scan terautentikasi lebih dalam."],
            ["Tutup semua temuan lama otomatis", false, "Belum tepat. Scan terautentikasi lebih dalam."],
          ],
          ["Ingat tujuan Scanner pada konteks di atas.", "Scanner memberi dugaan, manusia memvalidasi."],
          "Validasi dan deduplikasi temuan terhadap aset yang benar-benar hidup.",
          "Keputusan Scanner diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Scanner",
          "Isi keputusan penerapan Scanner untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Scan terautentikasi berguna karena", terima: ["Melihat patch dan konfigurasi dari dalam host"], opsi: ["Tidak perlu izin pemilik", "Selalu bebas false positive", "Melihat patch dan konfigurasi dari dalam host"] },
            { label: "Jadwal scan yang sehat", terima: ["Rutin dan setelah perubahan besar"], opsi: ["Sekali seumur hidup", "Hanya setelah insiden", "Rutin dan setelah perubahan besar"] },
          ],
          "Scan terautentikasi berguna karena: {0}; Jadwal scan yang sehat: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Aset mati mengotori prioritas."],
          "Aset mati mengotori prioritas.",
          "Penerapan Scanner tercatat sebagai keputusan tim."
        ),
      ],
      "Scanner memberi dugaan, manusia memvalidasi. Scan terautentikasi lebih dalam.",
      ["Scanner memberi dugaan, manusia memvalidasi", "Scan terautentikasi lebih dalam", "Aset mati mengotori prioritas"]
    ),
    // CVE
    sesi(
      "CVE memberi nama pada celah",
      "Vendor mengumumkan celah baru di VPN yang dipakai kantor cabang. Tim bertanya apakah kita terdampak.",
      "Kamu bisa mengenali bukti CVE, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: CVE",
          "Tandai baris yang menjadi bukti atau tanda penting CVE pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Nomor CVE dan produk terdampak jelas", "identifikasi celah"],
            ["Versi VPN kantor termasuk yang terdampak", "paparan nyata"],
            ["Nama celah yang terdengar seram di berita", "bukan bukti paparan"],
            ["Patch vendor sudah tersedia", "jalan perbaikan"],
            ["Celah di produk yang tidak dipakai perusahaan", "tidak relevan"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda CVE dari aktivitas normal di daftar itu.", "CVE menamai celah secara baku."],
          "CVE menamai celah secara baku. Baris yang ditandai adalah buktinya.",
          "Bukti CVE terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: CVE",
          "Pertanyaan pertama soal CVE baru apa?",
          [
            ["Seberapa seram nama celahnya", false, "Belum tepat. Paparan ditentukan inventaris kita."],
            ["Siapa yang menemukan celahnya", false, "Belum tepat. Paparan ditentukan inventaris kita."],
            ["Apakah produk dan versi yang terdampak benar-benar kita pakai dan terpapar", true, "Benar. CVE menamai celah secara baku."],
          ],
          ["Ingat tujuan CVE pada konteks di atas.", "CVE menamai celah secara baku."],
          "Apakah produk dan versi yang terdampak benar-benar kita pakai dan terpapar.",
          "Keputusan CVE diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan CVE",
          "Isi keputusan penerapan CVE untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Inventaris aset yang akurat membuat", terima: ["Pencocokan CVE ke paparan jadi cepat"], opsi: ["Patch otomatis terpasang", "Pencocokan CVE ke paparan jadi cepat", "CVE tidak perlu dibaca"] },
            { label: "Belum ada patch vendor", terima: ["Terapkan mitigasi vendor dan pantau pembaruan"], opsi: ["Matikan semua layanan selamanya", "Terapkan mitigasi vendor dan pantau pembaruan", "Abaikan sampai ada patch"] },
          ],
          "Inventaris aset yang akurat membuat: {0}; Belum ada patch vendor: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Mitigasi menunggu patch tetap perlu."],
          "Mitigasi menunggu patch tetap perlu.",
          "Penerapan CVE tercatat sebagai keputusan tim."
        ),
      ],
      "CVE menamai celah secara baku. Paparan ditentukan inventaris kita.",
      ["CVE menamai celah secara baku", "Paparan ditentukan inventaris kita", "Mitigasi menunggu patch tetap perlu"]
    ),
    // CVSS
    sesi(
      "CVSS bukan prioritas tunggal",
      "Dua temuan: CVSS 9,8 di server uji terisolasi, CVSS 7,5 di VPN internet yang sedang dieksploitasi.",
      "Kamu bisa mengenali bukti CVSS, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: CVSS",
          "Tandai baris yang menjadi bukti atau tanda penting CVSS pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Skor CVSS menggambarkan keparahan teknis", "satu faktor"],
            ["VPN menghadap internet dan aktif dieksploitasi", "prioritas nyata"],
            ["Server uji tidak punya data dan terisolasi", "dampak kecil"],
            ["Skor tertinggi selalu dikerjakan pertama", "keliru"],
            ["Vektor CVSS menjelaskan syarat eksploitasi", "bahan penilaian"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda CVSS dari aktivitas normal di daftar itu.", "CVSS mengukur keparahan, bukan prioritas akhir."],
          "CVSS mengukur keparahan, bukan prioritas akhir. Baris yang ditandai adalah buktinya.",
          "Bukti CVSS terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: CVSS",
          "Temuan mana yang diperbaiki duluan?",
          [
            ["Yang paling mudah saja tanpa menilai risiko", false, "Belum tepat. Paparan dan eksploitasi menggeser urutan."],
            ["VPN CVSS 7,5 yang terpapar internet dan aktif dieksploitasi", true, "Benar. CVSS mengukur keparahan, bukan prioritas akhir."],
            ["Server uji 9,8 karena skornya terbesar", false, "Belum tepat. Paparan dan eksploitasi menggeser urutan."],
          ],
          ["Ingat tujuan CVSS pada konteks di atas.", "CVSS mengukur keparahan, bukan prioritas akhir."],
          "VPN CVSS 7,5 yang terpapar internet dan aktif dieksploitasi.",
          "Keputusan CVSS diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan CVSS",
          "Isi keputusan penerapan CVSS untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "CVSS dipakai bersama", terima: ["Paparan, eksploitasi aktif, dan kritikalitas aset"], opsi: ["Paparan, eksploitasi aktif, dan kritikalitas aset", "Warna laporan scanner", "Urutan abjad temuan"] },
            { label: "Skor CVSS berubah konteksnya bila", terima: ["Kontrol kompensasi menurunkan paparan nyata"], opsi: ["Kontrol kompensasi menurunkan paparan nyata", "Tim sedang sibuk", "Laporan dicetak ulang"] },
          ],
          "CVSS dipakai bersama: {0}; Skor CVSS berubah konteksnya bila: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Konteks aset menentukan keputusan."],
          "Konteks aset menentukan keputusan.",
          "Penerapan CVSS tercatat sebagai keputusan tim."
        ),
      ],
      "CVSS mengukur keparahan, bukan prioritas akhir. Paparan dan eksploitasi menggeser urutan.",
      ["CVSS mengukur keparahan, bukan prioritas akhir", "Paparan dan eksploitasi menggeser urutan", "Konteks aset menentukan keputusan"]
    ),
    // KEV
    sesi(
      "KEV: yang sudah dipakai penyerang",
      "Katalog KEV CISA memuat celah di gateway email perusahaan dengan tenggat perbaikan lewat.",
      "Kamu bisa mengenali bukti KEV, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: KEV",
          "Tandai baris yang menjadi bukti atau tanda penting KEV pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Celah masuk katalog eksploitasi aktif KEV", "prioritas tertinggi"],
            ["Gateway email menghadap internet", "paparan langsung"],
            ["Celah teoritis tanpa eksploitasi dikenal", "prioritas lebih rendah"],
            ["Tenggat KEV sudah terlewat", "eskalasi"],
            ["Patch tersedia dari vendor", "bisa segera ditutup"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda KEV dari aktivitas normal di daftar itu.", "KEV berarti eksploitasi sudah nyata."],
          "KEV berarti eksploitasi sudah nyata. Baris yang ditandai adalah buktinya.",
          "Bukti KEV terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: KEV",
          "Temuan KEV diperlakukan bagaimana?",
          [
            ["Prioritas darurat: patch atau mitigasi segera, eskalasi bila terlambat", true, "Benar. KEV berarti eksploitasi sudah nyata."],
            ["Antre biasa sesuai jadwal bulanan", false, "Belum tepat. Paparan internet memperparah KEV."],
            ["Tunggu sampai ada insiden dulu", false, "Belum tepat. Paparan internet memperparah KEV."],
          ],
          ["Ingat tujuan KEV pada konteks di atas.", "KEV berarti eksploitasi sudah nyata."],
          "Prioritas darurat: patch atau mitigasi segera, eskalasi bila terlambat.",
          "Keputusan KEV diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan KEV",
          "Isi keputusan penerapan KEV untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "KEV membantu karena", terima: ["Menandai celah yang terbukti dipakai penyerang"], opsi: ["Mengganti semua penilaian risiko", "Menjamin celah lain aman", "Menandai celah yang terbukti dipakai penyerang"] },
            { label: "Tidak bisa patch segera", terima: ["Isolasi atau mitigasi dan catat risiko diterima manajemen"], opsi: ["Diamkan tanpa catatan", "Matikan pemantauan", "Isolasi atau mitigasi dan catat risiko diterima manajemen"] },
          ],
          "KEV membantu karena: {0}; Tidak bisa patch segera: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Keterlambatan KEV dieskalasi."],
          "Keterlambatan KEV dieskalasi.",
          "Penerapan KEV tercatat sebagai keputusan tim."
        ),
      ],
      "KEV berarti eksploitasi sudah nyata. Paparan internet memperparah KEV.",
      ["KEV berarti eksploitasi sudah nyata", "Paparan internet memperparah KEV", "Keterlambatan KEV dieskalasi"]
    ),
    // Asset Criticality
    sesi(
      "Aset kritis, celah yang sama",
      "Celah yang sama ada di server pembayaran dan di PC lab pelatihan yang terisolasi.",
      "Kamu bisa mengenali bukti Asset Criticality, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Asset Criticality",
          "Tandai baris yang menjadi bukti atau tanda penting Asset Criticality pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Server pembayaran memproses transaksi pelanggan", "kritis"],
            ["PC lab tanpa data dan jaringan terpisah", "dampak kecil"],
            ["Database identitas karyawan", "kritis"],
            ["Printer ruang rapat", "dampak kecil"],
            ["Sistem cadangan pemulihan bencana", "kritis"],
          ],
          [0, 2, 4],
          ["Pisahkan tanda Asset Criticality dari aktivitas normal di daftar itu.", "Celah sama, dampak berbeda per aset."],
          "Celah sama, dampak berbeda per aset. Baris yang ditandai adalah buktinya.",
          "Bukti Asset Criticality terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Asset Criticality",
          "Urutan perbaikan ditentukan juga oleh apa?",
          [
            ["Umur perangkat paling tua dulu", false, "Belum tepat. Inventaris mencatat kritikalitas dan pemilik."],
            ["Lokasi ruangan paling dekat", false, "Belum tepat. Inventaris mencatat kritikalitas dan pemilik."],
            ["Kritikalitas aset: data, layanan, dan ketergantungan bisnisnya", true, "Benar. Celah sama, dampak berbeda per aset."],
          ],
          ["Ingat tujuan Asset Criticality pada konteks di atas.", "Celah sama, dampak berbeda per aset."],
          "Kritikalitas aset: data, layanan, dan ketergantungan bisnisnya.",
          "Keputusan Asset Criticality diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Asset Criticality",
          "Isi keputusan penerapan Asset Criticality untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Kritikalitas aset dicatat di", terima: ["Inventaris dengan pemilik dan klasifikasi data"], opsi: ["Laporan scanner saja", "Inventaris dengan pemilik dan klasifikasi data", "Ingatan satu orang"] },
            { label: "Aset kritis dengan celah sedang bisa", terima: ["Mengalahkan celah tinggi di aset tidak penting"], opsi: ["Diabaikan karena skornya sedang", "Mengalahkan celah tinggi di aset tidak penting", "Selalu menunggu giliran skor"] },
          ],
          "Kritikalitas aset dicatat di: {0}; Aset kritis dengan celah sedang bisa: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Prioritas mengikuti dampak bisnis."],
          "Prioritas mengikuti dampak bisnis.",
          "Penerapan Asset Criticality tercatat sebagai keputusan tim."
        ),
      ],
      "Celah sama, dampak berbeda per aset. Inventaris mencatat kritikalitas dan pemilik.",
      ["Celah sama, dampak berbeda per aset", "Inventaris mencatat kritikalitas dan pemilik", "Prioritas mengikuti dampak bisnis"]
    ),
    // Remediation SLA
    sesi(
      "SLA remediasi yang ditepati",
      "Temuan kritis di aplikasi perbankan daerah berumur 90 hari tanpa pemilik perbaikan.",
      "Kamu bisa mengenali bukti Remediation SLA, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Remediation SLA",
          "Tandai baris yang menjadi bukti atau tanda penting Remediation SLA pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["SLA kritis 14 hari disepakati manajemen", "standar waktu"],
            ["Temuan tanpa pemilik perbaikan", "penyebab keterlambatan"],
            ["Pengingat otomatis mendekati tenggat", "pengendalian SLA"],
            ["SLA dibuat tanpa persetujuan tim pelaksana", "sulit ditepati"],
            ["Pengecualian risiko ditandatangani manajemen", "jalur resmi"],
          ],
          [0, 1, 2, 4],
          ["Pisahkan tanda Remediation SLA dari aktivitas normal di daftar itu.", "SLA tanpa pemilik hanya angka."],
          "SLA tanpa pemilik hanya angka. Baris yang ditandai adalah buktinya.",
          "Bukti Remediation SLA terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Remediation SLA",
          "SLA remediasi yang sehat butuh apa?",
          [
            ["Hanya hukuman tanpa bantuan perbaikan", false, "Belum tepat. Eskalasi menjaga tenggat bermakna."],
            ["Tenggat per tingkat risiko, pemilik jelas, dan eskalasi saat terlewat", true, "Benar. SLA tanpa pemilik hanya angka."],
            ["Tenggat sama untuk semua temuan", false, "Belum tepat. Eskalasi menjaga tenggat bermakna."],
          ],
          ["Ingat tujuan Remediation SLA pada konteks di atas.", "SLA tanpa pemilik hanya angka."],
          "Tenggat per tingkat risiko, pemilik jelas, dan eskalasi saat terlewat.",
          "Keputusan Remediation SLA diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Remediation SLA",
          "Isi keputusan penerapan Remediation SLA untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "SLA terlewat ditangani dengan", terima: ["Eskalasi dan rencana perbaikan bertanggal"], opsi: ["Eskalasi dan rencana perbaikan bertanggal", "Mengubah tanggal temuan", "Menghapus temuan dari laporan"] },
            { label: "Pengecualian SLA yang sah", terima: ["Risiko diterima tertulis dengan mitigasi dan batas waktu"], opsi: ["Risiko diterima tertulis dengan mitigasi dan batas waktu", "Persetujuan lisan tanpa catatan", "Selamanya tanpa tinjauan"] },
          ],
          "SLA terlewat ditangani dengan: {0}; Pengecualian SLA yang sah: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Pengecualian resmi berbatas waktu."],
          "Pengecualian resmi berbatas waktu.",
          "Penerapan Remediation SLA tercatat sebagai keputusan tim."
        ),
      ],
      "SLA tanpa pemilik hanya angka. Eskalasi menjaga tenggat bermakna.",
      ["SLA tanpa pemilik hanya angka", "Eskalasi menjaga tenggat bermakna", "Pengecualian resmi berbatas waktu"]
    ),
    // Compensating Control
    sesi(
      "Kontrol kompensasi sementara",
      "Aplikasi warisan rumah sakit belum bisa dipatch bulan ini, tapi harus tetap berjalan untuk pasien.",
      "Kamu bisa mengenali bukti Compensating Control, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Compensating Control",
          "Tandai baris yang menjadi bukti atau tanda penting Compensating Control pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Aplikasi dipindah ke segmen jaringan terbatas", "kompensasi"],
            ["WAF dengan rule khusus celah tersebut", "kompensasi"],
            ["Mengaku sudah aman karena belum diserang", "keliru"],
            ["Akses hanya dari workstation tertentu", "kompensasi"],
            ["Menyembunyikan temuan dari audit", "melanggar"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Compensating Control dari aktivitas normal di daftar itu.", "Kompensasi menurunkan paparan, bukan menghapus celah."],
          "Kompensasi menurunkan paparan, bukan menghapus celah. Baris yang ditandai adalah buktinya.",
          "Bukti Compensating Control terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Compensating Control",
          "Kontrol kompensasi yang sah seperti apa?",
          [
            ["Menurunkan paparan nyata sambil menunggu patch, tercatat dan berbatas waktu", true, "Benar. Kompensasi menurunkan paparan, bukan menghapus celah."],
            ["Mengganti patch selamanya tanpa tinjauan", false, "Belum tepat. Berbatas waktu dan tercatat resmi."],
            ["Janji lisan tim akan berhati-hati", false, "Belum tepat. Berbatas waktu dan tercatat resmi."],
          ],
          ["Ingat tujuan Compensating Control pada konteks di atas.", "Kompensasi menurunkan paparan, bukan menghapus celah."],
          "Menurunkan paparan nyata sambil menunggu patch, tercatat dan berbatas waktu.",
          "Keputusan Compensating Control diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Compensating Control",
          "Isi keputusan penerapan Compensating Control untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Kompensasi tetap perlu", terima: ["Pemantauan ekstra dan tanggal patch yang jelas"], opsi: ["Dirahasiakan dari manajemen risiko", "Tanpa pemilik", "Pemantauan ekstra dan tanggal patch yang jelas"] },
            { label: "Setelah patch tersedia", terima: ["Patch dipasang dan kompensasi dievaluasi ulang"], opsi: ["Kompensasi dipertahankan sebagai alasan tidak patch", "Temuan ditutup tanpa uji", "Patch dipasang dan kompensasi dievaluasi ulang"] },
          ],
          "Kompensasi tetap perlu: {0}; Setelah patch tersedia: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Patch tetap tujuan akhir."],
          "Patch tetap tujuan akhir.",
          "Penerapan Compensating Control tercatat sebagai keputusan tim."
        ),
      ],
      "Kompensasi menurunkan paparan, bukan menghapus celah. Berbatas waktu dan tercatat resmi.",
      ["Kompensasi menurunkan paparan, bukan menghapus celah", "Berbatas waktu dan tercatat resmi", "Patch tetap tujuan akhir"]
    ),
    // False Negative
    sesi(
      "False negative yang berbahaya",
      "Scanner melaporkan bersih, tapi pentest lab menemukan celah otorisasi yang tidak terdeteksi scanner.",
      "Kamu bisa mengenali bukti False Negative, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: False Negative",
          "Tandai baris yang menjadi bukti atau tanda penting False Negative pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Celah logika bisnis tidak terlihat scanner", "batas scanner"],
            ["Kredensial scan kedaluwarsa tanpa disadari", "scan dangkal"],
            ["Laporan bersih berarti pasti aman", "keliru"],
            ["Aset baru belum masuk cakupan scan", "celah cakupan"],
            ["Scanner diperbarui definisinya tiap minggu", "praktik baik"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda False Negative dari aktivitas normal di daftar itu.", "Bersih di scanner bukan berarti aman."],
          "Bersih di scanner bukan berarti aman. Baris yang ditandai adalah buktinya.",
          "Bukti False Negative terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: False Negative",
          "False negative mengajarkan apa?",
          [
            ["Scanner tidak berguna sama sekali", false, "Belum tepat. Cakupan scan menentukan kejujuran hasil."],
            ["Pentest menggantikan semua pemindaian", false, "Belum tepat. Cakupan scan menentukan kejujuran hasil."],
            ["Hasil bersih scanner bukan jaminan aman; cakupan dan metode lain tetap perlu", true, "Benar. Bersih di scanner bukan berarti aman."],
          ],
          ["Ingat tujuan False Negative pada konteks di atas.", "Bersih di scanner bukan berarti aman."],
          "Hasil bersih scanner bukan jaminan aman; cakupan dan metode lain tetap perlu.",
          "Keputusan False Negative diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan False Negative",
          "Isi keputusan penerapan False Negative untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Mengurangi false negative dengan", terima: ["Scan terautentikasi, cakupan inventaris lengkap, uji manual berkala"], opsi: ["Menghapus temuan sulit", "Scan terautentikasi, cakupan inventaris lengkap, uji manual berkala", "Memindai lebih jarang"] },
            { label: "Celah logika bisnis ditemukan lewat", terima: ["Pengujian manual dan review desain"], opsi: ["Melihat warna dashboard", "Pengujian manual dan review desain", "Scanner port saja"] },
          ],
          "Mengurangi false negative dengan: {0}; Celah logika bisnis ditemukan lewat: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Metode berlapis menutup kebutaan."],
          "Metode berlapis menutup kebutaan.",
          "Penerapan False Negative tercatat sebagai keputusan tim."
        ),
      ],
      "Bersih di scanner bukan berarti aman. Cakupan scan menentukan kejujuran hasil.",
      ["Bersih di scanner bukan berarti aman", "Cakupan scan menentukan kejujuran hasil", "Metode berlapis menutup kebutaan"]
    ),
  ],
  44: [
    // Security Requirement
    sesi(
      "Requirement keamanan yang bisa diuji",
      "Fitur ekspor data pelanggan dibangun tanpa requirement otorisasi yang tertulis.",
      "Kamu bisa mengenali bukti Security Requirement, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Security Requirement",
          "Tandai baris yang menjadi bukti atau tanda penting Security Requirement pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Hanya peran admin boleh mengekspor data pelanggan", "requirement teruji"],
            ["Ekspor tercatat di audit log dengan alasan", "requirement teruji"],
            ["Aplikasi harus aman secara umum", "terlalu kabur"],
            ["Tombol ekspor berwarna biru", "bukan keamanan"],
            ["Batas jumlah baris ekspor per permintaan", "requirement teruji"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Security Requirement dari aktivitas normal di daftar itu.", "Requirement harus bisa diuji."],
          "Requirement harus bisa diuji. Baris yang ditandai adalah buktinya.",
          "Bukti Security Requirement terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Security Requirement",
          "Requirement keamanan yang baik berbentuk apa?",
          [
            ["Pernyataan spesifik yang bisa diuji lulus atau gagal", true, "Benar. Requirement harus bisa diuji."],
            ["Harapan umum agar aplikasi aman", false, "Belum tepat. Otorisasi ditulis sebelum dibangun."],
            ["Ditulis setelah fitur rilis saja", false, "Belum tepat. Otorisasi ditulis sebelum dibangun."],
          ],
          ["Ingat tujuan Security Requirement pada konteks di atas.", "Requirement harus bisa diuji."],
          "Pernyataan spesifik yang bisa diuji lulus atau gagal.",
          "Keputusan Security Requirement diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Security Requirement",
          "Isi keputusan penerapan Security Requirement untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Requirement ditulis kapan", terima: ["Sebelum dan selama desain fitur"], opsi: ["Setelah insiden saja", "Tidak perlu ditulis", "Sebelum dan selama desain fitur"] },
            { label: "Requirement tanpa test", terima: ["Mudah dilupakan dan tidak terbukti"], opsi: ["Otomatis terpenuhi", "Cukup dipresentasikan", "Mudah dilupakan dan tidak terbukti"] },
          ],
          "Requirement ditulis kapan: {0}; Requirement tanpa test: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Tanpa test, requirement hanya harapan."],
          "Tanpa test, requirement hanya harapan.",
          "Penerapan Security Requirement tercatat sebagai keputusan tim."
        ),
      ],
      "Requirement harus bisa diuji. Otorisasi ditulis sebelum dibangun.",
      ["Requirement harus bisa diuji", "Otorisasi ditulis sebelum dibangun", "Tanpa test, requirement hanya harapan"]
    ),
    // Unit Test
    sesi(
      "Unit test jalur penolakan",
      "Unit test fitur transfer hanya memeriksa transfer berhasil, tidak pernah yang harus ditolak.",
      "Kamu bisa mengenali bukti Unit Test, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Unit Test",
          "Tandai baris yang menjadi bukti atau tanda penting Unit Test pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Test: pengguna tanpa izin ditolak ekspor", "kasus negatif"],
            ["Test: nominal negatif ditolak server", "kasus negatif"],
            ["Test: halaman tampil dengan logo", "bukan keamanan"],
            ["Test: input kosong ditangani aman", "kasus tepi"],
            ["Semua test hijau berarti aman total", "keliru"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Unit Test dari aktivitas normal di daftar itu.", "Jalur penolakan sama pentingnya."],
          "Jalur penolakan sama pentingnya. Baris yang ditandai adalah buktinya.",
          "Bukti Unit Test terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Unit Test",
          "Unit test keamanan yang kurang di tim ini apa?",
          [
            ["Lebih banyak test jalur berhasil saja", false, "Belum tepat. Test negatif membuktikan kontrol bekerja."],
            ["Test warna tombol", false, "Belum tepat. Test negatif membuktikan kontrol bekerja."],
            ["Kasus penolakan: yang tidak berhak dan input jahat harus gagal dengan aman", true, "Benar. Jalur penolakan sama pentingnya."],
          ],
          ["Ingat tujuan Unit Test pada konteks di atas.", "Jalur penolakan sama pentingnya."],
          "Kasus penolakan: yang tidak berhak dan input jahat harus gagal dengan aman.",
          "Keputusan Unit Test diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Unit Test",
          "Isi keputusan penerapan Unit Test untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Test penolakan ditulis dari", terima: ["Requirement dan abuse case fitur"], opsi: ["Keluhan pengguna saja", "Requirement dan abuse case fitur", "Tebakan penguji"] },
            { label: "Test yang gagal setelah perubahan kode", terima: ["Menandakan regresi keamanan yang harus diperbaiki"], opsi: ["Diabaikan bila fitur terlihat jalan", "Menandakan regresi keamanan yang harus diperbaiki", "Dimatikan agar pipeline hijau"] },
          ],
          "Test penolakan ditulis dari: {0}; Test yang gagal setelah perubahan kode: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Pipeline merah adalah sinyal, bukan gangguan."],
          "Pipeline merah adalah sinyal, bukan gangguan.",
          "Penerapan Unit Test tercatat sebagai keputusan tim."
        ),
      ],
      "Jalur penolakan sama pentingnya. Test negatif membuktikan kontrol bekerja.",
      ["Jalur penolakan sama pentingnya", "Test negatif membuktikan kontrol bekerja", "Pipeline merah adalah sinyal, bukan gangguan"]
    ),
    // Fuzzing
    sesi(
      "Fuzzing parser unggahan",
      "Parser unggahan berkas aplikasi arsip belum pernah diberi input rusak yang acak.",
      "Kamu bisa mengenali bukti Fuzzing, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Fuzzing",
          "Tandai baris yang menjadi bukti atau tanda penting Fuzzing pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Berkas terpotong dan header rusak dikirim ke parser lab", "fuzzing"],
            ["Crash parser tercatat dan bisa direproduksi", "temuan fuzzing"],
            ["Mengunggah berkas normal berulang kali", "bukan fuzzing"],
            ["Fuzzing di server produksi pelanggan", "berbahaya"],
            ["Input penyebab crash disimpan sebagai test regresi", "tindak lanjut"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Fuzzing dari aktivitas normal di daftar itu.", "Fuzzing mencari crash sebelum penyerang."],
          "Fuzzing mencari crash sebelum penyerang. Baris yang ditandai adalah buktinya.",
          "Bukti Fuzzing terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Fuzzing",
          "Fuzzing yang aman dan berguna dilakukan bagaimana?",
          [
            ["Sekali saja lalu dianggap selesai selamanya", false, "Belum tepat. Lingkungan uji melindungi produksi."],
            ["Di lingkungan uji, input acak terstruktur, crash direproduksi dan diperbaiki", true, "Benar. Fuzzing mencari crash sebelum penyerang."],
            ["Di produksi agar realistis", false, "Belum tepat. Lingkungan uji melindungi produksi."],
          ],
          ["Ingat tujuan Fuzzing pada konteks di atas.", "Fuzzing mencari crash sebelum penyerang."],
          "Di lingkungan uji, input acak terstruktur, crash direproduksi dan diperbaiki.",
          "Keputusan Fuzzing diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Fuzzing",
          "Isi keputusan penerapan Fuzzing untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Parser yang crash oleh input rusak berisiko", terima: ["Penolakan layanan atau celah memori"], opsi: ["Penolakan layanan atau celah memori", "Hanya tampilan jelek", "Tidak ada risiko"] },
            { label: "Hasil fuzzing yang baik", terima: ["Kasus crash menjadi test regresi permanen"], opsi: ["Kasus crash menjadi test regresi permanen", "Dibuang setelah diperbaiki", "Disembunyikan dari tim"] },
          ],
          "Parser yang crash oleh input rusak berisiko: {0}; Hasil fuzzing yang baik: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Crash fuzzing menjadi test regresi."],
          "Crash fuzzing menjadi test regresi.",
          "Penerapan Fuzzing tercatat sebagai keputusan tim."
        ),
      ],
      "Fuzzing mencari crash sebelum penyerang. Lingkungan uji melindungi produksi.",
      ["Fuzzing mencari crash sebelum penyerang", "Lingkungan uji melindungi produksi", "Crash fuzzing menjadi test regresi"]
    ),
    // Abuse Case
    sesi(
      "Abuse case: fitur dipakai jahat",
      "Fitur kupon promo toko online dirancang hanya untuk pembeli jujur.",
      "Kamu bisa mengenali bukti Abuse Case, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Abuse Case",
          "Tandai baris yang menjadi bukti atau tanda penting Abuse Case pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Satu akun memakai kupon berkali-kali", "abuse case"],
            ["Bot memborong stok promo untuk dijual lagi", "abuse case"],
            ["Pembeli memakai kupon sekali sesuai syarat", "pemakaian normal"],
            ["Kupon dibagikan ke akun keluarga sendiri", "perlu aturan jelas"],
            ["Harga dimanipulasi dari sisi klien", "abuse case"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Abuse Case dari aktivitas normal di daftar itu.", "Fitur bagus bisa disalahgunakan."],
          "Fitur bagus bisa disalahgunakan. Baris yang ditandai adalah buktinya.",
          "Bukti Abuse Case terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Abuse Case",
          "Abuse case membantu tim apa?",
          [
            ["Merancang kontrol terhadap penyalahgunaan fitur sebelum rilis", true, "Benar. Fitur bagus bisa disalahgunakan."],
            ["Menyalahkan pengguna setelah rugi", false, "Belum tepat. Abuse case melahirkan kontrol konkret."],
            ["Membuat fitur lebih rumit tanpa alasan", false, "Belum tepat. Abuse case melahirkan kontrol konkret."],
          ],
          ["Ingat tujuan Abuse Case pada konteks di atas.", "Fitur bagus bisa disalahgunakan."],
          "Merancang kontrol terhadap penyalahgunaan fitur sebelum rilis.",
          "Keputusan Abuse Case diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Abuse Case",
          "Isi keputusan penerapan Abuse Case untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Kontrol dari abuse case kupon", terima: ["Batas pemakaian per akun dan validasi harga di server"], opsi: ["Percaya harga dari klien", "Sembunyikan tombol kupon", "Batas pemakaian per akun dan validasi harga di server"] },
            { label: "Abuse case ditulis bersama", terima: ["Pemilik produk, pengembang, dan keamanan"], opsi: ["Hanya tim pemasaran", "Setelah promo berjalan saja", "Pemilik produk, pengembang, dan keamanan"] },
          ],
          "Kontrol dari abuse case kupon: {0}; Abuse case ditulis bersama: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Validasi server mengalahkan manipulasi klien."],
          "Validasi server mengalahkan manipulasi klien.",
          "Penerapan Abuse Case tercatat sebagai keputusan tim."
        ),
      ],
      "Fitur bagus bisa disalahgunakan. Abuse case melahirkan kontrol konkret.",
      ["Fitur bagus bisa disalahgunakan", "Abuse case melahirkan kontrol konkret", "Validasi server mengalahkan manipulasi klien"]
    ),
    // Regression
    sesi(
      "Regresi: celah lama kembali",
      "Celah otorisasi yang diperbaiki bulan lalu muncul lagi setelah refactor besar.",
      "Kamu bisa mengenali bukti Regression, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Regression",
          "Tandai baris yang menjadi bukti atau tanda penting Regression pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Test regresi celah lama ada di pipeline", "penjaga regresi"],
            ["Refactor mengubah pemeriksaan peran", "sumber regresi"],
            ["Fitur baru tampil lebih cepat", "bukan bukti aman"],
            ["Test lama dimatikan karena mengganggu", "membuka regresi"],
            ["Perbaikan celah tanpa test pendamping", "regresi menunggu"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Regression dari aktivitas normal di daftar itu.", "Perbaikan tanpa test bisa kambuh."],
          "Perbaikan tanpa test bisa kambuh. Baris yang ditandai adalah buktinya.",
          "Bukti Regression terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Regression",
          "Agar celah yang sudah diperbaiki tidak kembali, perlu apa?",
          [
            ["Mengandalkan ingatan pengembang", false, "Belum tepat. Pipeline menjaga ingatan tim."],
            ["Melarang refactor selamanya", false, "Belum tepat. Pipeline menjaga ingatan tim."],
            ["Test regresi permanen untuk setiap perbaikan celah penting", true, "Benar. Perbaikan tanpa test bisa kambuh."],
          ],
          ["Ingat tujuan Regression pada konteks di atas.", "Perbaikan tanpa test bisa kambuh."],
          "Test regresi permanen untuk setiap perbaikan celah penting.",
          "Keputusan Regression diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Regression",
          "Isi keputusan penerapan Regression untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Test regresi dijalankan", terima: ["Otomatis di pipeline setiap perubahan"], opsi: ["Hanya bila ada insiden", "Otomatis di pipeline setiap perubahan", "Sekali setahun manual"] },
            { label: "Pipeline gagal oleh test regresi artinya", terima: ["Perubahan menghidupkan celah lama, perbaiki sebelum rilis"], opsi: ["Rilis tetap jalan", "Perubahan menghidupkan celah lama, perbaiki sebelum rilis", "Testnya yang salah selalu"] },
          ],
          "Test regresi dijalankan: {0}; Pipeline gagal oleh test regresi artinya: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Refactor wajib menghormati test keamanan."],
          "Refactor wajib menghormati test keamanan.",
          "Penerapan Regression tercatat sebagai keputusan tim."
        ),
      ],
      "Perbaikan tanpa test bisa kambuh. Pipeline menjaga ingatan tim.",
      ["Perbaikan tanpa test bisa kambuh", "Pipeline menjaga ingatan tim", "Refactor wajib menghormati test keamanan"]
    ),
    // Coverage
    sesi(
      "Coverage yang jujur",
      "Dashboard menunjukkan coverage 90 persen, tapi modul otorisasi hanya teruji 20 persen.",
      "Kamu bisa mengenali bukti Coverage, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Coverage",
          "Tandai baris yang menjadi bukti atau tanda penting Coverage pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Modul kritis coverage-nya rendah", "celah nyata"],
            ["Angka total tertolong modul tampilan", "angka menipu"],
            ["Coverage 100 persen berarti tanpa celah", "keliru"],
            ["Jalur penolakan belum teruji", "celah nyata"],
            ["Warna hijau dashboard", "bukan bukti"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Coverage dari aktivitas normal di daftar itu.", "Angka total bisa menipu."],
          "Angka total bisa menipu. Baris yang ditandai adalah buktinya.",
          "Bukti Coverage terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Coverage",
          "Coverage dibaca dengan benar bagaimana?",
          [
            ["Coverage menggantikan pengujian manual", false, "Belum tepat. Modul kritis menentukan risiko."],
            ["Per modul kritis dan jalur penolakan, bukan angka total saja", true, "Benar. Angka total bisa menipu."],
            ["Angka total tertinggi adalah tujuan akhir", false, "Belum tepat. Modul kritis menentukan risiko."],
          ],
          ["Ingat tujuan Coverage pada konteks di atas.", "Angka total bisa menipu."],
          "Per modul kritis dan jalur penolakan, bukan angka total saja.",
          "Keputusan Coverage diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Coverage",
          "Isi keputusan penerapan Coverage untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Target coverage yang sehat", terima: ["Tinggi di modul berisiko, realistis di sisanya"], opsi: ["Tinggi di modul berisiko, realistis di sisanya", "100 persen di semua baris tanpa kecuali", "Nol agar cepat rilis"] },
            { label: "Coverage tinggi tapi tanpa kasus negatif", terima: ["Kontrol keamanan belum terbukti menolak serangan"], opsi: ["Kontrol keamanan belum terbukti menolak serangan", "Sudah pasti aman", "Cukup untuk audit apa pun"] },
          ],
          "Target coverage yang sehat: {0}; Coverage tinggi tapi tanpa kasus negatif: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Coverage bukan bukti ketiadaan celah."],
          "Coverage bukan bukti ketiadaan celah.",
          "Penerapan Coverage tercatat sebagai keputusan tim."
        ),
      ],
      "Angka total bisa menipu. Modul kritis menentukan risiko.",
      ["Angka total bisa menipu", "Modul kritis menentukan risiko", "Coverage bukan bukti ketiadaan celah"]
    ),
    // Test Environment
    sesi(
      "Lingkungan uji yang aman",
      "Server uji startup berisi salinan database pelanggan asli dan terbuka ke internet.",
      "Kamu bisa mengenali bukti Test Environment, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Test Environment",
          "Tandai baris yang menjadi bukti atau tanda penting Test Environment pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Data pelanggan asli di server uji publik", "bahaya nyata"],
            ["Data uji sintetis yang menyerupai bentuk asli", "praktik aman"],
            ["Akses uji dibatasi VPN tim", "praktik aman"],
            ["Kata sandi uji sama dengan produksi", "bahaya"],
            ["Server uji lebih lambat dari produksi", "wajar"],
          ],
          [0, 1, 2, 3],
          ["Pisahkan tanda Test Environment dari aktivitas normal di daftar itu.", "Data uji bukan data asli."],
          "Data uji bukan data asli. Baris yang ditandai adalah buktinya.",
          "Bukti Test Environment terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Test Environment",
          "Lingkungan uji yang aman memakai apa?",
          [
            ["Data sintetis atau tersamar, akses terbatas, rahasia terpisah dari produksi", true, "Benar. Data uji bukan data asli."],
            ["Salinan database asli agar realistis", false, "Belum tepat. Server uji tetap target penyerang."],
            ["Kredensial produksi agar praktis", false, "Belum tepat. Server uji tetap target penyerang."],
          ],
          ["Ingat tujuan Test Environment pada konteks di atas.", "Data uji bukan data asli."],
          "Data sintetis atau tersamar, akses terbatas, rahasia terpisah dari produksi.",
          "Keputusan Test Environment diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Test Environment",
          "Isi keputusan penerapan Test Environment untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Data asli terlanjur di server uji", terima: ["Perlakukan sebagai paparan: batasi, hapus, nilai kewajiban lapor"], opsi: ["Biarkan karena hanya server uji", "Sebar ke tim lebih luas", "Perlakukan sebagai paparan: batasi, hapus, nilai kewajiban lapor"] },
            { label: "Rahasia lingkungan uji", terima: ["Berbeda dari produksi dan tetap dijaga"], opsi: ["Boleh dibagikan di grup publik", "Sama agar mudah diingat", "Berbeda dari produksi dan tetap dijaga"] },
          ],
          "Data asli terlanjur di server uji: {0}; Rahasia lingkungan uji: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Rahasia uji terpisah dari produksi."],
          "Rahasia uji terpisah dari produksi.",
          "Penerapan Test Environment tercatat sebagai keputusan tim."
        ),
      ],
      "Data uji bukan data asli. Server uji tetap target penyerang.",
      ["Data uji bukan data asli", "Server uji tetap target penyerang", "Rahasia uji terpisah dari produksi"]
    ),
    // IAST
    sesi(
      "IAST melihat dari dalam",
      "Tim ingin umpan balik keamanan saat aplikasi berjalan di pengujian, bukan hanya scan dari luar.",
      "Kamu bisa mengenali bukti IAST, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: IAST",
          "Tandai baris yang menjadi bukti atau tanda penting IAST pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Sensor di dalam aplikasi uji memantau aliran data", "IAST"],
            ["Temuan muncul saat test fungsional berjalan", "IAST"],
            ["Scan jaringan dari luar saja", "bukan IAST"],
            ["IAST menggantikan semua review kode", "keliru"],
            ["Jalur kode yang tidak teruji tidak terlihat sensor", "batas IAST"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda IAST dari aktivitas normal di daftar itu.", "IAST mengamati dari dalam aplikasi."],
          "IAST mengamati dari dalam aplikasi. Baris yang ditandai adalah buktinya.",
          "Bukti IAST terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: IAST",
          "IAST memberi nilai apa dibanding scan luar?",
          [
            ["Jaminan aplikasi bebas celah", false, "Belum tepat. Cakupan test menentukan cakupan IAST."],
            ["Tidak perlu test fungsional lagi", false, "Belum tepat. Cakupan test menentukan cakupan IAST."],
            ["Melihat perilaku aplikasi dari dalam saat diuji, dengan konteks kode", true, "Benar. IAST mengamati dari dalam aplikasi."],
          ],
          ["Ingat tujuan IAST pada konteks di atas.", "IAST mengamati dari dalam aplikasi."],
          "Melihat perilaku aplikasi dari dalam saat diuji, dengan konteks kode.",
          "Keputusan IAST diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan IAST",
          "Isi keputusan penerapan IAST untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "IAST paling berguna bila", terima: ["Test fungsional mencakup jalur penting aplikasi"], opsi: ["Hanya dipasang di produksi tanpa rencana", "Test fungsional mencakup jalur penting aplikasi", "Aplikasi tidak pernah dijalankan"] },
            { label: "Temuan IAST ditindaklanjuti dengan", terima: ["Validasi, perbaikan, dan test regresi"], opsi: ["Langsung diumumkan publik", "Validasi, perbaikan, dan test regresi", "Diabaikan karena dari sensor"] },
          ],
          "IAST paling berguna bila: {0}; Temuan IAST ditindaklanjuti dengan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Sensor membantu, bukan menggantikan penilaian."],
          "Sensor membantu, bukan menggantikan penilaian.",
          "Penerapan IAST tercatat sebagai keputusan tim."
        ),
      ],
      "IAST mengamati dari dalam aplikasi. Cakupan test menentukan cakupan IAST.",
      ["IAST mengamati dari dalam aplikasi", "Cakupan test menentukan cakupan IAST", "Sensor membantu, bukan menggantikan penilaian"]
    ),
  ],
}
