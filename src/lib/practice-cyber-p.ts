import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, urut } from "./practice-build"

/* Praktik Keamanan Siber course 31-32 (16 lesson):
   Security Monitoring dan SIEM Fundamentals.
   Defensif dan legal: malware hanya analisis aman di lab terisolasi
   tanpa membuat atau menyebarkan malware, social engineering untuk
   kesadaran dan verifikasi. */

export const PRACTICE_CYBER_P: Record<number, PracticeSession[]> = {
  31: [
    // Telemetry
    sesi(
      "Jejak yang harus sampai ke pusat",
      "Perusahaan logistik di Surabaya baru tahu ransomware setelah file gudang terenkripsi. Kamu memeriksa telemetry apa yang benar-benar terkirim terpusat dari WS-GUDANG-07.",
      "Kamu bisa mengenali bukti Telemetry, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Telemetry",
          "Tandai baris yang menjadi bukti atau tanda penting Telemetry pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["02:14 winword.exe membuka powershell.exe ter-encode", "event proses EDR"],
            ["02:15 query DNS ke domain baru berumur 1 hari", "telemetry DNS"],
            ["Antivirus lokal: tidak ada temuan", "hanya tersimpan lokal"],
            ["02:16 koneksi keluar tiap 60 detik ke IP asing", "telemetry jaringan"],
            ["Stiker aset WS-GUDANG-07 masih terbaca", "inventaris fisik"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Telemetry dari aktivitas normal di daftar itu.", "Telemetry tanpa pengiriman terpusat mudah hilang."],
          "Telemetry tanpa pengiriman terpusat mudah hilang. Baris yang ditandai adalah buktinya.",
          "Bukti Telemetry terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Telemetry",
          "Kenapa telemetry harus dikirim terpusat sebelum insiden, bukan diambil dari laptop sesudahnya?",
          [
            ["Penyerang bisa menghapus log lokal; salinan terpusat menjaga bukti dan memungkinkan korelasi antarhost", true, "Benar. Telemetry tanpa pengiriman terpusat mudah hilang."],
            ["Agar laptop lebih ringan saja", false, "Belum tepat. Cakupan, kedalaman field, kecepatan kirim menentukan kualitas."],
            ["Karena log lokal selalu salah", false, "Belum tepat. Event proses dan DNS sering jadi jejak pertama."],
          ],
          ["Ingat tujuan Telemetry pada konteks di atas.", "Telemetry tanpa pengiriman terpusat mudah hilang."],
          "Penyerang bisa menghapus log lokal; salinan terpusat menjaga bukti dan memungkinkan korelasi antarhost.",
          "Keputusan Telemetry diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Telemetry",
          "Isi keputusan penerapan Telemetry untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Sumber yang wajib dikirim terpusat", terima: ["event proses, dns, dan koneksi"], opsi: ["Hanya hasil scan antivirus mingguan", "Hanya inventaris aset", "Event proses, DNS, dan koneksi keluar"] },
            { label: "Cakupan awal diprioritaskan ke", terima: ["server dan host gudang yang"], opsi: ["Printer kantor dulu", "Semua perangkat tamu", "Server dan host gudang yang kritis"] },
          ],
          "Sumber yang wajib dikirim terpusat: {{0}}; Cakupan awal diprioritaskan ke: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Event proses dan DNS sering jadi jejak pertama."],
          "Event proses dan DNS sering jadi jejak pertama.",
          "Penerapan Telemetry tercatat sebagai keputusan tim."
        ),
      ],
      "Telemetry tanpa pengiriman terpusat mudah hilang. Cakupan, kedalaman field, kecepatan kirim menentukan kualitas.",
      ["Telemetry tanpa pengiriman terpusat mudah hilang", "Cakupan, kedalaman field, kecepatan kirim menentukan kualitas", "Event proses dan DNS sering jadi jejak pertama"]
    ),
    // EDR
    sesi(
      "Word membuka PowerShell di gudang",
      "EDR di laptop admin gudang mencatat rantai proses aneh tengah malam. Kamu menilai mana perilaku yang harus memicu isolasi host.",
      "Kamu bisa mengenali bukti EDR, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: EDR",
          "Tandai baris yang menjadi bukti atau tanda penting EDR pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["winword.exe -> powershell.exe -enc ...", "proses anak tidak wajar"],
            ["powershell.exe membuat scheduled task baru", "persistence"],
            ["Excel membuka file stok.xlsx dari share resmi", "kerja normal"],
            ["powershell.exe koneksi ke IP asing langka", "komunikasi keluar"],
            ["Chrome memperbarui diri dari vendor resmi", "update normal"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda EDR dari aktivitas normal di daftar itu.", "EDR melihat perilaku, bukan hanya tanda tangan berkas."],
          "EDR melihat perilaku, bukan hanya tanda tangan berkas. Baris yang ditandai adalah buktinya.",
          "Bukti EDR terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: EDR",
          "Tindakan pertama yang tepat untuk host ini?",
          [
            ["Matikan dan instal ulang langsung tanpa mencatat apa pun", false, "Belum tepat. Rantai proses induk-anak adalah bukti kuat."],
            ["Abaikan karena antivirus tidak berteriak", false, "Belum tepat. Isolasi menjaga bukti sambil menghentikan gerak."],
            ["Isolasi host dari jaringan lewat EDR sambil menjaga bukti proses untuk analisis", true, "Benar. EDR melihat perilaku, bukan hanya tanda tangan berkas."],
          ],
          ["Ingat tujuan EDR pada konteks di atas.", "EDR melihat perilaku, bukan hanya tanda tangan berkas."],
          "Isolasi host dari jaringan lewat EDR sambil menjaga bukti proses untuk analisis.",
          "Keputusan EDR diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan EDR",
          "Isi keputusan penerapan EDR untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Status host setelah isolasi", terima: ["terisolasi, bukti proses tersimpan untuk"], opsi: ["Kembali kerja seperti biasa", "Terisolasi, bukti proses tersimpan untuk analis", "Dimatikan paksa dan dihapus"] },
            { label: "Akun pengguna rina perlu", terima: ["sesi dicabut dan password direset"], opsi: ["Diberi hak admin agar bisa memperbaiki", "Sesi dicabut dan password direset", "Dibiarkan karena bukan salahnya"] },
          ],
          "Status host setelah isolasi: {{0}}; Akun pengguna rina perlu: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Isolasi menjaga bukti sambil menghentikan gerak."],
          "Isolasi menjaga bukti sambil menghentikan gerak.",
          "Penerapan EDR tercatat sebagai keputusan tim."
        ),
      ],
      "EDR melihat perilaku, bukan hanya tanda tangan berkas. Rantai proses induk-anak adalah bukti kuat.",
      ["EDR melihat perilaku, bukan hanya tanda tangan berkas", "Rantai proses induk-anak adalah bukti kuat", "Isolasi menjaga bukti sambil menghentikan gerak"]
    ),
    // Alert
    sesi(
      "Alert yang bisa ditindaklanjuti",
      "Antrian alert SOC BPR di Jawa Tengah penuh bunyi. Kamu memilah alert yang punya konteks cukup untuk ditindaklanjuti analis.",
      "Kamu bisa mengenali bukti Alert, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Alert",
          "Tandai baris yang menjadi bukti atau tanda penting Alert pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Login berhasil teller.rani perangkat asing + password diganti 1 menit kemudian", "konteks lengkap"],
            ["Port scan dari internet ke firewall, ditolak", "rutin, sudah ditolak"],
            ["EDR: powershell ter-encode dari Word di WS-GUDANG-07", "perilaku berbahaya"],
            ["CPU server 85% selama 5 menit jam sibuk", "operasional"],
            ["Sumber log domain controller berhenti 6 jam", "kebutaan monitoring"],
          ],
          [0, 2, 4],
          ["Pisahkan tanda Alert dari aktivitas normal di daftar itu.", "Alert tanpa konteks hanya jadi kebisingan."],
          "Alert tanpa konteks hanya jadi kebisingan. Baris yang ditandai adalah buktinya.",
          "Bukti Alert terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Alert",
          "Alert yang baik harus memuat apa agar analis bisa bertindak tanpa menebak?",
          [
            ["Sebanyak mungkin alert agar tidak ada yang lolos", false, "Belum tepat. Log yang berhenti adalah alert tersendiri."],
            ["Siapa, host mana, kapan, bukti apa, dan seberapa mendesak dibanding baseline", true, "Benar. Alert tanpa konteks hanya jadi kebisingan."],
            ["Hanya warna merah dan bunyi keras", false, "Belum tepat. Konteks menentukan prioritas."],
          ],
          ["Ingat tujuan Alert pada konteks di atas.", "Alert tanpa konteks hanya jadi kebisingan."],
          "Siapa, host mana, kapan, bukti apa, dan seberapa mendesak dibanding baseline.",
          "Keputusan Alert diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Alert",
          "Isi keputusan penerapan Alert untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Alert login teller.rani diteruskan sebagai", terima: ["insiden prioritas tinggi ke analis"], opsi: ["Insiden prioritas tinggi ke analis senior", "False positive, tutup saja", "Tiket fasilitas umum"] },
            { label: "Sumber log yang berhenti diperlakukan sebagai", terima: ["alert kesehatan monitoring yang harus"], opsi: ["Alert kesehatan monitoring yang harus dipulihkan", "Hal biasa, abaikan", "Alasan mematikan SIEM"] },
          ],
          "Alert login teller.rani diteruskan sebagai: {{0}}; Sumber log yang berhenti diperlakukan sebagai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Log yang berhenti adalah alert tersendiri."],
          "Log yang berhenti adalah alert tersendiri.",
          "Penerapan Alert tercatat sebagai keputusan tim."
        ),
      ],
      "Alert tanpa konteks hanya jadi kebisingan. Konteks menentukan prioritas.",
      ["Alert tanpa konteks hanya jadi kebisingan", "Konteks menentukan prioritas", "Log yang berhenti adalah alert tersendiri"]
    ),
    // False Positive
    sesi(
      "Rule berisik dari script deployment",
      "Rule scheduled task terpicu 200 kali sehari oleh script deployment IT di server, menenggelamkan alert asli. Kamu menuning tanpa mematikan deteksi.",
      "Kamu bisa mengenali bukti False Positive, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: False Positive",
          "Tandai baris yang menjadi bukti atau tanda penting False Positive pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["200 alert/hari: script deployment resmi dari SRV-DEPLOY", "pola jinak berulang"],
            ["1 alert: scheduled task dari folder Downloads pengguna", "pola berbahaya"],
            ["Alert yang sama diabaikan analis 3 minggu", "kelelahan alert"],
            ["Deployment berjalan di jam kerja terjadwal", "konteks jinak"],
            ["Nama task deployment konsisten dan terdokumentasi", "konteks jinak"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda False Positive dari aktivitas normal di daftar itu.", "False positive menenggelamkan sinyal asli."],
          "False positive menenggelamkan sinyal asli. Baris yang ditandai adalah buktinya.",
          "Bukti False Positive terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: False Positive",
          "Cara menuning yang benar?",
          [
            ["Kecualikan pola deployment resmi yang spesifik (host, akun, path) dan tetap alert untuk pola dari folder pengguna", true, "Benar. False positive menenggelamkan sinyal asli."],
            ["Matikan rule seluruhnya", false, "Belum tepat. Pengecualian harus spesifik, bukan mematikan rule."],
            ["Naikkan ambang sampai alert hilang semua", false, "Belum tepat. Uji ulang setelah tuning wajib."],
          ],
          ["Ingat tujuan False Positive pada konteks di atas.", "False positive menenggelamkan sinyal asli."],
          "Kecualikan pola deployment resmi yang spesifik (host, akun, path) dan tetap alert untuk pola dari folder pengguna.",
          "Keputusan False Positive diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan False Positive",
          "Isi keputusan penerapan False Positive untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Pengecualian ditulis sesempit", terima: ["host, akun, dan path deployment"], opsi: ["Semua scheduled task di semua host", "Semua aktivitas IT", "Host, akun, dan path deployment resmi"] },
            { label: "Setelah tuning, rule diuji dengan", terima: ["simulasi task dari folder unduhan"], opsi: ["Tidak perlu diuji", "Menunggu insiden asli", "Simulasi task dari folder unduhan harus tetap alert"] },
          ],
          "Pengecualian ditulis sesempit: {{0}}; Setelah tuning, rule diuji dengan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Uji ulang setelah tuning wajib."],
          "Uji ulang setelah tuning wajib.",
          "Penerapan False Positive tercatat sebagai keputusan tim."
        ),
      ],
      "False positive menenggelamkan sinyal asli. Pengecualian harus spesifik, bukan mematikan rule.",
      ["False positive menenggelamkan sinyal asli", "Pengecualian harus spesifik, bukan mematikan rule", "Uji ulang setelah tuning wajib"]
    ),
    // Baseline
    sesi(
      "Normalnya seperti apa dulu",
      "Kamu baru bergabung di SOC kampus di Yogyakarta dan harus tahu pola normal sebelum menyebut sesuatu anomali.",
      "Kamu bisa mengenali bukti Baseline, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Baseline",
          "Tandai baris yang menjadi bukti atau tanda penting Baseline pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Admin server login RDP hanya dari jump host, jam kerja", "pola normal baseline"],
            ["Akun dosen unduh 40 GB tengah malam ke laptop pribadi", "menyimpang dari baseline"],
            ["Mahasiswa akses LMS dari Wi-Fi kampus", "pola normal"],
            ["Server backup unggah besar ke storage resmi tiap 01.00", "pola normal terjadwal"],
            ["Akun layanan lama tiba-tiba login interaktif", "menyimpang dari baseline"],
          ],
          [1, 4],
          ["Pisahkan tanda Baseline dari aktivitas normal di daftar itu.", "Anomali hanya bermakna terhadap baseline."],
          "Anomali hanya bermakna terhadap baseline. Baris yang ditandai adalah buktinya.",
          "Bukti Baseline terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Baseline",
          "Baseline yang berguna dibangun dari apa?",
          [
            ["Dugaan analis senior saja", false, "Belum tepat. Baseline per entitas, bukan global."],
            ["Satu hari pengamatan", false, "Belum tepat. Perubahan pola kerja menuntut baseline baru."],
            ["Pola nyata per pengguna, host, dan jam selama periode representatif, lalu diperbarui berkala", true, "Benar. Anomali hanya bermakna terhadap baseline."],
          ],
          ["Ingat tujuan Baseline pada konteks di atas.", "Anomali hanya bermakna terhadap baseline."],
          "Pola nyata per pengguna, host, dan jam selama periode representatif, lalu diperbarui berkala.",
          "Keputusan Baseline diambil dan dicatat untuk tim."
        ),
        urut(
          "Tantangan: Urutkan membangun baseline",
          "Susun langkah membangun baseline monitoring kampus. Klik langkah dalam urutan yang benar.",
          ["Inventaris aset dan sumber log yang tersedia", "Kumpulkan pola aktivitas beberapa minggu representatif", "Kelompokkan pola per pengguna, host, dan jam", "Tandai penyimpangan dan validasi dengan pemilik sistem", "Perbarui baseline berkala mengikuti perubahan pola kerja"],
          ["Mulai dari yang paling mendasar dan aman.", "Perubahan pola kerja menuntut baseline baru."],
          "Perubahan pola kerja menuntut baseline baru.",
          "Urutan kerja Baseline tersusun dan siap dijalankan."
        ),
      ],
      "Anomali hanya bermakna terhadap baseline. Baseline per entitas, bukan global.",
      ["Anomali hanya bermakna terhadap baseline", "Baseline per entitas, bukan global", "Perubahan pola kerja menuntut baseline baru"]
    ),
    // Detection Rule
    sesi(
      "Rule deteksi yang teruji",
      "Kamu menulis rule gaya Sigma untuk scheduled task dari folder unduhan, pola persistence yang terlihat di insiden gudang.",
      "Kamu bisa mengenali bukti Detection Rule, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Detection Rule",
          "Tandai baris yang menjadi bukti atau tanda penting Detection Rule pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Image berakhiran schtasks.exe", "proses pembuat task"],
            ["CommandLine mengandung \\Downloads\\", "path mencurigakan"],
            ["Task dibuat akun layanan deployment dari path resmi", "pola jinak"],
            ["Level high, tag attack.persistence", "klasifikasi rule"],
            ["Rule tanpa field logsource", "tidak bisa dieksekusi"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Detection Rule dari aktivitas normal di daftar itu.", "Rule spesifik mengurangi kebisingan."],
          "Rule spesifik mengurangi kebisingan. Baris yang ditandai adalah buktinya.",
          "Bukti Detection Rule terpetakan untuk langkah berikutnya."
        ),
        kode(
          "Tulis rule deteksi Sigma",
          "Lengkapi rule Sigma di lab: deteksi schtasks.exe dengan CommandLine mengandung folder Downloads, level high.",
          "yaml",
          "title: Scheduled Task dari Folder Unduhan\nlogsource:\n  product: windows\n  category: process_creation\ndetection:\n  selection:\n    # TODO: Image dan CommandLine\n  condition: selection\nlevel: low\n",
          [["Image schtasks", "Image.*schtasks"], ["CommandLine Downloads", "CommandLine.*Downloads"], ["level high", "level:\\s*high"]],
          "title: Scheduled Task dari Folder Unduhan\nlogsource:\n  product: windows\n  category: process_creation\ndetection:\n  selection:\n    Image|endswith: '\\\\schtasks.exe'\n    CommandLine|contains: '\\\\Downloads\\\\'\n  condition: selection\nlevel: high\n",
          ["Lengkapi bagian TODO mengikuti pola Detection Rule yang dibahas.", "Uji terhadap data lama dan simulasi."],
          "Uji terhadap data lama dan simulasi.",
          "Rule selesai dan lulus pemeriksaan workspace."
        ),
        isi(
          "Tantangan: terapkan Detection Rule",
          "Isi keputusan penerapan Detection Rule untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Kondisi rule menggabungkan", terima: ["schtasks dan path downloads sekaligus"], opsi: ["Schtasks dan path Downloads sekaligus", "Salah satu saja cukup", "Semua pembuatan task"] },
            { label: "Rule dipasang bersama", terima: ["pemilik dan jadwal tinjau berkala"], opsi: ["Pemilik dan jadwal tinjau berkala", "Tanpa pemilik", "Tanpa dokumentasi"] },
          ],
          "Kondisi rule menggabungkan: {{0}}; Rule dipasang bersama: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Setiap rule punya pemilik."],
          "Setiap rule punya pemilik.",
          "Penerapan Detection Rule tercatat sebagai keputusan tim."
        ),
      ],
      "Rule spesifik mengurangi kebisingan. Uji terhadap data lama dan simulasi.",
      ["Rule spesifik mengurangi kebisingan", "Uji terhadap data lama dan simulasi", "Setiap rule punya pemilik"]
    ),
    // MITRE ATT&CK
    sesi(
      "Memetakan gerak penyerang",
      "Setelah insiden gudang, pimpinan bertanya celah deteksi kita di mana. Kamu memetakan teknik penyerang ke MITRE ATT&CK.",
      "Kamu bisa mengenali bukti MITRE ATT&CK, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: MITRE ATT&CK",
          "Tandai baris yang menjadi bukti atau tanda penting MITRE ATT&CK pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Phishing lampiran membuka Word", "Initial Access"],
            ["Scheduled task dari Downloads", "Persistence T1053.005"],
            ["Koneksi berkala tiap 60 detik", "Command and Control"],
            ["Karyawan mengganti password sendiri", "aktivitas sah"],
            ["Backup berjalan terjadwal", "aktivitas sah"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda MITRE ATT&CK dari aktivitas normal di daftar itu.", "ATT&CK adalah peta cakupan deteksi."],
          "ATT&CK adalah peta cakupan deteksi. Baris yang ditandai adalah buktinya.",
          "Bukti MITRE ATT&CK terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: MITRE ATT&CK",
          "Manfaat utama memetakan ke ATT&CK untuk tim deteksi?",
          [
            ["Melihat teknik mana yang sudah terdeteksi dan mana yang buta, lalu memprioritaskan rule berikutnya", true, "Benar. ATT&CK adalah peta cakupan deteksi."],
            ["Menghafal semua kode teknik", false, "Belum tepat. Teknik, bukan sekadar indikator."],
            ["Mengganti kebutuhan log", false, "Belum tepat. Celah tanpa log adalah prioritas."],
          ],
          ["Ingat tujuan MITRE ATT&CK pada konteks di atas.", "ATT&CK adalah peta cakupan deteksi."],
          "Melihat teknik mana yang sudah terdeteksi dan mana yang buta, lalu memprioritaskan rule berikutnya.",
          "Keputusan MITRE ATT&CK diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan MITRE ATT&CK",
          "Isi keputusan penerapan MITRE ATT&CK untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Teknik tanpa deteksi dan tanpa log dicatat sebagai", terima: ["celah cakupan yang diprioritaskan"], opsi: ["Sudah aman", "Tidak relevan", "Celah cakupan yang diprioritaskan"] },
            { label: "Prioritas rule berikutnya dipilih dari", terima: ["teknik yang relevan dengan ancaman"], opsi: ["Teknik paling langka", "Urutan abjad", "Teknik yang relevan dengan ancaman nyata perusahaan"] },
          ],
          "Teknik tanpa deteksi dan tanpa log dicatat sebagai: {{0}}; Prioritas rule berikutnya dipilih dari: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Celah tanpa log adalah prioritas."],
          "Celah tanpa log adalah prioritas.",
          "Penerapan MITRE ATT&CK tercatat sebagai keputusan tim."
        ),
      ],
      "ATT&CK adalah peta cakupan deteksi. Teknik, bukan sekadar indikator.",
      ["ATT&CK adalah peta cakupan deteksi", "Teknik, bukan sekadar indikator", "Celah tanpa log adalah prioritas"]
    ),
    // Dwell Time
    sesi(
      "Berapa lama penyerang menginap",
      "Forensik menemukan akses awal 4 bulan sebelum ransomware meledak di perusahaan logistik. Kamu menghitung dan menekan dwell time.",
      "Kamu bisa mengenali bukti Dwell Time, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Dwell Time",
          "Tandai baris yang menjadi bukti atau tanda penting Dwell Time pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Akses awal phishing 12 Agustus", "awal dwell"],
            ["Persistence scheduled task 13 Agustus", "penyerang menetap"],
            ["Ransomware meledak 10 Desember", "akhir dwell"],
            ["Backup sukses tiap malam", "operasional"],
            ["Tiket helpdesk printer selesai", "operasional"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Dwell Time dari aktivitas normal di daftar itu.", "Dwell time mengukur keterlambatan deteksi."],
          "Dwell time mengukur keterlambatan deteksi. Baris yang ditandai adalah buktinya.",
          "Bukti Dwell Time terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Dwell Time",
          "Dwell time yang panjang menunjukkan apa?",
          [
            ["Backup terlalu sering", false, "Belum tepat. Semakin lama, semakin dalam kerusakan."],
            ["Pengguna terlalu banyak", false, "Belum tepat. Hunting memotong waktu tinggal penyerang."],
            ["Deteksi dan respons terlambat; penyerang punya waktu memetakan jaringan dan mencuri data", true, "Benar. Dwell time mengukur keterlambatan deteksi."],
          ],
          ["Ingat tujuan Dwell Time pada konteks di atas.", "Dwell time mengukur keterlambatan deteksi."],
          "Deteksi dan respons terlambat; penyerang punya waktu memetakan jaringan dan mencuri data.",
          "Keputusan Dwell Time diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Dwell Time",
          "Isi keputusan penerapan Dwell Time untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Untuk memotong dwell time, investasi pertama", terima: ["deteksi perilaku dan hunting berkala"], opsi: ["Mematikan log lama", "Deteksi perilaku dan hunting berkala", "Menambah bunyi alert"] },
            { label: "Target dwell time diukur dari", terima: ["akses awal sampai terdeteksi dan"], opsi: ["Tiket ditutup", "Akses awal sampai terdeteksi dan dibatasi", "Ledakan ransomware saja"] },
          ],
          "Untuk memotong dwell time, investasi pertama: {{0}}; Target dwell time diukur dari: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Hunting memotong waktu tinggal penyerang."],
          "Hunting memotong waktu tinggal penyerang.",
          "Penerapan Dwell Time tercatat sebagai keputusan tim."
        ),
      ],
      "Dwell time mengukur keterlambatan deteksi. Semakin lama, semakin dalam kerusakan.",
      ["Dwell time mengukur keterlambatan deteksi", "Semakin lama, semakin dalam kerusakan", "Hunting memotong waktu tinggal penyerang"]
    ),
  ],
  32: [
    // SIEM
    sesi(
      "Satu tempat melihat semua log",
      "BPR punya log Windows, VPN, dan aplikasi web terpisah. Kamu merancang SIEM agar ketiganya bisa dikorelasikan.",
      "Kamu bisa mengenali bukti SIEM, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: SIEM",
          "Tandai baris yang menjadi bukti atau tanda penting SIEM pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Log login Windows domain controller", "sumber identitas"],
            ["Log VPN gateway", "sumber akses jarak jauh"],
            ["Log aplikasi web perbankan", "sumber aplikasi"],
            ["Catatan kertas satpam", "bukan sumber digital"],
            ["Brosur produk tabungan", "bukan log"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda SIEM dari aktivitas normal di daftar itu.", "SIEM mengorelasikan lintas sumber."],
          "SIEM mengorelasikan lintas sumber. Baris yang ditandai adalah buktinya.",
          "Bukti SIEM terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: SIEM",
          "Nilai utama SIEM dibanding membaca log satu-satu?",
          [
            ["Mengumpulkan, menormalkan, dan mengorelasikan event lintas sumber menjadi satu gambaran serangan", true, "Benar. SIEM mengorelasikan lintas sumber."],
            ["Menyimpan log lebih lama saja", false, "Belum tepat. Mulai dari sumber paling bernilai."],
            ["Membuat dashboard berwarna", false, "Belum tepat. Volume bukan nilai."],
          ],
          ["Ingat tujuan SIEM pada konteks di atas.", "SIEM mengorelasikan lintas sumber."],
          "Mengumpulkan, menormalkan, dan mengorelasikan event lintas sumber menjadi satu gambaran serangan.",
          "Keputusan SIEM diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan SIEM",
          "Isi keputusan penerapan SIEM untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Sumber pertama yang dihubungkan", terima: ["identitas, vpn, dan aplikasi web"], opsi: ["Printer dan CCTV dulu", "Semua sekaligus tanpa prioritas", "Identitas, VPN, dan aplikasi web"] },
            { label: "SIEM dinilai dari", terima: ["deteksi yang dihasilkan, bukan volume"], opsi: ["Jumlah log tersimpan", "Keindahan dashboard", "Deteksi yang dihasilkan, bukan volume log"] },
          ],
          "Sumber pertama yang dihubungkan: {{0}}; SIEM dinilai dari: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Volume bukan nilai."],
          "Volume bukan nilai.",
          "Penerapan SIEM tercatat sebagai keputusan tim."
        ),
      ],
      "SIEM mengorelasikan lintas sumber. Mulai dari sumber paling bernilai.",
      ["SIEM mengorelasikan lintas sumber", "Mulai dari sumber paling bernilai", "Volume bukan nilai"]
    ),
    // Ingestion
    sesi(
      "Log masuk tanpa hilang",
      "Log VPN hanya sampai sebagian ke SIEM dan jamnya meleset. Kamu memeriksa pipeline ingestion.",
      "Kamu bisa mengenali bukti Ingestion, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Ingestion",
          "Tandai baris yang menjadi bukti atau tanda penting Ingestion pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Collector berhenti mengirim 6 jam tanpa alert", "pipeline mati diam-diam"],
            ["Timestamp sumber beda zona waktu 7 jam", "jam tidak sinkron"],
            ["Event terduplikasi tiga kali", "parsing bermasalah"],
            ["Log tiba dalam 30 detik", "pipeline sehat"],
            ["Field pengguna terisi konsisten", "parsing sehat"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Ingestion dari aktivitas normal di daftar itu.", "Pipeline mati diam-diam adalah kebutaan."],
          "Pipeline mati diam-diam adalah kebutaan. Baris yang ditandai adalah buktinya.",
          "Bukti Ingestion terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Ingestion",
          "Kenapa ingestion harus dimonitor kesehatannya sendiri?",
          [
            ["Agar log lebih banyak", false, "Belum tepat. Sinkronisasi waktu syarat korelasi."],
            ["Tidak perlu, log pasti sampai", false, "Belum tepat. Kesehatan ingestion dimonitor."],
            ["Sumber yang mati diam-diam membuat SIEM buta sambil terlihat hijau di dashboard", true, "Benar. Pipeline mati diam-diam adalah kebutaan."],
          ],
          ["Ingat tujuan Ingestion pada konteks di atas.", "Pipeline mati diam-diam adalah kebutaan."],
          "Sumber yang mati diam-diam membuat SIEM buta sambil terlihat hijau di dashboard.",
          "Keputusan Ingestion diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Ingestion",
          "Isi keputusan penerapan Ingestion untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Setiap sumber dipasangi", terima: ["alert bila berhenti mengirim melewati"], opsi: ["Tidak ada pemantauan", "Alert bila berhenti mengirim melewati ambang", "Bunyi tiap event"] },
            { label: "Semua sumber disinkronkan ke", terima: ["ntp dan zona waktu yang"], opsi: ["Waktu lokal tanpa standar", "NTP dan zona waktu yang sama", "Jam masing-masing admin"] },
          ],
          "Setiap sumber dipasangi: {{0}}; Semua sumber disinkronkan ke: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Kesehatan ingestion dimonitor."],
          "Kesehatan ingestion dimonitor.",
          "Penerapan Ingestion tercatat sebagai keputusan tim."
        ),
      ],
      "Pipeline mati diam-diam adalah kebutaan. Sinkronisasi waktu syarat korelasi.",
      ["Pipeline mati diam-diam adalah kebutaan", "Sinkronisasi waktu syarat korelasi", "Kesehatan ingestion dimonitor"]
    ),
    // Normalization
    sesi(
      "Nama field yang sama",
      "Field pengguna bernama user di Windows, username di VPN, dan actor di aplikasi web, sehingga korelasi gagal. Kamu menormalkannya.",
      "Kamu bisa mengenali bukti Normalization, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Normalization",
          "Tandai baris yang menjadi bukti atau tanda penting Normalization pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Windows: user=teller.rani", "nama field berbeda"],
            ["VPN: username=teller.rani", "nama field berbeda"],
            ["Web: actor=teller.rani", "nama field berbeda"],
            ["Ketiganya orang yang sama", "entitas sama"],
            ["Alamat IP tercatat di semua sumber", "field konsisten"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Normalization dari aktivitas normal di daftar itu.", "Korelasi butuh field baku."],
          "Korelasi butuh field baku. Baris yang ditandai adalah buktinya.",
          "Bukti Normalization terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Normalization",
          "Normalisasi yang benar memetakan ketiganya ke apa?",
          [
            ["Hapus field pengguna", false, "Belum tepat. Skema bersama menghemat analis."],
            ["Satu field baku, misalnya user.name, dengan nilai yang juga dibakukan formatnya", true, "Benar. Korelasi butuh field baku."],
            ["Biarkan analis menghafal tiga nama", false, "Belum tepat. Normalisasi nama dan nilai."],
          ],
          ["Ingat tujuan Normalization pada konteks di atas.", "Korelasi butuh field baku."],
          "Satu field baku, misalnya user.name, dengan nilai yang juga dibakukan formatnya.",
          "Keputusan Normalization diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Normalization",
          "Isi keputusan penerapan Normalization untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Field baku untuk pengguna", terima: ["user.name di semua sumber"], opsi: ["User.name di semua sumber", "Nama bebas per sumber", "Tanpa field pengguna"] },
            { label: "Nilai seperti TELLER.RANI dan teller.rani", terima: ["dibakukan huruf kecil agar cocok"], opsi: ["Dibakukan huruf kecil agar cocok", "Dibiarkan berbeda", "Dihapus"] },
          ],
          "Field baku untuk pengguna: {{0}}; Nilai seperti TELLER.RANI dan teller.rani: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Skema bersama menghemat analis."],
          "Skema bersama menghemat analis.",
          "Penerapan Normalization tercatat sebagai keputusan tim."
        ),
      ],
      "Korelasi butuh field baku. Normalisasi nama dan nilai.",
      ["Korelasi butuh field baku", "Normalisasi nama dan nilai", "Skema bersama menghemat analis"]
    ),
    // Correlation
    sesi(
      "Seribu login gagal, satu cerita",
      "Seribu login gagal dari satu IP menjadi seribu alert terpisah dan analis menyerah. Kamu membuat aturan korelasi.",
      "Kamu bisa mengenali bukti Correlation, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Correlation",
          "Tandai baris yang menjadi bukti atau tanda penting Correlation pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["60 login gagal teller.rani dari IP asing dalam 8 menit", "pola serangan"],
            ["Login berhasil perangkat asing setelahnya", "eskalasi"],
            ["Password diganti 1 menit kemudian", "pengambilalihan"],
            ["Satu login gagal karena caps lock", "kebisingan"],
            ["Login berhasil perangkat kantor biasa", "normal"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Correlation dari aktivitas normal di daftar itu.", "Korelasi mengubah kebisingan jadi cerita."],
          "Korelasi mengubah kebisingan jadi cerita. Baris yang ditandai adalah buktinya.",
          "Bukti Correlation terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Correlation",
          "Aturan korelasi yang tepat untuk pola ini?",
          [
            ["Gabungkan login gagal beruntun + login berhasil asing + ganti password menjadi satu insiden prioritas tinggi", true, "Benar. Korelasi mengubah kebisingan jadi cerita."],
            ["Alert per login gagal agar lengkap", false, "Belum tepat. Urutan event lebih bermakna dari event tunggal."],
            ["Abaikan login gagal, hanya lihat yang berhasil", false, "Belum tepat. Satu insiden, bukti lengkap."],
          ],
          ["Ingat tujuan Correlation pada konteks di atas.", "Korelasi mengubah kebisingan jadi cerita."],
          "Gabungkan login gagal beruntun + login berhasil asing + ganti password menjadi satu insiden prioritas tinggi.",
          "Keputusan Correlation diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Correlation",
          "Isi keputusan penerapan Correlation untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Ambang korelasi awal", terima: ["login gagal beruntun lalu berhasil"], opsi: ["Satu login gagal saja", "Seribu alert terpisah", "Login gagal beruntun lalu berhasil asing dalam jendela singkat"] },
            { label: "Hasil korelasi diteruskan sebagai", terima: ["satu insiden dengan bukti lengkap"], opsi: ["Seribu tiket", "Tidak diteruskan", "Satu insiden dengan bukti lengkap"] },
          ],
          "Ambang korelasi awal: {{0}}; Hasil korelasi diteruskan sebagai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Satu insiden, bukti lengkap."],
          "Satu insiden, bukti lengkap.",
          "Penerapan Correlation tercatat sebagai keputusan tim."
        ),
      ],
      "Korelasi mengubah kebisingan jadi cerita. Urutan event lebih bermakna dari event tunggal.",
      ["Korelasi mengubah kebisingan jadi cerita", "Urutan event lebih bermakna dari event tunggal", "Satu insiden, bukti lengkap"]
    ),
    // Use Case
    sesi(
      "Use case dari risiko nyata",
      "Pimpinan meminta SIEM mendeteksi yang penting untuk BPR, bukan semua hal. Kamu menyusun use case dari risiko bisnis.",
      "Kamu bisa mengenali bukti Use Case, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Use Case",
          "Tandai baris yang menjadi bukti atau tanda penting Use Case pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Pengambilalihan akun teller", "risiko bisnis langsung"],
            ["Unduhan massal data nasabah", "risiko kebocoran"],
            ["Perubahan rekening vendor", "risiko BEC"],
            ["Karyawan membuka berita pagi", "bukan risiko"],
            ["Printer kehabisan tinta", "operasional"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Use Case dari aktivitas normal di daftar itu.", "Use case lahir dari risiko bisnis."],
          "Use case lahir dari risiko bisnis. Baris yang ditandai adalah buktinya.",
          "Bukti Use Case terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Use Case",
          "Use case deteksi yang baik dirumuskan dari apa?",
          [
            ["Daftar fitur vendor", false, "Belum tepat. Log pendukung menentukan bisa tidaknya deteksi."],
            ["Semua rule bawaan dinyalakan", false, "Belum tepat. Respons adalah bagian use case."],
            ["Skenario serangan nyata terhadap aset kritis, lengkap dengan log yang dibutuhkan dan responsnya", true, "Benar. Use case lahir dari risiko bisnis."],
          ],
          ["Ingat tujuan Use Case pada konteks di atas.", "Use case lahir dari risiko bisnis."],
          "Skenario serangan nyata terhadap aset kritis, lengkap dengan log yang dibutuhkan dan responsnya.",
          "Keputusan Use Case diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Use Case",
          "Isi keputusan penerapan Use Case untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Setiap use case menyebut", terima: ["aset, log sumber, dan respons"], opsi: ["Hanya warna alert", "Aset, log sumber, dan respons yang diharapkan", "Hanya nama rule"] },
            { label: "Use case tanpa log pendukung dicatat sebagai", terima: ["celah yang harus ditutup sumber"], opsi: ["Dihapus dari daftar", "Celah yang harus ditutup sumber lognya", "Sudah terdeteksi"] },
          ],
          "Setiap use case menyebut: {{0}}; Use case tanpa log pendukung dicatat sebagai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Respons adalah bagian use case."],
          "Respons adalah bagian use case.",
          "Penerapan Use Case tercatat sebagai keputusan tim."
        ),
      ],
      "Use case lahir dari risiko bisnis. Log pendukung menentukan bisa tidaknya deteksi.",
      ["Use case lahir dari risiko bisnis", "Log pendukung menentukan bisa tidaknya deteksi", "Respons adalah bagian use case"]
    ),
    // Retention
    sesi(
      "Log yang sudah terhapus saat dibutuhkan",
      "Insiden ditemukan 4 bulan setelah akses awal, tetapi retention log VPN hanya 45 hari. Kamu menetapkan retensi.",
      "Kamu bisa mengenali bukti Retention, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Retention",
          "Tandai baris yang menjadi bukti atau tanda penting Retention pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Akses awal 4 bulan lalu, log VPN sudah terhapus", "retensi terlalu pendek"],
            ["Dwell time penyerang sering berbulan-bulan", "alasan retensi panjang"],
            ["Log panas mahal, arsip dingin lebih murah", "strategi bertingkat"],
            ["Dashboard tampil cepat", "tidak terkait retensi"],
            ["Alert hari ini tertangani", "tidak terkait retensi"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Retention dari aktivitas normal di daftar itu.", "Retensi pendek menghapus bukti awal."],
          "Retensi pendek menghapus bukti awal. Baris yang ditandai adalah buktinya.",
          "Bukti Retention terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Retention",
          "Strategi retensi yang seimbang?",
          [
            ["Simpan semua selamanya tanpa tiering", false, "Belum tepat. Dwell time menentukan retensi."],
            ["Simpan log kritis cukup lama (mis. 12 bulan) bertingkat panas-dingin sesuai nilai forensik dan biaya", true, "Benar. Retensi pendek menghapus bukti awal."],
            ["Hapus semua setelah 30 hari", false, "Belum tepat. Tiering menyeimbangkan biaya."],
          ],
          ["Ingat tujuan Retention pada konteks di atas.", "Retensi pendek menghapus bukti awal."],
          "Simpan log kritis cukup lama (mis. 12 bulan) bertingkat panas-dingin sesuai nilai forensik dan biaya.",
          "Keputusan Retention diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Retention",
          "Isi keputusan penerapan Retention untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Log identitas dan VPN disimpan minimal", terima: ["12 bulan bertingkat panas dan"], opsi: ["12 bulan bertingkat panas dan dingin", "45 hari", "Seminggu"] },
            { label: "Keputusan retensi didasarkan pada", terima: ["dwell time dan kebutuhan investigasi"], opsi: ["Dwell time dan kebutuhan investigasi", "Harga storage saja", "Kebiasaan lama"] },
          ],
          "Log identitas dan VPN disimpan minimal: {{0}}; Keputusan retensi didasarkan pada: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Dwell time menentukan retensi."],
          "Dwell time menentukan retensi.",
          "Penerapan Retention tercatat sebagai keputusan tim."
        ),
      ],
      "Retensi pendek menghapus bukti awal. Tiering menyeimbangkan biaya.",
      ["Retensi pendek menghapus bukti awal", "Tiering menyeimbangkan biaya", "Dwell time menentukan retensi"]
    ),
    // Enrichment
    sesi(
      "Alert yang sudah berkonteks",
      "Alert login asing tiba tanpa tahu siapa pemilik akun dan apakah IP itu dikenal jahat. Kamu menambahkan enrichment.",
      "Kamu bisa mengenali bukti Enrichment, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Enrichment",
          "Tandai baris yang menjadi bukti atau tanda penting Enrichment pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["IP sumber ada di daftar reputasi buruk", "konteks ancaman"],
            ["Akun teller.rani pemiliknya cabang Kediri", "konteks identitas"],
            ["Perangkat tidak terdaftar di MDM", "konteks perangkat"],
            ["Warna tema dashboard gelap", "bukan konteks"],
            ["Jumlah alert bulan lalu", "statistik umum"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Enrichment dari aktivitas normal di daftar itu.", "Konteks otomatis mempercepat triase."],
          "Konteks otomatis mempercepat triase. Baris yang ditandai adalah buktinya.",
          "Bukti Enrichment terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Enrichment",
          "Enrichment yang benar dilakukan kapan?",
          [
            ["Otomatis saat event masuk, agar analis menerima alert yang sudah berkonteks", true, "Benar. Konteks otomatis mempercepat triase."],
            ["Manual dicari analis tiap alert", false, "Belum tepat. Reputasi, identitas, perangkat."],
            ["Setelah insiden ditutup", false, "Belum tepat. Analis memutuskan, bukan mencari."],
          ],
          ["Ingat tujuan Enrichment pada konteks di atas.", "Konteks otomatis mempercepat triase."],
          "Otomatis saat event masuk, agar analis menerima alert yang sudah berkonteks.",
          "Keputusan Enrichment diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Enrichment",
          "Isi keputusan penerapan Enrichment untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Konteks yang ditempel otomatis", terima: ["reputasi ip, pemilik akun, status"], opsi: ["Hanya alamat IP mentah", "Tidak ada", "Reputasi IP, pemilik akun, status perangkat"] },
            { label: "Enrichment mengurangi", terima: ["waktu triase analis secara nyata"], opsi: ["Jumlah log", "Kebutuhan deteksi", "Waktu triase analis secara nyata"] },
          ],
          "Konteks yang ditempel otomatis: {{0}}; Enrichment mengurangi: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Analis memutuskan, bukan mencari."],
          "Analis memutuskan, bukan mencari.",
          "Penerapan Enrichment tercatat sebagai keputusan tim."
        ),
      ],
      "Konteks otomatis mempercepat triase. Reputasi, identitas, perangkat.",
      ["Konteks otomatis mempercepat triase", "Reputasi, identitas, perangkat", "Analis memutuskan, bukan mencari"]
    ),
    // Dashboard
    sesi(
      "Hijau padahal buta",
      "Dashboard SIEM hijau, tetapi sumber log rekam medis rumah sakit mati sejak semalam. Kamu memperbaiki dashboard.",
      "Kamu bisa mengenali bukti Dashboard, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Dashboard",
          "Tandai baris yang menjadi bukti atau tanda penting Dashboard pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Sumber log rekam medis mati 18 jam", "kebutaan tersembunyi"],
            ["Dashboard hanya menampilkan jumlah alert", "metrik menyesatkan"],
            ["Tidak ada indikator kesehatan sumber", "celah pemantauan"],
            ["Grafik alert terlihat rapi", "tampilan saja"],
            ["Warna hijau dominan", "tampilan saja"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Dashboard dari aktivitas normal di daftar itu.", "Hijau tanpa kesehatan sumber adalah kebohongan."],
          "Hijau tanpa kesehatan sumber adalah kebohongan. Baris yang ditandai adalah buktinya.",
          "Bukti Dashboard terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Dashboard",
          "Dashboard keamanan yang jujur menampilkan apa?",
          [
            ["Hanya grafik yang menenangkan pimpinan", false, "Belum tepat. Dashboard untuk keputusan, bukan hiasan."],
            ["Jumlah log terbesar", false, "Belum tepat. Kebutaan harus terlihat."],
            ["Kesehatan sumber log, cakupan deteksi, dan waktu respons, bukan hanya jumlah alert", true, "Benar. Hijau tanpa kesehatan sumber adalah kebohongan."],
          ],
          ["Ingat tujuan Dashboard pada konteks di atas.", "Hijau tanpa kesehatan sumber adalah kebohongan."],
          "Kesehatan sumber log, cakupan deteksi, dan waktu respons, bukan hanya jumlah alert.",
          "Keputusan Dashboard diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Dashboard",
          "Isi keputusan penerapan Dashboard untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Indikator wajib di dashboard", terima: ["kesehatan tiap sumber log dan"], opsi: ["Jumlah pengguna SIEM", "Kesehatan tiap sumber log dan keterlambatan ingestion", "Warna tema"] },
            { label: "Sumber mati harus tampil sebagai", terima: ["merah dan memicu alert ke"], opsi: ["Disembunyikan", "Merah dan memicu alert ke tim", "Tetap hijau"] },
          ],
          "Indikator wajib di dashboard: {{0}}; Sumber mati harus tampil sebagai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Kebutaan harus terlihat."],
          "Kebutaan harus terlihat.",
          "Penerapan Dashboard tercatat sebagai keputusan tim."
        ),
      ],
      "Hijau tanpa kesehatan sumber adalah kebohongan. Dashboard untuk keputusan, bukan hiasan.",
      ["Hijau tanpa kesehatan sumber adalah kebohongan", "Dashboard untuk keputusan, bukan hiasan", "Kebutaan harus terlihat"]
    ),
  ],
}
