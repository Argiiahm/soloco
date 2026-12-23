import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 85-86 (16 lesson): Vulnerability Management Program dan SOC Analyst Bootcamp */

export const PRACTICE_CYBER_AQ: Record<number, PracticeSession[]> = {
  85: [
    sesi(
      "Inventaris aset yang tak lengkap",
      "Pemindaian kerentanan perusahaan manufaktur hanya mencakup server yang dikenal tim IT. Printer jaringan, server bayangan, dan perangkat cabang tak pernah terpindai.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Inventaris aset yang tak lengkap",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Server bayangan tak terpindai", "aset tak dikenal"],
            ["Perangkat cabang di luar cakupan", "titik buta geografis"],
            ["Inventaris tak pernah direkonsiliasi", "data aset basi"],
            ["Server utama terpindai rutin", "sebagian cakupan jalan"],
            ["Alat pemindai berlisensi", "kapasitas tersedia"],
          ],
          [0, 1, 2],
          ["Tak terdaftar berarti tak terlindungi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Program kerentanan mulai dari inventaris aset yang lengkap; aset tak dikenal adalah kerentanan tak terkelola.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Inventaris aset yang tak lengkap",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Rekonsiliasi inventaris dari jaringan, cloud, dan pembelian, lalu masukkan semua aset ke cakupan pemindaian", true, "Benar. Program kerentanan mulai dari inventaris aset yang lengkap; aset tak dikenal adalah kerentanan tak terkelola."],
            ["Pindai server dikenal lebih sering", false, "Belum tepat. titik buta tetap buta"],
            ["Abaikan perangkat kecil", false, "Belum tepat. printer pun bisa jadi pintu masuk"],
          ],
          ["Tak terdaftar berarti tak terlindungi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Program kerentanan mulai dari inventaris aset yang lengkap; aset tak dikenal adalah kerentanan tak terkelola.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Inventaris aset yang tak lengkap",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sumber inventaris", terima: ["Jaringan, cloud, pembelian direkonsiliasi"], opsi: ["Jaringan, cloud, pembelian direkonsiliasi", "Daftar ingatan tim IT"] },
            { label: "Cakupan pindai", terima: ["Semua aset terdaftar"], opsi: ["Semua aset terdaftar", "Server utama saja"] },
          ],
          "Sumber inventaris: {0}. Cakupan pindai: {1}.",
          ["Tak terdaftar berarti tak terlindungi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Program kerentanan mulai dari inventaris aset yang lengkap; aset tak dikenal adalah kerentanan tak terkelola.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Program kerentanan mulai dari inventaris aset yang lengkap; aset tak dikenal adalah kerentanan tak terkelola.",
      ["Inventaris fondasi program", "Aset bayangan risiko tersembunyi", "Rekonsiliasi menjaga kelengkapan"]
    ),
    sesi(
      "Jadwal pindai yang masuk akal",
      "Perusahaan memindai setahun sekali sebelum audit. Kerentanan kritis yang muncul bulan Januari baru ketahuan Desember, setelah lama dieksploitasi publik.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Jadwal pindai yang masuk akal",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Pindai setahun sekali", "jendela eksploitasi panjang"],
            ["Aset internet disamakan internal", "paparan tak dibedakan"],
            ["Temuan kritis menunggu audit", "respons terlambat"],
            ["Pemindaian tidak mengganggu operasi", "kapasitas aman"],
            ["Laporan audit rapi", "bukan ukuran perlindungan"],
          ],
          [0, 1, 2],
          ["Frekuensi mengikuti paparan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Scanning cadence harus sebanding kecepatan ancaman: aset terekspos internet dipindai jauh lebih sering daripada aset internal stabil.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Jadwal pindai yang masuk akal",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tetapkan cadence berjenjang: mingguan untuk paparan internet, bulanan internal, dan pindai khusus saat kerentanan kritis baru muncul", true, "Benar. Scanning cadence harus sebanding kecepatan ancaman: aset terekspos internet dipindai jauh lebih sering daripada aset internal stabil."],
            ["Tetap tahunan agar hemat", false, "Belum tepat. eksploitasi mendahului temuan"],
            ["Pindai semua aset tiap hari tanpa prioritas", false, "Belum tepat. kebisingan mengalahkan tindak lanjut"],
          ],
          ["Frekuensi mengikuti paparan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Scanning cadence harus sebanding kecepatan ancaman: aset terekspos internet dipindai jauh lebih sering daripada aset internal stabil.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Jadwal pindai yang masuk akal",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Aset internet", terima: ["Dipindai mingguan"], opsi: ["Dipindai mingguan", "Setahun sekali"] },
            { label: "Kerentanan kritis baru", terima: ["Pindai khusus segera"], opsi: ["Pindai khusus segera", "Menunggu jadwal rutin"] },
          ],
          "Aset internet: {0}. Kerentanan kritis baru: {1}.",
          ["Frekuensi mengikuti paparan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Scanning cadence harus sebanding kecepatan ancaman: aset terekspos internet dipindai jauh lebih sering daripada aset internal stabil.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Scanning cadence harus sebanding kecepatan ancaman: aset terekspos internet dipindai jauh lebih sering daripada aset internal stabil.",
      ["Cadence mengikuti paparan", "Tahunan terlalu lambat", "Pemicu khusus untuk kritis baru"]
    ),
    sesi(
      "Prioritas bukan sekadar skor CVSS",
      "Daftar temuan berisi ribuan item. Tim menambal berdasarkan skor CVSS tertinggi saja, sementara kerentanan yang sedang dieksploitasi di server internet menunggu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Prioritas bukan sekadar skor CVSS",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kerentanan dieksploitasi aktif menunggu", "prioritas terbalik"],
            ["Server internet tak dibedakan", "paparan diabaikan"],
            ["Ribuan temuan tanpa pengelompokan", "tim kewalahan"],
            ["Skor CVSS tersedia", "satu sinyal berguna"],
            ["Tim penambal siap bekerja", "kapasitas ada"],
          ],
          [0, 1, 2],
          ["Dieksploitasi dan terekspos duluan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Prioritization menggabungkan eksploitasi aktif, paparan, dan kritikalitas aset; skor CVSS saja tidak menunjukkan urutan kerja yang benar.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Prioritas bukan sekadar skor CVSS",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Urutkan dari eksploitasi aktif dan paparan internet, lalu kritikalitas aset, baru skor CVSS", true, "Benar. Prioritization menggabungkan eksploitasi aktif, paparan, dan kritikalitas aset; skor CVSS saja tidak menunjukkan urutan kerja yang benar."],
            ["Tambal CVSS tertinggi di mana pun", false, "Belum tepat. yang dieksploitasi tetap menunggu"],
            ["Tambal yang paling mudah dulu", false, "Belum tepat. risiko terbesar tak tersentuh"],
          ],
          ["Dieksploitasi dan terekspos duluan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Prioritization menggabungkan eksploitasi aktif, paparan, dan kritikalitas aset; skor CVSS saja tidak menunjukkan urutan kerja yang benar.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Prioritas bukan sekadar skor CVSS",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Urutan pertama", terima: ["Eksploitasi aktif dan paparan"], opsi: ["Eksploitasi aktif dan paparan", "CVSS tertinggi saja"] },
            { label: "Kritikalitas aset", terima: ["Ikut menentukan urutan"], opsi: ["Ikut menentukan urutan", "Diabaikan"] },
          ],
          "Urutan pertama: {0}. Kritikalitas aset: {1}.",
          ["Dieksploitasi dan terekspos duluan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Prioritization menggabungkan eksploitasi aktif, paparan, dan kritikalitas aset; skor CVSS saja tidak menunjukkan urutan kerja yang benar.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Prioritization menggabungkan eksploitasi aktif, paparan, dan kritikalitas aset; skor CVSS saja tidak menunjukkan urutan kerja yang benar.",
      ["CVSS satu sinyal, bukan urutan", "Eksploitasi aktif mengubah prioritas", "Paparan memperbesar urgensi"]
    ),
    sesi(
      "SLA tambal yang dilanggar diam-diam",
      "SLA menambal kerentanan kritis adalah 14 hari, tetapi rata-rata penyelesaian 90 hari dan tidak ada eskalasi. Laporan tetap hijau karena SLA tak pernah diukur.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: SLA tambal yang dilanggar diam-diam",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Rata-rata 90 hari lawan SLA 14", "pelanggaran sistemik"],
            ["Tidak ada eskalasi pelanggaran", "tak ada tekanan perbaikan"],
            ["Laporan tetap hijau", "pengukuran dimanipulasi diam"],
            ["SLA tertulis di kebijakan", "niat awal ada"],
            ["Data temuan tersedia", "pengukuran mungkin"],
          ],
          [0, 1, 2],
          ["SLA tak terukur adalah hiasan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "SLA kerentanan hanya bermakna bila diukur, dieskalasi saat dilanggar, dan dilaporkan jujur ke pemilik aset.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: SLA tambal yang dilanggar diam-diam",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Ukur kepatuhan SLA per pemilik aset, eskalasikan pelanggaran, dan laporkan angka sebenarnya", true, "Benar. SLA kerentanan hanya bermakna bila diukur, dieskalasi saat dilanggar, dan dilaporkan jujur ke pemilik aset."],
            ["Longgarkan SLA jadi 120 hari agar hijau", false, "Belum tepat. standar diturunkan menyembunyikan risiko"],
            ["Hapus SLA dari kebijakan", false, "Belum tepat. tak ada target sama sekali"],
          ],
          ["SLA tak terukur adalah hiasan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "SLA kerentanan hanya bermakna bila diukur, dieskalasi saat dilanggar, dan dilaporkan jujur ke pemilik aset.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan SLA tambal yang dilanggar diam-diam",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pengukuran SLA", terima: ["Per pemilik aset, dilaporkan jujur"], opsi: ["Per pemilik aset, dilaporkan jujur", "Tidak diukur"] },
            { label: "Pelanggaran", terima: ["Dieskalasi ke pimpinan aset"], opsi: ["Dieskalasi ke pimpinan aset", "Dibiarkan diam"] },
          ],
          "Pengukuran SLA: {0}. Pelanggaran: {1}.",
          ["SLA tak terukur adalah hiasan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "SLA kerentanan hanya bermakna bila diukur, dieskalasi saat dilanggar, dan dilaporkan jujur ke pemilik aset.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "SLA kerentanan hanya bermakna bila diukur, dieskalasi saat dilanggar, dan dilaporkan jujur ke pemilik aset.",
      ["SLA butuh pengukuran nyata", "Eskalasi memberi tekanan sehat", "Laporan jujur menggerakkan perbaikan"]
    ),
    sesi(
      "Pengecualian tambal tanpa kedaluwarsa",
      "Aplikasi lama mendapat pengecualian tambal tiga tahun lalu karena takut rusak. Pengecualian tak pernah ditinjau dan kontrol pengganti tak pernah dipasang.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Pengecualian tambal tanpa kedaluwarsa",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Pengecualian berusia tiga tahun", "kedaluwarsa tak ada"],
            ["Tanpa kontrol kompensasi", "risiko telanjang"],
            ["Alasan takut rusak tak pernah diuji", "asumsi tak terverifikasi"],
            ["Aplikasi masih dipakai bisnis", "kebutuhan nyata"],
            ["Segmentasi jaringan tersedia", "kompensasi mungkin"],
          ],
          [0, 1, 2],
          ["Pengecualian tanpa akhir adalah lubang resmi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Exception harus berbatas waktu, beralasan, dan disertai kontrol kompensasi; pengecualian permanen adalah kerentanan yang disahkan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Pengecualian tambal tanpa kedaluwarsa",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Beri tanggal kedaluwarsa, pasang segmentasi dan pemantauan sebagai kompensasi, dan uji tambal di lingkungan salinan", true, "Benar. Exception harus berbatas waktu, beralasan, dan disertai kontrol kompensasi; pengecualian permanen adalah kerentanan yang disahkan."],
            ["Perpanjang pengecualian selamanya", false, "Belum tepat. lubang disahkan permanen"],
            ["Matikan aplikasi mendadak", false, "Belum tepat. bisnis berhenti tanpa rencana"],
          ],
          ["Pengecualian tanpa akhir adalah lubang resmi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Exception harus berbatas waktu, beralasan, dan disertai kontrol kompensasi; pengecualian permanen adalah kerentanan yang disahkan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Pengecualian tambal tanpa kedaluwarsa",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pengecualian", terima: ["Berbatas waktu dan ditinjau"], opsi: ["Berbatas waktu dan ditinjau", "Permanen tanpa tinjau"] },
            { label: "Kontrol kompensasi", terima: ["Segmentasi dan pemantauan"], opsi: ["Segmentasi dan pemantauan", "Tidak ada kompensasi"] },
          ],
          "Pengecualian: {0}. Kontrol kompensasi: {1}.",
          ["Pengecualian tanpa akhir adalah lubang resmi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Exception harus berbatas waktu, beralasan, dan disertai kontrol kompensasi; pengecualian permanen adalah kerentanan yang disahkan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Exception harus berbatas waktu, beralasan, dan disertai kontrol kompensasi; pengecualian permanen adalah kerentanan yang disahkan.",
      ["Pengecualian keputusan berbatas waktu", "Kompensasi menahan risiko sisa", "Uji mengurangi ketakutan tambal"]
    ),
    sesi(
      "Metrik program yang jujur",
      "Laporan program kerentanan memamerkan jumlah temuan yang ditutup naik tiap bulan, tetapi temuan kritis tua dan aset tak terpindai tak pernah ditampilkan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Metrik program yang jujur",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Temuan kritis tua disembunyikan", "risiko menua tak terlihat"],
            ["Cakupan aset tak dilaporkan", "titik buta tak terukur"],
            ["Jumlah tutup naik karena temuan ringan", "angka mudah dimainkan"],
            ["Data temuan lengkap di alat", "bahan metrik tersedia"],
            ["Pimpinan membaca laporan", "perhatian tersedia"],
          ],
          [0, 1, 2],
          ["Yang tua dan tak terlihat lebih penting.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Metrics program yang sehat menampilkan usia temuan kritis, cakupan aset, dan kepatuhan SLA, bukan hanya jumlah penutupan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Metrik program yang jujur",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Laporkan usia kritis, cakupan, dan kepatuhan SLA sebagai metrik utama program", true, "Benar. Metrics program yang sehat menampilkan usia temuan kritis, cakupan aset, dan kepatuhan SLA, bukan hanya jumlah penutupan."],
            ["Pertahankan jumlah penutupan sebagai bintang", false, "Belum tepat. risiko tua tetap tersembunyi"],
            ["Berhenti melapor agar tak disorot", false, "Belum tepat. pengawasan hilang"],
          ],
          ["Yang tua dan tak terlihat lebih penting.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Metrics program yang sehat menampilkan usia temuan kritis, cakupan aset, dan kepatuhan SLA, bukan hanya jumlah penutupan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Metrik program yang jujur",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Metrik utama", terima: ["Usia kritis, cakupan, SLA"], opsi: ["Usia kritis, cakupan, SLA", "Jumlah penutupan saja"] },
            { label: "Temuan tua", terima: ["Ditampilkan dan dieskalasi"], opsi: ["Ditampilkan dan dieskalasi", "Disembunyikan"] },
          ],
          "Metrik utama: {0}. Temuan tua: {1}.",
          ["Yang tua dan tak terlihat lebih penting.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Metrics program yang sehat menampilkan usia temuan kritis, cakupan aset, dan kepatuhan SLA, bukan hanya jumlah penutupan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Metrics program yang sehat menampilkan usia temuan kritis, cakupan aset, dan kepatuhan SLA, bukan hanya jumlah penutupan.",
      ["Metrik jujur menampilkan risiko tua", "Cakupan mengukur titik buta", "Jumlah mudah dimainkan"]
    ),
    sesi(
      "Otomasi tiket kerentanan",
      "Setiap temuan pemindaian dibuatkan tiket manual oleh analis, memakan dua hari tiap siklus. Tiket sering salah pemilik dan temuan duplikat menumpuk.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Otomasi tiket kerentanan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tiket manual dua hari per siklus", "waktu analis terbakar"],
            ["Salah pemilik sering terjadi", "tiket tersesat"],
            ["Duplikat menumpuk", "data kotor mengaburkan prioritas"],
            ["Pemindai punya API", "integrasi mungkin"],
            ["Data pemilik aset tersedia", "otomasi bisa akurat"],
          ],
          [0, 1, 2],
          ["Otomasi untuk yang berulang, manusia untuk penilaian.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Automation menghubungkan pemindai ke tiket dengan pemilik aset otomatis dan deduplikasi, membebaskan analis untuk penilaian risiko.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Otomasi tiket kerentanan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Otomatiskan pembuatan tiket, penetapan pemilik, dan deduplikasi, lalu verifikasi penutupan dengan pindai ulang", true, "Benar. Automation menghubungkan pemindai ke tiket dengan pemilik aset otomatis dan deduplikasi, membebaskan analis untuk penilaian risiko."],
            ["Tambah analis untuk tiket manual", false, "Belum tepat. biaya naik, kesalahan tetap"],
            ["Hentikan pemindaian agar tiket berkurang", false, "Belum tepat. buta terhadap kerentanan"],
          ],
          ["Otomasi untuk yang berulang, manusia untuk penilaian.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Automation menghubungkan pemindai ke tiket dengan pemilik aset otomatis dan deduplikasi, membebaskan analis untuk penilaian risiko.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Otomasi tiket kerentanan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pembuatan tiket", terima: ["Otomatis dari pemindai"], opsi: ["Otomatis dari pemindai", "Manual dua hari"] },
            { label: "Verifikasi tutup", terima: ["Pindai ulang membuktikan"], opsi: ["Pindai ulang membuktikan", "Klaim pemilik saja"] },
          ],
          "Pembuatan tiket: {0}. Verifikasi tutup: {1}.",
          ["Otomasi untuk yang berulang, manusia untuk penilaian.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Automation menghubungkan pemindai ke tiket dengan pemilik aset otomatis dan deduplikasi, membebaskan analis untuk penilaian risiko.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Automation menghubungkan pemindai ke tiket dengan pemilik aset otomatis dan deduplikasi, membebaskan analis untuk penilaian risiko.",
      ["Otomasi memangkas kerja berulang", "Pemilik otomatis mengurangi tersesat", "Pindai ulang memverifikasi tutup"]
    ),
    sesi(
      "Tata kelola program kerentanan",
      "Program kerentanan dijalankan tim keamanan sendirian tanpa mandat pimpinan. Pemilik aplikasi merasa tambal adalah urusan orang lain dan selalu menunda.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Tata kelola program kerentanan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tanpa mandat pimpinan", "tak ada daya paksa"],
            ["Pemilik aplikasi menunda terus", "akuntabilitas kosong"],
            ["Tidak ada forum eskalasi", "kebuntuan tak terpecahkan"],
            ["Tim keamanan kompeten", "keahlian tersedia"],
            ["Alat pemindai memadai", "teknologi bukan masalah"],
          ],
          [0, 1, 2],
          ["Mandat membuat program bergerak.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Governance memberi mandat, peran pemilik aset, dan forum eskalasi; tanpa itu program kerentanan adalah permintaan sopan yang mudah diabaikan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Tata kelola program kerentanan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Minta mandat tertulis, tetapkan tanggung jawab pemilik aset, dan adakan forum eskalasi berkala", true, "Benar. Governance memberi mandat, peran pemilik aset, dan forum eskalasi; tanpa itu program kerentanan adalah permintaan sopan yang mudah diabaikan."],
            ["Tim keamanan menambal sendiri semua aplikasi", false, "Belum tepat. tak punya akses dan konteks aplikasi"],
            ["Kirim pengingat lebih sering", false, "Belum tepat. tanpa mandat tetap diabaikan"],
          ],
          ["Mandat membuat program bergerak.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Governance memberi mandat, peran pemilik aset, dan forum eskalasi; tanpa itu program kerentanan adalah permintaan sopan yang mudah diabaikan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Tata kelola program kerentanan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Mandat", terima: ["Tertulis dari pimpinan"], opsi: ["Tertulis dari pimpinan", "Permintaan sopan"] },
            { label: "Tanggung jawab tambal", terima: ["Pemilik aset yang mengeksekusi"], opsi: ["Pemilik aset yang mengeksekusi", "Tim keamanan sendirian"] },
          ],
          "Mandat: {0}. Tanggung jawab tambal: {1}.",
          ["Mandat membuat program bergerak.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Governance memberi mandat, peran pemilik aset, dan forum eskalasi; tanpa itu program kerentanan adalah permintaan sopan yang mudah diabaikan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Governance memberi mandat, peran pemilik aset, dan forum eskalasi; tanpa itu program kerentanan adalah permintaan sopan yang mudah diabaikan.",
      ["Tata kelola memberi daya gerak", "Pemilik aset mengeksekusi tambal", "Eskalasi memecah kebuntuan"]
    ),
  ],
  86: [
    sesi(
      "Triase alert di awal shift",
      "Analis SOC memulai shift dengan 300 alert. Sebagian besar derau lama, tetapi satu alert login mustahil dari akun keuangan tersembunyi di tengahnya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Triase alert di awal shift",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Login mustahil akun keuangan", "sinyal dampak tinggi"],
            ["Derau lama mendominasi antrean", "penyaringan lemah"],
            ["Tidak ada skor prioritas alert", "urutan acak"],
            ["300 alert tercatat rapi", "data tersedia"],
            ["Analis berpengalaman bertugas", "keahlian ada"],
          ],
          [0, 1, 2],
          ["Dampak dan sinyal menentukan urutan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Alert triage memilah berdasarkan dampak dan kepercayaan sinyal; alert identitas bernilai tinggi didahulukan dari derau volume.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Triase alert di awal shift",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Dahulukan alert identitas berdampak tinggi, kelompokkan derau berulang untuk dituning, dan catat keputusan triase", true, "Benar. Alert triage memilah berdasarkan dampak dan kepercayaan sinyal; alert identitas bernilai tinggi didahulukan dari derau volume."],
            ["Kerjakan dari yang paling lama masuk", false, "Belum tepat. alert kritis menunggu derau"],
            ["Tutup massal semua alert lama", false, "Belum tepat. sinyal penting ikut terbuang"],
          ],
          ["Dampak dan sinyal menentukan urutan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Alert triage memilah berdasarkan dampak dan kepercayaan sinyal; alert identitas bernilai tinggi didahulukan dari derau volume.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Triase alert di awal shift",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Urutan triase", terima: ["Dampak dan kepercayaan sinyal"], opsi: ["Dampak dan kepercayaan sinyal", "Urutan masuk semata"] },
            { label: "Derau berulang", terima: ["Dituning sumbernya"], opsi: ["Dituning sumbernya", "Ditutup massal tanpa analisis"] },
          ],
          "Urutan triase: {0}. Derau berulang: {1}.",
          ["Dampak dan sinyal menentukan urutan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Alert triage memilah berdasarkan dampak dan kepercayaan sinyal; alert identitas bernilai tinggi didahulukan dari derau volume.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Alert triage memilah berdasarkan dampak dan kepercayaan sinyal; alert identitas bernilai tinggi didahulukan dari derau volume.",
      ["Triase memilah dampak nyata", "Derau dituning, bukan ditutup buta", "Keputusan triase tercatat"]
    ),
    sesi(
      "Tiket kasus yang bisa dilanjutkan",
      "Tiket insiden hanya berisi judul dan tangkapan layar. Analis shift berikutnya tak tahu apa yang sudah diperiksa dan mengulang dari nol.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Tiket kasus yang bisa dilanjutkan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tanpa garis waktu kejadian", "urutan tak terbaca"],
            ["Tindakan sebelumnya tak tercatat", "kerja berulang"],
            ["Pertanyaan terbuka tak ditulis", "arah lanjut hilang"],
            ["Tangkapan layar terlampir", "sebagian bukti ada"],
            ["Judul tiket jelas", "identitas kasus ada"],
          ],
          [0, 1, 2],
          ["Tiket adalah memori kasus.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Ticketing yang baik mencatat garis waktu, bukti, tindakan, dan pertanyaan terbuka agar kasus bisa dilanjutkan siapa pun.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Tiket kasus yang bisa dilanjutkan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Lengkapi tiket dengan garis waktu, bukti, tindakan, dan langkah berikutnya sebelum serah terima", true, "Benar. Ticketing yang baik mencatat garis waktu, bukti, tindakan, dan pertanyaan terbuka agar kasus bisa dilanjutkan siapa pun."],
            ["Biarkan karena analisnya sama besok", false, "Belum tepat. ketergantungan orang berbahaya"],
            ["Tutup tiket dan buka baru tiap shift", false, "Belum tepat. riwayat kasus terputus"],
          ],
          ["Tiket adalah memori kasus.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Ticketing yang baik mencatat garis waktu, bukti, tindakan, dan pertanyaan terbuka agar kasus bisa dilanjutkan siapa pun.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Tiket kasus yang bisa dilanjutkan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi tiket", terima: ["Garis waktu, bukti, tindakan, lanjut"], opsi: ["Garis waktu, bukti, tindakan, lanjut", "Judul dan gambar saja"] },
            { label: "Serah terima", terima: ["Bisa dilanjutkan analis lain"], opsi: ["Bisa dilanjutkan analis lain", "Hanya pembuat yang paham"] },
          ],
          "Isi tiket: {0}. Serah terima: {1}.",
          ["Tiket adalah memori kasus.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Ticketing yang baik mencatat garis waktu, bukti, tindakan, dan pertanyaan terbuka agar kasus bisa dilanjutkan siapa pun.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Ticketing yang baik mencatat garis waktu, bukti, tindakan, dan pertanyaan terbuka agar kasus bisa dilanjutkan siapa pun.",
      ["Tiket memori bersama tim", "Catatan mencegah pengulangan", "Langkah berikutnya eksplisit"]
    ),
    sesi(
      "Eskalasi tepat waktu ke tier dua",
      "Analis tier satu menemukan indikasi ransomware menyebar, tetapi ragu mengeskalasi karena takut dianggap berlebihan. Tiga puluh menit berlalu tanpa tindakan penahanan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Eskalasi tepat waktu ke tier dua",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Indikasi penyebaran ransomware", "dampak besar sedang berjalan"],
            ["Ketakutan dianggap berlebihan", "budaya menghambat eskalasi"],
            ["Penahanan belum dilakukan", "penyebaran berlanjut"],
            ["Jalur eskalasi tersedia", "prosedur ada"],
            ["Tier dua siaga", "bantuan siap"],
          ],
          [0, 1, 2],
          ["Ragu mengeskalasi memperbesar ledakan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Escalation yang cepat pada indikasi dampak besar adalah keberanian profesional; penahanan awal lebih berharga daripada kepastian sempurna.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Eskalasi tepat waktu ke tier dua",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Eskalasi segera dengan ringkasan bukti dan minta penahanan, sambil terus mengumpulkan konteks", true, "Benar. Escalation yang cepat pada indikasi dampak besar adalah keberanian profesional; penahanan awal lebih berharga daripada kepastian sempurna."],
            ["Tunggu kepastian penuh dulu", false, "Belum tepat. penyebaran tak menunggu kepastian"],
            ["Tangani sendiri agar terlihat mampu", false, "Belum tepat. dampak melampaui kapasitas tier satu"],
          ],
          ["Ragu mengeskalasi memperbesar ledakan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Escalation yang cepat pada indikasi dampak besar adalah keberanian profesional; penahanan awal lebih berharga daripada kepastian sempurna.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Eskalasi tepat waktu ke tier dua",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Waktu eskalasi", terima: ["Segera pada indikasi dampak besar"], opsi: ["Segera pada indikasi dampak besar", "Setelah pasti sepenuhnya"] },
            { label: "Isi eskalasi", terima: ["Bukti ringkas dan permintaan penahanan"], opsi: ["Bukti ringkas dan permintaan penahanan", "Keluhan tanpa bukti"] },
          ],
          "Waktu eskalasi: {0}. Isi eskalasi: {1}.",
          ["Ragu mengeskalasi memperbesar ledakan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Escalation yang cepat pada indikasi dampak besar adalah keberanian profesional; penahanan awal lebih berharga daripada kepastian sempurna.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Escalation yang cepat pada indikasi dampak besar adalah keberanian profesional; penahanan awal lebih berharga daripada kepastian sempurna.",
      ["Eskalasi cepat menyelamatkan waktu", "Penahanan mendahului kepastian", "Budaya aman untuk mengeskalasi"]
    ),
    sesi(
      "Pivot log dari satu host",
      "Dari satu host terinfeksi, analis mempivot ke log DNS, proxy, dan identitas untuk menemukan host lain yang menghubungi domain yang sama.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Pivot log dari satu host",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Domain C2 yang sama di host lain", "cakupan lebih luas"],
            ["Login akun sama dari dua host", "identitas ikut terlibat"],
            ["Analisis awal hanya satu host", "cakupan diremehkan"],
            ["Log DNS dan proxy tersedia", "bahan pivot lengkap"],
            ["SIEM bisa dicari cepat", "alat mendukung"],
          ],
          [0, 1, 2],
          ["Satu indikator, banyak sumber log.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Log pivoting menghubungkan indikator yang sama lintas sumber log untuk menentukan cakupan insiden sebenarnya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Pivot log dari satu host",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pivot indikator ke DNS, proxy, dan identitas, lalu perluas penahanan ke semua host terkait", true, "Benar. Log pivoting menghubungkan indikator yang sama lintas sumber log untuk menentukan cakupan insiden sebenarnya."],
            ["Bersihkan satu host dan tutup kasus", false, "Belum tepat. host lain tetap terinfeksi"],
            ["Blokir domain tanpa mencari host", false, "Belum tepat. infeksi yang ada tak dibersihkan"],
          ],
          ["Satu indikator, banyak sumber log.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Log pivoting menghubungkan indikator yang sama lintas sumber log untuk menentukan cakupan insiden sebenarnya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Pivot log dari satu host",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Cakupan insiden", terima: ["Ditentukan lewat pivot log"], opsi: ["Ditentukan lewat pivot log", "Diasumsikan satu host"] },
            { label: "Penahanan", terima: ["Semua host terkait"], opsi: ["Semua host terkait", "Host pertama saja"] },
          ],
          "Cakupan insiden: {0}. Penahanan: {1}.",
          ["Satu indikator, banyak sumber log.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Log pivoting menghubungkan indikator yang sama lintas sumber log untuk menentukan cakupan insiden sebenarnya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Log pivoting menghubungkan indikator yang sama lintas sumber log untuk menentukan cakupan insiden sebenarnya.",
      ["Pivot menentukan cakupan nyata", "Indikator sama menghubungkan sumber", "Penahanan mengikuti cakupan"]
    ),
    sesi(
      "Kasus phishing dari laporan staf",
      "Staf melaporkan email phishing. Pemeriksaan gateway menunjukkan 40 penerima, 3 mengklik, dan 1 memasukkan kredensial ke halaman palsu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Kasus phishing dari laporan staf",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["40 penerima email yang sama", "paparan luas"],
            ["Satu kredensial dimasukkan", "akun harus direset"],
            ["Domain palsu masih aktif", "blokir belum dilakukan"],
            ["Staf berani melapor", "budaya pelaporan sehat"],
            ["Log gateway lengkap", "bahan penelusuran ada"],
          ],
          [0, 1, 2],
          ["Satu laporan, seluruh penerima dicari.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Kasus phishing ditangani dengan mencari semua penerima, memeriksa klik dan kredensial, memblokir domain, dan mereset akun terekspos.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Kasus phishing dari laporan staf",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Blokir domain, tarik email dari semua mailbox, reset kredensial dan cabut sesi akun terekspos, lalu beri umpan balik ke pelapor", true, "Benar. Kasus phishing ditangani dengan mencari semua penerima, memeriksa klik dan kredensial, memblokir domain, dan mereset akun terekspos."],
            ["Hapus email pelapor saja", false, "Belum tepat. 39 penerima lain tetap terpapar"],
            ["Marahi staf yang mengklik", false, "Belum tepat. pelaporan berikutnya berhenti"],
          ],
          ["Satu laporan, seluruh penerima dicari.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Kasus phishing ditangani dengan mencari semua penerima, memeriksa klik dan kredensial, memblokir domain, dan mereset akun terekspos.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Kasus phishing dari laporan staf",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pencarian penerima", terima: ["Semua dari log gateway"], opsi: ["Semua dari log gateway", "Pelapor saja"] },
            { label: "Akun terekspos", terima: ["Reset dan cabut sesi"], opsi: ["Reset dan cabut sesi", "Dibiarkan karena merasa aman"] },
          ],
          "Pencarian penerima: {0}. Akun terekspos: {1}.",
          ["Satu laporan, seluruh penerima dicari.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Kasus phishing ditangani dengan mencari semua penerima, memeriksa klik dan kredensial, memblokir domain, dan mereset akun terekspos.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Kasus phishing ditangani dengan mencari semua penerima, memeriksa klik dan kredensial, memblokir domain, dan mereset akun terekspos.",
      ["Laporan satu membuka paparan semua", "Kredensial terekspos direset", "Umpan balik menjaga pelaporan"]
    ),
    sesi(
      "Kasus malware di laptop sales",
      "Laptop sales menunjukkan proses asing menghubungi domain baru tiap lima menit. EDR menandainya mencurigakan tetapi belum mengkarantina.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Kasus malware di laptop sales",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Koneksi berkala ke domain baru", "pola C2"],
            ["Proses asing tak dikenal", "indikasi malware"],
            ["Host belum diisolasi", "penyebaran mungkin"],
            ["EDR mencatat prosesnya", "bukti awal tersedia"],
            ["Laptop bisa dibangun ulang", "pemulihan jelas"],
          ],
          [0, 1, 2],
          ["Isolasi dulu, bukti terjaga.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Kasus malware SOC menyeimbangkan penahanan cepat dan pelestarian bukti: isolasi host, catat indikator, lalu bersihkan atau bangun ulang.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Kasus malware di laptop sales",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Isolasi host dari jaringan, simpan indikator dan garis waktu, lalu bangun ulang dan buru indikator di host lain", true, "Benar. Kasus malware SOC menyeimbangkan penahanan cepat dan pelestarian bukti: isolasi host, catat indikator, lalu bersihkan atau bangun ulang."],
            ["Matikan laptop dan format tanpa catatan", false, "Belum tepat. bukti dan cakupan hilang"],
            ["Biarkan terhubung untuk diamati tanpa batas", false, "Belum tepat. risiko penyebaran nyata"],
          ],
          ["Isolasi dulu, bukti terjaga.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Kasus malware SOC menyeimbangkan penahanan cepat dan pelestarian bukti: isolasi host, catat indikator, lalu bersihkan atau bangun ulang.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Kasus malware di laptop sales",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penahanan", terima: ["Isolasi jaringan segera"], opsi: ["Isolasi jaringan segera", "Tetap terhubung bebas"] },
            { label: "Bukti", terima: ["Indikator dan garis waktu disimpan"], opsi: ["Indikator dan garis waktu disimpan", "Dihapus bersama format"] },
          ],
          "Penahanan: {0}. Bukti: {1}.",
          ["Isolasi dulu, bukti terjaga.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Kasus malware SOC menyeimbangkan penahanan cepat dan pelestarian bukti: isolasi host, catat indikator, lalu bersihkan atau bangun ulang.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Kasus malware SOC menyeimbangkan penahanan cepat dan pelestarian bukti: isolasi host, catat indikator, lalu bersihkan atau bangun ulang.",
      ["Penahanan dan bukti seimbang", "Isolasi menghentikan penyebaran", "Perburuan indikator memperluas cakupan"]
    ),
    sesi(
      "Serah terima shift yang rapi",
      "Shift malam mewarisi dua kasus aktif tanpa catatan status. Kasus phishing yang hampir selesai diulang pemeriksaannya, kasus malware terlupa enam jam.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Serah terima shift yang rapi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kasus malware terlupa enam jam", "handover gagal"],
            ["Pemeriksaan diulang dari awal", "catatan status tak ada"],
            ["Risiko kasus aktif tak disampaikan", "prioritas kabur"],
            ["Dua kasus tercatat di sistem tiket", "daftar tersedia"],
            ["Shift berikutnya lengkap", "personel siap"],
          ],
          [0, 1, 2],
          ["Serah terima mencegah kasus terlupa.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Shift handover menyampaikan kasus aktif, status, risiko, dan tindakan berikutnya secara tertulis dan lisan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Serah terima shift yang rapi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Buat catatan handover tertulis berisi status, risiko, dan langkah berikutnya, lalu bahas lisan kasus berisiko tertinggi", true, "Benar. Shift handover menyampaikan kasus aktif, status, risiko, dan tindakan berikutnya secara tertulis dan lisan."],
            ["Andalkan ingatan analis pulang", false, "Belum tepat. detail hilang bersama orangnya"],
            ["Tutup semua kasus di akhir shift", false, "Belum tepat. kasus aktif dipalsukan selesai"],
          ],
          ["Serah terima mencegah kasus terlupa.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Shift handover menyampaikan kasus aktif, status, risiko, dan tindakan berikutnya secara tertulis dan lisan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Serah terima shift yang rapi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Catatan handover", terima: ["Status, risiko, langkah berikutnya"], opsi: ["Status, risiko, langkah berikutnya", "Tanpa catatan"] },
            { label: "Kasus berisiko", terima: ["Dibahas lisan antar shift"], opsi: ["Dibahas lisan antar shift", "Diserahkan diam-diam"] },
          ],
          "Catatan handover: {0}. Kasus berisiko: {1}.",
          ["Serah terima mencegah kasus terlupa.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Shift handover menyampaikan kasus aktif, status, risiko, dan tindakan berikutnya secara tertulis dan lisan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Shift handover menyampaikan kasus aktif, status, risiko, dan tindakan berikutnya secara tertulis dan lisan.",
      ["Handover memori antar shift", "Tertulis plus lisan untuk risiko", "Kasus aktif tak boleh terlupa"]
    ),
    sesi(
      "Lab wawancara analis SOC",
      "Kandidat analis SOC diberi skenario alert login anomali dan diminta menjelaskan langkah triase, pivot, dan eskalasinya dengan suara keras.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Lab wawancara analis SOC",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kandidat melompat ke kesimpulan", "hipotesis tak diuji"],
            ["Bukti pembanding tak dicari", "verifikasi lemah"],
            ["Kriteria eskalasi tak disebut", "keputusan kabur"],
            ["Kandidat mengenal alat SIEM", "dasar teknis ada"],
            ["Skenario realistis dari kasus nyata", "bahan uji baik"],
          ],
          [0, 1, 2],
          ["Cara berpikir yang dinilai, bukan hafalan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Interview lab menilai cara berpikir analis: hipotesis, bukti yang dicari, dan keputusan eskalasi, bukan hafalan alat.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Lab wawancara analis SOC",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Nilai proses berpikirnya: hipotesis, pivot bukti, dan ambang eskalasi yang jelas", true, "Benar. Interview lab menilai cara berpikir analis: hipotesis, bukti yang dicari, dan keputusan eskalasi, bukan hafalan alat."],
            ["Nilai dari kecepatan menjawab", false, "Belum tepat. kesimpulan cepat bisa keliru"],
            ["Uji hafalan nama alat saja", false, "Belum tepat. kemampuan analisis tak terlihat"],
          ],
          ["Cara berpikir yang dinilai, bukan hafalan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Interview lab menilai cara berpikir analis: hipotesis, bukti yang dicari, dan keputusan eskalasi, bukan hafalan alat.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Lab wawancara analis SOC",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Fokus penilaian", terima: ["Hipotesis, bukti, eskalasi"], opsi: ["Hipotesis, bukti, eskalasi", "Hafalan alat"] },
            { label: "Jawaban baik", terima: ["Langkah terstruktur dan terverifikasi"], opsi: ["Langkah terstruktur dan terverifikasi", "Kesimpulan instan"] },
          ],
          "Fokus penilaian: {0}. Jawaban baik: {1}.",
          ["Cara berpikir yang dinilai, bukan hafalan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Interview lab menilai cara berpikir analis: hipotesis, bukti yang dicari, dan keputusan eskalasi, bukan hafalan alat.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Interview lab menilai cara berpikir analis: hipotesis, bukti yang dicari, dan keputusan eskalasi, bukan hafalan alat.",
      ["Berpikir terstruktur inti analis", "Bukti menguji hipotesis", "Ambang eskalasi harus jelas"]
    ),
  ],
}
