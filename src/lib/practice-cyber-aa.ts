import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 53-54 (16 lesson): Ransomware Defense dan Active Directory Security.
   Defensif: pencegahan, deteksi, pemulihan, dan hardening; teknik serangan dikenali polanya untuk diputus. */

export const PRACTICE_CYBER_AA: Record<number, PracticeSession[]> = {
  53: [
    // Initial Access
    sesi(
      "Pintu masuk ransomware",
      "Sebuah perusahaan distribusi di Semarang baru sadar VPN-nya belum diperbarui setahun dan satu akun vendor tidak memakai MFA. Kamu diminta memetakan pintu masuk ransomware yang paling mungkin.",
      "Kamu bisa menangani Initial Access pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Initial Access",
          "Tandai baris yang merupakan pintu masuk ransomware yang nyata pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["VPN tepi belum ditambal celah yang sudah dieksploitasi publik", "akses awal favorit"],
            ["Akun vendor tanpa MFA, password dipakai ulang", "kredensial lemah"],
            ["Lampiran makro dari pengirim tak dikenal lolos ke keuangan", "phishing bermuatan"],
            ["RDP terbuka ke internet dengan password lemah", "brute force"],
            ["Situs perusahaan memakai HTTPS", "keadaan baik"],
          ],
          [0, 1, 2, 3],
          ["Pintu masuk biasanya membosankan: celah tepi, kredensial, phishing.", "Ransomware jarang mulai dari celah eksotis."],
          "VPN tak ditambal, akun tanpa MFA, makro phishing, dan RDP terbuka adalah empat pintu masuk klasik ransomware.",
          "Peta pintu masuk ransomware perusahaan terisi untuk prioritas penutupan."
        ),
        pilih(
          "Keputusan: Initial Access",
          "Prioritas penutupan pertama yang paling berdampak apa?",
          [
            ["Tambal VPN dan wajibkan MFA semua akses jarak jauh, tutup RDP dari internet", true, "Benar. Menutup pintu tepi dan kredensial memutus jalur masuk tersering."],
            ["Beli asuransi siber dulu, teknis belakangan", false, "Belum tepat. Asuransi tidak menutup pintu yang terbuka."],
            ["Ganti logo dan nama perusahaan agar tidak ditarget", false, "Belum tepat. Penyerang memilih target yang rentan, bukan yang terkenal."],
          ],
          ["Tutup yang paling sering dipakai penyerang lebih dulu.", "MFA akses jarak jauh adalah kontrol berdampak terbesar di sini."],
          "Penambalan tepi, MFA, dan menutup RDP memangkas risiko masuk secara drastis.",
          "Rencana penutupan pintu masuk disetujui: tambal VPN, MFA, tutup RDP."
        ),
        isi(
          "Tantangan: terapkan Initial Access",
          "Isi keputusan pencegahan akses awal perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Akun vendor", terima: ["Dinonaktifkan saat tidak dipakai, MFA wajib, akses terbatas"], opsi: ["Selalu aktif agar vendor mudah masuk", "Dinonaktifkan saat tidak dipakai, MFA wajib, akses terbatas", "Berbagi satu akun untuk semua vendor"] },
            { label: "Perangkat tepi (VPN/firewall)", terima: ["Ditambal prioritas saat ada celah dieksploitasi"], opsi: ["Ditambal prioritas saat ada celah dieksploitasi", "Ditambal setahun sekali saat audit", "Tidak disentuh agar tidak rusak"] },
          ],
          "Akun vendor: {0}. Perangkat tepi: {1}.",
          ["Akses pihak ketiga adalah aksesmu juga.", "Celah tepi yang dieksploitasi publik tidak bisa menunggu jadwal rutin."],
          "Akun vendor terkendali dan penambalan tepi diprioritaskan menutup pintu tersering.",
          "Kebijakan akses awal tercatat."
        ),
      ],
      "Ransomware masuk lewat pintu membosankan: celah tepi tak ditambal, kredensial tanpa MFA, phishing, RDP terbuka. Tutup yang tersering lebih dulu.",
      ["Pintu masuk tersering itu membosankan", "MFA akses jarak jauh wajib", "Akun vendor adalah aksesmu"]
    ),
    // Encryption
    sesi(
      "Tanda enkripsi massal berjalan",
      "Pukul 02.10, pemantauan menunjukkan satu server file menulis ribuan file per menit dengan ekstensi baru dan file catatan tebusan muncul di banyak folder.",
      "Kamu bisa menangani Encryption pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        term(
          "Jalankan di terminal: Encryption",
          "Periksa proses yang sedang menulis massal di server file itu. Ketik perintah menampilkan proses dengan aktivitas tulis tertinggi dari log pemantauan.",
          "log: /var/log/edr/write-activity.log (kolom: waktu host proses file_per_menit ekstensi)\nTugas: tampilkan baris server file dengan file_per_menit terbesar.",
          ["(sort|awk|grep).*write-activity", "write-activity.*(sort|awk|grep)"],
          ["Urutkan log aktivitas tulis itu.", "sort/awk pada write-activity.log menurut file_per_menit."],
          "Satu proses asing menulis ribuan file berekstensi baru per menit: enkripsi ransomware sedang berjalan, bukan backup terjadwal.",
          "Terminal menunjukkan proses pengenkripsi di server file; isolasi dimulai.",
          [
            ["reboot|shutdown", "Mematikan tanpa isolasi dan pencatatan menghilangkan bukti dan bisa merusak proses pemulihan."],
            ["ping", "Ping tidak menunjukkan proses apa yang mengenkripsi."],
          ]
        ),
        pilih(
          "Keputusan: Encryption",
          "Tindakan menit pertama yang benar apa?",
          [
            ["Isolasi host terinfeksi dari jaringan, jangan matikan, aktifkan tim respons insiden", true, "Benar. Isolasi menghentikan penyebaran; host menyala menjaga bukti di memori."],
            ["Matikan semua server perusahaan sekaligus", false, "Belum tepat. Itu melumpuhkan bisnis dan menghancurkan bukti tanpa menghentikan yang sudah menyebar."],
            ["Tunggu sampai pagi agar tidak mengganggu operasional", false, "Belum tepat. Setiap menit enkripsi meluas ke lebih banyak file dan host."],
          ],
          ["Hentikan penyebaran, jaga bukti.", "Isolasi jaringan berbeda dengan mematikan mesin."],
          "Isolasi host, pertahankan keadaan untuk forensik, dan eskalasi ke tim IR.",
          "Server file terisolasi, enkripsi berhenti menyebar, tim IR mengambil alih."
        ),
        isi(
          "Tantangan: terapkan Encryption",
          "Isi keputusan deteksi enkripsi massal berikutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Alert otomatis", terima: ["Lonjakan tulis file + ekstensi baru + catatan tebusan"], opsi: ["Lonjakan tulis file + ekstensi baru + catatan tebusan", "Hanya bila pengguna melapor", "Laporan mingguan saja"] },
            { label: "File umpan (canary)", terima: ["Ditanam di share penting, perubahan memicu alert"], opsi: ["Tidak perlu, sudah ada antivirus", "Ditanam di share penting, perubahan memicu alert", "Ditanam di laptop direksi saja"] },
          ],
          "Alert: {0}. File umpan: {1}.",
          ["Deteksi perilaku mengalahkan tanda tangan file.", "Canary memberi sinyal dini sebelum enkripsi meluas."],
          "Alert perilaku dan canary memangkas waktu deteksi enkripsi berikutnya.",
          "Deteksi enkripsi massal tercatat sebagai kontrol tetap."
        ),
      ],
      "Enkripsi massal terlihat dari lonjakan tulis, ekstensi baru, dan catatan tebusan. Isolasi host tanpa mematikan, lalu aktifkan respons insiden.",
      ["Lonjakan tulis + ekstensi baru = enkripsi berjalan", "Isolasi, jangan matikan", "Canary memberi sinyal dini"]
    ),
    // Double Extortion
    sesi(
      "Pemerasan ganda: data dicuri juga",
      "Kelompok ransomware mengklaim menyalin data pelanggan sebelum mengenkripsi dan mengancam membocorkannya bila tebusan tidak dibayar, walau perusahaan punya backup bagus.",
      "Kamu bisa menangani Double Extortion pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Double Extortion",
          "Tandai baris yang menunjukkan dimensi pemerasan ganda pada kasus ini.",
          ["Fakta kasus", "Keterangan"],
          [
            ["Data disalin keluar sebelum enkripsi", "pencurian data"],
            ["Ancaman bocor data pelanggan bila tidak bayar", "tekanan kedua"],
            ["Backup bersih tersedia untuk pemulihan", "enkripsi bisa dipulihkan"],
            ["Klaim penyerang perlu diverifikasi dari log egress", "bukti, bukan kata penyerang"],
            ["Server file terenkripsi", "tekanan pertama"],
          ],
          [0, 1, 3],
          ["Backup menjawab enkripsi, bukan kebocoran.", "Pemerasan ganda = enkripsi + ancaman publikasi data curian."],
          "Pencurian data dan ancaman bocor adalah tekanan kedua yang tidak diselesaikan backup; klaimnya diverifikasi dari log keluar.",
          "Dimensi pemerasan ganda terpetakan: enkripsi teratasi backup, kebocoran butuh jalur lain."
        ),
        pilih(
          "Keputusan: Double Extortion",
          "Kenapa backup bagus saja tidak menyelesaikan kasus ini?",
          [
            ["Backup memulihkan ketersediaan, tetapi data curian tetap bisa dibocorkan dan memicu kewajiban notifikasi", true, "Benar. Kerahasiaan yang hilang tidak kembali lewat restore."],
            ["Backup membuat penyerang marah", false, "Belum tepat. Masalahnya data yang sudah keluar, bukan perasaan penyerang."],
            ["Backup hanya untuk file kecil", false, "Belum tepat. Backup memulihkan sistem; yang tersisa adalah soal kebocoran."],
          ],
          ["Bedakan ketersediaan dan kerahasiaan.", "Data yang sudah disalin tidak bisa ditarik kembali."],
          "Pemulihan teknis dan penanganan kebocoran (hukum, notifikasi, komunikasi) berjalan paralel.",
          "Tim membagi jalur: pemulihan sistem dan penanganan kebocoran data."
        ),
        isi(
          "Tantangan: terapkan Double Extortion",
          "Isi keputusan penanganan pemerasan ganda. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Verifikasi klaim pencurian", terima: ["Periksa log egress dan bukti akses data sebelum percaya klaim"], opsi: ["Periksa log egress dan bukti akses data sebelum percaya klaim", "Percaya klaim penyerang sepenuhnya", "Abaikan, pasti bohong"] },
            { label: "Data sensitif perusahaan", terima: ["Minimisasi, enkripsi, dan batasi siapa bisa mengakses massal"], opsi: ["Minimisasi, enkripsi, dan batasi siapa bisa mengakses massal", "Simpan semua selamanya di satu share terbuka", "Serahkan ke vendor tanpa perjanjian"] },
          ],
          "Verifikasi klaim: {0}. Data sensitif: {1}.",
          ["Bukti log menentukan skala kebocoran sebenarnya.", "Data yang tidak disimpan tidak bisa dicuri."],
          "Verifikasi egress dan minimisasi data mengurangi daya pemerasan ganda.",
          "Keputusan penanganan pemerasan ganda tercatat bersama tim hukum."
        ),
      ],
      "Pemerasan ganda menggabungkan enkripsi dan ancaman bocor data curian. Backup memulihkan sistem, tetapi kebocoran ditangani lewat verifikasi bukti, hukum, dan notifikasi.",
      ["Backup tidak menarik kembali data curian", "Verifikasi klaim dari log egress", "Minimisasi data mengurangi daya peras"]
    ),
    // Backup 3-2-1
    sesi(
      "Backup 3-2-1 yang benar-benar bisa dipulihkan",
      "Perusahaan merasa aman karena backup tiap malam ke NAS yang sama jaringannya, memakai akun admin domain yang sama. Belum pernah ada uji restore.",
      "Kamu bisa menangani Backup 3-2-1 pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Backup 3-2-1",
          "Tandai kelemahan backup perusahaan ini terhadap ransomware.",
          ["Keadaan backup", "Keterangan"],
          [
            ["Backup di NAS satu jaringan, bisa dijangkau dari domain", "ikut terenkripsi"],
            ["Akun backup sama dengan admin domain", "satu kredensial curian menghapus semua"],
            ["Belum pernah uji restore", "belum terbukti bisa dipulihkan"],
            ["Hanya satu salinan di satu media", "tanpa redundansi"],
            ["Backup berjalan tiap malam terjadwal", "kebiasaan baik"],
          ],
          [0, 1, 2, 3],
          ["Ransomware memburu backup lebih dulu.", "3 salinan, 2 media, 1 di luar lokasi/offline/immutable."],
          "Backup yang terjangkau jaringan dan akun domain akan dienkripsi atau dihapus penyerang sebelum enkripsi utama dimulai.",
          "Kelemahan backup terpetakan terhadap pola serangan ransomware."
        ),
        pilih(
          "Keputusan: Backup 3-2-1",
          "Desain backup yang benar untuk perusahaan ini apa?",
          [
            ["3 salinan, 2 media berbeda, 1 offline/immutable di luar lokasi, akun terpisah, uji restore berkala", true, "Benar. Itulah 3-2-1 ditambah immutability dan bukti restore."],
            ["Backup lebih sering ke NAS yang sama, tiap jam", false, "Belum tepat. Frekuensi tidak menolong bila semua salinan terjangkau penyerang."],
            ["Satu backup cloud dengan akun admin domain yang sama", false, "Belum tepat. Kredensial domain curian tetap bisa menghapusnya."],
          ],
          ["Pisahkan backup dari jangkauan penyerang.", "Immutable berarti tidak bisa diubah/dihapus selama masa retensi."],
          "Salinan offline/immutable dengan akun terpisah dan uji restore adalah asuransi pemulihan sesungguhnya.",
          "Desain backup 3-2-1 + immutable disetujui manajemen."
        ),
        isi(
          "Tantangan: terapkan Backup 3-2-1",
          "Isi keputusan operasional backup perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Uji restore", terima: ["Berkala, terukur waktunya, hasilnya dicatat"], opsi: ["Berkala, terukur waktunya, hasilnya dicatat", "Sekali saat pemasangan", "Hanya bila ada insiden"] },
            { label: "Retensi dan versi", terima: ["Beberapa versi lama disimpan untuk kasus serangan lambat terdeteksi"], opsi: ["Hanya versi semalam", "Beberapa versi lama disimpan untuk kasus serangan lambat terdeteksi", "Versi lama dihapus tiap hari"] },
          ],
          "Uji restore: {0}. Retensi: {1}.",
          ["Backup yang belum diuji adalah harapan, bukan rencana.", "Penyerang bisa berdiam berminggu-minggu sebelum enkripsi."],
          "Uji restore berkala dan versi lama memastikan pemulihan ke titik bersih.",
          "Kebijakan backup tercatat dan uji restore pertama dijadwalkan."
        ),
      ],
      "Backup 3-2-1: tiga salinan, dua media, satu di luar lokasi/offline/immutable, akun terpisah dari domain, dan uji restore berkala. Backup yang terjangkau penyerang ikut hilang.",
      ["3 salinan, 2 media, 1 offline/immutable", "Akun backup terpisah dari domain", "Uji restore membuktikan, bukan mengira"]
    ),
    // Segmentation
    sesi(
      "Segmentasi menghentikan penyebaran",
      "Di jaringan perusahaan yang rata, satu laptop keuangan yang terinfeksi bisa menjangkau server file, server backup, dan komputer semua divisi lewat SMB dan RDP.",
      "Kamu bisa menangani Segmentation pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Segmentation",
          "Tandai jalur penyebaran lateral yang dibuka jaringan rata ini.",
          ["Jalur jangkauan", "Keterangan"],
          [
            ["Laptop pengguna menjangkau server backup langsung", "backup ikut terancam"],
            ["SMB terbuka antar semua workstation", "penyebaran file-share"],
            ["RDP dari workstation mana pun ke server", "lompatan admin"],
            ["Server hanya menerima koneksi dari aplikasi yang berhak", "keadaan yang diinginkan"],
            ["Printer satu jaringan dengan server database", "jangkauan tak perlu"],
          ],
          [0, 1, 2, 4],
          ["Semua bisa menjangkau semua = satu infeksi jadi semua.", "Segmentasi membatasi ledakan (blast radius)."],
          "Jangkauan langsung ke backup, SMB antar workstation, dan RDP bebas adalah jalan tol penyebaran ransomware.",
          "Jalur penyebaran lateral terpetakan untuk desain segmentasi."
        ),
        pilih(
          "Keputusan: Segmentation",
          "Desain segmentasi yang tepat untuk perusahaan ini apa?",
          [
            ["Pisahkan pengguna, server, backup, dan OT/IoT; hanya aliran yang perlu diizinkan antar segmen", true, "Benar. Least-privilege jaringan: yang tidak perlu, tidak bisa dijangkau."],
            ["Satu jaringan besar agar semua mudah berbagi file", false, "Belum tepat. Kemudahan berbagi adalah kemudahan menyebar bagi ransomware."],
            ["Segmentasi hanya untuk perusahaan besar", false, "Belum tepat. VLAN dan firewall dasar terjangkau perusahaan menengah."],
          ],
          ["Batasi siapa boleh menjangkau siapa.", "Backup tidak boleh bisa dijangkau dari workstation pengguna."],
          "Segmen terpisah dengan aturan aliran sempit membuat satu laptop terinfeksi berhenti di segmennya.",
          "Desain segmentasi perusahaan disetujui: pengguna, server, backup, IoT terpisah."
        ),
        isi(
          "Tantangan: terapkan Segmentation",
          "Isi aturan aliran antar segmen. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Workstation ke server backup", terima: ["Ditolak; hanya server backup menarik data dari server"], opsi: ["Diizinkan agar mudah restore sendiri", "Ditolak; hanya server backup menarik data dari server", "Diizinkan dengan password bersama"] },
            { label: "Administrasi server", terima: ["Lewat jump host khusus dengan MFA, bukan RDP dari workstation mana pun"], opsi: ["RDP bebas dari semua workstation", "Lewat jump host khusus dengan MFA, bukan RDP dari workstation mana pun", "Tanpa kata sandi di jaringan lokal"] },
          ],
          "Workstation ke backup: {0}. Administrasi server: {1}.",
          ["Arah aliran menentukan siapa bisa menyerang siapa.", "Jump host memusatkan dan mencatat akses admin."],
          "Backup menarik data (pull) dan admin lewat jump host menutup jalur lateral utama.",
          "Aturan aliran antar segmen tercatat."
        ),
      ],
      "Segmentasi membatasi blast radius: pisahkan pengguna, server, backup, dan IoT, izinkan hanya aliran yang perlu. Satu infeksi tidak lagi berarti semua terenkripsi.",
      ["Jaringan rata = penyebaran bebas", "Backup tidak terjangkau workstation", "Admin lewat jump host MFA"]
    ),
    // EDR
    sesi(
      "EDR menangkap perilaku ransomware",
      "Antivirus lama perusahaan hanya mencocokkan tanda tangan file. Ransomware varian baru lolos karena hash-nya belum dikenal.",
      "Kamu bisa menangani EDR pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: EDR",
          "Tandai perilaku yang bisa ditangkap EDR walau file-nya baru.",
          ["Perilaku teramati", "Keterangan"],
          [
            ["Proses menghapus shadow copy massal", "persiapan enkripsi"],
            ["Ribuan file diubah ekstensinya dalam semenit", "enkripsi berjalan"],
            ["Proses asing menyuntik ke proses lain", "teknik penghindaran"],
            ["Koneksi ke server perintah yang baru dikenal", "komunikasi penyerang"],
            ["Aplikasi kantor membuka dokumen pengguna", "perilaku normal"],
          ],
          [0, 1, 2, 3],
          ["Perilaku jahat terlihat walau hash-nya baru.", "EDR merekam dan menilai perilaku endpoint, bukan hanya tanda tangan."],
          "Hapus shadow copy, ubah file massal, injeksi proses, dan C2 adalah perilaku yang dinilai EDR secara berurutan.",
          "Perilaku ransomware terpetakan sebagai dasar aturan EDR."
        ),
        pilih(
          "Keputusan: EDR",
          "Respons otomatis EDR yang tepat saat perilaku enkripsi terdeteksi apa?",
          [
            ["Hentikan proses, isolasi host dari jaringan, simpan bukti untuk analisis", true, "Benar. Kecepatan otomatis membatasi kerusakan sebelum manusia sempat bereaksi."],
            ["Kirim email peringatan ke admin untuk dibaca besok", false, "Belum tepat. Enkripsi selesai dalam hitungan menit."],
            ["Hapus file-nya saja, biarkan proses berjalan", false, "Belum tepat. Proses yang berjalan terus mengenkripsi."],
          ],
          ["Enkripsi berjalan dalam menit, respons harus dalam detik.", "Isolasi otomatis menjaga host lain."],
          "Kill proses + isolasi host + simpan bukti adalah respons EDR yang benar.",
          "Kebijakan respons otomatis EDR diaktifkan di semua endpoint."
        ),
        isi(
          "Tantangan: terapkan EDR",
          "Isi keputusan penerapan EDR perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Cakupan EDR", terima: ["Semua endpoint dan server, termasuk yang jarang dipakai"], opsi: ["Hanya laptop direksi", "Semua endpoint dan server, termasuk yang jarang dipakai", "Hanya server file"] },
            { label: "Alert EDR", terima: ["Dipantau dan ditindaklanjuti, bukan menumpuk tak dibaca"], opsi: ["Dipantau dan ditindaklanjuti, bukan menumpuk tak dibaca", "Dimatikan agar tidak berisik", "Dibaca saat audit tahunan"] },
          ],
          "Cakupan: {0}. Alert: {1}.",
          ["Endpoint tanpa EDR adalah titik buta penyerang.", "EDR tanpa pemantauan hanya merekam bencana dengan rapi."],
          "Cakupan penuh dan pemantauan aktif membuat EDR benar-benar melindungi.",
          "Kebijakan EDR perusahaan tercatat."
        ),
      ],
      "EDR menilai perilaku endpoint sehingga ransomware varian baru tetap tertangkap. Respons otomatis menghentikan proses dan mengisolasi host dalam hitungan detik.",
      ["Perilaku mengalahkan tanda tangan", "Respons otomatis dalam detik", "Cakupan penuh + alert dipantau"]
    ),
    // Negotiation
    sesi(
      "Negosiasi tebusan: keputusan bisnis dan hukum",
      "Setelah enkripsi dan pencurian data, penyerang menuntut pembayaran kripto. Direksi bertanya apakah membayar menyelesaikan masalah.",
      "Kamu bisa menangani Negotiation pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Negotiation",
          "Tandai fakta yang harus masuk pertimbangan keputusan membayar atau tidak.",
          ["Fakta", "Keterangan"],
          [
            ["Pembayaran tidak menjamin kunci bekerja atau data dihapus", "janji penyerang tak terikat"],
            ["Membayar bisa melanggar sanksi bila kelompoknya terdaftar", "risiko hukum"],
            ["Backup bersih tersedia untuk pemulihan sistem", "alternatif nyata"],
            ["Kewajiban notifikasi kebocoran tetap ada walau membayar", "hukum tetap jalan"],
            ["Penyerang berjanji tidak menyerang lagi", "tidak bisa dipegang"],
          ],
          [0, 1, 2, 3],
          ["Keputusan ini hukum, bisnis, dan teknis sekaligus.", "Janji penyerang bukan kontrak yang bisa ditegakkan."],
          "Kunci bisa gagal, data bisa tetap bocor, sanksi bisa dilanggar, dan notifikasi tetap wajib: membayar bukan tombol selesai.",
          "Fakta keputusan tebusan terpetakan untuk direksi dan penasihat hukum."
        ),
        pilih(
          "Keputusan: Negotiation",
          "Sikap perusahaan yang paling dapat dipertahankan apa?",
          [
            ["Libatkan penasihat hukum, asuransi, dan aparat; pulihkan dari backup; keputusan bayar hanya lewat jalur resmi itu", true, "Benar. Keputusan sebesar ini tidak diambil panik sendirian."],
            ["Bayar diam-diam secepatnya agar berita tidak menyebar", false, "Belum tepat. Pembayaran diam-diam bisa melanggar sanksi dan tidak menghentikan kebocoran."],
            ["Abaikan total, jangan beri tahu siapa pun termasuk pelanggan terdampak", false, "Belum tepat. Kewajiban notifikasi dan kepercayaan pelanggan tetap ada."],
          ],
          ["Jalur resmi melindungi perusahaan secara hukum.", "Aparat dan asuransi punya pengalaman dan data kelompok penyerang."],
          "Hukum, asuransi, aparat, dan pemulihan backup adalah jalur keputusan yang benar.",
          "Direksi menyetujui jalur resmi: hukum, asuransi, aparat, pemulihan backup."
        ),
        isi(
          "Tantangan: terapkan Negotiation",
          "Isi keputusan komunikasi insiden perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Komunikasi ke pelanggan terdampak", terima: ["Jujur, tepat waktu, sesuai kewajiban notifikasi"], opsi: ["Jujur, tepat waktu, sesuai kewajiban notifikasi", "Sembunyikan selama mungkin", "Salahkan vendor sepenuhnya"] },
            { label: "Kontak dengan penyerang", terima: ["Hanya lewat negosiator resmi yang ditunjuk penasihat hukum/asuransi"], opsi: ["Staf IT mengobrol langsung untuk mengulur waktu", "Hanya lewat negosiator resmi yang ditunjuk penasihat hukum/asuransi", "Direksi menelepon sendiri"] },
          ],
          "Komunikasi pelanggan: {0}. Kontak penyerang: {1}.",
          ["Komunikasi yang jujur menjaga kepercayaan jangka panjang.", "Kontak tak terkendali bisa merusak posisi hukum dan negosiasi."],
          "Notifikasi jujur dan kontak terkendali adalah sikap resmi perusahaan.",
          "Keputusan komunikasi dan negosiasi tercatat."
        ),
      ],
      "Membayar tebusan tidak menjamin kunci, penghapusan data, atau bebas dari kewajiban hukum. Keputusan diambil lewat penasihat hukum, asuransi, dan aparat, sambil memulihkan dari backup.",
      ["Janji penyerang tidak terikat apa pun", "Sanksi dan notifikasi tetap berlaku", "Keputusan lewat jalur resmi"]
    ),
    // Recovery
    sesi(
      "Pemulihan setelah ransomware",
      "Enkripsi berhenti, backup bersih tersedia. Direksi ingin semua sistem menyala lagi besok pagi, tetapi akar masuk penyerang belum dipastikan tertutup.",
      "Kamu bisa menangani Recovery pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        urut(
          "Urutkan proses: Recovery",
          "Urutkan tahapan pemulihan yang aman dari insiden ransomware ini.",
          [
            "Pastikan penyerang keluar dan pintu masuk tertutup (kredensial diganti, celah ditambal)",
            "Bangun ulang sistem terdampak dari sumber bersih, bukan sekadar dekripsi",
            "Pulihkan data dari backup bersih yang terverifikasi titik waktunya",
            "Nyalakan layanan bertahap dengan pemantauan ketat",
            "Tinjau pelajaran dan perbaiki kontrol sebelum dinyatakan selesai",
          ],
          ["Menyalakan ulang sebelum penyerang keluar mengundang serangan kedua.", "Restore ke lingkungan yang masih dikuasai penyerang percuma."],
          "Eradikasi dulu, bangun ulang bersih, restore terverifikasi, nyala bertahap terpantau, lalu pelajaran.",
          "Tahapan pemulihan disepakati dan dimulai dari eradikasi."
        ),
        pilih(
          "Keputusan: Recovery",
          "Kenapa sistem terdampak dibangun ulang, bukan cukup dibersihkan antivirus?",
          [
            ["Penyerang bisa meninggalkan pintu belakang yang tidak terlihat; bangun ulang dari sumber bersih memastikannya hilang", true, "Benar. Kepercayaan pada sistem yang pernah dikuasai harus dibangun ulang."],
            ["Bangun ulang lebih murah selalu", false, "Belum tepat. Alasannya kepastian bersih, bukan semata biaya."],
            ["Antivirus tidak bisa jalan di server", false, "Belum tepat. Masalahnya pintu belakang tersembunyi, bukan antivirusnya."],
          ],
          ["Sistem yang pernah dikuasai tidak bisa dipercaya begitu saja.", "Kredensial yang pernah terekspos dianggap bocor."],
          "Bangun ulang + ganti semua kredensial terkait adalah standar pemulihan ransomware.",
          "Keputusan bangun ulang bersih disetujui walau lebih lama."
        ),
        isi(
          "Tantangan: terapkan Recovery",
          "Isi prioritas pemulihan layanan perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Urutan layanan dipulihkan", terima: ["Yang paling kritis bisnis lebih dulu, bertahap terpantau"], opsi: ["Semua sekaligus besok pagi", "Yang paling kritis bisnis lebih dulu, bertahap terpantau", "Yang paling mudah dulu tanpa prioritas"] },
            { label: "Kredensial perusahaan", terima: ["Semua yang mungkin terekspos diganti, sesi dicabut"], opsi: ["Semua yang mungkin terekspos diganti, sesi dicabut", "Cukup ganti password admin utama", "Biarkan, penyerang sudah pergi"] },
          ],
          "Urutan layanan: {0}. Kredensial: {1}.",
          ["Bertahap dan terpantau menangkap sisa serangan.", "Kredensial lama adalah undangan serangan ulang."],
          "Prioritas bisnis, pemantauan, dan rotasi kredensial menutup pemulihan dengan aman.",
          "Rencana pemulihan bertahap tercatat dan dikomunikasikan ke direksi."
        ),
      ],
      "Pemulihan ransomware: eradikasi dan tutup pintu masuk, bangun ulang dari sumber bersih, restore backup terverifikasi, nyalakan bertahap terpantau, lalu perbaiki kontrol.",
      ["Eradikasi sebelum menyalakan ulang", "Bangun ulang, bukan sekadar bersihkan", "Ganti kredensial yang terekspos"]
    ),
  ],
  54: [
    // Kerberos
    sesi(
      "Kerberos: tiket, bukan password",
      "Di perusahaan manufaktur, pengguna login sekali pagi hari lalu membuka file share, email, dan aplikasi tanpa mengetik password lagi. Kamu menjelaskan kenapa itu aman dan di mana titik lemahnya.",
      "Kamu bisa menangani Kerberos pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        urut(
          "Urutkan proses: Kerberos",
          "Urutkan alur Kerberos saat pengguna login dan membuka file share.",
          [
            "Pengguna membuktikan identitas ke KDC di domain controller saat login",
            "KDC memberi Ticket Granting Ticket (TGT) yang terenkripsi",
            "Saat membuka file share, klien menukar TGT dengan service ticket untuk server itu",
            "Server file memverifikasi service ticket tanpa melihat password pengguna",
          ],
          ["Password hanya dipakai di awal ke KDC.", "Tiket yang berkeliling, bukan password."],
          "TGT dari KDC ditukar menjadi service ticket per layanan; server memverifikasi tiket, bukan password.",
          "Alur Kerberos terdokumentasi untuk tim IT perusahaan."
        ),
        pilih(
          "Keputusan: Kerberos",
          "Kenapa mencuri tiket Kerberos berbahaya walau password tidak diketahui?",
          [
            ["Tiket yang dicuri bisa dipakai ulang (pass-the-ticket) sampai kedaluwarsa, seolah pengguna asli", true, "Benar. Server percaya tiket yang valid, siapa pun pembawanya."],
            ["Tiket berisi password dalam teks jelas", false, "Belum tepat. Tiket terenkripsi; bahayanya pemakaian ulang, bukan pembacaan password."],
            ["Tiket membuat komputer lebih lambat", false, "Belum tepat. Itu bukan risiko keamanannya."],
          ],
          ["Server memverifikasi tiket, bukan orangnya.", "Masa berlaku tiket membatasi jendela penyalahgunaan."],
          "Pass-the-ticket adalah risiko bawaan desain tiket; perlindungan endpoint dan masa berlaku pendek membatasinya.",
          "Risiko pass-the-ticket dicatat dalam desain keamanan AD."
        ),
        isi(
          "Tantangan: terapkan Kerberos",
          "Isi keputusan penguatan Kerberos perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Enkripsi tiket", terima: ["AES, matikan DES/RC4 lama bila memungkinkan"], opsi: ["AES, matikan DES/RC4 lama bila memungkinkan", "RC4 agar kompatibel selamanya", "Tanpa enkripsi agar cepat"] },
            { label: "Masa berlaku TGT", terima: ["Dibatasi wajar, tidak berhari-hari"], opsi: ["Dibatasi wajar, tidak berhari-hari", "Seminggu agar pengguna nyaman", "Tanpa kedaluwarsa"] },
          ],
          "Enkripsi tiket: {0}. Masa berlaku TGT: {1}.",
          ["Algoritma lama dan tiket berumur panjang memperbesar risiko.", "Kompatibilitas lama ditimbang melawan keamanan tiket."],
          "AES dan masa berlaku wajar memperkecil jendela penyalahgunaan tiket.",
          "Kebijakan Kerberos perusahaan tercatat."
        ),
      ],
      "Kerberos memakai tiket dari KDC: TGT ditukar service ticket per layanan, password tidak berkeliling. Tiket curian bisa dipakai ulang sampai kedaluwarsa.",
      ["Tiket yang berkeliling, bukan password", "Pass-the-ticket sampai kedaluwarsa", "AES dan masa berlaku wajar"]
    ),
    // NTLM Relay
    sesi(
      "NTLM relay dan penangkalnya",
      "Audit menemukan SMB signing tidak diwajibkan dan NTLM masih diterima luas. Satu workstation yang dipancing mengautentikasi ke server penyerang bisa diteruskan ke server file.",
      "Kamu bisa menangani NTLM Relay pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: NTLM Relay",
          "Tandai kondisi yang membuat NTLM relay mungkin di jaringan ini.",
          ["Kondisi", "Keterangan"],
          [
            ["SMB signing tidak diwajibkan di server", "relay diterima"],
            ["NTLM masih diterima di mana-mana", "protokol lama hidup"],
            ["Pengguna bisa dipancing mengautentikasi ke server asing", "sumber autentikasi"],
            ["LDAP signing/channel binding belum diwajibkan", "relay ke DC mungkin"],
            ["Kerberos dipakai aplikasi utama", "keadaan baik"],
          ],
          [0, 1, 2, 3],
          ["Relay meneruskan autentikasi korban ke target lain.", "Signing membuat pesan tidak bisa diteruskan begitu saja."],
          "Tanpa SMB/LDAP signing dan dengan NTLM luas, autentikasi yang dipancing bisa diteruskan penyerang ke server lain sebagai korban.",
          "Kondisi pendukung NTLM relay terpetakan."
        ),
        pilih(
          "Keputusan: NTLM Relay",
          "Penangkal utama NTLM relay apa?",
          [
            ["Wajibkan SMB signing dan LDAP signing/channel binding, kurangi dan batasi NTLM", true, "Benar. Signing mengikat autentikasi ke saluran aslinya sehingga relay gagal."],
            ["Ganti nama domain perusahaan", false, "Belum tepat. Nama tidak mengubah perilaku protokol."],
            ["Minta pengguna tidak membuka email sama sekali", false, "Belum tepat. Pancingan bisa dari banyak jalur; protokolnya yang harus diperbaiki."],
          ],
          ["Ikat autentikasi ke salurannya.", "EPA/channel binding untuk LDAP, signing untuk SMB."],
          "Signing di semua sisi dan pembatasan NTLM menutup relay secara struktural.",
          "Rencana wajib signing dan pembatasan NTLM disetujui."
        ),
        isi(
          "Tantangan: terapkan NTLM Relay",
          "Isi tahapan pengurangan NTLM perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Langkah pertama", terima: ["Audit pemakaian NTLM: siapa masih memakainya dan kenapa"], opsi: ["Matikan NTLM total hari ini tanpa audit", "Audit pemakaian NTLM: siapa masih memakainya dan kenapa", "Biarkan selamanya demi kompatibilitas"] },
            { label: "Aplikasi lama yang butuh NTLM", terima: ["Diisolasi dan dijadwalkan diganti/diperbarui"], opsi: ["Diisolasi dan dijadwalkan diganti/diperbarui", "Dijadikan alasan NTLM hidup di semua tempat", "Diberi hak admin domain agar jalan"] },
          ],
          "Langkah pertama: {0}. Aplikasi lama: {1}.",
          ["Audit dulu agar tidak mematahkan bisnis.", "Pengecualian sempit, bukan kelonggaran menyeluruh."],
          "Audit, isolasi pengecualian, lalu matikan bertahap adalah jalan aman mengurangi NTLM.",
          "Tahapan pengurangan NTLM tercatat."
        ),
      ],
      "NTLM relay meneruskan autentikasi korban ke target lain. SMB signing, LDAP signing/channel binding, dan pengurangan NTLM adalah penangkalnya.",
      ["Relay = autentikasi diteruskan", "Signing mengikat ke saluran asli", "Audit sebelum mematikan NTLM"]
    ),
    // Kerberoasting
    sesi(
      "Kerberoasting: akun layanan lemah",
      "Akun layanan SQL perusahaan memakai password pendek yang sama sejak 2019 dan terdaftar dengan SPN. Siapa pun pengguna domain bisa meminta service ticket-nya.",
      "Kamu bisa menangani Kerberoasting pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        term(
          "Jalankan di terminal: Kerberoasting",
          "Periksa akun layanan ber-SPN yang password-nya sudah lama tidak diganti. Ketik perintah PowerShell menampilkan akun layanan beserta tanggal ganti password terakhir dari file audit.",
          "file audit: akun-layanan.csv (kolom: nama,spn,password_terakhir_ganti)\nTugas: tampilkan isi file itu terurut tanggal tertua.",
          ["(import-csv|get-content|cat|sort).*akun-layanan", "akun-layanan.*(sort|import-csv)"],
          ["Baca dan urutkan file audit akun layanan.", "Import-Csv akun-layanan.csv lalu urutkan tanggalnya."],
          "Akun SQL ber-SPN dengan password sejak 2019 adalah target kerberoasting sempurna: tiketnya bisa ditebak offline.",
          "Terminal menunjukkan akun layanan berpassword tua yang harus diperbaiki.",
          [
            ["reset|set-adaccountpassword", "Mengganti password sebelum memetakan akun mana saja yang lemah bisa mematahkan layanan."],
            ["ping", "Ping tidak menampilkan umur password akun layanan."],
          ]
        ),
        pilih(
          "Keputusan: Kerberoasting",
          "Kenapa kerberoasting berbahaya walau penyerang hanya pengguna domain biasa?",
          [
            ["Service ticket terenkripsi dengan kunci dari password akun layanan; password lemah bisa ditebak offline tanpa jejak login gagal", true, "Benar. Tebakan offline tidak terlihat di log domain controller."],
            ["Pengguna biasa bisa mengganti password akun layanan", false, "Belum tepat. Ia meminta tiket, lalu menebak di mesinnya sendiri."],
            ["SPN membuat server lebih lambat", false, "Belum tepat. Risikonya tebakan offline password akun layanan."],
          ],
          ["Tiket diminta sah, ditebak di luar jaringan.", "Password panjang acak membuat tebakan offline tidak praktis."],
          "Password akun layanan yang panjang acak (atau gMSA) membuat kerberoasting tidak menghasilkan apa-apa.",
          "Risiko kerberoasting dijelaskan dan diterima sebagai prioritas perbaikan."
        ),
        isi(
          "Tantangan: terapkan Kerberoasting",
          "Isi perbaikan akun layanan perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Akun layanan", terima: ["gMSA atau password panjang acak terkelola, dirotasi"], opsi: ["Password pendek yang mudah diingat tim", "gMSA atau password panjang acak terkelola, dirotasi", "Satu akun bersama semua layanan"] },
            { label: "Hak akun layanan", terima: ["Hanya yang dibutuhkan layanannya, bukan admin domain"], opsi: ["Admin domain agar tidak ribet", "Hanya yang dibutuhkan layanannya, bukan admin domain", "Admin lokal di semua server"] },
          ],
          "Akun layanan: {0}. Haknya: {1}.",
          ["gMSA mengelola password panjang dan rotasi otomatis.", "Akun layanan berhak besar mengubah tebakan berhasil jadi penguasaan domain."],
          "gMSA/password terkelola dan hak minimal menutup kerberoasting dan dampaknya.",
          "Kebijakan akun layanan tercatat."
        ),
      ],
      "Kerberoasting meminta service ticket akun ber-SPN lalu menebak password-nya offline. gMSA atau password panjang acak terkelola dan hak minimal adalah penangkalnya.",
      ["Tiket sah, tebakan offline", "Password akun layanan harus panjang acak", "gMSA merotasi otomatis"]
    ),
    // Golden Ticket
    sesi(
      "Golden ticket dan akun KRBTGT",
      "Dalam simulasi meja (tabletop), penyerang yang menguasai domain controller menyalin hash akun KRBTGT. Tim membahas apa artinya bagi kepercayaan seluruh domain.",
      "Kamu bisa menangani Golden Ticket pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Golden Ticket",
          "Tandai pernyataan benar tentang golden ticket dan KRBTGT.",
          ["Pernyataan", "Keterangan"],
          [
            ["Hash KRBTGT bisa dipakai memalsukan TGT untuk siapa pun", "kunci kerajaan domain"],
            ["Tiket palsu bisa mengklaim hak admin domain", "identitas dipalsukan"],
            ["Mengganti password pengguna tidak membatalkan golden ticket", "bukan soal password pengguna"],
            ["Reset KRBTGT dua kali membatalkan tiket palsu lama", "penawar resmi"],
            ["Golden ticket hanya bisa dibuat dari laptop pengguna biasa", "salah: butuh penguasaan DC dulu"],
          ],
          [0, 1, 2, 3],
          ["KRBTGT adalah kunci penandatangan semua TGT.", "Siapa memegangnya bisa memalsukan identitas siapa pun."],
          "Golden ticket adalah pemalsuan TGT dengan hash KRBTGT; hanya reset KRBTGT dua kali yang membatalkannya.",
          "Pemahaman golden ticket terpetakan dalam tabletop."
        ),
        pilih(
          "Keputusan: Golden Ticket",
          "Setelah domain controller diketahui pernah dikuasai penyerang, langkah wajib apa?",
          [
            ["Reset password KRBTGT dua kali dengan jeda replikasi, selain membangun ulang DC dan mengganti kredensial istimewa", true, "Benar. Dua kali karena riwayat password sebelumnya masih diterima."],
            ["Cukup ganti password admin domain", false, "Belum tepat. Golden ticket tidak peduli password admin."],
            ["Restart domain controller", false, "Belum tepat. Hash KRBTGT tidak berubah karena restart."],
          ],
          ["Satu reset belum cukup karena password lama masih dihormati.", "Beri jeda replikasi antar reset."],
          "Reset KRBTGT dua kali + bangun ulang DC + rotasi kredensial istimewa memulihkan kepercayaan domain.",
          "Prosedur pemulihan kepercayaan domain dicatat dalam rencana IR."
        ),
        isi(
          "Tantangan: terapkan Golden Ticket",
          "Isi pencegahan penguasaan KRBTGT perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Domain controller", terima: ["Tier 0: akses sangat terbatas, terpantau, tanpa login harian"], opsi: ["Bisa diakses admin dari workstation harian", "Tier 0: akses sangat terbatas, terpantau, tanpa login harian", "Satu jaringan dengan printer"] },
            { label: "Reset KRBTGT berkala", terima: ["Dijadwalkan sebagai kebersihan, diuji prosedurnya"], opsi: ["Tidak pernah, terlalu berisiko dicoba", "Dijadwalkan sebagai kebersihan, diuji prosedurnya", "Hanya setelah insiden besar"] },
          ],
          "Domain controller: {0}. Reset KRBTGT: {1}.",
          ["Melindungi DC adalah melindungi kunci kerajaan.", "Prosedur yang pernah dilatih tidak panik saat dibutuhkan."],
          "Perlindungan Tier 0 dan reset KRBTGT terlatih menjaga kepercayaan domain.",
          "Kebijakan perlindungan DC tercatat."
        ),
      ],
      "Golden ticket memalsukan TGT dengan hash KRBTGT sehingga identitas siapa pun bisa diklaim. Penawarnya reset KRBTGT dua kali dan perlindungan Tier 0 pada domain controller.",
      ["KRBTGT = kunci penandatangan TGT", "Reset dua kali membatalkan tiket palsu", "DC adalah Tier 0"]
    ),
    // Tiering
    sesi(
      "Tiering: admin tidak login sembarangan",
      "Admin domain perusahaan biasa login ke workstation pengguna untuk memperbaiki printer. Kredensial adminnya tertinggal di memori mesin yang paling rawan phishing.",
      "Kamu bisa menangani Tiering pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Tiering",
          "Tandai pelanggaran tiering pada kebiasaan admin ini.",
          ["Kebiasaan", "Keterangan"],
          [
            ["Admin domain login ke workstation pengguna", "kredensial Tier 0 di Tier 2"],
            ["Satu akun admin untuk semua tingkat", "tanpa pemisahan tier"],
            ["Server aplikasi dikelola dengan akun admin domain", "hak berlebihan"],
            ["Workstation admin khusus (PAW) untuk tugas Tier 0", "praktik benar"],
            ["Akun harian terpisah dari akun admin", "praktik benar"],
          ],
          [0, 1, 2],
          ["Kredensial tingkat tinggi tidak boleh menyentuh mesin tingkat rendah.", "Tier 0 identitas, Tier 1 server, Tier 2 workstation."],
          "Login admin domain di workstation pengguna menyerahkan kredensial terkuat ke mesin terlemah.",
          "Pelanggaran tiering terpetakan."
        ),
        pilih(
          "Keputusan: Tiering",
          "Desain tiering yang benar untuk perusahaan ini apa?",
          [
            ["Akun admin terpisah per tier, Tier 0 hanya dari PAW khusus, tidak pernah login ke workstation pengguna", true, "Benar. Kredensial Tier 0 tidak pernah terekspos di Tier 2."],
            ["Satu akun admin domain untuk semua agar efisien", false, "Belum tepat. Efisiensi itu yang membuat satu phishing jadi penguasaan domain."],
            ["Admin domain boleh login di mana saja asal password kuat", false, "Belum tepat. Password kuat tidak mencegah pencurian kredensial dari memori."],
          ],
          ["Pisahkan kredensial menurut tingkat kepercayaan mesin.", "PAW adalah workstation khusus administrasi."],
          "Tiering memutus jalan dari workstation terinfeksi ke penguasaan domain.",
          "Desain tiering disetujui: akun per tier dan PAW untuk Tier 0."
        ),
        isi(
          "Tantangan: terapkan Tiering",
          "Isi aturan tiering perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perbaikan printer pengguna", terima: ["Akun admin workstation (Tier 2), bukan admin domain"], opsi: ["Admin domain agar cepat", "Akun admin workstation (Tier 2), bukan admin domain", "Password pengguna diminta"] },
            { label: "Tugas domain controller", terima: ["Dari PAW dengan akun Tier 0, tercatat"], opsi: ["Dari PAW dengan akun Tier 0, tercatat", "Dari laptop pribadi di rumah", "Dari workstation pengguna mana pun"] },
          ],
          "Perbaikan printer: {0}. Tugas DC: {1}.",
          ["Hak sekecil tugasnya.", "Kenyamanan admin ditukar dengan pemutusan jalur serangan."],
          "Aturan tiering membuat kredensial terkuat tidak pernah turun ke mesin lemah.",
          "Aturan tiering tercatat dan disosialisasikan ke tim IT."
        ),
      ],
      "Tiering memisahkan kredensial per tingkat: Tier 0 identitas, Tier 1 server, Tier 2 workstation. Admin domain tidak pernah login ke workstation pengguna.",
      ["Kredensial tinggi tidak turun ke mesin rendah", "Akun admin terpisah per tier", "PAW khusus untuk Tier 0"]
    ),
    // LAPS
    sesi(
      "LAPS: password admin lokal unik",
      "Semua laptop perusahaan memakai password admin lokal yang sama dari image awal. Satu laptop terinfeksi berarti penyerang tahu password admin semua laptop.",
      "Kamu bisa menangani LAPS pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: LAPS",
          "Tandai risiko password admin lokal yang sama di semua mesin.",
          ["Fakta", "Keterangan"],
          [
            ["Satu mesin bocor membuka admin semua mesin", "lateral movement mudah"],
            ["Password tidak pernah diganti sejak image dibuat", "kredensial basi"],
            ["Tidak diketahui siapa memakai admin lokal kapan", "tanpa akuntabilitas"],
            ["LAPS membuat password unik per mesin dan merotasinya", "solusi"],
            ["Pengguna harian bukan admin lokal", "keadaan baik"],
          ],
          [0, 1, 2],
          ["Password bersama adalah kunci master tak sengaja.", "LAPS: unik per mesin, rotasi otomatis, tersimpan terkendali."],
          "Password admin lokal bersama mengubah satu infeksi jadi akses admin ke seluruh armada.",
          "Risiko password admin lokal bersama terpetakan."
        ),
        pilih(
          "Keputusan: LAPS",
          "Cara kerja LAPS yang benar apa?",
          [
            ["Tiap mesin password admin lokalnya unik, dirotasi otomatis, disimpan di AD/Entra dengan akses terbatas dan tercatat", true, "Benar. Bocor satu mesin tidak membuka mesin lain."],
            ["Satu password kuat untuk semua, diganti setahun sekali", false, "Belum tepat. Tetap kunci master selama setahun."],
            ["Password admin lokal dihapus, semua pengguna jadi admin", false, "Belum tepat. Itu memperbesar permukaan serangan harian."],
          ],
          ["Unik per mesin adalah intinya.", "Akses membaca password LAPS harus terbatas dan tercatat."],
          "LAPS memutus lateral movement berbasis password admin lokal bersama.",
          "LAPS disetujui untuk seluruh armada laptop dan server anggota."
        ),
        isi(
          "Tantangan: terapkan LAPS",
          "Isi kebijakan LAPS perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Siapa boleh membaca password LAPS", terima: ["Helpdesk tertentu per kebutuhan, tercatat"], opsi: ["Semua staf IT kapan pun", "Helpdesk tertentu per kebutuhan, tercatat", "Pengguna mesin itu sendiri"] },
            { label: "Setelah password LAPS dipakai", terima: ["Dirotasi setelah pemakaian/pada jadwal berikutnya"], opsi: ["Dirotasi setelah pemakaian/pada jadwal berikutnya", "Tetap sama agar mudah diingat", "Dibagikan ke tim lewat chat"] },
          ],
          "Pembaca password LAPS: {0}. Setelah dipakai: {1}.",
          ["Password yang sudah dilihat manusia harus segera diganti.", "Catatan akses membuat penyalahgunaan terlihat."],
          "Akses terbatas tercatat dan rotasi setelah pakai menjaga nilai LAPS.",
          "Kebijakan LAPS tercatat."
        ),
      ],
      "LAPS memberi password admin lokal unik per mesin, rotasi otomatis, tersimpan di AD/Entra dengan akses terbatas. Ia memutus lateral movement dari password bersama.",
      ["Unik per mesin, bukan kunci master", "Rotasi otomatis dan setelah pakai", "Akses membaca terbatas dan tercatat"]
    ),
    // GPO Hardening
    sesi(
      "GPO hardening tanpa mematahkan bisnis",
      "Group Policy perusahaan masih mengizinkan makro Office dari internet, PowerShell tanpa pencatatan, dan password lama tanpa penguncian. Tim ingin memperkeras tanpa membuat operasional berhenti.",
      "Kamu bisa menangani GPO Hardening pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: GPO Hardening",
          "Tandai pengaturan GPO yang perlu diperkeras pada temuan ini.",
          ["Pengaturan saat ini", "Keterangan"],
          [
            ["Makro Office dari internet diizinkan", "jalur malware klasik"],
            ["PowerShell tanpa script block logging", "buta terhadap penyalahgunaan"],
            ["Tidak ada penguncian akun setelah gagal login berulang", "brute force bebas"],
            ["Kebijakan password dan layar kunci aktif", "keadaan baik"],
            ["Pengguna bisa memasang perangkat lunak apa pun", "hak berlebihan"],
          ],
          [0, 1, 2, 4],
          ["Pengaturan yang membuka jalur serangan atau membutakan deteksi.", "GPO adalah cara menegakkan hardening ke semua mesin sekaligus."],
          "Makro internet, PowerShell tak tercatat, tanpa lockout, dan instalasi bebas adalah celah yang ditutup GPO.",
          "Daftar hardening GPO terpetakan."
        ),
        urut(
          "Urutkan proses: GPO Hardening",
          "Urutkan penerapan GPO hardening yang aman di perusahaan.",
          [
            "Uji kebijakan di OU pilot berisi perwakilan tiap divisi",
            "Pantau dampak: aplikasi bisnis dan keluhan pengguna",
            "Perbaiki pengecualian sempit yang terbukti perlu",
            "Terapkan bertahap ke OU berikutnya sampai seluruh domain",
            "Pantau kepatuhan dan penyimpangan GPO secara berkala",
          ],
          ["Pilot dulu, jangan langsung seluruh domain.", "Pengecualian harus sempit dan terbukti perlu."],
          "Pilot, pantau, pengecualian sempit, bertahap, lalu kepatuhan berkala.",
          "Rencana penerapan GPO hardening disepakati."
        ),
        isi(
          "Tantangan: terapkan GPO Hardening",
          "Isi keputusan GPO perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Makro Office", terima: ["Diblokir dari internet, hanya makro tepercaya yang diizinkan"], opsi: ["Diblokir dari internet, hanya makro tepercaya yang diizinkan", "Diizinkan semua agar keuangan lancar", "Diblokir total termasuk makro internal sah"] },
            { label: "Pencatatan PowerShell", terima: ["Script block logging aktif dan terkirim ke pemantauan"], opsi: ["Mati agar tidak memenuhi disk", "Script block logging aktif dan terkirim ke pemantauan", "Hanya di server"] },
          ],
          "Makro Office: {0}. PowerShell logging: {1}.",
          ["Blokir jalur malware, nyalakan mata deteksi.", "Keuangan tetap bisa memakai makro internal yang tepercaya."],
          "Makro internet diblokir dan PowerShell tercatat tanpa menghentikan pekerjaan sah.",
          "Keputusan GPO hardening tercatat."
        ),
      ],
      "GPO menegakkan hardening ke seluruh domain: blokir makro internet, catat PowerShell, kunci akun, batasi instalasi. Terapkan lewat pilot dan bertahap.",
      ["GPO = hardening massal terkendali", "Pilot sebelum seluruh domain", "Pengecualian sempit dan terbukti"]
    ),
    // Attack Path
    sesi(
      "Attack path: dari helpdesk ke domain admin",
      "Pemetaan jalur serangan menunjukkan akun helpdesk adalah anggota grup yang bisa mereset password admin server, dan admin server itu bisa login ke domain controller.",
      "Kamu bisa menangani Attack Path pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Attack Path",
          "Tandai mata rantai jalur serangan dari helpdesk ke penguasaan domain.",
          ["Hubungan hak", "Keterangan"],
          [
            ["Helpdesk bisa mereset password admin server", "lompatan hak"],
            ["Admin server bisa login ke domain controller", "menuju Tier 0"],
            ["Grup helpdesk berisi banyak anggota termasuk akun lama", "permukaan lebar"],
            ["Helpdesk mereset password pengguna biasa", "tugas sah"],
            ["Akun lama helpdesk masih aktif walau orangnya keluar", "pintu terlupakan"],
          ],
          [0, 1, 2, 4],
          ["Jalur serangan adalah rangkaian hak yang saling menyambung.", "Satu mata rantai putus, jalur runtuh."],
          "Reset password admin server + login ke DC menyambung helpdesk ke Tier 0 dalam dua lompatan.",
          "Jalur serangan helpdesk-ke-domain terpetakan."
        ),
        pilih(
          "Keputusan: Attack Path",
          "Perbaikan yang paling tepat memutus jalur ini apa?",
          [
            ["Cabut hak reset atas akun istimewa dari helpdesk, batasi login DC hanya Tier 0, bersihkan akun lama", true, "Benar. Putus mata rantainya dan kecilkan permukaannya."],
            ["Minta helpdesk lebih hati-hati memakai haknya", false, "Belum tepat. Jalur tetap ada untuk penyerang yang mencuri akun helpdesk."],
            ["Ganti nama grup helpdesk agar tidak ketahuan", false, "Belum tepat. Penyerang memetakan hak, bukan nama."],
          ],
          ["Hak yang menyambung adalah masalahnya, bukan niat pemegangnya.", "Akun lama adalah pintu yang terlupakan."],
          "Memutus hak berantai dan membersihkan akun lama meruntuhkan jalur serangan.",
          "Perbaikan jalur serangan disetujui dan dijadwalkan."
        ),
        isi(
          "Tantangan: terapkan Attack Path",
          "Isi kebiasaan pemetaan attack path perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pemetaan jalur serangan", terima: ["Berkala dan setelah perubahan hak besar"], opsi: ["Berkala dan setelah perubahan hak besar", "Sekali saat audit pertama", "Hanya setelah insiden"] },
            { label: "Hak istimewa baru", terima: ["Ditinjau dampak jalurnya sebelum diberikan"], opsi: ["Diberikan dulu, ditinjau nanti", "Ditinjau dampak jalurnya sebelum diberikan", "Berdasarkan senioritas peminta"] },
          ],
          "Pemetaan: {0}. Hak baru: {1}.",
          ["Jalur serangan tumbuh setiap hak baru diberikan.", "Tinjau sambungannya, bukan hanya haknya sendiri."],
          "Pemetaan berkala dan peninjauan hak baru menjaga jalur ke Tier 0 tetap putus.",
          "Kebiasaan pemetaan attack path tercatat."
        ),
      ],
      "Attack path adalah rangkaian hak yang menyambung akun biasa ke Tier 0. Petakan berkala, putus mata rantainya, dan tinjau setiap hak istimewa baru.",
      ["Hak berantai menyambung ke Tier 0", "Putus satu mata rantai, jalur runtuh", "Petakan berkala, bersihkan akun lama"]
    ),
  ],
}
