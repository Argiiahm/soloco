import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 29-30 (16 lesson).
   Contoh serangan hanya di lab milik sendiri untuk diperbaiki. */

export const PRACTICE_CYBER_O: Record<number, PracticeSession[]> = {
  29: [
    // Packet filter
    sesi(
      "Filter paket tanpa ingatan",
      "Router lama kantor memakai packet filter sederhana. Aturan masuk harus membuka port tinggi lebar agar balasan web bisa kembali, dan itu disalahgunakan. Kamu menilai batasnya.",
      "Kamu bisa menjelaskan batas packet filter dan kapan harus naik kelas.",
      [
        pilih(
          "Kelemahan packet filter",
          "Kenapa packet filter harus membuka celah masuk yang lebar untuk lalu lintas web keluar?",
          [
            ["Ia tidak mengingat koneksi, jadi tidak tahu paket masuk adalah balasan sah atau serangan menyamar", true, "Benar. Tanpa state, aturan harus menebak dari port saja."],
            ["Karena web memakai port acak di server", false, "Port server web tetap; port klien yang acak dan tidak diingat filter."],
            ["Packet filter tidak bisa membaca port", false, "Justru hanya alamat, port, protokol yang ia baca."],
          ],
          ["Tanpa ingatan koneksi, balasan dan serangan terlihat sama.", "Tidak ada state, jadi celah port tinggi dibuka lebar."],
          "Packet filter cepat dan sederhana, tetapi buta konteks koneksi.",
          "Batas packet filter dipahami untuk keputusan upgrade."
        ),
        tandai(
          "Tandai yang bisa diputuskan packet filter",
          "Tandai keputusan yang bisa dibuat packet filter murni.",
          ["Keputusan", "Keterangan"],
          [
            ["Tolak paket dari IP tertentu ke port 22", "alamat dan port"],
            ["Izinkan hanya balasan koneksi yang dimulai dari dalam", "butuh state"],
            ["Tolak protokol ICMP dari internet", "protokol"],
            ["Izinkan aplikasi cadangan apa pun portnya", "butuh lapis aplikasi"],
            ["Izinkan UDP ke port DNS server tertentu", "alamat dan port"],
          ],
          [0, 2, 4],
          ["Alamat, port, protokol adalah dunia packet filter.", "Tolak IP-port, tolak ICMP, izinkan UDP DNS bisa diputuskan."],
          "Keputusan berbasis konteks koneksi dan aplikasi butuh generasi berikutnya.",
          "Kemampuan packet filter dipetakan."
        ),
        isi(
          "Tantangan: kapan packet filter cukup",
          "Isi penilaian pemakaian packet filter di perusahaan.",
          [
            { label: "Packet filter cocok sebagai", terima: ["lapisan penyaring kasar", "lapisan kasar", "penyaring awal", "lapisan pertama"], opsi: ["Lapisan penyaring kasar di tepi", "Satu-satunya firewall kantor", "Pengganti NGFW"] },
            { label: "Perlindungan utama kantor memakai", terima: ["stateful", "firewall stateful", "ngfw"], opsi: ["Firewall stateful atau NGFW", "Packet filter saja", "Tanpa firewall"] },
          ],
          "Packet filter sebagai {0}; perlindungan utama {1}.",
          ["Sederhana untuk kasar, stateful untuk utama.", "Penyaring awal dan firewall stateful."],
          "Generasi firewall dipilih sesuai keputusan yang harus dibuat.",
          "Arsitektur firewall kantor ditetapkan."
        ),
      ],
      "Packet filter memutuskan per paket tanpa ingatan koneksi.",
      ["Alamat port protokol saja", "Balasan sah tidak dikenal", "Lapisan kasar, bukan utama"]
    ),
    // Stateful
    sesi(
      "Firewall yang mengingat koneksi",
      "Firewall stateful kantor mencatat koneksi keluar dan hanya mengizinkan balasan yang cocok. Kamu memeriksa tabel state dan aturan yang benar.",
      "Kamu bisa menjelaskan dan memeriksa perilaku stateful firewall.",
      [
        tandai(
          "Tandai paket yang diizinkan stateful",
          "Karyawan membuka situs HTTPS dari dalam. Tandai paket masuk yang diizinkan firewall stateful.",
          ["Paket masuk", "Keterangan"],
          [
            ["Balasan dari server situs ke port klien yang tercatat", "cocok state"],
            ["Paket SYN baru dari internet ke laptop karyawan", "tanpa pendahulu"],
            ["Paket dari IP lain menyamar sebagai server situs", "tidak cocok state"],
            ["Balasan DNS dari resolver untuk query yang dikirim", "cocok state"],
            ["Paket masuk ke port tertutup tanpa koneksi keluar", "tanpa pendahulu"],
          ],
          [0, 3],
          ["Hanya balasan yang cocok entri state yang masuk.", "Balasan HTTPS dan DNS yang tercatat diizinkan."],
          "State adalah ingatan yang membedakan balasan sah dari serangan.",
          "Perilaku stateful terverifikasi."
        ),
        term(
          "Periksa tabel state lab",
          "Di terminal lab, tampilkan tabel state koneksi firewall memakai perintah conntrack -L.",
          "Firewall lab Linux\nTujuan: lihat entri state koneksi yang sedang hidup.",
          ["conntrack\\s+-L"],
          ["conntrack -L mendaftar entri state.", "conntrack -L"],
          "Tabel state menunjukkan koneksi mana yang balasannya akan diizinkan.",
          "Entri state HTTPS dan DNS karyawan terlihat.",
          [["iptables -L", "Itu aturan, bukan tabel state koneksi hidup; pakai conntrack -L."]]
        ),
        pilih(
          "Tantangan: state table penuh",
          "Serangan SYN flood memenuhi tabel state. Dampak dan mitigasinya?",
          [
            ["Koneksi sah baru ditolak; mitigasi dengan SYN cookies, batas per sumber, dan timeout state lebih pendek", true, "Benar. Tabel state adalah sumber daya yang bisa dihabiskan."],
            ["Tidak berdampak karena state tidak terbatas", false, "Tabel state berukuran terbatas di semua firewall."],
            ["Matikan stateful agar lega", false, "Itu membuang perlindungan utamanya."],
          ],
          ["Ingatan koneksi bisa dihabiskan serangan.", "SYN cookies dan batas per sumber melindunginya."],
          "Stateful kuat, tetapi tabelnya harus dilindungi dari kehabisan.",
          "Mitigasi SYN flood dipasang."
        ),
      ],
      "Stateful mengizinkan balasan yang cocok, menolak yang tanpa pendahulu.",
      ["State membedakan balasan sah", "Tabel state dilindungi", "Fondasi firewall modern"]
    ),
    // NGFW
    sesi(
      "Kebijakan berdasarkan aplikasi dan pengguna",
      "Karyawan memakai aplikasi berbagi berkas asing lewat port 443 yang sama dengan web sah. Firewall lama tidak bisa membedakan. Kamu memakai NGFW.",
      "Kamu bisa menulis kebijakan NGFW berbasis aplikasi dan identitas.",
      [
        isi(
          "Kebijakan NGFW perusahaan",
          "Isi kebijakan NGFW untuk lalu lintas keluar karyawan.",
          [
            { label: "Aplikasi cadangan perusahaan diizinkan berdasarkan", terima: ["identitas aplikasi", "aplikasi", "pengenalan aplikasi"], opsi: ["Identitas aplikasi, bukan port", "Port 443 saja", "IP yang berubah-ubah"] },
            { label: "Berbagi berkas asing untuk karyawan biasa", terima: ["ditolak", "diblokir", "dilarang"], opsi: ["Ditolak dan dicatat", "Diizinkan bebas", "Diizinkan tanpa catatan"] },
          ],
          "Cadangan diizinkan dari {0}; berbagi berkas asing {1}.",
          ["NGFW mengenali aplikasi walau port berubah.", "Identitas aplikasi dan ditolak."],
          "Kebijakan berbunyi izinkan aplikasi cadangan, bukan izinkan port 443.",
          "Kebijakan NGFW berbasis aplikasi ditetapkan."
        ),
        tandai(
          "Tandai kemampuan NGFW",
          "Tandai kemampuan yang membedakan NGFW dari stateful biasa.",
          ["Kemampuan", "Keterangan"],
          [
            ["Mengenali aplikasi walau port berubah", "lapis aplikasi"],
            ["Mengaitkan lalu lintas ke identitas pengguna", "identitas"],
            ["Mencatat alamat dan port paket", "dasar semua firewall"],
            ["Penyaringan URL dan IPS terpadu", "inspeksi lanjut"],
            ["Menolak paket tanpa state", "stateful biasa"],
          ],
          [0, 1, 3],
          ["Aplikasi, identitas, URL, dan IPS adalah tambahan NGFW.", "Tiga kemampuan itu melampaui stateful."],
          "NGFW menambahkan inspeksi lapis aplikasi di atas stateful.",
          "Kemampuan NGFW dipetakan untuk kebijakan."
        ),
        pilih(
          "Tantangan: dekripsi TLS di NGFW",
          "NGFW menawarkan dekripsi TLS untuk inspeksi. Pertimbangan yang benar?",
          [
            ["Manfaat deteksi ditimbang privasi, kinerja, dan aplikasi yang menolak dekripsi; terapkan selektif dengan kebijakan jelas", true, "Benar. Dekripsi adalah keputusan privasi dan operasional, bukan sekadar teknis."],
            ["Dekripsi semua tanpa kecuali", false, "Perbankan dan kesehatan karyawan menimbulkan isu privasi serius."],
            ["Dekripsi tidak pernah berguna", false, "Untuk kategori tertentu ia menemukan ancaman nyata."],
          ],
          ["Deteksi vs privasi dan kinerja.", "Selektif dengan kebijakan dan pengecualian jelas."],
          "Inspeksi mendalam harus sah secara kebijakan dan privasi.",
          "Kebijakan dekripsi selektif disepakati."
        ),
      ],
      "NGFW: kebijakan aplikasi dan identitas, bukan sekadar port.",
      ["Kenali aplikasi bukan port", "Identitas pengguna dalam kebijakan", "Dekripsi selektif berprivasi"]
    ),
    // Implicit deny
    sesi(
      "Berakhir dengan tolak semua",
      "Aturan firewall kantor berakhir dengan izinkan semua karena dulu agar tidak ada yang putus. Setiap layanan baru otomatis terbuka ke internet. Kamu membaliknya jadi implicit deny.",
      "Kamu bisa menerapkan implicit deny dengan izin eksplisit yang bisa dijelaskan.",
      [
        urut(
          "Balik ke implicit deny tanpa memutus",
          "Susun perubahan firewall dari implicit allow ke implicit deny.",
          [
            "Catat lalu lintas sah yang benar-benar lewat selama beberapa minggu",
            "Tulis aturan izinkan eksplisit untuk aliran sah itu",
            "Jalankan mode catat penolakan untuk melihat yang akan putus",
            "Aktifkan tolak semua di akhir dan pantau keluhan serta log",
            "Tinjau aturan izin berkala dan cabut yang tidak terpakai",
          ],
          ["Amati, izinkan eksplisit, uji catat, baru tolak semua.", "Catat aliran, aturan eksplisit, mode catat, aktifkan deny, tinjau berkala."],
          "Setiap izin adalah keputusan sadar yang bisa dijelaskan pemiliknya.",
          "Firewall berakhir tolak semua tanpa memutus layanan sah."
        ),
        tandai(
          "Tandai aturan izin yang bisa dijelaskan",
          "Tandai aturan izinkan yang sehat dalam implicit deny.",
          ["Aturan", "Keterangan"],
          [
            ["Internet ke web DMZ 443, pemilik tim web", "jelas"],
            ["Semua ke semua untuk berjaga-jaga", "implicit allow terselubung"],
            ["Aplikasi ke database 5432, pemilik tim aplikasi", "jelas"],
            ["Aturan lama tanpa pemilik sejak 2019", "tidak jelas"],
            ["Karyawan ke internet 443 lewat proxy tercatat", "jelas"],
          ],
          [0, 2, 4],
          ["Izin sehat punya aliran spesifik dan pemilik.", "Web DMZ, aplikasi-database, proxy tercatat adalah jelas."],
          "Aturan tanpa pemilik adalah utang risiko.",
          "Aturan izin dibersihkan dan berpemilik."
        ),
        pilih(
          "Tantangan: aturan sementara yang abadi",
          "Aturan izinkan sementara untuk proyek sudah 2 tahun. Penanganan yang benar?",
          [
            ["Beri tenggat pada aturan sementara dan cabut otomatis bila tidak diperpanjang pemilik", true, "Benar. Sementara tanpa tenggat menjadi permanen diam-diam."],
            ["Biarkan, mungkin masih dipakai", false, "Mungkin bukan dasar izin keamanan."],
            ["Hapus semua aturan sekaligus", false, "Pencabutan terencana dengan pemilik lebih aman."],
          ],
          ["Sementara harus punya tanggal mati.", "Tenggat dan pencabutan otomatis."],
          "Implicit deny dijaga dengan meninjau izin, bukan hanya memasangnya.",
          "Aturan sementara kini bertenggat."
        ),
      ],
      "Tolak semua secara bawaan; izin eksplisit berpemilik dan bertenggat.",
      ["Implicit deny di akhir", "Izin bisa dijelaskan", "Tinjau dan cabut tak terpakai"]
    ),
    // Rule order
    sesi(
      "Aturan blokir yang tidak pernah tercapai",
      "Admin menambahkan aturan blokir IP penyerang di bawah aturan izinkan semua yang luas. Serangan tetap lewat karena aturan pertama yang cocok menang. Kamu merapikan urutannya.",
      "Kamu bisa menyusun urutan aturan firewall dari spesifik ke umum.",
      [
        tandai(
          "Tandai urutan aturan yang salah",
          "Tandai susunan aturan yang membuat aturan penting tidak tercapai.",
          ["Susunan", "Keterangan"],
          [
            ["Izinkan semua di atas blokir IP penyerang", "blokir tak tercapai"],
            ["Blokir IP penyerang di atas izinkan web 443", "benar"],
            ["Izinkan semua port di atas tolak database dari internet", "tolak tak tercapai"],
            ["Aturan spesifik aplikasi di atas aturan umum", "benar"],
            ["Tolak semua di paling atas sebelum izin apa pun", "semua putus"],
          ],
          [0, 2, 4],
          ["Kecocokan pertama menang; umum di atas menelan spesifik.", "Izinkan semua di atas, dan tolak semua di atas, sama-sama salah."],
          "Banyak insiden firewall bukan aturan tidak ada, melainkan urutannya salah.",
          "Urutan aturan diperbaiki spesifik ke umum."
        ),
        urut(
          "Susun aturan firewall yang benar",
          "Urutkan aturan berikut dari atas ke bawah yang benar.",
          [
            "Blokir IP penyerang yang terkonfirmasi",
            "Izinkan internet ke web DMZ port 443",
            "Izinkan aplikasi DMZ ke database internal port 5432",
            "Izinkan karyawan ke internet lewat proxy",
            "Tolak dan catat semua sisanya",
          ],
          ["Spesifik dan blokir dulu, umum kemudian, tolak semua terakhir.", "Blokir penyerang, web DMZ, aplikasi-database, karyawan proxy, tolak sisanya."],
          "Urutan adalah bagian dari makna aturan firewall.",
          "Aturan tersusun dan blokir penyerang bekerja."
        ),
        isi(
          "Tantangan: uji aturan sebelum terapkan",
          "Isi cara menguji perubahan aturan firewall.",
          [
            { label: "Perubahan aturan diuji dengan", terima: ["simulasi paket", "uji aliran", "packet tracer"], opsi: ["Simulasi paket terhadap aturan", "Langsung di production jam sibuk", "Tebakan"] },
            { label: "Aturan baru yang berisiko diterapkan dengan", terima: ["jendela perubahan dan rencana rollback", "jendela perubahan dan rollback", "rencana rollback", "rollback siap"], opsi: ["Jendela perubahan dan rencana rollback", "Tanpa catatan", "Hapus aturan lama dulu"] },
          ],
          "Aturan diuji {0} dan diterapkan dengan {1}.",
          ["Uji aliran sebelum menyentuh production.", "Simulasi paket dan rencana rollback."],
          "Perubahan firewall adalah perubahan production yang berisiko putus.",
          "Prosedur perubahan firewall ditetapkan."
        ),
      ],
      "Spesifik di atas umum, tolak semua terakhir, uji sebelum terapkan.",
      ["Kecocokan pertama menang", "Blokir spesifik di atas", "Simulasi dan rollback"]
    ),
    // DMZ
    sesi(
      "Server publik di zona perantara",
      "Server web dan email perusahaan tinggal di jaringan internal yang sama dengan database. Bila web dikuasai, penyerang langsung di dalam. Kamu memindahkannya ke DMZ.",
      "Kamu bisa merancang DMZ dengan jalur masuk dan keluar yang sempit.",
      [
        isi(
          "Rancang DMZ perusahaan",
          "Isi penempatan dan aliran DMZ.",
          [
            { label: "Server web dan email tinggal di", terima: ["dmz"], opsi: ["DMZ", "Jaringan database", "Wi-Fi karyawan"] },
            { label: "Dari DMZ ke internal hanya dibuka", terima: ["jalur spesifik aplikasi ke database", "port database dari aplikasi saja", "aliran spesifik"], opsi: ["Jalur spesifik aplikasi ke database", "Semua port", "Akses berkas bebas"] },
          ],
          "Server publik di {0}; ke internal hanya {1}.",
          ["DMZ perantara antara internet dan internal.", "DMZ dan jalur spesifik aplikasi-database."],
          "Server DMZ yang dikuasai tidak otomatis menjadi pintu ke internal.",
          "Rancangan DMZ disepakati."
        ),
        tandai(
          "Tandai aliran DMZ yang sah",
          "Tandai aliran yang boleh dibuka untuk DMZ perusahaan.",
          ["Aliran", "Keterangan"],
          [
            ["Internet ke web DMZ 443", "tugas publik"],
            ["Web DMZ ke database 5432", "kebutuhan aplikasi"],
            ["Internet langsung ke database internal", "melewati DMZ"],
            ["Web DMZ ke server berkas karyawan bebas", "DMZ ke internal luas"],
            ["Email DMZ ke server email internal port spesifik", "kebutuhan layanan"],
          ],
          [0, 1, 4],
          ["Publik ke DMZ dan DMZ ke internal spesifik saja.", "Web publik, aplikasi-database, email spesifik adalah sah."],
          "DMZ membatasi dampak server publik yang dikuasai.",
          "Matriks aliran DMZ ditetapkan."
        ),
        pilih(
          "Tantangan: DMZ di cloud",
          "Di cloud, padanan DMZ yang masuk akal?",
          [
            ["Subnet publik untuk load balancer, subnet privat untuk aplikasi dan database, security group sempit antar lapis", true, "Benar. Prinsip zona perantara sama, wujudnya subnet dan security group."],
            ["Semua di subnet publik agar mudah", false, "Itu menghapus zona perantara."],
            ["DMZ tidak relevan di cloud", false, "Segmentasi tetap relevan, alatnya berbeda."],
          ],
          ["Prinsip sama, alat cloud berbeda.", "Subnet publik tipis, privat di belakangnya."],
          "Arsitektur zona bertahan melintasi teknologi.",
          "DMZ cloud dirancang berlapis."
        ),
      ],
      "Server publik di DMZ, jalur ke internal sempit dan spesifik.",
      ["Perantara internet-internal", "DMZ dikuasai bukan internal jatuh", "Padanan cloud: subnet berlapis"]
    ),
    // Egress filtering
    sesi(
      "Pintu keluar yang terbuka lebar",
      "Firewall perusahaan ketat di pintu masuk tetapi semua lalu lintas keluar diizinkan. Malware di satu laptop bebas menghubungi C2 dan mengunggah data. Kamu memasang egress filtering.",
      "Kamu bisa mengendalikan tujuan keluar dari jaringan.",
      [
        tandai(
          "Tandai egress yang harus ditolak",
          "Tandai lalu lintas keluar yang harus ditolak dari jaringan karyawan dan server.",
          ["Egress", "Keterangan"],
          [
            ["Laptop ke DNS asing langsung melewati resolver perusahaan", "melewati penyaringan"],
            ["Server database mengunggah ke IP asing port 443", "exfiltrasi"],
            ["Karyawan ke web lewat proxy tercatat", "sah"],
            ["Server aplikasi ke API pembayaran yang dinyatakan", "sah"],
            ["Workstation mengirim email langsung port 25 ke internet", "spam/C2"],
          ],
          [0, 1, 4],
          ["DNS asing, database keluar, SMTP langsung adalah egress liar.", "Tiga aliran itu ditolak egress filtering."],
          "Malware butuh keluar untuk C2 dan exfiltrasi; pintu keluar adalah kontrol.",
          "Egress liar ditolak dan dicatat."
        ),
        isi(
          "Kebijakan egress perusahaan",
          "Isi kebijakan lalu lintas keluar.",
          [
            { label: "DNS karyawan hanya ke", terima: ["resolver perusahaan", "dns perusahaan"], opsi: ["Resolver perusahaan tersaring", "DNS asing mana pun", "Tanpa DNS"] },
            { label: "Server hanya boleh keluar ke", terima: ["tujuan yang dinyatakan", "daftar tujuan sah", "allow-list tujuan"], opsi: ["Tujuan yang dinyatakan per layanan", "Seluruh internet", "IP acak"] },
          ],
          "DNS hanya {0}; server keluar hanya ke {1}.",
          ["Allow-list tujuan keluar per peran.", "Resolver perusahaan dan tujuan dinyatakan."],
          "Egress allow-list mengubah exfiltrasi menjadi peristiwa yang terlihat.",
          "Kebijakan egress diterbitkan."
        ),
        urut(
          "Tantangan: terapkan egress tanpa memutus",
          "Susun penerapan egress filtering bertahap.",
          [
            "Catat tujuan keluar sah per kelompok perangkat dan server",
            "Tulis allow-list tujuan dari catatan itu",
            "Jalankan mode catat penolakan untuk melihat yang akan putus",
            "Aktifkan penolakan egress di luar allow-list",
            "Alert tujuan keluar baru yang ditolak berulang",
          ],
          ["Amati tujuan sah, allow-list, uji catat, aktifkan, alert.", "Catat tujuan, allow-list, mode catat, aktifkan deny, alert penolakan."],
          "Egress filtering bertahap tidak memutus pekerjaan sah.",
          "Pintu keluar terkendali dan terpantau."
        ),
      ],
      "Egress allow-list: DNS tersaring, server hanya ke tujuan dinyatakan.",
      ["Malware butuh pintu keluar", "DNS lewat resolver perusahaan", "Alert egress ditolak"]
    ),
    // Host firewall
    sesi(
      "Laptop di Wi-Fi publik",
      "Karyawan bekerja dari kafe dengan Wi-Fi publik. Firewall kantor tidak melindunginya di sana. Kamu mengaktifkan host firewall di laptop perusahaan.",
      "Kamu bisa mengoperasikan host firewall sebagai lapisan di titik akhir.",
      [
        isi(
          "Kebijakan host firewall laptop",
          "Isi kebijakan host firewall laptop perusahaan.",
          [
            { label: "Koneksi masuk tak diminta secara bawaan", terima: ["ditolak", "diblokir", "deny"], opsi: ["Ditolak", "Diizinkan", "Ditanya pengguna tiap kali tanpa batas"] },
            { label: "Aturan dibedakan berdasarkan", terima: ["aplikasi", "program", "aplikasi dan port"], opsi: ["Aplikasi dan port", "Hanya port", "Tidak dibedakan"] },
          ],
          "Masuk tak diminta {0}; aturan per {1} di laptop.",
          ["Host firewall membedakan aplikasi mana yang boleh bicara.", "Ditolak dan per aplikasi."],
          "Host firewall tetap bekerja saat laptop jauh dari kantor.",
          "Kebijakan host firewall diterapkan lewat MDM."
        ),
        term(
          "Periksa status host firewall lab",
          "Di terminal lab Linux, tampilkan aturan firewall host memakai sudo ufw status verbose.",
          "Laptop lab Linux\nTujuan: buktikan kebijakan masuk menolak dan aturan aktif.",
          ["ufw\\s+status"],
          ["ufw status verbose menampilkan kebijakan dan aturan.", "sudo ufw status verbose"],
          "Memverifikasi keadaan nyata mengalahkan asumsi kebijakan terpasang.",
          "Status menunjukkan deny incoming dan aturan aplikasi aktif.",
          [["ping", "Ping menguji koneksi, bukan status host firewall."]]
        ),
        pilih(
          "Tantangan: host vs network firewall",
          "Kenapa host firewall tetap perlu walau ada firewall jaringan kantor?",
          [
            ["Ia melindungi di jaringan asing dan membedakan aplikasi di titik akhir", true, "Benar. Perlindungan mengikuti perangkat, bukan lokasi."],
            ["Host firewall menggantikan firewall kantor", false, "Keduanya lapisan berbeda yang saling melengkapi."],
            ["Tidak perlu bila antivirus ada", false, "Antivirus dan firewall mengendalikan hal berbeda."],
          ],
          ["Perlindungan mengikuti perangkat.", "Di Wi-Fi publik dan per aplikasi adalah nilai host firewall."],
          "Lapisan di titik akhir menutup celah lokasi dan aplikasi.",
          "Host firewall jadi standar laptop perusahaan."
        ),
      ],
      "Host firewall: tolak masuk tak diminta, aturan per aplikasi, mengikuti perangkat.",
      ["Bekerja di Wi-Fi publik", "Per aplikasi bukan hanya port", "Dikelola terpusat MDM"]
    ),
  ],
  30: [
    // VPN
    sesi(
      "Terowongan aman untuk kerja jarak jauh",
      "Karyawan perusahaan di Yogyakarta mengakses aplikasi internal dari rumah lewat internet. Kamu merancang akses VPN yang aman dan terbatas.",
      "Kamu bisa merancang VPN akses jarak jauh dengan hak per aplikasi.",
      [
        isi(
          "Rancang akses VPN karyawan",
          "Isi keputusan VPN akses jarak jauh perusahaan.",
          [
            { label: "Login VPN wajib memakai", terima: ["mfa", "multi-factor", "autentikasi dua faktor"], opsi: ["MFA", "Password saja", "Tanpa login"] },
            { label: "Sesudah terhubung, karyawan hanya boleh ke", terima: ["aplikasi yang dibutuhkan", "aplikasi sesuai peran", "layanan sesuai peran"], opsi: ["Aplikasi sesuai peran", "Seluruh jaringan internal datar", "Database langsung"] },
          ],
          "VPN dengan {0}; akses hanya ke {1}, bukan jaringan datar.",
          ["Terowongan aman plus hak sempit.", "MFA dan aplikasi sesuai peran."],
          "VPN melindungi jalur, bukan titik akhir; hak di dalam tetap dibatasi.",
          "Rancangan VPN karyawan ditetapkan."
        ),
        tandai(
          "Tandai kelemahan VPN perusahaan",
          "Tandai konfigurasi VPN yang berbahaya.",
          ["Konfigurasi", "Keterangan"],
          [
            ["VPN tanpa MFA, password saja", "kredensial tunggal"],
            ["Semua pengguna VPN masuk jaringan datar penuh", "hak datar"],
            ["Perangkat pribadi tak terkelola boleh VPN penuh", "titik akhir asing"],
            ["Sertifikat perangkat dan MFA wajib", "aman"],
            ["Akun VPN mantan karyawan masih aktif", "akses yatim"],
          ],
          [0, 1, 2, 4],
          ["Tanpa MFA, datar, perangkat asing, akun yatim adalah bahaya.", "Empat konfigurasi itu membuka internal."],
          "VPN yang longgar memindahkan perimeter ke perangkat terlemah.",
          "Kelemahan VPN diperbaiki."
        ),
        pilih(
          "Tantangan: VPN vs akses per aplikasi",
          "Untuk aplikasi web internal, alternatif modern selain VPN jaringan penuh?",
          [
            ["Akses per aplikasi dengan identitas dan konteks perangkat (ZTNA), tanpa masuk jaringan datar", true, "Benar. Hak per aplikasi lebih sempit daripada terowongan jaringan."],
            ["Buka aplikasi langsung ke internet tanpa login", false, "Itu menghapus perlindungan sama sekali."],
            ["VPN tanpa MFA agar cepat", false, "Kecepatan tidak mengalahkan kredensial tunggal."],
          ],
          ["Terowongan jaringan vs hak per aplikasi.", "ZTNA memberi akses aplikasi, bukan jaringan."],
          "Akses jarak jauh modern menyempit dari jaringan ke aplikasi.",
          "Akses per aplikasi dipertimbangkan untuk web internal."
        ),
      ],
      "VPN dengan MFA dan hak per aplikasi, bukan jaringan datar.",
      ["Lindungi jalur dan batasi hak", "Perangkat terkelola", "Cabut akun yatim"]
    ),
    // IPsec
    sesi(
      "Site-to-site antar kantor dengan IPsec",
      "Kantor pusat Jakarta dan cabang Surabaya dihubungkan IPsec. Negosiasi IKEv2 gagal dan tim memeriksa parameternya. Kamu menertibkan konfigurasinya.",
      "Kamu bisa menjelaskan peran IKEv2 dan ESP serta parameter aman IPsec.",
      [
        isi(
          "Parameter IPsec yang aman",
          "Isi keputusan konfigurasi IPsec antar kantor.",
          [
            { label: "Negosiasi kunci dan autentikasi memakai", terima: ["ikev2"], opsi: ["IKEv2", "IKEv1 mode agresif PSK lemah", "Tanpa autentikasi"] },
            { label: "Enkripsi paket IP dilakukan", terima: ["esp"], opsi: ["ESP", "AH saja tanpa enkripsi", "Tanpa enkripsi"] },
          ],
          "Negosiasi {0}, enkripsi paket oleh {1} dengan cipher modern.",
          ["IKEv2 menegosiasi, ESP mengenkripsi.", "IKEv2 dan ESP."],
          "IPsec matang dan tertanam luas; keamanannya di parameter yang dipilih.",
          "Parameter IPsec antar kantor ditetapkan."
        ),
        tandai(
          "Tandai konfigurasi IPsec lemah",
          "Tandai pilihan IPsec yang harus diganti.",
          ["Pilihan", "Keterangan"],
          [
            ["PSK pendek dibagikan lewat email", "rahasia lemah tersebar"],
            ["Sertifikat untuk autentikasi gerbang", "kuat"],
            ["Cipher DES dan hash MD5", "usang"],
            ["Perfect forward secrecy dimatikan", "rekaman terbuka kelak"],
            ["AES-GCM dengan DH kelompok kuat", "modern"],
          ],
          [0, 2, 3],
          ["PSK lemah, cipher usang, tanpa PFS adalah lemah.", "Tiga pilihan itu harus diganti."],
          "Protokol kuat dengan parameter usang tetap lemah.",
          "Konfigurasi IPsec dipermodern."
        ),
        urut(
          "Tantangan: debug IKEv2 gagal",
          "Susun penelusuran negosiasi IKEv2 yang gagal antar gerbang.",
          [
            "Periksa jangkauan UDP 500 dan 4500 antar gerbang",
            "Bandingkan proposal cipher dan DH kedua sisi",
            "Periksa sertifikat atau PSK dan masa berlakunya",
            "Periksa jam kedua gerbang untuk validasi sertifikat",
            "Baca log negosiasi dan uji dengan satu parameter diubah",
          ],
          ["Jaringan, proposal, kredensial, jam, log.", "Port UDP, proposal, sertifikat, jam, log negosiasi."],
          "Kegagalan IKE biasanya ketidakcocokan parameter atau kredensial.",
          "Negosiasi IKEv2 berhasil dan terowongan naik."
        ),
      ],
      "IKEv2 menegosiasi, ESP mengenkripsi, parameter modern dengan PFS.",
      ["Sertifikat gerbang", "Cipher modern", "PFS menyala"]
    ),
    // WireGuard
    sesi(
      "VPN ramping berbasis kunci publik",
      "Tim kecil perusahaan memilih WireGuard untuk akses admin karena konfigurasinya ringkas. Kamu membuat konfigurasi peer yang benar.",
      "Kamu bisa mengonfigurasi WireGuard per peer dengan AllowedIPs sempit.",
      [
        kode(
          "Konfigurasi peer WireGuard",
          "Lengkapi konfigurasi klien lab: kunci publik server, endpoint, dan AllowedIPs hanya jaringan admin 10.10.0.0/24.",
          "WireGuard (konfigurasi)",
          "[Interface]\nPrivateKey = <kunci-privat-klien>\nAddress = 10.10.0.2/32\n\n[Peer]\n# lengkapi di sini",
          [
            ["PublicKey server dinyatakan", "PublicKey\\s*="],
            ["Endpoint server dinyatakan", "Endpoint\\s*="],
            ["AllowedIPs sempit jaringan admin", "AllowedIPs\\s*=\\s*10\\.10\\.0\\.0/24"],
          ],
          "[Interface]\nPrivateKey = <kunci-privat-klien>\nAddress = 10.10.0.2/32\n\n[Peer]\nPublicKey = <kunci-publik-server>\nEndpoint = vpn.contoh.id:51820\nAllowedIPs = 10.10.0.0/24\nPersistentKeepalive = 25",
          ["Peer butuh PublicKey, Endpoint, AllowedIPs.", "AllowedIPs hanya 10.10.0.0/24 untuk jaringan admin."],
          "AllowedIPs adalah kebijakan routing sekaligus izin peer di WireGuard.",
          "Klien hanya menjangkau jaringan admin lewat terowongan."
        ),
        pilih(
          "Kenapa WireGuard mudah diaudit",
          "Apa keunggulan desain WireGuard dibanding VPN lama?",
          [
            ["Kode kecil dan konfigurasi berbasis kunci publik per peer, permukaan serangan sempit", true, "Benar. Kesederhanaan adalah fitur keamanan."],
            ["Tidak memakai enkripsi agar cepat", false, "WireGuard memakai ChaCha20-Poly1305."],
            ["Tanpa kunci sama sekali", false, "Kunci statis Curve25519 adalah identitas peer."],
          ],
          ["Ramping dan berbasis kunci.", "Kode kecil mudah diaudit, kunci per peer."],
          "Protokol sederhana mengurangi kelas kesalahan konfigurasi.",
          "Alasan memilih WireGuard dipahami."
        ),
        isi(
          "Tantangan: cabut peer yang keluar",
          "Isi pencabutan akses WireGuard karyawan yang resign.",
          [
            { label: "Peer karyawan dicabut dengan menghapus", terima: ["kunci publik peer", "publickey peer", "entri peer"], opsi: ["Kunci publik peer dari server", "Nama karyawan saja", "Tidak bisa dicabut"] },
            { label: "Kunci privat karyawan yang tersebar harus dianggap", terima: ["terbakar", "tidak berlaku", "dicabut"], opsi: ["Terbakar dan tidak berlaku", "Masih aman dipakai orang lain", "Dibagikan ke pengganti"] },
          ],
          "Cabut {0} di server; kunci privat lama {1}.",
          ["Identitas peer adalah kuncinya.", "Hapus kunci publik peer, kunci lama terbakar."],
          "Pencabutan per peer semudah menghapus kuncinya.",
          "Akses WireGuard karyawan keluar dicabut."
        ),
      ],
      "WireGuard: kunci per peer, AllowedIPs sempit, cabut dengan hapus kunci.",
      ["ChaCha20-Poly1305", "AllowedIPs adalah kebijakan", "Kode kecil mudah diaudit"]
    ),
    // Split tunnel
    sesi(
      "Lalu lintas mana yang masuk terowongan",
      "Karyawan mengeluh VPN full tunnel membuat rapat video lambat, tetapi keamanan khawatir split tunnel melewatkan inspeksi. Kamu memutuskan per kelompok pengguna.",
      "Kamu bisa memilih split atau full tunnel berdasarkan risiko.",
      [
        isi(
          "Keputusan tunnel per kelompok",
          "Isi kebijakan tunnel perusahaan.",
          [
            { label: "Admin dengan akses sensitif memakai", terima: ["full tunnel"], opsi: ["Full tunnel terinspeksi", "Split tunnel bebas", "Tanpa VPN"] },
            { label: "Karyawan umum ke aplikasi internal memakai", terima: ["split tunnel", "split tunnel terbatas"], opsi: ["Split tunnel terbatas ke aplikasi internal", "Full tunnel untuk semua", "Internet langsung ke internal"] },
          ],
          "Admin {0}; karyawan umum {1} dengan DNS perusahaan untuk domain internal.",
          ["Risiko tinggi diinspeksi penuh, umum dibatasi tujuan.", "Full tunnel admin, split terbatas karyawan."],
          "Split tunnel mengurangi beban gerbang tetapi melewatkan inspeksi internet umum.",
          "Kebijakan tunnel per kelompok ditetapkan."
        ),
        tandai(
          "Tandai risiko split tunnel",
          "Tandai risiko yang harus dimitigasi pada split tunnel.",
          ["Risiko", "Keterangan"],
          [
            ["Lalu lintas internet karyawan tidak terinspeksi perusahaan", "buta inspeksi"],
            ["Perangkat menjembatani internet dan jaringan internal", "bridge berbahaya"],
            ["Rapat video lebih cepat", "manfaat"],
            ["DNS internal bocor ke resolver publik", "kebocoran nama"],
            ["Beban gerbang VPN berkurang", "manfaat"],
          ],
          [0, 1, 3],
          ["Buta inspeksi, bridging, DNS bocor adalah risiko split.", "Tiga risiko itu dimitigasi kebijakan dan endpoint."],
          "Split tunnel adalah pertukaran kinerja dan visibilitas.",
          "Risiko split tunnel dimitigasi."
        ),
        pilih(
          "Tantangan: perangkat tak terkelola split tunnel",
          "Perangkat pribadi tak terkelola dengan split tunnel ke jaringan internal. Penilaianmu?",
          [
            ["Berisiko tinggi; batasi ke aplikasi web dengan konteks perangkat atau tolak", true, "Benar. Titik akhir asing menjembatani internet ke internal."],
            ["Aman karena terowongannya terenkripsi", false, "Enkripsi jalur tidak membersihkan titik akhir."],
            ["Aman asal password kuat", false, "Password tidak menilai kesehatan perangkat."],
          ],
          ["Titik akhir asing adalah jembatan.", "Batasi per aplikasi atau tolak perangkat asing."],
          "Kepercayaan perangkat menentukan bentuk akses jarak jauh.",
          "Perangkat pribadi dibatasi akses web terkonteks."
        ),
      ],
      "Split vs full tunnel dipilih per risiko dan kepercayaan perangkat.",
      ["Full untuk admin sensitif", "Split terbatas karyawan", "DNS internal tidak bocor"]
    ),
    // Site-to-site
    sesi(
      "Cabang yang terhubung selalu",
      "Kantor cabang di Purwokerto terhubung site-to-site ke pusat. Semua perangkat cabang bisa menjangkau semua server pusat. Kamu menyempitkan kepercayaan antar situs.",
      "Kamu bisa membatasi aliran site-to-site hanya layanan yang dibutuhkan cabang.",
      [
        tandai(
          "Tandai aliran cabang yang sah",
          "Tandai aliran cabang ke pusat yang boleh dibuka.",
          ["Aliran", "Keterangan"],
          [
            ["Kasir cabang ke aplikasi penjualan pusat 443", "kebutuhan cabang"],
            ["Semua perangkat cabang ke database pusat langsung", "terlalu luas"],
            ["Printer cabang ke server cetak pusat spesifik", "kebutuhan"],
            ["Wi-Fi tamu cabang ke server berkas pusat", "tamu ke internal"],
            ["Admin cabang ke jump host pusat tercatat", "administrasi"],
          ],
          [0, 2, 4],
          ["Hanya layanan yang dibutuhkan cabang yang dibuka.", "Aplikasi penjualan, cetak spesifik, jump host adalah sah."],
          "Terowongan aman tidak berarti hak akses datar antar situs.",
          "Matriks aliran antar situs ditetapkan."
        ),
        urut(
          "Segmentasi di dalam terowongan",
          "Susun penyempitan site-to-site yang datar.",
          [
            "Petakan layanan pusat yang benar-benar dipakai cabang",
            "Tulis aturan firewall antar situs per layanan dan sumber",
            "Jalankan mode catat untuk melihat aliran yang akan putus",
            "Aktifkan pembatasan dan pantau keluhan cabang",
            "Tinjau aliran antar situs berkala dengan pemilik layanan",
          ],
          ["Petakan kebutuhan, aturan per layanan, uji catat, aktifkan.", "Petakan layanan, aturan firewall, mode catat, aktifkan, tinjau berkala."],
          "Segmentasi berlaku juga di dalam terowongan antar situs.",
          "Cabang hanya menjangkau layanan yang dibutuhkan."
        ),
        pilih(
          "Tantangan: cabang terkompromi",
          "Satu perangkat cabang terinfeksi. Apa yang membatasi dampaknya ke pusat?",
          [
            ["Firewall antar situs per layanan, segmentasi cabang, dan deteksi di kedua sisi", true, "Benar. Terowongan tidak boleh menjadi jalan tol serangan."],
            ["Enkripsi terowongan saja cukup", false, "Enkripsi melindungi jalur, bukan membatasi hak."],
            ["Putuskan cabang selamanya", false, "Pembatasan terencana lebih baik daripada putus total."],
          ],
          ["Batasi hak di dalam terowongan.", "Firewall per layanan dan segmentasi membatasi dampak."],
          "Kepercayaan antar situs harus sekecil kebutuhan bisnis.",
          "Dampak kompromi cabang terbatas."
        ),
      ],
      "Site-to-site disegmentasi per layanan, bukan datar.",
      ["Terowongan bukan hak datar", "Firewall antar situs", "Tinjau aliran berkala"]
    ),
    // E2EE
    sesi(
      "Klaim enkripsi yang harus dibuktikan",
      "Vendor aplikasi chat perusahaan mengklaim end-to-end encrypted, tetapi servernya bisa membaca pesan untuk fitur pencarian. Kamu menilai klaimnya.",
      "Kamu bisa membedakan E2EE sejati dari enkripsi transport.",
      [
        pilih(
          "Nilai klaim vendor",
          "Server vendor bisa membaca isi pesan. Penilaian klaim E2EE-nya?",
          [
            ["Bukan E2EE; itu enkripsi transport karena server melihat plaintext", true, "Benar. E2EE berarti hanya perangkat pengirim dan penerima yang bisa membaca."],
            ["E2EE penuh karena TLS kuat", false, "TLS melindungi jalur ke server, server tetap membaca."],
            ["Tidak terenkripsi sama sekali", false, "Ada enkripsi transport, hanya bukan end-to-end."],
          ],
          ["Siapa yang memegang kunci dan bisa membaca?", "Server bisa membaca berarti bukan E2EE."],
          "E2EE adalah soal siapa yang tidak bisa membaca, termasuk penyedia.",
          "Klaim vendor diluruskan dalam evaluasi."
        ),
        tandai(
          "Tandai sifat E2EE sejati",
          "Tandai sifat yang menunjukkan E2EE sejati.",
          ["Sifat", "Keterangan"],
          [
            ["Kunci hanya di perangkat pengguna", "inti E2EE"],
            ["Penyedia tidak bisa membaca isi pesan", "inti E2EE"],
            ["Pencarian isi dilakukan di perangkat", "konsekuensi E2EE"],
            ["Server mengindeks plaintext untuk pencarian", "bukan E2EE"],
            ["Verifikasi kunci kontak tersedia", "melawan MITM"],
          ],
          [0, 1, 2, 4],
          ["Kunci di perangkat, penyedia buta, pencarian lokal, verifikasi kunci.", "Empat sifat itu E2EE sejati."],
          "Fitur server yang butuh plaintext bertentangan dengan E2EE.",
          "Kriteria E2EE untuk evaluasi vendor ditetapkan."
        ),
        isi(
          "Tantangan: metadata tetap terlihat",
          "Isi batas perlindungan E2EE untuk komunikasi perusahaan.",
          [
            { label: "E2EE melindungi isi, tetapi penyedia masih melihat", terima: ["metadata", "siapa bicara dengan siapa", "metadata komunikasi"], opsi: ["Metadata siapa dan kapan", "Isi pesan", "Kunci privat pengguna"] },
            { label: "Cadangan chat E2EE harus", terima: ["terenkripsi kunci pengguna", "terenkripsi", "dilindungi kunci pengguna"], opsi: ["Terenkripsi dengan kunci pengguna", "Plaintext di server", "Tanpa perlindungan"] },
          ],
          "Isi terlindungi, {0} masih terlihat; cadangan {1}.",
          ["E2EE bukan anonimitas penuh.", "Metadata terlihat, cadangan terenkripsi kunci pengguna."],
          "Memahami batas E2EE mencegah rasa aman berlebihan.",
          "Kebijakan komunikasi E2EE perusahaan jelas."
        ),
      ],
      "E2EE: hanya ujung yang bisa membaca, penyedia buta isi.",
      ["Transport bukan end-to-end", "Metadata tetap terlihat", "Cadangan terenkripsi"]
    ),
    // Certificate pinning
    sesi(
      "Aplikasi mobile yang hanya percaya servernya",
      "Aplikasi mobile perusahaan menerima sertifikat CA tepercaya mana pun. Sertifikat palsu dari CA yang disusupi bisa menyadap API-nya. Kamu memasang certificate pinning.",
      "Kamu bisa menerapkan pinning dengan rencana rotasi yang aman.",
      [
        isi(
          "Keputusan pinning aplikasi",
          "Isi kebijakan pinning aplikasi mobile perusahaan.",
          [
            { label: "Aplikasi hanya menerima", terima: ["kunci publik server perusahaan", "sertifikat server perusahaan", "pin kunci publik"], opsi: ["Kunci publik server perusahaan yang di-pin", "Sertifikat CA mana pun", "Sertifikat kedaluwarsa"] },
            { label: "Pin cadangan disiapkan untuk", terima: ["rotasi sertifikat", "pergantian kunci", "rotasi kunci"], opsi: ["Rotasi sertifikat tanpa memutus aplikasi", "Hiasan", "Melewati verifikasi"] },
          ],
          "Aplikasi mem-pin {0} dan menyiapkan pin cadangan untuk {1}.",
          ["Pinning tanpa cadangan memutus aplikasi saat rotasi.", "Kunci publik server dan rotasi sertifikat."],
          "Pinning menutup MITM sertifikat palsu, dengan harga pengelolaan rotasi.",
          "Kebijakan pinning dan cadangan ditetapkan."
        ),
        urut(
          "Rotasi sertifikat tanpa memutus aplikasi",
          "Susun rotasi kunci server yang di-pin aplikasi mobile.",
          [
            "Siapkan kunci dan sertifikat baru beserta pin cadangannya",
            "Rilis aplikasi yang memercayai pin lama dan pin baru",
            "Tunggu adopsi aplikasi cukup tinggi",
            "Pindahkan server ke kunci baru",
            "Cabut pin lama pada rilis berikutnya",
          ],
          ["Pin baru masuk aplikasi sebelum server berganti.", "Siapkan kunci baru, rilis pin ganda, tunggu adopsi, pindah server, cabut lama."],
          "Rotasi pinning adalah operasi rilis, bukan sekadar ganti sertifikat.",
          "Rotasi kunci berjalan tanpa memutus pengguna."
        ),
        pilih(
          "Tantangan: pinning untuk situs web publik",
          "Kenapa pinning jarang dipakai situs web publik di browser?",
          [
            ["Risiko memutus situs saat rotasi besar dan browser sudah punya mekanisme transparansi sertifikat", true, "Benar. Pinning web pernah ditinggalkan karena risiko operasionalnya."],
            ["Browser tidak mendukung TLS", false, "Browser mendukung TLS penuh."],
            ["Pinning membuat situs lambat", false, "Bukan soal kecepatan."],
          ],
          ["Risiko operasional vs manfaat di web publik.", "Transparansi sertifikat dan risiko rotasi menentukan."],
          "Pinning tepat untuk aplikasi terkendali, bukan web publik umum.",
          "Keputusan pinning per platform ditetapkan."
        ),
      ],
      "Pinning kunci publik dengan cadangan rotasi untuk aplikasi terkendali.",
      ["Tolak CA asing", "Pin cadangan wajib", "Rotasi adalah operasi rilis"]
    ),
    // PFS
    sesi(
      "Rekaman lama yang tetap aman",
      "Lalu lintas VPN perusahaan terekam pihak asing tahun lalu. Kunci gerbang bocor tahun ini. Kamu menilai apakah rekaman lama bisa dibuka.",
      "Kamu bisa menjelaskan perfect forward secrecy dan memastikan protokol memakainya.",
      [
        pilih(
          "Nilai rekaman lama",
          "Protokol memakai pertukaran kunci ephemeral. Kunci gerbang bocor sekarang, rekaman tahun lalu bagaimana?",
          [
            ["Tetap tidak bisa dibuka karena kunci sesi ephemeral sudah dibuang", true, "Benar. Itulah PFS: kompromi kunci jangka panjang tidak membuka sesi lama."],
            ["Terbuka semua karena kunci gerbang bocor", false, "Itu terjadi tanpa forward secrecy."],
            ["Hanya terbuka sebagian", false, "Kunci sesi ephemeral yang dibuang tidak bisa diturunkan dari kunci gerbang."],
          ],
          ["Kunci sesi ephemeral dibuang setelah sesi selesai.", "Rekaman lama tetap aman dengan PFS."],
          "TLS 1.3 dan WireGuard dirancang dengan forward secrecy bawaan.",
          "Dampak bocornya kunci gerbang dinilai terbatas."
        ),
        tandai(
          "Tandai konfigurasi ber-PFS",
          "Tandai konfigurasi yang memberi forward secrecy.",
          ["Konfigurasi", "Keterangan"],
          [
            ["TLS 1.3", "ephemeral bawaan"],
            ["TLS 1.2 RSA key exchange statis", "tanpa PFS"],
            ["WireGuard handshake Noise ephemeral", "PFS"],
            ["IPsec dengan PFS dimatikan", "tanpa PFS"],
            ["ECDHE cipher suite TLS 1.2", "PFS"],
          ],
          [0, 2, 4],
          ["Ephemeral key exchange adalah sumber PFS.", "TLS 1.3, WireGuard, dan ECDHE memberi PFS."],
          "Kunci sesi harus lahir ephemeral dan mati bersama sesi.",
          "Konfigurasi ber-PFS dipilih untuk semua layanan."
        ),
        isi(
          "Tantangan: kebijakan PFS perusahaan",
          "Isi kebijakan forward secrecy perusahaan.",
          [
            { label: "TLS minimum yang diwajibkan", terima: ["tls 1.2 dengan ecdhe", "tls 1.3", "1.3"], opsi: ["TLS 1.3, atau 1.2 ECDHE saja", "TLS 1.0", "SSLv3"] },
            { label: "Key exchange statis RSA", terima: ["dilarang", "dimatikan", "ditolak"], opsi: ["Dilarang", "Diizinkan", "Wajib"] },
          ],
          "Standar {0}; RSA statis {1} agar rekaman lama tetap aman.",
          ["Ephemeral saja yang diizinkan.", "TLS 1.3 atau ECDHE, RSA statis dilarang."],
          "PFS melindungi masa lalu dari kompromi masa depan.",
          "Kebijakan PFS diterbitkan."
        ),
      ],
      "Kunci sesi ephemeral dibuang; rekaman lama aman dari bocor kunci kelak.",
      ["TLS 1.3 dan WireGuard ber-PFS", "RSA statis dilarang", "PFS menyala di IPsec"]
    ),
  ],
}
