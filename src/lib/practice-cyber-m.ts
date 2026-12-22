import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 25-26 (16 lesson).
   Contoh serangan hanya di akun lab milik sendiri untuk diperbaiki. */

export const PRACTICE_CYBER_M: Record<number, PracticeSession[]> = {
  25: [
    // Shared responsibility
    sesi(
      "Siapa menjaga apa di cloud",
      "Perusahaan ritel di Jakarta pindah ke cloud dan mengira penyedia menjaga semuanya. Bucket cadangan ternyata publik dan tidak ada yang merasa bertanggung jawab. Kamu memetakan tanggung jawabnya.",
      "Kamu bisa membagi tanggung jawab penyedia dan pelanggan per layanan.",
      [
        tandai(
          "Tandai tanggung jawab pelanggan",
          "Tandai hal yang tetap tanggung jawab perusahaan walau memakai cloud.",
          ["Hal", "Keterangan"],
          [
            ["Keamanan fisik data center", "penyedia"],
            ["Konfigurasi bucket tidak publik", "pelanggan"],
            ["Patch hypervisor", "penyedia"],
            ["IAM siapa boleh akses apa", "pelanggan"],
            ["Enkripsi dan klasifikasi data perusahaan", "pelanggan"],
            ["Ketersediaan jaringan tulang punggung penyedia", "penyedia"],
          ],
          [1, 3, 4],
          ["Data, identitas, dan konfigurasi adalah milik pelanggan.", "Bucket, IAM, dan enkripsi data tanggung jawab perusahaan."],
          "Penyedia mengamankan cloud-nya; pelanggan mengamankan yang ditaruh di dalamnya.",
          "Peta tanggung jawab disepakati manajemen."
        ),
        pilih(
          "SaaS vs IaaS",
          "Perusahaan memakai SaaS email dan IaaS server virtual. Di mana tanggung jawab pelanggan lebih besar?",
          [
            ["IaaS: pelanggan menjaga OS, patch, jaringan, dan aplikasi di atasnya", true, "Benar. Makin rendah lapis layanan, makin banyak yang dijaga pelanggan."],
            ["SaaS: pelanggan menjaga server emailnya", false, "Di SaaS penyedia menjaga aplikasi dan infrastrukturnya."],
            ["Sama persis di semua model", false, "Garis tanggung jawab bergeser per model layanan."],
          ],
          ["IaaS menyerahkan mesin mentah ke pelanggan.", "Patch OS dan konfigurasi IaaS adalah pekerjaan pelanggan."],
          "Model layanan menentukan garis tanggung jawab; data dan identitas selalu pelanggan.",
          "Perbedaan SaaS dan IaaS dipahami tim."
        ),
        isi(
          "Tantangan: pemilik tiap kontrol",
          "Isi pemilik kontrol untuk migrasi cloud perusahaan.",
          [
            { label: "Review IAM dan bucket publik dilakukan", terima: ["tim perusahaan", "perusahaan", "tim internal"], opsi: ["Tim perusahaan", "Penyedia cloud", "Tidak ada yang perlu"] },
            { label: "Patch hypervisor dilakukan", terima: ["penyedia", "penyedia cloud"], opsi: ["Penyedia cloud", "Tim perusahaan", "Pengguna akhir"] },
          ],
          "Konfigurasi dan identitas dijaga {0}; hypervisor dijaga {1}.",
          ["Yang kita konfigurasikan, kita yang menjaga.", "Tim perusahaan dan penyedia cloud."],
          "Kebocoran cloud paling sering lahir dari konfigurasi pelanggan, bukan infrastruktur penyedia.",
          "Pemilik kontrol ditetapkan sebelum migrasi."
        ),
      ],
      "Data, identitas, konfigurasi selalu tanggung jawab pelanggan.",
      ["Penyedia jaga infrastruktur", "Pelanggan jaga konfigurasi", "Garis bergeser per model"]
    ),
    // IAM policy
    sesi(
      "Policy bintang untuk semua",
      "Akun cloud perusahaan logistik memberi policy aksi bintang pada sumber daya bintang ke akun developer. Satu kredensial bocor berarti seluruh akun dikuasai. Kamu menulis ulang policy-nya sekecil mungkin.",
      "Kamu bisa menulis IAM policy least privilege per peran.",
      [
        kode(
          "Policy baca satu bucket saja",
          "Perbaiki policy lab: hanya s3:GetObject pada bucket laporan perusahaan, tanpa bintang aksi.",
          "JSON (IAM policy)",
          "{\n  \"Effect\": \"Allow\",\n  \"Action\": \"*\",\n  \"Resource\": \"*\"\n}",
          [
            ["Aksi spesifik GetObject", "s3:GetObject"],
            ["Resource bucket laporan saja", "arn:aws:s3:::laporan-perusahaan"],
            ["Tidak ada aksi bintang", "^(?![\\s\\S]*\"Action\": \"\\*\")"],
          ],
          "{\n  \"Effect\": \"Allow\",\n  \"Action\": [\"s3:GetObject\"],\n  \"Resource\": [\"arn:aws:s3:::laporan-perusahaan/*\"]\n}",
          ["Sebut aksi dan sumber daya secara spesifik.", "s3:GetObject pada arn bucket laporan saja."],
          "Policy longgar mengubah satu kredensial bocor menjadi penguasaan akun.",
          "Developer hanya bisa membaca bucket laporan."
        ),
        tandai(
          "Tandai policy berlebihan",
          "Tandai izin yang berlebihan untuk peran aplikasi web biasa.",
          ["Izin", "Keterangan"],
          [
            ["s3:GetObject pada bucket aset aplikasi", "sesuai tugas"],
            ["iam:CreateUser dan iam:AttachUserPolicy", "eskalasi hak"],
            ["ec2:TerminateInstances semua instance", "destruktif luas"],
            ["logs:PutLogEvents log aplikasi", "sesuai tugas"],
            ["rds:DeleteDBInstance semua database", "destruktif luas"],
          ],
          [1, 2, 4],
          ["Izin membuat pengguna dan menghapus sumber daya bukan tugas aplikasi.", "IAM admin, terminate, dan delete database berlebihan."],
          "Least privilege di cloud berarti aksi, sumber daya, dan syarat sekecil tugasnya.",
          "Izin berlebihan dicabut dari peran aplikasi."
        ),
        urut(
          "Tantangan: rapikan IAM yang sudah liar",
          "Susun perapian IAM akun cloud yang bertahun-tahun longgar.",
          [
            "Inventaris pengguna, peran, dan policy beserta pemakaian terakhirnya",
            "Cabut kredensial tidak terpakai dan kunci akses lama",
            "Tulis ulang policy dari aktivitas nyata yang tercatat",
            "Terapkan bertahap dengan pemantauan penolakan akses",
            "Jadwalkan access review berkala dengan pemilik tiap peran",
          ],
          ["Mulai dari inventaris dan yang tidak terpakai.", "Inventaris, cabut tak terpakai, tulis ulang dari aktivitas, terapkan bertahap, review berkala."],
          "Policy dari aktivitas nyata lebih sempit dan lebih benar daripada tebakan.",
          "IAM akun cloud rapi dan ter-review berkala."
        ),
      ],
      "IAM least privilege: aksi, sumber daya, syarat sekecil tugas.",
      ["Tanpa bintang", "Cabut tak terpakai", "Access review berkala"]
    ),
    // Public bucket
    sesi(
      "Cadangan database yang terindeks publik",
      "Bucket cadangan perusahaan asuransi di Surabaya ternyata bisa dibaca siapa pun; berkas cadangan database terindeks mesin pencari. Kamu menutup dan menangani dampaknya.",
      "Kamu bisa menutup bucket publik dan menilai kebocorannya.",
      [
        urut(
          "Tutup dan nilai kebocoran bucket",
          "Susun penanganan bucket cadangan yang publik.",
          [
            "Matikan akses publik bucket dan aktifkan block public access akun",
            "Periksa log akses: siapa mengunduh apa dan kapan",
            "Nilai data yang terekspos dan kewajiban pemberitahuan",
            "Rotasi kredensial yang ada di dalam cadangan terekspos",
            "Pasang peringatan otomatis bila bucket menjadi publik lagi",
          ],
          ["Tutup pintu, lihat siapa masuk, nilai dampak, rotasi, cegah terulang.", "Block publik, cek log, nilai data, rotasi kredensial, alert."],
          "Bucket publik adalah penyebab kebocoran cloud paling berulang.",
          "Bucket tertutup, unduhan asing terpetakan, kredensial dirotasi."
        ),
        term(
          "Periksa kebijakan bucket lab",
          "Di terminal lab, periksa status block public access bucket cadangan memakai AWS CLI: s3api get-public-access-block dengan --bucket cadangan-perusahaan.",
          "Bucket lab: cadangan-perusahaan\nTujuan: buktikan akses publik terblokir di tingkat bucket.",
          ["aws\\s+s3api\\s+get-public-access-block.*--bucket\\s+cadangan-perusahaan"],
          ["aws s3api get-public-access-block --bucket <nama>.", "aws s3api get-public-access-block --bucket cadangan-perusahaan"],
          "Block public access adalah pagar yang menolak kebijakan publik yang tidak sengaja.",
          "Keluaran menunjukkan keempat blokir aktif.",
          [["aws s3 ls", "Itu mendaftar isi; tugasnya memeriksa block public access bucket."]]
        ),
        isi(
          "Tantangan: kebijakan bucket perusahaan",
          "Isi kebijakan penyimpanan objek perusahaan.",
          [
            { label: "Bucket secara bawaan bersifat", terima: ["privat", "private"], opsi: ["Privat", "Publik baca", "Publik tulis"] },
            { label: "Akses berkas ke pengguna diberikan lewat", terima: ["url bertanda tangan", "presigned url", "tautan bertanda tangan"], opsi: ["URL bertanda tangan berumur pendek", "Bucket publik permanen", "Kredensial akun dibagikan"] },
          ],
          "Bucket {0} secara bawaan; unduhan lewat {1}.",
          ["Publik adalah pengecualian yang disengaja, bukan bawaan.", "Privat dan URL bertanda tangan."],
          "Akses sementara bertanda tangan menggantikan bucket publik permanen.",
          "Kebijakan bucket diterbitkan."
        ),
      ],
      "Bucket privat secara bawaan, akses lewat tautan bertanda tangan.",
      ["Block public access", "Periksa log unduhan", "Rotasi isi terekspos"]
    ),
    // Security group
    sesi(
      "SSH terbuka untuk seluruh internet",
      "Server aplikasi perusahaan membuka SSH dan RDP ke 0.0.0.0/0. Log menunjukkan ribuan percobaan login asing per hari. Kamu menutup security group-nya.",
      "Kamu bisa membatasi port administrasi hanya dari sumber tepercaya.",
      [
        tandai(
          "Tandai aturan security group berbahaya",
          "Tandai aturan masuk yang berbahaya untuk server aplikasi.",
          ["Aturan", "Sumber"],
          [
            ["443 HTTPS", "0.0.0.0/0 publik"],
            ["22 SSH", "0.0.0.0/0 publik"],
            ["3389 RDP", "0.0.0.0/0 publik"],
            ["22 SSH", "IP VPN kantor saja"],
            ["5432 PostgreSQL", "0.0.0.0/0 publik"],
            ["80 HTTP redirect ke HTTPS", "0.0.0.0/0 publik"],
          ],
          [1, 2, 4],
          ["Port administrasi dan database tidak untuk internet.", "SSH, RDP, dan PostgreSQL publik berbahaya; HTTPS publik memang tugasnya."],
          "Port administrasi terbuka mengundang pemindaian dan brute force seluruh internet.",
          "Tiga aturan berbahaya ditutup."
        ),
        isi(
          "Rancang akses administrasi",
          "Isi cara admin mengakses server sesudah penutupan.",
          [
            { label: "SSH hanya diizinkan dari", terima: ["vpn kantor", "ip vpn", "bastion"], opsi: ["VPN kantor", "Seluruh internet", "IP dinamis siapa saja"] },
            { label: "Alternatif tanpa port terbuka memakai", terima: ["session manager", "akses terkelola", "bastion host"], opsi: ["Session manager terkelola", "Telnet", "Password bersama"] },
          ],
          "SSH hanya dari {0}; akses darurat lewat {1} yang tercatat.",
          ["Sumber tepercaya dan tercatat.", "VPN kantor dan session manager."],
          "Administrasi lewat jalur terkelola tercatat lebih aman daripada port terbuka.",
          "Akses admin tertutup dari internet, tetap bisa bekerja."
        ),
        pilih(
          "Tantangan: egress security group",
          "Security group keluar mengizinkan semua tujuan. Kenapa itu perlu dibatasi juga?",
          [
            ["Server yang terkompromi bisa menghubungi C2 dan mengunggah data ke mana pun", true, "Benar. Egress bebas adalah jalan keluar malware dan exfiltrasi."],
            ["Egress tidak pernah disalahgunakan", false, "C2 dan exfiltrasi justru memakai egress."],
            ["Egress hanya soal biaya", false, "Biaya bukan risiko utamanya."],
          ],
          ["Pintu keluar sama pentingnya dengan pintu masuk.", "Batasi tujuan keluar ke layanan yang dibutuhkan."],
          "Security group mengatur dua arah; keduanya adalah kebijakan.",
          "Egress dibatasi ke tujuan yang dibutuhkan aplikasi."
        ),
      ],
      "Port admin hanya dari sumber tepercaya, egress dibatasi.",
      ["Tanpa SSH/RDP publik", "Database tidak ke internet", "Batasi egress"]
    ),
    // IMDS
    sesi(
      "SSRF yang mencuri kredensial instance",
      "Aplikasi web lab punya celah SSRF dan instance cloud-nya memakai IMDSv1. Request ke alamat metadata mengembalikan kredensial role. Kamu menutup jalurnya.",
      "Kamu bisa memaksa IMDSv2 dan membatasi hop metadata.",
      [
        isi(
          "Keputusan IMDS",
          "Isi kebijakan metadata instance perusahaan.",
          [
            { label: "Versi IMDS yang diwajibkan", terima: ["imdsv2", "v2"], opsi: ["IMDSv2 dengan token", "IMDSv1 GET sederhana", "Metadata dimatikan total untuk semua"] },
            { label: "Batas hop respons metadata untuk container", terima: ["1"], opsi: ["1 hop", "10 hop", "Tanpa batas"] },
          ],
          "Instance wajib {0} dan hop metadata dibatasi {1} agar container tidak mencuri kredensial host.",
          ["Token PUT mengalahkan SSRF GET sederhana.", "IMDSv2 dan 1 hop."],
          "IMDSv1 menjawab GET sederhana sehingga SSRF bisa mencuri kredensial role.",
          "Kebijakan IMDSv2 diterapkan ke semua instance."
        ),
        urut(
          "Terapkan IMDSv2 tanpa downtime",
          "Susun penerapan IMDSv2 di armada instance yang berjalan.",
          [
            "Inventaris instance dan aplikasi yang memakai metadata",
            "Uji aplikasi dengan token IMDSv2 di lingkungan staging",
            "Terapkan HttpTokens required bertahap per kelompok instance",
            "Pantau error aplikasi dan permintaan metadata yang ditolak",
            "Jadikan IMDSv2 bawaan template peluncuran dan kebijakan akun",
          ],
          ["Uji dulu, terapkan bertahap, jadikan bawaan.", "Inventaris, uji staging, terapkan bertahap, pantau, jadikan bawaan."],
          "Memaksa token menutup jalur SSRF ke kredensial tanpa mematikan metadata.",
          "Seluruh instance memakai IMDSv2."
        ),
        pilih(
          "Tantangan: SSRF tetap harus diperbaiki",
          "IMDSv2 sudah wajib. Apakah celah SSRF aplikasi boleh dibiarkan?",
          [
            ["Tidak; SSRF tetap bisa menyerang layanan internal lain, perbaiki allow-list tujuannya", true, "Benar. IMDSv2 menutup satu target, bukan celahnya."],
            ["Boleh, kredensial sudah aman", false, "Layanan internal lain tetap terjangkau SSRF."],
            ["Boleh asal rate limit", false, "Rate limit tidak menutup SSRF."],
          ],
          ["Pertahanan berlapis: perbaiki celah dan targetnya.", "SSRF diperbaiki dengan allow-list tujuan."],
          "Kontrol kompensasi tidak menggantikan perbaikan akar celah.",
          "SSRF dan IMDS sama-sama ditutup."
        ),
      ],
      "IMDSv2 wajib, hop dibatasi, SSRF diperbaiki di akarnya.",
      ["Token mengalahkan SSRF GET", "Hop 1 untuk container", "Allow-list tujuan SSRF"]
    ),
    // CSPM
    sesi(
      "Audit konfigurasi yang tidak pernah tidur",
      "Perusahaan memakai banyak akun cloud dan audit manual tahunan selalu menemukan bucket publik dan port terbuka yang sudah berbulan-bulan. Kamu memasang CSPM.",
      "Kamu bisa memantau postur konfigurasi cloud secara berkelanjutan.",
      [
        tandai(
          "Tandai temuan CSPM prioritas",
          "Tandai temuan konfigurasi yang harus ditangani paling dulu.",
          ["Temuan", "Keterangan"],
          [
            ["Bucket data pelanggan publik", "kebocoran aktif"],
            ["Tag biaya belum lengkap", "administratif"],
            ["SSH terbuka ke internet", "pintu serangan"],
            ["Logging audit mati di akun produksi", "buta investigasi"],
            ["Nama sumber daya tidak konsisten", "administratif"],
            ["Kunci akses root masih aktif", "penguasaan akun"],
          ],
          [0, 2, 3, 5],
          ["Yang membuka data, pintu, dan penguasaan akun didahulukan.", "Bucket publik, SSH terbuka, logging mati, kunci root adalah prioritas."],
          "CSPM mengubah audit sesekali menjadi pemantauan berkelanjutan terhadap patokan seperti CIS.",
          "Empat temuan kritis masuk antrean perbaikan."
        ),
        urut(
          "Jalankan program CSPM",
          "Susun penerapan CSPM agar temuannya benar-benar diperbaiki.",
          [
            "Hubungkan semua akun cloud, termasuk akun lama yang terlupakan",
            "Tetapkan patokan CIS dan tingkat keparahan temuan",
            "Beri tiap temuan pemilik dan tenggat perbaikan",
            "Perbaiki otomatis yang aman, misalnya menutup bucket publik",
            "Laporkan tren postur ke manajemen tiap bulan",
          ],
          ["Cakupan penuh, pemilik jelas, perbaikan terukur.", "Hubungkan akun, patokan CIS, pemilik dan tenggat, remediasi otomatis, laporan tren."],
          "Temuan tanpa pemilik hanya menjadi daftar panjang yang diabaikan.",
          "Postur cloud membaik terukur tiap bulan."
        ),
        pilih(
          "Tantangan: CSPM vs pentest",
          "CSPM sudah hijau semua. Apakah pentest tidak diperlukan lagi?",
          [
            ["Tetap perlu; CSPM memeriksa konfigurasi dikenal, pentest menemukan rantai serangan dan logika", true, "Benar. Keduanya melihat hal berbeda."],
            ["Tidak perlu, hijau berarti aman", false, "Hijau berarti patokan terpenuhi, bukan tidak bisa diserang."],
            ["Pentest menggantikan CSPM", false, "Pentest sesekali tidak memantau perubahan harian."],
          ],
          ["Konfigurasi vs rantai serangan.", "CSPM berkelanjutan, pentest mendalam; keduanya dipakai."],
          "Postur baik dan pengujian serangan saling melengkapi.",
          "Program keamanan cloud berlapis disepakati."
        ),
      ],
      "CSPM memantau konfigurasi terus-menerus dengan pemilik dan tenggat.",
      ["Patokan CIS", "Temuan berpemilik", "Remediasi otomatis yang aman"]
    ),
    // Cloud audit
    sesi(
      "Siapa membuka bucket itu",
      "Bucket perusahaan tiba-tiba publik pada Selasa malam. Tanpa log audit yang rapi, tidak ada yang tahu siapa mengubahnya. Kamu membangun cloud audit yang bisa menjawab.",
      "Kamu bisa mencatat dan meninjau aktivitas akun cloud.",
      [
        tandai(
          "Tandai peristiwa audit penting",
          "Tandai peristiwa yang wajib tercatat dan di-alert di akun cloud.",
          ["Peristiwa", "Keterangan"],
          [
            ["Policy IAM diubah memberi akses admin", "eskalasi"],
            ["Bucket dibuat publik", "kebocoran"],
            ["Login konsol dari negara baru tanpa MFA", "pengambilalihan"],
            ["Instance membaca aset aplikasi seperti biasa", "rutin"],
            ["Logging audit dimatikan", "menghapus jejak"],
          ],
          [0, 1, 2, 4],
          ["Perubahan hak, publikasi data, login asing, logging mati.", "Empat peristiwa itu wajib alert segera."],
          "Log audit adalah bukti utama investigasi dan bahan deteksi anomali.",
          "Alert audit kritis dipasang."
        ),
        isi(
          "Kebijakan retensi log audit",
          "Isi kebijakan log audit cloud perusahaan.",
          [
            { label: "Log audit disimpan di akun terpisah yang", terima: ["tidak bisa diubah", "immutable", "terkunci"], opsi: ["Tidak bisa diubah atau dihapus pelaku", "Sama dengan akun produksi", "Di laptop admin"] },
            { label: "Retensi log audit minimal", terima: ["1 tahun", "12 bulan"], opsi: ["1 tahun", "7 hari", "Sampai disk penuh"] },
          ],
          "Log disimpan {0} di akun terpisah selama {1}.",
          ["Pelaku tidak boleh bisa menghapus jejaknya.", "Immutable dan 1 tahun."],
          "Log yang bisa dihapus penyerang bukan bukti.",
          "Kebijakan retensi audit ditetapkan."
        ),
        urut(
          "Tantangan: jawab siapa membuka bucket",
          "Susun investigasi bucket yang menjadi publik Selasa malam.",
          [
            "Tutup akses publik bucket lebih dulu",
            "Cari peristiwa perubahan policy bucket di log audit sekitar Selasa malam",
            "Identifikasi identitas, IP, dan apakah MFA dipakai",
            "Periksa unduhan selama bucket publik",
            "Cabut kredensial pelaku bila asing dan perbaiki izinnya",
          ],
          ["Tutup, telusuri log, nilai unduhan, tindak identitasnya.", "Tutup bucket, cari peristiwa, identifikasi pelaku, cek unduhan, cabut kredensial."],
          "Audit yang rapi mengubah misteri menjadi urutan peristiwa yang jelas.",
          "Pelaku dan dampak bucket publik teridentifikasi."
        ),
      ],
      "Aktivitas cloud tercatat immutable dan di-alert untuk yang kritis.",
      ["Log di akun terpisah", "Alert perubahan hak", "Retensi cukup panjang"]
    ),
    // IaC
    sesi(
      "Infrastruktur sebagai kode yang ditinjau",
      "Tim perusahaan mengklik konfigurasi cloud manual; tiap lingkungan berbeda dan tidak ada yang tahu kenapa. Kamu memindahkan ke Infrastructure as Code.",
      "Kamu bisa mendefinisikan infrastruktur deklaratif yang ter-review dan terpindai.",
      [
        kode(
          "Bucket privat dalam Terraform",
          "Tulis sumber daya lab: bucket laporan dengan block public access dan enkripsi menyala.",
          "Terraform (HCL)",
          "resource \"aws_s3_bucket\" \"laporan\" {\n  bucket = \"laporan-perusahaan\"\n}",
          [
            ["Block public access", "aws_s3_bucket_public_access_block|block_public_acls"],
            ["Enkripsi sisi server", "server_side_encryption|sse_algorithm"],
          ],
          "resource \"aws_s3_bucket\" \"laporan\" {\n  bucket = \"laporan-perusahaan\"\n}\nresource \"aws_s3_bucket_public_access_block\" \"laporan\" {\n  bucket = aws_s3_bucket.laporan.id\n  block_public_acls = true\n  block_public_policy = true\n  ignore_public_acls = true\n  restrict_public_buckets = true\n}\nresource \"aws_s3_bucket_server_side_encryption_configuration\" \"laporan\" {\n  bucket = aws_s3_bucket.laporan.id\n  rule { apply_server_side_encryption_by_default { sse_algorithm = \"AES256\" } }\n}",
          ["Bucket aman dinyatakan eksplisit di kode.", "Tambah public access block dan enkripsi AES256."],
          "Konfigurasi aman ditulis sekali, ditinjau, dan diterapkan konsisten.",
          "Bucket laporan privat dan terenkripsi dari kode."
        ),
        urut(
          "Alur perubahan IaC yang aman",
          "Susun alur perubahan infrastruktur lewat IaC.",
          [
            "Perubahan diajukan sebagai pull request berisi kode IaC",
            "Pemindaian keamanan IaC memeriksa bucket publik dan port terbuka",
            "Reviewer memeriksa rencana perubahan (plan) sebelum diterapkan",
            "Pipeline menerapkan dengan kredensial terbatas dan tercatat",
            "Deteksi drift memberi tahu bila ada perubahan manual di luar kode",
          ],
          ["Kode, pindai, review plan, terapkan tercatat, awasi drift.", "PR, scan IaC, review plan, apply pipeline, deteksi drift."],
          "IaC membuat perubahan infrastruktur bisa ditinjau seperti kode aplikasi.",
          "Tidak ada lagi klik manual tanpa jejak."
        ),
        pilih(
          "Tantangan: state file IaC",
          "Berkas state Terraform berisi nilai sensitif dan disimpan di laptop bersama. Risikonya?",
          [
            ["State bocor membocorkan rahasia dan peta infrastruktur; simpan terenkripsi dengan akses terbatas dan locking", true, "Benar. State adalah data sensitif yang harus dijaga."],
            ["State hanya catatan biasa", false, "State bisa berisi password dan kunci hasil pembuatan sumber daya."],
            ["State boleh di-commit publik", false, "Itu membocorkan infrastruktur dan rahasia."],
          ],
          ["State menyimpan nilai nyata sumber daya.", "Enkripsi, akses terbatas, dan locking untuk state."],
          "Keamanan IaC mencakup state dan kredensial pipeline-nya.",
          "State dipindah ke penyimpanan terenkripsi terkunci."
        ),
      ],
      "Infrastruktur deklaratif, ter-review, terpindai, drift terdeteksi.",
      ["Konfigurasi aman di kode", "Scan sebelum apply", "State dijaga seperti rahasia"]
    ),
  ],
  26: [
    // Image
    sesi(
      "Image dari tag yang berubah diam-diam",
      "Layanan perusahaan menarik image dengan tag latest dari registry publik. Isinya bisa berubah tanpa pemberitahuan. Kamu menertibkan image yang dijalankan.",
      "Kamu bisa memilih base image tepercaya dan mengunci digest-nya.",
      [
        isi(
          "Keputusan image dasar",
          "Isi kebijakan image perusahaan.",
          [
            { label: "Image dirujuk dengan", terima: ["digest", "digest sha256"], opsi: ["Digest sha256 persis", "Tag latest", "Nama saja"] },
            { label: "Base image dipilih yang", terima: ["resmi dan minimal", "resmi minimal", "minimal terawat"], opsi: ["Resmi dan minimal", "Paling besar agar lengkap", "Dari akun tak dikenal"] },
          ],
          "Image dikunci {0} dari base {1} yang terawat.",
          ["Tag bisa dipindah, digest adalah isi.", "Digest sha256 dan base resmi minimal."],
          "Image adalah artefak yang dijalankan; keamanannya ditentukan isinya.",
          "Kebijakan image dasar ditetapkan."
        ),
        tandai(
          "Tandai isi image berbahaya",
          "Tandai isi image produksi yang tidak seharusnya ada.",
          ["Isi", "Keterangan"],
          [
            ["Runtime aplikasi dan dependensinya", "diperlukan"],
            ["Kunci privat SSH developer", "rahasia tertanam"],
            ["Compiler dan alat build lengkap", "permukaan serangan"],
            ["File .env production", "rahasia tertanam"],
            ["Pengguna non-root khusus aplikasi", "aman"],
          ],
          [1, 2, 3],
          ["Rahasia dan alat build tidak masuk image produksi.", "Kunci SSH, compiler, dan .env harus keluar."],
          "Multi-stage build memisahkan alat build dari image akhir yang ramping.",
          "Image produksi ramping tanpa rahasia."
        ),
        kode(
          "Tantangan: Dockerfile ramping non-root",
          "Perbaiki Dockerfile lab: base resmi terkunci versi, jalan sebagai pengguna non-root.",
          "Dockerfile",
          "FROM node:latest\nCOPY . .\nCMD [\"node\", \"server.js\"]",
          [
            ["Base versi spesifik bukan latest", "FROM node:2[0-9]"],
            ["Pengguna non-root", "USER (?!root)"],
            ["Tidak memakai latest", "^(?![\\s\\S]*latest)"],
          ],
          "FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY server.js ./\nUSER node\nCMD [\"node\", \"server.js\"]",
          ["Versi spesifik dan USER non-root.", "node:22-alpine, npm ci, USER node."],
          "Base minimal terkunci dan non-root mengurangi dampak celah image.",
          "Dockerfile ramping dan non-root."
        ),
      ],
      "Image resmi minimal, dikunci digest, tanpa rahasia dan alat build.",
      ["Digest bukan latest", "Multi-stage build", "Non-root di image"]
    ),
    // Image scanning
    sesi(
      "Library usang di dalam image",
      "Pemindaian image layanan pembayaran menemukan library dengan CVE kritis yang sudah ada tambalnya. Rilis besok. Kamu memutuskan gerbangnya.",
      "Kamu bisa memakai image scanning sebagai gerbang pipeline yang masuk akal.",
      [
        tandai(
          "Pilah temuan pemindaian image",
          "Tandai temuan yang menghalangi rilis.",
          ["Temuan", "Keterangan"],
          [
            ["CVE kritis bisa dieksploitasi, tambal tersedia", "halangi rilis"],
            ["CVE rendah di paket dokumentasi tidak terpakai", "catat"],
            ["CVE tinggi di library TLS yang dipakai", "halangi rilis"],
            ["Paket usang tanpa CVE dikenal", "jadwalkan"],
            ["Secret tertanam di layer image", "halangi rilis"],
          ],
          [0, 2, 4],
          ["Kritis bisa ditambal dan secret tertanam menghalangi.", "CVE kritis/tinggi terpakai dan secret adalah gerbang."],
          "Scanning menemukan yang sudah ada tambalnya sebelum image berjalan.",
          "Rilis ditahan sampai tambal dan secret dibersihkan."
        ),
        urut(
          "Tangani CVE kritis di image",
          "Susun penanganan CVE kritis yang ditemukan pemindaian.",
          [
            "Perbarui base image atau library ke versi tertambal",
            "Bangun ulang image dan pindai ulang sampai bersih",
            "Uji aplikasi dengan image baru di staging",
            "Rilis image baru dan cabut image lama dari registry",
            "Periksa apakah versi rentan pernah berjalan dan terekspos",
          ],
          ["Tambal, bangun ulang, uji, rilis, periksa paparan lama.", "Perbarui, rebuild dan rescan, uji staging, rilis dan cabut lama, cek paparan."],
          "Image tidak ditambal di tempat; ia dibangun ulang dari sumber bersih.",
          "Image tertambal dirilis, yang rentan dicabut."
        ),
        pilih(
          "Tantangan: CVE tanpa tambal",
          "CVE kritis belum ada tambalnya dan layanan harus jalan. Keputusan yang bertanggung jawab?",
          [
            ["Nilai eksploitasi nyata, batasi paparan jaringan, catat pengecualian bertenggat dan pantau tambal", true, "Benar. Pengecualian sadar bertenggat, bukan abaikan diam-diam."],
            ["Abaikan pemindaian selamanya", false, "Mengabaikan tanpa catatan adalah kelalaian."],
            ["Matikan layanan tanpa menilai risiko", false, "Keputusan harus berdasarkan paparan dan eksploitasi nyata."],
          ],
          ["Risiko dinilai, pengecualian dicatat dan bertenggat.", "Batasi paparan, catat pengecualian, pantau tambal."],
          "Gerbang scanning yang baik punya jalur pengecualian yang jujur.",
          "Pengecualian CVE tercatat dengan tenggat."
        ),
      ],
      "Scanning jadi gerbang: kritis tertambal menghalangi, pengecualian tercatat.",
      ["Pindai sebelum jalan", "Rebuild bukan tambal di tempat", "Pengecualian bertenggat"]
    ),
    // Rootless
    sesi(
      "Container root di host bersama",
      "Server bersama menjalankan container sebagai root. Celah runtime bisa memberi penyerang root host. Kamu memindahkan ke rootless dan non-root.",
      "Kamu bisa menjalankan container tanpa hak root yang berbahaya.",
      [
        isi(
          "Keputusan hak container",
          "Isi kebijakan hak container perusahaan.",
          [
            { label: "Proses di dalam container berjalan sebagai", terima: ["non-root", "pengguna non-root", "user non-root"], opsi: ["Pengguna non-root", "Root", "Root dengan semua capability"] },
            { label: "Mode daemon yang mengurangi dampak celah runtime", terima: ["rootless"], opsi: ["Rootless", "Privileged", "Host network"] },
          ],
          "Proses container {0} dan daemon {1} di host bersama.",
          ["Root di container dipetakan ke pengguna biasa di host.", "Non-root dan rootless."],
          "Pelarian container tidak boleh langsung menjadi root host.",
          "Kebijakan hak container ditetapkan."
        ),
        tandai(
          "Tandai konfigurasi container berbahaya",
          "Tandai opsi menjalankan container yang berbahaya.",
          ["Opsi", "Keterangan"],
          [
            ["--privileged", "hampir root host"],
            ["--read-only filesystem", "aman"],
            ["--cap-add SYS_ADMIN", "capability berbahaya"],
            ["--user 10001", "non-root"],
            ["Mount docker.sock ke container", "kendali daemon"],
            ["--security-opt no-new-privileges", "aman"],
          ],
          [0, 2, 4],
          ["Privileged, SYS_ADMIN, dan docker.sock adalah jalan ke host.", "Tiga opsi itu membatalkan isolasi container."],
          "Capability dan mount berbahaya menghapus batas container.",
          "Opsi berbahaya dilarang di template deploy."
        ),
        term(
          "Tantangan: periksa pengguna proses container",
          "Di terminal lab, periksa pengguna yang menjalankan proses di container aplikasi memakai docker exec dengan perintah id.",
          "Container lab: aplikasi\nTujuan: buktikan proses bukan root (uid bukan 0).",
          ["docker\\s+exec\\s+aplikasi\\s+id"],
          ["docker exec <container> id menampilkan uid proses.", "docker exec aplikasi id"],
          "Memverifikasi uid nyata lebih baik daripada percaya Dockerfile.",
          "Keluaran uid=10001, proses bukan root.",
          [["docker ps", "Itu mendaftar container; tugasnya memeriksa uid proses di dalamnya."]]
        ),
      ],
      "Non-root, rootless, tanpa privileged dan docker.sock.",
      ["Root container bukan root host", "Capability seminimal mungkin", "Verifikasi uid nyata"]
    ),
    // Namespace
    sesi(
      "Dinding antar container",
      "Dua layanan berbagi host container. Tim bertanya apa yang sebenarnya memisahkan mereka dan apa yang masih dibagi. Kamu menjelaskan dan memeriksa namespace-nya.",
      "Kamu bisa menjelaskan isolasi namespace dan batasnya.",
      [
        tandai(
          "Tandai yang diisolasi namespace",
          "Tandai pandangan proses yang dipisah namespace per container.",
          ["Pandangan", "Keterangan"],
          [
            ["Daftar proses (PID)", "namespace PID"],
            ["Antarmuka dan rute jaringan", "namespace net"],
            ["Kernel Linux yang dipakai", "dibagi bersama"],
            ["Titik mount filesystem", "namespace mount"],
            ["Hostname", "namespace UTS"],
          ],
          [0, 1, 3, 4],
          ["PID, jaringan, mount, hostname dipisah; kernel dibagi.", "Empat pandangan terisolasi, kernel tetap bersama."],
          "Container berbagi kernel; itulah beda mendasarnya dari mesin virtual.",
          "Batas isolasi container dipahami tim."
        ),
        pilih(
          "Container vs VM untuk beban tak tepercaya",
          "Menjalankan kode pelanggan yang tidak tepercaya: pilihan isolasi yang lebih kuat?",
          [
            ["Mesin virtual atau microVM, karena kernel terpisah per beban", true, "Benar. Kernel bersama adalah permukaan serangan bersama."],
            ["Container biasa cukup untuk kode asing", false, "Celah kernel menembus semua container di host."],
            ["Namespace PID saja sudah cukup", false, "Satu namespace bukan isolasi menyeluruh."],
          ],
          ["Kernel bersama vs kernel terpisah.", "Beban tak tepercaya butuh VM atau microVM."],
          "Pilih isolasi sesuai tingkat ketidakpercayaan bebannya.",
          "Kebijakan isolasi beban asing ditetapkan."
        ),
        isi(
          "Tantangan: user namespace",
          "Isi manfaat user namespace untuk keamanan container.",
          [
            { label: "Root di dalam container dipetakan ke", terima: ["pengguna biasa di host", "uid non-root host", "pengguna non-root"], opsi: ["Pengguna biasa di host", "Root host", "Tidak dipetakan"] },
            { label: "Dampak pelarian container menjadi", terima: ["terbatas", "jauh lebih kecil", "pengguna biasa"], opsi: ["Terbatas sebagai pengguna biasa", "Root host penuh", "Tidak berubah"] },
          ],
          "User namespace memetakan root container ke {0}, sehingga pelarian berdampak {1}.",
          ["Pemetaan uid mengurangi hak nyata di host.", "Pengguna biasa di host dan dampak terbatas."],
          "User namespace adalah lapisan yang membuat root container tidak berarti root host.",
          "User namespace diaktifkan di host bersama."
        ),
      ],
      "Namespace mengisolasi pandangan; kernel tetap dibagi.",
      ["PID net mount UTS terpisah", "Kernel bersama = batas", "Kode asing butuh VM"]
    ),
    // cgroups
    sesi(
      "Satu layanan menghabiskan host",
      "Layanan rekomendasi bocor memori dan menjatuhkan layanan pembayaran di host yang sama. Tidak ada batas sumber daya. Kamu memasang cgroups lewat batas container.",
      "Kamu bisa membatasi CPU, memori, dan jumlah proses per container.",
      [
        isi(
          "Tetapkan batas sumber daya",
          "Isi batas untuk layanan rekomendasi di host bersama.",
          [
            { label: "Batas memori container", terima: ["512mb", "512 mb", "1gb"], opsi: ["512 MB", "Tanpa batas", "Seluruh host"] },
            { label: "Perilaku saat melewati batas memori", terima: ["container itu saja dihentikan", "container dihentikan dan direstart", "oom kill container itu saja", "dihentikan"], opsi: ["Container itu saja dihentikan dan direstart", "Seluruh host mati", "Pinjam memori layanan pembayaran"] },
          ],
          "Memori dibatasi {0}; pelampau {1} tanpa menjatuhkan tetangga.",
          ["Batas per container melindungi tetangga di host.", "512 MB dan container itu saja yang dihentikan."],
          "cgroups mencegah satu layanan menghabiskan seluruh host.",
          "Batas sumber daya diterapkan ke semua layanan."
        ),
        kode(
          "Batas di Compose lab",
          "Tambahkan batas memori dan CPU pada layanan lab di docker-compose.",
          "YAML (Compose)",
          "services:\n  rekomendasi:\n    image: rekomendasi:1.4",
          [
            ["Batas memori dinyatakan", "mem_limit|memory:\\s*512"],
            ["Batas CPU dinyatakan", "cpus"],
          ],
          "services:\n  rekomendasi:\n    image: rekomendasi:1.4\n    mem_limit: 512m\n    cpus: 0.5\n    pids_limit: 200",
          ["Nyatakan mem_limit, cpus, dan pids_limit.", "mem_limit 512m, cpus 0.5, pids_limit 200."],
          "Batas proses juga mencegah fork bomb di dalam container.",
          "Layanan rekomendasi terbatas sumber dayanya."
        ),
        tandai(
          "Tantangan: gejala tanpa batas",
          "Tandai gejala host tanpa batas sumber daya per container.",
          ["Gejala", "Keterangan"],
          [
            ["Satu container bocor memori, semua layanan lambat", "noisy neighbor"],
            ["Container melewati batas lalu direstart sendiri", "batas bekerja"],
            ["Fork bomb memenuhi tabel proses host", "tanpa pids limit"],
            ["CPU satu layanan 100 persen, pembayaran timeout", "tanpa cpu limit"],
            ["Dashboard menunjukkan pemakaian per container", "observabilitas"],
          ],
          [0, 2, 3],
          ["Tetangga berisik, fork bomb, CPU rakus adalah gejala tanpa batas.", "Tiga gejala itu menunjukkan cgroups belum dipasang."],
          "Batas sumber daya adalah kontrol ketersediaan sekaligus keamanan.",
          "Gejala tanpa batas dikenali tim operasi."
        ),
      ],
      "CPU, memori, dan proses dibatasi per container.",
      ["Lindungi tetangga host", "pids_limit lawan fork bomb", "Batas dari pemakaian nyata"]
    ),
    // Kubernetes RBAC
    sesi(
      "Service account yang bisa segalanya",
      "Aplikasi di Kubernetes memakai service account dengan cluster-admin karena dulu praktis. Pod yang terkompromi bisa membaca semua secret cluster. Kamu menyempitkan RBAC-nya.",
      "Kamu bisa memberi izin Kubernetes sekecil tugas per namespace.",
      [
        kode(
          "Role sempit satu namespace",
          "Tulis Role lab: hanya get dan list configmap di namespace aplikasi, tanpa secret dan tanpa cluster scope.",
          "YAML (Kubernetes RBAC)",
          "apiVersion: rbac.authorization.k8s.io/v1\nkind: ClusterRoleBinding\nmetadata:\n  name: aplikasi-admin\nroleRef:\n  kind: ClusterRole\n  name: cluster-admin",
          [
            ["Role dalam namespace, bukan ClusterRole", "kind:\\s*Role\\b"],
            ["Hanya configmap get list", "configmaps[\\s\\S]*get[\\s\\S]*list|get[\\s\\S]*list[\\s\\S]*configmaps"],
            ["Tidak ada cluster-admin", "^(?![\\s\\S]*cluster-admin)"],
          ],
          "apiVersion: rbac.authorization.k8s.io/v1\nkind: Role\nmetadata:\n  name: aplikasi-baca-config\n  namespace: aplikasi\nrules:\n  - apiGroups: [\"\"]\n    resources: [\"configmaps\"]\n    verbs: [\"get\", \"list\"]",
          ["Role namespace dengan verb dan resource spesifik.", "kind Role, resources configmaps, verbs get list."],
          "RBAC default menolak dan aditif; izin hanya ditambah yang dinyatakan.",
          "Service account aplikasi hanya membaca configmap namespace-nya."
        ),
        tandai(
          "Tandai izin Kubernetes berbahaya",
          "Tandai izin yang berbahaya diberikan ke service account aplikasi biasa.",
          ["Izin", "Keterangan"],
          [
            ["get configmap namespace sendiri", "sesuai tugas"],
            ["get secrets semua namespace", "baca semua rahasia"],
            ["create pods di namespace kube-system", "eskalasi"],
            ["list pods namespace sendiri", "observasi wajar"],
            ["bind cluster-admin", "penguasaan cluster"],
          ],
          [1, 2, 4],
          ["Secret luas, pod di kube-system, dan bind admin adalah eskalasi.", "Tiga izin itu mengubah pod terkompromi jadi penguasa cluster."],
          "Token service account di pod adalah kredensial; batasi seperti kredensial lain.",
          "Izin berbahaya dicabut dari service account."
        ),
        term(
          "Tantangan: uji izin dengan can-i",
          "Di terminal lab, uji apakah service account aplikasi boleh membaca secret memakai kubectl auth can-i get secrets dengan --as system:serviceaccount:aplikasi:aplikasi.",
          "Cluster lab, namespace aplikasi\nTujuan: buktikan jawabannya no untuk secrets.",
          ["kubectl\\s+auth\\s+can-i\\s+get\\s+secrets.*--as\\s+system:serviceaccount:aplikasi:aplikasi"],
          ["kubectl auth can-i <verb> <resource> --as <identitas>.", "kubectl auth can-i get secrets --as system:serviceaccount:aplikasi:aplikasi"],
          "Menguji izin nyata mengalahkan membaca YAML dan berharap.",
          "Jawaban no: aplikasi tidak bisa membaca secret.",
          [["kubectl get secrets", "Itu mencoba membaca sungguhan; tugasnya menguji izin dengan auth can-i."]]
        ),
      ],
      "RBAC sempit per namespace, diuji dengan can-i.",
      ["Tanpa cluster-admin untuk aplikasi", "Secret adalah kredensial", "Uji izin nyata"]
    ),
    // Network policy
    sesi(
      "Semua pod bisa bicara ke semua pod",
      "Cluster Kubernetes perusahaan tanpa network policy: pod frontend bisa langsung menghubungi database dan pod pembayaran. Kamu memasang policy pertama.",
      "Kamu bisa mengisolasi pod dengan network policy berbasis label.",
      [
        kode(
          "Policy database hanya dari backend",
          "Tulis NetworkPolicy lab: pod db hanya menerima ingress port 5432 dari pod berlabel app=backend.",
          "YAML (Kubernetes)",
          "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: db\nspec:\n  podSelector:\n    matchLabels:\n      app: db",
          [
            ["Ingress dari label backend", "app:\\s*backend"],
            ["Port 5432 saja", "port:\\s*5432"],
            ["Policy type Ingress", "policyTypes[\\s\\S]*Ingress"],
          ],
          "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: db-hanya-backend\nspec:\n  podSelector:\n    matchLabels:\n      app: db\n  policyTypes: [\"Ingress\"]\n  ingress:\n    - from:\n        - podSelector:\n            matchLabels:\n              app: backend\n      ports:\n        - port: 5432",
          ["Pilih pod db, izinkan ingress hanya dari label backend port 5432.", "podSelector app db, from app backend, port 5432."],
          "Policy pertama yang memilih pod membuatnya terisolasi dari yang tidak dinyatakan.",
          "Frontend tidak lagi bisa menghubungi database langsung."
        ),
        urut(
          "Terapkan network policy bertahap",
          "Susun penerapan network policy di cluster yang sedang berjalan.",
          [
            "Petakan aliran sah antar layanan dari log dan pemiliknya",
            "Mulai policy deny-all di namespace uji dan perbaiki yang putus",
            "Tambah izin spesifik per aliran yang terbukti dibutuhkan",
            "Terapkan per namespace produksi sambil memantau error koneksi",
            "Jadikan policy bawaan template namespace baru",
          ],
          ["Petakan aliran, mulai dari uji, izinkan yang terbukti.", "Petakan aliran, deny-all di uji, izin spesifik, terapkan bertahap, jadikan template."],
          "Tanpa policy semua pod bicara ke semua pod; segmentasi harus disengaja.",
          "Cluster tersegmentasi per layanan."
        ),
        pilih(
          "Tantangan: egress pod pembayaran",
          "Pod pembayaran hanya perlu menghubungi gateway pembayaran dan DNS. Policy egress yang benar?",
          [
            ["Izinkan egress hanya ke gateway dan DNS, tolak sisanya", true, "Benar. Egress sempit menutup C2 dan exfiltrasi dari pod."],
            ["Egress bebas agar tidak putus", false, "Egress bebas adalah jalan keluar data curian."],
            ["Hanya ingress yang perlu policy", false, "Egress sama pentingnya."],
          ],
          ["Pod hanya bicara ke yang dibutuhkan tugasnya.", "Egress ke gateway dan DNS saja."],
          "Network policy dua arah adalah segmentasi mikro di cluster.",
          "Egress pod pembayaran disempitkan."
        ),
      ],
      "Network policy mengisolasi pod per label, ingress dan egress.",
      ["Deny secara bawaan lewat policy", "Izin per aliran terbukti", "Egress disempitkan"]
    ),
    // Image signing
    sesi(
      "Image yang harus membuktikan asal",
      "Registry perusahaan pernah disusupi dan image layanan diganti diam-diam. Cluster menjalankan apa pun yang ada di registry. Kamu memasang penandatanganan dan verifikasi image.",
      "Kamu bisa menandatangani digest image dan memverifikasinya sebelum jalan.",
      [
        urut(
          "Alur tanda tangan sampai verifikasi",
          "Susun rantai kepercayaan image dari pipeline ke cluster.",
          [
            "Pipeline membangun image dan mencatat digest-nya",
            "Pipeline menandatangani digest dengan identitas workload (Cosign keyless)",
            "Image dan tanda tangan didorong ke registry",
            "Admission controller cluster memverifikasi tanda tangan sebelum pod jalan",
            "Image tanpa tanda tangan sah ditolak dan di-alert",
          ],
          ["Tanda tangan atas digest, verifikasi di gerbang cluster.", "Bangun, tandatangani digest, dorong, verifikasi admission, tolak yang tidak sah."],
          "Penandatanganan menutup penggantian image dan registry yang disusupi.",
          "Cluster hanya menjalankan image dari pipeline perusahaan."
        ),
        pilih(
          "Tanda tangan tag atau digest",
          "Kenapa tanda tangan harus atas digest, bukan tag?",
          [
            ["Tag bisa dipindah ke isi lain; digest adalah isi persis yang ditandatangani", true, "Benar. Memverifikasi tag memverifikasi nama, bukan isi."],
            ["Digest lebih pendek", false, "Digest justru panjang; keunggulannya ketepatan isi."],
            ["Tag tidak bisa ditandatangani", false, "Bisa, tetapi tidak membuktikan isi."],
          ],
          ["Nama vs isi.", "Digest mengikat tanda tangan ke isi persis."],
          "Rantai pasok yang kuat mengikat identitas ke artefak persis.",
          "Kebijakan tanda tangan digest ditetapkan."
        ),
        isi(
          "Tantangan: kunci penandatangan",
          "Isi kebijakan kunci penandatanganan image.",
          [
            { label: "Kunci privat penandatangan disimpan di", terima: ["kms", "hsm", "identitas workload", "keyless"], opsi: ["KMS/HSM atau identitas workload keyless", "Repo kode", "Laptop developer"] },
            { label: "Verifikasi dilakukan di", terima: ["admission controller", "cluster sebelum pod jalan", "gerbang cluster"], opsi: ["Admission controller cluster", "Hanya di pipeline", "Tidak perlu"] },
          ],
          "Penandatanganan memakai {0}; verifikasi di {1}.",
          ["Kunci tidak boleh tersebar; verifikasi di titik jalan.", "KMS/keyless dan admission controller."],
          "Tanda tangan tanpa verifikasi di cluster hanya hiasan.",
          "Kebijakan penandatanganan image diterbitkan."
        ),
      ],
      "Tandatangani digest, verifikasi di admission, tolak yang tidak sah.",
      ["Digest bukan tag", "Kunci di KMS atau keyless", "Verifikasi sebelum jalan"]
    ),
  ],
}
