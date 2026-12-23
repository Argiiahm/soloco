import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 73-74 (16 lesson): Endpoint Hardening dan macOS Security. Defensif lab legal. */

export const PRACTICE_CYBER_AK: Record<number, PracticeSession[]> = {
  73: [
    sesi(
      "CIS Benchmark laptop karyawan",
      "Laptop karyawan perusahaan jasa di Jakarta dikonfigurasi seadanya oleh tiap teknisi. Audit menemukan pengaturan keamanan berbeda-beda dan banyak layanan tidak perlu yang aktif.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: CIS Benchmark laptop karyawan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Konfigurasi laptop berbeda tiap teknisi", "tidak ada garis dasar"],
            ["Laptop terdaftar di manajemen perangkat", "penyebaran kebijakan bisa dilakukan"],
            ["Layanan tidak perlu aktif", "permukaan serangan membesar"],
            ["Antivirus aktif di semua laptop", "lapisan dasar ada"],
            ["Penyimpangan tidak tercatat", "pengecualian tanpa alasan"],
          ],
          [0, 2, 4],
          ["Standar terukur mengalahkan seadanya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "CIS Benchmark memberi garis dasar konfigurasi aman yang terukur; penyimpangan dicatat sebagai pengecualian beralasan, bukan kebiasaan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: CIS Benchmark laptop karyawan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Terapkan CIS Benchmark sebagai garis dasar lewat manajemen perangkat, ukur kepatuhan, dan catat pengecualian beralasan", true, "Benar. CIS Benchmark memberi garis dasar konfigurasi aman yang terukur; penyimpangan dicatat sebagai pengecualian beralasan, bukan kebiasaan."],
            ["Biarkan teknisi mengatur sesuai selera", false, "Belum tepat. inkonsistensi berlanjut"],
            ["Terapkan semua pengaturan tanpa uji", false, "Belum tepat. aplikasi kerja bisa rusak"],
          ],
          ["Standar terukur mengalahkan seadanya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "CIS Benchmark memberi garis dasar konfigurasi aman yang terukur; penyimpangan dicatat sebagai pengecualian beralasan, bukan kebiasaan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan CIS Benchmark laptop karyawan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Garis dasar", terima: ["CIS Benchmark terukur dan terpantau"], opsi: ["CIS Benchmark terukur dan terpantau", "Konfigurasi seadanya tiap teknisi"] },
            { label: "Pengecualian", terima: ["Dicatat dengan alasan dan persetujuan"], opsi: ["Dicatat dengan alasan dan persetujuan", "Diam-diam menyimpang"] },
          ],
          "Garis dasar: {0}. Pengecualian: {1}.",
          ["Standar terukur mengalahkan seadanya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "CIS Benchmark memberi garis dasar konfigurasi aman yang terukur; penyimpangan dicatat sebagai pengecualian beralasan, bukan kebiasaan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "CIS Benchmark memberi garis dasar konfigurasi aman yang terukur; penyimpangan dicatat sebagai pengecualian beralasan, bukan kebiasaan.",
      ["Benchmark terukur", "Uji sebelum sebar", "Pengecualian tercatat"]
    ),
    sesi(
      "Application allowlist di kasir",
      "Komputer kasir ritel di Surabaya bisa menjalankan program apa pun dari USB. Malware sekali jalan bisa mencuri data kartu dan mengganggu transaksi.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Application allowlist di kasir",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Aplikasi kasir tetap dan jarang berubah", "allowlist mudah dirawat"],
            ["Program apa pun dari USB bisa jalan", "malware bebas dieksekusi"],
            ["Tidak ada daftar aplikasi disetujui", "tidak ada kontrol eksekusi"],
            ["Antivirus terpasang", "lapisan tambahan ada"],
            ["Kasir terhubung jaringan pembayaran", "dampak kebocoran besar"],
          ],
          [1, 2, 4],
          ["Hanya yang dikenal baik boleh jalan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Application allowlist hanya mengizinkan program yang disetujui berjalan, sehingga malware baru pun tertolak secara bawaan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Application allowlist di kasir",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Aktifkan allowlist berisi aplikasi kasir yang disetujui, uji mode audit dulu, lalu tegakkan penolakan sisanya", true, "Benar. Application allowlist hanya mengizinkan program yang disetujui berjalan, sehingga malware baru pun tertolak secara bawaan."],
            ["Andalkan antivirus saja", false, "Belum tepat. malware baru bisa lolos tanda tangan"],
            ["Larang USB secara lisan", false, "Belum tepat. tidak ada penegakan teknis"],
          ],
          ["Hanya yang dikenal baik boleh jalan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Application allowlist hanya mengizinkan program yang disetujui berjalan, sehingga malware baru pun tertolak secara bawaan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Application allowlist di kasir",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Kontrol eksekusi", terima: ["Allowlist aplikasi disetujui"], opsi: ["Allowlist aplikasi disetujui", "Semua program boleh jalan"] },
            { label: "Penerapan", terima: ["Mode audit, uji, lalu tegakkan"], opsi: ["Mode audit, uji, lalu tegakkan", "Langsung kunci tanpa uji"] },
          ],
          "Kontrol eksekusi: {0}. Penerapan: {1}.",
          ["Hanya yang dikenal baik boleh jalan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Application allowlist hanya mengizinkan program yang disetujui berjalan, sehingga malware baru pun tertolak secara bawaan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Application allowlist hanya mengizinkan program yang disetujui berjalan, sehingga malware baru pun tertolak secara bawaan.",
      ["Allowlist menolak bawaan", "Cocok sistem tetap", "Audit sebelum tegak"]
    ),
    sesi(
      "Disk encryption laptop hilang",
      "Laptop manajer perusahaan properti hilang di perjalanan dengan data pelanggan di dalamnya. Disk tidak terenkripsi sehingga data bisa dibaca siapa pun yang menemukan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Disk encryption laptop hilang",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Disk laptop tidak terenkripsi", "data terbaca penemu"],
            ["Data pelanggan tersimpan lokal", "kebocoran nyata mungkin"],
            ["Laptop punya kata sandi login", "penghalang ringan ada"],
            ["Kunci pemulihan tidak dikelola", "enkripsi sulit ditegakkan"],
            ["Data utama juga ada di cloud", "pekerjaan bisa lanjut"],
          ],
          [0, 1, 3],
          ["Laptop hilang, data tetap terkunci.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Enkripsi disk penuh membuat data laptop hilang tidak terbaca tanpa kunci, mengubah insiden bocor menjadi sekadar kehilangan perangkat.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Disk encryption laptop hilang",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Aktifkan enkripsi disk penuh di semua laptop dengan kunci pemulihan terkelola terpusat dan pantau kepatuhannya", true, "Benar. Enkripsi disk penuh membuat data laptop hilang tidak terbaca tanpa kunci, mengubah insiden bocor menjadi sekadar kehilangan perangkat."],
            ["Andalkan kata sandi login saja", false, "Belum tepat. disk bisa dibaca dari luar sistem"],
            ["Larang membawa laptop keluar", false, "Belum tepat. tidak realistis untuk pekerjaan lapangan"],
          ],
          ["Laptop hilang, data tetap terkunci.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Enkripsi disk penuh membuat data laptop hilang tidak terbaca tanpa kunci, mengubah insiden bocor menjadi sekadar kehilangan perangkat.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Disk encryption laptop hilang",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perlindungan disk", terima: ["Enkripsi penuh terkelola terpusat"], opsi: ["Enkripsi penuh terkelola terpusat", "Kata sandi login saja"] },
            { label: "Kunci pemulihan", terima: ["Tersimpan aman di manajemen perangkat"], opsi: ["Tersimpan aman di manajemen perangkat", "Ditulis di stiker laptop"] },
          ],
          "Perlindungan disk: {0}. Kunci pemulihan: {1}.",
          ["Laptop hilang, data tetap terkunci.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Enkripsi disk penuh membuat data laptop hilang tidak terbaca tanpa kunci, mengubah insiden bocor menjadi sekadar kehilangan perangkat.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Enkripsi disk penuh membuat data laptop hilang tidak terbaca tanpa kunci, mengubah insiden bocor menjadi sekadar kehilangan perangkat.",
      ["Enkripsi penuh wajib", "Kunci terkelola pusat", "Pantau kepatuhan"]
    ),
    sesi(
      "Host firewall di server aplikasi",
      "Server aplikasi perusahaan ekspedisi membuka semua port ke jaringan kantor. Komputer karyawan yang terinfeksi bisa menyerang server dari samping.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Host firewall di server aplikasi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Semua port server terbuka ke kantor", "gerakan lateral mudah"],
            ["Server di segmen jaringan terpisah", "pemisahan awal ada"],
            ["Tidak ada pembatasan sumber", "perangkat mana pun bisa mencoba"],
            ["Patch server rutin", "kerentanan berkurang"],
            ["Layanan lama tidak terpakai masih mendengar", "pintu terlupakan"],
          ],
          [0, 2, 4],
          ["Server hanya membuka pintu yang perlu.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Host firewall membatasi port dan sumber yang boleh menjangkau server, menahan gerakan lateral dari perangkat terinfeksi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Host firewall di server aplikasi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tutup port tak perlu, batasi sumber hanya dari sistem yang berhak, dan pantau penolakan firewall", true, "Benar. Host firewall membatasi port dan sumber yang boleh menjangkau server, menahan gerakan lateral dari perangkat terinfeksi."],
            ["Percaya jaringan kantor aman", false, "Belum tepat. satu perangkat terinfeksi membatalkan kepercayaan"],
            ["Matikan layanan aplikasi saja", false, "Belum tepat. bisnis berhenti"],
          ],
          ["Server hanya membuka pintu yang perlu.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Host firewall membatasi port dan sumber yang boleh menjangkau server, menahan gerakan lateral dari perangkat terinfeksi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Host firewall di server aplikasi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Aturan firewall", terima: ["Port perlu saja dari sumber berhak"], opsi: ["Port perlu saja dari sumber berhak", "Semua port untuk semua perangkat"] },
            { label: "Pemantauan", terima: ["Log penolakan ditinjau berkala"], opsi: ["Log penolakan ditinjau berkala", "Aturan dipasang lalu dilupakan"] },
          ],
          "Aturan firewall: {0}. Pemantauan: {1}.",
          ["Server hanya membuka pintu yang perlu.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Host firewall membatasi port dan sumber yang boleh menjangkau server, menahan gerakan lateral dari perangkat terinfeksi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Host firewall membatasi port dan sumber yang boleh menjangkau server, menahan gerakan lateral dari perangkat terinfeksi.",
      ["Batasi port dan sumber", "Tahan gerakan lateral", "Tinjau log penolakan"]
    ),
    sesi(
      "Patching endpoint yang tertinggal",
      "Sebagian laptop perusahaan manufaktur di Karawang belum patch tiga bulan karena pengguna selalu menunda restart. Kerentanan yang sudah ada eksploitasinya tetap terbuka.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Patching endpoint yang tertinggal",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Patch tersedia dari vendor", "perbaikan siap dipasang"],
            ["Patch tertunda tiga bulan", "kerentanan dikenal tetap terbuka"],
            ["Pengguna bisa menunda tanpa batas", "penegakan tidak ada"],
            ["Manajemen perangkat terpasang", "penyebaran bisa dipaksa"],
            ["Tidak ada laporan kepatuhan patch", "keterlambatan tak terlihat"],
          ],
          [1, 2, 4],
          ["Penundaan tanpa batas adalah celah.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Patching terjadwal dengan tenggat dan penegakan restart menutup kerentanan yang diketahui sebelum dieksploitasi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Patching endpoint yang tertinggal",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Terapkan tenggat patch berjenjang menurut keparahan, paksa restart terjadwal, dan laporkan kepatuhan tiap minggu", true, "Benar. Patching terjadwal dengan tenggat dan penegakan restart menutup kerentanan yang diketahui sebelum dieksploitasi."],
            ["Kirim pengingat sopan selamanya", false, "Belum tepat. penundaan berlanjut"],
            ["Patch hanya saat laptop rusak", false, "Belum tepat. celah dibiarkan"],
          ],
          ["Penundaan tanpa batas adalah celah.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Patching terjadwal dengan tenggat dan penegakan restart menutup kerentanan yang diketahui sebelum dieksploitasi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Patching endpoint yang tertinggal",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Tenggat patch", terima: ["Berjenjang menurut keparahan, ditegakkan"], opsi: ["Berjenjang menurut keparahan, ditegakkan", "Sesempat pengguna saja"] },
            { label: "Pelaporan", terima: ["Kepatuhan patch mingguan ke manajemen"], opsi: ["Kepatuhan patch mingguan ke manajemen", "Tidak diukur"] },
          ],
          "Tenggat patch: {0}. Pelaporan: {1}.",
          ["Penundaan tanpa batas adalah celah.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Patching terjadwal dengan tenggat dan penegakan restart menutup kerentanan yang diketahui sebelum dieksploitasi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Patching terjadwal dengan tenggat dan penegakan restart menutup kerentanan yang diketahui sebelum dieksploitasi.",
      ["Tenggat ditegakkan", "Keparahan menentukan cepat", "Kepatuhan terukur"]
    ),
    sesi(
      "USB control di ruang produksi",
      "Operator pabrik di Bekasi memakai flashdisk pribadi untuk memindah file mesin. Flashdisk itu pernah dipakai di komputer warnet dan bisa membawa malware ke jaringan produksi.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: USB control di ruang produksi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Flashdisk pribadi bebas dipakai", "media tak terkendali"],
            ["Flashdisk pernah di komputer publik", "risiko malware tinggi"],
            ["Mesin produksi terpisah dari internet", "paparan berkurang"],
            ["Tidak ada pemindaian media", "malware masuk tanpa cek"],
            ["File mesin punya sumber resmi", "alternatif aman tersedia"],
          ],
          [0, 1, 3],
          ["Flashdisk pribadi adalah pintu tak terjaga.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Kontrol USB membatasi perangkat penyimpanan yang boleh dipakai dan memindai media yang diizinkan, menutup jalur malware fisik.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: USB control di ruang produksi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Blokir penyimpanan USB tak dikenal, sediakan media resmi terpindai, dan catat pengecualian berpersetujuan", true, "Benar. Kontrol USB membatasi perangkat penyimpanan yang boleh dipakai dan memindai media yang diizinkan, menutup jalur malware fisik."],
            ["Larang dengan pengumuman saja", false, "Belum tepat. tidak ada penegakan"],
            ["Izinkan semua demi kelancaran produksi", false, "Belum tepat. jalur malware terbuka"],
          ],
          ["Flashdisk pribadi adalah pintu tak terjaga.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Kontrol USB membatasi perangkat penyimpanan yang boleh dipakai dan memindai media yang diizinkan, menutup jalur malware fisik.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan USB control di ruang produksi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Kebijakan USB", terima: ["Hanya media resmi terpindai yang boleh"], opsi: ["Hanya media resmi terpindai yang boleh", "Semua flashdisk bebas masuk"] },
            { label: "Pengecualian", terima: ["Berpersetujuan dan tercatat"], opsi: ["Berpersetujuan dan tercatat", "Diam-diam oleh operator"] },
          ],
          "Kebijakan USB: {0}. Pengecualian: {1}.",
          ["Flashdisk pribadi adalah pintu tak terjaga.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Kontrol USB membatasi perangkat penyimpanan yang boleh dipakai dan memindai media yang diizinkan, menutup jalur malware fisik.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Kontrol USB membatasi perangkat penyimpanan yang boleh dipakai dan memindai media yang diizinkan, menutup jalur malware fisik.",
      ["Blokir media tak dikenal", "Sediakan jalur resmi", "Pengecualian tercatat"]
    ),
    sesi(
      "Privilege pengguna harian",
      "Semua karyawan perusahaan distribusi login sebagai administrator lokal. Malware yang jalan atas nama mereka langsung punya kuasa penuh mengubah sistem.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Privilege pengguna harian",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Semua pengguna admin lokal", "malware berkuasa penuh"],
            ["Akun admin terpisah tersedia", "elevasi terkendali mungkin"],
            ["Tidak ada proses elevasi sementara", "hak permanen jadi kebiasaan"],
            ["Manajemen perangkat aktif", "kebijakan bisa ditegakkan"],
            ["Aplikasi lama menuntut admin", "alasan yang perlu diatasi"],
          ],
          [0, 2, 4],
          ["Admin harian memperbesar setiap insiden.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Pengguna harian tanpa hak admin membatasi dampak malware dan kesalahan; hak istimewa diberikan sementara saat benar-benar perlu.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Privilege pengguna harian",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Turunkan pengguna ke akun standar, sediakan elevasi sementara berpersetujuan, dan atasi aplikasi yang menuntut admin", true, "Benar. Pengguna harian tanpa hak admin membatasi dampak malware dan kesalahan; hak istimewa diberikan sementara saat benar-benar perlu."],
            ["Biarkan admin demi kenyamanan", false, "Belum tepat. dampak insiden maksimal"],
            ["Cabut admin mendadak tanpa jalur elevasi", false, "Belum tepat. pekerjaan terhenti dan protes"],
          ],
          ["Admin harian memperbesar setiap insiden.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Pengguna harian tanpa hak admin membatasi dampak malware dan kesalahan; hak istimewa diberikan sementara saat benar-benar perlu.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Privilege pengguna harian",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Hak harian", terima: ["Akun standar untuk semua karyawan"], opsi: ["Akun standar untuk semua karyawan", "Administrator lokal permanen"] },
            { label: "Elevasi", terima: ["Sementara, berpersetujuan, tercatat"], opsi: ["Sementara, berpersetujuan, tercatat", "Kata sandi admin dibagikan"] },
          ],
          "Hak harian: {0}. Elevasi: {1}.",
          ["Admin harian memperbesar setiap insiden.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Pengguna harian tanpa hak admin membatasi dampak malware dan kesalahan; hak istimewa diberikan sementara saat benar-benar perlu.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Pengguna harian tanpa hak admin membatasi dampak malware dan kesalahan; hak istimewa diberikan sementara saat benar-benar perlu.",
      ["Standar untuk harian", "Elevasi sementara tercatat", "Atasi aplikasi penuntut admin"]
    ),
    sesi(
      "Telemetry endpoint yang buta",
      "Perusahaan jasa keuangan tidak tahu laptop mana yang antivirusnya mati karena tidak ada telemetri terpusat. Insiden baru ketahuan saat pengguna melapor berminggu-minggu kemudian.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Telemetry endpoint yang buta",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Antivirus terpasang di laptop", "agen pengumpul tersedia"],
            ["Status antivirus tidak terpantau pusat", "perlindungan mati tak ketahuan"],
            ["Insiden bergantung laporan pengguna", "deteksi terlambat berminggu-minggu"],
            ["Tim IT punya dasbor dasar", "tempat telemetri bermuara"],
            ["Inventaris perangkat tidak akurat", "perangkat hilang dari pantauan"],
          ],
          [1, 2, 4],
          ["Tak terlihat berarti tak terkelola.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Telemetri endpoint memberi visibilitas kesehatan dan aktivitas perangkat agar masalah terdeteksi dini dan bisa ditindak.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Telemetry endpoint yang buta",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Kirim telemetri kesehatan dan keamanan ke dasbor pusat, buat alarm untuk agen mati, dan tinjau inventaris berkala", true, "Benar. Telemetri endpoint memberi visibilitas kesehatan dan aktivitas perangkat agar masalah terdeteksi dini dan bisa ditindak."],
            ["Minta pengguna melapor lebih rajin", false, "Belum tepat. deteksi tetap lambat"],
            ["Periksa laptop satu per satu tiap bulan", false, "Belum tepat. tidak skalabel dan terlambat"],
          ],
          ["Tak terlihat berarti tak terkelola.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Telemetri endpoint memberi visibilitas kesehatan dan aktivitas perangkat agar masalah terdeteksi dini dan bisa ditindak.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Telemetry endpoint yang buta",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Visibilitas", terima: ["Telemetri pusat dengan alarm agen mati"], opsi: ["Telemetri pusat dengan alarm agen mati", "Menunggu laporan pengguna"] },
            { label: "Inventaris", terima: ["Akurat dan ditinjau berkala"], opsi: ["Akurat dan ditinjau berkala", "Daftar lama tak diperbarui"] },
          ],
          "Visibilitas: {0}. Inventaris: {1}.",
          ["Tak terlihat berarti tak terkelola.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Telemetri endpoint memberi visibilitas kesehatan dan aktivitas perangkat agar masalah terdeteksi dini dan bisa ditindak.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Telemetri endpoint memberi visibilitas kesehatan dan aktivitas perangkat agar masalah terdeteksi dini dan bisa ditindak.",
      ["Telemetri mendeteksi dini", "Alarm agen mati", "Inventaris akurat"]
    ),
  ],
  74: [
    sesi(
      "Gatekeeper dan aplikasi tak dikenal",
      "Desainer perusahaan media di Jakarta mengunduh aplikasi dari situs acak dan macOS memblokirnya. Ia meminta IT mematikan Gatekeeper agar bisa memasang semua aplikasi.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Gatekeeper dan aplikasi tak dikenal",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Aplikasi dari situs acak tak terverifikasi", "sumber tidak tepercaya"],
            ["Gatekeeper aktif memblokir", "kontrol bekerja"],
            ["Permintaan mematikan Gatekeeper menyeluruh", "perlindungan hilang untuk semua"],
            ["Aplikasi resmi tersedia dari pengembang", "jalur aman ada"],
            ["Kebutuhan aplikasi belum diverifikasi", "mungkin ada alternatif resmi"],
          ],
          [0, 2, 4],
          ["Blokir adalah perlindungan bekerja.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Gatekeeper memastikan aplikasi ditandatangani dan dinotarisasi; pengecualian diberikan per aplikasi terverifikasi, bukan mematikan perlindungan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Gatekeeper dan aplikasi tak dikenal",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Verifikasi aplikasi dan sumber resminya, beri pengecualian sempit bila sah, dan jangan matikan Gatekeeper menyeluruh", true, "Benar. Gatekeeper memastikan aplikasi ditandatangani dan dinotarisasi; pengecualian diberikan per aplikasi terverifikasi, bukan mematikan perlindungan."],
            ["Matikan Gatekeeper untuk laptop itu", false, "Belum tepat. semua aplikasi tak dikenal bebas jalan"],
            ["Izinkan semua aplikasi desain", false, "Belum tepat. pengecualian terlalu luas"],
          ],
          ["Blokir adalah perlindungan bekerja.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Gatekeeper memastikan aplikasi ditandatangani dan dinotarisasi; pengecualian diberikan per aplikasi terverifikasi, bukan mematikan perlindungan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Gatekeeper dan aplikasi tak dikenal",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sikap Gatekeeper", terima: ["Tetap aktif, pengecualian per aplikasi sah"], opsi: ["Tetap aktif, pengecualian per aplikasi sah", "Dimatikan menyeluruh"] },
            { label: "Sumber aplikasi", terima: ["Resmi dan terverifikasi tanda tangannya"], opsi: ["Resmi dan terverifikasi tanda tangannya", "Situs acak mana pun"] },
          ],
          "Sikap Gatekeeper: {0}. Sumber aplikasi: {1}.",
          ["Blokir adalah perlindungan bekerja.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Gatekeeper memastikan aplikasi ditandatangani dan dinotarisasi; pengecualian diberikan per aplikasi terverifikasi, bukan mematikan perlindungan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Gatekeeper memastikan aplikasi ditandatangani dan dinotarisasi; pengecualian diberikan per aplikasi terverifikasi, bukan mematikan perlindungan.",
      ["Gatekeeper tetap aktif", "Pengecualian sempit sah", "Sumber resmi terverifikasi"]
    ),
    sesi(
      "SIP yang jangan dimatikan",
      "Teknisi ingin mematikan System Integrity Protection di Mac kantor untuk memasang alat lama. SIP melindungi file sistem dari diubah bahkan oleh admin.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: SIP yang jangan dimatikan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["SIP aktif secara bawaan", "garis dasar aman"],
            ["Usulan mematikan SIP di Mac kantor", "perlindungan inti hilang"],
            ["Alat lama tidak kompatibel perlindungan modern", "risiko usang"],
            ["Alat pengganti modern tersedia", "alternatif ada"],
            ["Tidak ada rencana menghidupkan kembali", "keadaan lemah permanen"],
          ],
          [1, 2, 4],
          ["Integritas sistem bukan penghalang sepele.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "SIP menjaga integritas sistem macOS; mematikannya membuka pintu malware persisten, jadi alat harus diganti atau diisolasi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: SIP yang jangan dimatikan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tolak mematikan SIP, ganti alat dengan versi kompatibel atau jalankan di mesin lab terisolasi", true, "Benar. SIP menjaga integritas sistem macOS; mematikannya membuka pintu malware persisten, jadi alat harus diganti atau diisolasi."],
            ["Matikan SIP permanen demi alat lama", false, "Belum tepat. sistem kehilangan perlindungan inti"],
            ["Matikan SIP di semua Mac agar seragam", false, "Belum tepat. kerusakan menyebar"],
          ],
          ["Integritas sistem bukan penghalang sepele.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "SIP menjaga integritas sistem macOS; mematikannya membuka pintu malware persisten, jadi alat harus diganti atau diisolasi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan SIP yang jangan dimatikan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Status SIP", terima: ["Tetap aktif di Mac kantor"], opsi: ["Tetap aktif di Mac kantor", "Dimatikan permanen"] },
            { label: "Alat lama", terima: ["Diganti atau diisolasi di lab"], opsi: ["Diganti atau diisolasi di lab", "Dipaksakan ke sistem utama"] },
          ],
          "Status SIP: {0}. Alat lama: {1}.",
          ["Integritas sistem bukan penghalang sepele.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "SIP menjaga integritas sistem macOS; mematikannya membuka pintu malware persisten, jadi alat harus diganti atau diisolasi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "SIP menjaga integritas sistem macOS; mematikannya membuka pintu malware persisten, jadi alat harus diganti atau diisolasi.",
      ["SIP melindungi inti", "Jangan matikan permanen", "Isolasi alat usang"]
    ),
    sesi(
      "XProtect dan malware dikenal",
      "Mac karyawan perusahaan ritel menampilkan peringatan XProtect untuk file unduhan. Karyawan mengabaikannya dan mencari cara tetap membuka file itu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: XProtect dan malware dikenal",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Peringatan XProtect diabaikan", "deteksi tidak ditindaklanjuti"],
            ["Karyawan mencari cara membuka file", "memaksa melewati perlindungan"],
            ["XProtect aktif dan mutakhir", "deteksi bawaan bekerja"],
            ["Sumber unduhan tidak jelas", "asal malware belum diketahui"],
            ["File belum berhasil dibuka", "infeksi mungkin belum terjadi"],
          ],
          [0, 1, 3],
          ["Peringatan bawaan adalah deteksi nyata.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "XProtect adalah antimalware bawaan macOS yang memblokir malware dikenal; peringatannya ditindaklanjuti dengan menghapus file dan memeriksa sumbernya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: XProtect dan malware dikenal",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Hapus file yang diperingatkan, periksa sumber unduhan dan perangkat, dan edukasi karyawan soal peringatan", true, "Benar. XProtect adalah antimalware bawaan macOS yang memblokir malware dikenal; peringatannya ditindaklanjuti dengan menghapus file dan memeriksa sumbernya."],
            ["Bantu karyawan membuka file itu", false, "Belum tepat. melewati deteksi malware"],
            ["Matikan XProtect agar tidak mengganggu", false, "Belum tepat. deteksi bawaan hilang"],
          ],
          ["Peringatan bawaan adalah deteksi nyata.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "XProtect adalah antimalware bawaan macOS yang memblokir malware dikenal; peringatannya ditindaklanjuti dengan menghapus file dan memeriksa sumbernya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan XProtect dan malware dikenal",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Tindakan file", terima: ["Dihapus dan sumbernya diperiksa"], opsi: ["Dihapus dan sumbernya diperiksa", "Dipaksa dibuka"] },
            { label: "Edukasi", terima: ["Peringatan keamanan wajib dilaporkan"], opsi: ["Peringatan keamanan wajib dilaporkan", "Peringatan boleh diabaikan"] },
          ],
          "Tindakan file: {0}. Edukasi: {1}.",
          ["Peringatan bawaan adalah deteksi nyata.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "XProtect adalah antimalware bawaan macOS yang memblokir malware dikenal; peringatannya ditindaklanjuti dengan menghapus file dan memeriksa sumbernya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "XProtect adalah antimalware bawaan macOS yang memblokir malware dikenal; peringatannya ditindaklanjuti dengan menghapus file dan memeriksa sumbernya.",
      ["XProtect deteksi bawaan", "Hapus dan periksa sumber", "Laporkan peringatan"]
    ),
    sesi(
      "TCC izin kamera dan berkas",
      "Aplikasi catatan di Mac direktur meminta akses penuh ke disk, kamera, dan mikrofon padahal fungsinya hanya menulis. Izin diberikan semua saat pemasangan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: TCC izin kamera dan berkas",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Aplikasi catatan meminta akses disk penuh", "melebihi kebutuhan fungsi"],
            ["macOS meminta izin secara eksplisit", "titik kontrol tersedia"],
            ["Kamera dan mikrofon diizinkan tanpa alasan", "risiko pengintaian"],
            ["Fungsi aplikasi jelas terbatas", "kebutuhan minimal mudah dinilai"],
            ["Izin tidak pernah ditinjau", "akses menumpuk"],
          ],
          [0, 2, 4],
          ["Izin melebihi fungsi adalah risiko privasi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "TCC mengatur izin privasi per aplikasi; izin diberikan seminimal fungsi dan ditinjau berkala agar aplikasi tidak mengintip melebihi kebutuhan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: TCC izin kamera dan berkas",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Cabut izin berlebih, sisakan yang sesuai fungsi, dan tinjau izin aplikasi berkala lewat pengaturan privasi", true, "Benar. TCC mengatur izin privasi per aplikasi; izin diberikan seminimal fungsi dan ditinjau berkala agar aplikasi tidak mengintip melebihi kebutuhan."],
            ["Berikan semua izin agar aplikasi lancar", false, "Belum tepat. privasi dikorbankan tanpa perlu"],
            ["Hapus aplikasi tanpa meninjau izin lain", false, "Belum tepat. pola yang sama berulang"],
          ],
          ["Izin melebihi fungsi adalah risiko privasi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "TCC mengatur izin privasi per aplikasi; izin diberikan seminimal fungsi dan ditinjau berkala agar aplikasi tidak mengintip melebihi kebutuhan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan TCC izin kamera dan berkas",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Izin aplikasi", terima: ["Seminimal fungsi, ditinjau berkala"], opsi: ["Seminimal fungsi, ditinjau berkala", "Semua diberikan saat pasang"] },
            { label: "Akses disk penuh", terima: ["Hanya aplikasi yang benar-benar butuh"], opsi: ["Hanya aplikasi yang benar-benar butuh", "Semua aplikasi boleh"] },
          ],
          "Izin aplikasi: {0}. Akses disk penuh: {1}.",
          ["Izin melebihi fungsi adalah risiko privasi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "TCC mengatur izin privasi per aplikasi; izin diberikan seminimal fungsi dan ditinjau berkala agar aplikasi tidak mengintip melebihi kebutuhan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "TCC mengatur izin privasi per aplikasi; izin diberikan seminimal fungsi dan ditinjau berkala agar aplikasi tidak mengintip melebihi kebutuhan.",
      ["Izin seminimal fungsi", "Tinjau TCC berkala", "Cabut yang berlebih"]
    ),
    sesi(
      "FileVault Mac eksekutif",
      "MacBook eksekutif perusahaan tambang sering dibawa bepergian tetapi FileVault belum aktif. Data negosiasi sensitif tersimpan di dalamnya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: FileVault Mac eksekutif",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Mac terdaftar di MDM", "kebijakan bisa ditegakkan"],
            ["FileVault belum aktif", "disk terbaca bila hilang"],
            ["Data negosiasi sensitif di perangkat", "dampak bocor besar"],
            ["Data juga tersimpan di cloud perusahaan", "pekerjaan tidak bergantung satu perangkat"],
            ["Perangkat sering bepergian", "risiko hilang tinggi"],
          ],
          [1, 2, 4],
          ["Mac bepergian wajib terenkripsi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "FileVault mengenkripsi disk Mac sehingga perangkat hilang tidak membocorkan data; kunci pemulihan dikelola terpusat.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: FileVault Mac eksekutif",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Aktifkan FileVault lewat MDM dengan kunci pemulihan terkelola dan pantau kepatuhan semua Mac", true, "Benar. FileVault mengenkripsi disk Mac sehingga perangkat hilang tidak membocorkan data; kunci pemulihan dikelola terpusat."],
            ["Andalkan kata sandi login saja", false, "Belum tepat. disk bisa dibaca di luar sistem"],
            ["Larang eksekutif membawa Mac", false, "Belum tepat. tidak realistis"],
          ],
          ["Mac bepergian wajib terenkripsi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "FileVault mengenkripsi disk Mac sehingga perangkat hilang tidak membocorkan data; kunci pemulihan dikelola terpusat.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan FileVault Mac eksekutif",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Enkripsi Mac", terima: ["FileVault aktif terkelola MDM"], opsi: ["FileVault aktif terkelola MDM", "Tidak terenkripsi"] },
            { label: "Kunci pemulihan", terima: ["Tersimpan aman terpusat"], opsi: ["Tersimpan aman terpusat", "Hanya diingat pengguna"] },
          ],
          "Enkripsi Mac: {0}. Kunci pemulihan: {1}.",
          ["Mac bepergian wajib terenkripsi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "FileVault mengenkripsi disk Mac sehingga perangkat hilang tidak membocorkan data; kunci pemulihan dikelola terpusat.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "FileVault mengenkripsi disk Mac sehingga perangkat hilang tidak membocorkan data; kunci pemulihan dikelola terpusat.",
      ["FileVault wajib aktif", "Kunci terkelola pusat", "Pantau kepatuhan Mac"]
    ),
    sesi(
      "LaunchAgent mencurigakan",
      "Mac karyawan startup di Bandung lambat dan ada LaunchAgent tak dikenal yang menjalankan skrip dari folder unduhan tiap login. Tidak ada yang ingat memasangnya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: LaunchAgent mencurigakan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["LaunchAgent tak dikenal tiap login", "persistensi mencurigakan"],
            ["Skrip berjalan dari folder unduhan", "lokasi tidak wajar"],
            ["Daftar LaunchAgent bisa diperiksa", "bukti tersedia"],
            ["Tidak ada yang mengakui memasang", "asal tidak jelas"],
            ["Pengguna melaporkan kelambatan", "deteksi awal dari pengguna"],
          ],
          [0, 1, 3],
          ["Persistensi tak dikenal adalah tanda bahaya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "LaunchAgent adalah mekanisme persistensi macOS; yang tak dikenal dari lokasi mencurigakan diselidiki, dicabut, dan dicari asal masuknya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: LaunchAgent mencurigakan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Isolasi dan periksa LaunchAgent serta skripnya, cabut persistensi, pindai perangkat, dan telusuri asal masuknya", true, "Benar. LaunchAgent adalah mekanisme persistensi macOS; yang tak dikenal dari lokasi mencurigakan diselidiki, dicabut, dan dicari asal masuknya."],
            ["Hapus file saja tanpa penyelidikan", false, "Belum tepat. asal masuk dan dampak tak diketahui"],
            ["Biarkan karena mungkin aplikasi sah", false, "Belum tepat. persistensi asing dibiarkan"],
          ],
          ["Persistensi tak dikenal adalah tanda bahaya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "LaunchAgent adalah mekanisme persistensi macOS; yang tak dikenal dari lokasi mencurigakan diselidiki, dicabut, dan dicari asal masuknya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan LaunchAgent mencurigakan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Persistensi asing", terima: ["Diselidiki, dicabut, asal ditelusuri"], opsi: ["Diselidiki, dicabut, asal ditelusuri", "Dibiarkan selama Mac jalan"] },
            { label: "Perangkat", terima: ["Dipindai dan dipantau setelah dibersihkan"], opsi: ["Dipindai dan dipantau setelah dibersihkan", "Dianggap bersih tanpa cek"] },
          ],
          "Persistensi asing: {0}. Perangkat: {1}.",
          ["Persistensi tak dikenal adalah tanda bahaya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "LaunchAgent adalah mekanisme persistensi macOS; yang tak dikenal dari lokasi mencurigakan diselidiki, dicabut, dan dicari asal masuknya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "LaunchAgent adalah mekanisme persistensi macOS; yang tak dikenal dari lokasi mencurigakan diselidiki, dicabut, dan dicari asal masuknya.",
      ["LaunchAgent titik persistensi", "Lokasi skrip mencurigakan", "Telusuri asal masuk"]
    ),
    sesi(
      "MDM untuk armada Mac",
      "Perusahaan desain di Yogyakarta punya 60 Mac tanpa pengelolaan terpusat. Pembaruan, enkripsi, dan penghapusan jarak jauh bergantung pada tiap karyawan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: MDM untuk armada Mac",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Enam puluh Mac tanpa pengelolaan pusat", "kebijakan tak bisa ditegakkan"],
            ["Mac mendukung pendaftaran MDM", "jalur pengelolaan tersedia"],
            ["Pembaruan bergantung karyawan", "patch tertinggal"],
            ["Inventaris Mac cukup akurat", "pendaftaran bisa dimulai"],
            ["Tidak ada wipe jarak jauh", "perangkat hilang tak bisa dibersihkan"],
          ],
          [0, 2, 4],
          ["Armada tanpa MDM tak terkelola.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "MDM menegakkan kebijakan Mac secara terpusat: pembaruan, enkripsi, konfigurasi, dan wipe jarak jauh saat perangkat hilang.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: MDM untuk armada Mac",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Daftarkan semua Mac ke MDM, tegakkan enkripsi dan pembaruan, dan uji wipe jarak jauh pada perangkat uji", true, "Benar. MDM menegakkan kebijakan Mac secara terpusat: pembaruan, enkripsi, konfigurasi, dan wipe jarak jauh saat perangkat hilang."],
            ["Kirim panduan konfigurasi lewat email", false, "Belum tepat. kepatuhan tak terverifikasi"],
            ["Kelola Mac penting saja", false, "Belum tepat. sisanya tetap buta"],
          ],
          ["Armada tanpa MDM tak terkelola.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "MDM menegakkan kebijakan Mac secara terpusat: pembaruan, enkripsi, konfigurasi, dan wipe jarak jauh saat perangkat hilang.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan MDM untuk armada Mac",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pengelolaan Mac", terima: ["MDM terpusat untuk semua perangkat"], opsi: ["MDM terpusat untuk semua perangkat", "Manual per karyawan"] },
            { label: "Perangkat hilang", terima: ["Wipe jarak jauh teruji"], opsi: ["Wipe jarak jauh teruji", "Pasrah pada kata sandi"] },
          ],
          "Pengelolaan Mac: {0}. Perangkat hilang: {1}.",
          ["Armada tanpa MDM tak terkelola.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "MDM menegakkan kebijakan Mac secara terpusat: pembaruan, enkripsi, konfigurasi, dan wipe jarak jauh saat perangkat hilang.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "MDM menegakkan kebijakan Mac secara terpusat: pembaruan, enkripsi, konfigurasi, dan wipe jarak jauh saat perangkat hilang.",
      ["MDM menegakkan kebijakan", "Wipe jarak jauh teruji", "Semua Mac terdaftar"]
    ),
    sesi(
      "Unified Log memburu jejak",
      "Setelah insiden phishing, tim perlu tahu proses apa yang jalan di Mac korban dan kapan. Mereka belum pernah memakai Unified Log macOS.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Unified Log memburu jejak",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Unified Log tersimpan di perangkat", "bukti tersedia"],
            ["Aktivitas proses korban belum diketahui", "garis waktu insiden kosong"],
            ["Tim belum bisa menyaring Unified Log", "bukti sulit digali"],
            ["Waktu email phishing diketahui", "titik awal pencarian ada"],
            ["Waktu klik phishing belum dipastikan", "jendela pencarian lebar"],
          ],
          [1, 2, 4],
          ["Log terpadu adalah ingatan Mac.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Unified Log mencatat aktivitas sistem dan aplikasi macOS; penyaringan menurut proses dan waktu membantu merekonstruksi insiden.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Unified Log memburu jejak",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Saring Unified Log menurut jendela waktu dan proses terkait, korelasikan dengan email phishing, dan simpan bukti penyelidikan", true, "Benar. Unified Log mencatat aktivitas sistem dan aplikasi macOS; penyaringan menurut proses dan waktu membantu merekonstruksi insiden."],
            ["Instal ulang Mac langsung", false, "Belum tepat. bukti insiden musnah"],
            ["Tanya korban saja dari ingatan", false, "Belum tepat. ingatan tidak lengkap"],
          ],
          ["Log terpadu adalah ingatan Mac.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Unified Log mencatat aktivitas sistem dan aplikasi macOS; penyaringan menurut proses dan waktu membantu merekonstruksi insiden.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Unified Log memburu jejak",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penggalian bukti", terima: ["Unified Log disaring per waktu dan proses"], opsi: ["Unified Log disaring per waktu dan proses", "Instal ulang tanpa memeriksa"] },
            { label: "Hasil penyelidikan", terima: ["Garis waktu terdokumentasi"], opsi: ["Garis waktu terdokumentasi", "Kesimpulan dari ingatan"] },
          ],
          "Penggalian bukti: {0}. Hasil penyelidikan: {1}.",
          ["Log terpadu adalah ingatan Mac.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Unified Log mencatat aktivitas sistem dan aplikasi macOS; penyaringan menurut proses dan waktu membantu merekonstruksi insiden.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Unified Log mencatat aktivitas sistem dan aplikasi macOS; penyaringan menurut proses dan waktu membantu merekonstruksi insiden.",
      ["Unified Log ingatan sistem", "Saring waktu dan proses", "Simpan bukti penyelidikan"]
    ),
  ],
}
