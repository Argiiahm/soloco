import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 27-28 (16 lesson).
   Contoh serangan hanya di lab milik sendiri untuk diperbaiki. */

export const PRACTICE_CYBER_N: Record<number, PracticeSession[]> = {
  27: [
    // Shift left
    sesi(
      "Keamanan di awal, bukan di gerbang rilis",
      "Perusahaan fintech di Jakarta selalu menemukan celah besar seminggu sebelum rilis, saat perbaikan paling mahal. Kamu memindahkan pemeriksaan ke awal siklus.",
      "Kamu bisa menempatkan kontrol keamanan sedini mungkin di pengembangan.",
      [
        urut(
          "Peta shift left satu fitur",
          "Susun pemeriksaan keamanan sejak desain sampai rilis fitur transfer.",
          [
            "Threat modeling singkat saat desain: data, aktor, penyalahgunaan",
            "Pemindaian secret dan SAST di editor dan pull request",
            "Review keamanan PR oleh rekan dengan checklist",
            "DAST dan uji otorisasi di staging",
            "Pemantauan dan alert sesudah rilis",
          ],
          ["Semakin awal cacat ditemukan, semakin murah perbaikannya.", "Threat modeling, SAST di PR, review, DAST staging, pantau rilis."],
          "Shift left memindahkan penemuan cacat ke saat penulis masih memegang konteks.",
          "Celah fitur transfer ditemukan di desain, bukan di gerbang rilis."
        ),
        tandai(
          "Tandai praktik shift left",
          "Tandai praktik yang benar-benar menggeser keamanan ke awal.",
          ["Praktik", "Keterangan"],
          [
            ["Threat modeling di desain fitur", "awal"],
            ["Audit besar setahun sekali sebelum rilis", "akhir"],
            ["SAST sebagai gerbang pull request", "awal"],
            ["Pentest hanya setelah insiden", "reaktif"],
            ["Template aman dan library internal untuk auth", "awal"],
          ],
          [0, 2, 4],
          ["Desain, PR, dan template aman adalah awal siklus.", "Threat modeling, SAST PR, template aman adalah shift left."],
          "Jalan aman yang mudah dipakai developer mengalahkan larangan di akhir.",
          "Praktik shift left dipilih untuk tim."
        ),
        pilih(
          "Tantangan: kecepatan vs keamanan",
          "Tim produk khawatir shift left memperlambat rilis. Jawaban berbasis bukti?",
          [
            ["Cacat yang ditemukan awal jauh lebih murah dan cepat diperbaiki daripada temuan gerbang rilis", true, "Benar. Shift left mengurangi pengerjaan ulang besar di akhir."],
            ["Keamanan memang harus memperlambat", false, "Tujuannya justru aliran yang aman dan cepat."],
            ["Lewati keamanan untuk fitur kecil", false, "Fitur kecil tetap bisa membuka data besar."],
          ],
          ["Bandingkan biaya perbaikan di desain vs di rilis.", "Awal lebih murah dan lebih cepat secara total."],
          "Shift left adalah strategi kecepatan jangka panjang, bukan rem.",
          "Kesepakatan shift left dengan produk tercapai."
        ),
      ],
      "Threat modeling, SAST di PR, template aman: keamanan sejak awal.",
      ["Cacat awal murah diperbaiki", "Jalan aman mudah dipakai", "Bukan audit di gerbang rilis"]
    ),
    // CI/CD security
    sesi(
      "Pipeline adalah target bernilai tinggi",
      "Pipeline CI/CD perusahaan bisa diakses semua developer dengan token berhak luas, dan action pihak ketiga dirujuk dengan tag yang bisa berubah. Menguasai pipeline berarti menyisipkan kode ke semua rilis. Kamu mengeraskannya.",
      "Kamu bisa mengamankan identitas runner, hak token, dan pinning action.",
      [
        tandai(
          "Tandai kelemahan pipeline",
          "Tandai konfigurasi pipeline yang berbahaya.",
          ["Konfigurasi", "Keterangan"],
          [
            ["Token CI berhak admin ke production untuk semua job", "hak berlebihan"],
            ["Action pihak ketiga dirujuk tag v1 yang bisa dipindah", "tidak terkunci"],
            ["Secret production tersedia di PR dari fork", "bocor ke asing"],
            ["Runner ephemeral sekali pakai per job", "aman"],
            ["Branch main bisa di-push langsung tanpa review", "tanpa gerbang"],
          ],
          [0, 1, 2, 4],
          ["Hak luas, tag bergerak, secret ke fork, push langsung.", "Empat konfigurasi itu membuka pipeline."],
          "Pipeline adalah jalur ke production; jaga seperti production.",
          "Kelemahan pipeline didaftarkan untuk dikeraskan."
        ),
        isi(
          "Kebijakan pipeline aman",
          "Isi kebijakan CI/CD perusahaan.",
          [
            { label: "Action pihak ketiga dikunci dengan", terima: ["commit sha", "sha persis", "digest"], opsi: ["Commit SHA persis", "Tag latest", "Nama branch main"] },
            { label: "Token job diberi hak", terima: ["sekecil tugas", "minimal per job", "least privilege"], opsi: ["Sekecil tugas job itu", "Admin penuh", "Sama untuk semua job"] },
          ],
          "Action dikunci {0}; token job {1} dan berumur pendek.",
          ["Tag bisa dipindah; hak token harus sempit.", "Commit SHA dan hak sekecil tugas."],
          "Identitas runner dan hak token menentukan dampak pipeline yang dikuasai.",
          "Kebijakan pipeline diterbitkan."
        ),
        urut(
          "Tantangan: lindungi branch rilis",
          "Susun perlindungan branch main dan rilis.",
          [
            "Wajibkan pull request dan review untuk masuk main",
            "Wajibkan pemeriksaan CI dan keamanan hijau sebelum merge",
            "Larangan push langsung dan force push ke main",
            "Rilis production hanya dari tag terverifikasi dengan persetujuan",
            "Catat siapa menyetujui dan artefak apa yang dirilis",
          ],
          ["Review, pemeriksaan hijau, tanpa push langsung, rilis terverifikasi.", "PR dan review, CI hijau, larang push langsung, rilis bertag disetujui, catat."],
          "Perlindungan branch adalah gerbang manusia dan mesin sebelum production.",
          "Branch main dan rilis terlindungi."
        ),
      ],
      "Pipeline dijaga seperti production: hak sempit, action terkunci, branch terlindungi.",
      ["Token per job minimal", "Pinning SHA action", "Secret tidak ke fork"]
    ),
    // SAST DevSecOps
    sesi(
      "SAST sebagai gerbang pull request",
      "Tim memasang SAST di pipeline tetapi semua temuan hanya peringatan yang diabaikan. Celah injection lolos ke production. Kamu menjadikannya gerbang yang dipercaya.",
      "Kamu bisa mengoperasikan SAST sebagai gerbang PR yang efektif.",
      [
        isi(
          "Aturan gerbang SAST",
          "Isi aturan gerbang SAST untuk pull request.",
          [
            { label: "PR diblokir bila ada temuan baru tingkat", terima: ["kritis", "tinggi dan kritis", "high"], opsi: ["Kritis dan tinggi yang baru", "Semua temuan lama", "Tidak pernah diblokir"] },
            { label: "Temuan yang dianggap salah positif ditangani dengan", terima: ["peninjauan dan catatan", "ditinjau dan dicatat", "suppression tercatat"], opsi: ["Peninjauan dan catatan alasan", "Dihapus diam-diam", "Matikan aturan"] },
          ],
          "Gerbang memblokir temuan baru {0}; salah positif lewat {1}.",
          ["Fokus temuan baru yang serius agar gerbang dipercaya.", "Kritis-tinggi baru dan suppression tercatat."],
          "Gerbang yang berisik diabaikan; gerbang yang fokus ditaati.",
          "Aturan gerbang SAST disepakati."
        ),
        tandai(
          "Tandai temuan SAST yang memblokir",
          "Tandai temuan baru di PR yang harus memblokir merge.",
          ["Temuan", "Keterangan"],
          [
            ["Query digabung input di endpoint baru", "injection baru"],
            ["Komentar kode kurang rapi", "gaya"],
            ["Secret tertanam di konfigurasi baru", "kredensial"],
            ["Nama fungsi terlalu panjang", "gaya"],
            ["innerHTML dari data pengguna di halaman baru", "XSS baru"],
          ],
          [0, 2, 4],
          ["Injection, secret, XSS baru adalah pemblokir.", "Tiga temuan keamanan nyata memblokir merge."],
          "SAST menangkap injection, XSS, kriptografi lemah, dan secret saat konteks masih segar.",
          "PR berbahaya terblokir sebelum merge."
        ),
        pilih(
          "Tantangan: SAST tidak menemukan otorisasi hilang",
          "Endpoint baru tanpa cek kepemilikan lolos SAST. Kesimpulannya?",
          [
            ["SAST memeriksa pola kode; cacat logika otorisasi butuh review dan uji matriks identitas", true, "Benar. Alat dan manusia melihat kelas cacat berbeda."],
            ["SAST tidak berguna, matikan", false, "SAST menangkap kelas cacat lain dengan baik."],
            ["Tambah aturan sampai semua tertangkap", false, "Logika bisnis tidak bisa sepenuhnya jadi pola."],
          ],
          ["Pola kode vs logika bisnis.", "Review dan uji identitas melengkapi SAST."],
          "DevSecOps adalah kombinasi alat dan praktik manusia.",
          "Kombinasi SAST, review, dan uji identitas ditetapkan."
        ),
      ],
      "SAST gerbang PR untuk temuan baru kritis, dilengkapi review manusia.",
      ["Gerbang fokus dan dipercaya", "Suppression tercatat", "Logika butuh manusia"]
    ),
    // DAST
    sesi(
      "Menguji aplikasi yang berjalan",
      "Staging aplikasi belanja perusahaan siap diuji dari luar seperti penyerang. Kamu menjalankan DAST dan memilah hasilnya.",
      "Kamu bisa menjalankan DAST dengan aman dan menindaklanjuti temuannya.",
      [
        urut(
          "Jalankan DAST dengan aman",
          "Susun pelaksanaan DAST terhadap staging.",
          [
            "Pastikan target staging dan izin pengujian tertulis",
            "Siapkan akun uji berbagai peran dan data uji",
            "Jalankan pemindaian terautentikasi terhadap staging",
            "Verifikasi temuan manual untuk menyingkirkan salah positif",
            "Perbaiki, pindai ulang, dan jadikan regresi berkala",
          ],
          ["Izin dan staging dulu, verifikasi temuan, lalu regresi.", "Izin staging, akun uji, pindai terautentikasi, verifikasi manual, perbaiki dan ulangi."],
          "DAST menguji perilaku runtime dan konfigurasi yang tidak terlihat dari kode.",
          "DAST berjalan aman di staging dengan temuan terverifikasi."
        ),
        tandai(
          "Tandai temuan khas DAST",
          "Tandai temuan yang khas ditemukan DAST, bukan SAST.",
          ["Temuan", "Keterangan"],
          [
            ["Header keamanan hilang di respons", "konfigurasi runtime"],
            ["Cookie sesi tanpa HttpOnly", "perilaku server"],
            ["Variabel tidak terpakai di kode", "pola kode"],
            ["Halaman error membocorkan versi server", "runtime"],
            ["Nama fungsi tidak konsisten", "gaya kode"],
          ],
          [0, 1, 3],
          ["Header, cookie, dan error runtime terlihat dari luar.", "Tiga temuan runtime adalah wilayah DAST."],
          "DAST melihat aplikasi sebagaimana penyerang melihatnya.",
          "Temuan runtime masuk daftar perbaikan."
        ),
        pilih(
          "Tantangan: DAST ke production",
          "Kenapa DAST agresif tidak dijalankan langsung ke production?",
          [
            ["Request cacat bisa merusak data dan mengganggu pengguna; staging yang setara adalah tempatnya", true, "Benar. Pengujian aktif butuh lingkungan aman yang setara."],
            ["DAST tidak bekerja di production", false, "Bekerja, tetapi risikonya tidak sepadan."],
            ["Production selalu aman", false, "Justru production yang paling perlu bukti keamanan."],
          ],
          ["Risiko pengujian aktif terhadap data nyata.", "Staging setara untuk DAST agresif."],
          "Uji seperti penyerang, di tempat yang aman untuk diserang.",
          "Kebijakan target DAST ditetapkan."
        ),
      ],
      "DAST terautentikasi di staging, temuan diverifikasi manual.",
      ["Izin dan staging", "Akun uji berbagai peran", "Verifikasi salah positif"]
    ),
    // SCA
    sesi(
      "CVE besar diumumkan, kita kena?",
      "CVE kritis diumumkan di library populer. Manajemen bertanya apakah aplikasi perusahaan memakainya. Tanpa inventaris dependensi, tidak ada yang bisa menjawab. Kamu memasang SCA.",
      "Kamu bisa menginventarisasi dependensi dan menjawab paparan CVE dengan cepat.",
      [
        urut(
          "Jawab paparan CVE dengan SCA",
          "Susun jawaban cepat saat CVE kritis diumumkan.",
          [
            "Cari library dan versi rentan di inventaris SCA semua aplikasi",
            "Tentukan aplikasi mana yang benar-benar menjalankan versi rentan",
            "Nilai paparan: terhubung internet atau internal saja",
            "Perbarui ke versi tertambal dan rilis ulang yang terpapar",
            "Laporkan status ke manajemen dengan bukti inventaris",
          ],
          ["Inventaris menjawab di mana, paparan menjawab seberapa mendesak.", "Cari di SCA, tentukan yang menjalankan, nilai paparan, perbarui, laporkan."],
          "SCA menjawab pertanyaan saat CVE besar diumumkan: kita kena di mana.",
          "Paparan CVE terjawab dalam hitungan jam."
        ),
        tandai(
          "Tandai yang dicatat SCA",
          "Tandai informasi dependensi yang harus dicatat SCA.",
          ["Informasi", "Keterangan"],
          [
            ["Nama dan versi persis tiap dependensi transitif", "inventaris"],
            ["CVE yang mengenai versi itu", "kerentanan"],
            ["Warna logo library", "tidak relevan"],
            ["Lisensi dependensi", "kepatuhan"],
            ["Apakah versi tertambal tersedia", "tindakan"],
          ],
          [0, 1, 3, 4],
          ["Versi, CVE, lisensi, dan tambal adalah catatan SCA.", "Empat informasi itu membuat inventaris bisa ditindaklanjuti."],
          "Sebagian besar kode aplikasi modern adalah dependensi pihak ketiga.",
          "Inventaris SCA lengkap dan terawat."
        ),
        isi(
          "Tantangan: gerbang SCA",
          "Isi gerbang SCA di pipeline.",
          [
            { label: "Dependensi baru dengan CVE kritis tertambal", terima: ["diblokir", "ditolak", "memblokir merge"], opsi: ["Diblokir masuk", "Dibiarkan", "Dicatat saja selamanya"] },
            { label: "Pembaruan dependensi rutin dilakukan", terima: ["berkala otomatis dengan pengujian", "berkala otomatis teruji", "terjadwal teruji", "otomatis dengan pengujian"], opsi: ["Berkala otomatis dengan pengujian", "Tidak pernah", "Manual setahun sekali"] },
          ],
          "CVE kritis tertambal {0}; pembaruan {1} agar utang tidak menumpuk.",
          ["Cegah yang baru, bakar yang lama berkala.", "Diblokir dan berkala otomatis teruji."],
          "SCA sebagai gerbang mencegah utang kerentanan baru.",
          "Gerbang SCA aktif di pipeline."
        ),
      ],
      "Inventaris dependensi menjawab paparan CVE dengan cepat.",
      ["Versi transitif tercatat", "Gerbang CVE kritis", "Pembaruan berkala teruji"]
    ),
    // Secret scanning
    sesi(
      "Kunci yang bocor ke repo",
      "Secret scanning menemukan API key pembayaran di riwayat repo dan di log CI. Key itu masih aktif. Kamu menanganinya sebagai insiden.",
      "Kamu bisa menjalankan secret scanning berlapis dan menangani temuan valid.",
      [
        urut(
          "Tangani secret valid yang ditemukan",
          "Susun penanganan API key aktif yang bocor ke repo dan log.",
          [
            "Rotasi dan cabut key bocor sekarang, anggap terbakar",
            "Periksa log pemakaian key untuk penyalahgunaan",
            "Hapus secret dari kode dan log, pindahkan ke secret manager",
            "Pasang pemindaian pre-commit, CI, dan seluruh riwayat",
            "Samarkan secret di log pipeline agar tidak bocor lagi",
          ],
          ["Temuan valid adalah insiden: rotasi dulu.", "Rotasi, cek pemakaian, bersihkan dan pindahkan, pindai berlapis, samarkan log."],
          "Menghapus baris tidak menarik kembali secret yang sudah tersebar.",
          "Key bocor mati dan pemindaian berlapis aktif."
        ),
        tandai(
          "Tandai tempat secret scanning bekerja",
          "Tandai titik pemindaian secret yang efektif.",
          ["Titik", "Keterangan"],
          [
            ["Pre-commit di mesin developer", "mencegah masuk"],
            ["CI pada pull request", "menangkap sebelum merge"],
            ["Seluruh riwayat repo berkala", "menemukan kebocoran lama"],
            ["Hanya file README", "tidak cukup"],
            ["Artefak build dan log pipeline", "tempat bocor lain"],
          ],
          [0, 1, 2, 4],
          ["Cegah, tangkap, temukan lama, periksa artefak dan log.", "Empat titik itu menutup jalur bocor secret."],
          "Secret scanning berlapis: mencegah, menangkap, dan menemukan yang lama.",
          "Pemindaian secret menutup empat titik."
        ),
        term(
          "Tantangan: pindai repo lab",
          "Di terminal lab, jalankan gitleaks detect pada repo aplikasi untuk memeriksa riwayatnya.",
          "Repo lab: ./aplikasi\nTujuan: temukan secret di seluruh riwayat commit.",
          ["gitleaks\\s+detect"],
          ["gitleaks detect memindai riwayat git.", "gitleaks detect --source ./aplikasi"],
          "Riwayat menyimpan secret lama walau file saat ini bersih.",
          "Pemindaian menemukan secret lama yang sudah dirotasi.",
          [["grep -r password", "grep melewatkan riwayat dan pola kredensial lain; pakai pemindai secret."]]
        ),
      ],
      "Secret valid dirotasi, pemindaian berlapis mencegah terulang.",
      ["Temuan valid = insiden", "Pre-commit, CI, riwayat", "Samarkan log pipeline"]
    ),
    // SBOM
    sesi(
      "Daftar bahan perangkat lunak",
      "Pelanggan enterprise meminta SBOM aplikasi perusahaan sebelum kontrak. Tim belum punya daftar komponen yang rapi. Kamu membuatnya dari pipeline.",
      "Kamu bisa menghasilkan dan memakai SBOM untuk respons kerentanan.",
      [
        isi(
          "Keputusan SBOM",
          "Isi kebijakan SBOM perusahaan.",
          [
            { label: "SBOM dihasilkan setiap", terima: ["rilis", "build rilis", "artefak rilis"], opsi: ["Rilis artefak", "Setahun sekali manual", "Saat diminta saja"] },
            { label: "Format standar SBOM yang dipakai", terima: ["cyclonedx", "spdx"], opsi: ["CycloneDX atau SPDX", "Dokumen bebas", "Tangkapan layar"] },
          ],
          "SBOM dibuat tiap {0} dalam format {1} dan disimpan bersama artefak.",
          ["SBOM harus mengikuti artefak persis yang dirilis.", "Tiap rilis, CycloneDX atau SPDX."],
          "Tanpa daftar bahan, kita tidak tahu apa yang kita jalankan.",
          "SBOM menyertai setiap rilis."
        ),
        tandai(
          "Tandai isi SBOM yang berguna",
          "Tandai informasi komponen yang harus ada di SBOM.",
          ["Informasi", "Keterangan"],
          [
            ["Nama dan versi komponen", "identitas"],
            ["Asal dan pemasok komponen", "provenance"],
            ["Hash komponen", "integritas"],
            ["Warna antarmuka komponen", "tidak relevan"],
            ["Lisensi komponen", "kepatuhan"],
          ],
          [0, 1, 2, 4],
          ["Identitas, asal, hash, lisensi membuat SBOM bisa ditindaklanjuti.", "Empat informasi itu inti daftar bahan."],
          "SBOM adalah fondasi respons kerentanan rantai pasok.",
          "Isi SBOM memenuhi kebutuhan pelanggan dan keamanan."
        ),
        urut(
          "Tantangan: pakai SBOM saat CVE",
          "Susun pemakaian SBOM saat CVE baru diumumkan.",
          [
            "Cari komponen rentan di SBOM semua rilis yang berjalan",
            "Tentukan pelanggan dan lingkungan yang menjalankan rilis itu",
            "Perbarui komponen, rilis ulang, hasilkan SBOM baru",
            "Beri tahu pelanggan terdampak dengan versi perbaikan",
            "Arsipkan SBOM lama untuk audit",
          ],
          ["SBOM menjawab rilis mana yang mengandung komponen rentan.", "Cari di SBOM, tentukan terdampak, perbarui dan rilis, beri tahu, arsipkan."],
          "SBOM mengubah pertanyaan panik menjadi pencarian daftar.",
          "Respons CVE berbasis SBOM berjalan rapi."
        ),
      ],
      "SBOM tiap rilis dalam format standar, dipakai saat CVE.",
      ["Daftar bahan artefak persis", "CycloneDX atau SPDX", "Arsip untuk audit"]
    ),
    // Policy as code
    sesi(
      "Kebijakan yang ditegakkan mesin",
      "Kebijakan keamanan perusahaan berupa dokumen yang dibaca sesekali; bucket publik dan image tanpa tanda tangan tetap lolos. Kamu mengubahnya jadi policy as code.",
      "Kamu bisa menulis kebijakan sebagai kode yang ditegakkan otomatis.",
      [
        tandai(
          "Tandai kebijakan yang cocok jadi kode",
          "Tandai aturan yang bisa ditegakkan otomatis sebagai policy as code.",
          ["Aturan", "Keterangan"],
          [
            ["Bucket publik dilarang", "terukur mesin"],
            ["Image tanpa tanda tangan ditolak cluster", "terukur mesin"],
            ["Developer harus berhati-hati", "tidak terukur"],
            ["Namespace wajib network policy", "terukur mesin"],
            ["Kode harus elegan", "selera"],
          ],
          [0, 1, 3],
          ["Aturan terukur bisa ditegakkan mesin.", "Bucket publik, tanda tangan image, network policy adalah policy as code."],
          "Kebijakan berhenti menjadi dokumen dan menjadi gerbang otomatis.",
          "Tiga aturan menjadi policy as code."
        ),
        kode(
          "Policy tolak bucket publik",
          "Tulis policy lab gaya Rego: tolak pembuatan bucket dengan acl public-read.",
          "Rego (OPA)",
          "package keamanan\n\n# belum ada aturan",
          [
            ["Aturan deny", "deny"],
            ["Memeriksa acl public", "public-read|public"],
            ["Pesan penolakan jelas", "bucket publik|dilarang"],
          ],
          "package keamanan\n\ndeny contains msg if {\n  input.resource.type == \"aws_s3_bucket\"\n  input.resource.acl == \"public-read\"\n  msg := \"bucket publik dilarang\"\n}",
          ["deny bila bucket ber-acl publik, dengan pesan jelas.", "deny contains msg if acl public-read."],
          "Policy as code ter-versioning, ter-review, dan ditegakkan konsisten.",
          "Bucket publik ditolak pipeline sebelum diterapkan."
        ),
        urut(
          "Tantangan: terapkan policy tanpa kekacauan",
          "Susun penerapan policy as code di organisasi.",
          [
            "Mulai mode audit: laporkan pelanggaran tanpa memblokir",
            "Perbaiki pelanggaran yang ada dengan pemilik dan tenggat",
            "Aktifkan pemblokiran untuk aturan kritis lebih dulu",
            "Sediakan jalur pengecualian tercatat bertenggat",
            "Review policy berkala seperti kode lainnya",
          ],
          ["Audit dulu, perbaiki, baru blokir yang kritis.", "Mode audit, perbaiki pelanggaran, blokir kritis, pengecualian tercatat, review berkala."],
          "Policy yang langsung memblokir semua akan dilawan; bertahap ia ditaati.",
          "Policy as code ditegakkan tanpa menghentikan tim."
        ),
      ],
      "Kebijakan terukur ditulis sebagai kode dan ditegakkan otomatis.",
      ["Aturan terukur jadi gerbang", "Mulai mode audit", "Pengecualian tercatat"]
    ),
  ],
  28: [
    // Segmentasi
    sesi(
      "Jaringan datar yang menyebarkan kompromi",
      "Kantor perusahaan di Bekasi satu jaringan datar: laptop karyawan, server aplikasi, dan database saling bisa menghubungi. Satu laptop terinfeksi bisa menjangkau semuanya. Kamu merancang segmentasi.",
      "Kamu bisa membagi jaringan menjadi zona dengan batas terkendali.",
      [
        isi(
          "Rancang zona jaringan",
          "Isi penempatan zona untuk kantor perusahaan.",
          [
            { label: "Database tinggal di zona", terima: ["internal terlindungi", "database", "zona data"], opsi: ["Internal terlindungi, hanya aplikasi yang masuk", "Sama dengan Wi-Fi tamu", "DMZ publik"] },
            { label: "Wi-Fi tamu boleh mengakses", terima: ["internet saja", "hanya internet"], opsi: ["Internet saja", "Server berkas internal", "Database"] },
          ],
          "Database di zona {0}; tamu hanya {1}.",
          ["Zona mengikuti sensitivitas dan kebutuhan akses.", "Internal terlindungi dan internet saja untuk tamu."],
          "Segmentasi membuat kompromi satu zona tidak otomatis menyebar.",
          "Rancangan zona disepakati."
        ),
        tandai(
          "Tandai aliran antar zona yang sah",
          "Tandai aliran yang boleh dibuka antar zona kantor.",
          ["Aliran", "Keterangan"],
          [
            ["Aplikasi web ke database port 5432", "kebutuhan aplikasi"],
            ["Laptop karyawan langsung ke database", "melewati aplikasi"],
            ["Wi-Fi tamu ke server berkas", "tamu ke internal"],
            ["Pengguna ke aplikasi web HTTPS", "akses sah"],
            ["Database ke internet bebas", "egress liar"],
          ],
          [0, 3],
          ["Hanya aliran yang dibutuhkan tugas yang dibuka.", "Web ke database dan pengguna ke web adalah sah."],
          "Lalu lintas antar segmen hanya lewat jalur yang dinyatakan.",
          "Matriks aliran antar zona ditetapkan."
        ),
        pilih(
          "Tantangan: segmentasi vs kerumitan",
          "Tim jaringan khawatir segmentasi membuat troubleshooting sulit. Mitigasinya?",
          [
            ["Dokumentasikan matriks aliran, log penolakan antar zona, dan mulai dari zona paling sensitif", true, "Benar. Segmentasi terdokumentasi lebih mudah ditroubleshoot daripada jaringan datar misterius."],
            ["Batalkan segmentasi", false, "Jaringan datar adalah risiko yang sedang diperbaiki."],
            ["Segmentasi tanpa dokumentasi", false, "Tanpa matriks aliran, troubleshooting memang sulit."],
          ],
          ["Mulai dari yang paling sensitif, dokumentasikan alirannya.", "Matriks aliran dan log penolakan membantu troubleshooting."],
          "Segmentasi bertahap terdokumentasi mengalahkan datar selamanya.",
          "Segmentasi dimulai dari zona data."
        ),
      ],
      "Zona terpisah, aliran antar zona hanya yang dinyatakan.",
      ["Kompromi tidak menyebar bebas", "Matriks aliran terdokumentasi", "Mulai zona sensitif"]
    ),
    // VLAN
    sesi(
      "Memisahkan tamu, karyawan, dan server",
      "Kantor memakai satu switch untuk semua perangkat. Tamu, karyawan, printer, dan server tercampur. Kamu memisahkannya dengan VLAN.",
      "Kamu bisa merancang VLAN dan aturan antar-VLAN-nya.",
      [
        isi(
          "Rancang VLAN kantor",
          "Isi rancangan VLAN untuk kantor perusahaan.",
          [
            { label: "VLAN tamu hanya boleh ke", terima: ["internet", "internet saja"], opsi: ["Internet saja", "VLAN server", "VLAN karyawan"] },
            { label: "Lalu lintas antar VLAN melewati", terima: ["router atau firewall", "firewall", "router"], opsi: ["Router atau firewall berkebijakan", "Langsung antar perangkat", "Wi-Fi"] },
          ],
          "Tamu hanya {0}; antar VLAN lewat {1}.",
          ["VLAN memisah lapis 2; kebijakan di router/firewall.", "Internet saja dan firewall antar VLAN."],
          "VLAN adalah alat segmentasi dasar; kebijakannya tetap harus ditegakkan.",
          "Rancangan VLAN kantor ditetapkan."
        ),
        tandai(
          "Tandai kesalahan VLAN",
          "Tandai konfigurasi VLAN yang berbahaya.",
          ["Konfigurasi", "Keterangan"],
          [
            ["Port tamu di VLAN server karena salah colok", "campur zona"],
            ["VLAN manajemen hanya dari jaringan IT", "aman"],
            ["Semua VLAN boleh saling bicara tanpa firewall", "segmentasi palsu"],
            ["Printer di VLAN sendiri, hanya menerima dari karyawan", "aman"],
            ["Native VLAN membawa lalu lintas pengguna", "risiko lompat VLAN"],
          ],
          [0, 2, 4],
          ["Campur zona, tanpa kebijakan, native VLAN pengguna adalah salah.", "Tiga konfigurasi itu membatalkan pemisahan VLAN."],
          "VLAN tanpa kebijakan antar-VLAN hanya pemisahan nama.",
          "Kesalahan VLAN diperbaiki."
        ),
        pilih(
          "Tantangan: VLAN cukup untuk data sensitif?",
          "Database pembayaran cukup dipisah VLAN saja?",
          [
            ["VLAN membantu, tetapi tetap perlu firewall antar zona, enkripsi, dan otorisasi aplikasi", true, "Benar. VLAN satu lapisan, bukan seluruh pertahanan."],
            ["Cukup, VLAN adalah firewall", false, "VLAN memisah lapis 2; kebijakan dan enkripsi tetap perlu."],
            ["Tidak perlu VLAN sama sekali", false, "Segmentasi tetap fondasi yang berguna."],
          ],
          ["Pertahanan berlapis di atas segmentasi.", "VLAN plus firewall, enkripsi, otorisasi."],
          "Segmentasi adalah fondasi, bukan keseluruhan bangunan.",
          "Zona pembayaran diperkuat berlapis."
        ),
      ],
      "VLAN memisah, firewall antar VLAN menegakkan kebijakan.",
      ["Tamu internet saja", "Antar VLAN berkebijakan", "VLAN bukan firewall"]
    ),
    // IDS
    sesi(
      "Mata yang melihat pemindaian",
      "Perusahaan memasang IDS dan menerima ribuan alert per hari yang tidak ada yang membaca. Serangan asli tenggelam. Kamu menertibkan deteksinya.",
      "Kamu bisa mengoperasikan IDS dengan alert yang bisa ditindaklanjuti.",
      [
        tandai(
          "Tandai alert IDS yang serius",
          "Tandai alert yang harus dieskalasi segera.",
          ["Alert", "Keterangan"],
          [
            ["Pemindaian port dari internet ke server DMZ", "recon wajar dicatat"],
            ["Pola eksploitasi ke server database internal", "serangan ke zona sensitif"],
            ["Satu ping dari monitoring", "rutin"],
            ["Koneksi berkala ke domain C2 dikenal", "kompromi"],
            ["Unduhan besar ke IP asing dari server berkas", "exfiltrasi"],
          ],
          [1, 3, 4],
          ["Eksploitasi internal, C2, dan exfiltrasi adalah eskalasi.", "Tiga alert itu menunjukkan kompromi aktif."],
          "IDS adalah mata: melihat dan memberi tahu, manusia atau sistem lain bertindak.",
          "Alert serius dieskalasi, sisanya dicatat."
        ),
        urut(
          "Tertibkan alert IDS yang berisik",
          "Susun penertiban IDS agar alertnya dipercaya.",
          [
            "Kelompokkan alert dan ukur mana yang paling sering salah positif",
            "Sesuaikan aturan dengan lalu lintas sah perusahaan",
            "Beri tingkat keparahan dan pemilik tindak lanjut tiap kelas alert",
            "Hubungkan alert kritis ke respons otomatis atau tiket insiden",
            "Tinjau aturan berkala dengan data insiden nyata",
          ],
          ["Kurangi derau, beri pemilik, hubungkan ke respons.", "Kelompokkan, sesuaikan aturan, keparahan dan pemilik, respons otomatis, tinjau berkala."],
          "Alert yang tidak dipercaya sama dengan tidak ada IDS.",
          "Alert IDS turun drastis dan yang tersisa ditindaklanjuti."
        ),
        pilih(
          "Tantangan: IDS vs IPS untuk zona database",
          "Untuk melindungi zona database dari eksploitasi dikenal, IDS saja cukup?",
          [
            ["Pertimbangkan IPS inline untuk pola eksploitasi jelas, IDS tetap memantau luas", true, "Benar. Melihat saja tidak menghentikan eksploitasi yang sedang berjalan."],
            ["IDS cukup karena alert pasti dibaca", false, "Alert tengah malam tidak menghentikan serangan."],
            ["Matikan keduanya, firewall cukup", false, "Firewall tidak melihat pola eksploitasi di lalu lintas sah."],
          ],
          ["Melihat vs menghalangi.", "IPS menghalangi pola jelas, IDS memantau."],
          "Pilih deteksi dan pencegahan sesuai risiko zonanya.",
          "Zona database dilindungi IPS dan IDS."
        ),
      ],
      "IDS yang tertib: alert sedikit, serius, dan berpemilik.",
      ["Kurangi salah positif", "Keparahan dan pemilik", "Hubungkan ke respons"]
    ),
    // IPS
    sesi(
      "Pencegahan inline tanpa memutus layanan",
      "IPS perusahaan dalam mode blokir memutus aplikasi sah karena aturan terlalu agresif. Manajemen ingin mematikannya. Kamu menyeimbangkannya.",
      "Kamu bisa mengoperasikan IPS dengan risiko false positive terkendali.",
      [
        urut(
          "Terapkan IPS bertahap",
          "Susun penerapan IPS agar tidak memutus layanan sah.",
          [
            "Jalankan mode deteksi dulu dan kumpulkan pola lalu lintas sah",
            "Aktifkan blokir hanya untuk tanda eksploitasi yang sangat jelas",
            "Uji di segmen berisiko rendah sebelum zona kritis",
            "Siapkan pengecualian cepat untuk aplikasi sah yang terblokir",
            "Tinjau blokir dan salah positif tiap minggu",
          ],
          ["Deteksi dulu, blokir yang jelas, uji bertahap.", "Mode deteksi, blokir tanda jelas, uji segmen rendah, pengecualian cepat, tinjau mingguan."],
          "IPS menghentikan eksploitasi dikenal dengan harga risiko salah blokir.",
          "IPS memblokir eksploitasi tanpa memutus layanan sah."
        ),
        tandai(
          "Tandai pola yang layak diblokir IPS",
          "Tandai pola lalu lintas yang layak diblokir inline.",
          ["Pola", "Keterangan"],
          [
            ["Muatan eksploitasi CVE dikenal ke server rentan", "jelas serangan"],
            ["Unggahan berkas besar karyawan ke penyimpanan perusahaan", "sah mungkin"],
            ["Permintaan ke domain C2 yang terkonfirmasi", "jelas jahat"],
            ["Aplikasi baru memakai port tidak biasa", "perlu ditinjau"],
            ["Serangan brute force login ribuan kali", "jelas serangan"],
          ],
          [0, 2, 4],
          ["Eksploitasi dikenal, C2 terkonfirmasi, brute force adalah blokir jelas.", "Tiga pola itu aman diblokir inline."],
          "Blokir yang jelas, alert yang meragukan.",
          "Aturan blokir IPS difokuskan ke pola jelas."
        ),
        pilih(
          "Tantangan: IPS terenkripsi",
          "Sebagian besar lalu lintas kini TLS. Batasan IPS terhadapnya?",
          [
            ["IPS tidak melihat isi terenkripsi tanpa dekripsi; andalkan metadata, endpoint, dan log aplikasi", true, "Benar. Enkripsi membatasi inspeksi jaringan."],
            ["IPS otomatis membuka semua TLS", false, "Dekripsi butuh pengaturan dan menimbulkan isu privasi."],
            ["TLS membuat IPS tidak berguna sama sekali", false, "Metadata dan pola koneksi tetap terlihat."],
          ],
          ["Isi terenkripsi tidak terbaca di jaringan.", "Metadata, endpoint, dan log aplikasi melengkapi IPS."],
          "Deteksi modern menggabungkan jaringan, endpoint, dan aplikasi.",
          "Strategi deteksi disesuaikan era TLS."
        ),
      ],
      "IPS memblokir pola jelas, bertahap, dengan pengecualian cepat.",
      ["Deteksi sebelum blokir", "Blokir yang jelas saja", "TLS membatasi inspeksi"]
    ),
    // NAC
    sesi(
      "Perangkat asing di port kantor",
      "Siapa pun bisa mencolokkan laptop ke port jaringan kantor dan langsung masuk jaringan internal. Kamu memasang network access control.",
      "Kamu bisa memeriksa identitas dan kesehatan perangkat sebelum masuk jaringan.",
      [
        isi(
          "Kebijakan NAC kantor",
          "Isi kebijakan akses jaringan kantor.",
          [
            { label: "Perangkat perusahaan dikenali lewat", terima: ["sertifikat perangkat", "802.1x", "sertifikat"], opsi: ["Sertifikat perangkat 802.1X", "Alamat MAC saja", "Nama perangkat"] },
            { label: "Perangkat tak dikenal ditempatkan di", terima: ["segmen karantina", "karantina", "vlan tamu"], opsi: ["Segmen karantina terbatas", "Jaringan server", "Jaringan karyawan penuh"] },
          ],
          "Perangkat dikenali {0}; yang asing masuk {1}.",
          ["MAC mudah dipalsu; sertifikat membuktikan perangkat.", "Sertifikat 802.1X dan karantina."],
          "NAC memeriksa identitas dan kesehatan sebelum memberi akses.",
          "Port kantor tidak lagi terbuka untuk siapa pun."
        ),
        tandai(
          "Tandai pemeriksaan kesehatan perangkat",
          "Tandai syarat kesehatan yang wajar diperiksa NAC sebelum akses penuh.",
          ["Syarat", "Keterangan"],
          [
            ["Patch OS tidak tertinggal kritis", "kesehatan"],
            ["Antivirus/EDR aktif", "kesehatan"],
            ["Warna casing laptop", "tidak relevan"],
            ["Disk terenkripsi", "kesehatan"],
            ["Sertifikat perangkat valid", "identitas"],
          ],
          [0, 1, 3, 4],
          ["Patch, EDR, enkripsi, sertifikat adalah syarat nyata.", "Empat syarat itu menentukan akses penuh atau karantina."],
          "Perangkat tidak sehat dikarantina sampai diperbaiki.",
          "Syarat kesehatan NAC ditetapkan."
        ),
        urut(
          "Tantangan: terapkan NAC tanpa kekacauan",
          "Susun penerapan NAC di kantor yang berjalan.",
          [
            "Inventaris perangkat dan port, termasuk printer dan telepon",
            "Jalankan mode pantau: catat perangkat tanpa memblokir",
            "Terbitkan sertifikat perangkat perusahaan",
            "Aktifkan penegakan per lantai dengan karantina yang jelas",
            "Sediakan jalur tamu dan perangkat khusus yang terdokumentasi",
          ],
          ["Inventaris dan pantau dulu, tegakkan bertahap.", "Inventaris, mode pantau, sertifikat, tegakkan per lantai, jalur tamu jelas."],
          "NAC yang mengejutkan pengguna akan dilawan; bertahap ia diterima.",
          "NAC berjalan tanpa memutus pekerjaan kantor."
        ),
      ],
      "Identitas dan kesehatan perangkat diperiksa sebelum masuk jaringan.",
      ["Sertifikat bukan MAC", "Karantina untuk asing", "Terapkan bertahap"]
    ),
    // Lateral movement
    sesi(
      "Bergerak dari laptop ke server",
      "Laptop karyawan terinfeksi, lalu akun admin yang sama dipakai login ke server berkas dan database dalam sejam. Kamu menelusuri lateral movement-nya.",
      "Kamu bisa mengenali dan memutus pergerakan lateral penyerang.",
      [
        tandai(
          "Tandai bukti lateral movement",
          "Tandai peristiwa yang menunjukkan penyerang bergerak antar mesin.",
          ["Peristiwa", "Keterangan"],
          [
            ["Login admin dari laptop karyawan ke server berkas", "kredensial curian"],
            ["Karyawan membuka dokumennya sendiri", "rutin"],
            ["Akses share admin$ dari laptop ke banyak server", "penyebaran"],
            ["Login database memakai akun layanan dari laptop", "di luar pola"],
            ["Pembaruan Windows terjadwal", "rutin"],
          ],
          [0, 2, 3],
          ["Kredensial admin dari laptop biasa ke banyak server adalah lateral.", "Login admin, share admin$, akun layanan dari laptop adalah bukti."],
          "Lateral movement memakai kredensial dan protokol sah, jadi terlihat seperti admin bekerja.",
          "Jalur pergerakan penyerang terpetakan."
        ),
        urut(
          "Putus lateral movement",
          "Susun pemutusan pergerakan lateral yang sedang berjalan.",
          [
            "Isolasi laptop sumber dan cabut kredensial yang dipakai",
            "Tentukan mesin mana saja yang sudah disentuh dari log autentikasi",
            "Rotasi password admin dan akun layanan yang terekspos",
            "Batasi login admin hanya dari jump host khusus",
            "Segmentasikan server agar laptop tidak bisa langsung menghubungi",
          ],
          ["Isolasi sumber, petakan sentuhan, rotasi, batasi jalur admin.", "Isolasi dan cabut, petakan mesin, rotasi kredensial, jump host, segmentasi."],
          "Memutus kredensial dan jalur admin menghentikan penyebaran.",
          "Pergerakan lateral berhenti dan jalurnya ditutup."
        ),
        isi(
          "Tantangan: akun admin bertingkat",
          "Isi kebijakan akun administrasi perusahaan.",
          [
            { label: "Akun admin server tidak boleh login ke", terima: ["laptop karyawan", "workstation biasa", "komputer pengguna"], opsi: ["Laptop karyawan biasa", "Jump host admin", "Server yang dikelolanya"] },
            { label: "Administrasi dilakukan lewat", terima: ["jump host", "host khusus admin", "paw"], opsi: ["Jump host khusus tercatat", "Laptop pribadi", "Wi-Fi tamu"] },
          ],
          "Admin server tidak login ke {0}; administrasi lewat {1}.",
          ["Kredensial berharga tidak menyentuh mesin berisiko.", "Laptop karyawan dan jump host."],
          "Tiering admin membuat kredensial curian dari laptop tidak berguna ke server.",
          "Kebijakan tiering admin diterapkan."
        ),
      ],
      "Lateral movement diputus dengan isolasi, rotasi, dan tiering admin.",
      ["Kredensial curian adalah kendaraan", "Jump host untuk admin", "Segmentasi membatasi jangkauan"]
    ),
    // Beaconing
    sesi(
      "Denyut berkala ke server asing",
      "Satu workstation menghubungi domain asing yang jarang diakses setiap 60 detik dengan paket kecil seragam, siang dan malam. Kamu menyelidiki beaconing-nya.",
      "Kamu bisa mengenali komunikasi C2 berkala dan menanganinya.",
      [
        tandai(
          "Tandai ciri beaconing",
          "Tandai pola koneksi yang menunjukkan beaconing malware.",
          ["Pola", "Keterangan"],
          [
            ["Interval 60 detik sangat teratur 24 jam", "denyut mesin"],
            ["Pengguna membuka situs berita beragam", "manusia"],
            ["Paket kecil ukuran seragam ke satu domain asing", "C2"],
            ["Domain baru terdaftar kemarin, jarang diakses siapa pun", "mencurigakan"],
            ["Sinkronisasi email perusahaan berkala", "layanan sah dikenal"],
          ],
          [0, 2, 3],
          ["Keteraturan mesin, paket seragam, domain asing baru.", "Tiga ciri itu membedakan beacon dari lalu lintas manusia."],
          "Keteraturan mesin adalah sidik jari beaconing.",
          "Workstation terinfeksi teridentifikasi."
        ),
        urut(
          "Tangani workstation beaconing",
          "Susun penanganan workstation yang terbukti beaconing.",
          [
            "Isolasi workstation dari jaringan, pertahankan bukti",
            "Blokir domain C2 di DNS dan firewall untuk semua",
            "Cari workstation lain yang menghubungi domain sama",
            "Tentukan data apa yang mungkin sudah keluar",
            "Bangun ulang workstation dari citra bersih dan rotasi kredensialnya",
          ],
          ["Isolasi, blokir C2, cari korban lain, nilai data, bangun ulang.", "Isolasi, blokir domain, cari korban lain, nilai exfiltrasi, rebuild."],
          "Beacon berarti kompromi aktif; perlakukan sebagai insiden.",
          "C2 terblokir dan korban lain dicari."
        ),
        pilih(
          "Tantangan: beacon lewat HTTPS sah",
          "Malware beacon lewat HTTPS ke layanan cloud populer. Deteksi yang masih bekerja?",
          [
            ["Keteraturan interval, volume, dan proses asal di endpoint, bukan hanya domain", true, "Benar. Pola dan konteks endpoint tetap terlihat walau tujuannya sah."],
            ["Tidak bisa dideteksi sama sekali", false, "Endpoint dan metadata tetap memberi sinyal."],
            ["Blokir seluruh layanan cloud itu", false, "Memblokir layanan sah merusak pekerjaan; deteksi pola lebih tepat."],
          ],
          ["Pola waktu dan proses asal adalah sinyalnya.", "Interval teratur plus proses asing di endpoint."],
          "Deteksi beacon modern menggabungkan jaringan dan endpoint.",
          "Aturan deteksi beacon diperbarui."
        ),
      ],
      "Beaconing dikenali dari keteraturan dan ditangani sebagai insiden.",
      ["Interval teratur = mesin", "Blokir C2 untuk semua", "Cari korban lain"]
    ),
    // NetFlow
    sesi(
      "Metadata lalu lintas yang bercerita",
      "Tim tidak punya capture paket penuh, tetapi NetFlow mencatat siapa bicara ke siapa. Dari metadata itu kamu memburu pemindaian dan exfiltrasi.",
      "Kamu bisa memakai NetFlow untuk deteksi tanpa isi paket.",
      [
        tandai(
          "Tandai pola NetFlow berbahaya",
          "Tandai pola metadata yang menunjukkan serangan.",
          ["Pola", "Keterangan"],
          [
            ["Satu host menghubungi 500 port berbeda dalam semenit", "pemindaian"],
            ["Server web melayani banyak klien port 443", "normal"],
            ["Unggahan 4 GB ke IP asing tengah malam dari server berkas", "exfiltrasi"],
            ["Koneksi kecil teratur tiap menit ke domain asing", "beaconing"],
            ["Cadangan terjadwal ke penyimpanan perusahaan", "rutin dikenal"],
          ],
          [0, 2, 3],
          ["Pemindaian, unggahan asing besar, denyut teratur terlihat di metadata.", "Tiga pola itu terdeteksi tanpa isi paket."],
          "NetFlow memberi pandangan luas dengan biaya simpan jauh lebih kecil dari capture penuh.",
          "Tiga pola serangan terdeteksi dari metadata."
        ),
        isi(
          "Kebijakan NetFlow perusahaan",
          "Isi kebijakan pengumpulan NetFlow.",
          [
            { label: "NetFlow dikumpulkan di", terima: ["router dan firewall utama", "titik keluar masuk", "gateway utama"], opsi: ["Router dan firewall utama", "Laptop pengguna saja", "Tidak dikumpulkan"] },
            { label: "Retensi metadata lalu lintas", terima: ["90 hari", "3 bulan"], opsi: ["90 hari", "1 hari", "Selamanya tanpa batas"] },
          ],
          "NetFlow dari {0} disimpan {1} untuk investigasi.",
          ["Titik agregasi memberi pandangan menyeluruh.", "Gateway utama dan 90 hari."],
          "Metadata yang disimpan cukup lama membuat investigasi mundur mungkin.",
          "Kebijakan NetFlow ditetapkan."
        ),
        pilih(
          "Tantangan: NetFlow vs capture penuh",
          "Kenapa NetFlow dipilih untuk pemantauan luas, bukan capture paket penuh?",
          [
            ["Metadata jauh lebih kecil disimpan dan cukup untuk pola; capture penuh untuk target spesifik", true, "Benar. Skala dan privasi menentukan pilihan."],
            ["NetFlow berisi isi paket lengkap", false, "NetFlow hanya metadata, tanpa isi."],
            ["Capture penuh selalu lebih baik", false, "Biaya simpan dan privasi membuatnya tidak skalabel."],
          ],
          ["Pandangan luas vs detail dalam.", "NetFlow untuk pola luas, capture untuk target."],
          "Metadata yang tepat mengalahkan data mentah yang tidak terkelola.",
          "Strategi telemetri jaringan disepakati."
        ),
      ],
      "NetFlow mendeteksi pola serangan dari metadata saja.",
      ["Siapa ke siapa berapa byte", "Retensi cukup untuk investigasi", "Capture untuk target spesifik"]
    ),
  ],
}
