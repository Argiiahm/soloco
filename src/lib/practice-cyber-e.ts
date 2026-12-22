import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, urut } from "./practice-build"

/* Praktik Keamanan Siber course 9-10 (16 lesson). */

export const PRACTICE_CYBER_E: Record<number, PracticeSession[]> = {
  9: [
    // Kernel
    sesi(
      "Inti sistem operasi yang harus dijaga",
      "Kamu menjelaskan ke tim IT perusahaan di Jakarta kenapa celah di kernel jauh lebih berbahaya daripada celah di aplikasi biasa.",
      "Kamu bisa menjelaskan peran kernel dan kenapa komprominya berarti penguasaan penuh.",
      [
        pilih(
          "Kenapa celah kernel istimewa",
          "Penjelasan yang benar kenapa eksploitasi kernel sangat berbahaya?",
          [
            [
              "Kernel berjalan dengan hak tertinggi dan mengendalikan semua proses serta perangkat keras",
              true,
              "Benar. Menguasai kernel berarti menguasai seluruh mesin, melewati semua batas pengguna.",
            ],
            [
              "Kernel adalah aplikasi terbesar di komputer",
              false,
              "Ukuran bukan alasannya. Hak tertingginya yang membuat kernel istimewa.",
            ],
            [
              "Kernel tidak pernah diperbarui",
              false,
              "Kernel diperbarui lewat tambalan sistem operasi. Bahayanya ada pada haknya.",
            ],
          ],
          [
            "Pikirkan siapa yang mengatur semua proses dan perangkat keras.",
            "Kernel adalah penguasa tertinggi mesin.",
          ],
          "Batas keamanan sistem operasi berdiri di atas kernel yang utuh.",
          "Tim paham: celah kernel adalah penguasaan penuh mesin."
        ),
        tandai(
          "Pilah yang berjalan di kernel dan ruang pengguna",
          "Tandai baris yang berjalan di ruang kernel (hak tertinggi).",
          ["Komponen", "Keterangan"],
          [
            ["Driver kartu jaringan", "mengakses perangkat keras langsung"],
            ["Browser web", "aplikasi pengguna"],
            ["Penjadwal proses sistem operasi", "mengatur semua proses"],
            ["Aplikasi pengolah kata", "aplikasi pengguna"],
            ["Modul filesystem", "mengelola akses disk"],
          ],
          [0, 2, 4],
          [
            "Yang menyentuh perangkat keras dan mengatur sistem berjalan di kernel.",
            "Driver, penjadwal, dan filesystem adalah kernel. Browser dan pengolah kata ruang pengguna.",
          ],
          "Semakin sedikit kode di kernel, semakin kecil permukaan serangannya.",
          "Komponen kernel terpetakan: driver, penjadwal, filesystem."
        ),
        isi(
          "Tantangan: pertahanan kernel",
          "Isi dua pertahanan agar celah kernel sulit dieksploitasi.",
          [
            {
              label: "Memperbarui kernel secara rutin disebut",
              terima: ["patching", "tambalan", "patch"],
              opsi: ["Patching rutin", "Wallpaper rutin", "Defragmentasi"],
            },
            {
              label: "Driver hanya boleh dimuat bila",
              terima: ["ditandatangani", "bertanda tangan", "signed"],
              opsi: ["Ditandatangani penerbit tepercaya", "Berukuran kecil", "Berwarna biru"],
            },
          ],
          "Kernel dijaga dengan {0} dan driver yang wajib {1}.",
          [
            "Celah ditutup tambalan, kode asing ditolak tanda tangan.",
            "Patching rutin dan driver bertanda tangan.",
          ],
          "Kernel yang tertambal dan driver bertanda tangan menutup jalan penguasaan mesin.",
          "Kebijakan kernel ditetapkan: patching rutin, driver bertanda tangan."
        ),
      ],
      "Kernel adalah inti berhak tertinggi sistem operasi. Komprominya adalah penguasaan penuh.",
      [
        "Kernel mengendalikan proses dan perangkat keras",
        "Kode kernel seminimal mungkin",
        "Patching dan driver bertanda tangan menjaganya",
      ]
    ),
    // ASLR
    sesi(
      "Alamat yang selalu berpindah",
      "Kamu mengajar kelas keamanan aplikasi di Bandung. Peserta bertanya kenapa eksploitasi lama yang dulu andal kini sering gagal di sistem modern.",
      "Kamu bisa menjelaskan ASLR dan perannya menaikkan biaya eksploitasi.",
      [
        pilih(
          "Cara ASLR menggagalkan eksploitasi",
          "Penjelasan yang benar tentang ASLR?",
          [
            [
              "Alamat memori program dan pustaka diacak tiap berjalan, eksploitasi tidak tahu harus melompat ke mana",
              true,
              "Benar. Eksploitasi yang mengandalkan alamat tetap akan meleset dan program crash.",
            ],
            [
              "ASLR mengenkripsi seluruh memori komputer",
              false,
              "ASLR mengacak alamat, bukan mengenkripsi isi memori.",
            ],
            [
              "ASLR menghapus bug dari program",
              false,
              "Bug tetap ada. ASLR membuat bug itu jauh lebih sulit dieksploitasi dengan andal.",
            ],
          ],
          [
            "Eksploitasi klasik menebak alamat kode di memori.",
            "Pengacakan alamat membuat tebakan itu meleset.",
          ],
          "ASLR tidak memperbaiki bug, ia menaikkan biaya dan ketidakpastian eksploitasi.",
          "Peserta paham: ASLR mengacak alamat, eksploitasi kehilangan pijakan."
        ),
        tandai(
          "Periksa program yang melemahkan ASLR",
          "Tandai baris program yang tidak mendapat perlindungan ASLR penuh.",
          ["Program", "Keterangan"],
          [
            ["aplikasi-web", "PIE aktif, alamat diacak"],
            ["alat-lama", "non-PIE, alamat tetap setiap berjalan"],
            ["layanan-api", "PIE aktif, pustaka diacak"],
            ["plugin-lawas", "dimuat di alamat tetap yang bisa ditebak"],
          ],
          [1, 3],
          [
            "Program non-PIE dan pustaka beralamat tetap adalah lubang ASLR.",
            "alat-lama non-PIE dan plugin-lawas beralamat tetap melemahkan perlindungan.",
          ],
          "Satu komponen beralamat tetap bisa menjadi pijakan eksploitasi seluruh proses.",
          "2 komponen tanpa ASLR penuh ditandai untuk dibangun ulang."
        ),
        isi(
          "Tantangan: ASLR dan kebocoran alamat",
          "Penyerang modern mencari kebocoran alamat memori lebih dulu. Isi alasannya.",
          [
            {
              label: "Kebocoran alamat mengalahkan",
              terima: ["aslr", "pengacakan alamat"],
              opsi: ["ASLR", "Firewall", "Backup"],
            },
            {
              label: "Pertahanan pendamping ASLR untuk data tidak dieksekusi",
              terima: ["dep", "nx", "data execution prevention"],
              opsi: ["DEP/NX", "VLAN", "NAT"],
            },
          ],
          "Kebocoran alamat mengalahkan {0}. Pasangannya {1} menandai data tidak boleh dieksekusi.",
          [
            "Mengetahui alamat hasil acakan menghilangkan manfaat pengacakan.",
            "ASLR dikalahkan kebocoran alamat, DEP/NX adalah pasangannya.",
          ],
          "ASLR dan DEP bekerja berpasangan menaikkan biaya eksploitasi memori.",
          "Pasangan ASLR dan DEP dipahami sebagai pertahanan eksploitasi."
        ),
      ],
      "ASLR mengacak alamat memori agar eksploitasi kehilangan pijakan yang andal.",
      [
        "Alamat diacak tiap program berjalan",
        "Non-PIE melemahkan perlindungan",
        "Kebocoran alamat adalah musuh ASLR",
      ]
    ),
    // DEP
    sesi(
      "Data yang tidak boleh dieksekusi",
      "Aplikasi lama perusahaan di Semarang masih mengizinkan memori data dieksekusi sebagai kode. Kamu menjelaskan risiko dan perbaikannya ke developer.",
      "Kamu bisa menjelaskan DEP/NX dan mengaktifkannya pada aplikasi.",
      [
        pilih(
          "Apa yang dilakukan DEP",
          "Penjelasan yang benar tentang DEP atau NX bit?",
          [
            [
              "Menandai halaman memori data sebagai tidak boleh dieksekusi, kode suntikan di data tidak bisa berjalan",
              true,
              "Benar. Penyerang yang menyuntikkan kode ke buffer data mendapati kode itu tidak bisa dieksekusi.",
            ],
            [
              "DEP mengenkripsi data di memori",
              false,
              "DEP soal izin eksekusi halaman memori, bukan enkripsi.",
            ],
            [
              "DEP mempercepat aplikasi",
              false,
              "DEP adalah pertahanan eksploitasi, bukan peningkat kecepatan.",
            ],
          ],
          [
            "Pisahkan memori untuk data dan memori untuk kode.",
            "Data ditandai tidak boleh dieksekusi.",
          ],
          "DEP mematahkan teknik eksploitasi klasik: suntik kode lalu lompat ke sana.",
          "Developer paham: data tidak boleh dieksekusi sebagai kode."
        ),
        tandai(
          "Audit pengaturan DEP",
          "Tandai baris pengaturan yang melemahkan DEP.",
          ["Pengaturan", "Nilai"],
          [
            ["DEP sistem", "aktif untuk semua program"],
            ["Aplikasi lama", "pengecualian DEP permanen"],
            ["Compiler flag NX", "aktif di build baru"],
            ["Plugin lawas", "meminta memori bisa ditulis dan dieksekusi sekaligus"],
          ],
          [1, 3],
          [
            "Pengecualian permanen dan memori tulis-plus-eksekusi adalah lubangnya.",
            "Pengecualian DEP aplikasi lama dan plugin RWX melemahkan perlindungan.",
          ],
          "Memori yang bisa ditulis dan dieksekusi sekaligus adalah undangan eksploitasi.",
          "2 pelemahan DEP ditandai untuk diperbaiki di build berikutnya."
        ),
        isi(
          "Tantangan: pasangan pertahanan eksploitasi",
          "Isi pasangan pertahanan yang bersama DEP menaikkan biaya eksploitasi.",
          [
            {
              label: "Mengacak alamat memori",
              terima: ["aslr"],
              opsi: ["ASLR", "DHCP", "DNS"],
            },
            {
              label: "Menandai data tidak boleh dieksekusi",
              terima: ["dep", "nx"],
              opsi: ["DEP/NX", "USB", "VGA"],
            },
          ],
          "{0} mengacak alamat, {1} melarang eksekusi data. Keduanya memaksa eksploitasi jauh lebih rumit.",
          [
            "Dua pertahanan eksploitasi memori yang selalu disebut berpasangan.",
            "ASLR dan DEP/NX.",
          ],
          "Pertahanan eksploitasi berlapis memaksa penyerang mencari rantai teknik yang panjang.",
          "Pasangan ASLR dan DEP ditetapkan sebagai standar build aplikasi."
        ),
      ],
      "DEP/NX menandai data tidak boleh dieksekusi, mematahkan suntik-lalu-lompat klasik.",
      [
        "Data dan kode dipisahkan izin eksekusinya",
        "Memori tulis-plus-eksekusi berbahaya",
        "DEP berpasangan dengan ASLR",
      ]
    ),
    // Sandbox
    sesi(
      "Browser yang mengurung tab jahat",
      "Karyawan perusahaan media di Jakarta membuka tautan berbahaya, tetapi komputernya tidak terinfeksi penuh. Kamu menjelaskan peran sandbox browser.",
      "Kamu bisa menjelaskan sandbox dan menerapkannya untuk aplikasi berisiko.",
      [
        pilih(
          "Kenapa infeksi tidak menyebar",
          "Penjelasan yang benar tentang sandbox browser?",
          [
            [
              "Tab berjalan di proses terbatas tanpa akses bebas ke file dan sistem, kompromi tab terkurung",
              true,
              "Benar. Sandbox membatasi hak proses tab sehingga eksploitasi berhenti di kurungan.",
            ],
            [
              "Browser menghapus virus secara otomatis",
              false,
              "Browser bukan antivirus. Ia mengurung, bukan membersihkan.",
            ],
            [
              "Tautan berbahaya memang tidak pernah berbahaya",
              false,
              "Tautan itu berbahaya, hanya saja kurungannya menahan dampak.",
            ],
          ],
          [
            "Proses tab diberi hak seminimal mungkin.",
            "Kompromi di dalam kurungan tidak bebas ke sistem.",
          ],
          "Sandbox adalah least privilege yang diterapkan pada proses aplikasi.",
          "Sandbox browser terbukti menahan kompromi tab berbahaya."
        ),
        tandai(
          "Pilih aplikasi yang wajib di-sandbox",
          "Tandai aplikasi yang paling perlu berjalan terbatas karena memproses konten asing.",
          ["Aplikasi", "Keterangan"],
          [
            ["Browser web", "memproses situs asing setiap hari"],
            ["Pembaca PDF", "membuka lampiran dari luar"],
            ["Kalkulator", "tidak memproses konten asing"],
            ["Klien email", "menampilkan pesan dan lampiran asing"],
            ["Jam dinding", "tidak ada konten asing"],
          ],
          [0, 1, 3],
          [
            "Aplikasi yang memproses konten tidak tepercaya adalah kandidat sandbox.",
            "Browser, pembaca PDF, dan klien email memproses konten asing.",
          ],
          "Semakin asing konten yang diproses, semakin penting kurungannya.",
          "Aplikasi pemroses konten asing terpetakan untuk sandbox ketat."
        ),
        isi(
          "Tantangan: lampiran mencurigakan",
          "Staf menerima lampiran faktur mencurigakan. Isi cara aman memeriksanya.",
          [
            {
              label: "Buka lampiran di lingkungan terisolasi bernama",
              terima: ["sandbox", "mesin virtual", "vm"],
              opsi: ["Sandbox", "Komputer direktur", "Server produksi"],
            },
            {
              label: "Bila terbukti jahat, tindakan ke emailnya",
              terima: ["laporkan dan hapus", "laporkan ke it", "hapus dan laporkan"],
              opsi: ["Laporkan ke IT dan hapus", "Teruskan ke semua staf", "Balas pengirimnya"],
            },
          ],
          "Lampiran diperiksa di {0}, lalu {1} agar orang lain tidak kena.",
          [
            "Jangan pernah membuka lampiran mencurigakan di mesin kerja langsung.",
            "Sandbox untuk memeriksa, laporkan dan hapus setelahnya.",
          ],
          "Sandbox mengubah lampiran berbahaya menjadi bahan pemeriksaan yang aman.",
          "Prosedur lampiran mencurigakan ditetapkan: sandbox, lapor, hapus."
        ),
      ],
      "Sandbox mengurung proses berisiko dengan hak minimal agar kompromi tidak menyebar.",
      [
        "Tab browser terkurung dari sistem",
        "Pemroses konten asing wajib terbatas",
        "Lampiran mencurigakan diperiksa di sandbox",
      ]
    ),
    // Secure Boot
    sesi(
      "Komputer hanya boleh menyala dengan perangkat lunak sah",
      "Laptop direksi perusahaan keuangan Jakarta harus dipastikan tidak disusupi perangkat lunak jahat di level boot. Kamu mengaktifkan Secure Boot.",
      "Kamu bisa menjelaskan Secure Boot dan memeriksa keadaannya.",
      [
        pilih(
          "Apa yang dijamin Secure Boot",
          "Penjelasan yang benar tentang Secure Boot?",
          [
            [
              "Firmware hanya menjalankan bootloader dan kernel yang ditandatangani pihak tepercaya",
              true,
              "Benar. Rantai tanda tangan dari firmware memastikan perangkat lunak awal tidak disusupi.",
            ],
            [
              "Secure Boot mengenkripsi seluruh disk",
              false,
              "Enkripsi disk adalah BitLocker atau LUKS. Secure Boot soal tanda tangan perangkat lunak boot.",
            ],
            [
              "Secure Boot mempercepat menyalakan komputer",
              false,
              "Fungsinya keamanan rantai boot, bukan kecepatan.",
            ],
          ],
          [
            "Boot adalah momen sebelum sistem operasi dan antivirus hidup.",
            "Secure Boot memverifikasi tanda tangan perangkat lunak awal.",
          ],
          "Keamanan yang dimulai sejak firmware menutup persistensi level boot.",
          "Secure Boot dipahami sebagai penjaga rantai awal penyalaan."
        ),
        tandai(
          "Periksa keadaan laptop direksi",
          "Tandai baris yang menunjukkan rantai boot belum aman.",
          ["Aspek", "Keadaan"],
          [
            ["Secure Boot", "nonaktif"],
            ["Enkripsi disk BitLocker", "aktif dengan TPM"],
            ["Password firmware", "tidak dipasang, siapa pun bisa mengubah pengaturan"],
            ["TPM", "aktif dan terukur"],
            ["Boot dari USB", "diizinkan tanpa password"],
          ],
          [0, 2, 4],
          [
            "Cari yang nonaktif dan yang terbuka tanpa kendali.",
            "Secure Boot mati, tanpa password firmware, dan boot USB bebas adalah masalahnya.",
          ],
          "Rantai boot aman adalah gabungan Secure Boot, password firmware, dan kendali media boot.",
          "3 kelemahan rantai boot ditandai untuk ditutup."
        ),
        urut(
          "Tantangan: amankan rantai boot laptop",
          "Susun urutan pengamanan boot yang benar.",
          [
            "Pasang password firmware agar pengaturan tidak diubah sembarangan",
            "Aktifkan Secure Boot dan verifikasi sistem menyala normal",
            "Matikan boot dari USB atau wajibkan password untuk itu",
            "Pastikan enkripsi disk aktif dengan kunci pemulihan tersimpan aman",
          ],
          [
            "Kunci pengaturan dulu, baru aktifkan verifikasi boot.",
            "Password firmware, Secure Boot, kendali USB, enkripsi disk.",
          ],
          "Lapisan boot dan enkripsi disk bersama melindungi laptop yang hilang atau disusupi.",
          "Rantai boot laptop direksi aman dan terverifikasi."
        ),
      ],
      "Secure Boot memverifikasi tanda tangan perangkat lunak awal sejak firmware.",
      [
        "Hanya bootloader bertanda tangan yang jalan",
        "Password firmware melindungi pengaturannya",
        "Enkripsi disk adalah pasangan, bukan pengganti",
      ]
    ),
    // Patching
    sesi(
      "Tambalan yang selalu tertunda",
      "Server perusahaan ritel di Surabaya belum ditambal 8 bulan karena takut aplikasi rusak. Celah kritis baru diumumkan untuk perangkat lunak yang mereka pakai.",
      "Kamu bisa menjalankan patching yang aman dan terjadwal tanpa melumpuhkan layanan.",
      [
        urut(
          "Susun proses patching yang aman",
          "Urutkan tahapan menambal server produksi dengan benar.",
          [
            "Inventaris perangkat lunak dan versi yang terpasang",
            "Uji tambalan di lingkungan staging yang mirip produksi",
            "Cadangkan server sebelum menerapkan tambalan",
            "Terapkan di jendela pemeliharaan dan verifikasi layanan",
            "Catat versi baru dan jadwal tambalan berikutnya",
          ],
          [
            "Uji dan cadangkan sebelum menyentuh produksi.",
            "Inventaris, uji staging, cadangan, terapkan terverifikasi, catat.",
          ],
          "Patching yang aman adalah proses, bukan keberanian menekan tombol update.",
          "Proses patching tersusun dari inventaris sampai pencatatan."
        ),
        pilih(
          "Celah kritis sedang dieksploitasi aktif",
          "Celah kritis di server publik sedang dieksploitasi aktif di internet. Jadwal tambalan berikutnya masih 3 minggu. Keputusanmu?",
          [
            [
              "Tambal darurat secepatnya dengan pengujian kilat dan cadangan, jangan tunggu jadwal",
              true,
              "Benar. Eksploitasi aktif mengubah urgensi. Risiko ditambal darurat jauh lebih kecil daripada dibobol.",
            ],
            [
              "Tunggu jadwal agar rapi",
              false,
              "Tiga minggu adalah waktu yang sangat lama untuk celah yang sedang dipakai menyerang.",
            ],
            [
              "Matikan server sampai jadwal tambalan",
              false,
              "Mematikan layanan 3 minggu melumpuhkan bisnis. Tambalan darurat adalah jalan tengahnya.",
            ],
          ],
          [
            "Eksploitasi aktif adalah sinyal urgensi tertinggi.",
            "Tambalan darurat dengan pengujian kilat dan cadangan.",
          ],
          "Prioritas patching mengikuti eksploitasi nyata, bukan hanya kalender.",
          "Tambalan darurat diterapkan malam ini, layanan terverifikasi normal."
        ),
        tandai(
          "Tantangan: audit keadaan tambalan",
          "Tandai baris yang menunjukkan pengelolaan tambalan yang buruk.",
          ["Keadaan", "Keterangan"],
          [
            ["Server publik tertinggal 8 bulan", "celah kritis belum ditambal"],
            ["Laptop karyawan update otomatis", "tambalan terpasang rutin"],
            ["Tidak ada inventaris versi perangkat lunak", "tidak tahu apa yang terpasang"],
            ["Staging untuk uji tambalan tersedia", "pengujian sebelum produksi"],
            ["Tambalan hanya bila ada insiden", "reaktif, bukan terjadwal"],
          ],
          [0, 2, 4],
          [
            "Cari yang tertinggal, tidak terinventaris, dan reaktif.",
            "Tertinggal 8 bulan, tanpa inventaris, dan hanya saat insiden adalah buruk.",
          ],
          "Patching yang matang terjadwal, terinventaris, dan teruji.",
          "3 kelemahan pengelolaan tambalan ditandai untuk diperbaiki."
        ),
      ],
      "Patching menutup celah yang diketahui. Terjadwal, teruji, dan darurat bila dieksploitasi aktif.",
      [
        "Inventaris versi adalah langkah pertama",
        "Uji di staging dan cadangkan sebelum produksi",
        "Eksploitasi aktif berarti tambal darurat",
      ]
    ),
    // Hardening
    sesi(
      "Server baru yang masih bawaan pabrik",
      "Server baru perusahaan jasa di Bandung baru selesai diinstal dengan pengaturan bawaan. Sebelum melayani publik, kamu melakukan hardening.",
      "Kamu bisa menerapkan pengerasan dasar server secara menyeluruh.",
      [
        tandai(
          "Daftar pengerasan server baru",
          "Tandai tindakan yang merupakan hardening yang benar.",
          ["Tindakan", "Keterangan"],
          [
            ["Matikan layanan yang tidak dibutuhkan", "mengecilkan permukaan serangan"],
            ["Ganti semua kredensial bawaan", "menutup pintu tebakan"],
            ["Aktifkan semua port agar fleksibel", "membuka permukaan serangan"],
            ["Aktifkan firewall hanya izinkan yang perlu", "kendali lalu lintas"],
            ["Pasang pembaruan keamanan terbaru", "menutup celah diketahui"],
          ],
          [0, 1, 3, 4],
          [
            "Hardening mengurangi permukaan dan menutup celah, bukan membukanya.",
            "Matikan layanan tak perlu, ganti kredensial, firewall ketat, dan update adalah hardening.",
          ],
          "Pengaturan bawaan dirancang untuk kemudahan, bukan keamanan. Hardening membaliknya.",
          "4 tindakan hardening terpetakan untuk server baru."
        ),
        urut(
          "Urutkan hardening sebelum go-live",
          "Susun urutan pengerasan server baru sebelum melayani publik.",
          [
            "Pasang semua pembaruan keamanan",
            "Ganti kredensial bawaan dan buat akun admin pribadi",
            "Matikan layanan dan port yang tidak dibutuhkan",
            "Aktifkan firewall, logging, dan pemantauan",
            "Pindai server sendiri untuk verifikasi sebelum go-live",
          ],
          [
            "Tambal dan amankan akun dulu, tutup permukaan, nyalakan pengawasan, verifikasi.",
            "Update, kredensial, matikan layanan, firewall dan log, pindai verifikasi.",
          ],
          "Server yang go-live sebelum di-hardening adalah target empuk di hari pertamanya.",
          "Server ter-hardening dan terverifikasi sebelum go-live."
        ),
        pilih(
          "Tantangan: acuan hardening resmi",
          "Tim bertanya acuan hardening yang diakui untuk dijadikan daftar periksa. Jawabanmu?",
          [
            [
              "CIS Benchmarks untuk sistem operasi dan aplikasi yang dipakai",
              true,
              "Benar. CIS Benchmarks adalah daftar periksa pengerasan yang diakui luas dan terperinci.",
            ],
            [
              "Pengaturan bawaan vendor pasti sudah paling aman",
              false,
              "Bawaan vendor mengutamakan kemudahan dan kompatibilitas, bukan keamanan maksimal.",
            ],
            [
              "Tebakan admin yang paling senior",
              false,
              "Pengalaman penting, tetapi acuan tertulis membuat pengerasan konsisten dan bisa diaudit.",
            ],
          ],
          [
            "Ada acuan pengerasan yang diterbitkan dan dipelihara komunitas keamanan.",
            "CIS Benchmarks adalah acuannya.",
          ],
          "Hardening berbasis acuan membuat hasilnya konsisten dan bisa diaudit.",
          "CIS Benchmarks diadopsi sebagai daftar periksa hardening perusahaan."
        ),
      ],
      "Hardening adalah pengerasan sistem dari bawaan pabrik menjadi siap menghadapi internet.",
      [
        "Matikan yang tidak dibutuhkan, ganti kredensial bawaan",
        "Firewall, logging, dan update adalah inti",
        "CIS Benchmarks sebagai acuan daftar periksa",
      ]
    ),
    // Privilege Separation
    sesi(
      "Aplikasi yang memegang semua kunci",
      "Aplikasi web perusahaan di Yogyakarta berjalan sebagai root dan memegang kunci database, kunci API pembayaran, dan hak menulis semua file. Kamu memisahkan haknya.",
      "Kamu bisa menerapkan pemisahan hak agar kompromi satu bagian tidak menguasai semua.",
      [
        pilih(
          "Risiko aplikasi berjalan sebagai root",
          "Kenapa aplikasi web berjalan sebagai root sangat berbahaya?",
          [
            [
              "Celah apa pun di aplikasi langsung memberi penyerang kuasa penuh atas server",
              true,
              "Benar. Aplikasi yang terkompromi mewarisi hak root yang dipegangnya.",
            ],
            [
              "Root membuat aplikasi lebih lambat",
              false,
              "Masalahnya bukan kecepatan, melainkan kuasa penuh yang ikut bocor saat aplikasi jebol.",
            ],
            [
              "Root hanya berbahaya di Windows",
              false,
              "Prinsipnya sama di semua sistem: hak tertinggi pada aplikasi yang menghadap publik adalah risiko.",
            ],
          ],
          [
            "Aplikasi mewariskan haknya kepada penyerang yang menjebolnya.",
            "Root pada aplikasi publik berarti kompromi total.",
          ],
          "Pemisahan hak membatasi ledakan kompromi pada bagian yang jebol saja.",
          "Risiko dicatat: aplikasi root adalah kompromi total menunggu celah."
        ),
        isi(
          "Rancang pemisahan hak aplikasi",
          "Isi rancangan hak yang terpisah untuk aplikasi ini.",
          [
            {
              label: "Pengguna yang menjalankan aplikasi web",
              terima: ["pengguna khusus aplikasi", "www-data", "pengguna terbatas", "akun layanan terbatas"],
              opsi: ["Akun layanan terbatas", "Root", "Admin domain"],
            },
            {
              label: "Akun database aplikasi hanya boleh",
              terima: ["database aplikasinya saja", "akses database aplikasinya saja", "tabel yang dibutuhkan"],
              opsi: ["Database aplikasinya saja", "Semua database server", "Menghapus database lain"],
            },
          ],
          "Aplikasi berjalan sebagai {0}. Akun databasenya hanya {1}.",
          [
            "Tiap bagian memegang hak seminimal tugasnya.",
            "Akun layanan terbatas dan database aplikasi saja.",
          ],
          "Pemisahan hak membuat tiap komponen hanya bisa merusak wilayahnya sendiri.",
          "Hak aplikasi terpisah: layanan terbatas, database sempit."
        ),
        tandai(
          "Tantangan: audit pemisahan hak",
          "Tandai baris yang melanggar pemisahan hak.",
          ["Komponen", "Hak yang dipegang"],
          [
            ["Aplikasi web", "akun layanan, hanya folder unggahan yang bisa ditulis"],
            ["Proses backup", "root penuh dan kunci semua server"],
            ["Akun database aplikasi", "hanya tabel aplikasi, tanpa hak hapus tabel"],
            ["Skrip laporan", "kunci API pembayaran dan hak admin server"],
            ["Worker antrean", "akun khusus, hanya membaca antrean"],
          ],
          [1, 3],
          [
            "Cari komponen yang memegang hak jauh melebihi tugasnya.",
            "Backup root semua server dan skrip laporan berkunci pembayaran adalah pelanggaran.",
          ],
          "Setiap komponen yang memegang kunci berlebihan adalah target bernilai tinggi.",
          "2 pelanggaran pemisahan hak ditandai untuk dipersempit."
        ),
      ],
      "Pemisahan hak memastikan kompromi satu bagian tidak menjadi penguasaan seluruh sistem.",
      [
        "Aplikasi publik tidak berjalan sebagai root",
        "Akun database sesempit tabel yang dibutuhkan",
        "Kunci berlebihan pada komponen adalah target",
      ]
    ),
  ],
  10: [
    // Plaintext
    sesi(
      "Data yang terbaca siapa saja",
      "Perusahaan jasa di Jakarta masih mengirim data pelanggan lewat email dan HTTP polos. Kamu menunjukkan risikonya secara konkret ke manajemen.",
      "Kamu bisa mengenali plaintext dan memilih jalur terenkripsi untuk data sensitif.",
      [
        tandai(
          "Temukan data plaintext",
          "Tandai baris pengiriman data yang berjalan sebagai plaintext terbaca di jalur.",
          ["Pengiriman", "Jalur"],
          [
            ["Data pelanggan lewat HTTP", "tanpa enkripsi"],
            ["Login aplikasi lewat HTTPS", "TLS aktif"],
            ["File gaji lewat FTP", "protokol teks polos"],
            ["Chat tim lewat aplikasi terenkripsi ujung ke ujung", "E2EE aktif"],
            ["Password dikirim lewat email biasa", "terbaca di server email"],
          ],
          [0, 2, 4],
          [
            "Plaintext adalah data yang terbaca siapa pun di jalur atau tempat singgahnya.",
            "HTTP, FTP, dan email biasa adalah plaintext. HTTPS dan E2EE terenkripsi.",
          ],
          "Data sensitif yang berjalan polos bisa dibaca di setiap titik singgah jalurnya.",
          "3 jalur plaintext ditandai untuk diganti terenkripsi."
        ),
        pilih(
          "Ganti jalur pengiriman file gaji",
          "File gaji bulanan harus dikirim ke kantor cabang. Jalur yang benar?",
          [
            [
              "Lewat SFTP atau portal HTTPS dengan akses terbatas dan tercatat",
              true,
              "Benar. Jalur terenkripsi plus kendali akses dan audit pengiriman.",
            ],
            [
              "FTP seperti biasa karena sudah bertahun-tahun aman",
              false,
              "Belum ketahuan disadap bukan berarti aman. FTP mengirim isi dan kredensial sebagai plaintext.",
            ],
            [
              "Email biasa dengan subjek jangan dibuka",
              false,
              "Subjek bukan enkripsi. Isi email terbaca di server yang dilewatinya.",
            ],
          ],
          [
            "Data gaji menuntut enkripsi jalur dan kendali akses.",
            "SFTP atau portal HTTPS terbatas adalah jawabannya.",
          ],
          "Kebiasaan lama tidak membuat jalur polos menjadi aman.",
          "Pengiriman file gaji pindah ke portal HTTPS terbatas tercatat."
        ),
        isi(
          "Tantangan: plaintext di tempat penyimpanan",
          "Selain di jalur, data juga harus dilindungi saat disimpan. Isi perlindungannya.",
          [
            {
              label: "Enkripsi data saat disimpan disebut enkripsi",
              terima: ["at rest", "saat disimpan", "data at rest"],
              opsi: ["At rest", "Di awan saja", "Di kertas"],
            },
            {
              label: "Enkripsi data saat dikirim disebut enkripsi",
              terima: ["in transit", "saat transit", "data in transit"],
              opsi: ["In transit", "At rest", "Di memori saja"],
            },
          ],
          "Data dilindungi {0} saat disimpan dan {1} saat dikirim. Keduanya wajib untuk data sensitif.",
          [
            "Dua keadaan data: diam di penyimpanan dan bergerak di jalur.",
            "At rest untuk disimpan, in transit untuk dikirim.",
          ],
          "Plaintext harus hilang dari jalur dan dari penyimpanan.",
          "Kebijakan enkripsi ditetapkan: at rest dan in transit."
        ),
      ],
      "Plaintext adalah data terbaca apa adanya. Data sensitif tidak boleh berjalan atau tersimpan polos.",
      [
        "HTTP, FTP, email biasa adalah plaintext",
        "Enkripsi in transit untuk jalur",
        "Enkripsi at rest untuk penyimpanan",
      ]
    ),
    // Ciphertext
    sesi(
      "Pesan yang tidak terbaca tanpa kunci",
      "Kamu mendemonstrasikan enkripsi ke tim produk startup di Bandung: pesan yang sama menjadi tidak terbaca, tetapi polanya masih bisa bocor bila caranya salah.",
      "Kamu bisa membedakan ciphertext yang baik dari pengaburan semata.",
      [
        pilih(
          "Ciphertext yang benar",
          "Ciri ciphertext hasil enkripsi modern yang benar?",
          [
            [
              "Terlihat acak, dan pesan sama yang dienkripsi dua kali menghasilkan ciphertext berbeda",
              true,
              "Benar. Nonce acak membuat pola pesan tidak bocor lewat ciphertext yang berulang.",
            ],
            [
              "Hurufnya bergeser tetap, pola kata masih terlihat",
              false,
              "Itu sandi klasik. Pola yang terlihat membocorkan isi tanpa kunci.",
            ],
            [
              "Bisa dibaca terbalik untuk mendapat pesan asli",
              false,
              "Membalik tulisan adalah pengaburan, bukan enkripsi. Siapa pun bisa membaliknya.",
            ],
          ],
          [
            "Enkripsi modern menyembunyikan isi dan pola.",
            "Acak dan berbeda tiap enkripsi adalah cirinya.",
          ],
          "Ciphertext yang baik tidak membocorkan isi maupun pola pesan aslinya.",
          "Tim memahami ciri ciphertext modern yang benar."
        ),
        tandai(
          "Kenali pengaburan yang menyamar enkripsi",
          "Tandai baris yang BUKAN enkripsi sungguhan.",
          ["Cara", "Keterangan"],
          [
            ["AES-GCM dengan kunci rahasia dan nonce acak", "enkripsi modern terautentikasi"],
            ["Base64 encode password", "pengkodean, bisa dibalik siapa pun"],
            ["Geser huruf ROT13", "sandi mainan tanpa kunci"],
            ["ChaCha20-Poly1305", "enkripsi modern terautentikasi"],
            ["Membalik urutan karakter", "pengaburan tanpa kunci"],
          ],
          [1, 2, 4],
          [
            "Tanpa kunci rahasia, itu bukan enkripsi.",
            "Base64, ROT13, dan membalik karakter tidak memakai kunci.",
          ],
          "Encoding dan pengaburan sering disangka enkripsi, padahal tidak memberi kerahasiaan.",
          "3 pengaburan teridentifikasi, tim berhenti menyebutnya enkripsi."
        ),
        isi(
          "Tantangan: unsur enkripsi modern",
          "Isi unsur yang mengubah plaintext menjadi ciphertext dan kembali lagi.",
          [
            {
              label: "Rahasia yang menentukan hasil enkripsi",
              terima: ["kunci", "key", "kunci enkripsi"],
              opsi: ["Kunci", "Nama file", "Warna latar"],
            },
            {
              label: "Nilai acak sekali pakai agar ciphertext selalu berbeda",
              terima: ["nonce", "iv"],
              opsi: ["Nonce", "Password pengguna", "Alamat IP"],
            },
          ],
          "Plaintext plus {0} plus {1} menghasilkan ciphertext yang acak dan unik.",
          [
            "Algoritma boleh diketahui umum, rahasianya ada pada satu hal.",
            "Kunci adalah rahasianya, nonce membuat hasil unik.",
          ],
          "Keamanan enkripsi bertumpu pada kunci, bukan pada kerahasiaan algoritma.",
          "Unsur enkripsi dipahami: algoritma terbuka, kunci rahasia, nonce unik."
        ),
      ],
      "Ciphertext adalah hasil enkripsi yang terlihat acak dan tidak membocorkan pola.",
      [
        "Encoding bukan enkripsi",
        "Nonce membuat ciphertext selalu berbeda",
        "Rahasia ada pada kunci, bukan algoritma",
      ]
    ),
    // Symmetric
    sesi(
      "Satu kunci untuk mengunci dan membuka",
      "Aplikasi perusahaan di Surabaya mengenkripsi file cadangan dengan satu kunci bersama. Kamu menata pengelolaan kuncinya agar tidak menjadi titik kegagalan.",
      "Kamu bisa menjelaskan enkripsi simetris dan mengelola kuncinya dengan aman.",
      [
        pilih(
          "Ciri enkripsi simetris",
          "Penjelasan yang benar tentang enkripsi simetris?",
          [
            [
              "Kunci yang sama mengenkripsi dan mendekripsi, cepat untuk data besar",
              true,
              "Benar. AES dan ChaCha adalah contohnya, dipakai untuk data dalam jumlah besar.",
            ],
            [
              "Memakai kunci publik dan privat yang berpasangan",
              false,
              "Itu enkripsi asimetris. Simetris memakai satu kunci bersama.",
            ],
            [
              "Tidak membutuhkan kunci sama sekali",
              false,
              "Tanpa kunci itu pengaburan, bukan enkripsi.",
            ],
          ],
          [
            "Simetris berarti satu kunci untuk dua arah.",
            "Kunci sama, cepat, untuk data besar.",
          ],
          "Enkripsi simetris adalah pekerja keras enkripsi data besar.",
          "Tim memahami simetris: satu kunci, cepat, data besar."
        ),
        tandai(
          "Audit pengelolaan kunci simetris",
          "Tandai baris pengelolaan kunci yang berbahaya.",
          ["Praktik", "Keterangan"],
          [
            ["Kunci disimpan di layanan manajemen kunci (KMS)", "akses tercatat dan terbatas"],
            ["Kunci ditulis di kode sumber aplikasi", "ikut tersebar ke repositori"],
            ["Kunci sama dipakai semua lingkungan", "produksi dan uji berbagi kunci"],
            ["Kunci dirotasi berkala", "kunci lama dimusnahkan tercatat"],
            ["Kunci dikirim lewat chat ke semua developer", "tersebar tanpa kendali"],
          ],
          [1, 2, 4],
          [
            "Kunci yang tersebar sama dengan tidak ada enkripsi.",
            "Kunci di kode, kunci sama semua lingkungan, dan kunci lewat chat adalah berbahaya.",
          ],
          "Enkripsi sekuat pengelolaan kuncinya.",
          "3 praktik kunci berbahaya dihentikan, KMS menjadi rumah kunci."
        ),
        isi(
          "Tantangan: algoritma simetris modern",
          "Isi pilihan algoritma simetris yang tepat untuk enkripsi file cadangan.",
          [
            {
              label: "Algoritma simetris terautentikasi yang umum",
              terima: ["aes-gcm", "aes gcm", "chacha20-poly1305"],
              opsi: ["AES-GCM", "DES", "ROT13"],
            },
            {
              label: "Panjang kunci AES yang kuat dalam bit",
              terima: ["256", "128"],
              placeholder: "angka",
            },
          ],
          "File cadangan dienkripsi {0} dengan kunci {1} bit, nonce unik tiap file.",
          [
            "Pilih yang terautentikasi dan modern, bukan yang usang.",
            "AES-GCM dengan kunci 256 bit adalah pilihan umum yang kuat.",
          ],
          "Algoritma terautentikasi memberi kerahasiaan sekaligus deteksi perubahan.",
          "Standar enkripsi cadangan ditetapkan: AES-GCM 256."
        ),
      ],
      "Enkripsi simetris memakai satu kunci bersama yang cepat untuk data besar.",
      [
        "Satu kunci untuk enkripsi dan dekripsi",
        "Kunci dikelola KMS, bukan di kode atau chat",
        "AES-GCM adalah pilihan modern terautentikasi",
      ]
    ),
    // Asymmetric
    sesi(
      "Kunci publik boleh disebar, kunci privat dijaga",
      "Perusahaan jasa di Jakarta ingin menerima dokumen rahasia dari klien tanpa berbagi password lebih dulu. Kamu merancang enkripsi asimetrisnya.",
      "Kamu bisa memakai pasangan kunci publik dan privat dengan benar.",
      [
        isi(
          "Arah kunci yang benar",
          "Isi kunci mana yang dipakai untuk tiap tindakan.",
          [
            {
              label: "Klien mengenkripsi dokumen untuk perusahaan memakai kunci",
              terima: ["publik", "kunci publik"],
              opsi: ["Publik perusahaan", "Privat perusahaan", "Password klien"],
            },
            {
              label: "Perusahaan mendekripsi dokumen memakai kunci",
              terima: ["privat", "kunci privat"],
              opsi: ["Privat perusahaan", "Publik perusahaan", "Kunci publik klien"],
            },
          ],
          "Klien mengunci dengan kunci {0}, perusahaan membuka dengan kunci {1} yang hanya dipegang perusahaan.",
          [
            "Yang boleh disebar untuk mengunci, yang rahasia untuk membuka.",
            "Publik untuk enkripsi, privat untuk dekripsi.",
          ],
          "Pasangan kunci menyelesaikan masalah berbagi rahasia tanpa pertemuan lebih dulu.",
          "Alur dokumen rahasia dirancang dengan pasangan kunci perusahaan."
        ),
        pilih(
          "Kenapa data besar tidak dienkripsi asimetris langsung",
          "Dokumen 500 MB akan dienkripsi. Cara yang benar dalam praktik?",
          [
            [
              "Enkripsi data dengan kunci simetris acak, lalu enkripsi kunci simetris itu dengan kunci publik penerima",
              true,
              "Benar. Ini enkripsi hibrida: simetris untuk kecepatan, asimetris untuk pengiriman kunci.",
            ],
            [
              "Enkripsi seluruh 500 MB langsung dengan kunci publik",
              false,
              "Asimetris lambat dan terbatas ukuran. Praktiknya selalu hibrida.",
            ],
            [
              "Kompres saja, itu sudah seperti enkripsi",
              false,
              "Kompresi bukan enkripsi. Isinya tetap bisa dibuka siapa pun.",
            ],
          ],
          [
            "Gabungkan kecepatan simetris dan kemudahan asimetris.",
            "Enkripsi hibrida adalah praktik standarnya.",
          ],
          "Hampir semua enkripsi nyata adalah hibrida simetris dan asimetris.",
          "Enkripsi hibrida diterapkan untuk dokumen besar klien."
        ),
        tandai(
          "Tantangan: jaga kunci privat",
          "Tandai baris penanganan kunci privat yang berbahaya.",
          ["Penanganan", "Keterangan"],
          [
            ["Kunci privat di HSM dengan akses tercatat", "perlindungan perangkat keras"],
            ["Kunci privat dikirim email ke klien agar bisa membuka", "rahasia disebar"],
            ["Kunci publik dipasang di website perusahaan", "memang untuk disebar"],
            ["Kunci privat tanpa passphrase di laptop bersama", "siapa pun bisa memakai"],
          ],
          [1, 3],
          [
            "Kunci privat yang disebar menghancurkan seluruh skema.",
            "Mengirim kunci privat ke klien dan menyimpannya tanpa passphrase adalah berbahaya.",
          ],
          "Seluruh keamanan asimetris bertumpu pada kerahasiaan kunci privat.",
          "2 penanganan kunci privat berbahaya dihentikan."
        ),
      ],
      "Enkripsi asimetris memakai pasangan kunci publik untuk mengunci dan privat untuk membuka.",
      [
        "Publik disebar, privat dijaga mutlak",
        "Data besar memakai enkripsi hibrida",
        "Kunci privat bocor berarti skema runtuh",
      ]
    ),
    // Hash
    sesi(
      "Sidik jari data yang tidak bisa dibalik",
      "Aplikasi perusahaan di Malang menyimpan password pengguna. Developer awalnya berencana mengenkripsi password agar bisa dibaca kembali. Kamu meluruskannya.",
      "Kamu bisa memakai hash yang benar untuk password dan integritas file.",
      [
        pilih(
          "Password disimpan sebagai apa",
          "Cara menyimpan password pengguna yang benar?",
          [
            [
              "Hash lambat khusus password seperti Argon2 atau bcrypt dengan salt unik",
              true,
              "Benar. Hash lambat bersalt membuat tebakan massal sangat mahal walau database bocor.",
            ],
            [
              "Enkripsi agar bisa didekripsi saat pengguna lupa",
              false,
              "Password yang bisa dibaca kembali bisa dibaca penyerang yang mendapat kuncinya. Lupa password ditangani reset, bukan pembacaan.",
            ],
            [
              "Teks polos di database yang aman",
              false,
              "Satu kebocoran database membocorkan semua password apa adanya.",
            ],
          ],
          [
            "Password tidak pernah perlu dibaca kembali oleh sistem.",
            "Hash lambat bersalt adalah standarnya.",
          ],
          "Hash password yang benar melindungi pengguna walau database bocor.",
          "Penyimpanan password diganti Argon2 bersalt unik."
        ),
        isi(
          "Bedakan hash dan enkripsi",
          "Isi perbedaan mendasar keduanya.",
          [
            {
              label: "Hash bersifat",
              terima: ["satu arah", "tidak bisa dibalik"],
              opsi: ["Satu arah, tidak bisa dibalik", "Dua arah dengan kunci", "Tanpa hasil"],
            },
            {
              label: "Enkripsi bersifat",
              terima: ["dua arah", "bisa dibalik dengan kunci"],
              opsi: ["Dua arah dengan kunci", "Satu arah", "Selalu gratis"],
            },
          ],
          "Hash {0} untuk sidik jari dan password. Enkripsi {1} untuk data yang perlu dibaca kembali.",
          [
            "Satu tidak bisa dibalik, satu memang dirancang untuk dibalik dengan kunci.",
            "Hash satu arah, enkripsi dua arah.",
          ],
          "Memilih hash atau enkripsi dimulai dari pertanyaan: perlu dibaca kembali atau tidak.",
          "Perbedaan hash dan enkripsi dipahami tim pengembang."
        ),
        tandai(
          "Tantangan: audit pemakaian hash",
          "Tandai baris pemakaian hash yang salah.",
          ["Pemakaian", "Keterangan"],
          [
            ["SHA-256 untuk verifikasi integritas file unduhan", "sidik jari file"],
            ["MD5 untuk menyimpan password", "cepat dan lemah untuk password"],
            ["Argon2 bersalt untuk password", "lambat dan bersalt"],
            ["SHA-1 untuk tanda tangan dokumen penting", "sudah bisa dipalsukan tabrakannya"],
            ["Hash tanpa salt untuk password", "password sama terlihat sama"],
          ],
          [1, 3, 4],
          [
            "Password butuh hash lambat bersalt, integritas butuh hash kuat modern.",
            "MD5 password, SHA-1 dokumen, dan hash tanpa salt adalah salah.",
          ],
          "Hash yang tepat tergantung tugasnya: password lambat bersalt, integritas kuat modern.",
          "3 pemakaian hash salah diperbaiki."
        ),
      ],
      "Hash adalah sidik jari satu arah untuk password dan integritas.",
      [
        "Password di-hash lambat bersalt, tidak dienkripsi",
        "Hash satu arah, enkripsi dua arah",
        "MD5 dan SHA-1 sudah tidak layak keamanan",
      ]
    ),
    // Signature
    sesi(
      "Membuktikan siapa yang menyetujui dokumen",
      "Perusahaan konstruksi di Palembang ingin persetujuan dokumen proyek bisa dibuktikan siapa menyetujui dan dokumennya tidak berubah. Kamu merancang tanda tangan digitalnya.",
      "Kamu bisa memakai tanda tangan digital untuk keaslian dan integritas dokumen.",
      [
        urut(
          "Urutkan proses tanda tangan digital",
          "Susun urutan menandatangani dan memverifikasi dokumen.",
          [
            "Dokumen di-hash menjadi sidik jari",
            "Hash ditandatangani dengan kunci privat penandatangan",
            "Dokumen dan tanda tangan dikirim ke penerima",
            "Penerima memverifikasi tanda tangan dengan kunci publik penandatangan",
            "Hash dokumen dihitung ulang dan dicocokkan",
          ],
          [
            "Yang ditandatangani adalah hash dokumen, bukan seluruh dokumen langsung.",
            "Hash, tanda tangani dengan privat, kirim, verifikasi dengan publik, cocokkan hash.",
          ],
          "Tanda tangan digital membuktikan penandatangan dan bahwa dokumen tidak berubah.",
          "Proses tanda tangan digital tersusun dari hash sampai verifikasi."
        ),
        isi(
          "Arah kunci tanda tangan",
          "Isi kunci yang dipakai untuk tiap tindakan, perhatikan ini kebalikan enkripsi.",
          [
            {
              label: "Menandatangani memakai kunci",
              terima: ["privat", "kunci privat"],
              opsi: ["Privat penandatangan", "Publik penandatangan", "Kunci bersama"],
            },
            {
              label: "Memverifikasi memakai kunci",
              terima: ["publik", "kunci publik"],
              opsi: ["Publik penandatangan", "Privat penandatangan", "Password dokumen"],
            },
          ],
          "Tanda tangan dibuat dengan kunci {0}, siapa pun memverifikasi dengan kunci {1}.",
          [
            "Hanya pemilik yang bisa menandatangani, semua orang bisa memeriksa.",
            "Privat untuk menandatangani, publik untuk memverifikasi.",
          ],
          "Arah kunci tanda tangan adalah kebalikan enkripsi kerahasiaan.",
          "Arah kunci tanda tangan dipahami tim proyek."
        ),
        pilih(
          "Tantangan: dokumen berubah setelah ditandatangani",
          "Satu angka di dokumen proyek diubah setelah ditandatangani. Apa yang terjadi saat verifikasi?",
          [
            [
              "Verifikasi gagal karena hash dokumen tidak lagi cocok dengan yang ditandatangani",
              true,
              "Benar. Perubahan sekecil apa pun mengubah hash dan membatalkan tanda tangan.",
            ],
            [
              "Verifikasi tetap berhasil karena tanda tangannya asli",
              false,
              "Tanda tangan asli untuk dokumen yang berbeda tidak membuktikan apa-apa. Hash-nya tidak cocok.",
            ],
            [
              "Dokumen otomatis kembali ke versi asli",
              false,
              "Tanda tangan mendeteksi perubahan, bukan mengembalikan dokumen.",
            ],
          ],
          [
            "Hash berubah total bila isi berubah sedikit.",
            "Hash tidak cocok berarti verifikasi gagal.",
          ],
          "Integritas dokumen terjaga karena perubahan apa pun terdeteksi.",
          "Perubahan dokumen terdeteksi verifikasi tanda tangan."
        ),
      ],
      "Tanda tangan digital membuktikan siapa menyetujui dan dokumen tidak berubah.",
      [
        "Hash ditandatangani kunci privat",
        "Verifikasi memakai kunci publik",
        "Perubahan dokumen membatalkan tanda tangan",
      ]
    ),
    // Key Exchange
    sesi(
      "Menyepakati kunci rahasia di jalur terbuka",
      "Dua kantor perusahaan di Jakarta dan Surabaya harus berkomunikasi terenkripsi lewat internet publik tanpa pernah bertemu bertukar kunci. Kamu menjelaskan pertukaran kuncinya.",
      "Kamu bisa menjelaskan Diffie-Hellman dan peran sertifikat melawannya dari penyamar.",
      [
        urut(
          "Urutkan pertukaran kunci Diffie-Hellman",
          "Susun urutan dua pihak menyepakati kunci rahasia bersama.",
          [
            "Masing-masing membuat rahasia pribadi yang tidak pernah dikirim",
            "Masing-masing mengirim nilai publik hasil hitungan dari rahasianya",
            "Masing-masing menggabungkan rahasia sendiri dengan nilai publik lawan",
            "Keduanya sampai pada kunci bersama yang sama tanpa pernah mengirimnya",
          ],
          [
            "Rahasia pribadi tidak pernah meninggalkan pemiliknya.",
            "Rahasia pribadi, nilai publik dipertukarkan, digabungkan, kunci bersama terbentuk.",
          ],
          "Pengamat di jalur melihat nilai publik tetapi tidak bisa menghitung kunci bersamanya.",
          "Pertukaran kunci tersusun tanpa kunci pernah dikirim."
        ),
        pilih(
          "Kelemahan pertukaran kunci tanpa autentikasi",
          "Kenapa Diffie-Hellman polos saja tidak cukup di internet?",
          [
            [
              "Penyamar di tengah bisa bertukar kunci dengan kedua pihak dan membaca semuanya",
              true,
              "Benar. Tanpa membuktikan identitas lawan, kamu bisa menyepakati kunci dengan penyerang.",
            ],
            [
              "Kuncinya terlalu pendek",
              false,
              "Panjang kunci bisa dipilih kuat. Masalahnya adalah identitas lawan yang tidak terbukti.",
            ],
            [
              "Pertukaran kunci hanya bekerja di jaringan lokal",
              false,
              "Diffie-Hellman bekerja di jalur mana pun. Autentikasi adalah pelengkap wajibnya.",
            ],
          ],
          [
            "Menyepakati kunci dengan siapa adalah pertanyaan kuncinya.",
            "Man-in-the-middle memanfaatkan pertukaran tanpa autentikasi.",
          ],
          "Pertukaran kunci memberi kerahasiaan, sertifikat memberi kepastian identitas lawan.",
          "Kelemahan pertukaran polos dipahami: perlu autentikasi identitas."
        ),
        isi(
          "Tantangan: pertukaran kunci di TLS modern",
          "Isi mekanisme TLS 1.3 untuk menyepakati kunci sesi dan membuktikan identitas server.",
          [
            {
              label: "Kesepakatan kunci sesi memakai",
              terima: ["diffie-hellman", "ecdhe", "ephemeral diffie-hellman"],
              opsi: ["Diffie-Hellman efemeral", "Password bersama", "Kunci statis selamanya"],
            },
            {
              label: "Identitas server dibuktikan oleh",
              terima: ["sertifikat", "sertifikat tls"],
              opsi: ["Sertifikat TLS", "Nama domain saja", "Alamat IP"],
            },
          ],
          "TLS 1.3 menyepakati kunci sesi lewat {0} dan membuktikan server lewat {1}.",
          [
            "Kunci sesi baru tiap koneksi, identitas dari CA.",
            "Diffie-Hellman efemeral dan sertifikat TLS.",
          ],
          "Kunci efemeral memberi forward secrecy: kunci lama bocor tidak membuka sesi lama.",
          "Mekanisme TLS 1.3 dipahami: kunci efemeral plus sertifikat."
        ),
      ],
      "Pertukaran kunci menyepakati rahasia bersama di jalur terbuka, autentikasi memastikan lawannya benar.",
      [
        "Rahasia pribadi tidak pernah dikirim",
        "Tanpa autentikasi, penyamar bisa di tengah",
        "Kunci efemeral memberi forward secrecy",
      ]
    ),
    // Classical Cipher
    sesi(
      "Sandi kuno yang mudah dipecahkan",
      "Kelas keamanan di Yogyakarta berlatih memecahkan sandi geser Caesar dari pesan latihan, lalu membahas kenapa sandi klasik tidak layak melindungi data nyata.",
      "Kamu bisa memecahkan sandi geser sederhana dan menjelaskan kelemahan sandi klasik.",
      [
        isi(
          "Pecahkan sandi geser",
          "Pesan latihan digeser 3 huruf ke depan: KDOO menjadi kata sapaan. Isi kata aslinya dan geserannya.",
          [
            { label: "Kata asli KDOO digeser mundur 3", terima: ["hall", "halo"], placeholder: "kata" },
            { label: "Jumlah geseran sandi Caesar ini", terima: ["3"], placeholder: "angka" },
          ],
          "KDOO digeser mundur {1} huruf menjadi {0}. Hanya 25 kemungkinan geseran untuk dicoba semua.",
          [
            "Geser tiap huruf mundur 3: K menjadi H, D menjadi A, O menjadi L.",
            "Hasilnya HALL atau HALO dengan geseran 3. Ruang kuncinya hanya 25.",
          ],
          "Ruang kunci yang kecil membuat sandi Caesar habis dicoba dalam hitungan detik.",
          "Sandi geser terpecahkan, kelemahan ruang kunci kecil terbukti."
        ),
        tandai(
          "Kenapa sandi klasik runtuh",
          "Tandai baris yang merupakan kelemahan sandi klasik untuk data nyata.",
          ["Kelemahan", "Keterangan"],
          [
            ["Ruang kunci sangat kecil", "semua kemungkinan bisa dicoba"],
            ["Pola bahasa tetap terlihat", "analisis frekuensi memecahkannya"],
            ["Tidak ada autentikasi", "pesan bisa diubah tanpa terdeteksi"],
            ["Memakai kunci rahasia", "ciri semua enkripsi yang benar"],
          ],
          [0, 1, 2],
          [
            "Kunci kecil, pola bocor, dan tanpa autentikasi adalah kelemahannya.",
            "Tiga baris pertama adalah kelemahan. Memakai kunci adalah keharusan, bukan kelemahan.",
          ],
          "Sandi klasik mengajarkan konsep, tetapi tidak melindungi data nyata.",
          "Kelemahan sandi klasik terpetakan untuk kelas."
        ),
        pilih(
          "Tantangan: sandi buatan sendiri untuk aplikasi",
          "Developer mengusulkan sandi geser buatannya sendiri untuk mengenkripsi data pelanggan agar unik. Sikapmu?",
          [
            [
              "Menolak dan memakai algoritma standar teruji seperti AES-GCM dari pustaka resmi",
              true,
              "Benar. Kriptografi buatan sendiri hampir selalu punya celah yang tidak terlihat pembuatnya.",
            ],
            [
              "Setuju, yang unik lebih sulit ditebak penyerang",
              false,
              "Keunikan bukan keamanan. Algoritma standar sudah diserang dan diuji dunia selama bertahun-tahun.",
            ],
            [
              "Setuju asal geserannya besar",
              false,
              "Geseran sebesar apa pun tetap sandi klasik beruang kunci kecil dan pola bocor.",
            ],
          ],
          [
            "Aturan pertama kriptografi terapan: jangan buat sendiri.",
            "Pakai algoritma standar dari pustaka resmi.",
          ],
          "Sandi klasik untuk belajar, algoritma standar untuk melindungi data nyata.",
          "Keputusan tercatat: AES-GCM standar, bukan sandi buatan sendiri."
        ),
      ],
      "Sandi klasik mengajarkan konsep enkripsi, tetapi ruang kunci kecil dan pola bocor membuatnya tidak layak data nyata.",
      [
        "Caesar hanya punya 25 kemungkinan kunci",
        "Analisis frekuensi memecahkan sandi klasik",
        "Jangan membuat kriptografi sendiri",
      ]
    ),
  ],
}
