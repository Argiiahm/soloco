import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 3-4 (16 lesson). */

export const PRACTICE_CYBER_B: Record<number, PracticeSession[]> = {
  3: [
    // Packet
    sesi(
      "Membaca paket yang lewat",
      "Kamu analis jaringan di penyedia layanan internet lokal di Bogor. Pelanggan mengeluh koneksi lambat, dan kamu menangkap sampel paket untuk dianalisis dengan izin.",
      "Kamu bisa membaca isi paket: alamat, port, dan protokolnya, lalu menyimpulkan layanannya.",
      [
        tandai(
          "Kenali layanan dari paketnya",
          "Tandai baris paket yang merupakan lalu lintas web aman (HTTPS).",
          ["Sumber", "Tujuan", "Protokol/Port", "Keterangan"],
          [
            ["192.168.1.23", "103.147.8.10", "TCP 443", "enkripsi TLS terlihat"],
            ["192.168.1.23", "8.8.8.8", "UDP 53", "query nama domain"],
            ["192.168.1.24", "103.147.8.10", "TCP 443", "enkripsi TLS terlihat"],
            ["192.168.1.25", "192.168.1.1", "ICMP", "ping gateway"],
            ["192.168.1.23", "45.90.1.7", "TCP 23", "teks polos terbaca"],
          ],
          [0, 2],
          [
            "HTTPS berjalan di TCP port 443 dengan TLS.",
            "Dua baris TCP 443 dengan TLS adalah web aman. UDP 53 DNS, ICMP ping, TCP 23 Telnet.",
          ],
          "Header paket memberi tahu siapa bicara dengan siapa, lewat layanan apa, tanpa perlu membaca isinya.",
          "2 aliran HTTPS teridentifikasi dari header paket."
        ),
        isi(
          "Bedah satu paket",
          "Paket: sumber 192.168.1.23:53124, tujuan 103.147.8.10:443, TCP, flag ACK+PSH, panjang 1400 byte. Isi bedahnya.",
          [
            { label: "Port tujuan", terima: ["443"], placeholder: "angka" },
            {
              label: "Arah data",
              terima: ["dari klien ke server", "klien ke server", "ke server"],
              opsi: ["Dari klien ke server", "Dari server ke klien", "Siaran ke semua"],
            },
          ],
          "Paket menuju port {0}, arah {1}, membawa data aplikasi terenkripsi.",
          [
            "Port tujuan adalah angka setelah titik dua di alamat tujuan.",
            "Port 443 adalah server HTTPS, port acak 53124 adalah klien. Jadi arahnya klien ke server.",
          ],
          "Port acak tinggi menandakan klien, port standar menandakan layanan server.",
          "Paket terbedah: klien 53124 menuju server HTTPS 443."
        ),
        pilih(
          "Tantangan: paket teks polos mencurigakan",
          "Baris terakhir menunjukkan TCP 23 teks polos terbaca dari laptop staf ke alamat luar. Tindakanmu?",
          [
            [
              "Catat sebagai temuan: Telnet teks polos ke luar harus diblokir dan staf diarahkan ke SSH",
              true,
              "Telnet mengirim kredensial tanpa enkripsi. Diblokir di firewall dan diganti SSH.",
            ],
            [
              "Abaikan, paket kecil tidak berbahaya",
              false,
              "Ukuran paket tidak menentukan bahaya. Kredensial teks polos bisa disadap di jalur mana pun.",
            ],
            [
              "Putuskan internet seluruh kantor",
              false,
              "Terlalu luas. Masalahnya satu protokol dari satu perangkat, tangani secara terarah.",
            ],
          ],
          [
            "TCP 23 adalah Telnet, protokol login tanpa enkripsi.",
            "Blokir Telnet keluar dan ganti dengan SSH.",
          ],
          "Analisis paket menemukan risiko nyata: kredensial yang berjalan tanpa enkripsi.",
          "Telnet keluar diblokir, staf dipindah ke SSH, temuan tercatat."
        ),
      ],
      "Paket membawa header alamat, port, dan protokol. Dari situ layanan dan risiko bisa dibaca.",
      [
        "Port standar menandakan layanan server",
        "Header cukup untuk analisis awal tanpa isi",
        "Teks polos seperti Telnet harus diblokir",
      ]
    ),
    // Handshake
    sesi(
      "Jabat tangan tiga langkah",
      "Kamu mengajar teknisi baru di perusahaan hosting di Bandung. Ia bertanya kenapa koneksi TCP butuh tiga langkah sebelum data mengalir, dan kenapa itu disalahgunakan untuk SYN flood.",
      "Kamu bisa mengurutkan handshake TCP dan menjelaskan titik serang SYN flood beserta pertahanannya.",
      [
        urut(
          "Urutkan handshake TCP",
          "Susun tiga langkah pembukaan koneksi TCP yang benar.",
          [
            "Klien mengirim SYN dengan nomor urut awal",
            "Server membalas SYN-ACK",
            "Klien mengirim ACK, koneksi terbentuk",
          ],
          [
            "Klien yang memulai, server yang membalas, klien yang mengonfirmasi.",
            "SYN, lalu SYN-ACK, lalu ACK.",
          ],
          "Handshake memastikan kedua pihak siap dan menyepakati nomor urut sebelum data mengalir.",
          "Koneksi TCP terbentuk dalam tiga langkah: SYN, SYN-ACK, ACK."
        ),
        tandai(
          "Kenali SYN flood di log",
          "Tandai baris yang menunjukkan serangan SYN flood, bukan koneksi normal.",
          ["Pengamatan", "Keterangan"],
          [
            ["10.000 SYN per detik dari alamat acak, tanpa ACK lanjutan", "koneksi setengah terbuka menumpuk"],
            ["Klien mengirim SYN, SYN-ACK, ACK lalu data mengalir", "koneksi normal"],
            ["Server kehabisan slot koneksi setengah terbuka", "pengguna sah ditolak"],
            ["Satu klien membuka 3 koneksi HTTPS", "normal untuk browser"],
          ],
          [0, 2],
          [
            "SYN flood membanjiri langkah pertama dan tidak pernah menyelesaikan handshake.",
            "Banjir SYN tanpa ACK dan slot setengah terbuka yang habis adalah tandanya.",
          ],
          "Server yang menunggu ACK untuk koneksi palsu kehabisan sumber daya untuk pengguna sah.",
          "SYN flood teridentifikasi dari koneksi setengah terbuka yang menumpuk."
        ),
        pilih(
          "Tantangan: bertahan dari SYN flood",
          "Server hosting diserang SYN flood. Pertahanan yang tepat di server?",
          [
            [
              "Aktifkan SYN cookies agar server tidak menyimpan keadaan sebelum ACK diterima",
              true,
              "SYN cookies membuat server tidak kehabisan slot oleh koneksi palsu. Pengguna sah tetap bisa masuk.",
            ],
            [
              "Matikan TCP dan pakai UDP untuk website",
              false,
              "Website butuh keandalan TCP. Mengganti protokol bukan pertahanan yang realistis.",
            ],
            [
              "Tambah RAM server sebesar-besarnya",
              false,
              "Penyerang tinggal mengirim lebih banyak SYN. Masalahnya desain keadaan, bukan kapasitas semata.",
            ],
          ],
          [
            "Serangan menghabiskan memori keadaan koneksi setengah terbuka.",
            "SYN cookies menghilangkan kebutuhan menyimpan keadaan itu.",
          ],
          "Pertahanan yang baik menyerang mekanisme serangannya, bukan sekadar menambah kapasitas.",
          "SYN cookies aktif, server tetap melayani pengguna sah selama serangan."
        ),
      ],
      "Handshake TCP tiga langkah menyepakati kesiapan kedua pihak, dan langkah pertamanya disalahgunakan SYN flood.",
      [
        "SYN, SYN-ACK, ACK membuka koneksi",
        "SYN flood menumpuk koneksi setengah terbuka",
        "SYN cookies adalah pertahanan standarnya",
      ]
    ),
    // TCP
    sesi(
      "TCP untuk yang tidak boleh hilang",
      "Kamu merancang aplikasi kasir untuk jaringan minimarket di Jawa Barat. Transaksi pembayaran tidak boleh hilang atau terbalik urutannya, walau jaringan sesekali putus.",
      "Kamu bisa menjelaskan jaminan TCP dan memilihnya untuk data yang kritis.",
      [
        tandai(
          "Pilih jaminan yang diberikan TCP",
          "Tandai baris yang merupakan jaminan TCP kepada aplikasi.",
          ["Jaminan", "Keterangan"],
          [
            ["Data tiba lengkap, yang hilang dikirim ulang", "retransmisi otomatis"],
            ["Urutan data sama seperti dikirim", "nomor urut"],
            ["Data selalu tiba dalam 1 milidetik", "jaminan kecepatan"],
            ["Pengirim tahu data sudah diterima", "ACK dari penerima"],
            ["Isi data otomatis terenkripsi", "kerahasiaan bawaan"],
          ],
          [0, 1, 3],
          [
            "TCP menjamin kelengkapan, urutan, dan konfirmasi. Bukan kecepatan, bukan enkripsi.",
            "Retransmisi, nomor urut, dan ACK adalah jaminan TCP. Enkripsi urusan TLS di atasnya.",
          ],
          "TCP menukar sedikit kecepatan demi keandalan: lengkap, berurutan, terkonfirmasi.",
          "Jaminan TCP terpetakan: lengkap, berurutan, terkonfirmasi."
        ),
        pilih(
          "Pilih protokol untuk transaksi kasir",
          "Untuk data transaksi pembayaran dari kasir ke server pusat, protokol transport yang tepat?",
          [
            [
              "TCP, karena transaksi tidak boleh hilang, dobel tanpa terdeteksi, atau terbalik",
              true,
              "Transaksi tiba lengkap dan berurutan. Aplikasi tinggal menangani idempotensi di level bisnis.",
            ],
            [
              "UDP, karena lebih cepat dan transaksi bisa dikirim ulang manual oleh kasir",
              false,
              "Mengandalkan kasir mengirim ulang manual membuka celah transaksi hilang dan dobel.",
            ],
            [
              "ICMP, karena sederhana",
              false,
              "ICMP untuk diagnostik jaringan, bukan membawa data aplikasi.",
            ],
          ],
          [
            "Data uang menuntut kelengkapan dan urutan.",
            "Itulah jaminan inti TCP.",
          ],
          "Pilihan transport mengikuti kebutuhan data: kritis dan harus lengkap berarti TCP.",
          "Aplikasi kasir memakai TCP dengan TLS untuk transaksi pembayaran."
        ),
        isi(
          "Tantangan: baca perilaku retransmisi",
          "Server mengirim segmen nomor urut 1000-1999, tetapi ACK tidak kunjung datang. Isi yang terjadi.",
          [
            {
              label: "Tindakan pengirim setelah timeout",
              terima: ["kirim ulang", "retransmisi", "mengirim ulang segmen"],
              opsi: ["Kirim ulang segmen", "Abaikan dan lanjut", "Putuskan koneksi langsung"],
            },
            {
              label: "Yang ditunggu pengirim",
              terima: ["ack", "acknowledgment"],
              opsi: ["ACK", "SYN", "FIN"],
            },
          ],
          "Segmen tanpa {1} akan {0} oleh pengirim sampai terkonfirmasi.",
          [
            "TCP tidak membiarkan data hilang diam-diam.",
            "Tanpa ACK, pengirim mengirim ulang segmen yang sama.",
          ],
          "Retransmisi berbasis ACK adalah mesin keandalan TCP.",
          "Perilaku TCP terbaca: tanpa ACK, segmen dikirim ulang."
        ),
      ],
      "TCP memberi kelengkapan, urutan, dan konfirmasi dengan harga overhead dan latensi.",
      [
        "TCP untuk data yang tidak boleh hilang",
        "ACK dan retransmisi adalah mesin keandalannya",
        "Enkripsi bukan bawaan TCP, itu tugas TLS",
      ]
    ),
    // UDP
    sesi(
      "UDP untuk yang harus cepat",
      "Kamu membantu studio game online di Yogyakarta. Pemain mengeluh lag: posisi karakter terlambat, padahal bandwidth cukup.",
      "Kamu bisa memilih UDP untuk data real-time dan memahami risikonya.",
      [
        pilih(
          "Pilih transport untuk posisi pemain",
          "Data posisi pemain dikirim 30 kali per detik, data lama tidak berguna lagi. Transport yang tepat?",
          [
            [
              "UDP, karena posisi terbaru lebih penting daripada posisi lama yang hilang",
              true,
              "Paket posisi yang hilang tidak perlu dikirim ulang, posisi berikutnya sudah datang. Latensi turun.",
            ],
            [
              "TCP, karena semua data harus lengkap tanpa kecuali",
              false,
              "TCP akan menahan data baru menunggu data lama yang hilang dikirim ulang. Itulah sumber lag-nya.",
            ],
            [
              "Kirim lewat email berkala",
              false,
              "Tidak masuk akal untuk data real-time 30 kali per detik.",
            ],
          ],
          [
            "Tanya dulu: data yang hilang masih berguna bila tiba terlambat?",
            "Posisi lama yang terlambat tidak berguna. UDP membuangnya dan lanjut.",
          ],
          "UDP menukar keandalan demi kecepatan dan kesegaran data.",
          "Posisi pemain pindah ke UDP, lag berkurang drastis."
        ),
        tandai(
          "Kenali layanan yang cocok memakai UDP",
          "Tandai layanan yang secara wajar memakai UDP.",
          ["Layanan", "Kebutuhan"],
          [
            ["Query DNS", "cepat, bisa diulang bila gagal"],
            ["Transfer file backup", "harus lengkap persis"],
            ["Panggilan video", "real-time, frame hilang boleh lewat"],
            ["Transaksi perbankan", "tidak boleh hilang atau dobel"],
            ["Streaming live", "latensi rendah lebih penting"],
          ],
          [0, 2, 4],
          [
            "Cari yang mengutamakan kecepatan dan kesegaran di atas kelengkapan.",
            "DNS, video call, dan streaming live memakai UDP. Backup dan transaksi butuh TCP.",
          ],
          "Pilihan UDP atau TCP adalah pilihan kebutuhan data, bukan mana yang lebih baik mutlak.",
          "Layanan UDP terpetakan: DNS, video, streaming."
        ),
        isi(
          "Tantangan: risiko UDP tanpa koneksi",
          "Karena UDP tidak punya handshake, alamat sumbernya mudah dipalsukan. Isi serangan yang memanfaatkannya.",
          [
            {
              label: "Nama serangan pemalsuan alamat sumber",
              terima: ["spoofing", "ip spoofing", "amplifikasi", "dns amplification"],
              opsi: ["IP spoofing", "SQL injection", "Phishing"],
            },
            {
              label: "Pertahanan di jaringan pengirim",
              terima: ["egress filtering", "filtering", "bcp38"],
              opsi: ["Egress filtering", "Antivirus", "Backup"],
            },
          ],
          "UDP membuka {0} untuk serangan amplifikasi. Pertahanannya {1} di tepi jaringan.",
          [
            "Tanpa handshake, pengirim bisa mengaku sebagai alamat korban.",
            "IP spoofing dicegah egress filtering yang membuang paket beralamat sumber palsu.",
          ],
          "Kecepatan UDP datang dengan risiko spoofing yang harus ditutup di tepi jaringan.",
          "Risiko UDP tercatat: spoofing dan amplifikasi, ditutup egress filtering."
        ),
      ],
      "UDP adalah kirim-dan-lupakan: cepat, segar, tetapi tanpa jaminan dan mudah dipalsukan sumbernya.",
      [
        "UDP untuk real-time dan query cepat",
        "Data lama yang terlambat sering tidak berguna",
        "Spoofing UDP ditutup egress filtering",
      ]
    ),
    // Congestion
    sesi(
      "Jaringan macet saat jam sibuk",
      "Kantor desain di Jakarta mengunggah file besar ke cloud tiap sore, dan saat itu juga video call semua orang jadi patah-patah. Kamu diminta mendiagnosis.",
      "Kamu bisa membaca tanda kemacetan jaringan dan memilih pengaturan yang adil untuk semua.",
      [
        tandai(
          "Baca tanda kemacetan",
          "Tandai baris yang merupakan tanda congestion (kemacetan) jaringan, bukan masalah lain.",
          ["Pengamatan", "Keterangan"],
          [
            ["Latensi naik dari 20ms ke 400ms saat upload besar berjalan", "antrean di router penuh"],
            ["Paket hilang dan TCP mengirim ulang makin sering", "buffer meluap"],
            ["Satu laptop layarnya retak", "kerusakan fisik"],
            ["Password Wi-Fi salah ketik", "autentikasi gagal"],
            ["Throughput tiap pengguna turun saat semua aktif bersamaan", "bandwidth terbagi dan antre"],
          ],
          [0, 1, 4],
          [
            "Congestion terlihat sebagai latensi naik, paket hilang, dan throughput turun saat beban puncak.",
            "Tiga baris jaringan adalah tandanya. Layar retak dan password salah bukan congestion.",
          ],
          "Buffer yang penuh membuat antrean panjang: latensi membengkak sebelum paket mulai dibuang.",
          "Tanda congestion teridentifikasi: latensi 400ms, retransmisi naik, throughput turun."
        ),
        pilih(
          "Atur keadilan bandwidth",
          "Solusi yang paling adil agar upload besar tidak membunuh video call?",
          [
            [
              "QoS di router: prioritaskan lalu lintas real-time, batasi laju upload bulk",
              true,
              "Video call mendapat prioritas, upload tetap jalan dengan laju terkendali. Keduanya hidup.",
            ],
            [
              "Larang semua upload ke cloud selamanya",
              false,
              "Upload adalah kebutuhan kerja. Melarang total menyelesaikan masalah dengan menciptakan masalah lain.",
            ],
            [
              "Minta semua orang video call tanpa kamera dan suara",
              false,
              "Itu mengorbankan komunikasi, bukan mengatur antrean jaringan.",
            ],
          ],
          [
            "Masalahnya antrean yang tidak adil, bukan keberadaan upload.",
            "QoS memberi prioritas pada yang sensitif latensi.",
          ],
          "Congestion control di TCP dan QoS di router bersama-sama menjaga keadilan.",
          "QoS aktif: video call lancar, upload bulk berjalan terkendali."
        ),
        isi(
          "Tantangan: perilaku TCP saat macet",
          "Saat paket mulai hilang karena macet, apa yang dilakukan TCP dan apa namanya?",
          [
            {
              label: "Tindakan TCP",
              terima: ["mengurangi laju kirim", "menurunkan window", "mengurangi window", "melambat"],
              opsi: ["Mengurangi laju kirim", "Menaikkan laju kirim", "Memutus koneksi"],
            },
            {
              label: "Sinyal kemacetan yang dipakai",
              terima: ["paket hilang", "packet loss", "ack duplikat"],
              opsi: ["Paket hilang", "Warna kabel", "Nama domain"],
            },
          ],
          "TCP membaca {1} sebagai sinyal macet lalu {0} agar antrean mereda.",
          [
            "TCP yang sopan mundur saat jaringan memberi sinyal penuh.",
            "Paket hilang memicu TCP mengurangi window dan laju kirim.",
          ],
          "Mekanisme mundur TCP inilah yang mencegah kemacetan total di internet.",
          "Perilaku congestion control TCP terbaca dengan benar."
        ),
      ],
      "Congestion adalah antrean yang meluap. TCP mundur saat paket hilang, QoS menjaga keadilan antar-aplikasi.",
      [
        "Latensi naik dan paket hilang adalah tanda macet",
        "TCP mengurangi laju saat sinyal macet",
        "QoS memprioritaskan lalu lintas real-time",
      ]
    ),
    // NAT
    sesi(
      "Satu IP publik untuk satu kantor",
      "Kantor cabang di Makassar punya 60 perangkat tetapi hanya satu IP publik dari ISP. Semua tetap bisa internetan. Kamu menjelaskan dan memeriksa keamanannya.",
      "Kamu bisa menjelaskan cara NAT bekerja dan batas perlindungannya.",
      [
        urut(
          "Urutkan perjalanan paket keluar dan kembali",
          "Susun urutan NAT menerjemahkan paket laptop staf ke website dan balasannya.",
          [
            "Laptop 192.168.1.23:53124 mengirim paket ke website",
            "Router mencatat pemetaan dan mengganti sumber jadi IP publik:40001",
            "Website membalas ke IP publik port 40001",
            "Router melihat tabel pemetaan dan meneruskan ke laptop 192.168.1.23:53124",
          ],
          [
            "Pemetaan dicatat saat paket keluar, dipakai saat balasan datang.",
            "Keluar diterjemahkan, balasan dicocokkan ke tabel, lalu diteruskan ke perangkat asal.",
          ],
          "Tabel pemetaan NAT adalah ingatan router tentang siapa memulai koneksi ke mana.",
          "Perjalanan paket NAT tersusun dari keluar sampai balasan kembali ke laptop yang benar."
        ),
        pilih(
          "Apakah NAT adalah firewall",
          "Manajer menganggap kantor aman karena di belakang NAT. Penilaianmu?",
          [
            [
              "NAT menyembunyikan alamat internal dan menolak koneksi masuk tanpa pemetaan, tetapi bukan pengganti firewall",
              true,
              "Tepat. NAT memberi perlindungan sampingan, aturan firewall tetap perlu untuk kendali yang disengaja.",
            ],
            [
              "Benar, NAT adalah firewall lengkap",
              false,
              "NAT tidak memeriksa isi, tidak punya aturan kebijakan, dan port forwarding bisa membukanya lebar-lebar.",
            ],
            [
              "NAT tidak memberi perlindungan apa pun sama sekali",
              false,
              "Koneksi masuk tanpa pemetaan memang ditolak NAT. Itu perlindungan nyata, hanya saja tidak cukup sendirian.",
            ],
          ],
          [
            "Bedakan efek samping dan fungsi yang dirancang.",
            "NAT menolak masuk tanpa pemetaan, tetapi kebijakan keamanan tetap tugas firewall.",
          ],
          "Menganggap NAT sebagai firewall membuat orang lupa memasang pertahanan yang sebenarnya.",
          "Penilaian tercatat: NAT membantu, firewall tetap dipasang dengan aturan eksplisit."
        ),
        tandai(
          "Tantangan: periksa port forwarding",
          "Tandai aturan port forwarding yang berbahaya di router kantor ini.",
          ["Aturan", "Tujuan"],
          [
            ["Publik 8080 -> panel admin router", "pengelolaan dari internet"],
            ["Publik 443 -> server web resmi", "website kantor"],
            ["Publik 3389 -> Remote Desktop PC staf", "akses desktop dari internet"],
            ["Publik 3306 -> database keuangan", "database dari internet"],
          ],
          [0, 2, 3],
          [
            "Port forwarding membuka lubang menembus NAT. Yang sensitif tidak boleh dibuka.",
            "Panel admin, RDP, dan database dari internet adalah berbahaya. Web resmi memang publik.",
          ],
          "Setiap port forwarding adalah pengecualian sadar terhadap perlindungan NAT. Buat sesedikit mungkin.",
          "3 port forwarding berbahaya ditandai untuk ditutup dan diganti VPN."
        ),
      ],
      "NAT menerjemahkan banyak alamat privat menjadi satu publik dan menolak koneksi masuk tanpa pemetaan.",
      [
        "Tabel pemetaan adalah ingatan NAT",
        "NAT bukan pengganti firewall",
        "Port forwarding membuka lubang, batasi ketat",
      ]
    ),
    // MTU
    sesi(
      "File besar gagal, chat lancar",
      "Karyawan cabang di Balikpapan bisa chat dan browsing, tetapi unggahan file besar selalu gagal di tengah. VPN kantor baru dipasang minggu lalu.",
      "Kamu bisa mendiagnosis masalah MTU dari gejalanya dan memperbaikinya.",
      [
        pilih(
          "Simpulkan dari gejalanya",
          "Paket kecil lancar, paket besar gagal, dan baru ada VPN. Dugaan terkuat?",
          [
            [
              "MTU jalur VPN lebih kecil, paket besar terfragmentasi atau dibuang diam-diam",
              true,
              "Enkapsulasi VPN memakan ruang. Paket besar melewati MTU jalur dan gagal, paket kecil lolos.",
            ],
            [
              "Password Wi-Fi berubah",
              false,
              "Chat dan browsing jalan, jadi koneksi dasar sehat. Bukan masalah autentikasi.",
            ],
            [
              "Server tujuan kehabisan disk",
              false,
              "Kegagalan konsisten di file besar dari cabang ini saja menunjuk jalur, bukan server.",
            ],
          ],
          [
            "Gejala bergantung ukuran paket adalah ciri khas MTU.",
            "VPN menambah header, MTU efektif menyusut.",
          ],
          "Masalah MTU klasik: yang kecil lolos, yang besar hilang tanpa pesan jelas.",
          "Dugaan MTU VPN dicatat, pengujian ukuran paket dimulai."
        ),
        term(
          "Uji ukuran paket yang lolos",
          "Jalankan ping dengan ukuran payload 1400 byte dan larangan fragmentasi ke gateway pusat 10.0.0.1 untuk menguji MTU.",
          "staf@cabang:~$ (ping 1400 byte, jangan fragmentasi, ke 10.0.0.1)",
          ["^ping\\s+.*-M\\s+do.*-s\\s+1400.*10\\.0\\.0\\.1", "^ping\\s+.*-s\\s+1400.*-M\\s+do.*10\\.0\\.0\\.1", "^ping\\s+.*-f.*-l\\s+1400.*10\\.0\\.0\\.1"],
          [
            "Di Linux: ping -M do -s 1400 diikuti alamat tujuan.",
            "Coba: ping -M do -s 1400 10.0.0.1",
          ],
          "Ping tanpa fragmentasi menemukan batas ukuran paket yang benar-benar lolos di jalur.",
          "ping: local error: message too long, mtu=1400",
          [
            ["^ping\\s+10\\.0\\.0\\.1$", "Ping biasa paketnya kecil dan akan lolos. Uji dengan ukuran besar dan larangan fragmentasi."],
          ]
        ),
        isi(
          "Tantangan: tetapkan MTU yang aman",
          "MTU jalur terukur 1400. Berapa MTU antarmuka VPN yang kamu tetapkan agar paket tidak lagi dibuang, dan apa yang terjadi pada paket yang lebih besar dari itu?",
          [
            { label: "MTU VPN yang ditetapkan", terima: ["1400"], placeholder: "angka" },
            {
              label: "Paket lebih besar dari MTU",
              terima: ["difragmentasi atau dibuang", "difragmentasi", "dibuang", "dipecah"],
              opsi: ["Difragmentasi atau dibuang", "Dipercepat", "Dienkripsi ganda"],
            },
          ],
          "MTU VPN ditetapkan {0}. Paket yang lebih besar akan {1}, jadi aplikasi menyesuaikan ukurannya.",
          [
            "Tetapkan MTU sesuai hasil pengukuran jalur.",
            "1400 sesuai pengukuran. Paket lebih besar difragmentasi atau dibuang bila dilarang fragmentasi.",
          ],
          "MTU yang benar membuat TCP menyesuaikan ukuran segmen dan unggahan besar kembali lancar.",
          "MTU VPN 1400 diterapkan, unggahan file besar cabang kembali normal."
        ),
      ],
      "MTU adalah ukuran paket terbesar yang lolos satu jalur. VPN menyusutkannya dan paket besar yang gagal adalah gejalanya.",
      [
        "Paket kecil lolos, besar gagal: curigai MTU",
        "Uji dengan ping besar tanpa fragmentasi",
        "Tetapkan MTU sesuai pengukuran jalur",
      ]
    ),
    // Port Scanning
    sesi(
      "Memindai server sendiri dengan izin",
      "Kamu diminta memeriksa permukaan serangan server aplikasi perusahaanmu sendiri. Izin tertulis dari manajemen sudah di tangan, scope-nya jelas satu server.",
      "Kamu bisa melakukan pemindaian port yang sah pada aset sendiri dan menindaklanjuti hasilnya secara defensif.",
      [
        urut(
          "Susun langkah pemindaian yang sah",
          "Urutkan tahapan sebelum, saat, dan sesudah memindai server sendiri.",
          [
            "Pastikan izin tertulis dan scope server yang boleh dipindai",
            "Jalankan pemindaian port pada server dalam scope",
            "Catat port terbuka dan cocokkan dengan layanan yang seharusnya",
            "Tutup atau batasi port yang tidak seharusnya terbuka, lalu pindai ulang",
          ],
          [
            "Izin dan scope selalu mendahului alat apa pun.",
            "Izin, pindai, cocokkan, perbaiki dan verifikasi.",
          ],
          "Pemindaian tanpa izin adalah tindakan ilegal walau niatnya baik. Izin tertulis adalah garis pembedanya.",
          "Pemindaian sah selesai dengan izin, scope, dan tindak lanjut yang tercatat."
        ),
        tandai(
          "Baca hasil pindaian server sendiri",
          "Server ini seharusnya hanya melayani HTTPS dan SSH dari VPN. Tandai temuan yang harus ditindaklanjuti.",
          ["Port", "Keadaan", "Keterangan"],
          [
            ["443/tcp", "terbuka", "HTTPS website resmi"],
            ["22/tcp", "terbuka untuk semua", "SSH seharusnya hanya VPN"],
            ["21/tcp", "terbuka", "FTP teks polos, tidak ada yang mengaku memakai"],
            ["80/tcp", "terbuka", "HTTP mengalihkan ke HTTPS"],
            ["8080/tcp", "terbuka", "panel aplikasi lama tanpa autentikasi"],
          ],
          [1, 2, 4],
          [
            "Bandingkan tiap port dengan yang seharusnya: HTTPS publik, SSH hanya VPN.",
            "SSH terbuka untuk semua, FTP misterius, dan panel lama tanpa autentikasi harus ditindaklanjuti.",
          ],
          "Hasil pindaian berguna bila dicocokkan dengan keadaan yang seharusnya, bukan sekadar daftar port.",
          "3 temuan ditindaklanjuti: SSH dibatasi VPN, FTP dimatikan, panel lama ditutup."
        ),
        pilih(
          "Tantangan: permintaan di luar scope",
          "Rekanmu meminta sekalian memindai server perusahaan tetangga karena penasaran. Sikapmu?",
          [
            [
              "Menolak: tanpa izin pemiliknya, memindai sistem pihak lain adalah tindakan ilegal",
              true,
              "Benar. Keahlian yang sama menjadi legal atau ilegal tergantung izin pemilik sistem.",
            ],
            [
              "Memindai diam-diam asal tidak merusak",
              false,
              "Tidak merusak bukan berarti berizin. Pemindaian tanpa izin melanggar hukum dan etika profesi.",
            ],
            [
              "Memindai hanya port yang umum saja",
              false,
              "Sebagian pun tetap tanpa izin. Scope tidak bisa diperluas sepihak.",
            ],
          ],
          [
            "Garis pembedanya adalah izin pemilik sistem.",
            "Tanpa izin tertulis, jangan sentuh sistem pihak lain.",
          ],
          "Etika dan hukum adalah bagian dari keterampilan keamanan, bukan hiasan.",
          "Permintaan ditolak dengan penjelasan. Pemindaian hanya pada aset sendiri berizin."
        ),
      ],
      "Port scanning adalah alat audit yang sah pada aset sendiri berizin, dan ilegal pada sistem pihak lain.",
      [
        "Izin tertulis dan scope mendahului pemindaian",
        "Cocokkan hasil dengan keadaan yang seharusnya",
        "Tutup, batasi, lalu pindai ulang untuk verifikasi",
      ]
    ),
  ],
  4: [
    // DNS Record
    sesi(
      "Catatan DNS toko online",
      "Toko online di Solo baru pindah hosting. Website harus menunjuk server baru, email tetap jalan, dan subdomain blog dibuat. Kamu yang mengatur DNS-nya.",
      "Kamu bisa memilih jenis record DNS yang tepat untuk tiap kebutuhan.",
      [
        isi(
          "Pilih record untuk tiap kebutuhan",
          "Isi jenis record yang benar.",
          [
            {
              label: "Domain utama ke alamat IPv4 server baru",
              terima: ["a"],
              opsi: ["A", "MX", "TXT", "CNAME"],
            },
            {
              label: "Email domain ke server email",
              terima: ["mx"],
              opsi: ["MX", "A", "AAAA", "NS"],
            },
            {
              label: "blog.toko.id sebagai alias domain utama",
              terima: ["cname"],
              opsi: ["CNAME", "MX", "SOA", "PTR"],
            },
          ],
          "Domain utama: record {0}. Email: record {1}. Blog alias: record {2}.",
          [
            "A untuk IPv4, MX untuk email, CNAME untuk alias nama.",
            "A, MX, CNAME secara berurutan.",
          ],
          "Tiap jenis record punya tugas: A/AAAA alamat, CNAME alias, MX email, TXT verifikasi dan kebijakan.",
          "DNS toko terpasang: A ke server baru, MX email utuh, blog alias berjalan."
        ),
        term(
          "Periksa record dari terminal",
          "Jalankan perintah untuk melihat record A dari toko.id.",
          "admin@laptop:~$ (lihat record A toko.id)",
          ["^dig\\s+(a\\s+)?toko\\.id\\b", "^nslookup\\s+toko\\.id\\b", "^host\\s+toko\\.id\\b"],
          [
            "Alat klasiknya dig, diikuti nama domain.",
            "Coba: dig toko.id",
          ],
          "dig menanyakan DNS secara langsung dan menunjukkan jawaban beserta TTL-nya.",
          "toko.id. 300 IN A 103.147.8.10",
          [["^ping", "Ping menguji koneksi, bukan menampilkan record DNS."]]
        ),
        tandai(
          "Tantangan: temukan record yang salah",
          "Tandai baris record yang keliru untuk kebutuhan toko ini.",
          ["Record", "Isi", "Kebutuhan"],
          [
            ["A toko.id", "103.147.8.10", "website di server baru"],
            ["MX toko.id", "mail.toko.id", "email perusahaan"],
            ["CNAME toko.id", "toko.id", "alias ke diri sendiri"],
            ["TXT toko.id", "v=spf1 include:_spf.google.com ~all", "kebijakan pengirim email"],
            ["A mail.toko.id", "tidak ada", "MX menunjuk nama tanpa alamat"],
          ],
          [2, 4],
          [
            "Alias ke diri sendiri tidak masuk akal, dan MX harus menunjuk nama yang punya alamat.",
            "CNAME toko.id ke toko.id dan mail.toko.id tanpa record A adalah dua kesalahan.",
          ],
          "Record yang salah membuat layanan gagal diam-diam. Verifikasi tiap record setelah perubahan.",
          "2 record keliru diperbaiki: CNAME lingkaran dihapus, A mail.toko.id ditambahkan."
        ),
      ],
      "Record DNS adalah buku alamat internet: A, AAAA, CNAME, MX, TXT masing-masing punya tugas.",
      [
        "A/AAAA untuk alamat, CNAME untuk alias",
        "MX untuk email, TXT untuk verifikasi dan kebijakan",
        "Verifikasi record dengan dig setelah perubahan",
      ]
    ),
    // Resolver
    sesi(
      "Resolver kantor yang lambat",
      "Staf kantor di Medan mengeluh membuka website baru selalu lambat di awal, tetapi setelah itu cepat. Kamu memeriksa pengaturan DNS di laptop mereka.",
      "Kamu bisa menjelaskan peran resolver dan cache dalam kecepatan membuka website.",
      [
        urut(
          "Urutkan perjalanan query DNS",
          "Susun urutan dari staf mengetik nama domain sampai mendapat alamat IP.",
          [
            "Browser bertanya ke resolver yang dikonfigurasi di laptop",
            "Resolver memeriksa cache-nya, belum ada jawaban",
            "Resolver bertanya berjenjang ke root, TLD, lalu server otoritatif domain",
            "Jawaban alamat IP kembali dan disimpan di cache sesuai TTL",
          ],
          [
            "Resolver adalah perantara yang bekerja untuk klien.",
            "Tanya resolver, cek cache, tanya berjenjang, simpan jawaban.",
          ],
          "Resolver melakukan pekerjaan berat bertanya berjenjang agar klien cukup bertanya sekali.",
          "Perjalanan query DNS tersusun dari browser sampai jawaban tersimpan di cache."
        ),
        pilih(
          "Kenapa kunjungan kedua lebih cepat",
          "Website yang sama dibuka kedua kalinya jauh lebih cepat. Penjelasan yang benar?",
          [
            [
              "Jawaban DNS tersimpan di cache resolver dan browser selama TTL belum habis",
              true,
              "Benar. Cache menghindari perjalanan query berjenjang untuk nama yang sama.",
            ],
            [
              "Server website mengingat wajah staf",
              false,
              "Server tidak mengingat seperti itu. Yang bekerja adalah cache DNS dan cache browser.",
            ],
            [
              "Kabel jaringan menjadi lebih pendek",
              false,
              "Fisik jaringan tidak berubah. Kecepatannya dari jawaban yang sudah tersimpan.",
            ],
          ],
          [
            "TTL menentukan berapa lama jawaban DNS boleh disimpan.",
            "Cache resolver dan browser menyimpan jawaban selama TTL.",
          ],
          "Cache DNS adalah alasan kunjungan berikutnya terasa instan.",
          "Penjelasan ke staf: cache DNS bekerja, kelambatan awal adalah query pertama."
        ),
        isi(
          "Tantangan: pilih resolver kantor",
          "Kantor ingin resolver yang cepat dan menghormati privasi. Isi pertimbangannya.",
          [
            {
              label: "Protokol DNS terenkripsi ke resolver",
              terima: ["doh", "dot", "dns over https", "dns over tls"],
              opsi: ["DoH", "Telnet", "FTP"],
            },
            {
              label: "Yang menentukan lama cache jawaban",
              terima: ["ttl"],
              opsi: ["TTL", "MTU", "VLAN"],
            },
          ],
          "Resolver kantor memakai {0} agar query tidak terbaca di jalur, cache mengikuti {1} tiap record.",
          [
            "DNS terenkripsi punya dua rasa: over HTTPS dan over TLS.",
            "DoH untuk enkripsi, TTL untuk lama cache.",
          ],
          "Memilih resolver adalah keputusan kecepatan, privasi, dan kepercayaan sekaligus.",
          "Resolver kantor ditetapkan dengan DoH, perilaku cache dipahami tim."
        ),
      ],
      "Resolver bertanya berjenjang atas nama klien dan menyimpan jawaban di cache sesuai TTL.",
      [
        "Resolver adalah perantara query DNS",
        "Cache membuat kunjungan berikutnya cepat",
        "DoH/DoT mengenkripsi query ke resolver",
      ]
    ),
    // Recursion
    sesi(
      "Server DNS yang terlalu terbuka",
      "Server DNS perusahaan jasa di Batam ternyata menjawab query rekursif dari seluruh internet. Kamu diminta menilai dan menutupnya.",
      "Kamu bisa membedakan resolver rekursif dan server otoritatif, serta risiko open resolver.",
      [
        pilih(
          "Nilai risiko open resolver",
          "Kenapa resolver rekursif yang terbuka untuk internet berbahaya?",
          [
            [
              "Bisa disalahgunakan untuk serangan amplifikasi DNS ke korban lain",
              true,
              "Benar. Query kecil beralamat palsu menghasilkan jawaban besar ke korban. Servermu jadi senjata.",
            ],
            [
              "Tidak berbahaya, membantu internet jadi cepat",
              false,
              "Membantu tanpa kendali berarti sumber daya dan reputasi IP perusahaan dipakai menyerang orang lain.",
            ],
            [
              "Hanya boros listrik",
              false,
              "Risiko utamanya amplifikasi dan penyalahgunaan, bukan listrik.",
            ],
          ],
          [
            "Jawaban DNS bisa jauh lebih besar daripada query-nya.",
            "Amplifikasi memanfaatkan open resolver dan alamat sumber palsu.",
          ],
          "Open resolver adalah infrastruktur serangan yang tidak sengaja disediakan pemiliknya.",
          "Risiko dinilai: server ini bisa dipakai amplifikasi. Penutupan direncanakan."
        ),
        isi(
          "Bedakan dua peran server DNS",
          "Isi peran yang benar untuk tiap server.",
          [
            {
              label: "Server yang menjawab query berjenjang untuk klien internal",
              terima: ["resolver rekursif", "rekursif", "resolver"],
              opsi: ["Resolver rekursif", "Server otoritatif", "Web server"],
            },
            {
              label: "Server yang memegang jawaban resmi domain perusahaan",
              terima: ["server otoritatif", "otoritatif"],
              opsi: ["Server otoritatif", "Resolver rekursif", "Proxy"],
            },
          ],
          "Klien internal memakai {0}. Domain perusahaan dijawab resmi oleh {1}.",
          [
            "Rekursif bekerja untuk klien, otoritatif memegang data domainnya.",
            "Resolver rekursif untuk internal, otoritatif untuk domain sendiri.",
          ],
          "Mencampur dua peran dalam satu server terbuka adalah resep penyalahgunaan.",
          "Peran server DNS dipisahkan: rekursif hanya internal, otoritatif hanya domain sendiri."
        ),
        kode(
          "Tantangan: batasi rekursi di konfigurasi",
          "Perbaiki konfigurasi BIND simulasi ini agar rekursi hanya untuk jaringan internal 192.168.1.0/24.",
          "konfigurasi BIND",
          "options {\n    recursion yes;\n    allow-query { any; };\n};",
          [
            ["Rekursi dibatasi jaringan internal", "allow-recursion\\s*\\{[^}]*192\\.168\\.1\\.0/24"],
            ["Tidak lagi mengizinkan semua pihak", "^(?!.*allow-query\\s*\\{\\s*any)[\\s\\S]*$"],
          ],
          "options {\n    recursion yes;\n    allow-recursion { 192.168.1.0/24; localhost; };\n    allow-query-cache { 192.168.1.0/24; localhost; };\n};",
          [
            "Ganti izin any dengan jaringan internal saja.",
            "Tambahkan allow-recursion { 192.168.1.0/24; localhost; }; dan hapus allow-query any.",
          ],
          "Membatasi siapa yang boleh memakai rekursi menutup penyalahgunaan amplifikasi.",
          "Konfigurasi diterapkan: rekursi hanya internal, open resolver tertutup."
        ),
      ],
      "Rekursi adalah layanan untuk klien sendiri. Terbuka untuk internet berarti menyediakan senjata amplifikasi.",
      [
        "Rekursif untuk klien, otoritatif untuk domain",
        "Open resolver disalahgunakan amplifikasi",
        "Batasi rekursi ke jaringan internal",
      ]
    ),
    // Cache
    sesi(
      "Website pindah, pengunjung masih ke server lama",
      "Toko online di Semarang pindah server Jumat malam. Senin pagi sebagian pelanggan masih diarahkan ke server lama yang sudah kosong.",
      "Kamu bisa menjelaskan peran TTL dan cache dalam propagasi perubahan DNS.",
      [
        pilih(
          "Kenapa sebagian pelanggan masih ke server lama",
          "Penjelasan yang benar untuk manajemen toko?",
          [
            [
              "Resolver pelanggan menyimpan jawaban lama di cache sampai TTL habis",
              true,
              "Benar. TTL lama 86400 detik berarti jawaban lama bisa bertahan sehari di cache resolver.",
            ],
            [
              "Pelanggan memakai browser yang rusak",
              false,
              "Browser sehat pun memakai jawaban DNS dari cache resolver.",
            ],
            [
              "Server baru menolak pelanggan lama",
              false,
              "Pelanggan bahkan belum sampai ke server baru, mereka diarahkan ke alamat lama oleh cache.",
            ],
          ],
          [
            "Jawaban DNS disimpan selama TTL yang ditetapkan pemilik domain.",
            "Cache resolver memegang alamat lama sampai TTL habis.",
          ],
          "Propagasi DNS bukan sihir, melainkan menunggu cache di seluruh internet kedaluwarsa.",
          "Manajemen paham: cache resolver memegang alamat lama sampai TTL habis."
        ),
        urut(
          "Rencanakan pindah server berikutnya tanpa drama",
          "Susun urutan persiapan migrasi DNS yang benar.",
          [
            "Turunkan TTL record menjadi 300 detik beberapa hari sebelum pindah",
            "Siapkan dan uji server baru dengan alamat sementaranya",
            "Ubah record A ke server baru pada jam sepi",
            "Pantau log kedua server sampai lalu lintas lama habis",
            "Naikkan TTL kembali setelah stabil",
          ],
          [
            "TTL diturunkan jauh sebelum perubahan agar cache cepat segar saat pindah.",
            "Turunkan TTL, siapkan server, ubah record, pantau, naikkan TTL.",
          ],
          "Menurunkan TTL lebih dulu adalah kunci migrasi DNS yang mulus.",
          "Rencana migrasi berikutnya tersusun dengan TTL rendah sebagai langkah pertama."
        ),
        isi(
          "Tantangan: hitung masa cache",
          "TTL record adalah 86400 detik. Berapa jam jawaban lama bisa bertahan di cache, dan TTL berapa detik yang cocok menjelang migrasi?",
          [
            { label: "86400 detik dalam jam", terima: ["24"], placeholder: "angka" },
            { label: "TTL menjelang migrasi (detik)", terima: ["300", "60"], placeholder: "angka" },
          ],
          "Cache lama bertahan sampai {0} jam. Menjelang migrasi TTL diturunkan ke {1} detik.",
          [
            "86400 dibagi 3600.",
            "24 jam. TTL migrasi yang umum 300 detik (5 menit).",
          ],
          "Angka TTL adalah janji berapa lama dunia boleh mengingat jawabanmu.",
          "Perhitungan TTL selesai: 24 jam cache lama, 300 detik menjelang migrasi."
        ),
      ],
      "Cache DNS mengikuti TTL. Migrasi yang mulus dimulai dengan menurunkan TTL jauh-jauh hari.",
      [
        "TTL menentukan lama jawaban disimpan",
        "Turunkan TTL sebelum migrasi",
        "Pantau kedua server selama masa transisi",
      ]
    ),
    // Spoofing
    sesi(
      "Jawaban DNS palsu di Wi-Fi publik",
      "Karyawan perusahaan asuransi di Jakarta bekerja dari kafe. Halaman login email kantornya tiba-tiba tampil beda dan sertifikatnya diperingatkan browser.",
      "Kamu bisa mengenali DNS spoofing dan memilih perlindungan yang benar.",
      [
        tandai(
          "Temukan tanda spoofing",
          "Tandai baris yang menunjukkan jawaban DNS dipalsukan.",
          ["Pengamatan", "Keterangan"],
          [
            ["mail.kantor.id menunjuk 45.90.1.7", "alamat asing, bukan server kantor 103.147.8.20"],
            ["Browser memperingatkan sertifikat tidak cocok", "nama di sertifikat beda"],
            ["Website berita terbuka normal", "tidak ada keanehan"],
            ["Halaman login meminta password dua kali", "perilaku tidak biasa"],
            ["Kecepatan Wi-Fi kafe lambat", "wajar saat ramai"],
          ],
          [0, 1, 3],
          [
            "Cari yang menunjuk alamat salah dan perilaku login yang aneh.",
            "Alamat asing, sertifikat tidak cocok, dan permintaan password ganda adalah tandanya.",
          ],
          "DNS spoofing mengarahkan nama yang benar ke server yang salah. Sertifikat TLS adalah alarmnya.",
          "3 tanda spoofing ditandai, karyawan diminta berhenti login."
        ),
        pilih(
          "Tindakan karyawan saat itu juga",
          "Apa yang harus dilakukan karyawan sebelum memasukkan password?",
          [
            [
              "Berhenti, jangan login, pindah ke jaringan tepercaya atau VPN kantor, laporkan ke IT",
              true,
              "Benar. Peringatan sertifikat adalah garis berhenti. VPN kantor mengenkripsi query DNS juga.",
            ],
            [
              "Klik lanjutkan saja, yang penting email terbuka",
              false,
              "Melanjutkan berarti menyerahkan password ke server palsu yang menyamar.",
            ],
            [
              "Masukkan password salah dulu untuk mengetes",
              false,
              "Tetap berinteraksi dengan halaman palsu dan membuang waktu. Berhenti dan laporkan.",
            ],
          ],
          [
            "Peringatan sertifikat tidak pernah boleh diabaikan untuk login kerja.",
            "Berhenti, ganti jalur aman, laporkan.",
          ],
          "Kebiasaan berhenti pada peringatan sertifikat menyelamatkan kredensial.",
          "Karyawan berhenti login, beralih ke VPN kantor, laporan masuk ke IT."
        ),
        isi(
          "Tantangan: perlindungan jangka panjang",
          "Isi dua perlindungan agar spoofing seperti ini sulit berhasil.",
          [
            {
              label: "Enkripsi query DNS ke resolver tepercaya",
              terima: ["doh", "dot", "dns over https"],
              opsi: ["DoH", "Telnet", "HTTP polos"],
            },
            {
              label: "Validasi keaslian jawaban DNS oleh resolver",
              terima: ["dnssec"],
              opsi: ["DNSSEC", "VLAN", "NAT"],
            },
          ],
          "Query dilindungi {0}, keaslian jawaban divalidasi {1}, dan TLS tetap alarm terakhir.",
          [
            "Satu mengenkripsi jalur query, satu memvalidasi tanda tangan jawaban.",
            "DoH untuk jalur, DNSSEC untuk keaslian jawaban.",
          ],
          "DoH dan DNSSEC menyerang spoofing dari dua sisi: jalur dan keaslian data.",
          "Perlindungan direncanakan: DoH di perangkat kerja, DNSSEC di domain kantor."
        ),
      ],
      "DNS spoofing memalsukan jawaban nama domain. Peringatan sertifikat adalah alarm yang tidak boleh diabaikan.",
      [
        "Nama benar bisa menunjuk server salah",
        "Peringatan sertifikat berarti berhenti",
        "DoH dan DNSSEC adalah perlindungan berlapis",
      ]
    ),
    // DNSSEC
    sesi(
      "Menandatangani domain perusahaan",
      "Perusahaan jasa keuangan di Jakarta ingin domainnya tidak bisa dipalsukan jawabannya. Kamu ditugaskan mengaktifkan DNSSEC.",
      "Kamu bisa menjelaskan rantai kepercayaan DNSSEC dan langkah pengaktifannya.",
      [
        urut(
          "Urutkan rantai kepercayaan DNSSEC",
          "Susun bagaimana resolver memvalidasi jawaban domain perusahaanmu.",
          [
            "Resolver mempercayai kunci root yang sudah tertanam",
            "Root menandatangani kunci TLD .id",
            "TLD .id menandatangani kunci domain perusahaan lewat DS record",
            "Domain perusahaan menandatangani record-nya sendiri",
            "Resolver memeriksa tanda tangan berantai sampai record jawaban",
          ],
          [
            "Kepercayaan mengalir dari root turun ke domainmu.",
            "Root, TLD, DS di registrar, tanda tangan domain, validasi resolver.",
          ],
          "DNSSEC adalah rantai tanda tangan dari root sampai record jawabanmu.",
          "Rantai kepercayaan DNSSEC tersusun dari root sampai record perusahaan."
        ),
        pilih(
          "Apa yang sebenarnya dilindungi DNSSEC",
          "Direksi bertanya apakah DNSSEC mengenkripsi query DNS karyawan. Jawaban benar?",
          [
            [
              "Tidak. DNSSEC memvalidasi keaslian dan integritas jawaban, bukan mengenkripsi query",
              true,
              "Tepat. Kerahasiaan query adalah tugas DoH/DoT, keaslian jawaban tugas DNSSEC.",
            ],
            [
              "Ya, DNSSEC mengenkripsi semua query",
              false,
              "DNSSEC menambahkan tanda tangan, query tetap terbaca di jalur tanpa DoH/DoT.",
            ],
            [
              "DNSSEC menggantikan HTTPS",
              false,
              "HTTPS melindungi isi komunikasi web. DNSSEC melindungi jawaban nama domain. Keduanya berbeda lapisan.",
            ],
          ],
          [
            "Bedakan keaslian data dan kerahasiaan jalur.",
            "DNSSEC soal tanda tangan jawaban, DoH soal enkripsi query.",
          ],
          "Memahami batas tiap kontrol mencegah rasa aman palsu.",
          "Direksi paham: DNSSEC untuk keaslian, DoH untuk kerahasiaan query."
        ),
        tandai(
          "Tantangan: periksa kesiapan aktivasi",
          "Tandai baris yang wajib siap sebelum DNSSEC diaktifkan agar domain tidak hilang dari internet.",
          ["Persiapan", "Keterangan"],
          [
            ["DS record didaftarkan di registrar", "menghubungkan rantai kepercayaan"],
            ["Kunci penandatanganan domain dibuat dan cadangan aman", "untuk menandatangani record"],
            ["Logo perusahaan diperbarui", "tidak berhubungan"],
            ["Prosedur rollover kunci didokumentasikan", "agar pergantian kunci tidak memutus validasi"],
            ["Warna website diganti", "tidak berhubungan"],
          ],
          [0, 1, 3],
          [
            "Aktivasi yang salah membuat resolver menolak domainmu sendiri.",
            "DS record, kunci dan cadangannya, serta prosedur rollover adalah wajib.",
          ],
          "DNSSEC yang salah konfigurasi bisa membuat domain tidak terjangkau. Persiapan adalah segalanya.",
          "Kesiapan DNSSEC terverifikasi: DS, kunci, dan prosedur rollover siap."
        ),
      ],
      "DNSSEC menandatangani jawaban DNS agar pemalsuan terdeteksi resolver.",
      [
        "Rantai kepercayaan dari root ke domain",
        "DNSSEC memvalidasi, bukan mengenkripsi",
        "DS record dan rollover harus disiapkan",
      ]
    ),
    // DoH
    sesi(
      "Query DNS yang terbaca semua orang",
      "Jurnalis dan staf LSM di Yogyakarta khawatir query DNS mereka terbaca penyedia jaringan dan dipakai memprofilkan situs yang dikunjungi.",
      "Kamu bisa menerapkan DNS over HTTPS dan memahami batasnya.",
      [
        pilih(
          "Pilih perlindungan query DNS",
          "Perlindungan yang paling langsung menyembunyikan query DNS dari pengamat di jalur?",
          [
            [
              "DoH ke resolver tepercaya: query berjalan di dalam HTTPS terenkripsi",
              true,
              "Pengamat di jalur hanya melihat koneksi HTTPS ke resolver, bukan nama domain yang ditanyakan.",
            ],
            [
              "Ganti nama komputer",
              false,
              "Nama komputer tidak menyembunyikan query DNS yang berjalan polos.",
            ],
            [
              "Hapus riwayat browser tiap hari",
              false,
              "Riwayat lokal bersih, tetapi query DNS tetap terbaca di jaringan saat terjadi.",
            ],
          ],
          [
            "Query DNS polos terbaca siapa pun di jalur.",
            "DoH membungkus query dalam HTTPS.",
          ],
          "DoH memindahkan kepercayaan dari jaringan lokal ke resolver pilihanmu.",
          "DoH aktif di browser staf, query DNS tidak lagi terbaca di jalur."
        ),
        tandai(
          "Apa yang masih terlihat walau DoH aktif",
          "Tandai baris yang tetap bisa diamati penyedia jaringan meski DoH aktif.",
          ["Pengamatan", "Keterangan"],
          [
            ["Alamat IP server tujuan koneksi HTTPS", "metadata koneksi tetap terlihat"],
            ["Isi query DNS nama domain", "terenkripsi di dalam DoH"],
            ["Waktu dan volume lalu lintas", "pola koneksi terlihat"],
            ["Isi halaman HTTPS", "terenkripsi TLS"],
            ["Resolver DoH yang dipakai", "koneksi ke resolver terlihat"],
          ],
          [0, 2, 4],
          [
            "Enkripsi menyembunyikan isi, bukan keberadaan dan pola koneksi.",
            "IP tujuan, pola waktu/volume, dan resolver yang dipakai tetap terlihat.",
          ],
          "DoH adalah peningkatan privasi yang nyata, bukan jubah tembus pandang.",
          "Batas DoH dipahami staf: isi query aman, metadata koneksi tetap terlihat."
        ),
        isi(
          "Tantangan: DoH vs DoT",
          "Isi perbedaan dua protokol DNS terenkripsi ini.",
          [
            { label: "Port DoT", terima: ["853"], placeholder: "angka" },
            {
              label: "DoH berjalan di dalam protokol",
              terima: ["https", "http/2", "tls"],
              opsi: ["HTTPS", "Telnet", "FTP"],
            },
          ],
          "DoT memakai port khusus {0}. DoH menyatu dengan lalu lintas {1} sehingga sulit dibedakan dan diblokir.",
          [
            "DoT punya port sendiri di 800-an.",
            "DoT 853, DoH di dalam HTTPS port 443.",
          ],
          "DoH sulit diblokir karena menyatu dengan web, DoT mudah dikenali dari port-nya.",
          "Perbandingan DoH dan DoT tercatat untuk kebijakan perangkat LSM."
        ),
      ],
      "DoH mengenkripsi query DNS ke resolver tepercaya, dengan metadata koneksi yang tetap terlihat.",
      [
        "Query polos terbaca di jalur",
        "DoH memindahkan kepercayaan ke resolver",
        "Metadata koneksi tetap terlihat",
      ]
    ),
    // Tunneling
    sesi(
      "Data keluar lewat pertanyaan DNS",
      "Tim keamanan bank digital di Jakarta menemukan satu laptop staf mengirim ribuan query DNS ke domain asing dengan subdomain sangat panjang dan acak.",
      "Kamu bisa mengenali DNS tunneling sebagai jalur eksfiltrasi dan menindaklanjutinya.",
      [
        tandai(
          "Kenali pola tunneling",
          "Tandai baris yang menunjukkan DNS tunneling, bukan pemakaian DNS normal.",
          ["Query", "Keterangan"],
          [
            ["aGVsbG8td29ybGQtdGhpcy1pcw.data-asing.example", "subdomain panjang acak, ribuan kali"],
            ["www.bank.id", "query website biasa"],
            ["dGVzdC1kYXRhLXBhcnQtMg.data-asing.example", "potongan data berkode di subdomain"],
            ["mail.bank.id", "query email biasa"],
            ["update.microsoft.com", "query pembaruan perangkat lunak"],
          ],
          [0, 2],
          [
            "Tunneling menyembunyikan data di dalam nama subdomain yang ditanyakan.",
            "Subdomain panjang acak berulang ke satu domain asing adalah polanya.",
          ],
          "DNS yang hampir selalu diizinkan keluar adalah jalur eksfiltrasi favorit malware.",
          "Pola tunneling teridentifikasi: data berkode keluar lewat subdomain DNS."
        ),
        urut(
          "Tindak lanjuti temuan tunneling",
          "Susun urutan respons yang benar untuk laptop staf tersebut.",
          [
            "Isolasi laptop dari jaringan agar eksfiltrasi berhenti",
            "Blokir domain asing tersebut di resolver perusahaan",
            "Periksa laptop untuk malware dan data apa yang keluar",
            "Reset kredensial staf dan periksa akun terkait",
            "Dokumentasikan dan perketat pemantauan DNS",
          ],
          [
            "Hentikan aliran keluar dulu, baru selidiki.",
            "Isolasi, blokir domain, periksa, reset kredensial, dokumentasikan.",
          ],
          "Respons insiden dimulai dengan menghentikan kerugian yang sedang berjalan.",
          "Laptop terisolasi, domain diblokir, penyelidikan berjalan."
        ),
        pilih(
          "Tantangan: cegah tunneling berikutnya",
          "Kebijakan pencegahan yang paling efektif untuk jalur DNS?",
          [
            [
              "Semua query DNS wajib lewat resolver perusahaan yang memantau dan memfilter, DNS langsung ke luar diblokir",
              true,
              "Satu pintu DNS yang terpantau membuat tunneling terlihat dan bisa difilter.",
            ],
            [
              "Blokir semua DNS agar tidak ada yang bisa bertanya",
              false,
              "Tanpa DNS tidak ada layanan yang jalan. Yang dibutuhkan adalah DNS terkendali, bukan dimatikan.",
            ],
            [
              "Ganti wallpaper laptop staf",
              false,
              "Tidak berhubungan dengan jalur eksfiltrasi DNS.",
            ],
          ],
          [
            "Jalur yang tidak terpantau adalah jalur yang disalahgunakan.",
            "Paksa DNS lewat resolver perusahaan yang memfilter.",
          ],
          "Mengendalikan jalur DNS menutup salah satu jalur keluar paling senyap.",
          "Kebijakan DNS terpusat diterapkan: resolver perusahaan satu-satunya pintu."
        ),
      ],
      "DNS tunneling menyembunyikan data curian di dalam query nama domain.",
      [
        "Subdomain panjang acak berulang adalah tandanya",
        "Isolasi dan blokir mendahului penyelidikan",
        "DNS terpusat yang terpantau adalah pencegahannya",
      ]
    ),
  ],
}
