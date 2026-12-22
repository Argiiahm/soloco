import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 1-2 (17 lesson).
   Semua organisasi fiktif, konteks Indonesia, materi defensif. */

export const PRACTICE_CYBER_A: Record<number, PracticeSession[]> = {
  1: [
    // CIA Triad
    sesi(
      "Tiga insiden, tiga sisi CIA",
      "Kamu staf IT baru di PT Logistik Nusantara, Bekasi. Dalam sebulan ada tiga insiden: data alamat pelanggan bocor ke kompetitor, nomor rekening vendor diubah diam-diam sehingga transfer masuk ke penipu, dan server tracking tumbang saat peak season.",
      "Kamu bisa memetakan insiden nyata ke sisi CIA yang gagal dan memilih kontrol yang menjawab sisi itu.",
      [
        tandai(
          "Petakan insiden ke sisi CIA",
          "Tandai dua baris yang merupakan kegagalan INTEGRITAS (data berubah tanpa izin), bukan bocor atau tumbang.",
          ["Insiden", "Dampak"],
          [
            ["Data alamat pelanggan terkirim ke kompetitor", "dibaca pihak luar"],
            ["Nomor rekening vendor diganti sebelum transfer", "uang masuk ke penipu"],
            ["Server tracking mati 6 jam saat peak season", "pelanggan tidak bisa melacak"],
            ["Harga produk di katalog diubah jadi Rp1.000", "transaksi rugi"],
            ["Laptop admin hilang di perjalanan", "perangkat tidak ada"],
          ],
          [1, 3],
          [
            "Integritas soal data yang BERUBAH tanpa izin, bukan dibaca atau tidak tersedia.",
            "Cari baris dengan kata diganti/diubah. Bocor itu kerahasiaan, tumbang itu ketersediaan.",
          ],
          "Rekening vendor yang diganti dan harga yang diubah adalah kegagalan integritas: datanya tidak bocor, tetapi tidak lagi bisa dipercaya.",
          "Peta insiden: 2 integritas ditandai untuk ditindaklanjuti dengan audit log dan verifikasi perubahan."
        ),
        pilih(
          "Pilih kontrol untuk sisi yang paling sakit",
          "Direksi hanya menyetujui satu kontrol bulan ini. Kerugian terbesar berasal dari rekening vendor yang diubah. Kontrol mana yang kamu terapkan dulu?",
          [
            [
              "Verifikasi dua orang untuk setiap perubahan rekening vendor plus audit log",
              true,
              "Perubahan rekening kini butuh persetujuan orang kedua dan tercatat. Jalur penipuan kemarin tertutup.",
            ],
            [
              "Enkripsi semua hard disk laptop karyawan",
              false,
              "Enkripsi melindungi kerahasiaan bila laptop hilang, tetapi tidak menghentikan perubahan rekening oleh akun yang sah.",
            ],
            [
              "Tambah server cadangan untuk tracking",
              false,
              "Itu menjawab ketersediaan. Penting, tetapi bukan sumber kerugian terbesar bulan ini.",
            ],
          ],
          [
            "Cocokkan kontrol dengan sisi CIA yang gagal pada insiden termahal.",
            "Insiden termahal adalah integritas. Kontrol integritas: persetujuan ganda, audit log, hash.",
          ],
          "Prioritas CIA berbeda per aset dan insiden. Kontrol dipilih dari sisi yang paling menyakitkan, bukan yang paling umum.",
          "Kebijakan baru aktif: perubahan rekening vendor wajib disetujui dua orang dan tercatat di audit log."
        ),
        isi(
          "Tantangan: nilai aset data gaji",
          "Aset berikutnya: data gaji 400 karyawan. Isi penilaian CIA-nya. Untuk kolom terakhir, pilih sisi yang paling kritis bila data ini bocor ke publik menjelang gajian.",
          [
            {
              label: "Kontrol kerahasiaan yang tepat",
              terima: ["hak akses", "enkripsi", "mfa", "akses terbatas"],
              opsi: ["Hak akses", "Backup harian", "Server cadangan"],
            },
            {
              label: "Sisi paling kritis untuk data gaji",
              terima: ["kerahasiaan"],
              opsi: ["Kerahasiaan", "Integritas", "Ketersediaan"],
            },
          ],
          "Data gaji: dilindungi {0}, sisi paling kritis {1}.",
          [
            "Data gaji yang bocor merusak kepercayaan dan melanggar privasi, walau sistem tetap jalan.",
            "Kerahasiaan dijaga hak akses dan enkripsi. Backup menjaga ketersediaan.",
          ],
          "Untuk data gaji, kebocoran adalah dampak terberat, jadi kerahasiaan diprioritaskan tanpa mengabaikan dua sisi lain.",
          "Penilaian CIA data gaji tercatat: kerahasiaan prioritas, kontrol hak akses diterapkan."
        ),
      ],
      "Tiga insiden di PT Logistik Nusantara menunjukkan CIA bukan teori: bocor, berubah, dan tumbang adalah kegagalan berbeda yang butuh kontrol berbeda.",
      [
        "Petakan dulu sisi CIA yang gagal sebelum memilih kontrol",
        "Prioritas tiap sisi berbeda per aset",
        "Kontrol yang menaikkan satu sisi bisa menekan sisi lain, periksa trade-off-nya",
      ]
    ),
    // Asset
    sesi(
      "Inventaris aset yang bolong",
      "Kamu membantu audit IT sebuah kampus di Semarang. Daftar aset resmi hanya berisi server utama dan laptop staf, tetapi hasil pemindaian jaringan menemukan lebih banyak perangkat yang hidup.",
      "Kamu bisa menemukan aset tak tercatat dari bukti pemindaian dan memutuskan tindak lanjutnya.",
      [
        tandai(
          "Temukan aset bayangan",
          "Tandai baris perangkat yang hidup di jaringan tetapi TIDAK ada di daftar aset resmi (server utama dan laptop staf).",
          ["Alamat", "Perangkat", "Keterangan"],
          [
            ["10.10.1.5", "server-utama", "tercatat, terpatch"],
            ["10.10.1.40", "laptop-staf-12", "tercatat"],
            ["10.10.1.77", "server-praktikum-lama", "online, berisi data mahasiswa"],
            ["10.10.1.90", "printer-lantai2", "tercatat"],
            ["10.10.1.120", "nas-backup-pribadi", "milik staf, tanpa izin IT"],
          ],
          [2, 4],
          [
            "Bandingkan tiap baris dengan daftar resmi: server utama, laptop staf, printer tercatat.",
            "Server praktikum lama dan NAS pribadi tidak ada di daftar resmi. Keduanya aset bayangan.",
          ],
          "Aset tak tercatat tidak dipatch, tidak dimonitor, dan tidak ada pemiliknya. Itulah pintu masuk favorit penyerang.",
          "2 aset bayangan ditandai: server-praktikum-lama dan nas-backup-pribadi masuk daftar tindak lanjut."
        ),
        pilih(
          "Putuskan nasib server praktikum lama",
          "Server praktikum lama berisi data mahasiswa dan tidak pernah dipatch. Apa langkah pertamamu?",
          [
            [
              "Isolasi dari jaringan, catat sebagai aset, lalu periksa isinya bersama pemilik data",
              true,
              "Server terisolasi sehingga tidak bisa diserang, dan datanya diperiksa sebelum keputusan hapus atau migrasi.",
            ],
            [
              "Biarkan saja, toh sudah bertahun-tahun tidak ada masalah",
              false,
              "Tidak ada masalah yang terlihat bukan berarti aman. Server tak terpatch berisi data pribadi adalah risiko UU PDP.",
            ],
            [
              "Langsung hapus semua isinya hari ini juga",
              false,
              "Menghapus tanpa memeriksa bisa menghilangkan data yang masih dibutuhkan dan bukti bila sudah ada kompromi.",
            ],
          ],
          [
            "Urutan aman: hentikan paparan dulu, baru periksa, baru putuskan.",
            "Isolasi dan inventarisasi mendahului penghapusan.",
          ],
          "Menemukan aset bayangan dilanjutkan isolasi dan pencatatan, bukan dibiarkan atau langsung dimusnahkan.",
          "Server praktikum lama terisolasi, tercatat di inventaris, pemeriksaan isi dijadwalkan."
        ),
        urut(
          "Tantangan: bangun inventaris yang hidup",
          "Susun urutan membangun inventaris aset yang benar untuk kampus ini.",
          [
            "Pindai jaringan dan cloud untuk menemukan semua yang hidup",
            "Catat tiap aset beserta pemilik dan lokasinya",
            "Klasifikasikan sensitivitas dan tandai yang menghadap internet",
            "Tetapkan jadwal peninjauan berkala inventaris",
          ],
          [
            "Kamu tidak bisa mengklasifikasikan yang belum ditemukan.",
            "Temukan dulu, catat pemiliknya, klasifikasikan, lalu jadikan proses berkala.",
          ],
          "Inventaris bukan proyek sekali jadi: penemuan, pencatatan, klasifikasi, dan peninjauan berkala membuatnya tetap akurat.",
          "Inventaris aset kampus kini hidup: 5 perangkat tercatat, 2 aset bayangan tertangani, peninjauan dijadwalkan."
        ),
      ],
      "Keamanan dimulai dari daftar aset. Server praktikum lama dan NAS pribadi adalah contoh shadow IT yang lolos dari patch dan monitoring.",
      [
        "Aset mencakup data dan akun, bukan hanya hardware",
        "Aset tak tercatat adalah yang paling sering diserang",
        "Inventaris harus ditinjau berkala, bukan sekali buat",
      ]
    ),
    // Threat
    sesi(
      "Siapa yang mengincar rumah sakit ini",
      "Kamu konsultan keamanan untuk rumah sakit di Surabaya. Manajemen bertanya: sebenarnya siapa yang mau menyerang kami, dan dengan cara apa?",
      "Kamu bisa mencocokkan threat dengan motif dan tekniknya, lalu memilih kontrol yang sesuai.",
      [
        tandai(
          "Pilih threat yang relevan",
          "Tandai threat yang realistis untuk rumah sakit ini berdasarkan catatan kejadian setahun terakhir.",
          ["Catatan", "Kejadian"],
          [
            ["Email phishing lampiran faktur palsu ke staf administrasi", "14 kali setahun"],
            ["Serangan negara asing ke instalasi militer", "tidak ada kaitan"],
            ["Ransomware mengunci rekam medis rumah sakit tetangga", "2 kejadian di kota yang sama"],
            ["Mati listrik PLN 3 jam", "4 kali setahun"],
            ["Gempa besar meruntuhkan gedung", "di luar kendali IT"],
          ],
          [0, 2, 3],
          [
            "Threat mencakup kriminal, manusia lalai, dan bencana yang berdampak ke layanan.",
            "Phishing, ransomware di kota yang sama, dan mati listrik adalah catatan nyata. Dua lainnya tidak relevan atau di luar cakupan.",
          ],
          "Threat yang dinilai adalah yang punya motif, kemampuan, dan riwayat menyentuh organisasi sejenis.",
          "Profil threat rumah sakit: phishing, ransomware, dan mati listrik masuk daftar prioritas."
        ),
        pilih(
          "Cocokkan kontrol dengan motif pelaku",
          "Kelompok ransomware bermotif uang mengincar rekam medis untuk ditebus. Kontrol mana yang paling langsung mematahkan motif itu?",
          [
            [
              "Backup offline teruji yang bisa memulihkan rekam medis tanpa membayar tebusan",
              true,
              "Bila data bisa dipulihkan sendiri, daya tawar tebusan runtuh. Motif uangnya tidak terpenuhi.",
            ],
            [
              "Ganti logo dan tampilan website rumah sakit",
              false,
              "Tampilan tidak berhubungan dengan motif tebusan data.",
            ],
            [
              "Blokir semua email masuk dari luar",
              false,
              "Rumah sakit butuh email dari pasien dan mitra. Blokir total melumpuhkan operasional dan tetap tidak menjawab pemulihan data.",
            ],
          ],
          [
            "Pelaku bermotif uang menekan lewat data yang tidak bisa dipakai.",
            "Backup offline yang teruji menghilangkan tekanan tebusan.",
          ],
          "Memahami motif threat menentukan kontrol: melawan tebusan berarti mampu pulih tanpa membayar.",
          "Backup offline rekam medis diuji pemulihannya dan berhasil dalam 2 jam."
        ),
        isi(
          "Tantangan: lengkapi profil threat",
          "Lengkapi profil threat untuk laporan ke direksi.",
          [
            {
              label: "Threat utama bermotif uang",
              terima: ["ransomware"],
              opsi: ["Ransomware", "Gempa bumi", "Kompetitor"],
            },
            {
              label: "Aset yang paling mereka incar",
              terima: ["rekam medis", "data pasien"],
              opsi: ["Rekam medis", "Logo rumah sakit", "Menu kantin"],
            },
          ],
          "Threat utama: {0}. Aset incaran: {1}.",
          [
            "Dari catatan kejadian, yang bermotif uang dan mengunci data adalah ransomware.",
            "Aset yang dikunci untuk tebusan di rumah sakit adalah rekam medis.",
          ],
          "Profil threat yang baik menyebut pelaku, motif, teknik, dan aset incaran dalam satu napas.",
          "Profil threat terkirim ke direksi: ransomware mengincar rekam medis, backup offline jadi prioritas."
        ),
      ],
      "Threat adalah pihak atau peristiwa yang memanfaatkan kelemahan. Motifnya menentukan teknik dan kontrol yang perlu disiapkan.",
      [
        "Threat berbeda dari vulnerability: pelaku vs kelemahan",
        "Motif menentukan teknik serangan yang diantisipasi",
        "Threat mencakup kriminal, orang dalam, dan bencana",
      ]
    ),
    // Vulnerability
    sesi(
      "Kamera CCTV jadi pintu masuk",
      "Kamu memeriksa keamanan gudang distributor di Cikarang. Kamera CCTV dan mesin absensi masih memakai password bawaan pabrik dan satu jaringan dengan komputer kasir.",
      "Kamu bisa mengidentifikasi vulnerability dari konfigurasi dan menutupnya dengan urutan yang benar.",
      [
        tandai(
          "Tandai kelemahannya",
          "Tandai baris yang merupakan vulnerability (kelemahan yang bisa dimanfaatkan), bukan sekadar fakta operasional.",
          ["Temuan", "Keterangan"],
          [
            ["Kamera CCTV password admin/admin", "bawaan pabrik"],
            ["Komputer kasir memakai Windows terpatch", "update otomatis aktif"],
            ["CCTV, absensi, dan kasir satu jaringan tanpa pemisah", "semua bisa saling menjangkau"],
            ["Gudang buka 06.00-22.00", "jam operasional"],
            ["Akun mantan staf gudang masih aktif", "keluar 3 bulan lalu"],
          ],
          [0, 2, 4],
          [
            "Vulnerability bisa berupa konfigurasi, kredensial, dan proses, bukan hanya bug kode.",
            "Password bawaan, jaringan tanpa segmentasi, dan akun mantan karyawan adalah kelemahan. Dua baris lain bukan.",
          ],
          "Tiga kelemahan itu berantai: masuk lewat kamera, bergerak bebas di jaringan, atau login memakai akun lama.",
          "3 vulnerability ditandai untuk ditutup minggu ini."
        ),
        urut(
          "Tutup kelemahan dengan urutan aman",
          "Susun urutan perbaikan yang tidak melumpuhkan operasional gudang.",
          [
            "Ganti password bawaan semua kamera dan mesin absensi",
            "Nonaktifkan akun mantan staf dan tinjau akun aktif lain",
            "Pisahkan jaringan CCTV/absensi dari jaringan kasir",
            "Verifikasi kasir tetap jalan dan kamera tidak lagi bisa menjangkau kasir",
          ],
          [
            "Yang paling mudah dieksploitasi ditutup paling dulu.",
            "Kredensial dulu, akun lama, lalu segmentasi, terakhir verifikasi.",
          ],
          "Urutan perbaikan menutup yang termudah dieksploitasi dulu, lalu memutus jalur gerak penyerang, dan selalu diakhiri verifikasi.",
          "Password bawaan diganti, akun lama mati, jaringan terpisah, kasir terverifikasi normal."
        ),
        pilih(
          "Tantangan: anggaran hanya cukup satu",
          "Bulan ini anggaran hanya cukup untuk satu pekerjaan besar. Mana yang memberi penurunan risiko terbesar?",
          [
            [
              "Segmentasi jaringan agar perangkat IoT tidak bisa menjangkau kasir dan server",
              true,
              "Segmentasi memutus rantai serangan: kompromi satu kamera berhenti di segmennya.",
            ],
            [
              "Ganti semua kamera dengan model terbaru",
              false,
              "Kamera baru dengan password bawaan dan jaringan yang sama tetap menjadi pintu masuk yang sama.",
            ],
            [
              "Pasang layar monitoring besar di ruang satpam",
              false,
              "Layar tidak menutup kelemahan apa pun. Kelemahannya ada di kredensial dan jaringan.",
            ],
          ],
          [
            "Pilih yang memutus jalur dari titik lemah ke aset berharga.",
            "Segmentasi membatasi dampak kompromi perangkat mana pun.",
          ],
          "Menutup kelemahan termudah dan memutus jalur gerak memberi hasil lebih besar daripada mengganti perangkat.",
          "Segmentasi disetujui: VLAN IoT terpisah dari kasir dan server."
        ),
      ],
      "Vulnerability di gudang ini bukan bug kode, melainkan kredensial bawaan, akun lama, dan jaringan tanpa pemisah.",
      [
        "Kelemahan bersumber dari kode, konfigurasi, proses, dan manusia",
        "Kelemahan mudah yang diketahui ditutup paling dulu",
        "Segmentasi membatasi rantai kompromi",
      ]
    ),
    // Risk
    sesi(
      "Dua server, celah sama, risiko beda",
      "Kamu analis keamanan e-commerce di Jakarta. Pemindaian menemukan celah yang sama di server pembayaran yang menghadap internet dan di komputer lab terisolasi tanpa data penting.",
      "Kamu bisa memprioritaskan perbaikan berdasarkan risiko, bukan hanya skor keparahan teknis.",
      [
        tandai(
          "Baca hasil pemindaian",
          "Tandai baris yang membuat risiko server pembayaran jauh lebih tinggi daripada komputer lab.",
          ["Faktor", "Server pembayaran", "Komputer lab"],
          [
            ["Paparan", "menghadap internet", "terisolasi"],
            ["Data", "transaksi dan data pelanggan", "tidak ada data penting"],
            ["Skor CVSS celah", "8.1", "8.1"],
            ["Exploit publik tersedia", "ya, aktif dipakai", "ya, aktif dipakai"],
            ["Sistem operasi", "Linux", "Linux"],
          ],
          [0, 1],
          [
            "Risiko adalah peluang dikali dampak dalam konteksmu. Skor yang sama tidak berarti risiko sama.",
            "Paparan internet dan data transaksi adalah pembedanya. CVSS, exploit, dan OS keduanya sama.",
          ],
          "Konteks mengubah prioritas: paparan dan dampak membuat celah yang sama jauh lebih berisiko di server pembayaran.",
          "Faktor pembeda risiko ditandai: paparan internet dan data transaksi."
        ),
        pilih(
          "Tentukan urutan tambal",
          "Tim hanya bisa menambal satu sistem malam ini. Keputusanmu?",
          [
            [
              "Tambal server pembayaran dulu, lab menyusul jadwal berikutnya",
              true,
              "Server pembayaran ditambal malam ini. Risiko terbesar turun paling cepat.",
            ],
            [
              "Tambal komputer lab dulu karena lebih mudah dan cepat selesai",
              false,
              "Mudah bukan berarti penting. Selama lab ditambal, server pembayaran tetap terbuka untuk exploit aktif.",
            ],
            [
              "Tunda keduanya sampai ada anggaran besar",
              false,
              "Exploit-nya sudah aktif dipakai. Menunda berarti menerima risiko kebocoran data pelanggan secara sadar tanpa alasan.",
            ],
          ],
          [
            "Urutkan dari risiko tertinggi, bukan dari yang paling mudah.",
            "Peluang eksploitasi dan dampak server pembayaran jauh lebih besar.",
          ],
          "Prioritas perbaikan mengikuti risiko: peluang, dampak, dan paparan, bukan kemudahan.",
          "Server pembayaran tertambal malam ini, lab masuk jadwal minggu depan dengan catatan risiko diterima sementara."
        ),
        isi(
          "Tantangan: hitung skor risiko sederhana",
          "Model sederhana timmu: skor risiko = peluang (1-5) x dampak (1-5). Server pembayaran: peluang 4, dampak 5. Komputer lab: peluang 1, dampak 2. Isi skornya.",
          [
            { label: "Skor risiko server pembayaran", terima: ["20"], placeholder: "angka" },
            { label: "Skor risiko komputer lab", terima: ["2"], placeholder: "angka" },
          ],
          "Server pembayaran: {0}. Komputer lab: {1}. Urutan tambal mengikuti skor tertinggi.",
          [
            "Kalikan peluang dengan dampak untuk tiap sistem.",
            "4 x 5 = 20 untuk server pembayaran, 1 x 2 = 2 untuk lab.",
          ],
          "Angka sederhana ini membuat diskusi prioritas dengan manajemen jauh lebih mudah daripada skor teknis semata.",
          "Skor risiko tercatat: pembayaran 20, lab 2. Prioritas disepakati manajemen."
        ),
      ],
      "Risk menggabungkan peluang dan dampak dalam konteks organisasi. Celah yang sama bisa berbeda prioritasnya secara drastis.",
      [
        "Risiko sama dengan peluang dikali dampak",
        "Konteks bisnis mengubah prioritas celah yang sama",
        "Risiko yang diterima dicatat beserta alasannya",
      ]
    ),
    // Attack Surface
    sesi(
      "Toko online dengan pintu tersembunyi",
      "UMKM e-commerce di Bandung merasa hanya punya satu website toko. Kamu diminta memetakan apa saja yang sebenarnya terlihat dari internet.",
      "Kamu bisa menemukan permukaan serangan tersembunyi dan menutup yang tidak dibutuhkan.",
      [
        tandai(
          "Petakan yang terlihat dari internet",
          "Tandai baris yang merupakan titik masuk tambahan di luar website toko utama.",
          ["Temuan", "Keterangan"],
          [
            ["toko.contoh.id", "website utama, terawat"],
            ["admin-lama.contoh.id", "panel admin versi lama, lupa dimatikan"],
            ["Port database 3306 terbuka ke internet", "untuk kemudahan developer"],
            ["Akun mantan admin marketplace masih aktif", "keluar tahun lalu"],
            ["Instagram toko", "akun resmi, 2FA aktif"],
          ],
          [1, 2, 3],
          [
            "Attack surface mencakup subdomain lama, port terbuka, dan akun lama, bukan hanya website utama.",
            "Panel admin lama, port database publik, dan akun mantan admin adalah tiga pintu tambahan.",
          ],
          "Permukaan serangan bertambah diam-diam lewat layanan dan akun yang dilupakan pemiliknya.",
          "3 titik masuk tersembunyi ditandai untuk ditutup."
        ),
        pilih(
          "Tutup pintu database",
          "Developer keberatan port database ditutup karena terbiasa mengakses dari rumah. Solusi yang benar?",
          [
            [
              "Tutup port publik, developer mengakses lewat VPN atau jaringan privat",
              true,
              "Database tidak lagi terlihat dari internet, developer tetap bisa bekerja lewat VPN.",
            ],
            [
              "Biarkan terbuka tetapi ganti port-nya ke angka acak",
              false,
              "Port acak tetap ditemukan pemindaian. Itu menyembunyikan, bukan mengamankan.",
            ],
            [
              "Biarkan terbuka, password database sudah kuat",
              false,
              "Password kuat tidak menghentikan serangan brute force dan celah database yang belum ditambal.",
            ],
          ],
          [
            "Database tidak pernah perlu bisa dijangkau seluruh internet.",
            "Akses jarak jauh yang aman memakai VPN, bukan port publik.",
          ],
          "Mengecilkan permukaan serangan berarti menutup yang tidak perlu terbuka dan memberi jalur aman untuk yang memang butuh akses.",
          "Port 3306 tertutup dari internet, akses developer pindah ke VPN."
        ),
        urut(
          "Tantangan: kecilkan permukaan secara berkala",
          "Susun urutan program pengecilan attack surface untuk toko ini.",
          [
            "Petakan domain, subdomain, port, dan akun yang terlihat dari luar",
            "Tutup layanan dan akun yang tidak lagi dibutuhkan",
            "Perkeras yang memang harus terbuka dengan patch dan MFA",
            "Jadwalkan pemetaan ulang tiap kuartal",
          ],
          [
            "Kamu tidak bisa menutup yang belum dipetakan.",
            "Petakan, tutup yang tidak perlu, perkeras sisanya, ulangi berkala.",
          ],
          "Attack surface dikelola sebagai proses berkala karena ia selalu bertambah diam-diam.",
          "Permukaan serangan toko menyusut dari 5 titik menjadi 2 yang terawat, pemetaan kuartalan dijadwalkan."
        ),
      ],
      "Toko yang merasa hanya punya satu website ternyata punya tiga pintu tambahan. Mengecilkannya adalah penurunan risiko termurah.",
      [
        "Attack surface adalah semua titik masuk yang bisa diserang",
        "Ia bertambah lewat layanan dan akun lama",
        "Tutup yang tidak perlu, perkeras yang harus terbuka",
      ]
    ),
    // Defense in Depth
    sesi(
      "Phishing lolos, tapi tidak jadi bencana",
      "Di instansi pemerintah daerah, satu akun staf berhasil dipancing phishing dan password-nya dicuri. Kamu meninjau kenapa insiden itu tidak membesar.",
      "Kamu bisa menunjukkan lapisan pertahanan mana yang bekerja saat lapisan lain gagal.",
      [
        urut(
          "Urutkan jalannya serangan dan lapisan yang menahan",
          "Susun urutan kejadian dari email phishing sampai deteksi.",
          [
            "Email phishing lolos dari filter email",
            "Staf memasukkan password di halaman palsu",
            "Penyerang mencoba login, tertahan MFA",
            "Login anomali tercatat dan memicu alert monitoring",
            "Tim IT memaksa reset password dan mencabut sesi",
          ],
          [
            "Filter gagal lebih dulu, lalu manusia tertipu, lalu lapisan berikutnya bekerja.",
            "MFA menahan login sebelum monitoring dan respons menutup insiden.",
          ],
          "Setiap lapisan tidak harus sempurna. MFA, monitoring, dan respons membuat satu kegagalan manusia tidak menjadi bencana.",
          "Linimasa insiden tersusun: dua lapisan gagal, tiga lapisan berikutnya menahan."
        ),
        pilih(
          "Lapisan mana yang paling menentukan",
          "Direksi bertanya lapisan apa yang menyelamatkan instansi. Jawaban paling tepat?",
          [
            [
              "MFA, karena password curian saja tidak cukup untuk masuk",
              true,
              "Benar. MFA adalah lapisan yang langsung mematahkan penggunaan password curian.",
            ],
            [
              "Antivirus di komputer staf",
              false,
              "Antivirus tidak relevan untuk login dari jauh memakai password yang sah.",
            ],
            [
              "Backup data instansi",
              false,
              "Backup berperan saat pemulihan, bukan menahan login penyerang.",
            ],
          ],
          [
            "Pikirkan apa yang dimiliki penyerang: password yang benar.",
            "Yang membuat password benar tidak cukup adalah faktor kedua.",
          ],
          "Defense in depth bekerja karena lapisan berikutnya menutup kelemahan lapisan sebelumnya.",
          "Laporan ke direksi: MFA menahan login, monitoring mendeteksi, respons menutup insiden di hari yang sama."
        ),
        tandai(
          "Tantangan: temukan titik kegagalan tunggal",
          "Tandai baris yang menunjukkan satu lapisan berdiri sendiri tanpa penopang.",
          ["Area", "Keadaan"],
          [
            ["Akun admin server", "password saja, tanpa MFA"],
            ["Email", "filter plus pelatihan phishing berkala"],
            ["Backup", "hanya di server yang sama, belum pernah diuji"],
            ["Jaringan", "tamu, staf, dan server terpisah"],
            ["Monitoring", "alert login anomali aktif"],
          ],
          [0, 2],
          [
            "Cari yang hanya mengandalkan satu kontrol tanpa cadangan atau pengujian.",
            "Admin tanpa MFA dan backup tak teruji di server yang sama adalah titik kegagalan tunggal.",
          ],
          "Lapisan tunggal adalah undangan bencana: satu kegagalan langsung tembus ke aset.",
          "2 titik kegagalan tunggal ditandai: MFA admin dan backup offline teruji masuk rencana."
        ),
      ],
      "Satu akun terphishing tidak menjadi bencana karena MFA, segmentasi, monitoring, dan respons bekerja berlapis.",
      [
        "Tidak ada kontrol tunggal yang sempurna",
        "Lapisan yang baik membuat serangan mahal dan terlihat",
        "Kegagalan satu lapisan tidak boleh berarti bencana",
      ]
    ),
    // Least Privilege
    sesi(
      "Akun perawat bisa membuka modul keuangan",
      "Di rumah sakit di Yogyakarta, akun perawat ternyata bisa membuka modul keuangan dan mengubah tagihan karena dulu diberi akses luas agar praktis. Kamu diminta merapikannya.",
      "Kamu bisa menerapkan hak akses seminimal mungkin tanpa menghambat pekerjaan.",
      [
        tandai(
          "Temukan hak yang berlebihan",
          "Tandai baris hak akses yang melebihi kebutuhan pekerjaan pemiliknya.",
          ["Akun", "Hak yang dimiliki", "Pekerjaan"],
          [
            ["perawat-ani", "modul keperawatan + keuangan + ubah tagihan", "perawat bangsal"],
            ["kasir-budi", "modul kasir, tanpa hapus transaksi", "kasir"],
            ["staf-gudang-citra", "admin penuh aplikasi stok", "staf gudang"],
            ["dokter-dedi", "rekam medis pasiennya", "dokter"],
            ["magang-eka", "admin server database", "magang 3 bulan"],
          ],
          [0, 2, 4],
          [
            "Bandingkan hak dengan pekerjaan: siapa yang bisa menyentuh hal di luar tugasnya?",
            "Perawat ke keuangan, staf gudang admin penuh, dan magang admin database adalah hak berlebihan.",
          ],
          "Hak berlebihan memperbesar dampak akun yang dicuri maupun kesalahan tidak sengaja.",
          "3 akun dengan hak berlebihan ditandai untuk dicabut sebagian."
        ),
        pilih(
          "Terapkan hak minimal untuk staf gudang",
          "Staf gudang memang perlu mengoreksi stok sesekali. Pengaturan yang benar?",
          [
            [
              "Hak koreksi stok terbatas yang tercatat, tanpa hak hapus dan tanpa admin",
              true,
              "Koreksi tetap bisa dilakukan, tercatat siapa dan kapan, dan tidak bisa menghapus riwayat.",
            ],
            [
              "Tetap admin penuh agar tidak perlu minta izin",
              false,
              "Kenyamanan sesaat dibayar risiko besar: satu akun curian bisa mengosongkan data stok.",
            ],
            [
              "Cabut semua akses aplikasi stok dari staf gudang",
              false,
              "Terlalu ketat juga salah. Least privilege berarti cukup untuk bekerja, bukan nol sama sekali.",
            ],
          ],
          [
            "Tujuannya cukup untuk pekerjaan, tidak lebih.",
            "Hak koreksi terbatas plus pencatatan adalah jalan tengah yang benar.",
          ],
          "Least privilege bukan mencabut semua, melainkan memberi seminimal yang terbukti dibutuhkan.",
          "Hak staf gudang kini koreksi terbatas tercatat, admin penuh dicabut."
        ),
        urut(
          "Tantangan: rapikan hak akses menyeluruh",
          "Susun urutan program perapian hak akses rumah sakit.",
          [
            "Daftar semua akun beserta hak istimewanya",
            "Cabut hak yang tidak sesuai pekerjaan pemiliknya",
            "Pisahkan akun harian dari akun admin untuk tim IT",
            "Tinjau hak tiap kuartal dan setiap ada karyawan keluar",
          ],
          [
            "Kamu tidak bisa mencabut yang belum didaftar.",
            "Inventaris hak, cabut yang berlebih, pisahkan akun admin, lalu tinjau berkala.",
          ],
          "Hak akses membengkak seiring waktu. Peninjauan berkala menjaga least privilege tetap nyata.",
          "Program least privilege berjalan: hak berlebih dicabut, akun admin terpisah, tinjauan kuartalan terjadwal."
        ),
      ],
      "Akun perawat yang bisa menyentuh keuangan adalah contoh klasik hak berlebihan yang menunggu disalahgunakan.",
      [
        "Hak seminimal mungkin sesuai kebutuhan",
        "Batasi juga durasinya, bukan hanya besarnya",
        "Least privilege membatasi dampak akun curian",
      ]
    ),
    // Security Control
    sesi(
      "Firewall mahal, tapi buta",
      "Perusahaan manufaktur di Tangerang memasang firewall mahal, tetapi tidak punya log, tidak ada monitoring, dan backup belum pernah diuji. Kamu diminta menilai kontrolnya.",
      "Kamu bisa membedakan fungsi kontrol preventif, detektif, dan korektif, lalu mengisi yang kosong.",
      [
        tandai(
          "Kelompokkan fungsi kontrol",
          "Tandai baris yang merupakan kontrol DETEKTIF (menemukan insiden yang sedang atau sudah terjadi).",
          ["Kontrol", "Cara kerja"],
          [
            ["Firewall", "memblokir lalu lintas berbahaya"],
            ["Alert login anomali", "memberi tahu login mencurigakan"],
            ["Backup offline", "memulihkan data setelah insiden"],
            ["Audit log akses database", "mencatat siapa mengakses apa"],
            ["MFA", "mencegah login dengan password curian"],
          ],
          [1, 3],
          [
            "Detektif berarti menemukan dan memberi tahu, bukan mencegah atau memulihkan.",
            "Alert login anomali dan audit log adalah detektif. Firewall dan MFA preventif, backup korektif.",
          ],
          "Tanpa fungsi detektif, insiden bisa berjalan berbulan-bulan tanpa ada yang tahu.",
          "Kontrol detektif terpetakan: alert dan audit log. Perusahaan ternyata belum punya keduanya yang aktif."
        ),
        pilih(
          "Isi fungsi yang kosong",
          "Anggaran kuartal ini cukup untuk satu peningkatan. Perusahaan sudah kuat di pencegahan. Pilihan terbaik?",
          [
            [
              "Aktifkan logging terpusat dan alert untuk kejadian penting",
              true,
              "Kini insiden yang lolos dari pencegahan akan terlihat dan bisa direspons.",
            ],
            [
              "Beli firewall kedua yang lebih mahal",
              false,
              "Menambah pencegahan yang sudah kuat tidak mengisi kekosongan deteksi dan pemulihan.",
            ],
            [
              "Cetak kebijakan keamanan dan tempel di dinding",
              false,
              "Kebijakan di dinding tanpa deteksi dan pemulihan yang berjalan hanya jadi dekorasi.",
            ],
          ],
          [
            "Fungsi mana yang kosong: mencegah, mendeteksi, atau mengoreksi?",
            "Pencegahan sudah kuat. Yang kosong adalah deteksi dan koreksi, deteksi didahulukan agar insiden terlihat.",
          ],
          "Kontrol dipilih dari risiko dan fungsi yang kosong, bukan dari katalog produk.",
          "Logging terpusat dan alert aktif. Uji backup dijadwalkan kuartal berikutnya."
        ),
        isi(
          "Tantangan: lengkapi tiga fungsi untuk risiko password curian",
          "Untuk risiko password karyawan dicuri, isi kontrol tiap fungsi.",
          [
            {
              label: "Preventif",
              terima: ["mfa"],
              opsi: ["MFA", "Backup", "Alert login"],
            },
            {
              label: "Detektif",
              terima: ["alert login anomali", "alert login"],
              opsi: ["Alert login anomali", "MFA", "Reset password"],
            },
            {
              label: "Korektif",
              terima: ["reset password dan cabut sesi", "reset password"],
              opsi: ["Reset password dan cabut sesi", "Firewall", "Pelatihan"],
            },
          ],
          "Password curian: cegah dengan {0}, deteksi lewat {1}, pulihkan dengan {2}.",
          [
            "Cegah sebelum terjadi, deteksi saat terjadi, koreksi setelahnya.",
            "MFA mencegah, alert mendeteksi, reset dan cabut sesi memulihkan.",
          ],
          "Satu risiko yang matang ditangani tiga fungsi kontrol yang saling melengkapi.",
          "Rencana kontrol password curian lengkap: MFA, alert login anomali, prosedur reset dan cabut sesi."
        ),
      ],
      "Firewall adalah kontrol preventif. Tanpa deteksi dan koreksi, perusahaan buta dan tidak bisa pulih.",
      [
        "Kontrol bisa teknis, administratif, dan fisik",
        "Fungsinya mencegah, mendeteksi, dan mengoreksi",
        "Kontrol dipilih dari risiko, bukan katalog produk",
      ]
    ),
  ],
  2: [
    // OSI Model
    sesi(
      "Website kantor tidak bisa dibuka",
      "Kamu teknisi jaringan di kantor konsultan di Jakarta. Semua staf mengeluh website internal tidak bisa dibuka, padahal kemarin normal.",
      "Kamu bisa troubleshooting berurutan memakai peta lapis OSI, bukan menebak-nebak.",
      [
        urut(
          "Periksa dari lapis bawah ke atas",
          "Susun urutan pemeriksaan yang benar memakai peta OSI.",
          [
            "Cek kabel dan lampu switch menyala (lapis 1-2)",
            "Cek alamat IP dan gateway benar (lapis 3)",
            "Cek port 443 server bisa dijangkau (lapis 4)",
            "Cek sertifikat dan aplikasi web (lapis 7)",
          ],
          [
            "Masalah lapis bawah membuat pemeriksaan lapis atas sia-sia.",
            "Fisik dan data link dulu, lalu IP, lalu port, terakhir aplikasi.",
          ],
          "Troubleshooting berurutan dari lapis bawah menghemat waktu dan mencegah utak-atik aplikasi untuk masalah gateway.",
          "Pemeriksaan berurutan menemukan gateway salah ketik di lapis 3. Website pulih."
        ),
        tandai(
          "Petakan kontrol ke lapisnya",
          "Tandai baris yang bekerja di lapis 3 (network) atau di bawahnya.",
          ["Kontrol", "Lapis kerja"],
          [
            ["Segmentasi VLAN", "lapis 2 data link"],
            ["Aturan firewall berdasarkan IP", "lapis 3 network"],
            ["Enkripsi TLS", "sekitar lapis 7 aplikasi"],
            ["Filter kata sandi lemah", "lapis 7 aplikasi"],
            ["Kabel dan switch fisik", "lapis 1 fisik"],
          ],
          [0, 1, 4],
          [
            "VLAN di data link, IP di network, kabel di fisik. TLS dan password di aplikasi.",
            "Tiga baris pertama dari bawah: VLAN, firewall IP, dan fisik.",
          ],
          "Kontrol keamanan juga berlapis. Mengetahui lapisnya membantu menempatkan pertahanan yang tepat.",
          "Peta kontrol per lapis selesai: 3 kontrol lapis bawah ditandai."
        ),
        pilih(
          "Tantangan: satu ruangan kehilangan koneksi",
          "Semua komputer di satu ruangan mati koneksinya dan lampu switch padam total. Langkah pertamamu?",
          [
            [
              "Periksa daya dan switch ruangan itu (lapis 1-2)",
              true,
              "Switch yang mati memutus segmen lokal. Daya diperiksa dan koneksi pulih.",
            ],
            [
              "Periksa browser dan sertifikat tiap komputer",
              false,
              "Aplikasi tidak akan jalan bila segmen lokalnya mati. Itu memeriksa lapis 7 untuk masalah lapis 1.",
            ],
            [
              "Ganti nomor port aplikasi",
              false,
              "Port adalah lapis 4. Masalahnya jelas di perangkat fisik yang padam.",
            ],
          ],
          [
            "Gejala fisik yang jelas menunjuk lapis paling bawah.",
            "Switch padam adalah masalah lapis 1 dan 2.",
          ],
          "Peta OSI membuatmu mulai dari lapis yang paling mungkin, bukan yang paling familiar.",
          "Switch ruangan diganti adaptornya, seluruh ruangan kembali online."
        ),
      ],
      "OSI adalah peta untuk menentukan di lapis mana masalah atau serangan terjadi.",
      [
        "OSI adalah model referensi, bukan protokol",
        "Troubleshooting berurutan dari lapis bawah",
        "Kontrol keamanan bekerja per lapis",
      ]
    ),
    // IP Address
    sesi(
      "Alamat siapa yang dilihat server",
      "Kantor kecil di Yogyakarta memakai jaringan 192.168.1.0/24. Laptop staf 192.168.1.23 membuka website, printer di 192.168.1.50, gateway 192.168.1.1.",
      "Kamu bisa membedakan alamat privat dan publik serta peran NAT dan gateway.",
      [
        isi(
          "Kenali alamat di jaringan kantor",
          "Isi alamat yang benar dari keterangan di atas.",
          [
            { label: "Alamat gateway", terima: ["192.168.1.1"], placeholder: "192.168.x.x" },
            { label: "Alamat printer", terima: ["192.168.1.50"], placeholder: "192.168.x.x" },
          ],
          "Paket ke internet: laptop 192.168.1.23 -> gateway {0}. Cetak dokumen: laptop -> printer {1} langsung satu subnet.",
          [
            "Gateway adalah pintu keluar ke jaringan lain, biasanya .1 di jaringan kecil.",
            "Printer disebut di keterangan: 192.168.1.50. Gateway 192.168.1.1.",
          ],
          "Tujuan satu subnet dikirim langsung lewat switch, tujuan luar subnet diserahkan ke gateway.",
          "Peta alamat kantor tercatat: gateway .1, printer .50, laptop .23."
        ),
        pilih(
          "Apa yang dilihat server website",
          "Laptop 192.168.1.23 membuka website di internet. Alamat apa yang dilihat server website?",
          [
            [
              "IP publik router kantor, karena NAT menerjemahkan alamat privat",
              true,
              "Benar. Alamat privat tidak bisa dirutekan di internet, NAT menerjemahkannya.",
            ],
            [
              "192.168.1.23 persis seperti di laptop",
              false,
              "Alamat privat 192.168.x.x dipakai jutaan jaringan. Server internet tidak bisa membalas ke alamat itu.",
            ],
            [
              "MAC address laptop",
              false,
              "MAC hanya berlaku di segmen lokal dan tidak melewati router.",
            ],
          ],
          [
            "Alamat privat tidak berlaku di internet publik.",
            "Router menerjemahkan alamat privat menjadi IP publik lewat NAT.",
          ],
          "NAT membuat banyak perangkat privat berbagi satu IP publik dan menyembunyikan alamat internal.",
          "Server website mencatat IP publik kantor, bukan alamat laptop staf."
        ),
        term(
          "Tantangan: periksa alamat laptopmu",
          "Di terminal simulasi laptop Linux staf, jalankan perintah untuk melihat alamat IP perangkat ini.",
          "staf@laptop:~$ (perintah untuk melihat alamat IP)",
          ["^ip\\s+(addr|a|address)\\b", "^ifconfig\\b", "^hostname\\s+-I"],
          [
            "Di Linux modern perintahnya diawali ip.",
            "Coba: ip addr",
          ],
          "ip addr menampilkan alamat tiap antarmuka, termasuk alamat privat yang diberikan DHCP.",
          "2: wlan0: inet 192.168.1.23/24 brd 192.168.1.255 scope global dynamic wlan0",
          [
            ["^ping", "Ping menguji koneksi, bukan menampilkan alamat perangkat ini."],
            ["^ipconfig", "ipconfig adalah perintah Windows. Laptop ini Linux."],
          ]
        ),
      ],
      "IP adalah alamat logis untuk routing. Privat untuk lokal, publik untuk internet, dan bukan bukti identitas.",
      [
        "Satu subnet dikirim langsung, luar subnet lewat gateway",
        "NAT menerjemahkan privat menjadi publik",
        "IP bisa berubah dan dipalsukan, jangan jadikan dasar kepercayaan",
      ]
    ),
    // MAC Address
    sesi(
      "Lalu lintas kafe dibelokkan",
      "Kamu membantu pemilik kafe di Bandung. Seorang pelanggan mengeluh laptopnya tiba-tiba mengirim semua lalu lintas lewat laptop orang lain sebelum ke router.",
      "Kamu bisa mengenali ARP spoofing dan memilih perlindungan yang realistis untuk Wi-Fi publik.",
      [
        term(
          "Periksa tabel ARP laptop korban",
          "Jalankan perintah untuk melihat pemetaan IP ke MAC yang dipercaya laptop korban saat ini.",
          "korban@laptop:~$ (perintah melihat tabel ARP)",
          ["^arp\\s+-a\\b", "^ip\\s+neigh"],
          [
            "Perintah klasiknya tiga huruf: arp.",
            "Coba: arp -a",
          ],
          "Tabel ARP menunjukkan MAC mana yang dianggap pemilik IP gateway. Di sinilah pemalsuan terlihat.",
          "? (192.168.0.1) at 8c:3b:ad:11:22:33 [ether] on wlan0\n? (192.168.0.45) at 8c:3b:ad:11:22:33 [ether] on wlan0",
          [["^ping", "Ping tidak menampilkan pemetaan IP ke MAC."]]
        ),
        tandai(
          "Temukan buktinya",
          "Dari hasil di atas, tandai baris yang membuktikan ARP spoofing sedang terjadi.",
          ["Baris", "Isi"],
          [
            ["Gateway 192.168.0.1", "MAC 8c:3b:ad:11:22:33"],
            ["Laptop pelanggan lain 192.168.0.45", "MAC 8c:3b:ad:11:22:33, sama dengan gateway"],
            ["Laptop korban 192.168.0.60", "MAC sendiri normal"],
            ["Printer kafe 192.168.0.70", "MAC berbeda, normal"],
          ],
          [1],
          [
            "Dua IP berbeda tidak mungkin punya MAC yang sama secara sah di segmen yang sama.",
            "Gateway dan laptop pelanggan lain berbagi MAC yang sama: laptop itu mengaku sebagai gateway.",
          ],
          "ARP tidak punya autentikasi, sehingga siapa pun di segmen lokal bisa mengaku sebagai gateway.",
          "Bukti ditandai: satu MAC mengaku sebagai gateway dan laptop pelanggan sekaligus."
        ),
        pilih(
          "Tantangan: lindungi pelanggan kafe",
          "Pemilik kafe bertanya cara melindungi pelanggan. Saran yang benar?",
          [
            [
              "Aktifkan isolasi klien di access point agar pelanggan tidak bisa saling menjangkau, dan sarankan HTTPS/VPN",
              true,
              "Isolasi klien memutus jalur ARP spoofing antar-pelanggan. HTTPS tetap melindungi isi lalu lintas.",
            ],
            [
              "Aktifkan filter MAC, hanya MAC terdaftar yang boleh terhubung",
              false,
              "MAC bisa diubah dalam hitungan detik dan ponsel memakai MAC acak. Filter MAC bukan kontrol yang kuat.",
            ],
            [
              "Ganti nama Wi-Fi kafe setiap hari",
              false,
              "Nama jaringan tidak berhubungan dengan pemalsuan ARP di segmen lokal.",
            ],
          ],
          [
            "Serangan terjadi antar-perangkat di segmen yang sama.",
            "Isolasi klien membuat tiap pelanggan hanya bisa menjangkau gateway.",
          ],
          "Di Wi-Fi publik, isolasi klien dan enkripsi ujung-ke-ujung adalah perlindungan yang realistis.",
          "Isolasi klien aktif di access point kafe, ARP spoofing antar-pelanggan tidak lagi bisa jalan."
        ),
      ],
      "MAC dipakai switch di segmen lokal, dan ARP yang tanpa autentikasi membuka ARP spoofing.",
      [
        "MAC bisa diubah, bukan bukti identitas",
        "ARP spoofing bekerja di segmen lokal",
        "Isolasi klien dan HTTPS melindungi Wi-Fi publik",
      ]
    ),
    // Subnet
    sesi(
      "Membagi jaringan klinik",
      "Klinik pratama di Depok punya jaringan 192.168.10.0/24 untuk semua: staf, pasien, dan server rekam medis bercampur. Kamu diminta membaginya.",
      "Kamu bisa menghitung kapasitas subnet dan merancang pembagian segmen yang aman.",
      [
        isi(
          "Hitung kapasitas subnet",
          "Isi jumlah alamat host yang bisa dipakai perangkat.",
          [
            { label: "Host pada /24", terima: ["254"], placeholder: "angka" },
            { label: "Host pada /26", terima: ["62"], placeholder: "angka" },
          ],
          "/24 menampung {0} host, /26 menampung {1} host. Cukup untuk segmen staf dan pasien terpisah.",
          [
            "Host = 2 pangkat bit host dikurangi 2 (alamat jaringan dan broadcast).",
            "/24: 2^8-2 = 254. /26: 2^6-2 = 62.",
          ],
          "Notasi /24 berarti 24 bit jaringan dan 8 bit host. Makin besar angka slash, makin kecil segmennya.",
          "Kapasitas terhitung: /24 = 254 host, /26 = 62 host."
        ),
        pilih(
          "Rancang pembagian segmen klinik",
          "Rancangan mana yang paling aman untuk klinik ini?",
          [
            [
              "Staf, pasien (Wi-Fi tamu), dan server rekam medis di subnet terpisah, tamu tidak bisa menjangkau server",
              true,
              "Kompromi di Wi-Fi pasien berhenti di segmennya dan tidak bisa menyentuh rekam medis.",
            ],
            [
              "Semua tetap satu subnet besar agar mudah dikelola",
              false,
              "Satu subnet berarti ponsel pasien bisa memindai dan menyerang server rekam medis secara langsung.",
            ],
            [
              "Server rekam medis diberi IP publik agar mudah diakses",
              false,
              "Itu membuka data pasien ke seluruh internet. Kebalikan dari yang dibutuhkan.",
            ],
          ],
          [
            "Pisahkan berdasarkan kepercayaan: tamu paling tidak dipercaya.",
            "Segmentasi membuat kompromi satu segmen tidak bebas merembet.",
          ],
          "Subnet yang rapi adalah fondasi segmentasi keamanan.",
          "Klinik kini punya 3 segmen: staf, tamu, dan server. Tamu terisolasi dari rekam medis."
        ),
        isi(
          "Tantangan: tentukan alamat jaringan",
          "Laptop staf beralamat 192.168.10.77/26. Berapa alamat jaringan subnetnya dan alamat broadcast-nya?",
          [
            { label: "Alamat jaringan", terima: ["192.168.10.64"], placeholder: "192.168.10.x" },
            { label: "Alamat broadcast", terima: ["192.168.10.127"], placeholder: "192.168.10.x" },
          ],
          "Subnet staf: {0}/26 sampai broadcast {1}. Host yang bisa dipakai .65 sampai .126.",
          [
            "/26 membagi oktet terakhir menjadi blok 64: 0, 64, 128, 192.",
            "77 berada di blok 64-127, jadi jaringan .64 dan broadcast .127.",
          ],
          "Menentukan blok subnet adalah keterampilan dasar membaca peta jaringan dan aturan firewall.",
          "Subnet staf terpetakan: 192.168.10.64/26, broadcast .127."
        ),
      ],
      "Subnet menentukan mana yang lokal dan mana yang lewat router, sekaligus fondasi segmentasi.",
      [
        "/24 = 254 host, /26 = 62 host, /30 = 2 host",
        "Pisahkan tamu, staf, server, dan IoT",
        "Alamat jaringan dan broadcast tidak dipakai perangkat",
      ]
    ),
    // Router
    sesi(
      "Router kantor jadi sasaran",
      "Router kantor cabang logistik di Semarang masih memakai password admin bawaan dan panel administrasinya bisa dibuka dari internet. Kamu ditugaskan memperkerasnya.",
      "Kamu bisa mengidentifikasi risiko router dan menerapkan pengerasan dasar.",
      [
        tandai(
          "Temukan risiko di konfigurasi router",
          "Tandai baris konfigurasi yang berbahaya.",
          ["Pengaturan", "Nilai"],
          [
            ["Password admin", "admin (bawaan pabrik)"],
            ["Panel admin dari internet (WAN)", "aktif, port 8080"],
            ["Firmware", "versi terbaru, update otomatis"],
            ["UPnP", "aktif, perangkat bisa membuka port sendiri"],
            ["Wi-Fi WPA3", "aktif, password kuat"],
          ],
          [0, 1, 3],
          [
            "Cari yang membuka kendali router ke pihak yang tidak berhak.",
            "Password bawaan, panel admin dari internet, dan UPnP adalah tiga risiko. Firmware dan WPA3 sudah benar.",
          ],
          "Router yang diambil alih berarti seluruh lalu lintas kantor bisa dibelokkan dan disadap metadatanya.",
          "3 risiko router ditandai untuk ditutup hari ini."
        ),
        urut(
          "Perkeras router dengan urutan aman",
          "Susun urutan pengerasan yang tidak mengunci dirimu sendiri dari router.",
          [
            "Ganti password admin dengan yang kuat dan unik",
            "Matikan akses panel admin dari internet (WAN)",
            "Matikan UPnP dan periksa port yang sudah terlanjur terbuka",
            "Uji koneksi kantor dan catat konfigurasi akhir",
          ],
          [
            "Amankan kredensial dulu sebelum menutup jalur akses.",
            "Password, tutup WAN, matikan UPnP, lalu verifikasi.",
          ],
          "Urutan yang salah bisa mengunci admin dari perangkatnya sendiri. Kredensial dulu, baru penutupan akses.",
          "Router terperkeras: password kuat, panel WAN mati, UPnP mati, koneksi terverifikasi."
        ),
        pilih(
          "Tantangan: cabang butuh akses jarak jauh",
          "Tim IT pusat perlu mengelola router cabang dari jauh. Cara yang benar?",
          [
            [
              "Lewat VPN ke jaringan cabang, panel admin hanya bisa dibuka dari dalam",
              true,
              "Pengelolaan jarak jauh tetap jalan tanpa mengekspos panel admin ke internet.",
            ],
            [
              "Aktifkan lagi panel admin dari internet dengan port acak",
              false,
              "Port acak tetap ditemukan pemindaian dan panel admin adalah target empuk.",
            ],
            [
              "Bagikan password admin ke semua staf cabang",
              false,
              "Menyebar kredensial admin memperbesar risiko, bukan menyelesaikan kebutuhan akses.",
            ],
          ],
          [
            "Akses pengelolaan tidak pernah perlu terbuka untuk seluruh internet.",
            "VPN memberi jalur privat untuk pengelolaan jarak jauh.",
          ],
          "Router adalah gerbang jaringan. Kendalinya hanya untuk yang berhak, lewat jalur privat.",
          "VPN site-to-site aktif, router cabang dikelola dari pusat tanpa panel publik."
        ),
      ],
      "Router mengantar paket antarjaringan dan menjadi gerbang keamanan kantor cabang.",
      [
        "Ganti password bawaan router selalu",
        "Panel admin tidak dibuka ke internet",
        "UPnP dimatikan, akses jarak jauh lewat VPN",
      ]
    ),
    // Switch
    sesi(
      "Switch dan tamu tak diundang",
      "Di kantor akuntan di Surabaya, siapa pun bisa mencolokkan laptop ke port dinding ruang rapat dan langsung masuk jaringan internal. Kamu diminta menertibkannya.",
      "Kamu bisa memakai fitur switch untuk membatasi siapa yang boleh masuk jaringan kabel.",
      [
        pilih(
          "Pilih kontrol di switch",
          "Kontrol mana yang paling langsung menghentikan laptop asing masuk jaringan internal?",
          [
            [
              "Autentikasi 802.1X di port switch: perangkat harus login dulu sebelum dapat akses",
              true,
              "Port menolak perangkat yang tidak terautentikasi. Laptop asing tidak mendapat jaringan.",
            ],
            [
              "Ganti kabel jaringan dengan yang lebih panjang",
              false,
              "Panjang kabel tidak berhubungan dengan siapa yang boleh terhubung.",
            ],
            [
              "Sembunyikan nama jaringan Wi-Fi",
              false,
              "Masalahnya di port kabel, bukan Wi-Fi. Menyembunyikan SSID juga bukan kontrol keamanan.",
            ],
          ],
          [
            "Kontrol harus bekerja di titik coloknya: port switch.",
            "802.1X adalah autentikasi port untuk jaringan kabel dan Wi-Fi enterprise.",
          ],
          "Switch modern bisa menuntut autentikasi sebelum memberi akses, seperti resepsionis di tiap port.",
          "802.1X aktif di port ruang rapat, laptop asing ditolak di pintu."
        ),
        tandai(
          "Periksa pembagian VLAN switch",
          "Tandai baris yang menunjukkan segmentasi VLAN yang benar.",
          ["Port", "VLAN", "Perangkat"],
          [
            ["1-10", "VLAN 10 staf", "PC staf akuntan"],
            ["11-12", "VLAN 20 tamu", "Wi-Fi dan port ruang rapat tamu"],
            ["13", "VLAN 10 staf", "printer bersama staf"],
            ["14", "VLAN 30 server", "server file keuangan"],
            ["15", "VLAN 10 staf", "kamera CCTV parkiran"],
          ],
          [0, 1, 3],
          [
            "Segmentasi benar bila perangkat sejenis kepercayaan berkumpul dan yang sensitif terpisah.",
            "Staf, tamu, dan server terpisah adalah benar. CCTV di VLAN staf adalah campuran yang salah.",
          ],
          "VLAN memisahkan segmen di switch yang sama. CCTV seharusnya segmen sendiri, bukan bersama staf.",
          "Peta VLAN terverifikasi: staf, tamu, server terpisah. CCTV dipindah ke VLAN IoT."
        ),
        isi(
          "Tantangan: tamu tetap butuh internet",
          "Tamu ruang rapat tetap perlu internet tanpa menyentuh jaringan internal. Isi rancangannya.",
          [
            {
              label: "VLAN untuk tamu",
              terima: ["vlan 20", "20", "vlan tamu"],
              opsi: ["VLAN 20 tamu", "VLAN 10 staf", "VLAN 30 server"],
            },
            {
              label: "Akses tamu ke server file",
              terima: ["ditolak", "diblokir", "tidak boleh"],
              opsi: ["Ditolak", "Diizinkan", "Diizinkan bila minta izin lisan"],
            },
          ],
          "Tamu masuk {0}, hanya internet. Akses ke server file: {1}.",
          [
            "Tamu diberi segmen sendiri yang hanya menuju internet.",
            "VLAN 20 tamu, dan aturan antar-VLAN menolak tamu ke server.",
          ],
          "Segmentasi yang baik memberi tamu yang mereka butuhkan tanpa membuka internal.",
          "Ruang rapat kini aman: tamu dapat internet, server file tidak terjangkau."
        ),
      ],
      "Switch meneruskan frame berdasarkan MAC dan menjadi titik penegakan segmentasi serta autentikasi port.",
      [
        "802.1X menuntut autentikasi di port",
        "VLAN memisahkan segmen berdasarkan kepercayaan",
        "Perangkat IoT jangan dicampur segmen staf",
      ]
    ),
    // Port
    sesi(
      "Port apa saja yang terbuka",
      "Kamu memindai server aplikasi UMKM di Malang dari jaringan internal dengan izin pemiliknya. Hasilnya menunjukkan beberapa port terbuka.",
      "Kamu bisa membaca hasil pemindaian port dan memutuskan mana yang harus ditutup.",
      [
        tandai(
          "Baca hasil pemindaian",
          "Tandai port yang berbahaya bila terbuka, mengingat server ini hanya perlu melayani website dan SSH admin dari VPN.",
          ["Port", "Layanan", "Keterangan"],
          [
            ["22/tcp", "SSH", "admin, seharusnya hanya dari VPN"],
            ["80/tcp", "HTTP", "website, dialihkan ke HTTPS"],
            ["443/tcp", "HTTPS", "website utama"],
            ["3306/tcp", "MySQL", "database, terbuka ke semua"],
            ["23/tcp", "Telnet", "login teks polos tanpa enkripsi"],
          ],
          [3, 4],
          [
            "Database dan protokol teks polos tidak boleh terbuka lebar.",
            "MySQL terbuka ke semua dan Telnet tanpa enkripsi adalah dua yang berbahaya. SSH dibatasi VPN, web memang publik.",
          ],
          "Setiap port terbuka adalah pintu. Yang tidak perlu terbuka untuk semua harus ditutup atau dibatasi.",
          "2 port berbahaya ditandai: MySQL dan Telnet untuk ditutup."
        ),
        isi(
          "Cocokkan port dengan layanannya",
          "Isi nomor port standar untuk layanan berikut.",
          [
            { label: "HTTPS", terima: ["443"], placeholder: "angka" },
            { label: "SSH", terima: ["22"], placeholder: "angka" },
            { label: "DNS", terima: ["53"], placeholder: "angka" },
          ],
          "Aturan firewall: izinkan {0}/tcp untuk web aman, {1}/tcp hanya dari VPN, {2} untuk DNS.",
          [
            "HTTPS adalah HTTP aman di port ratusan.",
            "HTTPS 443, SSH 22, DNS 53.",
          ],
          "Menghafal port umum membuatmu cepat membaca log dan aturan firewall.",
          "Aturan firewall ditulis berdasarkan port standar yang benar."
        ),
        pilih(
          "Tantangan: SSH diserang brute force",
          "Log menunjukkan ribuan percobaan login SSH dari internet. Tindakan terbaik?",
          [
            [
              "Batasi SSH hanya dari VPN dan wajibkan kunci SSH, matikan login password",
              true,
              "Percobaan dari internet tidak lagi menjangkau SSH, dan kunci jauh lebih kuat dari password.",
            ],
            [
              "Ganti port SSH ke 2222 dan biarkan terbuka",
              false,
              "Port nonstandar mengurangi noise log, tetapi serangan yang menargetkan tetap menemukan dan mencobanya.",
            ],
            [
              "Matikan SSH selamanya, admin datang langsung ke server",
              false,
              "Terlalu ekstrem dan tidak praktis. Pembatasan sumber dan kunci sudah menjawab risikonya.",
            ],
          ],
          [
            "Kurangi siapa yang bisa menjangkau, perkuat cara loginnya.",
            "VPN plus kunci SSH adalah kombinasi standarnya.",
          ],
          "Port pengelolaan dibatasi sumbernya dan diperkuat autentikasinya.",
          "SSH kini hanya dari VPN dengan kunci. Percobaan brute force dari internet berhenti total."
        ),
      ],
      "Port adalah pintu layanan. Membuka hanya yang perlu dan membatasi yang sensitif adalah dasar pengerasan.",
      [
        "443 HTTPS, 22 SSH, 53 DNS, 3306 MySQL",
        "Database dan Telnet tidak dibuka lebar",
        "Port admin dibatasi VPN dan kunci",
      ]
    ),
    // Gateway
    sesi(
      "Gateway salah, semua berhenti",
      "Kantor distributor di Palembang tiba-tiba tidak bisa mengakses internet, tetapi printer lokal masih bisa dipakai semua komputer. Kamu teknisi yang dipanggil.",
      "Kamu bisa menyimpulkan titik masalah dari gejala dan memperbaikinya.",
      [
        pilih(
          "Simpulkan dari gejalanya",
          "Printer lokal jalan, internet mati untuk semua. Titik masalah paling mungkin?",
          [
            [
              "Gateway atau jalur keluar kantor, karena lalu lintas lokal tidak membutuhkannya",
              true,
              "Benar. Lokal jalan berarti switch dan subnet sehat. Yang gagal adalah pintu keluarnya.",
            ],
            [
              "Setiap komputer rusak bersamaan",
              false,
              "Semua komputer rusak serentak sangat tidak mungkin, apalagi printer lokal masih jalan.",
            ],
            [
              "Website yang dituju semuanya down",
              false,
              "Semua website down bersamaan bukan penjelasan. Gejalanya menunjuk jalur keluar kantor.",
            ],
          ],
          [
            "Apa yang tidak dibutuhkan lalu lintas lokal tetapi dibutuhkan internet?",
            "Gateway adalah pintu ke jaringan lain. Lokal sehat, keluar mati, berarti pintunya.",
          ],
          "Gejala yang membedakan lokal dan keluar langsung menunjuk gateway.",
          "Fokus pemeriksaan: gateway kantor dan koneksi ISP-nya."
        ),
        term(
          "Uji gateway dari laptop staf",
          "Jalankan perintah untuk menguji apakah gateway 192.168.1.1 merespons.",
          "staf@laptop:~$ (uji koneksi ke gateway 192.168.1.1)",
          ["^ping\\s+192\\.168\\.1\\.1\\b"],
          [
            "Perintah uji koneksi paling dasar: ping diikuti alamat tujuan.",
            "Coba: ping 192.168.1.1",
          ],
          "Ping ke gateway memisahkan masalah lokal dari masalah jalur keluar.",
          "PING 192.168.1.1: 4 packets transmitted, 0 received, 100% packet loss",
          [
            ["^ping\\s+8\\.8\\.8\\.8", "Menguji internet dulu melompati gateway. Uji pintu keluarnya dulu: 192.168.1.1."],
            ["^ip\\s+addr", "Itu menampilkan alamat laptop, bukan menguji gateway."],
          ]
        ),
        urut(
          "Tantangan: pulihkan jalur keluar",
          "Gateway tidak merespons. Susun urutan pemulihan yang benar.",
          [
            "Periksa daya dan kabel router gateway",
            "Restart router dan tunggu sampai siap",
            "Ping gateway dari laptop staf untuk verifikasi lokal",
            "Uji akses internet dan catat penyebabnya",
          ],
          [
            "Fisik dulu, baru perangkat, baru verifikasi bertahap.",
            "Daya dan kabel, restart, uji gateway, uji internet.",
          ],
          "Pemulihan gateway diverifikasi bertahap dari lokal ke internet agar titik gagalnya jelas.",
          "Adaptor router diganti, gateway merespons, internet kantor pulih. Penyebab tercatat."
        ),
      ],
      "Gateway adalah pintu antarjaringan. Gejala lokal sehat tetapi keluar mati menunjuk ke sana.",
      [
        "Lalu lintas lokal tidak butuh gateway",
        "Ping gateway memisahkan masalah lokal dan keluar",
        "Verifikasi pemulihan bertahap",
      ]
    ),
  ],
}
