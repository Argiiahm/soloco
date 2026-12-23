import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 57-58 (16 lesson): Entra ID dan Azure Security, Software Supply Chain Security.
   Defensif: identitas, tata kelola cloud, dan kepercayaan rantai pasok perangkat lunak. */

export const PRACTICE_CYBER_AC: Record<number, PracticeSession[]> = {
  57: [
    // Entra ID
    sesi(
      "Entra ID: identitas sebagai gerbang",
      "Perusahaan memakai Microsoft 365 dan Azure. Akun lama karyawan yang sudah keluar masih aktif, dan beberapa akun admin tidak memakai MFA.",
      "Kamu bisa menangani Entra ID pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Entra ID",
          "Tandai kelemahan identitas Entra ID pada temuan ini.",
          ["Temuan", "Keterangan"],
          [
            ["Akun karyawan keluar masih aktif", "pintu terlupakan"],
            ["Admin tanpa MFA", "kredensial tunggal"],
            ["Akun bersama untuk tim support", "tanpa akuntabilitas"],
            ["MFA aktif untuk semua pengguna", "praktik baik"],
            ["Tamu (guest) lama tidak pernah ditinjau", "akses eksternal basi"],
          ],
          [0, 1, 2, 4],
          ["Identitas adalah gerbang utama cloud.", "Akun basi dan admin tanpa MFA adalah temuan klasik."],
          "Akun keluar aktif, admin tanpa MFA, akun bersama, dan guest basi membuka gerbang identitas perusahaan.",
          "Kelemahan identitas Entra ID terpetakan."
        ),
        pilih(
          "Keputusan: Entra ID",
          "Fondasi identitas yang benar untuk perusahaan ini apa?",
          [
            ["MFA untuk semua, siklus hidup akun terhubung HR, tinjau akses berkala termasuk guest", true, "Benar. Masuk kuat, keluar dicabut, akses ditinjau."],
            ["Password lebih panjang untuk admin, tanpa MFA agar praktis", false, "Belum tepat. Password curian tetap membuka tanpa faktor kedua."],
            ["Hapus semua akun guest agar aman", false, "Belum tepat. Kolaborasi eksternal sah cukup ditinjau dan dibatasi."],
          ],
          ["Siklus hidup identitas mengikuti status karyawan.", "Access review menangkap akses yang sudah tidak perlu."],
          "MFA menyeluruh, provisioning dari HR, dan access review menjaga gerbang identitas.",
          "Fondasi identitas Entra ID disetujui."
        ),
        isi(
          "Tantangan: terapkan Entra ID",
          "Isi kebijakan identitas perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Karyawan keluar", terima: ["Akun dinonaktifkan hari yang sama lewat proses HR-IT"], opsi: ["Akun dinonaktifkan hari yang sama lewat proses HR-IT", "Dinonaktifkan saat audit berikutnya", "Dibiarkan untuk jaga-jaga"] },
            { label: "Metode MFA", terima: ["Aplikasi autentikator/passkey, hindari SMS bila bisa"], opsi: ["Aplikasi autentikator/passkey, hindari SMS bila bisa", "SMS saja untuk semua", "Pertanyaan keamanan sebagai faktor kedua"] },
          ],
          "Karyawan keluar: {0}. MFA: {1}.",
          ["Kecepatan pencabutan menentukan jendela risiko.", "Passkey tahan phishing, SMS bisa dialihkan."],
          "Pencabutan hari yang sama dan MFA tahan phishing menjaga identitas tetap terkendali.",
          "Kebijakan identitas Entra ID tercatat."
        ),
      ],
      "Entra ID adalah gerbang identitas cloud: MFA untuk semua, siklus hidup akun dari HR, access review termasuk guest. Akun basi adalah pintu terlupakan.",
      ["Identitas adalah gerbang cloud", "MFA untuk semua, utamakan passkey", "Keluar dicabut hari yang sama"]
    ),
    // Conditional Access
    sesi(
      "Conditional Access: konteks menentukan akses",
      "Pengguna bisa login dari perangkat pribadi tak terkelola di negara mana pun hanya dengan password dan MFA. Perusahaan ingin akses mengikuti konteks risiko.",
      "Kamu bisa menangani Conditional Access pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Conditional Access",
          "Tandai sinyal konteks yang bisa dinilai Conditional Access.",
          ["Sinyal", "Keterangan"],
          [
            ["Perangkat terkelola dan patuh (compliant) atau tidak", "kesehatan perangkat"],
            ["Lokasi dan alamat IP login", "konteks tempat"],
            ["Risiko sign-in dari deteksi Microsoft", "sinyal ancaman"],
            ["Aplikasi yang diakses sensitivitasnya", "nilai target"],
            ["Warna wallpaper perangkat pengguna", "bukan sinyal"],
          ],
          [0, 1, 2, 3],
          ["Keputusan akses dari gabungan sinyal, bukan password saja.", "Conditional Access menilai user, perangkat, lokasi, risiko, aplikasi."],
          "Perangkat, lokasi, risiko sign-in, dan sensitivitas aplikasi adalah sinyal penilaian Conditional Access.",
          "Sinyal Conditional Access terpetakan."
        ),
        pilih(
          "Keputusan: Conditional Access",
          "Kebijakan yang tepat untuk aplikasi keuangan perusahaan apa?",
          [
            ["Hanya dari perangkat patuh terkelola, MFA wajib, blokir sign-in berisiko tinggi", true, "Benar. Aplikasi sensitif menuntut konteks terkuat."],
            ["Boleh dari perangkat apa pun asal password benar", false, "Belum tepat. Itu mengabaikan semua sinyal konteks."],
            ["Blokir semua akses di luar kantor tanpa kecuali", false, "Belum tepat. Kerja hibrida sah cukup dengan perangkat patuh dan MFA."],
          ],
          ["Sensitivitas aplikasi menentukan ketatnya syarat.", "Perangkat patuh adalah syarat yang sering dilupakan."],
          "Perangkat patuh + MFA + blokir risiko tinggi melindungi aplikasi keuangan tanpa melumpuhkan kerja.",
          "Kebijakan Conditional Access keuangan disetujui."
        ),
        isi(
          "Tantangan: terapkan Conditional Access",
          "Isi penerapan Conditional Access perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Kebijakan baru", terima: ["Mode report-only dulu, pantau dampak, baru enforce"], opsi: ["Mode report-only dulu, pantau dampak, baru enforce", "Enforce total hari pertama", "Report-only selamanya"] },
            { label: "Akun darurat (break-glass)", terima: ["Dua akun terkecuali, kredensial kuat tersimpan aman, pemakaiannya dialert"], opsi: ["Dua akun terkecuali, kredensial kuat tersimpan aman, pemakaiannya dialert", "Tanpa akun darurat sama sekali", "Akun darurat dipakai harian admin"] },
          ],
          "Kebijakan baru: {0}. Break-glass: {1}.",
          ["Report-only mencegah penguncian massal yang tak terduga.", "Break-glass mencegah terkunci dari tenant sendiri."],
          "Bertahap lewat report-only dan break-glass terpantau adalah penerapan yang aman.",
          "Kebijakan Conditional Access tercatat."
        ),
      ],
      "Conditional Access menilai sinyal user, perangkat, lokasi, risiko, dan aplikasi untuk mengizinkan, menantang MFA, atau memblokir. Terapkan lewat report-only dan siapkan break-glass.",
      ["Konteks menentukan akses", "Perangkat patuh untuk aplikasi sensitif", "Report-only dulu, siapkan break-glass"]
    ),
    // PIM
    sesi(
      "PIM: admin hanya saat dibutuhkan",
      "Lima staf IT memegang Global Administrator permanen di Entra ID, padahal tugas admin besar hanya sesekali. Satu akun jebol berarti tenant dikuasai.",
      "Kamu bisa menangani PIM pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: PIM",
          "Tandai risiko hak admin permanen pada situasi ini.",
          ["Fakta", "Keterangan"],
          [
            ["Global Admin aktif 24 jam di lima akun", "permukaan serangan besar"],
            ["Akun admin dipakai juga untuk email harian", "phishing menyasar admin"],
            ["Tidak ada persetujuan untuk memakai hak besar", "tanpa gerbang"],
            ["Aktivasi hak dengan alasan dan batas waktu", "pola PIM"],
            ["Tugas admin besar hanya sesekali", "hak permanen tak perlu"],
          ],
          [0, 1, 2, 4],
          ["Hak besar yang selalu aktif selalu bisa dicuri.", "Just-in-time: hak diaktifkan saat perlu, lalu kedaluwarsa."],
          "Global Admin permanen di akun harian adalah target phishing paling berharga di tenant.",
          "Risiko admin permanen terpetakan."
        ),
        pilih(
          "Keputusan: PIM",
          "Desain PIM yang benar untuk perusahaan ini apa?",
          [
            ["Hak admin eligible, diaktifkan just-in-time dengan MFA, alasan, persetujuan untuk peran tertinggi, dan batas waktu", true, "Benar. Hak besar hanya hidup selama tugasnya."],
            ["Kurangi jadi dua Global Admin permanen, tetap 24 jam", false, "Belum tepat. Lebih sedikit, tetapi tetap selalu aktif dan bisa dicuri."],
            ["Password admin diganti tiap minggu, tetap permanen", false, "Belum tepat. Masalahnya hak yang selalu aktif, bukan umur password."],
          ],
          ["Eligible bukan aktif; aktivasi yang menghidupkan hak.", "Persetujuan dan alasan membuat aktivasi teraudit."],
          "PIM just-in-time memangkas jendela penyalahgunaan hak admin secara drastis.",
          "PIM diterapkan untuk peran admin Entra dan Azure."
        ),
        isi(
          "Tantangan: terapkan PIM",
          "Isi kebijakan PIM perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Akun admin vs harian", terima: ["Terpisah: akun harian tanpa hak, akun admin khusus aktivasi"], opsi: ["Terpisah: akun harian tanpa hak, akun admin khusus aktivasi", "Satu akun untuk email dan admin", "Akun admin dipakai browsing agar praktis"] },
            { label: "Aktivasi hak tertinggi", terima: ["Persetujuan atasan dan notifikasi ke tim keamanan"], opsi: ["Persetujuan atasan dan notifikasi ke tim keamanan", "Tanpa persetujuan agar cepat", "Persetujuan diri sendiri"] },
          ],
          "Akun: {0}. Aktivasi tertinggi: {1}.",
          ["Email dan browsing tidak boleh menyentuh akun admin.", "Notifikasi membuat aktivasi terlihat."],
          "Akun terpisah dan aktivasi terpersetujui menjaga hak besar tetap terkendali.",
          "Kebijakan PIM tercatat."
        ),
      ],
      "PIM membuat hak admin just-in-time: eligible, diaktifkan dengan MFA, alasan, persetujuan, dan batas waktu. Admin permanen 24 jam adalah target utama.",
      ["Hak besar hanya saat dibutuhkan", "Aktivasi dengan alasan dan persetujuan", "Akun admin terpisah dari harian"]
    ),
    // Defender
    sesi(
      "Microsoft Defender: deteksi berlapis",
      "Perusahaan punya antivirus bawaan di laptop, tetapi server, identitas, dan email tidak terpantau. Serangan yang berpindah antar lapisan tidak terlihat utuh.",
      "Kamu bisa menangani Defender pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Defender",
          "Tandai lapisan yang dipantau keluarga Microsoft Defender.",
          ["Lapisan", "Keterangan"],
          [
            ["Endpoint: laptop dan server", "Defender for Endpoint"],
            ["Identitas: perilaku login dan AD/Entra", "Defender for Identity"],
            ["Email dan kolaborasi Microsoft 365", "Defender for Office 365"],
            ["Beban kerja cloud Azure", "Defender for Cloud"],
            ["Kamera CCTV kantor", "bukan lapisan Defender"],
          ],
          [0, 1, 2, 3],
          ["Serangan berpindah lapisan; deteksi harus menyambungnya.", "Sinyal antar lapisan disatukan jadi satu insiden."],
          "Endpoint, identitas, email, dan cloud adalah lapisan Defender yang saling melengkapi.",
          "Lapisan Defender terpetakan untuk perusahaan."
        ),
        pilih(
          "Keputusan: Defender",
          "Kenapa deteksi berlapis lebih kuat daripada antivirus laptop saja?",
          [
            ["Serangan yang mulai dari email, mencuri identitas, lalu bergerak ke server terlihat sebagai satu rangkaian", true, "Benar. Korelasi antar lapisan menunjukkan cerita serangan utuh."],
            ["Antivirus laptop sudah mencakup semuanya", false, "Belum tepat. Ia tidak melihat login mencurigakan atau email phishing yang lolos."],
            ["Lebih banyak produk selalu lebih aman tanpa pemantauan", false, "Belum tepat. Alert yang tidak ditindaklanjuti tidak melindungi."],
          ],
          ["Cerita serangan melintasi lapisan.", "Satu insiden terkorelasi mengalahkan alert terpisah."],
          "Deteksi berlapis terkorelasi memangkas waktu memahami dan menghentikan serangan.",
          "Keputusan Defender berlapis disetujui."
        ),
        isi(
          "Tantangan: terapkan Defender",
          "Isi keputusan penerapan Defender perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Cakupan endpoint", terima: ["Semua laptop dan server, termasuk yang jarang dipakai"], opsi: ["Semua laptop dan server, termasuk yang jarang dipakai", "Hanya laptop direksi", "Hanya server produksi"] },
            { label: "Alert Defender", terima: ["Ditindaklanjuti dengan SLA, bukan menumpuk"], opsi: ["Ditindaklanjuti dengan SLA, bukan menumpuk", "Dimatikan notifikasinya agar tenang", "Dibaca saat audit tahunan"] },
          ],
          "Cakupan: {0}. Alert: {1}.",
          ["Endpoint tanpa sensor adalah titik buta.", "SLA tindak lanjut membuat deteksi berarti."],
          "Cakupan penuh dan tindak lanjut ber-SLA membuat Defender benar-benar melindungi.",
          "Kebijakan Defender perusahaan tercatat."
        ),
      ],
      "Microsoft Defender memantau endpoint, identitas, email, dan cloud secara terkorelasi. Serangan lintas lapisan terlihat sebagai satu rangkaian.",
      ["Deteksi menyambung antar lapisan", "Cakupan semua endpoint dan server", "Alert ditindaklanjuti ber-SLA"]
    ),
    // NSG
    sesi(
      "NSG: firewall jaringan Azure",
      "VM database Azure perusahaan bisa dijangkau RDP dari internet karena NSG membuka port 3389 dari mana pun demi kemudahan vendor.",
      "Kamu bisa menangani NSG pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        term(
          "Jalankan di terminal: NSG",
          "Periksa aturan NSG yang membuka RDP ke internet. Ketik perintah Azure CLI menampilkan aturan NSG grup sumber daya produksi.",
          "Resource group: rg-produksi, NSG: nsg-database\nTugas: tampilkan daftar aturan NSG itu.",
          ["az\\s+network\\s+nsg\\s+rule\\s+list", "az\\s+network\\s+nsg\\s+show"],
          ["Lihat aturan NSG-nya.", "az network nsg rule list --resource-group rg-produksi --nsg-name nsg-database."],
          "Aturan Allow RDP dari * terlihat jelas: database terbuka untuk pemindaian dan brute force seluruh internet.",
          "Terminal membuktikan RDP database terbuka ke internet.",
          [
            ["az\\s+vm\\s+delete", "Menghapus VM menghancurkan layanan dan bukti."],
            ["az\\s+account\\s+show", "Info akun tidak menunjukkan aturan jaringan."],
          ]
        ),
        pilih(
          "Keputusan: NSG",
          "Perbaikan NSG yang benar apa?",
          [
            ["Tutup RDP dari internet, akses admin lewat Azure Bastion/JIT, database hanya dari subnet aplikasi", true, "Benar. Admin terkendali, database hanya dari yang berhak."],
            ["Ganti port RDP ke nomor lain agar tidak ketahuan", false, "Belum tepat. Pemindai menemukan port apa pun; itu bukan kontrol."],
            ["Buka juga SSH agar vendor punya cadangan", false, "Belum tepat. Itu menggandakan pintu terbuka."],
          ],
          ["Port terbuka ke internet akan ditemukan pemindai.", "Just-in-time access membuka sesaat untuk yang berhak."],
          "Bastion/JIT dan aturan subnet sempit menutup paparan database.",
          "NSG diperbaiki: RDP internet ditutup, akses lewat Bastion."
        ),
        isi(
          "Tantangan: terapkan NSG",
          "Isi aturan jaringan Azure perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Aturan NSG baru", terima: ["Seminimal aliran, sumber spesifik, ditinjau berkala"], opsi: ["Seminimal aliran, sumber spesifik, ditinjau berkala", "Buka dari mana pun agar tidak error", "Satu NSG terbuka untuk semua VM"] },
            { label: "Segmentasi subnet", terima: ["Web, aplikasi, database terpisah dengan NSG masing-masing"], opsi: ["Web, aplikasi, database terpisah dengan NSG masing-masing", "Satu subnet untuk semua", "Database satu subnet dengan web publik"] },
          ],
          "Aturan NSG: {0}. Segmentasi: {1}.",
          ["Sumber spesifik mengalahkan tanda bintang.", "Lapisan subnet membatasi gerakan lateral."],
          "NSG sempit dan segmentasi subnet menjaga jaringan Azure berlapis.",
          "Aturan jaringan Azure tercatat."
        ),
      ],
      "NSG adalah firewall jaringan Azure: aturan seminimal aliran dari sumber spesifik, segmentasi subnet, akses admin lewat Bastion/JIT, bukan RDP terbuka internet.",
      ["RDP/SSH terbuka internet akan diserang", "Sumber spesifik, bukan tanda bintang", "Segmentasi web-aplikasi-database"]
    ),
    // Key Vault
    sesi(
      "Key Vault: brankas rahasia Azure",
      "Connection string database tertanam di kode aplikasi dan tersebar di repo. Perusahaan memindahkannya ke Azure Key Vault, tetapi aksesnya diberikan ke semua pengembang.",
      "Kamu bisa menangani Key Vault pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Key Vault",
          "Tandai kelemahan pengelolaan rahasia pada situasi ini.",
          ["Keadaan", "Keterangan"],
          [
            ["Rahasia tertanam di kode dan repo", "bocor selamanya di riwayat Git"],
            ["Semua pengembang bisa membaca secret produksi", "akses terlalu luas"],
            ["Tidak ada catatan siapa membaca secret", "tanpa audit"],
            ["Aplikasi memakai managed identity ke Key Vault", "praktik benar"],
            ["Rahasia tidak pernah dirotasi", "kredensial abadi"],
          ],
          [0, 1, 2, 4],
          ["Rahasia di kode adalah rahasia yang sudah bocor.", "Key Vault memusatkan, membatasi, dan mencatat akses rahasia."],
          "Rahasia di repo, pembaca luas, tanpa audit, dan tanpa rotasi adalah kebocoran yang menunggu waktu.",
          "Kelemahan pengelolaan rahasia terpetakan."
        ),
        pilih(
          "Keputusan: Key Vault",
          "Desain Key Vault yang benar apa?",
          [
            ["Aplikasi mengakses lewat managed identity seminimal secret yang perlu, akses manusia terbatas teraudit, rotasi berkala", true, "Benar. Mesin tanpa password tertanam, manusia terbatas tercatat."],
            ["Semua pengembang tetap bisa membaca agar mudah debug", false, "Belum tepat. Debug tidak butuh secret produksi."],
            ["Simpan rahasia di file konfigurasi server saja", false, "Belum tepat. File di server ikut bocor bersama servernya."],
          ],
          ["Managed identity menghilangkan kredensial tertanam.", "Hak baca secret produksi adalah hak atas data produksi."],
          "Managed identity sempit, audit, dan rotasi membuat Key Vault benar-benar brankas.",
          "Desain Key Vault disetujui."
        ),
        isi(
          "Tantangan: terapkan Key Vault",
          "Isi kebijakan rahasia perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Rahasia yang pernah masuk Git", terima: ["Dianggap bocor: rotasi segera, bukan hanya dihapus dari repo"], opsi: ["Dianggap bocor: rotasi segera, bukan hanya dihapus dari repo", "Cukup hapus dari commit terakhir", "Biarkan, repo-nya privat"] },
            { label: "Key Vault per lingkungan", terima: ["Terpisah produksi dan non-produksi"], opsi: ["Terpisah produksi dan non-produksi", "Satu vault untuk semua lingkungan", "Produksi memakai secret staging"] },
          ],
          "Rahasia di Git: {0}. Vault: {1}.",
          ["Riwayat Git mengingat yang sudah dihapus.", "Pemisahan lingkungan membatasi dampak bocor."],
          "Rotasi rahasia bocor dan vault terpisah menjaga rahasia tetap rahasia.",
          "Kebijakan Key Vault tercatat."
        ),
      ],
      "Key Vault memusatkan rahasia dengan managed identity, akses seminimal perlu, audit, dan rotasi. Rahasia yang pernah masuk Git dianggap bocor dan wajib dirotasi.",
      ["Rahasia di kode sudah bocor", "Managed identity, bukan password tertanam", "Akses secret teraudit dan dirotasi"]
    ),
    // Azure Policy
    sesi(
      "Azure Policy: pagar tata kelola",
      "Tim bisa membuat storage account publik, VM tanpa enkripsi disk, dan sumber daya di region mana pun. Kebijakan perusahaan hanya dokumen.",
      "Kamu bisa menangani Azure Policy pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Azure Policy",
          "Tandai hal yang bisa ditegakkan Azure Policy sebagai pagar.",
          ["Kebijakan", "Keterangan"],
          [
            ["Tolak storage account dengan akses publik", "pagar paparan data"],
            ["Wajibkan enkripsi disk VM", "pagar perlindungan"],
            ["Batasi region yang boleh dipakai", "pagar lokasi data"],
            ["Wajibkan tag pemilik dan lingkungan", "pagar tata kelola"],
            ["Pilih warna portal Azure", "bukan kebijakan"],
          ],
          [0, 1, 2, 3],
          ["Azure Policy menegakkan aturan saat sumber daya dibuat/diubah.", "Deny mencegah, audit menemukan yang sudah ada."],
          "Akses publik, enkripsi, region, dan tag adalah pagar klasik Azure Policy.",
          "Daftar pagar Azure Policy terpetakan."
        ),
        pilih(
          "Keputusan: Azure Policy",
          "Cara menerapkan Azure Policy yang aman apa?",
          [
            ["Mulai mode audit untuk melihat dampak, perbaiki yang melanggar, lalu deny untuk yang kritis", true, "Benar. Bertahap mencegah pematahan deploy sah."],
            ["Deny semua kebijakan hari pertama tanpa pemberitahuan", false, "Belum tepat. Deploy sah ikut patah dan tim mencari jalan pintas."],
            ["Audit selamanya tanpa pernah deny", false, "Belum tepat. Temuan tanpa penegakan akan menumpuk."],
          ],
          ["Audit dulu, deny kemudian untuk yang kritis.", "Pengecualian harus tercatat dan berjangka."],
          "Bertahap audit-ke-deny adalah penerapan pagar yang sehat.",
          "Rencana Azure Policy bertahap disetujui."
        ),
        isi(
          "Tantangan: terapkan Azure Policy",
          "Isi tata kelola Azure perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Kepatuhan kebijakan", terima: ["Dipantau berkala, pelanggaran diberi pemilik dan tenggat"], opsi: ["Dipantau berkala, pelanggaran diberi pemilik dan tenggat", "Dilihat saat audit tahunan saja", "Diabaikan bila aplikasi jalan"] },
            { label: "Pengecualian policy", terima: ["Tercatat, berjangka, disetujui pemilik risiko"], opsi: ["Tercatat, berjangka, disetujui pemilik risiko", "Permanen dan diam-diam", "Siapa pun bisa mengecualikan sendiri"] },
          ],
          "Kepatuhan: {0}. Pengecualian: {1}.",
          ["Pagar tanpa pemantauan kepatuhan hanya hiasan.", "Pengecualian terkendali menjaga pagar berarti."],
          "Pemantauan kepatuhan dan pengecualian tercatat menjaga tata kelola Azure.",
          "Kebijakan tata kelola Azure tercatat."
        ),
      ],
      "Azure Policy menegakkan pagar tata kelola: tolak akses publik, wajibkan enkripsi, batasi region dan tag. Terapkan audit dulu lalu deny untuk yang kritis.",
      ["Pagar ditegakkan mesin", "Audit dulu, deny kemudian", "Pengecualian tercatat berjangka"]
    ),
    // Sentinel
    sesi(
      "Microsoft Sentinel: SIEM cloud",
      "Log Entra, Defender, Azure, dan firewall perusahaan tersebar di konsol masing-masing. Saat insiden, tim membuka lima tab dan menyambung cerita manual.",
      "Kamu bisa menangani Sentinel pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Sentinel",
          "Tandai manfaat menyatukan log ke Microsoft Sentinel.",
          ["Manfaat", "Keterangan"],
          [
            ["Korelasi sinyal identitas, endpoint, dan cloud jadi satu insiden", "cerita utuh"],
            ["Aturan analitik mendeteksi pola lintas sumber", "deteksi gabungan"],
            ["Playbook otomatis untuk respons awal", "kecepatan respons"],
            ["Perburuan ancaman (hunting) lintas log", "proaktif"],
            ["Log tidak perlu lagi ditindaklanjuti", "bukan manfaat"],
          ],
          [0, 1, 2, 3],
          ["SIEM menyambung titik-titik yang tersebar.", "Satu insiden terkorelasi mengalahkan lima tab konsol."],
          "Korelasi, analitik, playbook, dan hunting adalah nilai Sentinel sebagai SIEM cloud.",
          "Manfaat Sentinel terpetakan."
        ),
        pilih(
          "Keputusan: Sentinel",
          "Langkah awal penerapan Sentinel yang benar apa?",
          [
            ["Hubungkan sumber log prioritas (Entra, Defender, Azure Activity), aktifkan aturan analitik bawaan, uji alertnya", true, "Benar. Mulai dari sumber berdampak terbesar dan buktikan alert bekerja."],
            ["Hubungkan semua log apa pun tanpa prioritas biaya", false, "Belum tepat. Biaya ingest tanpa prioritas membengkak tanpa nilai sepadan."],
            ["Pasang Sentinel tanpa aturan analitik, cukup simpan log", false, "Belum tepat. Penyimpanan tanpa deteksi hanya arsip mahal."],
          ],
          ["Prioritas sumber log menurut nilai deteksinya.", "Aturan analitik mengubah log jadi alert."],
          "Sumber prioritas + analitik teruji adalah awal Sentinel yang sehat.",
          "Rencana penerapan Sentinel disetujui."
        ),
        isi(
          "Tantangan: terapkan Sentinel",
          "Isi operasi Sentinel perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Alert Sentinel", terima: ["Ditriage dengan SLA dan playbook respons awal"], opsi: ["Ditriage dengan SLA dan playbook respons awal", "Menumpuk tanpa pemilik", "Dimatikan bila terlalu banyak"] },
            { label: "Aturan analitik", terima: ["Disesuaikan berkala: kurangi false positive, tambah pola baru"], opsi: ["Disesuaikan berkala: kurangi false positive, tambah pola baru", "Tidak pernah disentuh setelah dipasang", "Semua aturan dimatikan agar tenang"] },
          ],
          "Alert: {0}. Aturan analitik: {1}.",
          ["SIEM tanpa triage adalah arsip, bukan deteksi.", "Penyesuaian berkala menjaga sinyal tetap bersih."],
          "Triage ber-SLA dan penyesuaian analitik membuat Sentinel berguna.",
          "Operasi Sentinel tercatat."
        ),
      ],
      "Microsoft Sentinel menyatukan log identitas, endpoint, dan cloud jadi insiden terkorelasi dengan analitik dan playbook. Mulai dari sumber prioritas dan uji alertnya.",
      ["Satu insiden terkorelasi", "Sumber log berprioritas nilai", "Alert ditriage ber-SLA"]
    ),
  ],
  58: [
    // SBOM
    sesi(
      "SBOM: daftar bahan perangkat lunak",
      "Kerentanan kritis diumumkan di library populer. Perusahaan tidak tahu aplikasi mana saja yang memakainya karena tidak ada daftar komponen.",
      "Kamu bisa menangani SBOM pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: SBOM",
          "Tandai manfaat SBOM pada kejadian seperti ini.",
          ["Manfaat", "Keterangan"],
          [
            ["Tahu aplikasi mana memakai library rentan dalam hitungan menit", "respons cepat"],
            ["Daftar komponen beserta versinya tercatat", "inventaris bahan"],
            ["Lisensi komponen terlihat untuk kepatuhan", "risiko hukum"],
            ["Komponen tak terawat bisa ditemukan", "kebersihan rantai pasok"],
            ["SBOM memperbaiki kerentanan otomatis", "bukan manfaat: ia memetakan"],
          ],
          [0, 1, 2, 3],
          ["SBOM adalah daftar bahan: komponen apa saja di dalam aplikasi.", "Tanpa daftar, pertanyaan 'kita terdampak?' dijawab berminggu-minggu."],
          "SBOM memetakan komponen dan versi sehingga dampak kerentanan dan lisensi bisa dinilai cepat.",
          "Manfaat SBOM terpetakan."
        ),
        pilih(
          "Keputusan: SBOM",
          "Cara menghasilkan SBOM yang benar apa?",
          [
            ["Dihasilkan otomatis saat build dari dependensi nyata, disimpan bersama rilis, diperbarui tiap rilis", true, "Benar. SBOM harus mencerminkan yang benar-benar dibangun."],
            ["Ditulis manual di spreadsheet setahun sekali", false, "Belum tepat. Dependensi berubah tiap rilis; catatan manual cepat basi."],
            ["Cukup daftar library utama yang diingat pengembang", false, "Belum tepat. Dependensi transitif justru yang sering terlupakan."],
          ],
          ["Otomatis dari build, bukan dari ingatan.", "Dependensi transitif ikut tercatat."],
          "SBOM otomatis per rilis adalah inventaris yang bisa dipercaya saat krisis.",
          "Kebijakan SBOM per rilis disetujui."
        ),
        isi(
          "Tantangan: terapkan SBOM",
          "Isi keputusan SBOM perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Saat kerentanan kritis diumumkan", terima: ["Cek SBOM semua rilis, prioritaskan yang terdampak dan terekspos"], opsi: ["Cek SBOM semua rilis, prioritaskan yang terdampak dan terekspos", "Tunggu laporan vendor saja", "Periksa satu aplikasi yang diingat saja"] },
            { label: "SBOM dari vendor perangkat lunak", terima: ["Diminta sebagai syarat pengadaan untuk produk penting"], opsi: ["Diminta sebagai syarat pengadaan untuk produk penting", "Tidak perlu, percaya vendor saja", "Diminta setelah insiden saja"] },
          ],
          "Kerentanan kritis: {0}. SBOM vendor: {1}.",
          ["Kecepatan memetakan dampak menentukan kecepatan perbaikan.", "Produk vendor juga punya daftar bahan."],
          "SBOM internal dan vendor membuat respons kerentanan terukur.",
          "Kebijakan SBOM tercatat."
        ),
      ],
      "SBOM adalah daftar bahan perangkat lunak yang dihasilkan otomatis saat build. Ia menjawab aplikasi mana terdampak kerentanan dalam hitungan menit.",
      ["Daftar bahan per rilis", "Otomatis dari build nyata", "Dependensi transitif ikut tercatat"]
    ),
    // SLSA
    sesi(
      "SLSA: tingkat kepercayaan build",
      "Artefak rilis perusahaan dibangun di laptop pengembang lalu diunggah manual. Tidak ada bukti artefak itu berasal dari kode dan proses yang diklaim.",
      "Kamu bisa menangani SLSA pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: SLSA",
          "Tandai kelemahan proses build ini menurut kerangka SLSA.",
          ["Keadaan", "Keterangan"],
          [
            ["Build di laptop pribadi, tidak terisolasi", "lingkungan tak terkendali"],
            ["Artefak diunggah manual tanpa provenance", "asal tak terbukti"],
            ["Tidak ada catatan sumber dan langkah build", "tak bisa diaudit"],
            ["Build otomatis di CI terisolasi dengan provenance", "arah perbaikan"],
            ["Kode sumber ada di Git", "fondasi baik"],
          ],
          [0, 1, 2],
          ["SLSA menilai kepercayaan pada proses build dan provenance artefak.", "Artefak harus bisa dibuktikan berasal dari sumbernya."],
          "Build laptop manual tanpa provenance berarti artefak rilis tidak bisa dibuktikan keasliannya.",
          "Kelemahan proses build terpetakan menurut SLSA."
        ),
        urut(
          "Urutkan proses: SLSA",
          "Urutkan kenaikan kepercayaan build menuju SLSA yang lebih tinggi.",
          [
            "Build otomatis dari repositori versi terkontrol (bukan laptop)",
            "Proses build terisolasi dan tercatat di CI",
            "Provenance artefak dihasilkan dan ditandatangani",
            "Konsumen memverifikasi provenance sebelum deploy",
            "Build hermetik dan dapat direproduksi untuk tingkat tertinggi",
          ],
          ["Mulai dari build yang tidak lagi manual.", "Provenance adalah bukti asal artefak."],
          "Otomatis, terisolasi, provenance tertandatangani, terverifikasi, lalu hermetik.",
          "Peta jalan SLSA perusahaan disepakati."
        ),
        isi(
          "Tantangan: terapkan SLSA",
          "Isi keputusan kepercayaan build perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Artefak rilis", terima: ["Hanya dari CI resmi, bukan unggahan manual"], opsi: ["Hanya dari CI resmi, bukan unggahan manual", "Boleh dari laptop pengembang senior", "Dari mana pun asal jalan"] },
            { label: "Deploy ke produksi", terima: ["Memverifikasi tanda tangan dan provenance artefak"], opsi: ["Memverifikasi tanda tangan dan provenance artefak", "Percaya nama file artefak", "Tanpa pemeriksaan asal"] },
          ],
          "Artefak rilis: {0}. Deploy: {1}.",
          ["Gerbang deploy adalah tempat verifikasi terakhir.", "Provenance tak berguna bila tidak diverifikasi."],
          "CI resmi dan verifikasi provenance menutup celah artefak palsu.",
          "Kebijakan kepercayaan build tercatat."
        ),
      ],
      "SLSA menaikkan kepercayaan build bertingkat: otomatis, terisolasi, provenance tertandatangani dan terverifikasi sebelum deploy.",
      ["Artefak harus terbukti asalnya", "Build CI terisolasi, bukan laptop", "Verifikasi provenance saat deploy"]
    ),
    // Dependency Confusion
    sesi(
      "Dependency confusion: paket internal ditiru publik",
      "Aplikasi perusahaan memakai paket internal bernama sama dengan yang bisa didaftarkan siapa pun di registry publik. Manajer paket bisa mengambil versi publik yang lebih baru.",
      "Kamu bisa menangani Dependency Confusion pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Dependency Confusion",
          "Tandai kondisi yang membuka dependency confusion.",
          ["Kondisi", "Keterangan"],
          [
            ["Nama paket internal tidak terdaftar di registry publik", "bisa diklaim penyerang"],
            ["Manajer paket mencampur registry publik dan privat tanpa prioritas jelas", "sumber ambigu"],
            ["Versi publik lebih tinggi dianggap lebih baru", "paket penyerang menang"],
            ["Paket internal memakai scope/namespace perusahaan", "perlindungan"],
            ["Lockfile mengunci versi dan hash dependensi", "perlindungan"],
          ],
          [0, 1, 2],
          ["Nama yang sama di dua registry adalah ambiguitas berbahaya.", "Penyerang mendaftarkan nama internalmu di publik dengan versi tinggi."],
          "Nama internal tak terklaim dan registry campuran membuat paket penyerang bisa terpasang otomatis.",
          "Kondisi dependency confusion terpetakan."
        ),
        pilih(
          "Keputusan: Dependency Confusion",
          "Penangkal dependency confusion yang benar apa?",
          [
            ["Scope/namespace perusahaan untuk paket internal, registry privat sebagai sumber tunggal lewat proxy, lockfile dengan hash", true, "Benar. Hilangkan ambiguitas sumber paket."],
            ["Beri nama paket internal yang sangat panjang agar sulit ditebak", false, "Belum tepat. Nama paket terlihat di banyak tempat; kerahasiaan nama bukan kontrol."],
            ["Perbarui dependensi lebih sering agar selalu terbaru", false, "Belum tepat. Justru versi publik penyerang yang akan terambil."],
          ],
          ["Sumber paket harus tunggal dan jelas.", "Scope perusahaan mengklaim namespace."],
          "Scope, proxy registry privat, dan lockfile berhash menutup dependency confusion.",
          "Penangkal dependency confusion disetujui."
        ),
        isi(
          "Tantangan: terapkan Dependency Confusion",
          "Isi kebijakan dependensi perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Paket internal baru", terima: ["Scope perusahaan dan diterbitkan ke registry privat"], opsi: ["Scope perusahaan dan diterbitkan ke registry privat", "Nama bebas tanpa scope", "Diterbitkan publik agar mudah diambil"] },
            { label: "Instalasi dependensi di CI", terima: ["Dari lockfile terverifikasi hash, bukan resolusi bebas"], opsi: ["Dari lockfile terverifikasi hash, bukan resolusi bebas", "Selalu ambil versi terbaru apa pun", "Tanpa lockfile agar fleksibel"] },
          ],
          "Paket internal: {0}. Instalasi CI: {1}.",
          ["Lockfile mengunci apa yang sudah ditinjau.", "Hash membuktikan isi paket tidak berubah."],
          "Scope dan lockfile berhash menjaga dependensi tetap yang dimaksud.",
          "Kebijakan dependensi tercatat."
        ),
      ],
      "Dependency confusion memanfaatkan nama paket internal yang bisa diklaim di registry publik. Scope perusahaan, registry privat tunggal, dan lockfile berhash adalah penangkalnya.",
      ["Nama sama dua registry itu berbahaya", "Scope perusahaan untuk paket internal", "Lockfile dengan hash"]
    ),
    // Typosquatting
    sesi(
      "Typosquatting: salah ketik satu huruf",
      "Pengembang bermaksud memasang library populer, tetapi salah ketik satu huruf dan memasang paket peniru yang menjalankan skrip saat instalasi.",
      "Kamu bisa menangani Typosquatting pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Typosquatting",
          "Tandai tanda paket typosquatting yang terpasang ini.",
          ["Tanda", "Keterangan"],
          [
            ["Nama paket beda satu huruf dari yang populer", "peniruan nama"],
            ["Baru diterbitkan, unduhan sangat sedikit", "belum teruji komunitas"],
            ["Skrip postinstall menghubungi alamat asing", "perilaku jahat"],
            ["Dokumentasi dan repositori resmi tertaut jelas", "tanda paket sah"],
            ["Pemelihara paket tidak dikenal, tanpa riwayat", "asal meragukan"],
          ],
          [0, 1, 2, 4],
          ["Paket peniru mengandalkan salah ketik manusia.", "Periksa nama, pemelihara, dan perilaku instalasi."],
          "Nama mirip, baru, sepi, dan skrip instalasi mencurigakan adalah pola typosquatting.",
          "Tanda paket peniru terpetakan."
        ),
        pilih(
          "Keputusan: Typosquatting",
          "Kebiasaan tim yang mencegah typosquatting apa?",
          [
            ["Tambah dependensi lewat peninjauan: cek nama persis, pemelihara, unduhan, dan kunci di lockfile", true, "Benar. Dependensi baru adalah kode baru yang masuk."],
            ["Pasang dulu, periksa bila ada masalah", false, "Belum tepat. Skrip instalasi berjalan sebelum masalah terlihat."],
            ["Percaya hasil pencarian teratas manajer paket", false, "Belum tepat. Paket peniru bisa muncul di hasil pencarian."],
          ],
          ["Dependensi baru diperlakukan seperti kode baru.", "Lockfile mencegah penggantian diam-diam."],
          "Peninjauan dependensi baru dan lockfile menutup jalur typosquatting.",
          "Kebiasaan peninjauan dependensi disepakati tim."
        ),
        isi(
          "Tantangan: terapkan Typosquatting",
          "Isi respons setelah paket peniru terlanjur terpasang di laptop pengembang. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Laptop yang memasang", terima: ["Dianggap terkompromi: isolasi, ganti kredensial yang ada di sana"], opsi: ["Dianggap terkompromi: isolasi, ganti kredensial yang ada di sana", "Cukup hapus paketnya", "Abaikan bila antivirus diam"] },
            { label: "Dependensi di proyek", terima: ["Audit lockfile untuk paket mencurigakan lain"], opsi: ["Audit lockfile untuk paket mencurigakan lain", "Tidak perlu, hanya satu yang salah ketik", "Hapus lockfile dan pasang ulang bebas"] },
          ],
          "Laptop: {0}. Proyek: {1}.",
          ["Skrip instalasi berjalan dengan hak pengembang.", "Satu paket peniru bisa berarti ada yang lain."],
          "Perlakukan sebagai kompromi dan audit menyeluruh, bukan sekadar hapus paket.",
          "Respons typosquatting tercatat."
        ),
      ],
      "Typosquatting meniru nama paket populer untuk menangkap salah ketik. Tinjau dependensi baru, kunci lockfile, dan perlakukan instalasi peniru sebagai kompromi.",
      ["Salah ketik satu huruf, kode penyerang masuk", "Dependensi baru ditinjau", "Terpasang peniru = kompromi"]
    ),
    // Code Signing
    sesi(
      "Code signing: tanda tangan artefak",
      "Pelanggan mengunduh installer perusahaan dari situs web. Tanpa tanda tangan kode, mereka tidak bisa membuktikan installer itu asli dan tidak diubah di perjalanan.",
      "Kamu bisa menangani Code Signing pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Code Signing",
          "Tandai manfaat code signing untuk installer ini.",
          ["Manfaat", "Keterangan"],
          [
            ["Membuktikan penerbit installer adalah perusahaan", "identitas penerbit"],
            ["Membuktikan file tidak diubah sejak ditandatangani", "integritas"],
            ["Sistem operasi memperingatkan file tak bertanda tangan", "kepercayaan pengguna"],
            ["Kunci penandatangan harus dilindungi ketat", "sisi tanggung jawab"],
            ["Tanda tangan membuat kode bebas bug", "bukan manfaat"],
          ],
          [0, 1, 2, 3],
          ["Tanda tangan membuktikan siapa dan keutuhan, bukan kualitas.", "Kunci yang bocor membatalkan manfaatnya."],
          "Code signing memberi identitas penerbit dan integritas file yang bisa diverifikasi pelanggan dan OS.",
          "Manfaat code signing terpetakan."
        ),
        pilih(
          "Keputusan: Code Signing",
          "Pengelolaan kunci penandatangan yang benar apa?",
          [
            ["Kunci di HSM/layanan penandatanganan terkelola, akses terbatas teraudit, penandatanganan lewat CI resmi", true, "Benar. Kunci penandatangan adalah identitas perusahaan."],
            ["Kunci disimpan di laptop pengembang rilis", false, "Belum tepat. Laptop hilang berarti identitas perusahaan hilang."],
            ["Satu kunci dibagikan ke semua tim agar cepat", false, "Belum tepat. Semakin banyak pemegang, semakin mudah bocor."],
          ],
          ["Kunci penandatangan setara cap resmi perusahaan.", "Penandatanganan terpusat teraudit."],
          "HSM/layanan terkelola dan CI resmi menjaga kunci tanda tangan.",
          "Desain code signing disetujui."
        ),
        isi(
          "Tantangan: terapkan Code Signing",
          "Isi keputusan rilis bertanda tangan perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Timestamp tanda tangan", terima: ["Dipakai agar tanda tangan tetap valid setelah sertifikat kedaluwarsa"], opsi: ["Dipakai agar tanda tangan tetap valid setelah sertifikat kedaluwarsa", "Tidak perlu", "Hanya untuk rilis besar"] },
            { label: "Kunci diduga bocor", terima: ["Cabut sertifikat, terbitkan ulang, beri tahu pelanggan"], opsi: ["Cabut sertifikat, terbitkan ulang, beri tahu pelanggan", "Diamkan agar tidak panik", "Terus pakai sampai kedaluwarsa"] },
          ],
          "Timestamp: {0}. Kunci bocor: {1}.",
          ["Timestamp membuktikan penandatanganan saat sertifikat masih berlaku.", "Pencabutan cepat membatasi penyalahgunaan kunci bocor."],
          "Timestamp dan prosedur pencabutan melengkapi code signing yang bertanggung jawab.",
          "Kebijakan code signing tercatat."
        ),
      ],
      "Code signing membuktikan penerbit dan integritas artefak. Kunci dilindungi HSM/layanan terkelola, penandatanganan lewat CI, timestamp, dan pencabutan cepat bila bocor.",
      ["Tanda tangan = identitas + integritas", "Kunci di HSM, akses teraudit", "Bocor berarti cabut segera"]
    ),
    // CI Hardening
    sesi(
      "CI hardening: pipeline adalah target",
      "Pipeline CI perusahaan menjalankan kode dari pull request eksternal dengan secret produksi tersedia dan runner bersama yang tidak dibersihkan antar job.",
      "Kamu bisa menangani CI Hardening pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: CI Hardening",
          "Tandai kelemahan keamanan pipeline CI ini.",
          ["Keadaan", "Keterangan"],
          [
            ["Secret produksi tersedia untuk job dari PR eksternal", "kode asing membaca secret"],
            ["Runner bersama tidak dibersihkan antar job", "sisa job sebelumnya"],
            ["Action pihak ketiga memakai tag bergerak tanpa pin hash", "kode bisa berubah diam-diam"],
            ["Izin token CI seminimal tugas job", "praktik benar"],
            ["Semua job memakai kredensial cloud admin", "hak berlebih di pipeline"],
          ],
          [0, 1, 2, 4],
          ["Pipeline memegang kunci produksi; ia target bernilai tinggi.", "Kode tak tepercaya tidak boleh menyentuh secret."],
          "Secret untuk PR eksternal, runner kotor, action tak terpin, dan kredensial admin membuat CI jalan masuk ke produksi.",
          "Kelemahan CI terpetakan."
        ),
        pilih(
          "Keputusan: CI Hardening",
          "Perbaikan CI yang benar apa?",
          [
            ["Secret hanya untuk job tepercaya, runner efemeral bersih, action dipin hash, token seminimal hak, kredensial cloud jangka pendek OIDC", true, "Benar. Pipeline diperlakukan sebagai sistem produksi."],
            ["Matikan CI dan build manual di laptop", false, "Belum tepat. Itu menukar risiko pipeline dengan risiko laptop."],
            ["Percaya semua PR karena repositori publik itu terbuka", false, "Belum tepat. Keterbukaan kode bukan kepercayaan menjalankan kode."],
          ],
          ["Kode asing dan secret produksi tidak pernah bertemu.", "OIDC memberi kredensial cloud jangka pendek tanpa secret tersimpan."],
          "Pemisahan kepercayaan, runner efemeral, pin hash, dan OIDC memperkeras CI.",
          "Rencana CI hardening disetujui."
        ),
        isi(
          "Tantangan: terapkan CI Hardening",
          "Isi kebijakan pipeline perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Deploy produksi dari CI", terima: ["Persetujuan lingkungan dan artefak terverifikasi provenance"], opsi: ["Persetujuan lingkungan dan artefak terverifikasi provenance", "Otomatis dari branch apa pun", "Manual unggah dari laptop"] },
            { label: "Log pipeline", terima: ["Tidak mencetak secret, akses log terbatas"], opsi: ["Tidak mencetak secret, akses log terbatas", "Secret dicetak untuk debug", "Log terbuka untuk semua"] },
          ],
          "Deploy: {0}. Log: {1}.",
          ["Gerbang deploy dan log bersih menjaga pipeline.", "Secret di log adalah secret bocor."],
          "Persetujuan deploy dan log tanpa secret melengkapi CI hardening.",
          "Kebijakan CI tercatat."
        ),
      ],
      "CI adalah sistem produksi: secret hanya untuk job tepercaya, runner efemeral, action dipin hash, token minimal, kredensial OIDC jangka pendek.",
      ["Pipeline memegang kunci produksi", "Kode asing tidak menyentuh secret", "Pin action dengan hash"]
    ),
    // Provenance
    sesi(
      "Provenance: bukti asal artefak",
      "Artefak yang berjalan di produksi tidak bisa ditelusuri ke commit, pipeline, dan dependensi mana ia dibangun. Saat insiden, tim tidak tahu apakah artefak itu yang sah.",
      "Kamu bisa menangani Provenance pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Provenance",
          "Tandai pertanyaan yang dijawab provenance artefak.",
          ["Pertanyaan", "Keterangan"],
          [
            ["Dibangun dari commit kode yang mana", "sumber"],
            ["Pipeline dan langkah build apa yang menghasilkan", "proses"],
            ["Dependensi apa saja yang masuk", "bahan"],
            ["Siapa yang menyetujui rilisnya", "otorisasi"],
            ["Berapa harga jual produknya", "bukan provenance"],
          ],
          [0, 1, 2, 3],
          ["Provenance adalah silsilah artefak.", "Sumber, proses, bahan, dan persetujuan tercatat dan tertandatangani."],
          "Provenance menjawab asal-usul artefak secara bisa diverifikasi, bukan berdasarkan ingatan.",
          "Isi provenance terpetakan."
        ),
        pilih(
          "Keputusan: Provenance",
          "Kenapa provenance harus ditandatangani dan diverifikasi, bukan sekadar dicatat?",
          [
            ["Catatan tanpa tanda tangan bisa dipalsukan; verifikasi saat deploy memastikan artefak sesuai silsilahnya", true, "Benar. Bukti harus tidak bisa dipalsukan dan benar-benar diperiksa."],
            ["Catatan di wiki sudah cukup sebagai bukti", false, "Belum tepat. Wiki bisa diubah siapa pun yang punya akses."],
            ["Provenance hanya untuk perusahaan besar", false, "Belum tepat. Artefak palsu mengancam perusahaan ukuran apa pun."],
          ],
          ["Bukti yang bisa dipalsukan bukan bukti.", "Verifikasi di gerbang deploy menutup lingkaran."],
          "Provenance tertandatangani dan terverifikasi membuat artefak palsu tertolak.",
          "Keputusan provenance tertandatangani disetujui."
        ),
        isi(
          "Tantangan: terapkan Provenance",
          "Isi keputusan provenance perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Artefak tanpa provenance valid", terima: ["Ditolak deploy ke produksi"], opsi: ["Ditolak deploy ke produksi", "Boleh deploy bila mendesak tanpa catatan", "Deploy dulu, provenance menyusul"] },
            { label: "Catatan provenance", terima: ["Disimpan bersama artefak dan bisa diaudit"], opsi: ["Disimpan bersama artefak dan bisa diaudit", "Dihapus setelah deploy", "Hanya di ingatan pengembang rilis"] },
          ],
          "Tanpa provenance: {0}. Catatan: {1}.",
          ["Gerbang deploy menegakkan silsilah artefak.", "Audit membutuhkan catatan yang bertahan."],
          "Penolakan tanpa provenance dan penyimpanan teraudit menjaga silsilah artefak.",
          "Kebijakan provenance tercatat."
        ),
      ],
      "Provenance adalah silsilah artefak yang tertandatangani: sumber, proses, bahan, persetujuan. Verifikasi saat deploy menolak artefak yang tidak jelas asalnya.",
      ["Silsilah artefak yang bisa diverifikasi", "Tanda tangan mencegah pemalsuan", "Tanpa provenance valid, tolak deploy"]
    ),
    // Vendor Risk
    sesi(
      "Vendor risk: keamanan pihak ketiga",
      "Perusahaan memakai vendor SaaS untuk data pelanggan dan vendor perangkat lunak yang agennya jalan di semua server. Keamanan keduanya belum pernah dinilai.",
      "Kamu bisa menangani Vendor Risk pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Vendor Risk",
          "Tandai risiko pihak ketiga pada situasi ini.",
          ["Fakta", "Keterangan"],
          [
            ["Vendor SaaS menyimpan data pelanggan", "data di tangan orang lain"],
            ["Agen vendor jalan berhak tinggi di semua server", "akses istimewa eksternal"],
            ["Tidak ada klausul keamanan dan notifikasi insiden di kontrak", "tanpa kewajiban"],
            ["Vendor punya sertifikasi dan laporan audit terbaru", "bukti positif"],
            ["Tidak ada rencana keluar dari vendor", "ketergantungan terkunci"],
          ],
          [0, 1, 2, 4],
          ["Keamananmu sekuat vendor terlemah yang memegang datamu.", "Agen berhak tinggi adalah pintu vendor ke servermu."],
          "Data pelanggan di SaaS dan agen istimewa di server tanpa penilaian dan klausul adalah risiko pihak ketiga nyata.",
          "Risiko vendor terpetakan."
        ),
        pilih(
          "Keputusan: Vendor Risk",
          "Penilaian vendor yang sebanding risikonya apa?",
          [
            ["Nilai berdasarkan sensitivitas data dan aksesnya: bukti keamanan, klausul notifikasi insiden, hak audit, rencana keluar", true, "Benar. Kedalaman penilaian mengikuti besarnya risiko."],
            ["Semua vendor cukup ditanya lewat email apakah mereka aman", false, "Belum tepat. Jawaban vendor bukan bukti."],
            ["Vendor besar pasti aman, tidak perlu dinilai", false, "Belum tepat. Vendor besar juga pernah menjadi jalur serangan massal."],
          ],
          ["Risiko menentukan kedalaman penilaian.", "Bukti audit mengalahkan janji pemasaran."],
          "Penilaian berjenjang risiko dengan klausul dan rencana keluar mengelola vendor secara nyata.",
          "Kerangka vendor risk disetujui."
        ),
        isi(
          "Tantangan: terapkan Vendor Risk",
          "Isi keputusan pengelolaan vendor perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Akses vendor ke sistem", terima: ["Seminimal perlu, terpantau, dicabut saat kontrak berakhir"], opsi: ["Seminimal perlu, terpantau, dicabut saat kontrak berakhir", "Admin permanen agar vendor mudah membantu", "Berbagi akun admin perusahaan"] },
            { label: "Insiden di vendor", terima: ["Klausul notifikasi cepat dan kerja sama investigasi"], opsi: ["Klausul notifikasi cepat dan kerja sama investigasi", "Vendor boleh memberi tahu kapan pun", "Tidak diatur di kontrak"] },
          ],
          "Akses vendor: {0}. Insiden vendor: {1}.",
          ["Akses vendor adalah aksesmu juga.", "Kecepatan notifikasi vendor menentukan kecepatan responsmu."],
          "Akses minimal terpantau dan klausul notifikasi menjaga risiko vendor terkendali.",
          "Kebijakan vendor risk tercatat."
        ),
      ],
      "Vendor risk dinilai berjenjang menurut sensitivitas data dan akses: bukti keamanan, klausul notifikasi insiden, akses minimal terpantau, dan rencana keluar.",
      ["Seaman vendor terlemah pemegang datamu", "Bukti audit mengalahkan janji", "Akses vendor minimal dan terpantau"]
    ),
  ],
}
