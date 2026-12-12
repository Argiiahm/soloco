import type { CaseStudy } from "./cases"

/* Studi kasus jalur Keamanan Siber, Fase Studi Kasus 2: course 31-60
   (Security Monitoring sampai OAuth & OIDC Deep Dive). Course 61-90
   ada di cases-cyber-c.ts (Fase Studi Kasus 3).
   Semua organisasi dan angka fiktif realistis konteks Indonesia;
   pembahasan defensif, referensi resmi memakai refs course masing-masing. */

export const CYBER_CASES_B: Record<number, CaseStudy> = {
  31: {
    judul: "Alert EDR 400 per hari, intrusi asli tenggelam tiga minggu",
    org: "Perusahaan manufaktur fiktif di Karawang, 300 karyawan",
    latar: [
      "Tim IT memasang EDR di semua laptop dan menyalakan semua aturan bawaan. Hasilnya 400 alert per hari, mayoritas dari aplikasi pabrik lama dan updater resmi. Analis mulai mengabaikan konsol, dan tiga minggu kemudian baru ketahuan satu laptop akuntansi menjalankan proses asing yang menghubungi server luar tiap 60 detik.",
      "Tidak ada baseline perilaku normal, tidak ada penalaan aturan, dan alert kritis tampil sama rata dengan alert info.",
    ],
    masalah:
      "Monitoring tanpa baseline dan penalaan menghasilkan kebisingan yang menyembunyikan sinyal. Kamu harus memilah telemetri, menala deteksi, dan memprioritaskan berdasarkan risiko.",
    bukti: [
      {
        judul: "Statistik alert 30 hari",
        tabel: {
          kolom: ["Kategori alert", "Jumlah/hari", "Tindak lanjut"],
          baris: [
            ["Updater aplikasi resmi", "260", "Diabaikan"],
            ["Aplikasi pabrik lama (unsigned)", "95", "Diabaikan"],
            ["Login gagal berulang", "38", "Kadang dicek"],
            ["Proses baru koneksi keluar berkala", "1 (laptop akuntansi)", "Tidak terlihat"],
          ],
        },
      },
      {
        judul: "Telemetri laptop akuntansi",
        isi: `proses: svch0st.exe (bukan dari C:\\Windows\\System32)
induk proses: WINWORD.EXE membuka lampiran faktur.docm
koneksi: HTTPS ke domain baru terdaftar 2 hari, tiap 60 detik, 2 KB
pengguna: staf akuntansi, bukan admin lokal`,
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Baca sinyalnya",
        soal: "Kombinasi telemetri mana yang paling menunjukkan aktivitas berbahaya pada laptop akuntansi?",
        opsi: [
          {
            teks: "Dokumen Office melahirkan proses bernama mirip sistem dari folder pengguna, lalu beaconing berkala ke domain yang baru terdaftar.",
            benar: true,
            bahas: "Rantai induk-anak proses yang tidak wajar, nama proses meniru sistem, dan koneksi berkala kecil ke domain baru adalah pola beaconing klasik yang dipetakan MITRE ATT&CK sebagai Command and Control.",
          },
          {
            teks: "Jumlah alert updater yang tinggi.",
            bahas: "Itu kebisingan yang harus ditala, bukan indikasi intrusi pada laptop tersebut.",
          },
          {
            teks: "Pengguna bukan admin lokal.",
            bahas: "Justru itu mengurangi dampak; malware tetap bisa jalan di konteks pengguna biasa.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Menala monitoring",
        soal: "Urutkan langkah memperbaiki monitoring agar sinyal tidak tenggelam lagi.",
        langkah: [
          "Inventaris aplikasi sah dan buat baseline perilaku normal per kelompok perangkat",
          "Allow-list updater dan aplikasi pabrik yang terverifikasi hash/penerbitnya, dokumentasikan pengecualian",
          "Kelompokkan alert berdasarkan tingkat keparahan dan konteks aset (server keuangan lebih kritis dari laptop tamu)",
          "Tulis aturan deteksi spesifik (Office melahirkan proses asing, beaconing berkala) dan uji dengan simulasi aman",
          "Tinjau mingguan: alert yang selalu diabaikan ditala atau dimatikan dengan alasan tercatat",
        ],
        bahas: "Baseline dulu, baru pengecualian yang terverifikasi. Prioritas berdasarkan kritikalitas aset dan aturan spesifik membuat analis melihat yang penting lebih dulu.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Dwell time",
        soal: "Intrusi berjalan tiga minggu sebelum ketahuan. Istilah dan perbaikan utamanya?",
        opsi: [
          {
            teks: "Dwell time panjang; perbaikannya deteksi yang ditala, alert berprioritas, dan peninjauan rutin, bukan sekadar menambah alat.",
            benar: true,
            bahas: "Dwell time adalah jarak masuk sampai terdeteksi. Alat sudah ada; yang gagal adalah penalaan dan proses peninjauan.",
          },
          {
            teks: "False positive; solusinya matikan EDR di laptop akuntansi.",
            bahas: "Ini justru true positive yang terlewat. Mematikan EDR menghilangkan visibilitas.",
          },
          {
            teks: "Zero day; tidak ada yang bisa dilakukan.",
            bahas: "Perilakunya terdeteksi telemetri yang sudah terkumpul; masalahnya prioritas, bukan kemampuan alat.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "EDR dipasang tanpa baseline, penalaan, dan prioritas, sehingga 400 alert harian melatih analis untuk mengabaikan konsol.",
      langkah: [
        "Isolasi laptop akuntansi, periksa cakupan (akun dan data yang diakses), reset kredensial terkait.",
        "Baseline aplikasi sah, allow-list terverifikasi, pengecualian terdokumentasi dan berjangka.",
        "Aturan deteksi perilaku spesifik dipetakan ke MITRE ATT&CK, diuji berkala.",
        "Prioritas alert berdasarkan keparahan dan kritikalitas aset, SLA peninjauan per tingkat.",
        "Metrik mingguan: volume alert, false positive, waktu deteksi dan respons.",
      ],
      hasil:
        "Dalam skenario fiktif ini alert turun ke belasan per hari, simulasi beaconing terdeteksi dalam 10 menit, dan tidak ada lagi alert kritis yang menunggu lebih dari satu jam.",
      pelajaran: [
        "Monitoring adalah proses penalaan terus-menerus, bukan pemasangan alat sekali jadi.",
        "Baseline perilaku normal membuat anomali terlihat.",
        "Alert yang selalu diabaikan sama buruknya dengan tidak ada alert.",
      ],
    },
  },

  32: {
    judul: "SIEM mahal, log server kritis tidak pernah masuk",
    org: "Rumah sakit swasta fiktif di Semarang",
    latar: [
      "Rumah sakit membeli SIEM dan memasang dashboard warna-warni. Setahun kemudian audit menemukan log server rekam medis tidak pernah terkirim karena agennya gagal sejak awal, jam antarserver berbeda sampai 40 menit, dan retensi hanya 7 hari padahal kebutuhan investigasi sering mundur sebulan.",
      "Aturan korelasi juga tidak ada: login gagal 500 kali dan login sukses setelahnya tampil sebagai peristiwa terpisah yang tidak pernah digabungkan.",
    ],
    masalah:
      "SIEM hanya sebaik data yang masuk, normalisasi waktunya, retensinya, dan aturan korelasinya. Kamu harus membenahi fondasi ingestion sebelum menambah dashboard.",
    bukti: [
      {
        judul: "Cakupan sumber log",
        tabel: {
          kolom: ["Sumber", "Status di SIEM", "Catatan"],
          baris: [
            ["Firewall", "Masuk", "Jam sinkron NTP"],
            ["Server rekam medis", "Tidak pernah masuk", "Agen gagal, tidak ada alert"],
            ["Active Directory", "Masuk sebagian", "Jam meleset 40 menit"],
            ["Aplikasi antrian online", "Masuk", "Format bebas, tidak ternormalisasi"],
          ],
        },
      },
      {
        judul: "Peristiwa yang tidak terkorelasi",
        isi: `02:11-02:40  512x login gagal akun perawat.jaga dari IP luar
02:41        login sukses akun yang sama
02:43        unduh 300 berkas rekam medis
Dashboard: hijau, tidak ada alert (tidak ada aturan korelasi)`,
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Fondasi SIEM",
        soal: "Urutkan perbaikan fondasi SIEM yang benar.",
        langkah: [
          "Inventaris sumber log kritis dan pastikan ingestion-nya terpantau (alert bila sumber berhenti mengirim)",
          "Sinkronkan waktu semua sumber ke NTP dan normalisasi format field (pengguna, IP, aksi, hasil)",
          "Tetapkan retensi sesuai kebutuhan investigasi dan regulasi, arsip dingin untuk jangka panjang",
          "Tulis use case korelasi prioritas (brute force lalu sukses, unduhan massal di luar jam)",
          "Enrichment konteks aset dan identitas, lalu dashboard untuk use case itu",
        ],
        bahas: "Data lengkap dan waktu yang benar adalah prasyarat korelasi. Dashboard di urutan terakhir, bukan pertama.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Jam meleset 40 menit",
        soal: "Kenapa selisih jam antarserver merusak investigasi?",
        opsi: [
          {
            teks: "Urutan peristiwa jadi salah: login sukses bisa tampak mendahului serangan brute force-nya, korelasi dan timeline tidak bisa dipercaya.",
            benar: true,
            bahas: "Korelasi SIEM bekerja atas jendela waktu. Tanpa NTP yang konsisten, sebab-akibat peristiwa runtuh.",
          },
          {
            teks: "Hanya soal tampilan jam di dashboard.",
            bahas: "Dampaknya analitis, bukan kosmetik: aturan korelasi berbasis waktu gagal bekerja.",
          },
          {
            teks: "Membuat log lebih besar ukurannya.",
            bahas: "Ukuran log tidak terkait selisih jam.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Retensi 7 hari",
        soal: "Keputusan retensi yang tepat untuk SIEM rumah sakit ini?",
        opsi: [
          {
            teks: "Retensi panas cukup untuk investigasi umum (mis. 90 hari), arsip dingin terkompresi lebih lama sesuai regulasi dan risiko, dengan biaya dihitung per sumber.",
            benar: true,
            bahas: "Retensi adalah keputusan risiko dan biaya: log kritis disimpan lebih lama, log bising bisa diringkas. Tujuh hari terlalu pendek untuk insiden yang baru ketahuan berminggu-minggu kemudian.",
          },
          {
            teks: "Simpan semua log selamanya di penyimpanan panas.",
            bahas: "Biayanya meledak dan tidak semua log bernilai sama; tiering adalah jawabannya.",
          },
          {
            teks: "Hapus log lebih cepat agar penyerang tidak bisa menghapus jejak.",
            bahas: "Justru retensi pendek membantu penyerang; log harus dilindungi dari perubahan, bukan dihapus cepat.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "SIEM dibeli sebagai produk dashboard tanpa fondasi ingestion terpantau, sinkronisasi waktu, normalisasi, retensi, dan use case korelasi.",
      langkah: [
        "Pantau kesehatan ingestion per sumber, alert bila sumber kritis berhenti.",
        "NTP seragam, normalisasi skema field, enrichment identitas dan aset.",
        "Retensi bertingkat sesuai risiko dan regulasi data kesehatan.",
        "Use case korelasi prioritas diuji dengan data simulasi, bukan hanya ditulis.",
        "Tinjauan cakupan log tiap kuartal terhadap aset kritis baru.",
      ],
      hasil:
        "Dalam skenario fiktif, pola brute force lalu sukses kini memicu alert dalam 5 menit, timeline antarserver konsisten, dan investigasi bisa mundur 90 hari.",
      pelajaran: [
        "SIEM tanpa cakupan log yang terpantau memberi rasa aman palsu.",
        "Waktu yang sinkron dan field ternormalisasi adalah fondasi korelasi.",
        "Use case menentukan nilai SIEM, bukan jumlah dashboard.",
      ],
    },
  },

  33: {
    judul: "Membaca log web: pemindaian, lalu satu request yang berhasil",
    org: "Toko online fiktif di Yogyakarta",
    latar: [
      "Pemilik toko online menemukan halaman admin berubah tampilannya. Log akses web seminggu terakhir tersedia, tetapi tidak ada yang pernah membacanya. Di dalamnya ada ribuan request pemindaian dari satu IP, diikuti satu POST yang berhasil ke endpoint unggah berkas dari IP yang sama.",
      "Zona waktu log server UTC, sedangkan laporan staf memakai WIB, sehingga urutan kejadian sempat membingungkan.",
    ],
    masalah:
      "Kamu harus membaca log akses secara sistematis: frekuensi, user agent, kode status, pivot dari IP ke akun, dan menyusun timeline yang konsisten zona waktunya.",
    bukti: [
      {
        judul: "Potongan log akses (UTC)",
        isi: `203.0.113.7 - - [03:12:01] "GET /wp-admin/ HTTP/1.1" 404 "Mozilla/5.0 zgrab"
203.0.113.7 - - [03:12:02] "GET /.env HTTP/1.1" 404 "Mozilla/5.0 zgrab"
... 4.800 request serupa dalam 20 menit, hampir semua 404 ...
203.0.113.7 - - [03:34:10] "POST /api/upload HTTP/1.1" 200 "curl/8.0"
203.0.113.7 - - [03:35:02] "GET /uploads/shell.php HTTP/1.1" 200 "curl/8.0"
198.51.100.4 - - [03:40:00] "GET / HTTP/1.1" 200 "Mozilla/5.0 (pelanggan biasa)"`,
      },
      {
        judul: "Konteks tambahan",
        tabel: {
          kolom: ["Hal", "Keterangan"],
          baris: [
            ["Endpoint /api/upload", "Tidak memeriksa tipe berkas dan tidak butuh login"],
            ["Berkas terunggah", "shell.php di folder yang bisa dieksekusi web server"],
            ["Jam laporan staf", "10:40 WIB = 03:40 UTC"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Pola pemindaian",
        soal: "Ciri mana yang menunjukkan 4.800 request pertama adalah pemindaian otomatis?",
        opsi: [
          {
            teks: "Satu IP, frekuensi sangat tinggi, user agent pemindai, banyak path sensitif berbeda, hampir semua 404.",
            benar: true,
            bahas: "Frekuensi, keragaman path, user agent alat, dan dominasi 404 adalah sidik jari pemindaian. Pivot berikutnya: IP yang sama akhirnya mendapat 200.",
          },
          {
            teks: "Semua request memakai HTTPS.",
            bahas: "HTTPS tidak membedakan pemindaian dari pengguna sah.",
          },
          {
            teks: "Request terjadi malam hari.",
            bahas: "Jam saja lemah; pola frekuensi dan path yang menentukan.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 2 · Saring log dengan grep",
        soal: "Tulis perintah shell untuk menampilkan hanya baris log dari IP 203.0.113.7 yang statusnya 200 pada berkas access.log, agar request yang berhasil terlihat.",
        lang: "Shell",
        starter: "# saring IP penyerang dan status 200 dari access.log",
        checks: [
          { label: "Memakai grep pada access.log", pattern: "grep.*access\\.log" },
          { label: "Menyaring IP 203.0.113.7", pattern: "203\\.0\\.113\\.7" },
          { label: "Menyaring status 200", pattern: "200" },
        ],
        hint: "grep '203.0.113.7' access.log | grep '\" 200 '",
        solusi: "grep '203.0.113.7' access.log | grep '\" 200 '",
        bahas: "Pivot dari IP ke request berstatus 200 memisahkan kebisingan pemindaian dari keberhasilan eksploitasi. Di praktiknya tambahkan awk untuk kolom status agar tidak tertukar angka 200 di URL.",
      },
      {
        kind: "urut",
        judul: "Tahap 3 · Susun timeline",
        soal: "Urutkan langkah analisis log yang benar untuk kasus ini.",
        langkah: [
          "Samakan zona waktu semua sumber ke satu acuan dan catat konversinya",
          "Hitung frekuensi per IP, user agent, dan kode status untuk menemukan pola",
          "Pivot dari IP mencurigakan ke semua request-nya, terutama yang berstatus 200",
          "Korelasikan dengan log aplikasi dan perubahan berkas untuk menentukan dampak",
          "Tulis timeline kejadian beserta bukti pendukung tiap langkah",
        ],
        bahas: "Timeline yang konsisten zona waktu dan berbasis pivot adalah hasil utama analisis log; kesimpulan dampak harus ditopang korelasi antarlog.",
      },
    ],
    pembahasan: {
      akar: "Endpoint unggah tanpa autentikasi dan tanpa validasi tipe berkas memungkinkan berkas skrip terunggah dan dieksekusi; log ada tetapi tidak pernah dianalisis.",
      langkah: [
        "Hapus berkas berbahaya, isolasi server, periksa perubahan dan akun baru sejak waktu unggah.",
        "Unggahan wajib login, allow-list tipe berkas, simpan di luar web root, nama acak, tanpa eksekusi skrip.",
        "Alert untuk pola pemindaian dan POST unggah dari IP asing, blokir IP sumber sementara.",
        "Analisis log berkala dan retensi cukup, zona waktu dicatat eksplisit.",
        "Periksa apakah data pelanggan diakses dari server yang sama.",
      ],
      hasil:
        "Dalam skenario fiktif, timeline lengkap tersusun dalam dua jam, celah unggah ditutup, dan pemindaian berikutnya memicu alert sebelum ada yang berhasil.",
      pelajaran: [
        "Log yang tidak dibaca tidak memberi perlindungan apa pun.",
        "Frekuensi, user agent, dan kode status adalah tiga saringan pertama analisis log web.",
        "Zona waktu harus disamakan sebelum menyimpulkan urutan kejadian.",
      ],
    },
  },

  34: {
    judul: "Server kasir terenkripsi ransomware jam sibuk Sabtu",
    org: "Jaringan minimarket fiktif di Jawa Barat, 12 gerai",
    latar: [
      "Sabtu jam 10 pagi, server kasir gerai terbesar menampilkan catatan tebusan dan berkasnya terenkripsi. Kasir berhenti, antrean mengular. Manajer gerai ingin segera memformat server dan menginstal ulang agar bisa buka lagi, sementara staf IT ingin mencabut semua kabel jaringan di semua gerai.",
      "Belum diketahui apakah ransomware menyebar ke gerai lain lewat VPN antar-gerai, dan backup terakhir belum pernah diuji restore.",
    ],
    masalah:
      "Respons insiden harus berurutan: identifikasi dan containment tanpa menghancurkan bukti, eradication, lalu recovery dari backup bersih. Keputusan panik memperbesar kerugian.",
    bukti: [
      {
        judul: "Kondisi saat kejadian",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Server kasir gerai A", "Terenkripsi, catatan tebusan tampil"],
            ["Gerai lain", "Masih normal, terhubung VPN ke gerai A"],
            ["Backup", "Harian ke NAS di jaringan yang sama, belum diuji"],
            ["Log", "Belum diamankan, server masih menyala"],
          ],
        },
      },
      {
        judul: "Tekanan bisnis",
        isi: "Antrean pelanggan panjang, manajer meminta server segera diformat.\nBelum ada playbook insiden tertulis.\nKontak eskalasi vendor POS tidak diketahui siapa.",
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Urutan respons",
        soal: "Urutkan langkah respons insiden yang benar untuk jam pertama.",
        langkah: [
          "Identifikasi: konfirmasi enkripsi, catat waktu, foto layar, tentukan sistem terdampak",
          "Containment: isolasi server gerai A dari jaringan (termasuk VPN antar-gerai) tanpa mematikan daya agar bukti volatil tidak hilang",
          "Amankan bukti dan log, periksa gerai lain dan NAS backup apakah ikut terenkripsi",
          "Eradication: tentukan jalan masuk, tutup celahnya, bersihkan atau bangun ulang sistem terdampak",
          "Recovery: restore dari backup yang terverifikasi bersih, pantau ketat, lalu lessons learned",
        ],
        bahas: "Isolasi jaringan menghentikan penyebaran tanpa menghancurkan bukti di memori. Format sebelum identifikasi menghapus bukti dan bisa mengulang kejadian yang sama.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Format sekarang?",
        soal: "Manajer ingin server langsung diformat agar kasir jalan. Respons yang tepat?",
        opsi: [
          {
            teks: "Tolak format sebelum containment dan pengamanan bukti; jalankan kasir manual/sementara, karena format menghancurkan bukti jalan masuk dan backup bisa ikut terinfeksi.",
            benar: true,
            bahas: "Kecepatan buka kembali penting, tetapi memulihkan dari sumber yang belum bersih atau tanpa tahu jalan masuk berisiko enkripsi ulang. Prosedur manual sementara adalah jembatannya.",
          },
          {
            teks: "Format sekarang, urusan bukti belakangan.",
            bahas: "Tanpa bukti, jalan masuk tidak tertutup dan kejadian bisa terulang minggu depan.",
          },
          {
            teks: "Bayar tebusan agar cepat selesai.",
            bahas: "Pembayaran tidak menjamin pemulihan, mendanai kriminal, dan bisa bermasalah secara hukum; keputusan seperti ini bukan di level gerai.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Backup di NAS jaringan sama",
        soal: "Kenapa backup ke NAS di jaringan yang sama berbahaya pada insiden ini?",
        opsi: [
          {
            teks: "Ransomware yang menyebar lewat jaringan bisa mengenkripsi NAS juga; backup harus punya salinan offline/immutable dan teruji restore.",
            benar: true,
            bahas: "Backup yang selalu terhubung dengan kredensial yang sama adalah target berikutnya. Prinsip 3-2-1 dengan salinan offline atau immutable memutus rantai itu.",
          },
          {
            teks: "NAS membuat jaringan lambat.",
            bahas: "Bukan isu utamanya; keterjangkauan backup oleh ransomware yang kritis.",
          },
          {
            teks: "Backup harian terlalu sering.",
            bahas: "Frekuensi bukan masalah; isolasi dan pengujian restore yang kurang.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Tidak ada playbook insiden, segmentasi antar-gerai lemah, backup terhubung ke jaringan yang sama dan belum teruji.",
      langkah: [
        "Containment gerai A, periksa penyebaran, amankan bukti sebelum rebuild.",
        "Tutup jalan masuk (kredensial/VPN/patch), rotasi kata sandi terkait.",
        "Recovery dari backup bersih terverifikasi, kasir manual selama proses.",
        "Backup 3-2-1 dengan salinan offline/immutable dan uji restore terjadwal.",
        "Playbook insiden tertulis, kontak eskalasi, latihan tabletop untuk manajer gerai.",
      ],
      hasil:
        "Dalam skenario fiktif, gerai lain selamat karena isolasi cepat, kasir pulih dari backup dua hari sebelumnya, dan playbook membuat insiden berikutnya ditangani tanpa panik.",
      pelajaran: [
        "Containment mendahului pemulihan; bukti diamankan sebelum sistem dibersihkan.",
        "Backup yang belum diuji restore adalah harapan, bukan rencana.",
        "Playbook dan latihan membuat keputusan jam pertama tidak bergantung pada kepanikan.",
      ],
    },
  },

  35: {
    judul: "Laptop karyawan resign: bukti harus utuh untuk sengketa",
    org: "Perusahaan jasa keuangan fiktif di Jakarta",
    latar: [
      "Seorang karyawan yang resign diduga membawa data klien. Perusahaan ingin memeriksa laptopnya untuk keperluan sengketa hukum. Staf IT berinisiatif menyalakan laptop, login, dan membuka-buka berkas untuk melihat isinya, sebelum tim forensik dilibatkan.",
      "Setiap berkas yang dibuka mengubah metadata akses, dan laptop yang menyala bisa menjalankan proses yang menghapus jejak.",
    ],
    masalah:
      "Forensik digital menuntut urutan volatilitas, write blocker, forensic image dengan hash, dan chain of custody. Pemeriksaan sembarangan merusak nilai bukti.",
    bukti: [
      {
        judul: "Yang sudah terjadi",
        tabel: {
          kolom: ["Tindakan staf IT", "Dampak forensik"],
          baris: [
            ["Menyalakan dan login ke laptop", "Mengubah log, timestamp, mungkin memicu penghapusan otomatis"],
            ["Membuka berkas dokumen", "Metadata akses terakhir berubah"],
            ["Menyalin berkas ke USB pribadi", "Tanpa hash, tanpa catatan serah terima"],
          ],
        },
      },
      {
        judul: "Kebutuhan perusahaan",
        isi: "Bukti harus bisa dipertahankan di depan pihak ketiga.\nPerlu diketahui: berkas apa disalin keluar, kapan, ke mana.\nLaptop saat ini menyala dan terhubung Wi-Fi kantor.",
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Urutan volatilitas",
        soal: "Urutkan pengambilan bukti dari yang paling volatil.",
        langkah: [
          "Catat kondisi layar dan koneksi jaringan, putuskan jaringan tanpa mematikan daya",
          "Ambil image memori RAM (proses berjalan, koneksi aktif, kunci enkripsi)",
          "Buat forensic image disk melalui write blocker",
          "Hitung hash image dan cocokkan dengan hash sumber",
          "Analisis dilakukan pada salinan image, bukan pada laptop asli",
        ],
        bahas: "Data paling mudah hilang diambil duluan: RAM sebelum disk. Write blocker dan hash menjamin salinan identik dengan aslinya.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Chain of custody",
        soal: "Apa fungsi chain of custody dalam kasus ini?",
        opsi: [
          {
            teks: "Catatan siapa memegang bukti, kapan, dan untuk apa, sehingga integritas dan asal-usul bukti bisa dipertanggungjawabkan.",
            benar: true,
            bahas: "Tanpa rantai penguasaan yang tercatat, pihak lawan bisa meragukan bukti telah diubah di tengah jalan, seakurat apa pun analisisnya.",
          },
          {
            teks: "Daftar kata sandi laptop karyawan.",
            bahas: "Bukan; chain of custody adalah dokumentasi penguasaan bukti.",
          },
          {
            teks: "Urutan karyawan yang pernah memakai laptop.",
            bahas: "Riwayat pemakaian bisa relevan, tetapi bukan definisi chain of custody.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Staf IT sudah membuka berkas",
        soal: "Bagaimana menyikapi fakta staf IT sudah login dan membuka berkas sebelum forensik?",
        opsi: [
          {
            teks: "Dokumentasikan sejujurnya tindakan itu dalam catatan kasus, hentikan pemeriksaan lanjutan, dan serahkan ke proses forensik yang benar; jangan menutup-nutupi.",
            benar: true,
            bahas: "Keterbukaan soal kontaminasi awal menjaga kredibilitas sisa bukti. Menyembunyikannya jauh lebih merusak bila terbongkar.",
          },
          {
            teks: "Abaikan, toh niatnya baik.",
            bahas: "Niat baik tidak mengembalikan metadata yang berubah; dokumentasi tetap wajib.",
          },
          {
            teks: "Format laptop dan mulai dari nol.",
            bahas: "Itu menghancurkan bukti yang justru dibutuhkan perusahaan.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Tidak ada prosedur penanganan bukti digital, sehingga pemeriksaan awal yang bermaksud baik mengontaminasi bukti.",
      langkah: [
        "Hentikan pemeriksaan, isolasi jaringan, dokumentasikan kondisi dan tindakan sebelumnya.",
        "Image RAM lalu disk via write blocker, verifikasi hash, simpan asli tersegel.",
        "Chain of custody tertulis untuk setiap perpindahan bukti.",
        "Analisis pada salinan: artefak USB, log, riwayat berkas, carving bila perlu.",
        "SOP forensik dan pelatihan first responder untuk staf IT dan HR.",
      ],
      hasil:
        "Dalam skenario fiktif, artefak penyalinan ke USB tetap terbaca dari image dan dokumentasi yang jujur membuat temuan bisa dipakai dalam proses penyelesaian sengketa.",
      pelajaran: [
        "Jangan memeriksa bukti asli; buat image, verifikasi hash, analisis salinannya.",
        "Urutan volatilitas menentukan apa yang masih bisa diselamatkan.",
        "Chain of custody menjaga nilai bukti di depan pihak ketiga.",
      ],
    },
  },

  36: {
    judul: "Lampiran invoice mencurigakan di kotak masuk keuangan",
    org: "Distributor alat kesehatan fiktif di Surabaya",
    latar: [
      "Staf keuangan menerima lampiran invoice berformat dokumen dengan makro. Antivirus belum mengenalinya. Tim keamanan ingin tahu apakah berkas itu berbahaya tanpa membukanya di laptop kerja, dan indikator apa yang harus diburu di perangkat lain.",
      "Berkas yang sama ternyata terkirim ke lima staf lain.",
    ],
    masalah:
      "Analisis malware dasar menggabungkan pemeriksaan statis (hash, string, struktur) dan dinamis di sandbox terisolasi, lalu menghasilkan IOC untuk perburuan di lingkungan sendiri, bukan menjalankan berkas di produksi.",
    bukti: [
      {
        judul: "Pemeriksaan awal berkas",
        isi: `nama: Invoice_Maret.docm (ekstensi makro)
hash SHA-256: 9f2c...a41b (tidak dikenal antivirus)
string terlihat: powershell, -enc, http://contoh-domain-baru.xyz/a
ukuran: 84 KB, dibuat kemarin`,
      },
      {
        judul: "Penyebaran email",
        tabel: {
          kolom: ["Penerima", "Status"],
          baris: [
            ["Staf keuangan A", "Belum membuka, melapor"],
            ["Staf keuangan B", "Membuka, makro tidak diaktifkan"],
            ["3 staf lain", "Belum membuka"],
            ["1 staf gudang", "Mengaktifkan makro, laptop kini lambat"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Analisis aman",
        soal: "Cara yang benar menganalisis berkas ini?",
        opsi: [
          {
            teks: "Periksa statis (hash, string, makro) dan jalankan hanya di sandbox/VM terisolasi tanpa jaringan produksi, catat perilaku dan IOC-nya.",
            benar: true,
            bahas: "Analisis dinamis harus di lingkungan terisolasi yang bisa dibuang. String powershell terenkode dan URL asing sudah sinyal kuat sebelum sandbox pun.",
          },
          {
            teks: "Buka di laptop IT yang ada antivirusnya untuk melihat langsung.",
            bahas: "Antivirus sudah menyatakan tidak kenal; membuka di perangkat kerja mempertaruhkan jaringan produksi.",
          },
          {
            teks: "Kirim ke semua staf untuk ditanyakan apakah ada yang kenal.",
            bahas: "Itu menyebarkan berkas berbahaya lebih luas.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Dari sampel ke perburuan",
        soal: "Urutkan langkah setelah berkas terkonfirmasi berbahaya di sandbox.",
        langkah: [
          "Ekstrak IOC: hash berkas, domain, URL, nama proses dan kunci persistence",
          "Buru IOC di email gateway, EDR, dan log DNS untuk menemukan penerima dan perangkat terdampak lain",
          "Isolasi laptop staf gudang yang mengaktifkan makro, periksa cakupan aksesnya",
          "Blokir domain dan hash di gateway/EDR, tarik email dari semua kotak masuk",
          "Tulis aturan deteksi (Office melahirkan PowerShell) dan bagikan pelajaran ke staf",
        ],
        bahas: "Nilai analisis malware adalah IOC yang bisa diburu ke seluruh lingkungan, bukan sekadar label berbahaya pada satu berkas.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Packer dan persistence",
        soal: "Sandbox menunjukkan berkas menulis entri Run di registry dan payload-nya terenkripsi rapat. Artinya?",
        opsi: [
          {
            teks: "Ada mekanisme persistence agar malware jalan lagi setelah restart, dan packing menyulitkan analisis statis sehingga perilaku dinamis lebih menentukan.",
            benar: true,
            bahas: "Persistence dan packer adalah ciri malware matang. IOC harus mencakup kunci registry dan perilaku, bukan hanya hash yang mudah berubah.",
          },
          {
            teks: "Berkas pasti aman karena terenkripsi.",
            bahas: "Enkripsi payload justru teknik menyembunyikan isi dari pemindai.",
          },
          {
            teks: "Entri Run adalah fitur resmi dokumen invoice.",
            bahas: "Dokumen invoice sah tidak memasang dirinya untuk jalan saat login.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Makro dokumen dari pengirim asing bisa diaktifkan pengguna, dan belum ada pemblokiran makro dari internet maupun deteksi perilaku Office ke PowerShell.",
      langkah: [
        "Isolasi dan periksa laptop terdampak, reset kredensial yang dipakai di sana.",
        "Blokir makro dari berkas internet, lampiran berisiko disaring/didetonasi di gateway.",
        "Buru IOC hash, domain, dan perilaku ke semua perangkat dan kotak masuk.",
        "Aturan EDR Office melahirkan proses skrip, alert prioritas tinggi.",
        "Pelatihan singkat: laporkan lampiran mencurigakan, jangan aktifkan makro.",
      ],
      hasil:
        "Dalam skenario fiktif, hanya satu laptop terdampak, email ditarik dari semua kotak, dan percobaan serupa berikutnya terblokir di gateway.",
      pelajaran: [
        "Jangan pernah menganalisis malware di perangkat produksi.",
        "Analisis statis memberi dugaan, sandbox memberi perilaku dan IOC.",
        "Hash mudah berubah; perilaku dan infrastruktur lebih tahan lama untuk diburu.",
      ],
    },
  },

  37: {
    judul: "Feed intel 10.000 indikator, tidak satu pun relevan",
    org: "Perusahaan asuransi fiktif di Jakarta",
    latar: [
      "Tim keamanan berlangganan feed threat intelligence dan memasukkan 10.000 indikator ke firewall. Sebulan kemudian tidak ada satu pun yang cocok dengan lalu lintas perusahaan, sementara kampanye phishing bertema klaim asuransi yang menargetkan industri mereka justru tidak terpantau.",
      "Tidak ada yang mendefinisikan pertanyaan intel apa yang harus dijawab untuk perusahaan ini.",
    ],
    masalah:
      "Threat intelligence yang berguna dimulai dari kebutuhan organisasi, membedakan level strategis, taktis, operasional, dan memakai pyramid of pain: TTP lebih tahan lama daripada hash dan IP.",
    bukti: [
      {
        judul: "Kondisi program intel",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Indikator di firewall", "10.000 IP/hash, 0 kecocokan sebulan"],
            ["Pertanyaan intel tertulis", "Tidak ada"],
            ["Pemantauan kampanye industri asuransi", "Tidak ada"],
            ["Tindak lanjut laporan intel", "Tidak ada pemiliknya"],
          ],
        },
      },
      {
        judul: "Yang terlewat",
        isi: "Kampanye phishing bertema klaim asuransi beredar dua minggu.\nDomain peniru mirip nama perusahaan terdaftar 10 hari lalu.\nTidak ada yang memantau pendaftaran domain mirip merek.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Pyramid of pain",
        soal: "Indikator mana yang paling menyakitkan bagi penyerang bila diblokir/dideteksi, menurut pyramid of pain?",
        opsi: [
          {
            teks: "TTP mereka (cara beroperasi, mis. makro ke PowerShell ke beaconing), karena mengubahnya memaksa penyerang mengubah cara kerja, bukan sekadar ganti IP.",
            benar: true,
            bahas: "Hash dan IP murah diganti dalam hitungan menit. Mendeteksi perilaku/TTP memaksa penyerang beradaptasi jauh lebih mahal.",
          },
          {
            teks: "Hash berkas malware.",
            bahas: "Hash berubah dengan satu byte berbeda; ini dasar piramida, paling mudah diganti.",
          },
          {
            teks: "Alamat IP server mereka.",
            bahas: "IP mudah dipindah; lebih bernilai dari hash, tetapi jauh di bawah TTP.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Bangun program intel",
        soal: "Urutkan langkah membangun threat intelligence yang relevan.",
        langkah: [
          "Tulis pertanyaan intel prioritas: siapa menargetkan industri kami, dengan cara apa, aset apa yang diincar",
          "Pilih sumber yang menjawab pertanyaan itu (laporan industri, komunitas sektor, pemantauan domain merek)",
          "Ubah intel menjadi tindakan: aturan deteksi TTP, blokir terkurasi, peringatan ke staf terkait",
          "Ukur hasilnya: deteksi yang terpicu, kampanye yang tertangkap lebih awal",
          "Tinjau dan sesuaikan pertanyaan intel tiap kuartal",
        ],
        bahas: "Intel tanpa pertanyaan adalah kebisingan. Nilai intel diukur dari keputusan dan deteksi yang berubah karenanya.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Level intel",
        soal: "Laporan tren penipuan klaim asuransi untuk direksi dan daftar domain phishing aktif untuk tim SOC masing-masing level apa?",
        opsi: [
          {
            teks: "Tren untuk direksi adalah strategis; domain aktif untuk SOC adalah taktis/operasional yang langsung ditindaklanjuti.",
            benar: true,
            bahas: "Level intel menentukan audiens dan format: strategis untuk keputusan, taktis untuk deteksi dan blokir harian.",
          },
          {
            teks: "Keduanya strategis karena sama-sama laporan.",
            bahas: "Daftar domain aktif harus segera diblokir/diburu, bukan menunggu rapat direksi.",
          },
          {
            teks: "Keduanya tidak berguna tanpa hash.",
            bahas: "TTP dan infrastruktur kampanye justru lebih tahan lama daripada hash.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Intel dikumpulkan tanpa pertanyaan prioritas dan tanpa pemilik tindak lanjut, sehingga indikator generik menumpuk dan kampanye yang relevan terlewat.",
      langkah: [
        "Tetapkan pertanyaan intel dan pemiliknya di tim keamanan.",
        "Kurasi indikator: hanya yang relevan sektor dan terverifikasi yang masuk kontrol.",
        "Pemantauan domain mirip merek dan kampanye phishing industri asuransi.",
        "Terjemahkan TTP kampanye menjadi aturan deteksi dan materi peringatan staf.",
        "Metrik: waktu dari kampanye terdeteksi sampai kontrol terpasang.",
      ],
      hasil:
        "Dalam skenario fiktif, domain peniru berikutnya terdeteksi hari pertama terdaftar dan kampanye phishing klaim diblokir sebelum gelombang email masuk.",
      pelajaran: [
        "Threat intelligence dimulai dari pertanyaan, bukan dari feed.",
        "TTP lebih bernilai daripada hash dan IP yang cepat berganti.",
        "Intel yang tidak mengubah keputusan atau deteksi hanyalah arsip.",
      ],
    },
  },

  38: {
    judul: "Telepon mengaku IT: minta kode OTP staf keuangan",
    org: "Kantor akuntan fiktif di Bandung, 45 karyawan",
    latar: [
      "Staf keuangan menerima telepon dari orang mengaku tim IT bank, menyebut nama lengkapnya dan proyek yang sedang dikerjakan, lalu meminta kode OTP dengan alasan verifikasi keamanan. Di hari yang sama, orang tak dikenal mengikuti staf masuk lewat pintu akses (tailgating) dengan alasan lupa kartu.",
      "Informasi nama dan proyek ternyata diambil dari unggahan media sosial perusahaan.",
    ],
    masalah:
      "Rekayasa sosial menyerang manusia dengan pretexting dan informasi publik. Pertahanannya prosedur verifikasi, budaya melapor tanpa takut, dan kontrol fisik, bukan sekadar pelatihan sekali.",
    bukti: [
      {
        judul: "Dua kejadian sehari",
        tabel: {
          kolom: ["Kejadian", "Teknik", "Hasil"],
          baris: [
            ["Telepon minta OTP, tahu nama dan proyek", "Pretexting + vishing, info dari media sosial", "Staf hampir memberi, lalu melapor"],
            ["Mengikuti staf masuk pintu akses", "Tailgating", "Orang asing sampai ruang server sebelum ditanya"],
            ["Email mirip direktur minta transfer", "BEC, domain lookalike", "Berhenti di prosedur verifikasi"],
          ],
        },
      },
      {
        judul: "Kondisi pendukung",
        isi: "Tidak ada prosedur verifikasi penelepon yang mengaku IT/bank.\nStaf sungkan menegur orang asing di area kerja.\nUnggahan media sosial menyebut nama staf, proyek, dan jadwal pimpinan.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa meyakinkan",
        soal: "Kenapa telepon itu hampir berhasil meski staf sudah pernah ikut pelatihan phishing?",
        opsi: [
          {
            teks: "Penyerang memakai informasi publik yang spesifik dan otoritas palsu plus urgensi, sehingga terasa sah; pelatihan email saja tidak mencakup vishing.",
            benar: true,
            bahas: "Pretexting yang dipersonalisasi mengalahkan kewaspadaan umum. Prosedur verifikasi harus berlaku untuk semua kanal, bukan hanya email.",
          },
          {
            teks: "Stafnya kurang pintar.",
            bahas: "Menyalahkan individu mengabaikan desain prosedur; orang baik pun tertipu pretext yang rapi.",
          },
          {
            teks: "Kode OTP memang boleh dibagikan ke IT bank.",
            bahas: "Tidak pernah. OTP hanya untuk pemilik akun, siapa pun yang meminta adalah penipu.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Prosedur verifikasi",
        soal: "Urutkan respons staf yang benar saat ditelepon mengaku IT dan meminta OTP atau akses.",
        langkah: [
          "Jangan beri OTP/kata sandi/akses, akhiri percakapan dengan sopan",
          "Hubungi balik lewat nomor resmi yang sudah dikenal, bukan nomor dari penelepon",
          "Laporkan kejadian ke tim keamanan/atasan dengan waktu dan nomor penelepon",
          "Tim keamanan memperingatkan staf lain dan memeriksa apakah ada yang terlanjur memberi",
          "Catat sebagai insiden hampir terjadi untuk bahan pelatihan berikutnya",
        ],
        bahas: "Verifikasi kanal kedua dan pelaporan cepat mengubah satu percobaan menjadi peringatan untuk seluruh kantor.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Tailgating",
        soal: "Perbaikan paling efektif untuk orang asing yang mengikuti staf masuk?",
        opsi: [
          {
            teks: "Budaya menegur dengan sopan yang didukung pimpinan, pintu akses satu orang satu kartu, dan tamu wajib lapor serta didampingi.",
            benar: true,
            bahas: "Kontrol fisik gagal bila budaya sungkan. Pimpinan yang memberi contoh menegur membuat staf berani.",
          },
          {
            teks: "Pasang kamera lebih banyak.",
            bahas: "Kamera merekam kejadian, tidak mencegah orang masuk.",
          },
          {
            teks: "Larangan membawa tamu selamanya.",
            bahas: "Tidak realistis; yang dibutuhkan prosedur tamu yang ditegakkan.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Tidak ada prosedur verifikasi lintas kanal, budaya melapor dan menegur lemah, dan informasi publik perusahaan terlalu rinci.",
      langkah: [
        "Aturan tegas: OTP dan kata sandi tidak pernah diminta siapa pun, verifikasi lewat nomor resmi.",
        "Pelatihan berbasis skenario nyata kantor (vishing, BEC, tailgating), bukan hanya email.",
        "Budaya melapor tanpa hukuman; laporan cepat dipuji terbuka.",
        "Kontrol tamu dan akses fisik ditegakkan, pimpinan memberi contoh.",
        "Tinjau unggahan publik: kurangi detail nama, proyek, jadwal pimpinan.",
      ],
      hasil:
        "Dalam skenario fiktif, percobaan vishing berikutnya dilaporkan dalam lima menit dan peringatan menyebar sebelum ada yang memberi kode.",
      pelajaran: [
        "Rekayasa sosial memanfaatkan otoritas, urgensi, dan informasi publik.",
        "Prosedur verifikasi kanal kedua mengalahkan pretext yang meyakinkan.",
        "Budaya melapor adalah kontrol keamanan, bukan sekadar slogan.",
      ],
    },
  },

  39: {
    judul: "Aplikasi pembayaran dirancang tanpa batas kepercayaan",
    org: "Startup pembayaran fiktif di Jakarta",
    latar: [
      "Startup membangun aplikasi pembayaran: aplikasi mobile, API, database, dan panel admin internal semua berada di satu jaringan datar dan saling percaya penuh. Panel admin bisa diakses dari internet dengan kata sandi saja. Satu server aplikasi yang jebol berarti penyerang mencapai database dan panel admin sekaligus.",
      "Tidak ada diagram aliran data dan tidak ada pemodelan ancaman saat desain dibuat.",
    ],
    masalah:
      "Arsitektur keamanan dimulai dari diagram aliran data, batas kepercayaan, dan STRIDE per komponen, lalu zona keamanan dan ketahanan terhadap titik gagal tunggal.",
    bukti: [
      {
        judul: "Arsitektur saat ini",
        tabel: {
          kolom: ["Komponen", "Kondisi"],
          baris: [
            ["Panel admin", "Terbuka ke internet, kata sandi saja, tanpa MFA"],
            ["Jaringan", "Datar: aplikasi, database, admin satu zona"],
            ["Database", "Bisa diakses langsung dari server aplikasi dan laptop developer"],
            ["Backup dan pemulihan", "Satu server, belum ada rencana failover"],
          ],
        },
      },
      {
        judul: "Aliran data sensitif",
        isi: "Mobile -> API publik -> database transaksi\nPanel admin -> database yang sama (hak penuh)\nDeveloper -> database produksi langsung untuk debugging",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · STRIDE panel admin",
        soal: "Dengan STRIDE, ancaman utama panel admin terbuka ke internet berkatasandi saja adalah?",
        opsi: [
          {
            teks: "Spoofing dan Elevation of Privilege: siapa pun bisa mencoba menyamar sebagai admin dan langsung berhak penuh atas data transaksi.",
            benar: true,
            bahas: "STRIDE memetakan ancaman per komponen. Panel admin adalah komponen paling berhak sehingga spoofing di sana berdampak terbesar.",
          },
          {
            teks: "Denial of Service saja.",
            bahas: "DoS mungkin, tetapi pengambilalihan hak admin jauh lebih merusak.",
          },
          {
            teks: "Tidak ada ancaman karena memakai HTTPS.",
            bahas: "HTTPS melindungi saluran, bukan identitas dan hak akses di ujungnya.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Rancang ulang zona",
        soal: "Urutkan langkah perbaikan arsitektur yang benar.",
        langkah: [
          "Gambar diagram aliran data dan tandai batas kepercayaan antar komponen",
          "Pisahkan zona: publik (API), aplikasi, data, dan manajemen (admin) dengan aturan antar-zona seminimal mungkin",
          "Panel admin hanya lewat akses manajemen terautentikasi MFA dan tercatat, bukan internet terbuka",
          "Database hanya menerima koneksi dari layanan aplikasi dengan akun berhak terbatas; akses developer lewat jalur tercatat berjangka",
          "Uji ketahanan: failover, backup terpisah, dan latihan pemulihan",
        ],
        bahas: "Batas kepercayaan yang eksplisit membuat satu komponen jebol tidak otomatis menjebol semuanya.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Titik gagal tunggal",
        soal: "Satu server untuk semua layanan berarti apa bagi arsitektur ini?",
        opsi: [
          {
            teks: "Single point of failure: satu kegagalan atau kompromi menghentikan dan membahayakan seluruh layanan; perlu redundansi dan pemisahan peran.",
            benar: true,
            bahas: "Ketahanan adalah bagian arsitektur keamanan: ketersediaan dan pembatasan dampak kompromi berjalan bersama.",
          },
          {
            teks: "Lebih aman karena lebih sedikit server yang diserang.",
            bahas: "Sedikit server tetapi semuanya kritis dalam satu tempat justru memusatkan risiko.",
          },
          {
            teks: "Tidak masalah selama servernya kuat.",
            bahas: "Kekuatan spesifikasi tidak menggantikan redundansi dan segmentasi.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Desain dibuat tanpa diagram aliran data, batas kepercayaan, dan pemodelan ancaman, sehingga semua komponen saling percaya penuh.",
      langkah: [
        "Pemodelan ancaman STRIDE per komponen dan aliran data.",
        "Zona keamanan dan segmentasi dengan aturan antar-zona minimal.",
        "Akses manajemen MFA, tercatat, berjangka; hapus akses langsung database produksi.",
        "Redundansi layanan kritis dan backup terpisah teruji.",
        "Tinjauan arsitektur wajib untuk fitur yang menyentuh data pembayaran.",
      ],
      hasil:
        "Dalam skenario fiktif, simulasi server aplikasi jebol berhenti di zona aplikasi dan tidak mencapai database maupun panel admin.",
      pelajaran: [
        "Batas kepercayaan harus digambar sebelum kontrol dipilih.",
        "STRIDE membuat ancaman per komponen terlihat sistematis.",
        "Segmentasi membatasi dampak, redundansi menjaga ketersediaan.",
      ],
    },
  },

  40: {
    judul: "VPN memberi akses ke semua server, termasuk gaji direksi",
    org: "Perusahaan konsultan fiktif di Jakarta, kerja hybrid",
    latar: [
      "Semua karyawan hybrid masuk lewat VPN dan setelah terhubung bisa mencapai semua server internal, termasuk file server gaji dan database klien proyek lain. Laptop pribadi tanpa enkripsi disk juga boleh masuk. Manajemen ingin menerapkan zero trust tetapi mengira itu berarti membeli satu produk.",
      "Tidak ada pemeriksaan kondisi perangkat dan tidak ada verifikasi ulang setelah login awal.",
    ],
    masalah:
      "Zero trust berarti tidak ada kepercayaan implisit berdasarkan lokasi jaringan: setiap akses diverifikasi identitas, perangkat, dan konteksnya, dengan hak seminimal mungkin per aplikasi.",
    bukti: [
      {
        judul: "Akses saat ini",
        tabel: {
          kolom: ["Subjek", "Bisa mencapai", "Pemeriksaan"],
          baris: [
            ["Staf proyek A via VPN", "Semua server termasuk gaji dan klien B", "Kata sandi + MFA sekali di awal"],
            ["Laptop pribadi tanpa enkripsi", "Sama seperti laptop kantor", "Tidak ada cek posture"],
            ["Mantan kontraktor", "VPN masih aktif", "Tidak ada peninjauan akses"],
          ],
        },
      },
      {
        judul: "Keinginan manajemen",
        isi: "Beli produk zero trust, pasang, selesai.\nBelum ada inventaris aplikasi dan siapa butuh akses apa.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Makna zero trust",
        soal: "Pernyataan mana yang benar tentang zero trust?",
        opsi: [
          {
            teks: "Zero trust adalah model: tidak percaya berdasarkan lokasi jaringan, verifikasi eksplisit tiap akses berdasarkan identitas, perangkat, dan konteks, hak seminimal mungkin.",
            benar: true,
            bahas: "Produk bisa membantu (mis. ZTNA), tetapi tanpa inventaris aplikasi, identitas kuat, dan kebijakan per aplikasi, produk saja tidak mengubah model kepercayaan.",
          },
          {
            teks: "Zero trust adalah satu produk yang dipasang menggantikan firewall.",
            bahas: "Tidak ada satu produk yang mewujudkan seluruh model; ini arsitektur dan kebijakan.",
          },
          {
            teks: "Zero trust berarti tidak mempercayai karyawan sama sekali.",
            bahas: "Artinya verifikasi berbasis bukti tiap akses, bukan kecurigaan personal.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Migrasi bertahap",
        soal: "Urutkan langkah migrasi dari VPN datar ke zero trust.",
        langkah: [
          "Inventaris aplikasi, data, dan siapa yang benar-benar butuh akses apa",
          "Perkuat identitas: MFA tahan phishing, siklus hidup akun termasuk kontraktor",
          "Terapkan akses per aplikasi (ZTNA) dengan kebijakan identitas + posture perangkat, mulai dari aplikasi paling sensitif",
          "Mikrosegmentasi server sensitif agar tidak bisa dicapai dari segmen umum",
          "Verifikasi berkelanjutan: sesi berisiko diminta autentikasi ulang, akses ditinjau berkala",
        ],
        bahas: "Mulai dari inventaris dan identitas, lalu per aplikasi. Mengganti VPN tanpa memetakan kebutuhan akses hanya memindahkan masalah.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Posture perangkat",
        soal: "Laptop pribadi tanpa enkripsi disk meminta akses database klien. Keputusan kebijakan yang tepat?",
        opsi: [
          {
            teks: "Tolak atau batasi ke aplikasi web berisiko rendah sampai perangkat memenuhi syarat minimum (enkripsi, OS terpatch, EDR), karena konteks perangkat bagian dari verifikasi.",
            benar: true,
            bahas: "Device posture adalah sinyal kepercayaan. Identitas benar dari perangkat tidak sehat tidak cukup untuk data sensitif.",
          },
          {
            teks: "Izinkan karena kata sandi dan MFA benar.",
            bahas: "Identitas saja mengabaikan risiko perangkat yang hilang atau terinfeksi.",
          },
          {
            teks: "Izinkan asal dari IP rumah karyawan.",
            bahas: "Lokasi jaringan adalah kepercayaan implisit yang justru dihilangkan zero trust.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Kepercayaan diberikan berdasarkan posisi di dalam VPN, tanpa verifikasi perangkat, konteks, dan kebutuhan per aplikasi.",
      langkah: [
        "Inventaris aplikasi dan kebutuhan akses, cabut akses yatim kontraktor.",
        "Identitas kuat dan siklus hidup akun yang rapi.",
        "ZTNA per aplikasi dengan kebijakan identitas + posture, mulai data paling sensitif.",
        "Mikrosegmentasi dan verifikasi berkelanjutan untuk sesi berisiko.",
        "Peninjauan akses berkala dan metrik cakupan aplikasi di belakang kebijakan.",
      ],
      hasil:
        "Dalam skenario fiktif, staf proyek A hanya mencapai aplikasi proyeknya, laptop tidak sehat tertolak dari data klien, dan VPN datar dimatikan bertahap.",
      pelajaran: [
        "Zero trust adalah model verifikasi, bukan nama produk.",
        "Akses per aplikasi mengalahkan akses per jaringan.",
        "Identitas, perangkat, dan konteks dinilai bersama tiap akses.",
      ],
    },
  },

  41: {
    judul: "SOC tiga shift, alert kritis hilang di pergantian shift",
    org: "Penyedia layanan IT fiktif di Jakarta dengan SOC kecil",
    latar: [
      "SOC beroperasi tiga shift dengan enam analis. Alert kritis jam 23.50 dicatat di spreadsheet pribadi analis malam, tidak diteruskan ke shift pagi, dan baru ditindaklanjuti dua hari kemudian. Tidak ada definisi triage, eskalasi, dan SLA; MTTD dan MTTR tidak pernah diukur.",
      "Analis juga menghabiskan waktu menyalin data antar alat secara manual.",
    ],
    masalah:
      "Operasi keamanan butuh proses triage, eskalasi, serah terima shift, dan metrik. Otomasi SOAR membantu pekerjaan berulang, tetapi tidak menggantikan proses yang belum ada.",
    bukti: [
      {
        judul: "Kejadian alert hilang",
        isi: `23:50 alert kritis: login admin dari negara asing
23:55 analis malam mencatat di spreadsheet pribadi
00:00 pergantian shift tanpa serah terima tertulis
+2 hari alert ditemukan saat audit acak, akun sudah dipakai`,
      },
      {
        judul: "Kondisi operasi",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Triage dan prioritas", "Berdasarkan perasaan analis"],
            ["Eskalasi", "Tidak ada definisi kapan dan ke siapa"],
            ["Serah terima shift", "Lisan, kadang tidak ada"],
            ["Metrik MTTD/MTTR", "Tidak diukur"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Benahi operasi",
        soal: "Urutkan perbaikan operasi SOC yang benar.",
        langkah: [
          "Satu sistem tiket resmi untuk semua alert, tidak ada catatan pribadi",
          "Definisi triage: tingkat keparahan, SLA respons, dan jalur eskalasi per tingkat",
          "Serah terima shift tertulis: alert terbuka, konteks, langkah berikutnya, pemilik",
          "Ukur MTTD dan MTTR per tingkat keparahan, tinjau mingguan",
          "Otomasi tugas berulang (enrichment, pembuatan tiket) setelah proses stabil",
        ],
        bahas: "Proses dan kepemilikan dulu, otomasi kemudian. SOAR di atas proses yang kacau hanya mempercepat kekacauan.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · MTTD dan MTTR",
        soal: "Apa yang diukur MTTD dan MTTR dan kenapa penting?",
        opsi: [
          {
            teks: "MTTD rata-rata waktu sampai insiden terdeteksi, MTTR sampai tertangani/pulih; keduanya menunjukkan apakah operasi benar-benar membaik.",
            benar: true,
            bahas: "Tanpa metrik, perbaikan hanya perasaan. Pisahkan per tingkat keparahan agar alert kritis tidak tertutup rata-rata alert ringan.",
          },
          {
            teks: "Jumlah alert yang ditutup per analis untuk peringkat kinerja individu.",
            bahas: "Memeringkat individu dari jumlah tiket mendorong penutupan asal cepat, bukan kualitas.",
          },
          {
            teks: "Waktu rata-rata server menyala.",
            bahas: "Itu uptime, bukan metrik deteksi dan respons.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Threat hunting di SOC kecil",
        soal: "Dengan enam analis, bagaimana threat hunting realistis dilakukan?",
        opsi: [
          {
            teks: "Jadwalkan sesi hunting berkala berbasis hipotesis (mis. beaconing, akun dorman aktif) memakai telemetri yang ada, hasilnya menjadi aturan deteksi baru.",
            benar: true,
            bahas: "Hunting yang baik berbasis hipotesis dan menghasilkan deteksi permanen, bukan mencari tanpa arah di waktu luang.",
          },
          {
            teks: "Hunting hanya untuk perusahaan raksasa, abaikan.",
            bahas: "Skala kecil pun bisa hunting terarah beberapa jam per minggu dengan dampak besar.",
          },
          {
            teks: "Ganti semua analis dengan SOAR.",
            bahas: "Otomasi menangani yang berulang; penilaian dan hipotesis tetap pekerjaan manusia.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "SOC berjalan tanpa sistem tiket tunggal, definisi triage/eskalasi, serah terima tertulis, dan metrik.",
      langkah: [
        "Tiket resmi tunggal, larang catatan alert pribadi.",
        "Triage, SLA, eskalasi per tingkat keparahan tertulis dan dilatih.",
        "Serah terima shift tertulis dengan pemilik dan langkah berikutnya.",
        "Dashboard MTTD/MTTR dan peninjauan mingguan tanpa menyalahkan individu.",
        "Otomasi enrichment dan sesi hunting berbasis hipotesis berkala.",
      ],
      hasil:
        "Dalam skenario fiktif, tidak ada lagi alert tanpa pemilik, MTTR kritis turun dari hari ke jam, dan hunting menemukan akun dorman sebelum disalahgunakan.",
      pelajaran: [
        "Operasi keamanan adalah proses kepemilikan yang jelas, bukan sekadar alat.",
        "Serah terima shift adalah titik rawan yang harus tertulis.",
        "Metrik deteksi dan respons membuktikan perbaikan.",
      ],
    },
  },

  42: {
    judul: "Pentest tanpa scope tertulis berakhir di server produksi mitra",
    org: "Perusahaan e-commerce fiktif di Tangerang",
    latar: [
      "Perusahaan menyewa penguji untuk penetration test aplikasi belanjanya. Kesepakatan hanya lisan: uji aplikasi kami. Penguji memindai rentang IP yang ternyata sebagian milik mitra logistik, memicu alarm di mitra, dan sempat mengakses data pelanggan asli karena tidak ada aturan main soal data produksi.",
      "Laporan akhir berisi daftar temuan tanpa bukti dampak dan tanpa rencana retest.",
    ],
    masalah:
      "Pentest yang sah dan berguna dimulai dari scope dan rules of engagement tertulis, izin eksplisit, batas data dan waktu, lalu laporan yang bisa ditindaklanjuti dan diuji ulang.",
    bukti: [
      {
        judul: "Yang terjadi",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Scope dan izin", "Lisan, tanpa rentang IP/domain tertulis"],
            ["IP mitra logistik", "Ikut dipindai, mitra mengira serangan asli"],
            ["Data produksi", "Diakses penguji, tidak ada aturan penanganan"],
            ["Laporan", "Daftar temuan tanpa dampak dan retest"],
          ],
        },
      },
      {
        judul: "Temuan yang sebenarnya penting",
        isi: "Satu temuan kritis: endpoint admin tanpa autentikasi di staging yang terhubung database produksi.",
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Sebelum pentest",
        soal: "Urutkan persiapan pentest yang benar.",
        langkah: [
          "Tentukan tujuan dan scope tertulis: sistem, domain, IP, lingkungan yang boleh dan tidak boleh diuji",
          "Rules of engagement: jam pengujian, teknik terlarang, penanganan data, kontak darurat, izin tertulis pemilik sistem",
          "Siapkan akun uji dan data uji, sepakati cara membuktikan dampak tanpa mengambil data asli massal",
          "Lakukan recon dan enumerasi dalam batas scope",
          "Validasi temuan, dokumentasikan bukti secukupnya, susun laporan berdampak dan rekomendasi",
          "Perbaiki lalu retest temuan kritis untuk memastikan tertutup",
        ],
        bahas: "Izin dan batas tertulis melindungi penguji, perusahaan, dan pihak ketiga. Retest menutup lingkaran perbaikan.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · IP mitra ikut dipindai",
        soal: "Akar masalah pemindaian ke IP mitra adalah?",
        opsi: [
          {
            teks: "Scope tidak tertulis dan kepemilikan aset tidak diverifikasi, sehingga penguji tidak punya batas sah yang jelas.",
            benar: true,
            bahas: "Menguji sistem pihak lain tanpa izin mereka bisa bermasalah hukum dan merusak hubungan bisnis, seberapa pun niat baiknya.",
          },
          {
            teks: "Alat pemindai terlalu agresif.",
            bahas: "Agresivitas alat soal teknik; batas sah soal scope dan izin.",
          },
          {
            teks: "Mitra terlalu sensitif.",
            bahas: "Mitra berhak menganggap pemindaian tanpa pemberitahuan sebagai serangan.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Laporan yang berguna",
        soal: "Laporan pentest yang baik berisi apa?",
        opsi: [
          {
            teks: "Temuan dengan bukti dampak yang aman, tingkat risiko dalam konteks bisnis, langkah perbaikan, dan hasil retest setelah perbaikan.",
            benar: true,
            bahas: "Manajemen memutuskan berdasarkan dampak bisnis, engineer memperbaiki berdasarkan detail teknis, retest membuktikan perbaikan.",
          },
          {
            teks: "Sebanyak mungkin temuan agar terlihat bekerja keras.",
            bahas: "Volume tanpa prioritas membuat temuan kritis tenggelam.",
          },
          {
            teks: "Data pelanggan asli sebagai bukti keberhasilan.",
            bahas: "Bukti dampak cukup dengan data uji atau contoh minimal yang disepakati; mengambil data asli massal melanggar aturan main.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Pentest dijalankan tanpa scope, izin, dan rules of engagement tertulis, serta tanpa rencana retest.",
      langkah: [
        "Hentikan pengujian di luar scope, minta maaf dan klarifikasi ke mitra dengan bukti izin yang ada.",
        "Susun scope dan rules of engagement tertulis untuk pengujian berikutnya, verifikasi kepemilikan aset.",
        "Perbaiki temuan kritis staging-admin dan pisahkan staging dari database produksi.",
        "Aturan penanganan data uji dan bukti dampak yang aman.",
        "Retest temuan kritis dan jadwalkan pentest berkala berbasis risiko.",
      ],
      hasil:
        "Dalam skenario fiktif, pengujian ulang berjalan dalam batas jelas, temuan kritis tertutup dan terverifikasi retest, hubungan mitra pulih.",
      pelajaran: [
        "Izin tertulis dan scope adalah fondasi pentest yang sah.",
        "Buktikan dampak tanpa membahayakan data asli.",
        "Pentest tanpa retest adalah daftar masalah, bukan perbaikan.",
      ],
    },
  },

  43: {
    judul: "Scanner menemukan 2.000 kerentanan, yang kritis menunggu",
    org: "Universitas swasta fiktif di Depok",
    latar: [
      "Pemindaian kerentanan pertama menemukan 2.000 temuan. Tim IT mulai memperbaiki dari urutan laporan scanner, menghabiskan berminggu-minggu di temuan rendah pada server uji, sementara server pembayaran mahasiswa dengan kerentanan yang sudah dieksploitasi aktif di internet (KEV) belum disentuh.",
      "Tidak ada SLA perbaikan berdasarkan risiko dan tidak ada konteks kritikalitas aset.",
    ],
    masalah:
      "Manajemen kerentanan memprioritaskan berdasarkan eksploitasi aktif, paparan internet, dan kritikalitas aset, bukan sekadar skor CVSS atau urutan laporan.",
    bukti: [
      {
        judul: "Contoh temuan",
        tabel: {
          kolom: ["Temuan", "CVSS", "Konteks"],
          baris: [
            ["RCE di server pembayaran mahasiswa", "9.8", "Internet-facing, masuk katalog KEV (dieksploitasi aktif)"],
            ["Header keamanan hilang di server uji", "3.1", "Internal, data dummy"],
            ["TLS lama di server arsip", "5.3", "Internal, akses terbatas"],
            ["Patch OS tertunda di laptop staf", "7.5", "300 laptop, sebagian dibawa pulang"],
          ],
        },
      },
      {
        judul: "Kondisi proses",
        isi: "Tidak ada SLA per tingkat risiko.\nScanner hanya jalan sekali, tidak terjadwal.\nTidak ada verifikasi hasil perbaikan (rescan).",
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Prioritas perbaikan",
        soal: "Urutkan temuan dari yang harus diperbaiki duluan.",
        langkah: [
          "RCE KEV di server pembayaran internet-facing: patch atau isolasi segera, cari tanda eksploitasi",
          "Patch OS laptop staf yang dibawa pulang, dorong lewat manajemen perangkat",
          "TLS lama server arsip internal sesuai jadwal pemeliharaan",
          "Header keamanan server uji data dummy, terakhir",
        ],
        bahas: "Eksploitasi aktif + paparan internet + aset kritis mengalahkan skor semata. KEV adalah sinyal terkuat untuk bergerak sekarang.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · CVSS saja cukup?",
        soal: "Kenapa memprioritaskan hanya dari skor CVSS menyesatkan?",
        opsi: [
          {
            teks: "CVSS menilai keparahan teknis, bukan apakah sudah dieksploitasi, seberapa terekspos asetnya, dan seberapa kritis datanya bagi organisasi.",
            benar: true,
            bahas: "Prioritas nyata = keparahan x eksploitasi x paparan x kritikalitas aset. Kerentanan CVSS sedang di server pembayaran bisa lebih mendesak dari CVSS tinggi di lab tertutup.",
          },
          {
            teks: "CVSS selalu salah hitung.",
            bahas: "CVSS berguna untuk keparahan; kekurangannya adalah konteks organisasi yang memang di luar cakupannya.",
          },
          {
            teks: "Scanner tidak bisa dipercaya sama sekali.",
            bahas: "Scanner punya false positive/negative yang perlu validasi, tetapi tetap fondasi inventaris kerentanan.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Tidak bisa patch sekarang",
        soal: "Server pembayaran tidak bisa dipatch minggu ini karena ketergantungan vendor. Langkah yang benar?",
        opsi: [
          {
            teks: "Kontrol kompensasi: batasi akses jaringan ke server itu, WAF/aturan virtual patching, pemantauan ekstra, dengan tenggat patch yang tegas dan disetujui pemilik risiko.",
            benar: true,
            bahas: "Kontrol kompensasi mengurangi risiko selama menunggu patch, tetapi harus berjangka dan terdokumentasi, bukan penundaan tanpa batas.",
          },
          {
            teks: "Biarkan saja sampai vendor siap, tanpa perubahan apa pun.",
            bahas: "Kerentanan KEV internet-facing yang dibiarkan adalah undangan eksploitasi.",
          },
          {
            teks: "Matikan scanner agar temuan tidak terlihat.",
            bahas: "Menghilangkan visibilitas tidak menghilangkan risiko.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Tidak ada prioritisasi berbasis risiko, SLA, pemindaian terjadwal, dan verifikasi perbaikan.",
      langkah: [
        "Prioritas: KEV dan internet-facing dulu, lalu kritikalitas aset, baru skor CVSS.",
        "SLA perbaikan per tingkat risiko dengan eskalasi bila lewat.",
        "Pemindaian terjadwal dan rescan untuk verifikasi, tangani false positive dengan bukti.",
        "Kontrol kompensasi berjangka untuk yang belum bisa dipatch.",
        "Laporan tren: kerentanan kritis terbuka dan umur rata-ratanya.",
      ],
      hasil:
        "Dalam skenario fiktif, server pembayaran terpatch dalam 48 jam, backlog kritis habis dalam sebulan, dan temuan rendah tidak lagi mencuri waktu.",
      pelajaran: [
        "KEV dan paparan internet adalah sinyal prioritas terkuat.",
        "CVSS tanpa konteks aset menyesatkan urutan kerja.",
        "Perbaikan belum selesai sebelum rescan membuktikannya.",
      ],
    },
  },

  44: {
    judul: "Fitur reset kata sandi lolos uji fungsi, gagal uji keamanan",
    org: "Platform kursus online fiktif di Bandung",
    latar: [
      "Fitur reset kata sandi dinyatakan selesai karena uji fungsi hijau: email terkirim, kata sandi berubah. Setelah rilis, ditemukan token reset tidak kedaluwarsa, bisa dipakai berulang, dan endpoint-nya bisa dipakai menebak email terdaftar. Tidak ada abuse case dalam pengujian.",
      "Lingkungan uji juga memakai salinan data pengguna asli.",
    ],
    masalah:
      "Pengujian keamanan menambahkan abuse case, fuzzing input, dan regresi keamanan ke dalam SDLC, dengan lingkungan uji yang tidak memakai data asli.",
    bukti: [
      {
        judul: "Temuan setelah rilis",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Token reset", "Tidak kedaluwarsa, bisa dipakai berulang"],
            ["Respons email tidak terdaftar", "Berbeda jelas (enumerasi akun)"],
            ["Rate limit endpoint reset", "Tidak ada"],
            ["Data di lingkungan uji", "Salinan data pengguna asli"],
          ],
        },
      },
      {
        judul: "Cakupan uji saat ini",
        isi: "Uji fungsi: alur bahagia saja.\nTidak ada abuse case, tidak ada fuzzing.\nTemuan keamanan lama tidak menjadi uji regresi.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Abuse case",
        soal: "Abuse case yang tepat untuk fitur reset kata sandi adalah?",
        opsi: [
          {
            teks: "Penyerang memakai ulang token lama, menebak token, mengenumerasi email, dan membanjiri endpoint; sistem harus menolak semuanya dengan aman.",
            benar: true,
            bahas: "Abuse case menuliskan cara fitur disalahgunakan sebagai skenario uji, sejajar dengan use case normal.",
          },
          {
            teks: "Pengguna lupa kata sandi dua kali sehari.",
            bahas: "Itu variasi alur normal, bukan penyalahgunaan.",
          },
          {
            teks: "Email reset masuk folder spam.",
            bahas: "Masalah deliverability, bukan keamanan fitur.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 2 · Uji regresi token sekali pakai",
        soal: "Tulis uji (gaya Jest) bernama token reset hanya bisa dipakai sekali: pakai token lewat resetPassword(token), lalu pemakaian kedua harus menolak (rejects). Anggap helper buatTokenReset() dan resetPassword() tersedia.",
        lang: "JavaScript",
        starter: "test('token reset hanya bisa dipakai sekali', async () => {\n  // tulis ujinya\n})",
        checks: [
          { label: "Membuat token reset", pattern: "buatTokenReset" },
          { label: "Memakai token pertama kali", pattern: "resetPassword\\(\\s*token" },
          { label: "Pemakaian kedua ditolak", pattern: "rejects" },
        ],
        hint: "const token = await buatTokenReset(); await resetPassword(token, 'baru'); await expect(resetPassword(token, 'lain')).rejects.toThrow()",
        solusi: "test('token reset hanya bisa dipakai sekali', async () => {\n  const token = await buatTokenReset()\n  await resetPassword(token, 'KataSandiBaru1!')\n  await expect(resetPassword(token, 'KataSandiLain1!')).rejects.toThrow()\n})",
        bahas: "Temuan keamanan yang sudah diperbaiki wajib menjadi uji regresi agar tidak kambuh diam-diam di rilis berikutnya.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Data asli di lingkungan uji",
        soal: "Kenapa memakai salinan data pengguna asli di lingkungan uji berbahaya?",
        opsi: [
          {
            teks: "Lingkungan uji biasanya lebih longgar akses dan pemantauannya, sehingga data asli di sana memperluas permukaan kebocoran tanpa kebutuhan nyata.",
            benar: true,
            bahas: "Gunakan data sintetis atau teranonimkan. Data asli di uji adalah risiko privasi dan keamanan yang tidak perlu.",
          },
          {
            teks: "Membuat uji berjalan lebih lambat saja.",
            bahas: "Kecepatan bukan isu utamanya; paparan data yang kritis.",
          },
          {
            teks: "Tidak masalah bila server ujinya sama kuatnya.",
            bahas: "Dalam praktiknya kontrol uji hampir selalu lebih lemah, dan prinsip minimisasi data tetap dilanggar.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Definisi selesai hanya mencakup alur bahagia; tidak ada abuse case, fuzzing, regresi keamanan, dan data uji tidak aman.",
      langkah: [
        "Perbaiki token: sekali pakai, kedaluwarsa singkat, acak kuat, respons seragam anti-enumerasi, rate limit.",
        "Abuse case wajib untuk fitur autentikasi dan data sensitif.",
        "Fuzzing input pada endpoint publik, temuan lama menjadi regresi otomatis.",
        "Data uji sintetis/teranonimkan, akses lingkungan uji diperketat.",
        "Syarat keamanan masuk definition of done dan gerbang rilis.",
      ],
      hasil:
        "Dalam skenario fiktif, abuse case menangkap tiga cacat sebelum rilis berikutnya dan regresi keamanan berjalan di setiap pipeline.",
      pelajaran: [
        "Uji fungsi hijau tidak berarti fitur aman.",
        "Abuse case dan regresi keamanan adalah bagian pengujian, bukan tambahan sukarela.",
        "Data asli tidak punya tempat di lingkungan uji.",
      ],
    },
  },

  45: {
    judul: "Aplikasi mobile menyimpan token di penyimpanan biasa",
    org: "Aplikasi layanan lapangan fiktif di Surabaya",
    latar: [
      "Aplikasi Android untuk teknisi lapangan menyimpan token akses dan data pelanggan di SharedPreferences biasa, menerima semua sertifikat TLS saat mode debug yang ikut terilis, dan meminta izin lokasi serta kontak yang tidak dibutuhkan. Deep link aplikasi bisa membuka halaman pembayaran tanpa pemeriksaan.",
      "Teknisi memakai ponsel pribadi yang sebagian sudah di-root.",
    ],
    masalah:
      "Keamanan mobile mencakup penyimpanan aman (Keystore), validasi sertifikat, izin seminimal mungkin, deep link yang diverifikasi, dan kebijakan perangkat untuk data perusahaan.",
    bukti: [
      {
        judul: "Temuan aplikasi",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Token dan data pelanggan", "SharedPreferences teks biasa"],
            ["Validasi sertifikat TLS", "Dimatikan di build rilis (sisa debug)"],
            ["Izin", "Lokasi dan kontak, tidak dipakai fitur"],
            ["Deep link pembayaran", "Terbuka tanpa autentikasi ulang"],
          ],
        },
      },
      {
        judul: "Konteks perangkat",
        isi: "Ponsel pribadi teknisi, sebagian di-root.\nTidak ada MDM, tidak ada pemisahan data kerja dan pribadi.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Penyimpanan token",
        soal: "Tempat yang benar menyimpan token akses di Android adalah?",
        opsi: [
          {
            teks: "Penyimpanan terenkripsi dengan kunci di Android Keystore (mis. EncryptedSharedPreferences), token berumur pendek dengan refresh yang bisa dicabut.",
            benar: true,
            bahas: "Keystore melindungi kunci dengan perangkat keras bila tersedia. Teks biasa di SharedPreferences terbaca siapa pun yang menguasai perangkat atau backup-nya.",
          },
          {
            teks: "SharedPreferences biasa asal nama berkasnya tidak mencolok.",
            bahas: "Mengaburkan nama bukan enkripsi.",
          },
          {
            teks: "Di dalam kode aplikasi sebagai konstanta.",
            bahas: "Rahasia di dalam aplikasi bisa diekstrak siapa pun yang mengunduhnya.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Sertifikat tidak divalidasi",
        soal: "Dampak mematikan validasi sertifikat TLS di aplikasi rilis?",
        opsi: [
          {
            teks: "Penyerang di jaringan yang sama (Wi-Fi publik) bisa menyamar sebagai server dan membaca/mengubah lalu lintas aplikasi, termasuk token.",
            benar: true,
            bahas: "Tanpa validasi sertifikat, TLS hanya mengenkripsi ke siapa pun yang menjawab. Ini sisa debug yang tidak boleh sampai rilis.",
          },
          {
            teks: "Aplikasi jadi lebih cepat dan itu saja.",
            bahas: "Kecepatan bukan alasan menukar autentikasi server.",
          },
          {
            teks: "Hanya berpengaruh di jaringan kantor.",
            bahas: "Justru jaringan asing seperti Wi-Fi publik yang paling berbahaya.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 3 · Perbaikan menyeluruh",
        soal: "Urutkan langkah perbaikan keamanan mobile ini.",
        langkah: [
          "Cabut token yang beredar, pindahkan penyimpanan ke Keystore terenkripsi, token berumur pendek",
          "Aktifkan validasi sertifikat penuh, pertimbangkan certificate pinning untuk API sendiri",
          "Pangkas izin ke yang benar-benar dipakai, jelaskan alasannya ke pengguna",
          "Deep link sensitif wajib autentikasi dan validasi parameter",
          "Kebijakan perangkat: deteksi root untuk data sensitif, MDM/pemisahan profil kerja, hapus jarak jauh data kerja",
        ],
        bahas: "Perbaikan berurutan dari rahasia yang sudah terekspos, saluran, izin, permukaan deep link, sampai kebijakan perangkat.",
      },
    ],
    pembahasan: {
      akar: "Aplikasi dibangun tanpa standar keamanan mobile: penyimpanan biasa, validasi TLS mati, izin berlebih, deep link terbuka, perangkat tak terkelola.",
      langkah: [
        "Rotasi token, penyimpanan Keystore, sesi bisa dicabut dari server.",
        "Validasi sertifikat dan pinning, hapus kode debug dari rilis.",
        "Izin minimal dan transparan, deep link terautentikasi.",
        "MDM/profil kerja, deteksi root, wipe data kerja jarak jauh.",
        "Uji keamanan mobile (OWASP MASVS) sebelum rilis besar.",
      ],
      hasil:
        "Dalam skenario fiktif, token tidak lagi terbaca dari backup perangkat, serangan Wi-Fi publik gagal di validasi sertifikat, dan ponsel hilang bisa dihapus data kerjanya saja.",
      pelajaran: [
        "Rahasia di ponsel butuh Keystore, bukan teks biasa.",
        "Validasi sertifikat adalah separuh nilai TLS.",
        "Izin dan deep link adalah permukaan serangan yang sering dilupakan.",
      ],
    },
  },

  46: {
    judul: "Kamera CCTV pabrik ikut menyerang internet",
    org: "Pabrik makanan fiktif di Cikarang",
    latar: [
      "Penyedia internet memperingatkan pabrik bahwa alamat IP mereka ikut membanjiri situs lain. Pelakunya 40 kamera CCTV dan DVR dengan kata sandi bawaan pabrik, terbuka ke internet untuk dilihat dari rumah, firmware tidak pernah diperbarui. Kamera berada di jaringan yang sama dengan server produksi.",
      "Perangkat IoT itu kini bagian dari botnet.",
    ],
    masalah:
      "Keamanan IoT dimulai dari mengganti kredensial bawaan, tidak mengekspos perangkat ke internet, segmentasi jaringan perangkat, dan pembaruan firmware.",
    bukti: [
      {
        judul: "Kondisi perangkat",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Kata sandi kamera/DVR", "Bawaan pabrik, sama semua"],
            ["Akses dari rumah", "Port forwarding langsung ke DVR"],
            ["Firmware", "Tidak pernah diperbarui sejak pasang"],
            ["Jaringan", "Satu segmen dengan server produksi"],
          ],
        },
      },
      {
        judul: "Lalu lintas keluar",
        isi: "40 kamera mengirim banjir paket ke satu situs luar.\nNormalnya kamera hanya mengirim ke DVR lokal.\nTidak ada pemantauan lalu lintas keluar perangkat IoT.",
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Tangani botnet",
        soal: "Urutkan langkah penanganan yang benar.",
        langkah: [
          "Putuskan akses internet perangkat IoT dan tutup port forwarding segera",
          "Segmentasikan kamera/DVR ke VLAN perangkat tersendiri tanpa akses ke server produksi",
          "Ganti semua kredensial bawaan dengan kata sandi unik, nonaktifkan layanan tidak perlu (Telnet/UPnP)",
          "Perbarui firmware dari sumber resmi, ganti perangkat yang tidak lagi didukung",
          "Akses lihat dari rumah lewat VPN/ZTNA terautentikasi, pantau lalu lintas keluar perangkat",
        ],
        bahas: "Containment dulu (putus internet), lalu segmentasi dan kredensial. Perangkat yang tidak bisa diperbarui harus diganti atau diisolasi ketat.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Kenapa IoT jadi botnet",
        soal: "Kenapa kamera dan DVR menjadi sasaran favorit botnet?",
        opsi: [
          {
            teks: "Kredensial bawaan yang sama di jutaan perangkat, selalu menyala, jarang diperbarui, dan sering diekspos ke internet.",
            benar: true,
            bahas: "Kombinasi itu membuat pemindaian otomatis menemukan dan mengambil alih perangkat dalam skala besar, seperti pola Mirai.",
          },
          {
            teks: "Kamera punya prosesor paling kuat.",
            bahas: "Justru lemah; jumlah dan kelalaian pengamanannya yang dimanfaatkan.",
          },
          {
            teks: "Karena merekam video.",
            bahas: "Fungsi video bukan penyebabnya; kredensial dan eksposur yang menentukan.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Segmentasi perangkat",
        soal: "Manfaat utama VLAN tersendiri untuk perangkat IoT?",
        opsi: [
          {
            teks: "Perangkat yang jebol tidak bisa menjangkau server produksi dan hanya boleh bicara ke tujuan yang memang dibutuhkan.",
            benar: true,
            bahas: "Segmentasi membatasi ledakan kompromi IoT yang memang sulit diamankan sekuat server.",
          },
          {
            teks: "Membuat video lebih jernih.",
            bahas: "Kualitas video bukan tujuan segmentasi keamanan.",
          },
          {
            teks: "Menghilangkan kebutuhan kata sandi.",
            bahas: "Kredensial unik tetap wajib; segmentasi adalah lapisan tambahan.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Perangkat IoT dipasang dengan kredensial bawaan, diekspos ke internet, tanpa segmentasi dan pembaruan.",
      langkah: [
        "Inventaris semua perangkat IoT dan pemiliknya, termasuk yang dipasang vendor.",
        "Kredensial unik, matikan layanan tidak perlu, firmware terbarui atau perangkat diganti.",
        "VLAN perangkat dengan aturan keluar seminimal mungkin, tanpa port forwarding.",
        "Akses jarak jauh lewat VPN/ZTNA MFA, pemantauan lalu lintas keluar anomali.",
        "Syarat keamanan IoT dalam pengadaan: dukungan pembaruan dan kredensial unik.",
      ],
      hasil:
        "Dalam skenario fiktif, banjir keluar berhenti hari yang sama, kamera hanya bicara ke DVR, dan pemindaian berikutnya tidak menemukan apa pun terbuka.",
      pelajaran: [
        "Kredensial bawaan yang terekspos internet adalah undangan botnet.",
        "Perangkat IoT harus diasumsikan lemah dan disegmentasi.",
        "Inventaris perangkat adalah prasyarat mengamankannya.",
      ],
    },
  },

  47: {
    judul: "Formulir pendaftaran meminta KTP untuk buletin email",
    org: "Lembaga kursus fiktif di Yogyakarta",
    latar: [
      "Lembaga kursus meminta nomor KTP, tanggal lahir, dan alamat lengkap hanya untuk berlangganan buletin email. Data tersimpan tanpa enkripsi di spreadsheet yang dibagikan ke semua staf pemasaran. Seorang peserta meminta datanya dihapus dan tidak ada yang tahu caranya.",
      "Tidak ada pemberitahuan privasi yang jelas dan tidak ada penanggung jawab data pribadi.",
    ],
    masalah:
      "Perlindungan data pribadi menuntut minimisasi, tujuan yang jelas, pembatasan akses, hak subjek data, dan kesiapan notifikasi kebocoran, sejalan UU PDP Indonesia.",
    bukti: [
      {
        judul: "Praktik data saat ini",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Data buletin", "KTP, tanggal lahir, alamat lengkap (tidak relevan)"],
            ["Penyimpanan", "Spreadsheet dibagikan ke semua staf pemasaran"],
            ["Permintaan hapus data", "Tidak ada prosedur"],
            ["Pemberitahuan privasi", "Tidak ada"],
          ],
        },
      },
      {
        judul: "Risiko nyata",
        isi: "Satu akun staf bocor = seluruh data identitas peserta bocor.\nData KTP bernilai tinggi untuk penipuan identitas.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Minimisasi data",
        soal: "Perbaikan minimisasi yang benar untuk buletin email?",
        opsi: [
          {
            teks: "Minta hanya email (dan nama panggilan bila perlu) karena itulah yang dibutuhkan tujuan buletin; data identitas tidak dikumpulkan sama sekali.",
            benar: true,
            bahas: "Data yang tidak dikumpulkan tidak bisa bocor. Minimisasi adalah kontrol privasi paling efektif.",
          },
          {
            teks: "Tetap minta KTP tetapi enkripsi spreadsheet-nya.",
            bahas: "Enkripsi membantu, tetapi mengumpulkan data tak relevan tetap melanggar minimisasi dan tujuan.",
          },
          {
            teks: "Minta lebih banyak data agar sekalian lengkap.",
            bahas: "Kebalikan dari minimisasi dan memperbesar dampak kebocoran.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Tata kelola data",
        soal: "Urutkan langkah membenahi perlindungan data lembaga ini.",
        langkah: [
          "Inventaris data pribadi: apa, di mana, untuk tujuan apa, siapa mengakses",
          "Hapus data berlebih yang sudah terkumpul dan batasi akses berdasarkan kebutuhan",
          "Tulis pemberitahuan privasi yang jujur dan prosedur hak subjek data (akses, koreksi, hapus)",
          "Amankan penyimpanan: enkripsi, akses tercatat, retensi dan penghapusan terjadwal",
          "Siapkan rencana respons kebocoran termasuk notifikasi sesuai UU PDP",
        ],
        bahas: "Inventaris dulu, lalu minimisasi dan hak subjek data. Rencana kebocoran disiapkan sebelum kejadian, bukan saat panik.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Permintaan penghapusan",
        soal: "Peserta meminta datanya dihapus. Sikap yang benar?",
        opsi: [
          {
            teks: "Verifikasi identitas peminta secukupnya, hapus data dari sistem aktif dan tandai untuk penghapusan backup sesuai retensi, lalu konfirmasikan ke peserta.",
            benar: true,
            bahas: "Hak penghapusan adalah hak subjek data. Prosedur harus mencakup salinan dan backup, bukan hanya baris spreadsheet utama.",
          },
          {
            teks: "Abaikan karena data sudah terlanjur terkumpul.",
            bahas: "Mengabaikan hak subjek data melanggar kewajiban pengendali data.",
          },
          {
            teks: "Minta peserta mengirim foto KTP dulu untuk verifikasi.",
            bahas: "Mengumpulkan data identitas tambahan untuk menghapus data adalah ironi yang harus dihindari; verifikasi secukupnya saja.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Data dikumpulkan tanpa minimisasi dan tujuan, disimpan terbuka, tanpa hak subjek data dan rencana kebocoran.",
      langkah: [
        "Minimisasi formulir dan hapus data berlebih yang sudah ada.",
        "Inventaris dan klasifikasi data, akses seminimal mungkin dan tercatat.",
        "Pemberitahuan privasi, dasar pemrosesan, prosedur hak subjek data.",
        "Enkripsi, retensi, penghapusan terjadwal termasuk backup.",
        "Rencana notifikasi kebocoran sesuai UU PDP dan latihan respons.",
      ],
      hasil:
        "Dalam skenario fiktif, formulir buletin tinggal email, data identitas lama terhapus, dan permintaan penghapusan selesai dalam hitungan hari.",
      pelajaran: [
        "Data yang tidak dikumpulkan adalah data paling aman.",
        "Tujuan menentukan data yang boleh diminta.",
        "Hak subjek data butuh prosedur nyata, bukan janji.",
      ],
    },
  },

  48: {
    judul: "Rilis fitur pembayaran tanpa peninjauan keamanan",
    org: "Fintech fiktif di Jakarta, tim 30 engineer",
    latar: [
      "Tim merilis fitur transfer baru langsung ke produksi pada Jumat malam. Tidak ada peninjauan desain keamanan, tidak ada security champion di tim, dan temuan scanner kritis diabaikan karena mengejar tenggat. Seninnya ditemukan celah otorisasi yang memungkinkan transfer dari akun orang lain.",
      "Tidak ada gerbang rilis keamanan dan tidak ada proses disclosure yang jelas.",
    ],
    masalah:
      "Secure SDLC memasukkan keamanan ke tiap tahap: peninjauan desain, definition of done, gerbang rilis, dan champion di tim, tanpa menghentikan kecepatan rilis secara membabi buta.",
    bukti: [
      {
        judul: "Proses rilis saat ini",
        tabel: {
          kolom: ["Tahap", "Kondisi"],
          baris: [
            ["Desain fitur sensitif", "Tanpa peninjauan ancaman"],
            ["Definition of done", "Tidak memuat syarat keamanan"],
            ["Scanner kritis", "Boleh diabaikan demi tenggat, tanpa persetujuan risiko"],
            ["Rilis Jumat malam", "Tanpa rencana rollback dan pemantauan ekstra"],
          ],
        },
      },
      {
        judul: "Akibatnya",
        isi: "Celah otorisasi transfer ditemukan pihak luar hari Senin.\nTidak ada jalur disclosure, laporan masuk ke media sosial.",
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Secure SDLC",
        soal: "Urutkan penanaman keamanan ke siklus pengembangan.",
        langkah: [
          "Peninjauan desain dan pemodelan ancaman untuk fitur sensitif sebelum kode ditulis",
          "Syarat keamanan dalam definition of done: abuse case, otorisasi objek, logging",
          "Pemeriksaan otomatis di pipeline (SAST, SCA, secret scanning) dengan gerbang untuk temuan kritis",
          "Peninjauan kode berisiko tinggi oleh security champion atau tim keamanan",
          "Rilis bertahap dengan pemantauan dan rollback, lalu pembelajaran pasca-insiden",
        ],
        bahas: "Keamanan paling murah di tahap desain dan paling mahal setelah rilis. Gerbang pipeline menangkap yang otomatis, manusia menilai yang kontekstual.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Security champion",
        soal: "Peran security champion di tim produk adalah?",
        opsi: [
          {
            teks: "Engineer di tim yang menjadi penghubung keamanan: membantu peninjauan desain, mengangkat risiko lebih awal, menyebarkan praktik aman.",
            benar: true,
            bahas: "Champion memperluas jangkauan tim keamanan kecil ke tiap tim produk tanpa menjadi polisi yang menghambat.",
          },
          {
            teks: "Orang yang bertanggung jawab atas semua keamanan sendirian.",
            bahas: "Keamanan tetap tanggung jawab bersama; champion adalah penghubung dan penggerak.",
          },
          {
            teks: "Penandatangan persetujuan rilis saja.",
            bahas: "Perannya jauh lebih awal dan lebih membimbing daripada stempel akhir.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Temuan kritis vs tenggat",
        soal: "Temuan scanner kritis muncul sehari sebelum tenggat rilis fitur pembayaran. Keputusan yang sehat?",
        opsi: [
          {
            teks: "Eskalasi ke pemilik risiko bisnis dengan pilihan jelas: tunda, rilis terbatas dengan kontrol kompensasi, atau terima risiko tertulis berjangka; bukan diabaikan diam-diam engineer.",
            benar: true,
            bahas: "Penerimaan risiko adalah keputusan bisnis yang eksplisit dan berjangka, bukan keputusan diam-diam di level pelaksana.",
          },
          {
            teks: "Abaikan karena tenggat lebih penting.",
            bahas: "Itulah yang menghasilkan insiden Senin pagi dalam kasus ini.",
          },
          {
            teks: "Matikan scanner agar tidak ada temuan.",
            bahas: "Menghilangkan sinyal tidak menghilangkan celah.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Keamanan tidak tertanam di SDLC: tanpa peninjauan desain, syarat selesai, gerbang rilis, dan jalur disclosure.",
      langkah: [
        "Perbaiki celah otorisasi, audit transaksi sejak rilis, komunikasikan ke pengguna terdampak.",
        "Peninjauan desain dan abuse case wajib fitur sensitif, champion per tim.",
        "Definition of done dan gerbang pipeline untuk temuan kritis dengan jalur penerimaan risiko tertulis.",
        "Rilis bertahap, pemantauan, rollback teruji; hindari rilis besar Jumat malam.",
        "Jalur disclosure yang jelas dan respons yang menghargai pelapor.",
      ],
      hasil:
        "Dalam skenario fiktif, fitur berikutnya tertangkap celahnya di peninjauan desain, dan laporan pihak luar masuk lewat jalur disclosure resmi.",
      pelajaran: [
        "Keamanan di desain lebih murah daripada insiden setelah rilis.",
        "Gerbang rilis butuh jalur penerimaan risiko yang eksplisit.",
        "Security champion menyebarkan keamanan ke tiap tim.",
      ],
    },
  },

  49: {
    judul: "CTF kampus: flag tersembunyi di berkas yang tampak biasa",
    org: "Komunitas keamanan kampus fiktif di Malang",
    latar: [
      "Komunitas kampus mengadakan CTF jeopardy untuk pemula. Satu soal forensik memberi berkas gambar yang tampak biasa, satu soal web memberi aplikasi latihan, dan satu peserta tergoda memindai server kampus asli karena mengira itu bagian soal.",
      "Panitia belum menulis aturan main yang tegas soal batas target.",
    ],
    masalah:
      "CTF yang baik mengajarkan keterampilan dalam batas yang jelas: hanya target soal yang boleh diserang, encoding bukan enkripsi, dan writeup adalah bagian belajar.",
    bukti: [
      {
        judul: "Soal dan kejadian",
        tabel: {
          kolom: ["Hal", "Keterangan"],
          baris: [
            ["Soal forensik", "Gambar PNG, flag diduga tersembunyi di dalamnya"],
            ["Soal web", "Aplikasi latihan khusus CTF di server panitia"],
            ["Peserta memindai server kampus asli", "Mengira termasuk soal, panitia menghentikan"],
            ["Aturan tertulis", "Belum ada batas target dan larangan"],
          ],
        },
      },
      {
        judul: "Petunjuk soal gambar",
        isi: "Ukuran berkas jauh lebih besar dari gambar sejenis.\nString acak panjang terlihat di akhir berkas.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Batas target",
        soal: "Sikap yang benar soal peserta yang memindai server kampus asli?",
        opsi: [
          {
            teks: "Hentikan dan tegaskan: hanya target yang dinyatakan panitia yang boleh diuji; sistem lain di luar izin, apa pun niatnya.",
            benar: true,
            bahas: "Etika dan hukum keamanan dimulai dari izin dan scope. CTF mengajarkan keterampilan sekaligus batasnya.",
          },
          {
            teks: "Biarkan, namanya juga belajar.",
            bahas: "Belajar tanpa izin pada sistem orang lain adalah pelanggaran, bukan latihan.",
          },
          {
            teks: "Beri poin bonus karena inisiatif.",
            bahas: "Memberi hadiah pada pelanggaran batas mengajarkan kebiasaan berbahaya.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Bedah berkas gambar",
        soal: "Urutkan langkah awal menganalisis berkas gambar soal forensik.",
        langkah: [
          "Periksa tipe berkas sebenarnya dan metadata (file, exiftool)",
          "Cari string terbaca di dalam berkas (strings)",
          "Periksa data tersembunyi: steganografi, berkas tersisip, potongan setelah akhir gambar (binwalk)",
          "Dekode temuan yang ter-encode (mis. Base64) dan verifikasi format flag",
          "Tulis writeup: langkah, alat, dan pelajaran",
        ],
        bahas: "Mulai dari yang sederhana dan tidak merusak: metadata dan string sering memberi jalan sebelum teknik stego yang rumit.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Encoding vs enkripsi",
        soal: "String acak panjang di berkas ternyata Base64. Pernyataan yang benar?",
        opsi: [
          {
            teks: "Base64 adalah encoding, bukan enkripsi: siapa pun bisa mendekodenya tanpa kunci, jadi tidak memberi kerahasiaan.",
            benar: true,
            bahas: "Encoding mengubah bentuk, enkripsi menyembunyikan isi dengan kunci. Mengira Base64 aman adalah miskonsepsi klasik.",
          },
          {
            teks: "Base64 adalah enkripsi lemah yang butuh kunci pendek.",
            bahas: "Tidak ada kunci sama sekali pada Base64.",
          },
          {
            teks: "Base64 hanya bisa dibaca komputer pembuatnya.",
            bahas: "Formatnya publik dan dekodernya tersedia di mana-mana.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "CTF berjalan tanpa aturan batas target tertulis, padahal semangat peserta bisa melampaui izin.",
      langkah: [
        "Aturan tertulis: target yang boleh diuji, larangan menyerang infrastruktur dan peserta lain, sanksi jelas.",
        "Lingkungan soal terisolasi dari jaringan kampus asli.",
        "Kategori jeopardy bertingkat untuk pemula sampai lanjut.",
        "Sesi writeup bersama setelah lomba agar semua belajar dari solusi.",
        "Jalur etika: bagaimana keterampilan CTF dipakai sah di dunia kerja.",
      ],
      hasil:
        "Dalam skenario fiktif, CTF berikutnya berjalan tanpa insiden batas, dan writeup peserta menjadi bahan belajar komunitas.",
      pelajaran: [
        "Izin dan scope adalah aturan pertama keamanan ofensif maupun CTF.",
        "Encoding bukan enkripsi.",
        "Writeup mengubah kemenangan sesaat menjadi pembelajaran permanen.",
      ],
    },
  },

  50: {
    judul: "Lulusan baru ingin jadi pentester, portofolionya kosong",
    org: "Lulusan SMK fiktif di Cilacap yang ingin masuk keamanan siber",
    latar: [
      "Seorang lulusan baru ingin bekerja sebagai pentester tetapi belum punya pengalaman, lab, atau portofolio. Ia tergoda mengambil sertifikasi mahal yang belum tentu sesuai, dan melamar semua lowongan senior. Ia juga belum tahu perbedaan peran SOC analyst, security engineer, pentester, dan GRC.",
      "Anggarannya terbatas dan ia belajar otodidak dari rumah.",
    ],
    masalah:
      "Karier keamanan siber dibangun bertahap: fondasi IT, lab rumahan yang aman, portofolio writeup, sertifikasi sesuai tahap, dan target peran pemula yang realistis.",
    bukti: [
      {
        judul: "Kondisi saat ini",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Fondasi jaringan dan Linux", "Dasar, belum praktik"],
            ["Lab dan portofolio", "Belum ada"],
            ["Sertifikasi yang diincar", "Mahal dan level lanjut"],
            ["Lowongan yang dilamar", "Pentester senior"],
          ],
        },
      },
      {
        judul: "Sumber daya",
        isi: "Laptop menengah, internet rumah.\nWaktu belajar 2 jam per hari.\nAnggaran kursus terbatas.",
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Urutan membangun karier",
        soal: "Urutkan langkah realistis 12 bulan pertama.",
        langkah: [
          "Kuasai fondasi: jaringan, Linux, Windows, cara kerja web, lewat kursus dan praktik",
          "Bangun home lab terisolasi: VM target latihan dan alat analisis, semua dalam jaringan sendiri",
          "Kerjakan CTF pemula dan tulis writeup rapi sebagai portofolio",
          "Ambil sertifikasi tingkat pemula yang diakui bila anggaran memungkinkan",
          "Lamar peran pintu masuk (SOC analyst tier 1, IT support keamanan, magang) sambil terus belajar",
        ],
        bahas: "Fondasi dan bukti praktik mendahului sertifikasi mahal. Peran pintu masuk memberi pengalaman yang tidak bisa digantikan teori.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Memilih peran",
        soal: "Perbedaan peran yang benar adalah?",
        opsi: [
          {
            teks: "SOC analyst memantau dan menriage alert, security engineer membangun kontrol, pentester menguji dengan izin, GRC mengelola risiko dan kepatuhan.",
            benar: true,
            bahas: "Mengetahui peta peran membantu memilih jalur belajar dan lowongan yang sesuai minat serta tahap.",
          },
          {
            teks: "Semua peran keamanan isinya meretas.",
            bahas: "Mayoritas pekerjaan keamanan justru defensif: memantau, membangun, dan mengelola risiko.",
          },
          {
            teks: "GRC tidak butuh pengetahuan teknis sama sekali.",
            bahas: "GRC yang baik memahami teknologi cukup dalam untuk menilai risiko secara nyata.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Portofolio yang meyakinkan",
        soal: "Portofolio pemula yang paling meyakinkan perekrut adalah?",
        opsi: [
          {
            teks: "Writeup CTF dan lab yang menunjukkan cara berpikir, dokumentasi home lab, dan kontribusi komunitas, semuanya jujur soal batas izin.",
            benar: true,
            bahas: "Perekrut menilai cara berpikir dan komunikasi dari writeup. Klaim tanpa bukti dan tangkapan layar alat saja tidak meyakinkan.",
          },
          {
            teks: "Daftar alat yang pernah dibuka.",
            bahas: "Nama alat tanpa konteks pemecahan masalah tidak menunjukkan kemampuan.",
          },
          {
            teks: "Cerita berhasil masuk sistem orang lain tanpa izin.",
            bahas: "Itu tanda bahaya etika dan hukum, bukan portofolio.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Target peran dan sertifikasi tidak sesuai tahap, tanpa fondasi dan bukti praktik.",
      langkah: [
        "Peta belajar fondasi 3-6 bulan dengan target mingguan terukur.",
        "Home lab terisolasi dan aman, dokumentasikan pembangunannya.",
        "CTF pemula dan writeup berkala sebagai portofolio publik.",
        "Sertifikasi pemula sesuai anggaran dan target peran.",
        "Lamar peran pintu masuk, siapkan cerita lab dan writeup untuk wawancara.",
      ],
      hasil:
        "Dalam skenario fiktif, setahun kemudian ia punya portofolio writeup, lab terdokumentasi, dan diterima sebagai SOC analyst tier 1.",
      pelajaran: [
        "Fondasi IT adalah pintu masuk keamanan siber.",
        "Portofolio writeup membuktikan cara berpikir.",
        "Peran pemula yang realistis mempercepat pengalaman nyata.",
      ],
    },
  },

  51: {
    judul: "Wi-Fi kantor bernama sama, karyawan tersambung ke yang palsu",
    org: "Kantor cabang fiktif di Bekasi",
    latar: [
      "Karyawan mengeluh Wi-Fi kantor lambat dan halaman login email tampil beda. Pemeriksaan menemukan access point asing memancarkan nama SSID yang sama persis dengan Wi-Fi kantor, tanpa kata sandi, sinyal lebih kuat di ruang rapat. Beberapa laptop tersambung ke sana.",
      "Wi-Fi kantor sendiri masih WPA2 dengan kata sandi bersama yang tidak pernah diganti dan WPS aktif.",
    ],
    masalah:
      "Evil twin memanfaatkan SSID sama dan kepercayaan perangkat. Pertahanannya WPA3/802.1X, mematikan WPS, survei nirkabel, dan kewaspadaan halaman login palsu.",
    bukti: [
      {
        judul: "Hasil survei nirkabel",
        tabel: {
          kolom: ["SSID", "BSSID", "Keamanan", "Catatan"],
          baris: [
            ["KantorWiFi", "AA:BB:CC:01", "WPA2 kata sandi bersama", "AP resmi lantai 2"],
            ["KantorWiFi", "DE:AD:BE:02", "Terbuka tanpa kata sandi", "AP asing dekat ruang rapat, sinyal kuat"],
            ["KantorWiFi-5G", "AA:BB:CC:03", "WPA2", "AP resmi"],
          ],
        },
      },
      {
        judul: "Gejala karyawan",
        isi: "Halaman login email meminta kata sandi ulang dengan tampilan sedikit beda.\nDua karyawan sudah memasukkan kata sandi.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Evil twin",
        soal: "Apa yang terjadi pada laptop yang tersambung AP asing itu?",
        opsi: [
          {
            teks: "Lalu lintasnya lewat perangkat penyerang yang bisa menyajikan halaman login palsu dan memanen kata sandi; SSID sama membuat perangkat dan pengguna tertipu.",
            benar: true,
            bahas: "Evil twin adalah rogue AP yang meniru jaringan sah. Tanpa autentikasi jaringan yang kuat, nama SSID saja tidak membuktikan keaslian.",
          },
          {
            teks: "Tidak apa-apa karena internet tetap jalan.",
            bahas: "Internet jalan justru karena penyerang meneruskan lalu lintas sambil mengintip dan memalsukan halaman.",
          },
          {
            teks: "Laptop otomatis aman karena memakai HTTPS di semua situs.",
            bahas: "HTTPS membantu, tetapi halaman palsu dan peringatan sertifikat yang diabaikan tetap memanen kata sandi.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Tangani dan cegah",
        soal: "Urutkan langkah penanganan evil twin ini.",
        langkah: [
          "Reset kata sandi dua karyawan yang memasukkan kredensial, aktifkan MFA, periksa sesi login mereka",
          "Lacak dan singkirkan AP asing, dokumentasikan lokasi dan waktunya",
          "Migrasi Wi-Fi kantor ke WPA3 dan autentikasi 802.1X per pengguna/perangkat, matikan WPS",
          "Survei nirkabel berkala dan alert rogue AP dengan SSID menyerupai",
          "Edukasi karyawan: jaringan kantor tidak pernah meminta kata sandi email di halaman web",
        ],
        bahas: "Kredensial yang sudah dipanen ditangani duluan, lalu sumber AP, lalu perbaikan autentikasi jaringan agar peniruan tidak mudah terulang.",
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Konfigurasi AP yang aman",
        soal: "Tulis potongan konfigurasi hostapd yang aman: ssid=KantorWiFi, wpa=2 dengan key management WPA-PSK-SHA256 dan SAE (WPA3 transition), ieee80211w=1 (protected management frames), dan wps_state=0.",
        lang: "Konfigurasi",
        starter: "ssid=KantorWiFi\n# lengkapi keamanan WPA3 dan matikan WPS",
        checks: [
          { label: "Mengaktifkan WPA", pattern: "wpa\\s*=\\s*2" },
          { label: "Memakai SAE/WPA3", pattern: "SAE" },
          { label: "Protected management frames aktif", pattern: "ieee80211w\\s*=\\s*[12]" },
          { label: "WPS dimatikan", pattern: "wps_state\\s*=\\s*0" },
        ],
        hint: "wpa=2, wpa_key_mgmt=WPA-PSK-SHA256 SAE, ieee80211w=1, wps_state=0",
        solusi: "ssid=KantorWiFi\nwpa=2\nwpa_key_mgmt=WPA-PSK-SHA256 SAE\nieee80211w=1\nwps_state=0",
        bahas: "WPA3-SAE dan protected management frames menyulitkan peniruan dan deauthentication; WPS dimatikan karena PIN-nya lemah. Untuk kantor, 802.1X per pengguna lebih baik lagi daripada kata sandi bersama.",
      },
    ],
    pembahasan: {
      akar: "Wi-Fi kata sandi bersama WPA2 dan WPS aktif, tanpa pemantauan rogue AP, sehingga evil twin mudah meniru dan memanen kata sandi.",
      langkah: [
        "Reset kredensial terdampak, MFA, periksa sesi dan aturan email mereka.",
        "Singkirkan AP asing, survei dan alert rogue AP berkala.",
        "WPA3 dan 802.1X, matikan WPS, pisahkan Wi-Fi tamu dari jaringan internal.",
        "Edukasi halaman login palsu dan cara melaporkan Wi-Fi mencurigakan.",
        "Sertifikat dan autentikasi jaringan agar perangkat menolak AP peniru.",
      ],
      hasil:
        "Dalam skenario fiktif, AP asing hilang, kata sandi terpanen sudah tidak berlaku, dan survei berikutnya langsung mengalert SSID peniru.",
      pelajaran: [
        "Nama SSID bukan bukti keaslian jaringan.",
        "WPA3/802.1X dan mematikan WPS adalah fondasi Wi-Fi kantor.",
        "Survei nirkabel berkala menemukan rogue AP sebelum memanen korban.",
      ],
    },
  },

  52: {
    judul: "Email tagihan palsu dari domain mirip perusahaan",
    org: "Perusahaan konstruksi fiktif di Semarang",
    latar: [
      "Bagian keuangan menerima email tagihan dari alamat yang tampak seperti domain perusahaan sendiri, meminta pembayaran ke rekening baru. Domain perusahaan ternyata belum memasang DMARC, SPF-nya longgar, dan DKIM tidak aktif di semua layanan pengirim.",
      "Email palsu itu lolos karena tidak ada yang memeriksa autentikasi pengirim.",
    ],
    masalah:
      "SPF, DKIM, dan DMARC bersama-sama membuktikan pengirim sah dan memberi instruksi penolakan untuk yang palsu, ditambah prosedur verifikasi pembayaran.",
    bukti: [
      {
        judul: "Kondisi autentikasi email",
        tabel: {
          kolom: ["Mekanisme", "Kondisi"],
          baris: [
            ["SPF", "Ada tetapi diakhiri +all (semua boleh)"],
            ["DKIM", "Hanya di satu layanan, aplikasi tagihan belum"],
            ["DMARC", "Tidak ada record"],
            ["Email palsu", "From memakai domain perusahaan, dari server asing"],
          ],
        },
      },
      {
        judul: "Isi email palsu",
        isi: "Tagihan mendesak, rekening tujuan baru.\nTanda tangan meniru direktur keuangan.\nHampir dibayar, berhenti karena nominal tidak biasa.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · SPF +all",
        soal: "Kenapa SPF yang diakhiri +all tidak berguna?",
        opsi: [
          {
            teks: "Karena +all menyatakan semua server boleh mengirim atas nama domain, sehingga pemeriksaan SPF selalu lulus termasuk untuk penipu.",
            benar: true,
            bahas: "SPF harus menyebut server pengirim sah secara spesifik dan diakhiri -all atau ~all sesuai tahap penerapan.",
          },
          {
            teks: "Karena SPF hanya untuk email masuk.",
            bahas: "SPF memeriksa apakah server pengirim berhak memakai domain pengirim; itu relevan di sisi penerima.",
          },
          {
            teks: "Karena +all membuat email lambat.",
            bahas: "Masalahnya keamanan autentikasi, bukan kecepatan.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 2 · Record DMARC",
        soal: "Tulis record TXT DMARC untuk domain perusahaan pada tahap penegakan penuh: v=DMARC1; p=reject; rua=mailto:dmarc@contoh.id; adkim=s; aspf=s",
        lang: "DNS",
        starter: "_dmarc.contoh.id. IN TXT \"...\"",
        checks: [
          { label: "Versi DMARC1", pattern: "v=DMARC1" },
          { label: "Kebijakan reject", pattern: "p=reject" },
          { label: "Alamat laporan rua", pattern: "rua=mailto:" },
        ],
        hint: "_dmarc.contoh.id. IN TXT \"v=DMARC1; p=reject; rua=mailto:dmarc@contoh.id; adkim=s; aspf=s\"",
        solusi: "_dmarc.contoh.id. IN TXT \"v=DMARC1; p=reject; rua=mailto:dmarc@contoh.id; adkim=s; aspf=s\"",
        bahas: "DMARC p=reject memerintahkan penerima menolak email yang gagal autentikasi selaras. Terapkan bertahap: p=none untuk memantau laporan, lalu quarantine, lalu reject setelah semua pengirim sah beres SPF/DKIM-nya.",
      },
      {
        kind: "urut",
        judul: "Tahap 3 · Penerapan bertahap",
        soal: "Urutkan penerapan autentikasi email yang aman.",
        langkah: [
          "Inventaris semua layanan yang mengirim email atas nama domain",
          "Perbaiki SPF spesifik dan aktifkan DKIM di semua layanan pengirim",
          "Pasang DMARC p=none dengan laporan rua, pantau pengirim yang belum selaras",
          "Naikkan ke p=quarantine lalu p=reject setelah bersih",
          "Prosedur verifikasi pembayaran dan perubahan rekening lewat kanal kedua tetap berlaku",
        ],
        bahas: "Langsung reject tanpa inventaris bisa menolak email sah sendiri. Laporan DMARC menunjukkan siapa saja yang mengirim atas nama domainmu.",
      },
    ],
    pembahasan: {
      akar: "Autentikasi email tidak diterapkan dengan benar sehingga domain perusahaan mudah dipalsukan untuk penipuan pembayaran.",
      langkah: [
        "Inventaris pengirim sah, SPF spesifik -all, DKIM semua layanan.",
        "DMARC bertahap sampai p=reject dengan pemantauan laporan.",
        "Gateway email: sandbox lampiran, penulisan ulang URL, peringatan pengirim eksternal.",
        "Prosedur verifikasi pembayaran kanal kedua dan pelatihan BEC.",
        "Pantau domain lookalike yang meniru nama perusahaan.",
      ],
      hasil:
        "Dalam skenario fiktif, email palsu berikutnya ditolak penerima karena DMARC, dan laporan DMARC mengungkap layanan lama yang belum ber-DKIM.",
      pelajaran: [
        "SPF, DKIM, DMARC bekerja sebagai satu kesatuan.",
        "DMARC diterapkan bertahap berbasis laporan.",
        "Autentikasi email tidak menggantikan prosedur verifikasi pembayaran.",
      ],
    },
  },

  53: {
    judul: "Ransomware mengenkripsi file server dan mengancam membocorkan data",
    org: "Kantor hukum fiktif di Jakarta, 80 karyawan",
    latar: [
      "Pagi hari file server kantor hukum terenkripsi dan penyerang mengancam membocorkan dokumen klien bila tebusan tidak dibayar (double extortion). Jalan masuk diduga VPN tanpa MFA dengan kata sandi lama karyawan. Backup ada tetapi terhubung ke jaringan dan sebagian ikut terenkripsi.",
      "Dokumen klien sangat sensitif sehingga tekanan untuk membayar besar.",
    ],
    masalah:
      "Pertahanan ransomware berlapis: MFA akses jarak jauh, segmentasi, EDR, backup 3-2-1 offline teruji, dan rencana respons termasuk kewajiban notifikasi, bukan keputusan membayar yang panik.",
    bukti: [
      {
        judul: "Kondisi pertahanan",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["VPN", "Tanpa MFA, akun mantan karyawan masih aktif"],
            ["Segmentasi", "File server satu jaringan dengan semua laptop"],
            ["Backup", "Ke NAS jaringan sama, sebagian terenkripsi, belum uji restore"],
            ["EDR", "Hanya antivirus biasa"],
          ],
        },
      },
      {
        judul: "Ancaman penyerang",
        isi: "Enkripsi file server + ancaman bocor dokumen klien.\nTenggat pembayaran 72 jam.\nBelum diketahui data benar-benar diambil atau hanya gertakan.",
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Respons jam pertama",
        soal: "Urutkan langkah respons yang benar.",
        langkah: [
          "Isolasi sistem terdampak dari jaringan, nonaktifkan akun VPN mencurigakan dan mantan karyawan",
          "Amankan bukti dan log, tentukan cakupan: sistem dan data apa yang diakses/diambil",
          "Libatkan pimpinan, penasihat hukum, dan asuransi siber bila ada; nilai kewajiban notifikasi klien/regulator",
          "Pulihkan dari backup bersih terverifikasi setelah jalan masuk ditutup",
          "Komunikasi jujur dan terukur ke klien terdampak sesuai kewajiban, tanpa mengarang kepastian",
        ],
        bahas: "Containment dan penentuan cakupan mendahului pemulihan dan komunikasi. Keputusan soal tebusan adalah keputusan hukum dan bisnis tingkat pimpinan, bukan teknis semata.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Double extortion",
        soal: "Kenapa backup yang baik saja tidak menyelesaikan ancaman bocor data?",
        opsi: [
          {
            teks: "Backup memulihkan ketersediaan, tetapi data yang sudah diambil penyerang tetap bisa dibocorkan; pencegahan eksfiltrasi dan deteksi dini sama pentingnya.",
            benar: true,
            bahas: "Double extortion menyerang kerahasiaan sekaligus ketersediaan. Segmentasi, pemantauan keluar, dan MFA mengurangi peluang data diambil sejak awal.",
          },
          {
            teks: "Backup selalu ikut terenkripsi.",
            bahas: "Backup offline/immutable tidak ikut terenkripsi; masalah bocor data tetap terpisah.",
          },
          {
            teks: "Membayar pasti menghapus data curian.",
            bahas: "Tidak ada jaminan penyerang menghapus salinannya; pembayaran juga berisiko hukum.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Pencegahan terpenting",
        soal: "Lapisan pencegahan mana yang paling langsung menutup jalan masuk kasus ini?",
        opsi: [
          {
            teks: "MFA untuk semua akses jarak jauh, nonaktifkan akun yatim, segmentasi file server, EDR dengan deteksi perilaku, backup 3-2-1 offline teruji.",
            benar: true,
            bahas: "Jalan masuknya identitas lemah; lapisannya harus menutup identitas, pergerakan lateral, eksekusi, dan pemulihan sekaligus.",
          },
          {
            teks: "Melarang karyawan memakai email.",
            bahas: "Tidak realistis dan bukan jalan masuk kasus ini.",
          },
          {
            teks: "Membeli server file yang lebih besar.",
            bahas: "Kapasitas tidak menutup celah identitas dan segmentasi.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Akses jarak jauh tanpa MFA dengan akun yatim, jaringan datar, dan backup terhubung yang belum teruji.",
      langkah: [
        "Containment, cakupan, bukti, dan penilaian kewajiban notifikasi bersama penasihat hukum.",
        "Tutup jalan masuk: MFA, akun yatim mati, patch, segmentasi file server.",
        "EDR perilaku dan pemantauan eksfiltrasi data keluar.",
        "Backup 3-2-1 dengan salinan offline/immutable dan uji restore berkala.",
        "Playbook ransomware dan latihan tabletop pimpinan.",
      ],
      hasil:
        "Dalam skenario fiktif, layanan pulih dari backup offline, klien terdampak dinotifikasi sesuai kewajiban, dan akses jarak jauh kini bermFA dengan akun terinventaris.",
      pelajaran: [
        "Ransomware modern menyerang ketersediaan dan kerahasiaan sekaligus.",
        "MFA akses jarak jauh dan akun yatim adalah titik lemah klasik.",
        "Backup offline teruji adalah fondasi pemulihan tanpa tebusan.",
      ],
    },
  },

  54: {
    judul: "Akun layanan lama punya hak Domain Admin",
    org: "Perusahaan manufaktur fiktif di Karawang dengan Active Directory",
    latar: [
      "Audit Active Directory menemukan akun layanan lama untuk aplikasi yang sudah pensiun masih berhak Domain Admin, kata sandinya tidak pernah diganti sejak 2019, dan bisa diminta tiket Kerberos-nya (kerberoasting). Administrator juga login Domain Admin di laptop harian untuk membaca email.",
      "LAPS belum diterapkan sehingga kata sandi admin lokal sama di semua komputer.",
    ],
    masalah:
      "Keamanan AD menuntut tiering administrasi, akun layanan berhak minimal dengan kata sandi panjang terkelola, LAPS, dan pemantauan jalur serangan ke Domain Admin.",
    bukti: [
      {
        judul: "Temuan AD",
        tabel: {
          kolom: ["Temuan", "Risiko"],
          baris: [
            ["Akun layanan pensiun = Domain Admin", "Satu kata sandi bocor = seluruh domain"],
            ["Kata sandi akun layanan sejak 2019, lemah", "Kerberoasting dan cracking offline"],
            ["Domain Admin login di laptop harian", "Kredensial admin terekspos di perangkat berisiko"],
            ["Admin lokal sama semua komputer, tanpa LAPS", "Satu komputer jebol = semua komputer"],
          ],
        },
      },
      {
        judul: "Konteks",
        isi: "Tidak ada tiering: admin server dan admin workstation tercampur.\nLog perubahan grup Domain Admins tidak dimonitor.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kerberoasting",
        soal: "Kenapa akun layanan ber-SPN dengan kata sandi lemah berbahaya?",
        opsi: [
          {
            teks: "Pengguna domain biasa bisa meminta tiket layanan yang terenkripsi dengan hash kata sandi akun itu, lalu memecahkannya offline tanpa terdeteksi.",
            benar: true,
            bahas: "Kerberoasting memanfaatkan desain Kerberos: tiket layanan bisa diminta siapa pun yang terautentikasi. Kata sandi akun layanan harus sangat panjang dan acak, idealnya gMSA terkelola otomatis.",
          },
          {
            teks: "Karena SPN membuat akun terlihat di internet.",
            bahas: "SPN adalah pendaftaran layanan di AD, bukan eksposur internet.",
          },
          {
            teks: "Karena akun layanan tidak bisa memakai MFA.",
            bahas: "Itu faktor pendukung, tetapi mekanisme kerberoasting adalah permintaan tiket dan cracking offline.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Rapikan AD",
        soal: "Urutkan langkah perbaikan keamanan AD.",
        langkah: [
          "Cabut hak Domain Admin akun layanan pensiun, nonaktifkan akun yang tidak dipakai",
          "Akun layanan aktif memakai gMSA/kata sandi panjang acak terrotasi, hak seminimal mungkin",
          "Terapkan tiering: akun admin terpisah per tingkat, Domain Admin hanya login di perangkat administrasi khusus",
          "Aktifkan LAPS agar kata sandi admin lokal unik per komputer",
          "Monitor perubahan grup istimewa dan permintaan tiket mencurigakan, tinjau jalur serangan berkala",
        ],
        bahas: "Kurangi hak berlebih dulu, lalu pisahkan tingkat administrasi agar kredensial tingkat tinggi tidak terekspos di perangkat rendah.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Tiering",
        soal: "Inti model tiering administrasi AD adalah?",
        opsi: [
          {
            teks: "Kredensial tingkat tinggi tidak pernah dipakai login di tingkat lebih rendah, sehingga kompromi workstation tidak mencuri kredensial Domain Admin.",
            benar: true,
            bahas: "Tiering memutus jalur pencurian kredensial berjenjang yang menjadi jalan favorit menuju Domain Admin.",
          },
          {
            teks: "Membagi karyawan berdasarkan jabatan.",
            bahas: "Tiering soal tingkat sistem dan kredensial administrasi, bukan jabatan karyawan.",
          },
          {
            teks: "Membuat banyak domain agar aman.",
            bahas: "Jumlah domain bukan intinya; pemisahan kredensial per tingkat yang menentukan.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Hak istimewa menumpuk tanpa peninjauan: akun layanan Domain Admin, tanpa tiering, tanpa LAPS, tanpa pemantauan grup istimewa.",
      langkah: [
        "Inventaris akun istimewa dan layanan, cabut yang tidak perlu.",
        "gMSA dan kata sandi layanan panjang terrotasi, hak minimal.",
        "Tiering dan perangkat administrasi khusus (PAW) untuk tingkat tertinggi.",
        "LAPS, GPO hardening, matikan protokol lama yang tidak perlu.",
        "Alert perubahan Domain Admins dan analitik jalur serangan berkala.",
      ],
      hasil:
        "Dalam skenario fiktif, jumlah Domain Admin tinggal dua akun terkelola, kerberoasting tidak lagi menghasilkan kata sandi yang bisa dipecahkan, dan satu workstation jebol tidak merambat.",
      pelajaran: [
        "Akun layanan berhak besar adalah jalan pintas menuju Domain Admin.",
        "Tiering melindungi kredensial tertinggi dari perangkat terendah.",
        "LAPS memutus penyebaran lateral lewat admin lokal bersama.",
      ],
    },
  },

  55: {
    judul: "Pod aplikasi bisa membaca secret semua namespace",
    org: "Startup logistik fiktif menjalankan Kubernetes di cloud",
    latar: [
      "Cluster Kubernetes startup berjalan dengan RBAC longgar: service account aplikasi bisa membaca secret di semua namespace, pod berjalan sebagai root dengan privileged, tidak ada network policy sehingga semua pod bisa saling bicara, dan image ditarik dari registry publik tanpa pemindaian.",
      "Satu pod yang jebol berpotensi menguasai cluster.",
    ],
    masalah:
      "Keamanan Kubernetes berlapis: RBAC seminimal mungkin, pod security non-root, network policy, secret terkelola, dan image terverifikasi.",
    bukti: [
      {
        judul: "Kondisi cluster",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["RBAC service account aplikasi", "Baca secret semua namespace"],
            ["Pod", "Root, privileged, tanpa batas sumber daya"],
            ["Network policy", "Tidak ada, semua pod saling terhubung"],
            ["Image", "Registry publik, tanpa scan dan tanda tangan"],
          ],
        },
      },
      {
        judul: "Secret yang terekspos",
        isi: "Secret database produksi dan kunci API pembayaran\nterbaca dari pod aplikasi pengujian.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · RBAC berlebih",
        soal: "Kenapa service account aplikasi yang bisa membaca semua secret sangat berbahaya?",
        opsi: [
          {
            teks: "Kompromi satu pod memberi penyerang kredensial semua layanan, mengubah insiden aplikasi menjadi penguasaan cluster dan data.",
            benar: true,
            bahas: "RBAC harus seminimal mungkin per namespace dan per kebutuhan. Token service account adalah kredensial yang ikut terbawa di setiap pod.",
          },
          {
            teks: "Membuat cluster lambat.",
            bahas: "Dampak utamanya adalah luas kompromi, bukan performa.",
          },
          {
            teks: "Secret memang untuk dibagikan ke semua pod.",
            bahas: "Secret hanya untuk layanan yang membutuhkannya.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 2 · Network policy default deny",
        soal: "Tulis NetworkPolicy Kubernetes bernama default-deny di namespace produksi yang menolak semua ingress dan egress (podSelector kosong, policyTypes Ingress dan Egress, tanpa aturan allow).",
        lang: "YAML",
        starter: "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: default-deny\n  namespace: produksi\nspec:\n  # lengkapi",
        checks: [
          { label: "podSelector kosong untuk semua pod", pattern: "podSelector:\\s*\\{\\}" },
          { label: "policyTypes mencakup Ingress", pattern: "Ingress" },
          { label: "policyTypes mencakup Egress", pattern: "Egress" },
        ],
        hint: "spec: podSelector: {} lalu policyTypes: [Ingress, Egress] tanpa ingress/egress rules berarti tolak semua.",
        solusi: "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: default-deny\n  namespace: produksi\nspec:\n  podSelector: {}\n  policyTypes:\n    - Ingress\n    - Egress",
        bahas: "Default deny adalah fondasi; setelah itu tambahkan aturan allow spesifik per layanan (mis. aplikasi ke database port 5432). Tanpa network policy, satu pod jebol bebas memindai seluruh cluster.",
      },
      {
        kind: "urut",
        judul: "Tahap 3 · Rapikan cluster",
        soal: "Urutkan langkah perbaikan keamanan cluster.",
        langkah: [
          "Persempit RBAC per namespace dan kebutuhan, rotasi secret yang terekspos",
          "Pod security: non-root, tanpa privileged, read-only filesystem, batas sumber daya, admission control menegakkannya",
          "Network policy default deny lalu allow spesifik antarlayanan",
          "Image dari registry tepercaya, dipindai kerentanan, ditandatangani dan diverifikasi",
          "Secret lewat manajer secret eksternal, audit log API server dipantau",
        ],
        bahas: "Identitas dan hak dulu, lalu batas pod, jaringan, rantai pasok image, dan pemantauan control plane.",
      },
    ],
    pembahasan: {
      akar: "Cluster dibangun untuk kecepatan tanpa RBAC minimal, pod security, network policy, dan verifikasi image.",
      langkah: [
        "RBAC seminimal mungkin, service account terpisah per layanan, rotasi secret terekspos.",
        "Pod Security Standards dan admission control, non-root tanpa privileged.",
        "Network policy default deny dengan allow spesifik.",
        "Registry tepercaya, pemindaian dan penandatanganan image, SBOM.",
        "Audit log dan deteksi runtime untuk perilaku pod anomali.",
      ],
      hasil:
        "Dalam skenario fiktif, pod pengujian tidak lagi membaca secret produksi dan simulasi pod jebol terkurung di namespace-nya.",
      pelajaran: [
        "Token service account adalah kredensial; beri hak seminimal mungkin.",
        "Default deny network policy membatasi pergerakan lateral di cluster.",
        "Image tak terverifikasi adalah rantai pasok yang terbuka.",
      ],
    },
  },

  56: {
    judul: "Bucket S3 laporan pelanggan terbuka ke publik",
    org: "Perusahaan jasa pengiriman fiktif memakai AWS",
    latar: [
      "Bucket S3 berisi laporan pelanggan ternyata bisa diakses publik karena kebijakan bucket yang longgar dan Block Public Access tidak aktif. Kunci akses IAM developer juga tertanam di repositori kode dan berhak AdministratorAccess. CloudTrail tidak aktif di semua region.",
      "Peneliti keamanan luar melaporkan bucket itu lewat email.",
    ],
    masalah:
      "Keamanan AWS bertumpu pada IAM seminimal mungkin, bucket privat secara bawaan, CloudTrail menyeluruh, dan deteksi konfigurasi berbahaya.",
    bukti: [
      {
        judul: "Temuan AWS",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Bucket laporan pelanggan", "Publik, Block Public Access mati"],
            ["Kunci IAM developer", "AdministratorAccess, tertanam di repo kode"],
            ["CloudTrail", "Hanya satu region, log tidak terpusat"],
            ["Root account", "Tanpa MFA, dipakai harian"],
          ],
        },
      },
      {
        judul: "Laporan peneliti",
        isi: "Bucket bisa didaftar dan diunduh tanpa login.\nBerisi nama, alamat, nomor telepon pelanggan.",
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Tangani paparan",
        soal: "Urutkan langkah penanganan yang benar.",
        langkah: [
          "Tutup akses publik bucket dan aktifkan Block Public Access tingkat akun",
          "Cabut dan rotasi kunci IAM yang tertanam di repo, periksa pemakaiannya di log",
          "Aktifkan CloudTrail semua region ke bucket log terpusat yang terkunci, MFA untuk root dan berhenti memakai root harian",
          "Nilai cakupan data yang terekspos dan kewajiban notifikasi pelanggan",
          "Pasang deteksi konfigurasi (mis. Security Hub/Config) dan alert perubahan kebijakan publik",
        ],
        bahas: "Tutup paparan dan cabut kredensial bocor duluan, lalu visibilitas dan penilaian dampak. Menghapus repo saja tidak mencabut kunci yang sudah tersalin.",
      },
      {
        kind: "kode",
        judul: "Tahap 2 · Kebijakan IAM seminimal mungkin",
        soal: "Tulis kebijakan IAM JSON yang hanya mengizinkan s3:GetObject dan s3:PutObject pada bucket arsip-laporan awalan laporan/* (Resource arn:aws:s3:::arsip-laporan/laporan/*), tanpa aksi lain.",
        lang: "JSON",
        starter: "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": []\n}",
        checks: [
          { label: "Effect Allow", pattern: "\"Effect\"\\s*:\\s*\"Allow\"" },
          { label: "Aksi GetObject dan PutObject", pattern: "s3:GetObject[\\s\\S]*s3:PutObject|s3:PutObject[\\s\\S]*s3:GetObject" },
          { label: "Resource terbatas awalan laporan", pattern: "arn:aws:s3:::arsip-laporan/laporan/\\*" },
          { label: "Tanpa wildcard aksi penuh", pattern: "^(?![\\s\\S]*\"Action\"\\s*:\\s*\"\\*\")[\\s\\S]*$" },
        ],
        hint: "Statement berisi Effect Allow, Action [s3:GetObject, s3:PutObject], Resource arn:aws:s3:::arsip-laporan/laporan/*",
        solusi: "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Allow\",\n    \"Action\": [\"s3:GetObject\", \"s3:PutObject\"],\n    \"Resource\": \"arn:aws:s3:::arsip-laporan/laporan/*\"\n  }]\n}",
        bahas: "Kebijakan seminimal mungkin menyebut aksi dan sumber daya spesifik. AdministratorAccess untuk developer harian adalah kebalikan prinsip ini.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Kunci di repo",
        soal: "Kunci akses yang sudah tertanam di repositori harus diperlakukan bagaimana?",
        opsi: [
          {
            teks: "Anggap bocor: cabut/rotasi segera, periksa log pemakaian, lalu pakai kredensial sementara (role) dan secret scanning agar tidak terulang.",
            benar: true,
            bahas: "Menghapus dari repo tidak menarik salinan yang sudah terkloning atau terpindai bot. Rotasi adalah satu-satunya penutup.",
          },
          {
            teks: "Hapus barisnya dari repo, selesai.",
            bahas: "Riwayat git dan salinan lain tetap menyimpan kunci itu.",
          },
          {
            teks: "Ganti nama variabelnya agar tidak ketahuan.",
            bahas: "Mengaburkan bukan mencabut kredensial bocor.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Konfigurasi cloud longgar: bucket publik, IAM berhak penuh dengan kunci bocor, root tanpa MFA, audit log tidak menyeluruh.",
      langkah: [
        "Block Public Access akun, bucket privat, enkripsi dan versioning sesuai kebutuhan.",
        "IAM seminimal mungkin, role kredensial sementara, secret scanning di repo.",
        "Root bermFA dan tidak dipakai harian, SCP menjaga pagar organisasi.",
        "CloudTrail semua region terpusat, deteksi ancaman dan konfigurasi berbahaya.",
        "Penilaian dampak paparan dan notifikasi sesuai kewajiban data pribadi.",
      ],
      hasil:
        "Dalam skenario fiktif, bucket tertutup dalam satu jam, kunci bocor tercabut, dan konfigurasi publik berikutnya langsung mengalert.",
      pelajaran: [
        "Bucket privat harus menjadi bawaan yang dijaga pagar akun.",
        "Kredensial bocor wajib dirotasi, bukan sekadar dihapus.",
        "CloudTrail menyeluruh adalah syarat investigasi cloud.",
      ],
    },
  },

  57: {
    judul: "Login Microsoft 365 dari dua negara dalam satu jam",
    org: "Kantor konsultan fiktif memakai Microsoft 365 dan Azure",
    latar: [
      "Akun manajer proyek login dari Jakarta lalu satu jam kemudian dari negara lain, dan aturan penerusan email (inbox rule) baru muncul menyembunyikan balasan klien. Conditional Access belum diterapkan, MFA hanya untuk sebagian pengguna, dan akun admin global dipakai untuk email harian.",
      "Kata sandi manajer diduga bocor dari layanan lain yang dipakai ulang.",
    ],
    masalah:
      "Keamanan Entra ID bertumpu pada MFA menyeluruh, Conditional Access berbasis risiko dan perangkat, PIM untuk hak istimewa, dan pemantauan aturan email berbahaya.",
    bukti: [
      {
        judul: "Sinyal kompromi",
        tabel: {
          kolom: ["Sinyal", "Keterangan"],
          baris: [
            ["Impossible travel", "Jakarta lalu negara lain dalam 1 jam"],
            ["Inbox rule baru", "Meneruskan dan menyembunyikan email klien"],
            ["MFA", "Belum aktif untuk akun ini"],
            ["Admin global", "Dipakai email dan browsing harian"],
          ],
        },
      },
      {
        judul: "Kebijakan saat ini",
        isi: "Tidak ada Conditional Access.\nTidak ada pemblokiran autentikasi lama (legacy auth).\nLog masuk tidak ditinjau.",
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Tangani akun jebol",
        soal: "Urutkan langkah penanganan akun yang terkompromi.",
        langkah: [
          "Cabut sesi dan refresh token akun, reset kata sandi, wajibkan MFA",
          "Hapus inbox rule berbahaya dan periksa aturan lain serta aplikasi OAuth yang disetujui",
          "Periksa cakupan: email dan berkas yang diakses/diteruskan, klien terdampak",
          "Buru sinyal serupa di akun lain (impossible travel, rule baru)",
          "Terapkan Conditional Access dan pemantauan agar pola ini terblokir/teralert berikutnya",
        ],
        bahas: "Mencabut sesi sama pentingnya dengan reset kata sandi; token lama bisa tetap berlaku. Inbox rule adalah persistence yang sering terlewat.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Conditional Access",
        soal: "Kebijakan Conditional Access yang tepat untuk kantor ini?",
        opsi: [
          {
            teks: "Wajib MFA untuk semua, blokir legacy auth, syarat perangkat patuh untuk data sensitif, dan respons berbasis risiko login (MFA tambahan/blokir saat risiko tinggi).",
            benar: true,
            bahas: "Conditional Access menilai identitas, perangkat, lokasi, dan risiko tiap login, bukan sekadar kata sandi benar.",
          },
          {
            teks: "Blokir semua login dari luar Indonesia tanpa kecuali.",
            bahas: "Karyawan bepergian dan VPN membuat blokir negara kaku mudah dilanggar dan mengganggu; risiko dan perangkat lebih tepat.",
          },
          {
            teks: "MFA hanya untuk admin.",
            bahas: "Akun biasa yang jebol tetap membuka email dan data klien, seperti kasus ini.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · PIM dan admin global",
        soal: "Kenapa admin global tidak boleh dipakai harian dan apa peran PIM?",
        opsi: [
          {
            teks: "Akun harian paling terekspos phishing; PIM memberi hak istimewa hanya saat dibutuhkan, berjangka, dan tercatat, sehingga hak besar tidak melekat terus.",
            benar: true,
            bahas: "Just-in-time elevation memperkecil jendela penyalahgunaan kredensial admin yang bocor.",
          },
          {
            teks: "Admin global membuat email lebih lambat.",
            bahas: "Isunya paparan hak istimewa, bukan kecepatan.",
          },
          {
            teks: "PIM adalah antivirus untuk Azure.",
            bahas: "PIM adalah Privileged Identity Management untuk hak istimewa berjangka.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Identitas cloud tanpa MFA menyeluruh, Conditional Access, dan pemisahan akun admin, sehingga kata sandi bocor langsung menjadi pengambilalihan.",
      langkah: [
        "Cabut sesi, reset, MFA semua pengguna, blokir legacy auth.",
        "Conditional Access berbasis risiko dan kepatuhan perangkat.",
        "Akun admin terpisah, PIM just-in-time, break-glass terkelola.",
        "Alert inbox rule baru, impossible travel, persetujuan OAuth mencurigakan (Defender/Sentinel).",
        "Key Vault untuk secret aplikasi, Azure Policy menjaga konfigurasi, NSG seminimal mungkin.",
      ],
      hasil:
        "Dalam skenario fiktif, login berisiko berikutnya tertantang MFA dan terblokir, inbox rule baru mengalert dalam menit, dan admin global tidak lagi dipakai harian.",
      pelajaran: [
        "Kata sandi bocor tanpa MFA adalah pengambilalihan akun.",
        "Inbox rule berbahaya adalah persistence klasik email cloud.",
        "Hak istimewa harus berjangka dan tercatat, bukan melekat.",
      ],
    },
  },

  58: {
    judul: "Paket dependensi palsu masuk lewat nama yang mirip",
    org: "Startup SaaS fiktif di Jakarta",
    latar: [
      "Build aplikasi tiba-tiba menarik paket dengan nama mirip pustaka internal perusahaan dari registry publik, karena nama paket internal tidak terdaftar di publik dan konfigurasi registry tidak membedakan sumber. Paket palsu itu menjalankan skrip saat instalasi di mesin developer dan CI.",
      "Tidak ada SBOM, lockfile tidak selalu dipakai, dan CI punya token berhak luas.",
    ],
    masalah:
      "Keamanan rantai pasok perangkat lunak mencakup dependency confusion, typosquatting, lockfile dan pinning, SBOM, penandatanganan, dan pengerasan CI.",
    bukti: [
      {
        judul: "Kejadian",
        tabel: {
          kolom: ["Hal", "Keterangan"],
          baris: [
            ["Paket internal", "Nama tidak terdaftar di registry publik, tanpa scope"],
            ["Konfigurasi registry", "Publik dan privat dicampur, versi lebih tinggi menang"],
            ["Paket palsu", "Versi tinggi, skrip postinstall menghubungi server luar"],
            ["Token CI", "Berhak menulis repo dan registry"],
          ],
        },
      },
      {
        judul: "Kondisi rantai pasok",
        isi: "Tidak ada SBOM.\nLockfile kadang diabaikan demi versi terbaru.\nTidak ada verifikasi tanda tangan paket.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Dependency confusion",
        soal: "Mekanisme dependency confusion pada kasus ini adalah?",
        opsi: [
          {
            teks: "Manajer paket mengambil paket bernama sama dari registry publik karena versi publik lebih tinggi, padahal yang dimaksud paket internal privat.",
            benar: true,
            bahas: "Nama internal yang tidak dilindungi scope/registry privat bisa diklaim siapa pun di publik. Konfigurasi sumber paket harus eksplisit per scope.",
          },
          {
            teks: "Developer salah mengetik nama paket.",
            bahas: "Itu typosquatting; di sini nama benar tetapi sumbernya tertukar.",
          },
          {
            teks: "Registry publik diretas.",
            bahas: "Tidak perlu meretas registry; cukup menerbitkan nama yang belum terdaftar.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Amankan rantai pasok",
        soal: "Urutkan langkah perbaikan yang benar.",
        langkah: [
          "Isolasi mesin dan CI terdampak, cabut token yang mungkin terekspos, periksa artefak yang terbuild",
          "Pakai scope paket internal dan registry privat eksplisit, daftarkan nama internal agar tidak diklaim publik",
          "Pinning dependensi dengan lockfile dan hash, pembaruan lewat peninjauan, bukan otomatis membabi buta",
          "Hasilkan SBOM tiap rilis dan pindai kerentanan dependensi",
          "Keraskan CI: token seminimal mungkin berjangka pendek, build terisolasi, artefak ditandatangani dengan provenance",
        ],
        bahas: "Containment kredensial dulu, lalu sumber paket, pinning, visibilitas SBOM, dan pengerasan CI sebagai tempat build dipercaya.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · SBOM dan provenance",
        soal: "Nilai SBOM dan provenance (mis. SLSA) bagi startup ini?",
        opsi: [
          {
            teks: "SBOM mencatat komponen apa saja di dalam rilis sehingga kerentanan baru bisa dilacak dampaknya; provenance membuktikan artefak dibangun dari sumber dan proses yang sah.",
            benar: true,
            bahas: "Tanpa SBOM, menjawab apakah kita terdampak kerentanan pustaka X butuh berhari-hari. Provenance menjaga integritas jalur build ke rilis.",
          },
          {
            teks: "SBOM menggantikan pengujian keamanan.",
            bahas: "SBOM adalah inventaris, bukan pengujian.",
          },
          {
            teks: "Provenance hanya untuk perusahaan raksasa.",
            bahas: "Penandatanganan artefak dan catatan build kini tersedia sebagai fitur CI umum.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Nama paket internal tidak dilindungi, sumber registry ambigu, dependensi tidak dipin, dan CI berhak luas tanpa SBOM/provenance.",
      langkah: [
        "Containment dan rotasi token, audit artefak terdampak.",
        "Scope dan registry privat eksplisit untuk paket internal.",
        "Lockfile dan hash pinning, pembaruan dependensi tertinjau dan teruji.",
        "SBOM per rilis, pemindaian kerentanan, kebijakan lisensi.",
        "CI token minimal berjangka, build terisolasi, tanda tangan dan provenance artefak.",
      ],
      hasil:
        "Dalam skenario fiktif, paket palsu tidak lagi bisa menyusup, dan pertanyaan dampak kerentanan pustaka dijawab dari SBOM dalam hitungan menit.",
      pelajaran: [
        "Nama paket internal harus dilindungi scope dan registry privat.",
        "Lockfile dan hash membuat build bisa direproduksi dan diverifikasi.",
        "CI adalah target bernilai tinggi dan harus dikeraskan.",
      ],
    },
  },

  59: {
    judul: "Query GraphQL bersarang menjatuhkan server dan membocorkan field",
    org: "Platform marketplace fiktif di Jakarta",
    latar: [
      "API GraphQL marketplace membiarkan introspection terbuka di produksi, query bersarang sangat dalam yang menggandakan beban database, dan field sensitif seperti catatan internal penjual bisa diminta siapa pun yang tahu namanya. Batching query dipakai melewati rate limit per request.",
      "Otorisasi hanya diperiksa di level endpoint, bukan per field dan objek.",
    ],
    masalah:
      "Keamanan GraphQL menuntut batas kedalaman dan kompleksitas, otorisasi per field/objek, mematikan introspection produksi, dan rate limit berbasis biaya query.",
    bukti: [
      {
        judul: "Temuan GraphQL",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Introspection produksi", "Terbuka, seluruh skema terlihat"],
            ["Kedalaman query", "Tanpa batas, bersarang 15 tingkat melumpuhkan database"],
            ["Field catatan internal", "Bisa diminta pengguna biasa"],
            ["Batching", "100 operasi per request melewati rate limit"],
          ],
        },
      },
      {
        judul: "Contoh pola query berbahaya",
        isi: "query { produk { penjual { produk { penjual { produk { ... } } } } } }\nSatu request memicu ribuan query database (N+1 berlipat).",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Otorisasi field",
        soal: "Perbaikan yang benar untuk field catatan internal yang bisa diminta siapa pun?",
        opsi: [
          {
            teks: "Otorisasi di resolver per field dan per objek: hanya peran berhak yang menerima field itu, sisanya ditolak/dihilangkan, diuji dengan akun biasa.",
            benar: true,
            bahas: "Di GraphQL klien memilih field, jadi otorisasi endpoint saja tidak cukup. Setiap field sensitif dan objek harus diperiksa di server.",
          },
          {
            teks: "Ganti nama field agar sulit ditebak.",
            bahas: "Introspection dan tebakan nama bukan kontrol akses.",
          },
          {
            teks: "Sembunyikan field dari dokumentasi frontend.",
            bahas: "API tetap menjawab siapa pun yang memintanya langsung.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 2 · Batas kedalaman query",
        soal: "Tulis potongan JavaScript yang menolak query bila kedalaman melebihi 8: fungsi cekKedalaman(kedalaman) melempar Error('query terlalu dalam') bila kedalaman > 8.",
        lang: "JavaScript",
        starter: "function cekKedalaman(kedalaman) {\n  // tolak query terlalu dalam\n}",
        checks: [
          { label: "Memeriksa kedalaman lebih dari 8", pattern: "kedalaman\\s*>\\s*8" },
          { label: "Melempar Error", pattern: "throw\\s+new\\s+Error" },
        ],
        hint: "if (kedalaman > 8) throw new Error('query terlalu dalam')",
        solusi: "function cekKedalaman(kedalaman) {\n  if (kedalaman > 8) throw new Error('query terlalu dalam')\n}",
        bahas: "Di praktiknya batas kedalaman dan kompleksitas diterapkan sebagai validation rule pada skema, dihitung dari AST query sebelum resolver berjalan, ditambah timeout dan batas biaya per query.",
      },
      {
        kind: "urut",
        judul: "Tahap 3 · Rapikan GraphQL",
        soal: "Urutkan langkah pengerasan API GraphQL ini.",
        langkah: [
          "Otorisasi per field dan objek, uji dengan peran terendah",
          "Batas kedalaman, kompleksitas, dan biaya query; timeout resolver",
          "Matikan introspection di produksi dan batasi batching",
          "Rate limit berbasis biaya query per pengguna, bukan hanya per request",
          "Error generik ke klien, detail hanya di log server; pantau query termahal",
        ],
        bahas: "Otorisasi dulu karena itu kebocoran data, lalu batas beban, permukaan skema, dan pemantauan biaya query.",
      },
    ],
    pembahasan: {
      akar: "GraphQL dirilis tanpa otorisasi field, batas kedalaman/kompleksitas, dan pengendalian introspection serta batching.",
      langkah: [
        "Otorisasi resolver per field/objek dan uji peran terendah di CI.",
        "Validation rule kedalaman/kompleksitas, timeout, persisted query untuk klien resmi bila cocok.",
        "Introspection mati di produksi, batching dibatasi.",
        "Rate limit biaya query dan alert query termahal.",
        "Error generik, logging terstruktur tanpa data sensitif.",
      ],
      hasil:
        "Dalam skenario fiktif, query bersarang berbahaya ditolak di validasi, field internal tertutup untuk pengguna biasa, dan beban database stabil saat promosi.",
      pelajaran: [
        "Di GraphQL, otorisasi harus per field dan objek.",
        "Kedalaman dan kompleksitas query adalah permukaan DoS.",
        "Rate limit harus menghitung biaya query, bukan jumlah request.",
      ],
    },
  },

  60: {
    judul: "Aplikasi mobile memakai implicit flow dan redirect URI longgar",
    org: "Aplikasi perbankan digital fiktif di Jakarta",
    latar: [
      "Aplikasi mobile memakai OAuth implicit flow sehingga access token muncul di URL dan tercatat di log, redirect URI menerima pola wildcard sehingga kode otorisasi bisa dialihkan ke domain penyerang, dan refresh token tidak pernah dirotasi. Aplikasi pihak ketiga juga bisa meminta persetujuan akses luas dengan nama mirip aplikasi resmi (consent phishing).",
      "Token tidak memeriksa audience sehingga token untuk layanan lain diterima API pembayaran.",
    ],
    masalah:
      "OAuth dan OIDC yang aman memakai authorization code dengan PKCE, redirect URI eksak, refresh token rotation dengan deteksi pemakaian ulang, dan validasi audience serta scope.",
    bukti: [
      {
        judul: "Temuan OAuth/OIDC",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Flow aplikasi mobile", "Implicit, token di URL"],
            ["Redirect URI", "Wildcard subdomain diterima"],
            ["Refresh token", "Berumur panjang, tanpa rotasi"],
            ["Validasi audience", "Tidak ada, token layanan lain diterima"],
            ["Consent aplikasi pihak ketiga", "Scope luas, nama mirip resmi lolos"],
          ],
        },
      },
      {
        judul: "Dampak potensial",
        isi: "Kode otorisasi dialihkan ke domain penyerang.\nToken bocor dari log URL dipakai ulang.\nRefresh token curian berlaku berbulan-bulan.",
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Authorization code + PKCE",
        soal: "Kenapa aplikasi mobile harus memakai authorization code dengan PKCE, bukan implicit flow?",
        opsi: [
          {
            teks: "Kode ditukar token lewat kanal belakang dan PKCE mengikat penukaran ke aplikasi yang memulai, sehingga token tidak terekspos di URL dan kode curian tidak bisa ditukar penyerang.",
            benar: true,
            bahas: "Implicit flow menaruh token di fragment URL yang mudah bocor. PKCE dirancang untuk klien publik seperti aplikasi mobile yang tidak bisa menyimpan rahasia.",
          },
          {
            teks: "PKCE membuat login lebih cepat.",
            bahas: "Kecepatan bukan tujuannya; pengikatan kode ke klien yang sah yang penting.",
          },
          {
            teks: "Implicit flow dilarang karena namanya.",
            bahas: "Alasannya teknis: eksposur token dan tidak ada pengikatan klien.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 2 · Validasi redirect URI eksak",
        soal: "Tulis fungsi JavaScript redirectValid(uri, daftar) yang mengembalikan true hanya bila uri persis sama dengan salah satu isi daftar (perbandingan eksak, bukan awalan).",
        lang: "JavaScript",
        starter: "function redirectValid(uri, daftar) {\n  // hanya kecocokan eksak\n}",
        checks: [
          { label: "Memeriksa keanggotaan daftar", pattern: "daftar\\.includes\\(\\s*uri\\s*\\)|daftar\\.some" },
          { label: "Tanpa pencocokan awalan longgar", pattern: "^(?![\\s\\S]*startsWith)[\\s\\S]*$" },
        ],
        hint: "return daftar.includes(uri)",
        solusi: "function redirectValid(uri, daftar) {\n  return daftar.includes(uri)\n}",
        bahas: "Redirect URI harus dicocokkan eksak terhadap daftar terdaftar. Pola wildcard atau awalan membuka pengalihan kode ke domain penyerang.",
      },
      {
        kind: "urut",
        judul: "Tahap 3 · Rapikan OAuth/OIDC",
        soal: "Urutkan langkah perbaikan menyeluruh.",
        langkah: [
          "Migrasi klien publik ke authorization code + PKCE, matikan implicit flow",
          "Redirect URI eksak per klien, tanpa wildcard",
          "Refresh token rotation dengan deteksi pemakaian ulang dan pencabutan keluarga token",
          "Validasi audience, issuer, kedaluwarsa, dan scope seminimal mungkin di API",
          "Tinjauan aplikasi pihak ketiga: verifikasi penerbit, scope wajar, peringatan consent yang jelas",
        ],
        bahas: "Flow dan redirect menutup pencurian kode, rotasi membatasi umur token curian, validasi audience mencegah token salah layanan, dan consent dijaga dari peniruan.",
      },
    ],
    pembahasan: {
      akar: "Implementasi OAuth memakai flow usang, redirect longgar, refresh token tanpa rotasi, dan tanpa validasi audience/scope.",
      langkah: [
        "Authorization code + PKCE untuk klien publik, implicit dimatikan.",
        "Redirect URI eksak, state dan nonce divalidasi.",
        "Refresh rotation dan deteksi reuse, pencabutan token saat kompromi.",
        "Validasi issuer, audience, expiry, scope minimal per API.",
        "Governance consent: verifikasi aplikasi pihak ketiga dan edukasi pengguna.",
      ],
      hasil:
        "Dalam skenario fiktif, kode curian tidak bisa ditukar, redirect ke domain asing ditolak, dan refresh token yang dipakai ulang langsung mencabut seluruh keluarga token.",
      pelajaran: [
        "Klien publik memakai authorization code + PKCE.",
        "Redirect URI dicocokkan eksak, tanpa wildcard.",
        "Refresh token rotation mengubah pencurian menjadi sinyal deteksi.",
      ],
    },
  },
}
