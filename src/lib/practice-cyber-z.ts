import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 51-52 (16 lesson): Wireless Security dan Email Security.
   Defensif: konfigurasi aman, deteksi, dan respons; serangan hanya dikenali polanya untuk dicegah. */

export const PRACTICE_CYBER_Z: Record<number, PracticeSession[]> = {
  51: [
    // WPA3
    sesi(
      "WPA3 untuk Wi-Fi kasir kafe",
      "Kafe di Bandung mengganti router lama. SSID kasir masih WPA2 dengan password nama kafe yang ditempel di dinding, dan SSID pelanggan menyatu dengan jaringan kasir.",
      "Kamu bisa menangani WPA3 pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: WPA3",
          "Tandai baris yang menunjukkan kelemahan yang diperbaiki WPA3 atau masalah kredensial pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Handshake WPA2-PSK terekam dari meja pelanggan", "bisa ditebak offline"],
            ["Password SSID kasir sama dengan nama kafe, ditempel di dinding", "kredensial publik"],
            ["Frame deauth palsu memutus tablet kasir", "PMF belum wajib"],
            ["SSID pelanggan dan kasir satu jaringan", "tanpa pemisahan"],
            ["Kanal Wi-Fi 6 dipakai AP tetangga juga", "interferensi biasa"],
          ],
          [0, 1, 2, 3],
          ["Bedakan masalah keamanan dari sekadar interferensi sinyal.", "SAE menutup tebakan offline dan PMF menolak frame manajemen palsu."],
          "Handshake PSK bisa ditebak offline, frame deauth palsu diterima tanpa PMF, dan password publik membuat kriptografi apa pun tidak berarti.",
          "Kelemahan Wi-Fi kasir terpetakan: WPA2-PSK, tanpa PMF, password publik, tanpa pemisahan SSID."
        ),
        pilih(
          "Keputusan: WPA3",
          "Konfigurasi mana yang benar untuk SSID kasir setelah router diganti?",
          [
            ["WPA3 murni, passphrase panjang unik, SSID kasir terpisah VLAN dari pelanggan", true, "Benar. SAE + PMF wajib, kredensial kuat, dan pemisahan jaringan bekerja berlapis."],
            ["WPA3 mode transisi selamanya agar HP lama pelanggan tetap bisa masuk SSID kasir", false, "Belum tepat. Mode transisi berkepanjangan membiarkan klien lama tetap rentan, dan pelanggan tidak boleh masuk SSID kasir."],
            ["WPA3 dengan password nama kafe agar staf mudah ingat", false, "Belum tepat. SAE tidak menolong bila passwordnya diketahui semua orang."],
          ],
          ["Ingat tiga masalah dari bukti yang kamu tandai.", "Perbaikan harus menjawab tebakan offline, frame palsu, dan password publik sekaligus."],
          "WPA3 murni memberi SAE dan PMF wajib; passphrase unik dan VLAN terpisah menutup celah kredensial dan jangkauan.",
          "SSID kasir kini WPA3 murni dengan passphrase unik dan VLAN terpisah dari pelanggan."
        ),
        isi(
          "Tantangan: terapkan WPA3",
          "Isi keputusan penerapan WPA3 untuk kafe ini. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "SSID pelanggan", terima: ["SSID terpisah, hanya internet, tanpa akses ke kasir"], opsi: ["SSID terpisah, hanya internet, tanpa akses ke kasir", "Satu SSID dengan kasir agar praktis", "SSID kasir dibuka untuk pelanggan setia"] },
            { label: "Saat staf yang tahu passphrase kasir keluar", terima: ["Ganti passphrase SSID kasir"], opsi: ["Biarkan, WPA3 sudah aman", "Ganti passphrase SSID kasir", "Tempel passphrase baru di dinding"] },
          ],
          "SSID pelanggan: {0}. Saat staf keluar: {1}.",
          ["Pilih yang menutup jangkauan dan kredensial lama.", "Pemisahan jaringan dan rotasi kredensial adalah pasangan WPA3."],
          "Pelanggan cukup internet saja; passphrase diganti saat orang yang tahu keluar.",
          "Keputusan tercatat: SSID pelanggan terpisah dan passphrase kasir dirotasi saat staf keluar."
        ),
      ],
      "WPA3 memakai SAE dan mewajibkan PMF, sehingga tangkapan handshake tidak lagi bahan tebakan offline dan frame deauth palsu ditolak. Password tetap harus kuat dan SSID internal dipisah.",
      ["WPA3 = SAE + PMF wajib", "Password publik membatalkan kriptografi kuat", "Pisahkan SSID internal dari tamu"]
    ),
    // Evil Twin
    sesi(
      "Evil twin di lobi hotel",
      "Karyawan logistik di hotel melihat dua SSID bernama sama dengan Wi-Fi kantor cabang. Satu membuka halaman login yang meminta password email kantor.",
      "Kamu bisa menangani Evil Twin pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Evil Twin",
          "Tandai baris yang merupakan tanda evil twin, bukan perilaku jaringan sah.",
          ["Pengamatan", "Keterangan"],
          [
            ["Dua SSID identik, satu dari BSSID asing", "AP peniru"],
            ["Halaman login Wi-Fi meminta password email kantor", "panen kredensial"],
            ["Laptop 802.1X menolak satu SSID karena sertifikat RADIUS tidak cocok", "validasi bekerja"],
            ["Sinyal SSID peniru jauh lebih kuat dari biasanya", "umpan klien"],
            ["SSID kantor cabang hanya muncul di kantor cabang", "keadaan normal"],
          ],
          [0, 1, 3],
          ["Mana yang menunjukkan AP palsu sedang menjebak?", "AP sah perusahaan tidak meminta password email lewat halaman web."],
          "SSID kembar dari BSSID asing, sinyal umpan, dan halaman panen password adalah pola evil twin; penolakan sertifikat justru tanda kontrol bekerja.",
          "Tanda evil twin terpetakan dan dilaporkan ke IT beserta BSSID asingnya."
        ),
        pilih(
          "Keputusan: Evil Twin",
          "Karyawan sudah terlanjur membuka halaman login itu. Tindakan benar apa?",
          [
            ["Jangan masukkan kredensial, putuskan koneksi, laporkan ke IT", true, "Benar. Itu pola panen kredensial; laporanmu membantu IT memblokir dan memperingatkan yang lain."],
            ["Masukkan password agar bisa lanjut bekerja, toh HTTPS", false, "Belum tepat. Halaman itu milik penyerang; password yang dimasukkan langsung jadi miliknya."],
            ["Matikan antivirus lalu coba lagi", false, "Belum tepat. Itu memperbesar paparan, bukan menyelesaikan masalah."],
          ],
          ["Ingat siapa pemilik halaman login itu.", "Kredensial tidak pernah diberikan ke halaman login Wi-Fi."],
          "Putuskan koneksi dan laporkan; bila sempat memasukkan password, segera ganti dan cabut sesi.",
          "Karyawan terputus dari AP palsu dan IT menerima laporan BSSID asing."
        ),
        isi(
          "Tantangan: terapkan Evil Twin",
          "Isi konfigurasi klien perusahaan agar evil twin ditolak otomatis. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Keamanan SSID kantor", terima: ["WPA3-Enterprise 802.1X"], opsi: ["WPA2-PSK password bersama", "WPA3-Enterprise 802.1X", "Terbuka dengan halaman login"] },
            { label: "Validasi sertifikat server RADIUS", terima: ["Aktif, CA perusahaan, nama server tetap"], opsi: ["Aktif, CA perusahaan, nama server tetap", "Mati agar tidak ribet", "Terima sertifikat baru apa pun"] },
          ],
          "SSID kantor: {0}. Validasi sertifikat RADIUS: {1}.",
          ["Pilih yang membuat klien bisa membuktikan identitas AP.", "Autentikasi dua arah menolak AP yang tidak bisa membuktikan identitas."],
          "802.1X dengan validasi sertifikat ketat membuat laptop menolak evil twin sebelum pengguna sempat tertipu.",
          "Profil Wi-Fi perusahaan terkunci: 802.1X dan validasi sertifikat RADIUS aktif."
        ),
      ],
      "Evil twin meniru SSID untuk menjebak klien. 802.1X dengan validasi sertifikat menolak AP palsu, dan HTTPS serta pemantauan BSSID adalah lapisan tambahan.",
      ["Evil twin meniru nama, bukan identitas", "Validasi sertifikat RADIUS wajib aktif", "Halaman login meminta password email = jebakan"]
    ),
    // Deauthentication
    sesi(
      "Scanner gudang terputus berulang",
      "Di gudang Bekasi, scanner barcode terputus dari Wi-Fi tiap sore. Pemantauan nirkabel menunjukkan ribuan frame deauth dari BSSID asing.",
      "Kamu bisa menangani Deauthentication pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        term(
          "Jalankan di terminal: Deauthentication",
          "Periksa ringkasan pemantauan nirkabel untuk memastikan sumber pemutusan. Ketik perintah menampilkan statistik frame deauth per BSSID dari file log pemantauan.",
          "log pemantauan: /var/log/wids/deauth.log (kolom: waktu bssid frame jumlah)\nTugas: hitung jumlah frame per BSSID, urutkan terbanyak.",
          ["(awk|grep|sort|uniq).*deauth", "deauth.*(awk|sort|uniq|grep)"],
          ["Pakai alat pengolah teks pada file log itu.", "awk/sort/uniq pada deauth.log untuk menghitung per BSSID."],
          "Statistik per BSSID menunjukkan satu alamat asing mengirim ribuan frame deauth: itu sumber pemutusannya, bukan kerusakan scanner.",
          "Terminal menampilkan BSSID asing sebagai pengirim ribuan frame deauth; scanner sehat.",
          [
            ["ping", "Ping hanya menunjukkan koneksi putus, bukan siapa pengirim frame deauth-nya."],
            ["reboot|restart", "Restart AP tidak menghentikan frame palsu dan menghilangkan bukti."],
          ]
        ),
        pilih(
          "Keputusan: Deauthentication",
          "Kontrol yang paling tepat menghentikan pemutusan ini apa?",
          [
            ["Aktifkan WPA3 dengan PMF wajib dan lacak sumber BSSID asing", true, "Benar. PMF menandatangani frame manajemen sehingga deauth palsu gagal verifikasi dan diabaikan."],
            ["Ganti nama SSID setiap hari", false, "Belum tepat. Frame palsu tetap diterima klien apa pun nama SSID-nya."],
            ["Naikkan daya pancar AP semaksimal mungkin", false, "Belum tepat. Daya besar tidak membuat klien menolak frame palsu."],
          ],
          ["Masalahnya frame palsu dipercaya klien.", "Frame manajemen harus terautentikasi: itu PMF."],
          "PMF wajib pada WPA3 membuat deauth palsu ditolak; pelacakan BSSID menemukan sumbernya.",
          "SSID operasional pindah ke WPA3 PMF wajib; pemutusan scanner berhenti."
        ),
        isi(
          "Tantangan: terapkan Deauthentication",
          "Isi keputusan tindak lanjut untuk gudang ini. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perangkat lama yang belum mendukung PMF", terima: ["Pisahkan ke SSID khusus terbatas sambil dijadwalkan ganti"], opsi: ["Biarkan campur di SSID utama mode transisi selamanya", "Pisahkan ke SSID khusus terbatas sambil dijadwalkan ganti", "Matikan PMF untuk semua"] },
            { label: "Pemantauan berikutnya", terima: ["Alert lonjakan frame deauth dan BSSID asing"], opsi: ["Tidak perlu, sudah WPA3", "Alert lonjakan frame deauth dan BSSID asing", "Cek manual setahun sekali"] },
          ],
          "Perangkat lama: {0}. Pemantauan: {1}.",
          ["Jangan korbankan semua demi perangkat lama.", "Mode transisi campuran membiarkan klien lama tetap rentan."],
          "Perangkat lama diisolasi terbatas, sisanya PMF wajib, dan lonjakan deauth jadi alert.",
          "Rencana tercatat: isolasi perangkat lama dan alert deauth aktif."
        ),
      ],
      "Frame deauth palsu memutus klien dari AP. PMF menandatangani frame manajemen sehingga yang palsu ditolak, dan lonjakan deauth adalah sinyal deteksi yang berguna.",
      ["Deauth palsu = frame manajemen tak terautentikasi", "PMF wajib menolak frame palsu", "Lonjakan deauth adalah alert, bukan gangguan biasa"]
    ),
    // WPS
    sesi(
      "WPS aktif di klinik",
      "Audit klinik di Semarang: Wi-Fi berpassword panjang, tetapi WPS PIN aktif di router lama tanpa penguncian percobaan gagal.",
      "Kamu bisa menangani WPS pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: WPS",
          "Tandai baris yang menunjukkan risiko WPS pada temuan audit ini.",
          ["Temuan", "Keterangan"],
          [
            ["WPS PIN aktif, tanpa penguncian percobaan", "bisa ditebak bertahap"],
            ["PIN terverifikasi dua bagian terpisah", "ruang tebak kecil"],
            ["Password Wi-Fi 20 karakter acak", "kuat, tapi dilewati WPS"],
            ["Firmware router 3 tahun tidak diperbarui", "risiko tambahan"],
            ["SSID klinik tidak disembunyikan", "bukan masalah"],
          ],
          [0, 1, 3],
          ["Jalur masuk mana yang melewati password?", "Keamanan ditentukan jalur terlemah."],
          "WPS PIN yang terverifikasi dua bagian hanya butuh sekitar sebelas ribu kombinasi; password panjang tidak relevan karena WPS melewatinya.",
          "Risiko terpetakan: WPS PIN tanpa penguncian adalah pintu masuk terlemah klinik."
        ),
        pilih(
          "Keputusan: WPS",
          "Kesimpulan audit yang benar apa?",
          [
            ["Jaringan tetap rentan: penyerang masuk lewat tebakan PIN WPS, matikan WPS PIN", true, "Benar. WPS adalah jalur alternatif yang melewati password sama sekali."],
            ["Aman karena passwordnya panjang", false, "Belum tepat. Penyerang tidak menebak password; ia menebak PIN."],
            ["WPS hanya untuk printer, jadi tidak berpengaruh", false, "Belum tepat. PIN yang benar memberi akses jaringan penuh."],
          ],
          ["Ingat jalur terlemah menentukan keamanan.", "Matikan WPS PIN di semua router dan AP."],
          "WPS PIN harus mati; kemudahan pairing diganti cara terkontrol seperti QR WPA3 atau tombol fisik sesaat.",
          "WPS PIN dimatikan di router klinik dan dicatat di checklist konfigurasi."
        ),
        isi(
          "Tantangan: terapkan WPS",
          "Isi checklist konfigurasi router klinik setelah audit. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "WPS PIN", terima: ["Mati"], opsi: ["Aktif untuk kemudahan staf", "Mati", "Aktif hanya malam hari"] },
            { label: "Panel admin router", terima: ["Password unik, akses dari internet mati"], opsi: ["Password bawaan pabrik", "Password unik, akses dari internet mati", "Terbuka agar mudah dirawat dari rumah"] },
          ],
          "WPS PIN: {0}. Panel admin: {1}.",
          ["Tutup jalur alternatif dan panel pengelolaan.", "Router yang tidak bisa mematikan WPS harus diganti."],
          "WPS mati, panel admin berpassword unik dan tidak terekspos internet, firmware dijadwalkan diperbarui.",
          "Checklist router klinik terisi dan jadi standar cabang lain."
        ),
      ],
      "WPS PIN terverifikasi dua bagian sehingga mudah ditebak dan melewati password Wi-Fi sepenuhnya. Matikan WPS PIN, pakai WPA3 dan passphrase kuat.",
      ["WPS PIN ruang tebaknya kecil", "Jalur terlemah menentukan keamanan", "Matikan WPS PIN di semua AP"]
    ),
    // 802.1X
    sesi(
      "802.1X di pabrik Karawang",
      "Pabrik manufaktur memakai satu password Wi-Fi bersama untuk laptop karyawan, ponsel pribadi, dan mesin produksi. Karyawan yang resign masih tahu password itu.",
      "Kamu bisa menangani 802.1X pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: 802.1X",
          "Tandai kelemahan desain password bersama yang terlihat di situasi ini.",
          ["Pengamatan", "Keterangan"],
          [
            ["Password tidak bisa dicabut per orang", "tanpa identitas"],
            ["Tidak diketahui siapa terhubung ke jaringan", "tanpa akuntabilitas"],
            ["Mesin produksi satu jaringan dengan ponsel pribadi", "tanpa pemisahan"],
            ["Laptop hilang berarti ganti password untuk semua", "biaya operasional"],
            ["Sinyal Wi-Fi kuat di seluruh lantai", "keadaan baik"],
          ],
          [0, 1, 2, 3],
          ["Masalahnya bukan kekuatan password, melainkan identitas.", "802.1X memberi identitas per pengguna/perangkat dan VLAN otomatis."],
          "Password bersama gagal di pencabutan, akuntabilitas, dan pemisahan jaringan sekaligus.",
          "Kelemahan password bersama terpetakan untuk usulan 802.1X."
        ),
        urut(
          "Urutkan proses: 802.1X",
          "Urutkan alur autentikasi 802.1X dengan sertifikat perangkat (EAP-TLS) dari awal sampai klien dapat jaringan yang benar.",
          [
            "Laptop meminta bergabung, AP membuka hanya lalu lintas autentikasi",
            "AP meneruskan bukti sertifikat laptop ke server RADIUS",
            "RADIUS memverifikasi sertifikat ke CA perusahaan",
            "RADIUS menerima dan memerintahkan AP menempatkan laptop di VLAN karyawan",
            "Laptop mendapat akses penuh sesuai VLAN-nya",
          ],
          ["Mulai dari port yang masih tertutup.", "RADIUS yang memutuskan terima/tolak dan VLAN-nya."],
          "Selama belum lolos, port hanya mengizinkan autentikasi; setelah lolos RADIUS menentukan VLAN klien.",
          "Alur 802.1X terdokumentasi untuk tim jaringan pabrik."
        ),
        isi(
          "Tantangan: terapkan 802.1X",
          "Isi pemetaan hasil autentikasi ke jaringan pabrik. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Laptop karyawan bersertifikat", terima: ["VLAN karyawan"], opsi: ["VLAN karyawan", "VLAN tamu", "Jaringan mesin produksi"] },
            { label: "Mesin produksi dan IoT", terima: ["VLAN khusus tanpa internet"], opsi: ["VLAN karyawan", "VLAN khusus tanpa internet", "Bebas internet untuk update kapan pun"] },
            { label: "Laptop hilang", terima: ["Cabut sertifikat perangkat itu saja"], opsi: ["Ganti password Wi-Fi semua orang", "Cabut sertifikat perangkat itu saja", "Biarkan, passwordnya panjang"] },
          ],
          "Laptop karyawan: {0}. Mesin produksi: {1}. Laptop hilang: {2}.",
          ["Identitas per perangkat memungkinkan pencabutan individual.", "Ponsel pribadi masuk VLAN tamu, bukan karyawan."],
          "Sertifikat perangkat + pemetaan VLAN memisahkan karyawan, tamu, dan mesin, dan pencabutan cukup per unit.",
          "Desain 802.1X pabrik tercatat: EAP-TLS, VLAN per kelas perangkat, cabut per sertifikat."
        ),
      ],
      "802.1X memeriksa identitas sebelum akses jaringan diberikan; RADIUS memutuskan terima/tolak dan VLAN klien. Sertifikat perangkat lebih kuat dan mudah dicabut per unit.",
      ["Identitas dulu, akses kemudian", "RADIUS menentukan VLAN", "Sertifikat perangkat dicabut per unit"]
    ),
    // Rogue AP
    sesi(
      "Router pribadi di cabang Makassar",
      "Pemantauan menemukan BSSID asing menyiarkan SSID terbuka dan terhubung ke switch lantai dua cabang distribusi. Ternyata router pribadi staf untuk memperluas sinyal.",
      "Kamu bisa menangani Rogue AP pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        term(
          "Jalankan di terminal: Rogue AP",
          "Periksa tabel MAC switch untuk membuktikan router asing itu terhubung ke LAN internal. Ketik perintah menampilkan MAC asing pada port switch dari file inventaris.",
          "inventaris: /var/log/net/mac-table.txt (kolom: port mac vendor keterangan)\nTugas: tampilkan baris yang keterangannya bukan perangkat terdaftar.",
          ["(grep|awk).*mac-table", "mac-table.*(grep|awk)"],
          ["Saring file inventaris MAC itu.", "grep/awk pada mac-table.txt untuk baris tak terdaftar."],
          "MAC router pribadi muncul di port lantai dua: ia jembatan terbuka dari radio ke LAN internal melewati firewall.",
          "Terminal membuktikan router pribadi menempel di switch LAN internal.",
          [
            ["ping", "Ping tidak membuktikan perangkat apa yang menempel di switch."],
            ["cabut|matikan", "Mencabut tanpa bukti dan pencatatan menghilangkan jejak untuk tindak lanjut."],
          ]
        ),
        pilih(
          "Keputusan: Rogue AP",
          "Penilaian yang benar atas router pribadi terbuka itu apa?",
          [
            ["Itu rogue AP berbahaya: siapa pun di jangkauan radio bisa masuk LAN internal melewati firewall", true, "Benar. Niat baik tidak mengurangi paparan."],
            ["Aman karena dipasang karyawan sendiri", false, "Belum tepat. Penyerang di parkiran tidak peduli siapa yang memasang."],
            ["Cukup diberi nama SSID perusahaan agar resmi", false, "Belum tepat. Nama tidak mengubahnya jadi terkendali."],
          ],
          ["Nilai paparannya, bukan niat pemasangnya.", "Rogue AP melewati semua kontrol tepi."],
          "Cabut routernya, lalu jawab kebutuhan sinyal dengan AP resmi tambahan.",
          "Router pribadi dicabut dan kebutuhan sinyal dijawab AP resmi."
        ),
        isi(
          "Tantangan: terapkan Rogue AP",
          "Isi kontrol pencegahan rogue AP di cabang. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Port kabel kantor", terima: ["802.1X atau port security aktif"], opsi: ["Bebas colok perangkat apa pun", "802.1X atau port security aktif", "Dimatikan semua"] },
            { label: "Pemantauan", terima: ["BSSID asing dan MAC asing diperiksa berkala"], opsi: ["BSSID asing dan MAC asing diperiksa berkala", "Tidak perlu setelah kejadian ini", "Hanya bila ada keluhan"] },
          ],
          "Port kabel: {0}. Pemantauan: {1}.",
          ["Perangkat tak dikenal tidak boleh dapat akses dari port dinding.", "Deteksi menggabungkan pemantauan nirkabel dan kabel."],
          "Port security mencegah colokan liar mendapat akses, pemantauan menangkap yang lolos.",
          "Kontrol rogue AP cabang tercatat dan dijadwalkan pemeriksaannya."
        ),
      ],
      "Rogue AP adalah AP tak sah di jaringan atau area perusahaan; ia bisa melewati firewall dan membuka LAN internal. Deteksi lewat pemantauan nirkabel dan kabel.",
      ["Rogue AP melewati firewall", "Niat baik tidak mengurangi paparan", "Port security + pemantauan BSSID/MAC"]
    ),
    // Bluetooth
    sesi(
      "Bluetooth perangkat medis Surabaya",
      "Inventaris rumah sakit menemukan monitor pasien ber-Bluetooth yang selalu discoverable dengan firmware lama, di ruang rawat yang ramai pengunjung.",
      "Kamu bisa menangani Bluetooth pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Bluetooth",
          "Tandai baris yang menunjukkan risiko Bluetooth perangkat ini.",
          ["Temuan", "Keterangan"],
          [
            ["Selalu discoverable setelah pairing selesai", "permukaan serangan"],
            ["Firmware aksesori lama, belum diperbarui", "celah diketahui"],
            ["Pairing memakai konfirmasi kode di ruang terkendali", "praktik benar"],
            ["Perangkat hilang masih ada di daftar tepercaya", "pairing basi"],
            ["Bluetooth dipakai untuk monitor pasien", "fungsi sah"],
          ],
          [0, 1, 3],
          ["Mana yang membuka peluang pairing tak sah?", "Jarak pendek mengurangi, bukan menghapus risiko."],
          "Discoverable terus-menerus mengundang percobaan pairing, firmware lama membawa celah yang sudah diketahui, dan pairing basi memberi kepercayaan ke perangkat yang hilang.",
          "Risiko Bluetooth perangkat medis terpetakan bersama tim biomedis."
        ),
        pilih(
          "Keputusan: Bluetooth",
          "Langkah yang tepat untuk monitor pasien ini apa?",
          [
            ["Matikan discoverable, perbarui firmware bersama tim biomedis, segmentasikan perangkat medis", true, "Benar. Perangkat medis ditangani bersama pemilik klinisnya, bukan dibiarkan atau dimatikan sembarangan."],
            ["Biarkan karena jarak Bluetooth pendek", false, "Belum tepat. Antena directional memperpanjang jangkauan jauh melampaui ruangan."],
            ["Matikan monitornya selamanya", false, "Belum tepat. Itu mengganggu layanan pasien; ada cara aman yang benar."],
          ],
          ["Keamanan dan keselamatan pasien berjalan bersama.", "Pairing terkendali dan firmware mutakhir adalah kuncinya."],
          "Discoverable mati, firmware diperbarui terjadwal, perangkat medis di jaringan khusus.",
          "Monitor pasien diamankan tanpa mengganggu layanan: discoverable mati, firmware terjadwal."
        ),
        isi(
          "Tantangan: terapkan Bluetooth",
          "Isi kebijakan Bluetooth perangkat kerja rumah sakit. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pairing baru", terima: ["Hanya di ruang terkendali dengan konfirmasi kode"], opsi: ["Di mana saja asal cepat", "Hanya di ruang terkendali dengan konfirmasi kode", "Tanpa konfirmasi agar praktis"] },
            { label: "Perangkat perusahaan", terima: ["Dikelola kebijakan MDM, pairing hilang dihapus"], opsi: ["Dikelola kebijakan MDM, pairing hilang dihapus", "Bebas pairing aksesori apa pun", "Bluetooth dimatikan untuk semua selamanya"] },
          ],
          "Pairing baru: {0}. Perangkat perusahaan: {1}.",
          ["Kontrol pairing dan daftar tepercaya.", "Just Works tanpa konfirmasi adalah metode lemah."],
          "Pairing terkendali, MDM mengelola kebijakan, dan daftar tepercaya dibersihkan berkala.",
          "Kebijakan Bluetooth rumah sakit tercatat dan disosialisasikan."
        ),
      ],
      "Keamanan Bluetooth bergantung mode pairing dan firmware. Discoverable terus-menerus membuka permukaan serangan; pairing terkendali dan firmware mutakhir adalah kuncinya.",
      ["Matikan discoverable setelah pairing", "Firmware aksesori ikut diperbarui", "Perangkat medis disegmentasikan"]
    ),
    // Wireless Survey
    sesi(
      "Wireless survey bank Jakarta",
      "Setelah renovasi lantai, bank melakukan survey. Heatmap menunjukkan sinyal SSID internal kuat sampai trotoar dan area mati di ruang rapat membuat laptop mencari jaringan lain.",
      "Kamu bisa menangani Wireless Survey pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Wireless Survey",
          "Tandai temuan survey yang berdampak keamanan atau operasional.",
          ["Temuan heatmap", "Keterangan"],
          [
            ["Sinyal SSID internal kuat sampai trotoar", "kebocoran keluar gedung"],
            ["Area mati di ruang rapat", "klien mencari AP asing"],
            ["BSSID asing menyiarkan nama mirip SSID bank", "indikasi evil twin"],
            ["Kanal AP lantai ini tumpang tindih dengan lantai atas", "interferensi"],
            ["Sinyal kuat di area kerja utama", "keadaan baik"],
          ],
          [0, 1, 2, 3],
          ["Temuan mana yang memperluas permukaan serangan atau memancing klien?", "Survey memetakan sinyal, interferensi, dan AP asing sekaligus."],
          "Sinyal tumpah keluar memperluas jangkauan penyerang, area mati memancing laptop ke AP asing, dan BSSID peniru harus diselidiki.",
          "Temuan survey terpetakan: kebocoran sinyal, area mati, BSSID asing, interferensi kanal."
        ),
        pilih(
          "Keputusan: Wireless Survey",
          "Tindakan desain yang benar dari heatmap itu apa?",
          [
            ["Turunkan daya AP tepi, tambah AP di area mati, atur kanal, lalu survey ulang", true, "Benar. Desain berbasis data: posisi, daya, dan kanal diperbaiki lalu diverifikasi."],
            ["Naikkan daya semua AP agar tidak ada area mati", false, "Belum tepat. Itu memperparah kebocoran sinyal ke trotoar."],
            ["Sembunyikan SSID internal", false, "Belum tepat. SSID tersembunyi tetap ditemukan dan klien terus mencarinya di mana pun."],
          ],
          ["Dua masalah berlawanan arah: terlalu kuat di tepi, mati di tengah.", "Hasil survey menentukan posisi, daya, dan kanal AP."],
          "Daya tepi diturunkan, AP ditambah di ruang rapat, kanal diatur, survey ulang memverifikasi.",
          "Desain ulang Wi-Fi lantai bank disetujui berdasarkan heatmap."
        ),
        isi(
          "Tantangan: terapkan Wireless Survey",
          "Isi jadwal survey berikutnya untuk bank ini. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Survey ulang dilakukan", terima: ["Setelah renovasi/perubahan tata ruang dan berkala"], opsi: ["Cukup sekali saat pemasangan awal", "Setelah renovasi/perubahan tata ruang dan berkala", "Hanya bila ada insiden besar"] },
            { label: "Laporan survey wajib memuat", terima: ["Heatmap, BSSID asing, kanal/interferensi, kebocoran sinyal"], opsi: ["Heatmap, BSSID asing, kanal/interferensi, kebocoran sinyal", "Hanya kecepatan unduh", "Hanya daftar SSID tetangga"] },
          ],
          "Survey ulang: {0}. Isi laporan: {1}.",
          ["Lingkungan radio berubah seiring waktu.", "Renovasi dan AP tetangga mengubah peta sinyal."],
          "Survey berkala dan pasca-renovasi menjaga cakupan sekaligus keamanan.",
          "Jadwal dan format laporan survey bank tercatat."
        ),
      ],
      "Survey memetakan sinyal, interferensi, dan AP asing; hasilnya menentukan posisi, daya, dan kanal AP. Survey berkala menjaga cakupan dan keamanan.",
      ["Heatmap adalah dasar keputusan desain", "Sinyal tumpah keluar = permukaan serangan", "Area mati memancing klien ke AP asing"]
    ),
  ],
  52: [
    // SPF
    sesi(
      "SPF e-commerce Jakarta",
      "Perusahaan e-commerce mengirim email dari Google Workspace, platform marketing, dan sistem notifikasi pesanan. Tim marketing mengganti vendor tanpa memberi tahu IT dan email promo mulai masuk spam.",
      "Kamu bisa menangani SPF pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        term(
          "Jalankan di terminal: SPF",
          "Periksa record SPF domain perusahaan untuk melihat pengirim yang diizinkan. Ketik perintah query DNS TXT untuk domain perusahaan.co.id.",
          "Domain: perusahaan.co.id\nTugas: tampilkan record TXT (SPF) domain itu.",
          ["dig\\s+.*txt.*perusahaan\\.co\\.id", "nslookup\\s+.*txt.*perusahaan", "dig\\s+perusahaan\\.co\\.id\\s+txt"],
          ["Alat query DNS dengan tipe TXT.", "dig TXT perusahaan.co.id."],
          "Record SPF memuat Workspace dan sistem notifikasi, tetapi vendor marketing baru tidak ada di daftar: IP-nya gagal SPF dan email masuk spam.",
          "Terminal menampilkan record SPF tanpa vendor marketing baru; akar masalah ketemu.",
          [
            ["ping", "Ping tidak menampilkan record DNS TXT."],
            ["curl", "Curl mengambil halaman web, bukan record SPF."],
          ]
        ),
        pilih(
          "Keputusan: SPF",
          "Perbaikan yang benar apa?",
          [
            ["Tambahkan include vendor baru ke SPF, jaga total lookup di bawah 10, dan buat proses pemberitahuan ganti vendor", true, "Benar. SPF dibatasi 10 DNS lookup; record yang menumpuk bisa gagal total."],
            ["Tambahkan +all agar semua pengirim lolos", false, "Belum tepat. +all mengizinkan siapa pun mengirim atas nama domainmu."],
            ["Hapus record SPF agar tidak ada yang gagal", false, "Belum tepat. Tanpa SPF, penerima tidak punya dasar memercayai pengirimmu."],
          ],
          ["SPF menjawab: mesin ini berhak mengirim untuk domain ini?", "Jangan pernah mengakhiri SPF dengan +all."],
          "Vendor sah ditambahkan secara terkendali dan perubahan vendor wajib lewat IT.",
          "SPF diperbarui memuat vendor baru, total lookup tetap di bawah batas."
        ),
        isi(
          "Tantangan: terapkan SPF",
          "Isi keputusan pengelolaan SPF perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Akhir record SPF", terima: ["-all untuk pengirim tak terdaftar"], opsi: ["+all agar fleksibel", "-all untuk pengirim tak terdaftar", "?all selamanya"] },
            { label: "Ganti vendor pengirim email", terima: ["Wajib pemberitahuan IT sebelum kirim pertama"], opsi: ["Wajib pemberitahuan IT sebelum kirim pertama", "Bebas, urusan marketing saja", "Diberi tahu setelah kampanye selesai"] },
          ],
          "Akhir record SPF: {0}. Ganti vendor: {1}.",
          ["SPF ketat dan proses perubahan yang jelas.", "SPF tidak melindungi alamat From; itu tugas DMARC."],
          "SPF -all menolak pengirim tak terdaftar dan perubahan vendor terkendali.",
          "Kebijakan SPF perusahaan tercatat."
        ),
      ],
      "SPF mengumumkan server yang boleh mengirim atas nama domain, dengan batas 10 DNS lookup. Ia tidak melindungi alamat From yang dilihat pengguna; itu tugas DMARC.",
      ["SPF = daftar pengirim sah di DNS", "Batas 10 lookup, jangan menumpuk include", "Jangan pernah +all"]
    ),
    // DKIM
    sesi(
      "DKIM invoice perusahaan",
      "Email invoice dari sistem billing mulai ditandai mencurigakan. Header menunjukkan DKIM-Signature dengan selector lama, sementara kunci publik di DNS sudah diganti tim IT bulan lalu.",
      "Kamu bisa menangani DKIM pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: DKIM",
          "Tandai baris yang menunjukkan masalah DKIM pada situasi ini.",
          ["Pengamatan", "Keterangan"],
          [
            ["Selector di header tidak cocok dengan kunci publik di DNS", "verifikasi gagal"],
            ["Kunci privat penandatangan tidak lagi pasangan kunci publik terbit", "tanda tangan invalid"],
            ["Header DKIM-Signature ada dan lengkap", "penandatanganan berjalan"],
            ["Domain penandatangan d= sama dengan domain From", "alignment baik"],
            ["Isi email invoice tidak berubah di perjalanan", "integritas terjaga"],
          ],
          [0, 1],
          ["Masalahnya pasangan kunci, bukan isi email.", "DKIM membuktikan email tidak diubah dan benar dari domain penandatangan."],
          "Selector/kunci yang tidak berpasangan membuat verifikasi DKIM gagal walau emailnya sah.",
          "Masalah DKIM terpetakan: selector lama melawan kunci publik baru."
        ),
        urut(
          "Urutkan proses: DKIM",
          "Urutkan langkah rotasi kunci DKIM yang aman agar email sah tidak gagal verifikasi di tengah jalan.",
          [
            "Terbitkan selector baru dengan kunci publik baru di DNS",
            "Alihkan sistem billing menandatangani dengan selector baru",
            "Pantau hasil verifikasi DKIM dari laporan DMARC",
            "Setelah email lama habis masa edarnya, cabut selector lama dari DNS",
          ],
          ["Selector baru hidup berdampingan dulu dengan yang lama.", "Jangan cabut kunci lama sebelum penandatangan pindah."],
          "Rotasi dengan selector baru menghindari jendela gagal verifikasi; selector lama dicabut terakhir.",
          "Rencana rotasi DKIM billing terdokumentasi tanpa jendela gagal."
        ),
        isi(
          "Tantangan: terapkan DKIM",
          "Isi keputusan DKIM untuk sistem billing. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Setiap layanan pengirim", terima: ["Selector DKIM sendiri per layanan"], opsi: ["Satu selector bersama semua layanan", "Selector DKIM sendiri per layanan", "Tanpa DKIM, cukup SPF"] },
            { label: "Kunci privat DKIM", terima: ["Disimpan aman di layanan pengirim, tidak dibagikan"], opsi: ["Dikirim lewat email ke vendor", "Disimpan aman di layanan pengirim, tidak dibagikan", "Ditempel di wiki internal"] },
          ],
          "Selector: {0}. Kunci privat: {1}.",
          ["Selector per layanan memudahkan rotasi dan pencabutan.", "Kunci publik di DNS, kunci privat tetap rahasia."],
          "Selector terpisah per layanan dan kunci privat terjaga membuat DKIM bisa dirotasi kapan pun.",
          "Kebijakan DKIM billing tercatat."
        ),
      ],
      "DKIM menandatangani email dengan kunci privat dan penerima memverifikasi lewat kunci publik di DNS. Rotasi aman memakai selector baru sebelum yang lama dicabut.",
      ["DKIM membuktikan asal dan integritas", "Selector per layanan", "Rotasi: terbitkan baru, alihkan, baru cabut lama"]
    ),
    // DMARC
    sesi(
      "DMARC dari nol ke reject",
      "Domain perusahaan belum punya DMARC. Laporan awal menunjukkan ada pengirim asing memakai nama domain untuk phishing ke pelanggan.",
      "Kamu bisa menangani DMARC pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        term(
          "Jalankan di terminal: DMARC",
          "Periksa apakah record DMARC domain sudah terbit. Ketik perintah query DNS TXT untuk _dmarc.perusahaan.co.id.",
          "Domain: perusahaan.co.id\nTugas: tampilkan record TXT _dmarc.",
          ["dig\\s+.*txt.*_dmarc", "nslookup\\s+.*_dmarc", "dig\\s+_dmarc\\.perusahaan\\.co\\.id"],
          ["DMARC diterbitkan di subdomain khusus.", "dig TXT _dmarc.perusahaan.co.id."],
          "Belum ada record DMARC: penerima tidak punya instruksi apa yang dilakukan pada email palsu atas nama domainmu.",
          "Terminal membuktikan DMARC belum terbit; proyek dimulai dari mode pantau.",
          [
            ["dig\\s+txt\\s+perusahaan", "Itu record SPF domain utama; DMARC tinggal di subdomain _dmarc."],
            ["ping", "Ping tidak menampilkan record DMARC."],
          ]
        ),
        urut(
          "Urutkan proses: DMARC",
          "Urutkan tahapan penerapan DMARC yang aman dari awal sampai penegakan penuh.",
          [
            "Terbitkan p=none dengan alamat laporan rua untuk memantau pengirim",
            "Perbaiki SPF/DKIM layanan sah sampai alignment lolos",
            "Naikkan ke p=quarantine secara bertahap sambil memantau laporan",
            "Terapkan p=reject setelah semua pengirim sah lolos alignment",
          ],
          ["Mulai dari memantau, bukan langsung menolak.", "Laporan rua menunjukkan siapa saja mengirim atas nama domainmu."],
          "p=none mengumpulkan data, perbaikan alignment menyusul, baru quarantine lalu reject.",
          "Tahapan DMARC perusahaan disepakati: pantau, perbaiki, karantina, tolak."
        ),
        isi(
          "Tantangan: terapkan DMARC",
          "Isi record DMARC tahap awal perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Kebijakan awal (p=)", terima: ["none"], opsi: ["none", "reject langsung hari pertama", "quarantine tanpa pemantauan"] },
            { label: "Laporan agregat (rua=)", terima: ["dikirim ke mailbox khusus DMARC yang dipantau"], opsi: ["tidak perlu laporan", "dikirim ke mailbox khusus DMARC yang dipantau", "dikirim ke email pribadi staf"] },
          ],
          "v=DMARC1; p={0}; rua={1}.",
          ["Tahap awal untuk melihat, bukan menghukum.", "Tanpa laporan, kamu buta soal pengirim sah yang belum alignment."],
          "p=none + rua memberi peta pengirim sebelum penegakan dimulai.",
          "Record DMARC tahap pantau terbit dan laporan mulai masuk."
        ),
      ],
      "DMARC menyatukan SPF dan DKIM lewat alignment alamat From dan memberi instruksi penerima: pantau, karantina, atau tolak. Naikkan bertahap berdasarkan laporan.",
      ["DMARC melindungi alamat From", "Mulai p=none dengan laporan rua", "Reject hanya setelah pengirim sah alignment"]
    ),
    // BEC
    sesi(
      "BEC: direktur palsu minta transfer",
      "Staf keuangan menerima email seolah dari direktur meminta transfer mendesak ke rekening vendor baru, dengan instruksi jangan telepon karena sedang rapat. Domain pengirim mirip, beda satu huruf.",
      "Kamu bisa menangani BEC pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: BEC",
          "Tandai tanda BEC pada email permintaan transfer ini.",
          ["Isi email", "Keterangan"],
          [
            ["Domain pengirim beda satu huruf dari domain asli", "lookalike domain"],
            ["Mendesak dan melarang verifikasi lewat telepon", "tekanan + isolasi"],
            ["Rekening tujuan baru, belum pernah dipakai", "tujuan asing"],
            ["Tanda tangan email mirip format perusahaan", "peniruan tampilan"],
            ["Permintaan transfer mengikuti prosedur persetujuan biasa", "keadaan normal"],
          ],
          [0, 1, 2, 3],
          ["Tekanan, kerahasiaan, dan rekening baru adalah polanya.", "BEC menyerang proses dan kepercayaan, bukan malware."],
          "Lookalike domain, urgensi, larangan verifikasi, dan rekening baru adalah tanda klasik BEC.",
          "Tanda BEC terpetakan dan transfer ditahan untuk verifikasi."
        ),
        pilih(
          "Keputusan: BEC",
          "Tindakan staf keuangan yang benar apa?",
          [
            ["Tahan transfer, verifikasi lewat kanal lain yang dikenal (telepon nomor resmi direktur), laporkan ke IT", true, "Benar. Verifikasi di luar email memutus penipuan BEC."],
            ["Transfer dulu agar tidak menghambat bisnis, verifikasi belakangan", false, "Belum tepat. Uang yang terkirim ke rekening penipu hampir tidak bisa kembali."],
            ["Balas email itu menanyakan apakah benar direktur", false, "Belum tepat. Balasan pergi ke penipu yang tentu menjawab iya."],
          ],
          ["Jangan verifikasi lewat kanal yang sama dengan permintaan.", "Nomor resmi dari direktori, bukan dari email itu."],
          "Verifikasi out-of-band dan pelaporan menghentikan BEC sebelum uang bergerak.",
          "Transfer ditahan, direktur asli mengonfirmasi tidak pernah meminta, email dilaporkan."
        ),
        isi(
          "Tantangan: terapkan BEC",
          "Isi prosedur pembayaran perusahaan setelah kejadian ini. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perubahan rekening vendor", terima: ["Verifikasi callback ke nomor lama yang terdaftar"], opsi: ["Ikuti instruksi di email perubahan", "Verifikasi callback ke nomor lama yang terdaftar", "Cukup persetujuan atasan lewat chat"] },
            { label: "Permintaan transfer mendesak dari pimpinan", terima: ["Tetap lewat persetujuan berlapis dan verifikasi kanal lain"], opsi: ["Langsung eksekusi karena pimpinan", "Tetap lewat persetujuan berlapis dan verifikasi kanal lain", "Eksekusi bila nominalnya kecil"] },
          ],
          "Perubahan rekening vendor: {0}. Transfer mendesak pimpinan: {1}.",
          ["Prosedur mengalahkan urgensi dan jabatan.", "BEC berhasil saat proses bisa dilompati atas nama urgensi."],
          "Callback dan persetujuan berlapis membuat BEC gagal walau emailnya meyakinkan.",
          "Prosedur pembayaran diperketat dan disosialisasikan ke keuangan."
        ),
      ],
      "BEC memakai peniruan pimpinan/vendor, urgensi, dan larangan verifikasi untuk memindahkan uang. Verifikasi out-of-band dan prosedur pembayaran yang tidak bisa dilompati adalah penawarnya.",
      ["Urgensi + kerahasiaan = tanda BEC", "Verifikasi lewat kanal lain yang dikenal", "Prosedur pembayaran tidak bisa dilompati"]
    ),
    // Attachment Sandbox
    sesi(
      "Lampiran invoice berbahaya",
      "Email dari vendor tak dikenal membawa lampiran Invoice.zip berisi file .html dan .iso. Gateway meneruskannya karena ekstensinya tidak masuk daftar blokir lama.",
      "Kamu bisa menangani Attachment Sandbox pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Attachment Sandbox",
          "Tandai lampiran/kiriman yang harus ditahan sandbox sebelum sampai ke pengguna.",
          ["Lampiran masuk", "Keterangan"],
          [
            ["Invoice.zip berisi file .iso", "penyelundupan muatan"],
            ["Dokumen Word dengan makro dari pengirim baru", "makro berisiko"],
            ["PDF laporan dari vendor terdaftar, tanpa skrip", "kiriman normal"],
            ["File .html lampiran yang meminta login", "panen kredensial"],
            ["Spreadsheet .xlsx tanpa makro dari rekan setim", "kiriman normal"],
          ],
          [0, 1, 3],
          ["Ekstensi yang menyembunyikan muatan atau menjalankan kode.", "Sandbox membuka lampiran di lingkungan terisolasi dan mengamati perilakunya."],
          "Arsip berisi .iso, makro dari pengirim baru, dan lampiran .html adalah pola pengiriman malware/phishing modern.",
          "Lampiran berisiko terpetakan untuk kebijakan sandbox gateway."
        ),
        pilih(
          "Keputusan: Attachment Sandbox",
          "Kebijakan gateway yang tepat untuk lampiran ini apa?",
          [
            ["Detonasi di sandbox, blokir tipe berisiko (.iso/.html/makro tak dikenal), lepas hanya yang bersih", true, "Benar. Perilaku di sandbox menentukan, bukan sekadar nama file."],
            ["Teruskan semua, antivirus di laptop pengguna yang menangani", false, "Belum tepat. Satu klik pengguna bisa mendahului deteksi endpoint."],
            ["Blokir semua lampiran termasuk PDF vendor", false, "Belum tepat. Itu melumpuhkan bisnis; yang ditahan adalah yang berisiko."],
          ],
          ["Seimbangkan keamanan dan kelancaran bisnis.", "Sandbox menilai perilaku, daftar blokir menilai tipe."],
          "Sandbox + blokir tipe berisiko menahan muatan berbahaya tanpa menghentikan kiriman sah.",
          "Kebijakan lampiran gateway diperbarui: sandbox dan blokir tipe berisiko aktif."
        ),
        isi(
          "Tantangan: terapkan Attachment Sandbox",
          "Isi keputusan penanganan lampiran untuk perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Lampiran tertahan sandbox yang ternyata sah", terima: ["Dirilis admin setelah verifikasi pengirim"], opsi: ["Dirilis admin setelah verifikasi pengirim", "Pengguna bisa melepas sendiri kapan pun", "Dihapus permanen tanpa pemberitahuan"] },
            { label: "Vendor sah yang sering kirim dokumen", terima: ["Daftarkan dan sepakati format kiriman aman"], opsi: ["Daftarkan dan sepakati format kiriman aman", "Bebaskan dari semua pemeriksaan", "Minta kirim lewat chat pribadi saja"] },
          ],
          "Lampiran tertahan: {0}. Vendor sah: {1}.",
          ["Jalur rilis terkendali mencegah pengguna melepas sendiri.", "Pengecualian total untuk vendor adalah celah yang ditunggu penipu."],
          "Rilis terverifikasi dan format kiriman yang disepakati menjaga bisnis tetap jalan.",
          "Prosedur lampiran tercatat dan diumumkan ke pengguna."
        ),
      ],
      "Sandbox mendetonasi lampiran di lingkungan terisolasi dan menilai perilakunya sebelum sampai ke pengguna. Blokir tipe berisiko dan sediakan jalur rilis terverifikasi.",
      ["Perilaku sandbox mengalahkan nama file", ".iso/.html/makro asing ditahan", "Rilis hanya setelah verifikasi"]
    ),
    // URL Rewriting
    sesi(
      "URL rewriting dan klik berbahaya",
      "Email phishing lolos dengan tautan ke halaman login palsu. Domain tujuan baru dibuat kemarin, jadi reputasinya belum dikenal gateway saat email tiba.",
      "Kamu bisa menangani URL Rewriting pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: URL Rewriting",
          "Tandai alasan URL rewriting membantu pada kasus ini.",
          ["Fakta kasus", "Keterangan"],
          [
            ["Domain tujuan baru, reputasi belum dikenal saat email tiba", "cek saat kirim tidak cukup"],
            ["Tautan dibungkus ulang lewat gateway", "bisa diperiksa saat klik"],
            ["Halaman tujuan berubah jadi phishing setelah email terkirim", "ancaman berubah"],
            ["Pengguna mengklik dari ponsel di luar kantor", "di luar jaringan"],
            ["Email memakai logo perusahaan yang mirip", "peniruan tampilan"],
          ],
          [0, 1, 2, 3],
          ["Pemeriksaan saat klik menangkap yang lolos saat kirim.", "URL rewriting memeriksa tujuan pada momen klik, bukan hanya saat email tiba."],
          "Domain baru dan halaman yang berubah setelah terkirim hanya tertangkap pemeriksaan saat klik, termasuk dari ponsel.",
          "Manfaat URL rewriting terpetakan untuk kasus tautan lolos ini."
        ),
        pilih(
          "Keputusan: URL Rewriting",
          "Saat pengguna mengklik tautan yang sudah diketahui berbahaya, apa yang harus terjadi?",
          [
            ["Gateway memblokir dan menampilkan halaman peringatan, klik tercatat untuk tindak lanjut", true, "Benar. Blokir saat klik plus catatan siapa yang mengklik untuk pembersihan."],
            ["Tetap diteruskan, pengguna sudah dewasa", false, "Belum tepat. Satu klik bisa menyerahkan kredensial perusahaan."],
            ["Diteruskan tapi dicatat diam-diam", false, "Belum tepat. Pencatatan tanpa blokir tidak mencegah pencurian kredensial."],
          ],
          ["Momen klik adalah kesempatan terakhir mencegah.", "Catatan klik membantu menemukan pengguna lain yang terpapar."],
          "Blokir + peringatan + pencatatan klik adalah respons lengkap URL rewriting.",
          "Tautan berbahaya diblokir saat klik dan daftar pengklik diteruskan ke tim keamanan."
        ),
        isi(
          "Tantangan: terapkan URL Rewriting",
          "Isi kebijakan tautan email perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Tautan email eksternal", terima: ["Dibungkus URL rewriting dan diperiksa saat klik"], opsi: ["Dibungkus URL rewriting dan diperiksa saat klik", "Dibiarkan apa adanya", "Semua tautan dihapus dari email"] },
            { label: "Pengguna yang terlanjur memasukkan kredensial", terima: ["Segera ganti password dan cabut sesi, lapor IT"], opsi: ["Diam saja bila tidak ada yang aneh", "Segera ganti password dan cabut sesi, lapor IT", "Tunggu sampai password kedaluwarsa"] },
          ],
          "Tautan eksternal: {0}. Kredensial terlanjur masuk: {1}.",
          ["Perlindungan saat klik plus respons cepat bila terlanjur.", "Kecepatan ganti password menentukan apakah kredensial curian sempat dipakai."],
          "URL rewriting dan prosedur respons klik membuat phishing yang lolos tetap bisa digagalkan.",
          "Kebijakan tautan email tercatat."
        ),
      ],
      "URL rewriting membungkus tautan dan memeriksanya saat klik, menangkap domain baru dan halaman yang berubah setelah email terkirim. Blokir, peringatkan, dan catat kliknya.",
      ["Periksa saat klik, bukan hanya saat kirim", "Blokir + peringatan + catatan klik", "Kredensial terlanjur: ganti dan cabut sesi segera"]
    ),
    // Email Gateway
    sesi(
      "Email gateway berlapis",
      "Perusahaan hanya mengandalkan filter spam bawaan mailbox. Phishing bertarget dan lampiran berbahaya makin sering lolos ke direksi.",
      "Kamu bisa menangani Email Gateway pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        urut(
          "Urutkan proses: Email Gateway",
          "Urutkan lapisan pemeriksaan email masuk di gateway dari yang paling awal sampai keputusan akhir ke mailbox.",
          [
            "Periksa reputasi IP/domain pengirim dan autentikasi SPF/DKIM/DMARC",
            "Pindai lampiran: antivirus dan detonasi sandbox",
            "Periksa tautan dan bungkus URL rewriting",
            "Nilai konteks: peniruan pimpinan/vendor dan anomali pengirim",
            "Kirim yang bersih ke mailbox, karantina yang mencurigakan",
          ],
          ["Autentikasi dan reputasi adalah gerbang pertama.", "Karantina adalah keputusan akhir, bukan langkah pertama."],
          "Gateway berlapis memeriksa identitas, muatan, tautan, dan konteks sebelum email menyentuh mailbox.",
          "Arsitektur gateway berlapis disepakati untuk perusahaan."
        ),
        pilih(
          "Keputusan: Email Gateway",
          "Kenapa filter spam bawaan saja tidak cukup untuk phishing bertarget?",
          [
            ["Phishing bertarget bersih dari kata spam dan malware; perlu autentikasi, sandbox, dan deteksi peniruan", true, "Benar. BEC dan phishing kredensial sering tanpa lampiran dan tanpa kata pemicu spam."],
            ["Filter spam hanya bekerja malam hari", false, "Belum tepat. Masalahnya jenis ancamannya, bukan jadwalnya."],
            ["Mailbox direksi tidak bisa difilter", false, "Belum tepat. Justru direksi target utama dan harus paling dilindungi."],
          ],
          ["Ancaman modern menyerang identitas dan kepercayaan.", "Lapisan berbeda menangkap serangan berbeda."],
          "Gateway khusus menambah autentikasi, sandbox, URL rewriting, dan deteksi peniruan di atas filter spam.",
          "Keputusan gateway khusus disetujui dengan alasan lapisan perlindungan."
        ),
        isi(
          "Tantangan: terapkan Email Gateway",
          "Isi keputusan operasional gateway perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Email terkarantina", terima: ["Pengguna diberi tahu ringkas, rilis lewat admin terverifikasi"], opsi: ["Pengguna melepas sendiri dari karantina", "Pengguna diberi tahu ringkas, rilis lewat admin terverifikasi", "Dihapus diam-diam semua"] },
            { label: "Pengecualian pengirim (allowlist)", terima: ["Sempit, berjangka, dan ditinjau berkala"], opsi: ["Sempit, berjangka, dan ditinjau berkala", "Permanen untuk semua vendor", "Berdasarkan nama tampilan pengirim"] },
          ],
          "Karantina: {0}. Allowlist: {1}.",
          ["Allowlist lebar adalah celah favorit penipu.", "Nama tampilan mudah dipalsukan; allowlist harus berbasis identitas terverifikasi."],
          "Karantina terkendali dan allowlist sempit menjaga gateway tetap efektif.",
          "Kebijakan operasional gateway tercatat."
        ),
      ],
      "Email gateway berlapis memeriksa autentikasi, lampiran di sandbox, tautan, dan konteks peniruan sebelum mailbox. Filter spam saja tidak menangkap phishing bertarget.",
      ["Lapisan berbeda, serangan berbeda", "Karantina dirilis terverifikasi", "Allowlist sempit dan ditinjau"]
    ),
    // Reporting
    sesi(
      "Tombol lapor phishing",
      "Karyawan yang menerima phishing biasanya menghapusnya diam-diam. Tim keamanan tidak tahu siapa saja yang menerima kampanye yang sama.",
      "Kamu bisa menangani Reporting pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Reporting",
          "Tandai manfaat tombol lapor phishing yang terhubung ke tim keamanan.",
          ["Manfaat", "Keterangan"],
          [
            ["Tim keamanan melihat kampanye yang sama di banyak mailbox", "visibilitas kampanye"],
            ["Email serupa bisa ditarik dari semua mailbox", "pembersihan massal"],
            ["Pengguna yang mengklik bisa ditemukan dan dibantu", "respons terarah"],
            ["Laporan jadi bahan pelatihan yang relevan", "umpan balik"],
            ["Karyawan tidak perlu lagi waspada", "bukan manfaat"],
          ],
          [0, 1, 2, 3],
          ["Laporan pengguna adalah sensor manusia perusahaan.", "Menghapus diam-diam menyembunyikan kampanye dari tim keamanan."],
          "Satu laporan membuka visibilitas kampanye, penarikan massal, dan bantuan untuk yang terlanjur klik.",
          "Manfaat tombol lapor terpetakan untuk diusulkan ke manajemen."
        ),
        pilih(
          "Keputusan: Reporting",
          "Budaya pelaporan yang benar dibangun dengan cara apa?",
          [
            ["Permudah lapor satu klik, beri umpan balik terima kasih, jangan hukum yang terlanjur klik dan melapor", true, "Benar. Rasa aman melapor membuat laporan datang cepat."],
            ["Umumkan nama karyawan yang mengklik phishing di grup perusahaan", false, "Belum tepat. Rasa malu membuat orang menyembunyikan kejadian berikutnya."],
            ["Minta karyawan meneruskan phishing ke semua rekan sebagai peringatan", false, "Belum tepat. Itu menyebarkan tautan berbahaya lebih luas."],
          ],
          ["Kecepatan laporan lebih berharga daripada menyalahkan.", "Umpan balik membuat pelapor mau melapor lagi."],
          "Satu klik, umpan balik, dan tanpa hukuman adalah resep budaya lapor.",
          "Program tombol lapor diluncurkan dengan pesan tanpa hukuman."
        ),
        isi(
          "Tantangan: terapkan Reporting",
          "Isi alur tindak lanjut laporan phishing. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Laporan masuk", terima: ["Triage cepat: tarik email serupa, periksa pengklik"], opsi: ["Triage cepat: tarik email serupa, periksa pengklik", "Dibaca mingguan bila sempat", "Diteruskan ke semua karyawan"] },
            { label: "Pelapor menerima", terima: ["Umpan balik hasil pemeriksaan laporannya"], opsi: ["Tidak ada kabar sama sekali", "Umpan balik hasil pemeriksaan laporannya", "Teguran karena menerima phishing"] },
          ],
          "Laporan masuk: {0}. Pelapor: {1}.",
          ["Triage cepat dan umpan balik menutup lingkaran.", "Nilai laporan turun drastis bila ditindaklanjuti lambat."],
          "Alur triage dan umpan balik membuat tombol lapor benar-benar berguna.",
          "Alur pelaporan phishing tercatat dan diumumkan."
        ),
      ],
      "Tombol lapor mengubah karyawan jadi sensor: kampanye terlihat, email serupa ditarik massal, pengklik dibantu. Bangun dengan kemudahan, umpan balik, dan tanpa hukuman.",
      ["Laporan pengguna = visibilitas kampanye", "Tarik email serupa dari semua mailbox", "Tanpa hukuman bagi yang melapor"]
    ),
  ],
}
