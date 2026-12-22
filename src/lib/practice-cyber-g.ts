import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 13-14 (16 lesson).
   Contoh serangan hanya di aplikasi lab milik sendiri untuk diperbaiki. */

export const PRACTICE_CYBER_G: Record<number, PracticeSession[]> = {
  13: [
    // Authorization
    sesi(
      "Tombol disembunyikan, API tetap terbuka",
      "Aplikasi inventaris gudang di Semarang menyembunyikan tombol hapus untuk staf biasa, tetapi endpoint DELETE di API lab tidak memeriksa peran. Staf biasa yang tahu URL-nya bisa menghapus data.",
      "Kamu bisa menegakkan otorisasi di server pada setiap permintaan.",
      [
        kode(
          "Pasang pemeriksaan peran di server",
          "Perbaiki endpoint hapus lab: hanya peran admin yang boleh, selain itu balas 403. Pemeriksaan harus di server, bukan mengandalkan tombol yang disembunyikan.",
          "JavaScript (Node.js)",
          "app.delete('/api/barang/:id', (req, res) => {\n  db.hapusBarang(req.params.id);\n  res.sendStatus(204);\n});",
          [
            ["Memeriksa peran pengguna login", "req\\.user\\.role"],
            ["Menolak dengan 403", "403"],
            ["Hapus hanya setelah lolos periksa", "hapusBarang"],
          ],
          "app.delete('/api/barang/:id', requireAuth, (req, res) => {\n  if (req.user.role !== 'admin') return res.sendStatus(403);\n  db.hapusBarang(req.params.id);\n  res.sendStatus(204);\n});",
          [
            "UI menyembunyikan tombol bukan otorisasi; server yang memutuskan.",
            "Cek req.user.role di handler, balas 403 untuk bukan admin.",
          ],
          "Setiap permintaan diperiksa server; memanggil API langsung tidak lagi melewati aturan.",
          "Endpoint hapus kini menolak staf biasa dengan 403."
        ),
        pilih(
          "Kenapa cek di frontend tidak cukup",
          "Kenapa menyembunyikan tombol di frontend bukan otorisasi?",
          [
            ["Penyerang tidak memakai frontend; ia memanggil API langsung dengan tokennya sendiri", true, "Benar. Kendali di sisi klien berada di tangan penyerang."],
            ["Frontend terlalu lambat memeriksa", false, "Bukan soal kecepatan; soal siapa yang mengendalikan pemeriksaan."],
            ["Tombol bisa muncul lagi karena bug tampilan", false, "Walau tampilan sempurna, API tetap terbuka tanpa cek server."],
          ],
          [
            "Klien dikendalikan pengguna; server dikendalikan kita.",
            "Otorisasi wajib ditegakkan server.",
          ],
          "Sembunyikan tombol untuk UX, tegakkan aturan di server untuk keamanan.",
          "Tim sepakat: semua endpoint diperiksa server."
        ),
        tandai(
          "Tantangan: audit endpoint lain",
          "Tandai endpoint lab yang masih tanpa otorisasi server.",
          ["Endpoint", "Keterangan"],
          [
            ["GET /api/laporan-keuangan", "hanya cek login, semua peran bisa"],
            ["PUT /api/profil", "memeriksa pemilik profil di server"],
            ["POST /api/persetujuan", "percaya field peran dari body permintaan"],
            ["DELETE /api/pengguna/:id", "cek peran admin di server"],
            ["GET /api/invoice/:id", "tidak memeriksa invoice milik siapa"],
          ],
          [0, 2, 4],
          [
            "Cari yang hanya cek login, percaya body, atau tidak cek kepemilikan.",
            "Laporan keuangan, persetujuan percaya body, invoice tanpa cek pemilik adalah lubangnya.",
          ],
          "Login saja bukan otorisasi; peran dan kepemilikan harus diperiksa per objek.",
          "3 endpoint tanpa otorisasi ditandai untuk diperbaiki."
        ),
      ],
      "Otorisasi ditegakkan server di setiap permintaan, bukan disembunyikan di UI.",
      ["Frontend bukan batas keamanan", "Cek peran dan kepemilikan di server", "Percaya field dari klien itu lubang"]
    ),
    // RBAC
    sesi(
      "Peran yang terlalu gemuk",
      "Sistem klinik di Depok punya peran staf yang bisa melihat pasien, mengubah jadwal, menghapus rekam medis, dan mengelola pengguna sekaligus. Hampir semua karyawan diberi peran itu agar praktis.",
      "Kamu bisa memecah peran mengikuti tugas nyata dan least privilege.",
      [
        tandai(
          "Pilah izin per tugas",
          "Tandai izin yang wajar untuk peran resepsionis klinik.",
          ["Izin", "Keterangan"],
          [
            ["Melihat jadwal dokter dan mendaftarkan pasien", "tugas harian resepsionis"],
            ["Menghapus rekam medis permanen", "tindakan destruktif langka"],
            ["Mengubah data kontak pasien", "koreksi administratif"],
            ["Mengelola akun dan peran pengguna", "tugas admin sistem"],
            ["Melihat tagihan pasien untuk pembayaran", "tugas kasir terbatas"],
          ],
          [0, 2, 4],
          [
            "Izin mengikuti tugas harian, bukan kenyamanan.",
            "Jadwal, data kontak, tagihan untuk pembayaran. Hapus rekam medis dan kelola pengguna bukan tugas resepsionis.",
          ],
          "Peran yang gemuk membuat satu akun kompromi berdampak besar.",
          "Peran resepsionis dipangkas sesuai tugas."
        ),
        pilih(
          "Satu orang, dua tugas",
          "Kepala klinik juga bertugas sebagai admin sistem. Cara memberi akses yang benar?",
          [
            ["Dua peran terpisah, peran admin hanya aktif saat dibutuhkan dan tercatat", true, "Benar. Pemisahan peran membatasi dampak dan membuat audit jelas."],
            ["Gabungkan semua izin ke satu peran super untuknya selamanya", false, "Peran super permanen adalah target paling berharga dan sulit diaudit."],
            ["Berikan password admin bersama ke tim", false, "Akun bersama menghancurkan akuntabilitas."],
          ],
          [
            "Hak istimewa dipakai saat perlu, bukan menempel terus.",
            "Peran terpisah, diaktifkan saat dibutuhkan, tercatat.",
          ],
          "RBAC yang baik memisahkan tugas dan mengaktifkan hak seperlunya.",
          "Peran admin dipisah dan aktivasinya tercatat."
        ),
        isi(
          "Tantangan: rancang peran baru",
          "Isi prinsip perancangan peran untuk sistem klinik.",
          [
            { label: "Peran dirancang mengikuti", terima: ["tugas", "fungsi kerja", "pekerjaan"], opsi: ["Tugas nyata", "Jabatan tertinggi", "Permintaan siapa pun"] },
            { label: "Izin bawaan peran baru adalah", terima: ["paling sedikit", "minimum", "least privilege", "seminimal mungkin"], opsi: ["Paling sedikit yang dibutuhkan", "Semua izin", "Izin admin"] },
          ],
          "Peran mengikuti {0} dengan izin {1}.",
          [
            "Least privilege sebagai bawaan.",
            "Tugas nyata, izin paling sedikit.",
          ],
          "Peran ramping membatasi kerusakan akun yang kompromi.",
          "Panduan perancangan peran ditetapkan."
        ),
      ],
      "RBAC: peran mengikuti tugas, izin seminimal mungkin.",
      ["Peran gemuk berbahaya", "Pisahkan peran istimewa", "Least privilege sebagai bawaan"]
    ),
    // ABAC
    sesi(
      "Dokter hanya boleh pasien unitnya, jam dinasnya",
      "Rumah sakit di Surabaya butuh aturan lebih halus dari peran: dokter boleh membuka rekam medis hanya pasien di unitnya, saat jam dinas, dari jaringan rumah sakit. Peran dokter saja tidak cukup.",
      "Kamu bisa merancang kebijakan ABAC dari atribut subjek, objek, dan lingkungan.",
      [
        tandai(
          "Pilah atribut kebijakan",
          "Tandai yang merupakan atribut lingkungan dalam kebijakan akses ini.",
          ["Atribut", "Keterangan"],
          [
            ["Unit dokter sama dengan unit pasien", "hubungan subjek-objek"],
            ["Jam akses dalam jadwal dinas", "waktu akses"],
            ["Peran pengguna adalah dokter", "atribut subjek"],
            ["Akses dari jaringan internal rumah sakit", "lokasi jaringan"],
            ["Sensitivitas rekam medis tinggi", "atribut objek"],
          ],
          [1, 3],
          [
            "Lingkungan = konteks saat akses: waktu dan jaringan.",
            "Jam dinas dan jaringan internal adalah atribut lingkungan.",
          ],
          "ABAC menilai subjek, objek, tindakan, dan lingkungan sekaligus.",
          "Atribut kebijakan terpetakan."
        ),
        isi(
          "Tulis kebijakan aksesnya",
          "Isi kebijakan ABAC untuk membuka rekam medis.",
          [
            { label: "Subjek harus berperan", terima: ["dokter"], opsi: ["Dokter", "Siapa pun login", "Tamu"] },
            { label: "Unit dokter harus sama dengan unit", terima: ["pasien"], opsi: ["Pasien", "Direktur", "Server"] },
            { label: "Di luar jam dinas, akses", terima: ["ditolak", "ditolak kecuali darurat tercatat", "membutuhkan persetujuan"], opsi: ["Ditolak kecuali darurat tercatat", "Selalu boleh", "Tidak diperiksa"] },
          ],
          "Izinkan bila peran {0}, unit sama dengan unit {1}, dan di luar jam dinas akses {2}.",
          [
            "Gabungkan peran, hubungan unit, dan waktu.",
            "Dokter, pasien, ditolak kecuali darurat tercatat.",
          ],
          "Kebijakan atribut menangkap konteks yang tidak bisa ditangkap peran saja.",
          "Kebijakan ABAC rekam medis aktif."
        ),
        pilih(
          "Tantangan: akses darurat",
          "Dokter unit lain harus membuka rekam medis pasien gawat darurat malam ini. Mekanisme yang benar?",
          [
            ["Break-glass: akses darurat dibuka dengan alasan wajib, alert, dan ditinjau sesudahnya", true, "Benar. Keselamatan pasien didahulukan, tetapi aksesnya tercatat dan diaudit."],
            ["Tolak mutlak tanpa pengecualian", false, "Aturan yang menghalangi penyelamatan nyawa akan dilanggar orang dengan cara tak tercatat."],
            ["Berikan peran dokter-super permanen ke semua dokter", false, "Itu membuang seluruh pembatasan unit selamanya."],
          ],
          [
            "Darurat butuh jalan resmi yang tercatat.",
            "Break-glass dengan alasan, alert, dan peninjauan.",
          ],
          "Pengecualian darurat yang diaudit lebih aman daripada larangan yang dilanggar diam-diam.",
          "Mekanisme break-glass disiapkan."
        ),
      ],
      "ABAC menilai atribut subjek, objek, dan lingkungan; darurat lewat break-glass teraudit.",
      ["Peran saja sering tidak cukup", "Atribut lingkungan: waktu dan jaringan", "Break-glass untuk darurat"]
    ),
    // ACL
    sesi(
      "Daftar izin folder yang membengkak",
      "Folder keuangan perusahaan konstruksi di Balikpapan punya ACL berisi 47 nama orang yang ditambahkan bertahun-tahun, termasuk mantan karyawan dan vendor yang proyeknya selesai 2023.",
      "Kamu bisa membersihkan ACL dan menggantinya dengan grup berbasis peran.",
      [
        tandai(
          "Temukan entri ACL bermasalah",
          "Tandai entri ACL yang harus dicabut.",
          ["Entri ACL", "Keterangan"],
          [
            ["budi@perusahaan (staf keuangan aktif)", "masih bertugas"],
            ["mantan.staf@perusahaan (keluar 2022)", "sudah tidak bekerja"],
            ["vendor.proyek@luar (proyek selesai 2023)", "akses tidak lagi dibutuhkan"],
            ["grup-keuangan (peran resmi)", "dikelola terpusat"],
            ["semua-pengguna (baca dan tulis)", "terlalu luas untuk folder keuangan"],
          ],
          [1, 2, 4],
          [
            "Yang sudah pergi, selesai, atau terlalu luas harus dicabut.",
            "Mantan staf, vendor selesai, dan semua-pengguna adalah masalahnya.",
          ],
          "ACL per orang membengkak dan basi; grup peran lebih mudah dirawat.",
          "3 entri ACL bermasalah ditandai untuk dicabut."
        ),
        urut(
          "Bersihkan ACL dengan aman",
          "Susun langkah pembersihan ACL folder keuangan.",
          [
            "Ekspor ACL saat ini sebagai bukti dan cadangan",
            "Konfirmasi ke pemilik folder siapa yang masih butuh akses",
            "Pindahkan yang sah ke grup peran keuangan",
            "Cabut entri perorangan basi dan akses semua-pengguna",
            "Uji akses staf keuangan dan catat perubahan",
          ],
          [
            "Cadangkan, konfirmasi, pindah ke grup, cabut basi, uji.",
            "Ekspor, konfirmasi pemilik, grup peran, cabut, uji.",
          ],
          "Pembersihan akses tanpa konfirmasi pemilik bisa memutus kerja sah.",
          "ACL folder keuangan bersih dan berbasis grup."
        ),
        pilih(
          "Tantangan: ACL vs grup peran",
          "Kenapa grup peran lebih baik daripada ACL per orang untuk folder tim?",
          [
            ["Keanggotaan grup mengikuti proses HR: masuk, pindah, keluar otomatis tercermin", true, "Benar. Satu tempat mengelola, tidak ada entri basi tertinggal di tiap folder."],
            ["Grup peran tidak bisa diaudit", false, "Justru keanggotaan grup mudah diaudit terpusat."],
            ["ACL per orang selalu lebih aman", false, "ACL per orang yang basi adalah temuan audit klasik."],
          ],
          [
            "Pikirkan siapa yang memperbarui saat orang keluar.",
            "Grup peran mengikuti lifecycle karyawan.",
          ],
          "Akses harus mengikuti lifecycle orang, bukan menempel di folder.",
          "Standar akses folder beralih ke grup peran."
        ),
      ],
      "ACL basi adalah risiko; akses folder lewat grup peran yang mengikuti lifecycle.",
      ["Cabut mantan karyawan dan vendor selesai", "Konfirmasi pemilik sebelum membersihkan", "Grup peran mengalahkan ACL per orang"]
    ),
    // Privilege Escalation
    sesi(
      "Dari staf biasa jadi admin lewat celah izin",
      "Di aplikasi lab perusahaan, staf biasa mengubah field role di profilnya sendiri menjadi admin karena server menerima semua field yang dikirim. Kamu menutup jalur eskalasi hak ini.",
      "Kamu bisa menutup mass assignment dan eskalasi hak vertikal.",
      [
        kode(
          "Tutup mass assignment profil",
          "Perbaiki endpoint update profil lab: hanya nama dan telepon yang boleh diubah pengguna; field role dari klien harus diabaikan.",
          "JavaScript (Node.js)",
          "app.put('/api/profil', requireAuth, (req, res) => {\n  db.updatePengguna(req.user.id, req.body);\n  res.sendStatus(200);\n});",
          [
            ["Allow-list field yang boleh diubah", "nama"],
            ["Tidak meneruskan req.body mentah", "^(?![\\s\\S]*updatePengguna\\(req\\.user\\.id,\\s*req\\.body\\))"],
            ["Field role tidak diambil dari klien", "^(?![\\s\\S]*req\\.body\\.role)"],
          ],
          "app.put('/api/profil', requireAuth, (req, res) => {\n  const { nama, telepon } = req.body;\n  db.updatePengguna(req.user.id, { nama, telepon });\n  res.sendStatus(200);\n});",
          [
            "Ambil hanya field yang memang boleh diubah pengguna.",
            "Destructure nama dan telepon saja; role tidak pernah dari klien.",
          ],
          "Mass assignment terjadi saat server percaya semua field kiriman klien.",
          "Field role tidak lagi bisa diubah lewat profil."
        ),
        tandai(
          "Pilah eskalasi vertikal dan horizontal",
          "Tandai yang merupakan eskalasi vertikal (naik tingkat hak).",
          ["Kejadian lab", "Keterangan"],
          [
            ["Staf mengubah role sendiri jadi admin", "naik tingkat hak"],
            ["Staf membuka invoice staf lain sesama level", "akses sesama tingkat"],
            ["Pengguna biasa memanggil endpoint khusus admin", "memakai hak lebih tinggi"],
            ["Pengguna mengganti ID di URL ke akun tetangga", "sesama tingkat"],
            ["Magang memakai token admin yang bocor", "hak tertinggi dipakai bukan pemiliknya"],
          ],
          [0, 2, 4],
          [
            "Vertikal = naik ke hak lebih tinggi. Horizontal = sesama level.",
            "Ubah role, endpoint admin, token admin adalah vertikal.",
          ],
          "Membedakan arah eskalasi membantu memilih pertahanan dan prioritas.",
          "Kejadian eskalasi terklasifikasi."
        ),
        isi(
          "Tantangan: pertahanan berlapis",
          "Isi dua pertahanan tambahan terhadap eskalasi hak.",
          [
            { label: "Perubahan peran hanya boleh dilakukan lewat endpoint khusus dengan pemeriksaan", terima: ["admin", "peran admin", "otorisasi admin"], opsi: ["Otorisasi admin di server", "Frontend", "Permintaan pengguna"] },
            { label: "Setiap perubahan peran wajib dicatat di", terima: ["log audit", "audit log", "log"], opsi: ["Log audit", "Catatan pribadi", "Tidak dicatat"] },
          ],
          "Perubahan peran butuh {0} dan tercatat di {1}.",
          [
            "Jalur khusus, pemeriksaan server, jejak audit.",
            "Otorisasi admin dan log audit.",
          ],
          "Hak istimewa yang berubah tanpa jejak adalah undangan penyalahgunaan.",
          "Perubahan peran kini terotorisasi dan teraudit."
        ),
      ],
      "Eskalasi hak ditutup allow-list field, cek server, dan audit perubahan peran.",
      ["Mass assignment membuka eskalasi", "Vertikal naik hak, horizontal sesama level", "Perubahan peran wajib teraudit"]
    ),
    // Separation of Duties
    sesi(
      "Yang membuat pembayaran tidak boleh menyetujui",
      "Di perusahaan dagang di Medan, satu staf keuangan bisa membuat permintaan pembayaran, menyetujuinya, dan mencairkannya sendiri. Audit menemukan pembayaran fiktif ke rekening pribadi.",
      "Kamu bisa menerapkan pemisahan tugas pada proses pembayaran.",
      [
        pilih(
          "Pemisahan yang benar",
          "Rancangan pemisahan tugas pembayaran yang benar?",
          [
            ["Pembuat permintaan, penyetuju, dan pencair adalah orang berbeda; sistem menolak orang yang sama", true, "Benar. Kecurangan butuh kolusi beberapa orang, jauh lebih sulit dan mudah terdeteksi."],
            ["Satu orang boleh semua asal jujur dan lama bekerja", false, "Kepercayaan personal bukan kendali; audit membuktikan risikonya."],
            ["Dua orang cukup bila salah satunya membuat dan menyetujui sekaligus", false, "Membuat dan menyetujui oleh orang sama adalah inti masalahnya."],
          ],
          [
            "Tidak ada satu orang yang menguasai seluruh rantai uang.",
            "Buat, setujui, cairkan: tiga orang berbeda.",
          ],
          "Pemisahan tugas membuat kecurangan butuh kolusi.",
          "Alur pembayaran dipecah tiga peran."
        ),
        tandai(
          "Temukan konflik tugas lain",
          "Tandai pasangan tugas yang tidak boleh dipegang orang yang sama.",
          ["Pasangan tugas", "Keterangan"],
          [
            ["Membuat vendor baru + menyetujui pembayaran ke vendor itu", "vendor fiktif bisa dibayar sendiri"],
            ["Melihat laporan penjualan + mencetak laporan", "dua-duanya baca"],
            ["Mengubah rekening tujuan + mencairkan pembayaran", "uang bisa dibelokkan"],
            ["Mengelola pengguna + menyetujui akses istimewa sendiri", "memberi diri sendiri hak"],
            ["Menginput data + melihat data yang diinput", "alur kerja normal"],
          ],
          [0, 2, 3],
          [
            "Konflik bila satu orang bisa menciptakan dan mengesahkan keuntungan.",
            "Vendor+ bayar, ubah rekening+cairkan, kelola pengguna+setujui sendiri adalah konflik.",
          ],
          "Konflik tugas adalah tempat kecurangan bersembunyi.",
          "3 konflik tugas ditandai untuk dipisah."
        ),
        isi(
          "Tantangan: tim kecil",
          "Tim keuangan hanya 3 orang. Isi kompensasinya bila pemisahan penuh sulit.",
          [
            { label: "Pembayaran di atas ambang tertentu wajib persetujuan", terima: ["direktur", "atasan", "manajer"], opsi: ["Direktur", "Pembuatnya sendiri", "Vendor"] },
            { label: "Semua pembayaran ditinjau ulang berkala oleh pihak", terima: ["independen", "lain", "di luar tim"], opsi: ["Independen", "Yang sama", "Tidak ada"] },
          ],
          "Nilai besar butuh persetujuan {0} dan peninjauan {1} berkala.",
          [
            "Ambang nilai dan peninjauan independen mengompensasi tim kecil.",
            "Direktur dan independen.",
          ],
          "Kompensasi kendali menjaga prinsip saat tim terbatas.",
          "Kendali kompensasi pembayaran ditetapkan."
        ),
      ],
      "Pemisahan tugas: buat, setujui, cairkan oleh orang berbeda.",
      ["Satu orang jangan kuasai rantai uang", "Konflik tugas memicu kecurangan", "Tim kecil pakai ambang dan peninjauan"]
    ),
    // Access Review
    sesi(
      "Review akses triwulanan yang menemukan hantu",
      "Review akses perusahaan fintech di Jakarta menemukan 23 akun mantan karyawan masih aktif, 9 akun vendor tanpa pemilik, dan staf magang dengan akses produksi penuh sejak 6 bulan lalu.",
      "Kamu bisa menjalankan review akses yang benar-benar mencabut, bukan sekadar menandatangani.",
      [
        urut(
          "Alur review akses",
          "Susun alur review akses triwulanan yang efektif.",
          [
            "Tarik daftar semua akun dan haknya dari sistem",
            "Pemilik bisnis mengonfirmasi tiap akses masih dibutuhkan",
            "Cabut akses yang tidak dikonfirmasi atau tidak berpemilik",
            "Periksa akun istimewa dan vendor secara khusus",
            "Catat hasil, pengecualian, dan tindak lanjut review berikutnya",
          ],
          [
            "Daftar, konfirmasi pemilik, cabut yang tak terkonfirmasi, fokus istimewa, catat.",
            "Tarik daftar, konfirmasi, cabut, periksa istimewa, dokumentasi.",
          ],
          "Review tanpa pencabutan hanya upacara tanda tangan.",
          "Review akses menghasilkan pencabutan nyata."
        ),
        tandai(
          "Prioritas pencabutan",
          "Tandai temuan yang harus dicabut paling dulu.",
          ["Temuan", "Keterangan"],
          [
            ["Akun mantan karyawan masih aktif dengan akses produksi", "orang luar memegang akses"],
            ["Staf aktif aksesnya sesuai tugas", "normal"],
            ["Akun vendor tanpa pemilik dan tanpa tanggal kedaluwarsa", "tidak ada yang bertanggung jawab"],
            ["Magang akses produksi penuh 6 bulan", "jauh melebihi kebutuhan"],
            ["Admin sistem dengan MFA dan tercatat", "istimewa tetapi terkendali"],
          ],
          [0, 2, 3],
          [
            "Mantan karyawan, tanpa pemilik, dan hak berlebih adalah prioritas.",
            "Mantan karyawan produksi, vendor tanpa pemilik, magang penuh dicabut dulu.",
          ],
          "Akun hantu dan hak berlebih adalah pintu yang terlupakan.",
          "Prioritas pencabutan ditetapkan."
        ),
        pilih(
          "Tantangan: atasan selalu menyetujui semua",
          "Manajer menyetujui semua akses timnya tanpa membaca. Perbaikan prosesnya?",
          [
            ["Tampilkan perubahan sejak review lalu dan akses berisiko tinggi secara menonjol, wajib alasan untuk yang istimewa", true, "Benar. Review dirancang agar yang berisiko terlihat dan butuh keputusan sadar."],
            ["Hapus review akses karena tidak berguna", false, "Yang diperbaiki desainnya, bukan dibuang kendalinya."],
            ["Tambah halaman tanda tangan", false, "Tanda tangan tambahan tidak membuat orang membaca."],
          ],
          [
            "Buat risiko terlihat dan persetujuan istimewa butuh alasan.",
            "Sorot perubahan dan risiko tinggi, wajib alasan.",
          ],
          "Desain review menentukan apakah ia kendali atau upacara.",
          "Formulir review didesain ulang berbasis risiko."
        ),
      ],
      "Review akses efektif mencabut akun hantu dan hak berlebih.",
      ["Konfirmasi pemilik, cabut yang tak terkonfirmasi", "Akun vendor wajib berpemilik dan kedaluwarsa", "Sorot risiko agar review dibaca"]
    ),
    // Deny by Default
    sesi(
      "Endpoint baru yang terbuka untuk semua",
      "Tim produk startup di Bandung merilis endpoint laporan baru. Karena aturan bawaan sistemnya mengizinkan, endpoint itu bisa diakses semua pengguna login termasuk akun uji coba publik.",
      "Kamu bisa menerapkan deny by default pada API dan firewall.",
      [
        pilih(
          "Prinsip deny by default",
          "Apa arti deny by default untuk endpoint baru?",
          [
            ["Endpoint tertutup untuk semua sampai ada aturan eksplisit yang mengizinkan peran tertentu", true, "Benar. Lupa mengatur berarti tertutup, bukan terbuka."],
            ["Endpoint terbuka sampai ada yang mengeluh", false, "Itu allow by default, penyebab insiden ini."],
            ["Endpoint hanya tertutup malam hari", false, "Waktu bukan prinsip otorisasi bawaan."],
          ],
          [
            "Keadaan awal yang aman adalah tertutup.",
            "Tertutup sampai diizinkan eksplisit.",
          ],
          "Deny by default membuat kelalaian berujung aman.",
          "Prinsip deny by default disepakati tim."
        ),
        kode(
          "Ubah bawaan middleware otorisasi",
          "Perbaiki middleware lab: tolak 403 kecuali peran pengguna ada di daftar izin endpoint.",
          "JavaScript (Node.js)",
          "function izin(peranDiizinkan) {\n  return (req, res, next) => {\n    if (peranDiizinkan.includes(req.user.role)) return next();\n    return next(); // bawaan: lolos\n  };\n}",
          [
            ["Menolak dengan 403 di luar daftar izin", "403"],
            ["Tidak ada lolos bawaan", "^(?![\\s\\S]*bawaan: lolos)"],
          ],
          "function izin(peranDiizinkan) {\n  return (req, res, next) => {\n    if (peranDiizinkan.includes(req.user.role)) return next();\n    return res.sendStatus(403);\n  };\n}",
          [
            "Cabang else harus menolak, bukan meloloskan.",
            "Di luar daftar izin: res.sendStatus(403).",
          ],
          "Satu baris bawaan menentukan aman atau terbukanya seluruh API.",
          "Middleware kini menolak secara bawaan."
        ),
        tandai(
          "Tantangan: deny by default di tempat lain",
          "Tandai penerapan deny by default yang benar.",
          ["Penerapan", "Keterangan"],
          [
            ["Firewall: blokir semua, izinkan port yang dibutuhkan", "implicit deny"],
            ["Bucket penyimpanan baru bersifat publik sampai diatur", "terbuka bawaan"],
            ["Pengguna baru tanpa peran sampai diberi tugas", "tanpa hak bawaan"],
            ["API key baru bisa semua endpoint", "hak penuh bawaan"],
            ["Grup keamanan cloud kosong tanpa aturan masuk", "tertutup bawaan"],
          ],
          [0, 2, 4],
          [
            "Tertutup bawaan, dibuka seperlunya.",
            "Firewall implicit deny, pengguna tanpa peran, grup kosong adalah benar.",
          ],
          "Deny by default berlaku di jaringan, identitas, dan data.",
          "Penerapan deny by default terpetakan."
        ),
      ],
      "Deny by default: tertutup sampai diizinkan eksplisit.",
      ["Kelalaian harus berujung tertutup", "Middleware menolak di luar daftar izin", "Berlaku di API, firewall, dan cloud"]
    ),
  ],
  14: [
    // Passphrase
    sesi(
      "Passphrase panjang mengalahkan simbol rumit",
      "Karyawan perusahaan jasa di Solo memakai password P@ssw0rd! yang rumit tetapi pendek dan mudah ditebak pola. Kamu melatih mereka membuat passphrase panjang yang mudah diingat.",
      "Kamu bisa menilai kekuatan password dari panjang dan ketidak-tertebakan.",
      [
        pilih(
          "Mana yang lebih kuat",
          "Password mana yang paling kuat melawan tebakan?",
          [
            ["kucing-oranye-melompat-pagar-biru-7 (panjang, acak, mudah diingat pemiliknya)", true, "Benar. Panjang dan acak memberi entropi besar tanpa sulit diingat."],
            ["P@ssw0rd! (simbol dan angka, pola umum)", false, "Pola penggantian huruf ini ada di semua kamus serangan."],
            ["Jakarta2024! (kota dan tahun)", false, "Kata dan tahun mudah ditebak dari konteks pemilik."],
          ],
          [
            "Panjang dan acak mengalahkan rumit tetapi berpola.",
            "Passphrase panjang acak adalah yang terkuat.",
          ],
          "Entropi datang dari panjang dan keacakan, bukan simbol wajib.",
          "Contoh passphrase dipakai di pelatihan."
        ),
        tandai(
          "Temukan password lemah",
          "Tandai password yang lemah walau terlihat rumit.",
          ["Password contoh", "Keterangan"],
          [
            ["Qwerty123!", "pola papan ketik umum"],
            ["sungai-batu-terbang-pagi-42", "passphrase acak panjang"],
            ["NamaAnak2019!", "data pribadi dan tahun"],
            ["Tr0ub4dor&3", "pendek dan berpola penggantian"],
            ["correct-horse-battery-staple-9", "empat kata acak panjang"],
          ],
          [0, 2, 3],
          [
            "Pola papan ketik, data pribadi, dan penggantian huruf itu lemah.",
            "Qwerty, nama anak, Tr0ub4dor adalah lemah.",
          ],
          "Password yang mengikuti pola manusia mudah dimodelkan penyerang.",
          "Contoh password lemah terpetakan."
        ),
        isi(
          "Tantangan: kebijakan passphrase",
          "Isi kebijakan password baru perusahaan.",
          [
            { label: "Panjang minimum password", terima: ["14", "14 karakter", "15", "16"], opsi: ["14 karakter", "6 karakter", "8 karakter"] },
            { label: "Simbol wajib diganti anjuran memakai", terima: ["passphrase", "kata acak panjang", "password manager"], opsi: ["Passphrase panjang", "Simbol rumit pendek", "Tanggal lahir"] },
          ],
          "Minimum {0} karakter, dianjurkan {1} yang unik per akun.",
          [
            "Panjang minimum naik, simbol wajib turun.",
            "14 karakter dan passphrase.",
          ],
          "Kebijakan modern menekankan panjang dan keunikan.",
          "Kebijakan passphrase diterbitkan."
        ),
      ],
      "Passphrase panjang acak lebih kuat dan lebih mudah diingat.",
      ["Panjang mengalahkan simbol", "Pola manusia mudah ditebak", "Unik per akun tetap wajib"]
    ),
    // Password Manager
    sesi(
      "Satu brankas untuk semua password",
      "Staf administrasi di Purwokerto memakai password sama untuk email, aplikasi kantor, dan toko online karena tidak sanggup mengingat banyak. Kamu memindahkan tim ke password manager.",
      "Kamu bisa menerapkan password manager dan menjaga master password-nya.",
      [
        urut(
          "Migrasi ke password manager",
          "Susun langkah migrasi tim ke password manager perusahaan.",
          [
            "Pilih password manager dan aktifkan MFA untuk brankas",
            "Buat master passphrase panjang yang tidak dipakai di tempat lain",
            "Impor akun dan ganti password yang dipakai ulang jadi unik acak",
            "Aktifkan peringatan password bocor dan lemah di brankas",
            "Latih tim dan siapkan prosedur pemulihan brankas",
          ],
          [
            "Brankas kuat dulu, lalu isi dan ganti yang dipakai ulang.",
            "Pilih+MFA, master passphrase, impor+ganti unik, peringatan bocor, latih+pulih.",
          ],
          "Password manager mengubah masalah mengingat jadi masalah menjaga satu brankas.",
          "Migrasi password manager berjalan."
        ),
        pilih(
          "Master password yang benar",
          "Master password brankas sebaiknya bagaimana?",
          [
            ["Passphrase panjang unik, tidak dipakai di akun mana pun, plus MFA brankas", true, "Benar. Satu-satunya yang dihafal harus yang terkuat."],
            ["Sama dengan password email agar mudah", false, "Email bocor berarti brankas ikut terbuka."],
            ["Pendek asal ada simbol", false, "Brankas adalah target bernilai tertinggi; pendek tidak cukup."],
          ],
          [
            "Satu kunci untuk semua brankas harus terkuat dan unik.",
            "Passphrase panjang unik plus MFA.",
          ],
          "Keamanan brankas menentukan keamanan semua akun di dalamnya.",
          "Standar master passphrase ditetapkan."
        ),
        tandai(
          "Tantangan: kebiasaan yang harus berhenti",
          "Tandai kebiasaan menyimpan password yang berbahaya.",
          ["Kebiasaan", "Keterangan"],
          [
            ["Password di catatan tempel di monitor", "terbaca siapa pun lewat"],
            ["Password unik acak di password manager", "pola yang dianjurkan"],
            ["File teks password.txt di desktop bersama", "tanpa enkripsi"],
            ["Berbagi password tim lewat chat", "tersimpan di banyak tempat"],
            ["Brankas tim dengan akses per peran dan audit", "berbagi terkendali"],
          ],
          [0, 2, 3],
          [
            "Tempel, file teks, dan chat adalah penyimpanan berbahaya.",
            "Catatan tempel, password.txt, chat tim harus berhenti.",
          ],
          "Berbagi kredensial lewat brankas teraudit, bukan chat.",
          "Kebiasaan berbahaya ditandai untuk dihentikan."
        ),
      ],
      "Password manager: unik acak per akun, satu master passphrase kuat.",
      ["Pakai ulang password adalah risiko utama", "Master passphrase unik + MFA", "Berbagi lewat brankas teraudit"]
    ),
    // Credential Stuffing
    sesi(
      "Pasangan email-password dari kebocoran lama",
      "Aplikasi belanja UMKM di Yogyakarta diserang 2.000 IP memakai pasangan email-password dari kebocoran situs lain. Akun yang berhasil masuk umumnya password-nya dipakai ulang dan tanpa MFA.",
      "Kamu bisa mengenali credential stuffing dan memasang pertahanan berlapis.",
      [
        tandai(
          "Baca tanda stuffing",
          "Tandai baris log yang menunjukkan credential stuffing.",
          ["Log", "Keterangan"],
          [
            ["2.000 IP berbeda, tiap IP mencoba sedikit pasangan email-password", "terdistribusi menghindari rate limit per IP"],
            ["Satu IP mencoba 10.000 password untuk satu akun", "brute force klasik"],
            ["Pasangan yang dicoba persis dari daftar kebocoran lama", "kredensial hasil bocor dipakai ulang"],
            ["Keberhasilan login terkonsentrasi di akun tanpa MFA", "password benar langsung masuk"],
            ["Pengguna sah login dari perangkat dikenal", "pola normal"],
          ],
          [0, 2, 3],
          [
            "Stuffing = pasangan bocor dicoba terdistribusi.",
            "Banyak IP sedikit percobaan, pasangan dari kebocoran, sukses di akun tanpa MFA.",
          ],
          "Stuffing memanfaatkan pemakaian ulang password antar situs.",
          "Pola stuffing terkonfirmasi dari log."
        ),
        pilih(
          "Pertahanan paling langsung",
          "Pertahanan mana yang paling langsung memutus stuffing ini?",
          [
            ["MFA untuk semua akun plus pemeriksaan password bocor saat login dan ganti password", true, "Benar. Password bocor yang benar pun tidak cukup, dan yang bocor dipaksa ganti."],
            ["Blokir satu IP penyerang", false, "Ada 2.000 IP dan akan berganti; blokir satu tidak berarti."],
            ["Perpanjang password minimum saja", false, "Password panjang yang dipakai ulang tetap bisa di-stuffing."],
          ],
          [
            "Buat password bocor tidak cukup untuk masuk.",
            "MFA dan cek password bocor memutus stuffing.",
          ],
          "Stuffing mati bila password saja tidak cukup dan yang bocor ditolak.",
          "MFA dan cek bocor diprioritaskan."
        ),
        isi(
          "Tantangan: respons akun yang jebol",
          "Isi respons untuk akun yang berhasil dimasuki penyerang.",
          [
            { label: "Sesi aktif akun tersebut harus segera", terima: ["dicabut", "diakhiri"], opsi: ["Dicabut", "Diperpanjang", "Dibiarkan"] },
            { label: "Pemilik wajib ganti password dan mengaktifkan", terima: ["mfa", "autentikasi dua faktor", "2fa"], opsi: ["MFA", "Password sama", "Akun baru"] },
          ],
          "Sesi {0}, pemilik ganti password unik dan aktifkan {1}.",
          [
            "Putus penyerang, lalu perkuat akun.",
            "Dicabut dan MFA.",
          ],
          "Akun yang jebol harus dipulihkan dan diperkuat, bukan hanya diberi tahu.",
          "Akun terdampak dipulihkan."
        ),
      ],
      "Credential stuffing dilawan MFA dan penolakan password bocor.",
      ["Pasangan bocor dicoba terdistribusi", "Password benar tidak boleh cukup", "Cabut sesi akun yang jebol"]
    ),
    // Spraying
    sesi(
      "Satu password umum untuk ribuan akun",
      "Log VPN perusahaan di Batam menunjukkan percobaan login ke 4.800 akun berbeda, masing-masing hanya 1-2 kali, semua memakai password musim dan tahun yang sama. Tidak ada akun yang terkunci.",
      "Kamu bisa mengenali password spraying dan pertahanan lintas akun.",
      [
        pilih(
          "Kenapa tidak ada yang terkunci",
          "Kenapa penguncian per akun tidak menangkap serangan ini?",
          [
            ["Tiap akun hanya dicoba 1-2 kali, di bawah ambang kunci; serangannya menyebar ke banyak akun", true, "Benar. Spraying dirancang menghindari ambang per akun."],
            ["Penguncian akunnya rusak", false, "Penguncian bekerja sesuai desain; desainnya yang tidak melihat pola lintas akun."],
            ["Passwordnya terlalu kuat", false, "Password umum justru lemah; polanya yang menghindari deteksi per akun."],
          ],
          [
            "Lihat sebaran percobaan per akun.",
            "Sedikit per akun, banyak akun: spraying.",
          ],
          "Deteksi harus melihat pola lintas akun, bukan per akun saja.",
          "Serangan dikenali sebagai spraying."
        ),
        tandai(
          "Sinyal deteksi spraying",
          "Tandai sinyal yang berguna mendeteksi spraying.",
          ["Sinyal", "Keterangan"],
          [
            ["Banyak akun gagal login dari sumber yang sama dalam waktu singkat", "pola lintas akun"],
            ["Password yang sama dicoba ke banyak akun", "ciri khas spraying"],
            ["Satu akun gagal 100 kali", "brute force, bukan spraying"],
            ["Login berhasil setelah rangkaian kegagalan menyebar", "kemungkinan akun jebol"],
            ["Pengguna mengganti password secara berkala", "aktivitas normal"],
          ],
          [0, 1, 3],
          [
            "Lintas akun, password sama, sukses setelah sebaran gagal.",
            "Banyak akun satu sumber, password sama, sukses mencurigakan.",
          ],
          "Korelasi lintas akun adalah kunci deteksi spraying.",
          "Aturan deteksi spraying dibuat."
        ),
        isi(
          "Tantangan: pertahanan spraying",
          "Isi dua pertahanan utama terhadap spraying.",
          [
            { label: "Tolak password umum dan musiman lewat daftar", terima: ["daftar password terlarang", "password terlarang", "daftar terlarang", "blocklist"], opsi: ["Daftar password terlarang", "Daftar tamu", "Daftar harga"] },
            { label: "Akun yang berhasil login setelah serangan wajib", terima: ["mfa", "verifikasi tambahan", "ganti password"], opsi: ["Verifikasi tambahan / MFA", "Dibiarkan", "Dihapus"] },
          ],
          "Password umum ditolak {0}; login mencurigakan kena {1}.",
          [
            "Cegah password yang disemprotkan, tantang login mencurigakan.",
            "Daftar terlarang dan verifikasi tambahan.",
          ],
          "Spraying hidup dari password umum; menolaknya mematikan serangan.",
          "Pertahanan spraying aktif."
        ),
      ],
      "Spraying menyebar tipis ke banyak akun; deteksi dan pertahanan harus lintas akun.",
      ["Sedikit per akun menghindari kunci", "Password umum adalah bahan bakar spraying", "Korelasi lintas akun untuk deteksi"]
    ),
    // Salt
    sesi(
      "Garam unik untuk tiap password",
      "Dua karyawan perusahaan di Pontianak memakai password sama dan hash-nya di database terlihat identik. Penyerang lab langsung tahu keduanya sama dan satu tebakan membuka dua akun.",
      "Kamu bisa menjelaskan peran salt dan kenapa harus unik acak per password.",
      [
        pilih(
          "Fungsi salt",
          "Apa fungsi salt unik per password?",
          [
            ["Password sama menghasilkan hash berbeda, dan tabel pra-hitung (rainbow table) jadi tidak berguna", true, "Benar. Salt memaksa penyerang menyerang tiap hash satu per satu."],
            ["Salt membuat password lebih panjang untuk pengguna", false, "Pengguna tidak melihat salt; ia disimpan bersama hash."],
            ["Salt mengenkripsi password agar bisa dibaca kembali", false, "Hash tidak bisa dibalik; salt bukan enkripsi."],
          ],
          [
            "Salt mengubah hash walau password sama.",
            "Hash berbeda per pengguna, rainbow table mati.",
          ],
          "Salt unik memutus serangan massal pra-hitung.",
          "Peran salt dipahami tim."
        ),
        tandai(
          "Pilah praktik salt",
          "Tandai praktik salt yang benar.",
          ["Praktik", "Keterangan"],
          [
            ["Salt acak 16 byte unik per password dari CSPRNG", "standar yang benar"],
            ["Salt sama untuk semua pengguna: nama perusahaan", "bisa pra-hitung sekali untuk semua"],
            ["Salt disimpan bersama hash di database", "memang tempatnya, tidak rahasia"],
            ["Salt adalah username pengguna", "bisa ditebak dan berulang antar situs"],
            ["Library Argon2 menghasilkan salt otomatis", "cara paling aman, tidak rakit sendiri"],
          ],
          [0, 2, 4],
          [
            "Unik, acak, tersimpan bersama hash, dari library.",
            "Salt acak unik, disimpan bersama hash, otomatis dari library.",
          ],
          "Salt tidak rahasia; keunikannya yang bekerja.",
          "Praktik salt yang benar dipilih."
        ),
        isi(
          "Tantangan: salt bukan pengganti fungsi lambat",
          "Isi kelengkapan penyimpanan password yang benar.",
          [
            { label: "Salt unik harus digabung fungsi hash", terima: ["lambat", "argon2id", "bcrypt", "khusus password"], opsi: ["Lambat khusus password (Argon2id)", "Cepat (SHA-256)", "Tanpa hash"] },
            { label: "Salt saja tanpa fungsi lambat tetap rentan", terima: ["brute force", "tebakan cepat", "gpu"], opsi: ["Brute force GPU cepat", "Tidak ada risiko", "Kebakaran"] },
          ],
          "Salt unik plus hash {0}; salt saja rentan {1}.",
          [
            "Salt memutus pra-hitung, kelambatan memutus tebakan.",
            "Argon2id dan brute force.",
          ],
          "Salt dan fungsi lambat adalah pasangan, bukan pilihan.",
          "Standar penyimpanan password lengkap."
        ),
      ],
      "Salt unik acak per password memutus rainbow table; tetap butuh fungsi lambat.",
      ["Password sama, hash berbeda", "Salt tidak rahasia", "Salt + Argon2id adalah pasangan"]
    ),
    // Brute Force
    sesi(
      "Ribuan tebakan untuk satu akun admin",
      "Portal admin perusahaan hosting di Malang menerima 12.000 percobaan login untuk akun admin dalam semalam dari banyak IP. Password adminnya pendek dan hanya huruf kecil.",
      "Kamu bisa menghitung dan memasang pertahanan brute force berlapis.",
      [
        term(
          "Baca ringkasan log login lab",
          "Di terminal lab, hitung percobaan login gagal untuk akun admin dari file log auth.log. Ketik perintah grep untuk mencari baris gagal admin lalu hitung jumlahnya.",
          "File lab: auth.log berisi baris seperti:\nGAGAL user=admin ip=103.10.4.8\nBERHASIL user=budi ip=192.168.1.20",
          ["grep.*gagal.*admin.*auth\\.log.*wc\\s+-l", "grep.*admin.*gagal.*auth\\.log.*wc\\s+-l", "grep\\s+-c.*gagal.*admin.*auth\\.log"],
          [
            "grep menyaring baris, wc -l menghitungnya.",
            "grep -i 'GAGAL user=admin' auth.log | wc -l",
          ],
          "Menghitung bukti log adalah langkah pertama menilai skala serangan.",
          "Hasil: 12.438 percobaan gagal untuk admin semalam."
        ),
        tandai(
          "Pertahanan brute force",
          "Tandai pertahanan yang efektif untuk akun admin ini.",
          ["Pertahanan", "Keterangan"],
          [
            ["Passphrase panjang unik dari password manager", "ruang tebakan raksasa"],
            ["MFA tahan phishing untuk admin", "tebakan benar pun tidak cukup"],
            ["Rate limit dan jeda progresif per akun dan IP", "tebakan melambat drastis"],
            ["Ganti nama akun admin jadi admin2", "keamanan semu, mudah ditemukan"],
            ["Alert saat kegagalan login melonjak", "deteksi dini serangan"],
          ],
          [0, 1, 2, 4],
          [
            "Panjang, MFA, perlambatan, alert. Ganti nama bukan pertahanan.",
            "Passphrase, MFA, rate limit, alert adalah lapisannya.",
          ],
          "Brute force dilawan ruang tebakan besar dan kecepatan tebakan kecil.",
          "Pertahanan brute force berlapis dipasang."
        ),
        isi(
          "Tantangan: kenapa panjang menang",
          "Isi intuisi ruang tebakan password.",
          [
            { label: "Menambah satu karakter acak melipatgandakan tebakan sebanyak ukuran", terima: ["alfabet", "set karakter", "karakter yang mungkin"], opsi: ["Set karakter", "Satu saja", "Nol"] },
            { label: "Password 8 huruf kecil jauh lebih lemah dari passphrase", terima: ["panjang", "4 kata acak", "empat kata"], opsi: ["4 kata acak panjang", "8 huruf besar", "Simbol saja"] },
          ],
          "Tiap karakter tambahan melipatgandakan ruang tebakan sebesar {0}; passphrase {1} menang jauh.",
          [
            "Ruang tebakan tumbuh eksponensial dengan panjang.",
            "Set karakter dan 4 kata acak.",
          ],
          "Panjang adalah tuas terkuat melawan brute force.",
          "Tim paham matematika panjang password."
        ),
      ],
      "Brute force dilawan passphrase panjang, MFA, throttling, dan alert.",
      ["Hitung bukti log lebih dulu", "Panjang melipatgandakan ruang tebakan", "Ganti nama akun bukan pertahanan"]
    ),
    // Breached-Password Check
    sesi(
      "Password yang sudah ada di daftar bocor",
      "Aplikasi keuangan di Semarang ingin menolak password yang pernah bocor di kebocoran publik, tanpa mengirim password pengguna ke layanan luar.",
      "Kamu bisa menerapkan pemeriksaan password bocor dengan k-anonymity.",
      [
        urut(
          "Alur cek password bocor",
          "Susun alur pemeriksaan password bocor yang menjaga privasi.",
          [
            "Hash password calon dengan SHA-1 di sisi kita",
            "Kirim hanya 5 karakter pertama hash ke layanan daftar bocor",
            "Terima daftar akhiran hash yang cocok dengan awalan itu",
            "Bandingkan akhiran lengkap secara lokal",
            "Tolak password bila cocok, minta yang lain",
          ],
          [
            "Hanya awalan hash yang keluar; perbandingan akhir lokal.",
            "Hash, kirim awalan, terima daftar, banding lokal, tolak bila cocok.",
          ],
          "k-anonymity memeriksa kebocoran tanpa membocorkan password.",
          "Alur cek bocor terdokumentasi."
        ),
        pilih(
          "Kapan pemeriksaan dijalankan",
          "Kapan cek password bocor paling berguna dijalankan?",
          [
            ["Saat membuat dan mengganti password, dan saat login untuk memaksa ganti yang bocor", true, "Benar. Mencegah yang bocor masuk dan membersihkan yang sudah terlanjur."],
            ["Hanya saat pendaftaran pertama", false, "Password bisa bocor sesudah didaftarkan; login adalah kesempatan menangkapnya."],
            ["Tidak perlu bila password panjang", false, "Password panjang yang dipakai ulang tetap ada di daftar bocor."],
          ],
          [
            "Cegah di pintu masuk, bersihkan yang sudah di dalam.",
            "Saat buat, ganti, dan login.",
          ],
          "Daftar bocor terus tumbuh; pemeriksaan harus berulang.",
          "Jadwal cek bocor ditetapkan."
        ),
        isi(
          "Tantangan: pesan ke pengguna",
          "Isi pengalaman pengguna saat password ditolak karena bocor.",
          [
            { label: "Pesan menjelaskan password ini pernah muncul di", terima: ["kebocoran data", "kebocoran", "data bocor"], opsi: ["Kebocoran data publik", "Mimpi buruk", "Daftar belanja"] },
            { label: "Pengguna diarahkan membuat password unik dengan bantuan", terima: ["password manager", "pengelola password"], opsi: ["Password manager", "Tanggal lahir", "Nama kota"] },
          ],
          "Pesan: password pernah muncul di {0}; buat yang unik dengan {1}.",
          [
            "Jelaskan alasan dan beri jalan keluar.",
            "Kebocoran data dan password manager.",
          ],
          "Penolakan yang dijelaskan mengubah perilaku, bukan hanya memblokir.",
          "Pesan penolakan password bocor ditulis."
        ),
      ],
      "Cek password bocor dengan k-anonymity saat buat, ganti, dan login.",
      ["Hanya awalan hash yang dikirim", "Password bocor ditolak dan dipaksa ganti", "Jelaskan alasan ke pengguna"]
    ),
    // Rotation
    sesi(
      "Ganti password tiap 30 hari yang melemahkan",
      "Perusahaan manufaktur di Cikarang memaksa ganti password tiap 30 hari. Karyawan menyiasatinya dengan pola berurutan: Januari2026!, Februari2026!, dan menempelnya di catatan.",
      "Kamu bisa mengganti rotasi berkala dengan kebijakan modern berbasis risiko.",
      [
        pilih(
          "Kenapa rotasi berkala gagal",
          "Kenapa ganti password berkala tanpa alasan justru melemahkan?",
          [
            ["Orang membuat pola berurutan yang mudah ditebak dan mencatatnya, tanpa mengurangi risiko nyata", true, "Benar. NIST dan OWASP tidak lagi menganjurkan rotasi berkala tanpa indikasi kompromi."],
            ["Password baru selalu lebih lemah dari lama", false, "Bukan selalu; perilaku manusianya yang membuat pola lemah."],
            ["Rotasi membuat server lambat", false, "Bukan isu utamanya."],
          ],
          [
            "Perhatikan pola yang dibuat karyawan untuk menyiasati aturan.",
            "Pola berurutan dan catatan tempel adalah hasilnya.",
          ],
          "Kebijakan yang melawan manusia akan disiasati manusia.",
          "Rotasi berkala dievaluasi ulang."
        ),
        tandai(
          "Kapan password wajib diganti",
          "Tandai keadaan yang mewajibkan ganti password segera.",
          ["Keadaan", "Keterangan"],
          [
            ["Password muncul di daftar kebocoran", "sudah diketahui penyerang"],
            ["Perangkat berisi password hilang", "kemungkinan terekspos"],
            ["Sudah 30 hari sejak ganti terakhir, tanpa kejadian apa pun", "rotasi kalender semata"],
            ["Login mencurigakan berhasil dari negara asing", "indikasi kompromi"],
            ["Karyawan pindah divisi, akses lama dicabut", "hak berubah, password pribadi tetap"],
          ],
          [0, 1, 3],
          [
            "Ganti karena bukti kompromi, bukan karena kalender.",
            "Bocor, perangkat hilang, login asing mewajibkan ganti.",
          ],
          "Rotasi berbasis kejadian lebih efektif daripada berbasis tanggal.",
          "Pemicu ganti password ditetapkan."
        ),
        isi(
          "Tantangan: kebijakan pengganti",
          "Isi kebijakan password modern pengganti rotasi berkala.",
          [
            { label: "Password panjang unik diperiksa terhadap daftar", terima: ["bocor", "kebocoran", "password bocor"], opsi: ["Password bocor", "Nama karyawan", "Hari libur"] },
            { label: "Akun penting dilindungi tambahan dengan", terima: ["mfa", "passkey", "autentikasi dua faktor"], opsi: ["MFA / passkey", "Rotasi mingguan", "Simbol wajib"] },
          ],
          "Password panjang unik dicek daftar {0} dan akun penting memakai {1}.",
          [
            "Panjang, unik, cek bocor, MFA.",
            "Password bocor dan MFA.",
          ],
          "Kebijakan modern: panjang, unik, cek bocor, MFA, ganti saat kompromi.",
          "Kebijakan password baru diterbitkan."
        ),
      ],
      "Rotasi kalender melemahkan; ganti password saat ada indikasi kompromi.",
      ["Pola berurutan mudah ditebak", "Ganti karena bukti, bukan tanggal", "Panjang + unik + cek bocor + MFA"]
    ),
  ],
}
