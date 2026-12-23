import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 55-56 (16 lesson): Kubernetes Security dan AWS Security.
   Defensif lab legal: hardening konfigurasi, deteksi, dan tata kelola cloud. */

export const PRACTICE_CYBER_AB: Record<number, PracticeSession[]> = {
  55: [
    // Pod Security
    sesi(
      "Pod Security: jangan jalan sebagai root",
      "Aplikasi internal perusahaan jalan di Kubernetes sebagai root, privileged, dan bisa menulis ke filesystem-nya sendiri. Satu celah aplikasi berarti kendali besar atas node.",
      "Kamu bisa menangani Pod Security pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Pod Security",
          "Tandai pengaturan pod yang berbahaya pada manifest saat ini.",
          ["Pengaturan", "Keterangan"],
          [
            ["privileged: true", "akses node hampir penuh"],
            ["runAsUser: 0 (root)", "root di kontainer"],
            ["allowPrivilegeEscalation: true", "bisa naik hak"],
            ["readOnlyRootFilesystem: true", "praktik baik"],
            ["capabilities ditambah SYS_ADMIN", "hak kernel luas"],
          ],
          [0, 1, 2, 4],
          ["Pengaturan yang memberi pod hak melebihi kebutuhannya.", "Standar restricted melarang semua ini."],
          "Privileged, root, eskalasi hak, dan SYS_ADMIN membuat kontainer yang jebol nyaris menguasai node.",
          "Pengaturan pod berbahaya terpetakan."
        ),
        kode(
          "Perbaiki konfigurasi: Pod Security",
          "Perbaiki securityContext pod ini ke standar restricted: non-root, tanpa eskalasi hak, filesystem read-only, buang semua capability.",
          "yaml",
          "securityContext:\n  privileged: true\n  runAsUser: 0\n  allowPrivilegeEscalation: true\n",
          [
            ["Tidak privileged", "privileged:\\s*false"],
            ["Non-root", "runAsNonRoot:\\s*true"],
            ["Tanpa eskalasi hak", "allowPrivilegeEscalation:\\s*false"],
            ["Filesystem read-only", "readOnlyRootFilesystem:\\s*true"],
            ["Buang semua capability", "drop:\\s*\\n?\\s*-?\\s*\\[?\\\"?ALL"],
          ],
          "securityContext:\n  privileged: false\n  runAsNonRoot: true\n  runAsUser: 10001\n  allowPrivilegeEscalation: false\n  readOnlyRootFilesystem: true\n  capabilities:\n    drop: [\"ALL\"]\n",
          ["Restricted: non-root, no privilege escalation, drop ALL.", "Tambahkan readOnlyRootFilesystem dan drop capability ALL."],
          "Pod restricted membatasi dampak celah aplikasi: bukan root, tidak bisa naik hak, tidak bisa menulis bebas.",
          "Manifest pod kini memenuhi standar restricted dan lolos pemeriksaan."
        ),
        isi(
          "Tantangan: terapkan Pod Security",
          "Isi penegakan Pod Security di cluster perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Namespace aplikasi", terima: ["Pod Security Standards restricted ditegakkan (enforce)"], opsi: ["Pod Security Standards restricted ditegakkan (enforce)", "Hanya peringatan selamanya", "Tanpa standar, kepercayaan tim saja"] },
            { label: "Pengecualian workload lama", terima: ["Namespace khusus baseline, berjangka, dicatat"], opsi: ["Pengecualian diam-diam permanen", "Namespace khusus baseline, berjangka, dicatat", "Turunkan standar semua namespace"] },
          ],
          "Namespace aplikasi: {0}. Pengecualian: {1}.",
          ["Standar ditegakkan mesin, bukan diingat manusia.", "Pengecualian sempit dan berjangka."],
          "Enforce restricted dengan pengecualian terkendali menjaga pod tetap ramping haknya.",
          "Kebijakan Pod Security cluster tercatat."
        ),
      ],
      "Pod Security Standards restricted: non-root, tanpa privileged/eskalasi, filesystem read-only, drop capability. Tegakkan per namespace dengan pengecualian berjangka.",
      ["Root dan privileged di pod itu berbahaya", "Restricted membatasi dampak jebol", "Enforce per namespace"]
    ),
    // RBAC
    sesi(
      "RBAC Kubernetes: hak seminimal tugas",
      "Service account aplikasi laporan diberi cluster-admin agar tidak ribet. Tokennya bocor lewat log, dan kini siapa pun pemegangnya menguasai seluruh cluster.",
      "Kamu bisa menangani RBAC pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        term(
          "Jalankan di terminal: RBAC",
          "Periksa hak service account aplikasi laporan di namespace-nya. Ketik perintah kubectl menampilkan role binding yang mengikat service account itu.",
          "Cluster lab perusahaan, namespace: laporan\nTugas: tampilkan rolebinding/clusterrolebinding untuk service account aplikasi-laporan.",
          ["kubectl\\s+get\\s+(cluster)?rolebinding", "kubectl\\s+auth\\s+can-i"],
          ["Lihat binding peran, bukan daftar pod.", "kubectl get rolebinding,clusterrolebinding -A atau auth can-i."],
          "Binding menunjukkan cluster-admin untuk service account laporan: hak jauh melebihi tugas membaca data laporan.",
          "Terminal membuktikan service account laporan berhak cluster-admin.",
          [
            ["kubectl\\s+delete", "Menghapus binding sebelum memetakan kebutuhan bisa mematikan aplikasi."],
            ["kubectl\\s+get\\s+pods", "Daftar pod tidak menunjukkan hak service account."],
          ]
        ),
        pilih(
          "Keputusan: RBAC",
          "Perbaikan RBAC yang benar apa?",
          [
            ["Role namespace-scoped hanya verb dan resource yang dibutuhkan, cabut cluster-admin", true, "Benar. Hak seminimal tugas, seluas namespace-nya saja."],
            ["Ganti nama service account agar token lama tidak dikenal", false, "Belum tepat. Token bocor tetap berhak penuh atas nama apa pun."],
            ["Biarkan, token hanya bocor sekali", false, "Belum tepat. Satu token cluster-admin cukup untuk menguasai cluster."],
          ],
          ["Hak mengikuti tugas, bukan kenyamanan.", "Cluster-scoped hanya untuk yang benar-benar butuh."],
          "Role sempit per namespace membuat token bocor berdampak kecil.",
          "RBAC aplikasi laporan dipersempit dan cluster-admin dicabut."
        ),
        isi(
          "Tantangan: terapkan RBAC",
          "Isi kebiasaan RBAC cluster perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Hak baru diminta", terima: ["Ditinjau verb/resource/namespace-nya, hindari wildcard"], opsi: ["Ditinjau verb/resource/namespace-nya, hindari wildcard", "Berikan cluster-admin sementara selamanya", "Wildcard agar tidak bolak-balik minta"] },
            { label: "Token service account", terima: ["Umur pendek, terikat pod, tidak dibagikan keluar"], opsi: ["Umur pendek, terikat pod, tidak dibagikan keluar", "Token abadi ditempel di wiki", "Satu token bersama semua aplikasi"] },
          ],
          "Hak baru: {0}. Token: {1}.",
          ["Wildcard adalah cluster-admin menyamar.", "Token umur pendek membatasi jendela penyalahgunaan."],
          "Peninjauan hak dan token pendek menjaga RBAC tetap ramping.",
          "Kebijakan RBAC cluster tercatat."
        ),
      ],
      "RBAC Kubernetes: role namespace-scoped, verb dan resource seminimal tugas, tanpa wildcard dan cluster-admin untuk aplikasi. Token umur pendek membatasi dampak bocor.",
      ["Hak seminimal tugas", "Namespace-scoped, bukan cluster-admin", "Wildcard itu berbahaya"]
    ),
    // Secrets
    sesi(
      "Secrets Kubernetes bukan brankas ajaib",
      "Password database disimpan sebagai Secret Kubernetes, tetapi etcd belum terenkripsi dan semua pengembang bisa membaca Secret di namespace produksi.",
      "Kamu bisa menangani Secrets pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Secrets",
          "Tandai kesalahpahaman dan kelemahan pengelolaan Secret ini.",
          ["Keadaan", "Keterangan"],
          [
            ["Secret hanya base64, bukan enkripsi", "bisa dibaca siapa pun yang dapat"],
            ["etcd belum enkripsi at-rest", "secret terbaca dari disk/backup"],
            ["Semua pengembang bisa get secrets di produksi", "akses terlalu luas"],
            ["Secret dimount sebagai file, bukan env var", "praktik lebih baik"],
            ["Password database sama di staging dan produksi", "satu bocor, semua bocor"],
          ],
          [0, 1, 2, 4],
          ["Base64 adalah pengkodean, bukan perlindungan.", "Siapa bisa membaca Secret dan bagaimana etcd dilindungi menentukan keamanannya."],
          "Secret base64 di etcd tak terenkripsi dengan pembaca luas adalah password yang menunggu bocor.",
          "Kelemahan pengelolaan Secret terpetakan."
        ),
        pilih(
          "Keputusan: Secrets",
          "Perbaikan pengelolaan secret yang benar apa?",
          [
            ["Enkripsi etcd at-rest, batasi RBAC baca Secret, pertimbangkan external secret manager, pisahkan kredensial per lingkungan", true, "Benar. Perlindungan berlapis: penyimpanan, akses, dan pemisahan."],
            ["Base64 dua kali agar lebih aman", false, "Belum tepat. Pengkodean berlapis tetap bukan enkripsi."],
            ["Simpan password di ConfigMap agar tidak mencolok", false, "Belum tepat. ConfigMap bahkan tidak berpura-pura rahasia."],
          ],
          ["Enkripsi, batasi pembaca, pisahkan lingkungan.", "External secret manager memberi rotasi dan audit."],
          "etcd terenkripsi, RBAC sempit, dan kredensial per lingkungan menutup kebocoran Secret.",
          "Rencana perbaikan secret disetujui: enkripsi etcd, RBAC sempit, pisah lingkungan."
        ),
        isi(
          "Tantangan: terapkan Secrets",
          "Isi kebijakan secret cluster perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Rotasi kredensial database", terima: ["Berkala dan setelah ada yang keluar tim"], opsi: ["Berkala dan setelah ada yang keluar tim", "Tidak pernah, takut aplikasi rusak", "Hanya bila bocor diketahui publik"] },
            { label: "Secret di Git", terima: ["Tidak pernah; gunakan referensi ke secret manager"], opsi: ["Tidak pernah; gunakan referensi ke secret manager", "Boleh asal repo privat", "Boleh asal base64"] },
          ],
          "Rotasi: {0}. Secret di Git: {1}.",
          ["Git mengingat selamanya, termasuk yang sudah dihapus.", "Rotasi membatasi umur kredensial bocor."],
          "Tanpa secret di Git dan rotasi berkala, kredensial tetap terkendali.",
          "Kebijakan secret cluster tercatat."
        ),
      ],
      "Secret Kubernetes hanya base64; keamanannya dari enkripsi etcd, RBAC pembaca yang sempit, dan pemisahan per lingkungan. External secret manager menambah rotasi dan audit.",
      ["Base64 bukan enkripsi", "Enkripsi etcd, batasi pembaca Secret", "Tidak ada secret di Git"]
    ),
    // Network Policy
    sesi(
      "Network Policy: pod tidak bebas menelepon",
      "Tanpa network policy, pod aplikasi web yang jebol bisa menjangkau database, pod pembayaran, dan API metadata cloud. Semua pod bebas saling menjangkau.",
      "Kamu bisa menangani Network Policy pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        kode(
          "Perbaiki konfigurasi: Network Policy",
          "Tulis NetworkPolicy default-deny untuk namespace aplikasi: tolak semua ingress dan egress secara bawaan.",
          "yaml",
          "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: default-deny\n  namespace: aplikasi\nspec:\n  podSelector: {}\n  policyTypes:\n    - Ingress\n",
          [
            ["Memilih semua pod", "podSelector:\\s*\\{\\}"],
            ["Mengatur Ingress", "-\\s*Ingress"],
            ["Mengatur Egress juga", "-\\s*Egress"],
          ],
          "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: default-deny\n  namespace: aplikasi\nspec:\n  podSelector: {}\n  policyTypes:\n    - Ingress\n    - Egress\n",
          ["Default-deny harus mencakup dua arah.", "Tambahkan Egress ke policyTypes tanpa aturan izinkan."],
          "Default-deny dua arah adalah fondasi: setelah itu izinkan hanya aliran yang perlu, satu per satu.",
          "NetworkPolicy default-deny terpasang di namespace aplikasi."
        ),
        pilih(
          "Keputusan: Network Policy",
          "Setelah default-deny, aliran mana yang diizinkan untuk pod web?",
          [
            ["Ingress dari ingress controller, egress hanya ke database dan DNS yang dibutuhkan", true, "Benar. Aliran seminimal tugas aplikasi."],
            ["Egress ke mana pun agar aplikasi tidak error", false, "Belum tepat. Itu membatalkan default-deny."],
            ["Ingress dari semua namespace agar mudah debug", false, "Belum tepat. Kemudahan debug adalah jalan penyerang."],
          ],
          ["Izinkan yang perlu, tolak sisanya.", "DNS sering dilupakan dan membuat aplikasi gagal resolve."],
          "Aliran sempit per aplikasi membatasi gerakan lateral pod yang jebol.",
          "Aturan izinkan sempit ditambahkan di atas default-deny."
        ),
        isi(
          "Tantangan: terapkan Network Policy",
          "Isi keputusan network policy cluster. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Namespace baru", terima: ["Default-deny terpasang sejak awal"], opsi: ["Default-deny terpasang sejak awal", "Terbuka dulu, ditutup nanti bila ingat", "Hanya namespace produksi yang ditutup"] },
            { label: "Akses API metadata cloud dari pod", terima: ["Diblokir kecuali workload yang terbukti butuh"], opsi: ["Diblokir kecuali workload yang terbukti butuh", "Bebas, itu alamat internal", "Hanya diblokir malam hari"] },
          ],
          "Namespace baru: {0}. Metadata cloud: {1}.",
          ["Tertutup sejak lahir lebih aman daripada ditutup belakangan.", "Metadata cloud adalah target klasik pencurian kredensial."],
          "Default-deny sejak awal dan blokir metadata menutup gerakan lateral utama.",
          "Kebijakan network policy cluster tercatat."
        ),
      ],
      "Network policy default-deny dua arah lalu izinkan aliran seminimal tugas. Tanpa itu, satu pod jebol menjangkau database, pembayaran, dan metadata cloud.",
      ["Default-deny ingress dan egress", "Izinkan aliran seminimal tugas", "Blokir metadata cloud dari pod"]
    ),
    // Admission Control
    sesi(
      "Admission control: penjaga gerbang cluster",
      "Pengembang bisa deploy image apa pun dari internet, pod privileged, dan tanpa batas resource. Kebijakan keamanan hanya berupa dokumen wiki.",
      "Kamu bisa menangani Admission Control pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Admission Control",
          "Tandai hal yang seharusnya ditolak admission control sebelum masuk cluster.",
          ["Deploy yang diajukan", "Keterangan"],
          [
            ["Pod privileged di namespace aplikasi", "melanggar restricted"],
            ["Image dari registry tak dikenal tanpa tanda tangan", "asal tak terverifikasi"],
            ["Tanpa batas CPU/memori", "bisa menghabiskan node"],
            ["Image resmi perusahaan dengan digest tetap", "deploy sah"],
            ["Service account cluster-admin untuk aplikasi baru", "hak berlebihan"],
          ],
          [0, 1, 2, 4],
          ["Kebijakan yang ditegakkan mesin saat deploy diajukan.", "Admission control memeriksa sebelum resource diterima cluster."],
          "Privileged, image tak dikenal, tanpa batas resource, dan cluster-admin harus ditolak di gerbang, bukan ditemukan belakangan.",
          "Daftar penolakan admission terpetakan."
        ),
        pilih(
          "Keputusan: Admission Control",
          "Kenapa admission control lebih kuat daripada dokumen kebijakan?",
          [
            ["Ia menolak deploy melanggar secara otomatis, konsisten, sebelum berjalan", true, "Benar. Mesin tidak lupa dan tidak bisa dibujuk tenggat."],
            ["Dokumen wiki lebih mudah dibaca", false, "Belum tepat. Kemudahan dibaca tidak menegakkan apa pun."],
            ["Admission control membuat deploy lebih lambat untuk semua", false, "Belum tepat. Deploy sah lolos seketika; yang melanggar yang berhenti."],
          ],
          ["Penegakan otomatis mengalahkan imbauan.", "Kebijakan sebagai kode bisa diuji dan diaudit."],
          "Admission control mengubah kebijakan dari harapan menjadi gerbang nyata.",
          "Admission control dipilih sebagai penegak kebijakan cluster."
        ),
        isi(
          "Tantangan: terapkan Admission Control",
          "Isi kebijakan admission cluster perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Mode awal kebijakan baru", terima: ["Audit/peringatan dulu, lalu enforce setelah bersih"], opsi: ["Audit/peringatan dulu, lalu enforce setelah bersih", "Enforce total hari pertama tanpa pemberitahuan", "Peringatan selamanya tanpa enforce"] },
            { label: "Pengecualian kebijakan", terima: ["Namespace khusus, berjangka, tercatat alasannya"], opsi: ["Pengecualian diam-diam permanen", "Namespace khusus, berjangka, tercatat alasannya", "Siapa pun bisa mengecualikan sendiri"] },
          ],
          "Mode awal: {0}. Pengecualian: {1}.",
          ["Audit dulu agar tidak mematahkan deploy sah.", "Pengecualian terkendali menjaga kebijakan tetap berarti."],
          "Bertahap ke enforce dengan pengecualian tercatat adalah jalan admission yang sehat.",
          "Kebijakan admission cluster tercatat."
        ),
      ],
      "Admission control menegakkan kebijakan sebelum resource diterima cluster: tolak privileged, image tak terverifikasi, dan hak berlebihan secara otomatis.",
      ["Gerbang otomatis mengalahkan dokumen", "Audit dulu, lalu enforce", "Pengecualian berjangka tercatat"]
    ),
    // Runtime Security
    sesi(
      "Runtime security: perilaku pod saat berjalan",
      "Image aplikasi lolos pemindaian, tetapi di produksi pod-nya membuka shell dan menghubungi alamat asing. Pemindaian sebelum deploy tidak melihat perilaku ini.",
      "Kamu bisa menangani Runtime Security pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Runtime Security",
          "Tandai perilaku runtime pod yang mencurigakan.",
          ["Perilaku teramati", "Keterangan"],
          [
            ["Shell dibuka di dalam kontainer produksi", "bukan perilaku aplikasi"],
            ["Koneksi keluar ke alamat asing tak dikenal", "kemungkinan C2"],
            ["Proses baru mengunduh dan menjalankan biner", "muatan tambahan"],
            ["Aplikasi menulis log ke stdout", "perilaku normal"],
            ["Pod membaca file kredensial service account berulang", "pencurian token"],
          ],
          [0, 1, 2, 4],
          ["Perilaku yang tidak pernah dilakukan aplikasi sah.", "Runtime security memantau syscall dan perilaku saat berjalan."],
          "Shell, koneksi asing, biner unduhan, dan pembacaan token adalah tanda pod sedang dikuasai.",
          "Perilaku runtime mencurigakan terpetakan."
        ),
        pilih(
          "Keputusan: Runtime Security",
          "Respons yang tepat saat runtime security mengalert pod produksi apa?",
          [
            ["Isolasi pod dari jaringan, simpan bukti, ganti dengan replika bersih, selidiki akar masuknya", true, "Benar. Batasi kerusakan, jaga bukti, pulihkan dari yang bersih."],
            ["Biarkan, image-nya sudah lolos pemindaian", false, "Belum tepat. Pemindaian statis tidak menjamin perilaku runtime."],
            ["Restart pod diam-diam tanpa penyelidikan", false, "Belum tepat. Penyerang bisa masuk lagi lewat celah yang sama."],
          ],
          ["Perilaku saat berjalan adalah kebenaran terakhir.", "Replika bersih menggantikan, bukan membersihkan yang kotor."],
          "Isolasi, bukti, replika bersih, dan penyelidikan akar adalah respons runtime yang benar.",
          "Pod mencurigakan diisolasi dan diganti replika bersih."
        ),
        isi(
          "Tantangan: terapkan Runtime Security",
          "Isi keputusan runtime security cluster. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pemantauan runtime", terima: ["Aktif di semua node, alert ditindaklanjuti"], opsi: ["Aktif di semua node, alert ditindaklanjuti", "Hanya di node staging", "Dimatikan karena berisik"] },
            { label: "Shell di kontainer produksi", terima: ["Dilarang dan dialert; debug lewat cara terkendali"], opsi: ["Dilarang dan dialert; debug lewat cara terkendali", "Bebas untuk semua pengembang", "Diizinkan dengan password bersama"] },
          ],
          "Pemantauan: {0}. Shell produksi: {1}.",
          ["Node tanpa pemantauan adalah titik buta.", "Debug terkendali menggantikan shell bebas."],
          "Pemantauan menyeluruh dan larangan shell membuat penguasaan pod cepat terlihat.",
          "Kebijakan runtime security tercatat."
        ),
      ],
      "Runtime security memantau perilaku pod saat berjalan: shell, koneksi asing, biner unduhan, pencurian token. Pemindaian image saja tidak cukup.",
      ["Perilaku runtime adalah kebenaran", "Isolasi dan ganti replika bersih", "Shell produksi dilarang dan dialert"]
    ),
    // etcd
    sesi(
      "etcd: jantung cluster yang harus dijaga",
      "etcd cluster perusahaan bisa diakses dari jaringan aplikasi dan backup-nya tidak terenkripsi di bucket bersama. Padahal etcd menyimpan seluruh state termasuk Secret.",
      "Kamu bisa menangani etcd pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: etcd",
          "Tandai risiko pada pengelolaan etcd ini.",
          ["Keadaan", "Keterangan"],
          [
            ["etcd terjangkau dari jaringan aplikasi", "akses langsung ke state"],
            ["Backup etcd tidak terenkripsi di bucket bersama", "seluruh Secret ikut bocor"],
            ["Siapa mengakses etcd tidak tercatat", "tanpa audit"],
            ["etcd hanya diakses API server dengan mTLS", "praktik benar"],
            ["Enkripsi at-rest belum aktif", "Secret terbaca dari disk"],
          ],
          [0, 1, 2, 4],
          ["etcd adalah database seluruh cluster termasuk Secret.", "Menguasai etcd sama dengan menguasai cluster."],
          "Akses luas, backup tak terenkripsi, tanpa audit, dan tanpa enkripsi at-rest membuat etcd titik kegagalan total.",
          "Risiko etcd terpetakan."
        ),
        pilih(
          "Keputusan: etcd",
          "Perlindungan etcd yang benar apa?",
          [
            ["Hanya API server yang mengakses lewat mTLS, enkripsi at-rest, backup terenkripsi terbatas, akses tercatat", true, "Benar. etcd diperlakukan sebagai brankas cluster."],
            ["Buka akses etcd agar pengembang mudah debug state", false, "Belum tepat. Debug lewat API Kubernetes yang teraudit, bukan langsung ke etcd."],
            ["Backup etcd tidak perlu karena cluster bisa dibuat ulang", false, "Belum tepat. State dan Secret hilang tanpa backup yang aman."],
          ],
          ["Tidak ada yang bicara langsung ke etcd kecuali API server.", "Backup etcd sama sensitifnya dengan etcd itu sendiri."],
          "mTLS, enkripsi, backup terenkripsi, dan audit menjaga jantung cluster.",
          "Rencana perlindungan etcd disetujui."
        ),
        isi(
          "Tantangan: terapkan etcd",
          "Isi kebijakan etcd cluster perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Backup etcd", terima: ["Terenkripsi, akses terbatas, uji restore berkala"], opsi: ["Terenkripsi, akses terbatas, uji restore berkala", "Di bucket bersama tanpa enkripsi", "Tidak dibackup"] },
            { label: "Akses langsung ke etcd", terima: ["Hanya darurat terkendali dan tercatat"], opsi: ["Hanya darurat terkendali dan tercatat", "Rutin untuk tim aplikasi", "Bebas di jaringan internal"] },
          ],
          "Backup etcd: {0}. Akses langsung: {1}.",
          ["Backup yang bocor sama dengan cluster yang bocor.", "Akses darurat tetap harus tercatat."],
          "Backup terenkripsi teruji dan akses darurat tercatat menjaga etcd.",
          "Kebijakan etcd tercatat."
        ),
      ],
      "etcd menyimpan seluruh state cluster termasuk Secret. Hanya API server lewat mTLS, enkripsi at-rest, backup terenkripsi, dan audit akses.",
      ["etcd = brankas cluster", "Hanya API server lewat mTLS", "Backup etcd sama sensitifnya"]
    ),
    // Supply Chain
    sesi(
      "Supply chain image Kubernetes",
      "Cluster menarik image dari Docker Hub dengan tag latest. Tidak ada yang tahu image itu dibangun dari apa, oleh siapa, dan apakah berubah semalam.",
      "Kamu bisa menangani Supply Chain pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Supply Chain",
          "Tandai kelemahan rantai pasok image ini.",
          ["Keadaan", "Keterangan"],
          [
            ["Tag latest bisa berubah tanpa pemberitahuan", "isi tak tetap"],
            ["Image dari sumber tak terverifikasi", "asal tak jelas"],
            ["Tidak ada pemindaian kerentanan image", "celah tak diketahui"],
            ["Digest image dikunci di manifest", "praktik benar"],
            ["Tidak ada tanda tangan/provenance image", "tak bisa diverifikasi"],
          ],
          [0, 1, 2, 4],
          ["Image adalah kode orang lain yang jalan di cluster-mu.", "Tag bergerak, digest tetap."],
          "Latest dari sumber tak dikenal tanpa pemindaian dan tanda tangan adalah kepercayaan buta pada rantai pasok.",
          "Kelemahan supply chain image terpetakan."
        ),
        pilih(
          "Keputusan: Supply Chain",
          "Kebijakan image yang benar untuk cluster perusahaan apa?",
          [
            ["Registry privat perusahaan, image dipindai dan ditandatangani, deploy memakai digest, admission menolak yang tak terverifikasi", true, "Benar. Asal, isi, dan keutuhan image bisa dibuktikan."],
            ["Tetap latest agar selalu dapat versi terbaru", false, "Belum tepat. Terbaru tanpa verifikasi bisa berarti terkompromi terbaru."],
            ["Percaya image populer karena banyak yang memakai", false, "Belum tepat. Popularitas bukan verifikasi."],
          ],
          ["Buktikan asal dan keutuhan image.", "Admission control menegakkan kebijakan image di gerbang."],
          "Registry privat + pemindaian + tanda tangan + digest menutup rantai pasok image.",
          "Kebijakan image cluster disetujui."
        ),
        isi(
          "Tantangan: terapkan Supply Chain",
          "Isi keputusan supply chain cluster. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Image dasar (base image)", terima: ["Minimal, dari sumber resmi, diperbarui berkala"], opsi: ["Minimal, dari sumber resmi, diperbarui berkala", "Image besar serbaguna dari siapa pun", "Tidak pernah diperbarui agar stabil"] },
            { label: "Kerentanan kritis di image berjalan", terima: ["Diperbaiki dan dideploy ulang dengan prioritas"], opsi: ["Diperbaiki dan dideploy ulang dengan prioritas", "Ditunggu sampai rilis berikutnya kapan pun", "Diabaikan bila aplikasi masih jalan"] },
          ],
          "Base image: {0}. Kerentanan kritis: {1}.",
          ["Base image kecil berarti permukaan serangan kecil.", "Image berjalan yang rentan adalah risiko berjalan."],
          "Base minimal resmi dan perbaikan prioritas menjaga rantai pasok tetap sehat.",
          "Kebijakan supply chain cluster tercatat."
        ),
      ],
      "Supply chain Kubernetes: registry privat, image dipindai dan ditandatangani, deploy dengan digest, admission menolak yang tak terverifikasi.",
      ["Tag bergerak, digest tetap", "Tanda tangan membuktikan asal", "Admission menegakkan kebijakan image"]
    ),
  ],
  56: [
    // IAM
    sesi(
      "IAM AWS: hak seminimal tugas",
      "Pengembang perusahaan memakai satu user IAM bersama berhak AdministratorAccess dengan access key yang tidak pernah diganti dan tertanam di laptop semua orang.",
      "Kamu bisa menangani IAM pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: IAM",
          "Tandai kelemahan IAM pada situasi ini.",
          ["Keadaan", "Keterangan"],
          [
            ["Satu user bersama untuk semua pengembang", "tanpa akuntabilitas"],
            ["AdministratorAccess untuk tugas harian", "hak jauh berlebih"],
            ["Access key tidak pernah dirotasi", "kredensial abadi"],
            ["MFA aktif untuk konsol admin", "praktik baik"],
            ["Access key tertanam di banyak laptop", "bocor satu, bocor semua"],
          ],
          [0, 1, 2, 4],
          ["Identitas bersama dan hak berlebih adalah akar masalah IAM.", "Hak seminimal tugas, identitas per orang/peran."],
          "User bersama admin dengan key abadi di banyak laptop mengubah satu kebocoran jadi penguasaan akun AWS.",
          "Kelemahan IAM terpetakan."
        ),
        pilih(
          "Keputusan: IAM",
          "Desain IAM yang benar untuk tim ini apa?",
          [
            ["Identitas per orang lewat IAM Identity Center + MFA, peran (role) seminimal tugas, kredensial sementara", true, "Benar. Akuntabilitas per orang dan hak mengikuti tugas."],
            ["Ganti password user bersama tiap bulan, tetap admin", false, "Belum tepat. Tetap tanpa akuntabilitas dan hak berlebih."],
            ["Buat user admin kedua sebagai cadangan", false, "Belum tepat. Itu menggandakan permukaan serangan."],
          ],
          ["Orang memakai identitasnya, beban kerja memakai role.", "Kredensial sementara kedaluwarsa sendiri."],
          "Identity Center, MFA, role sempit, dan kredensial sementara adalah fondasi IAM sehat.",
          "Desain IAM baru disetujui: identitas per orang dan role sempit."
        ),
        isi(
          "Tantangan: terapkan IAM",
          "Isi kebijakan IAM perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Root account AWS", terima: ["MFA kuat, tidak dipakai harian, aksesnya dialert"], opsi: ["MFA kuat, tidak dipakai harian, aksesnya dialert", "Dipakai admin harian agar praktis", "Passwordnya dibagikan ke tim inti"] },
            { label: "Access key lama", terima: ["Diinventarisasi, dirotasi, dihapus bila tak dipakai"], opsi: ["Diinventarisasi, dirotasi, dihapus bila tak dipakai", "Dibiarkan, mungkin masih dipakai", "Dibagikan ulang ke anggota baru"] },
          ],
          "Root account: {0}. Access key: {1}.",
          ["Root adalah kunci kerajaan akun AWS.", "Key tak terpakai adalah pintu terlupakan."],
          "Root terkunci terpantau dan key terkelola menjaga akun tetap terkendali.",
          "Kebijakan IAM perusahaan tercatat."
        ),
      ],
      "IAM sehat: identitas per orang dengan MFA, role seminimal tugas, kredensial sementara, root terkunci dan terpantau. User bersama admin adalah undangan bencana.",
      ["Identitas per orang, role per tugas", "Hak seminimal tugas", "Root tidak dipakai harian"]
    ),
    // S3
    sesi(
      "S3: bucket publik yang tidak sengaja",
      "Bucket S3 berisi dokumen pelanggan ternyata bisa dibaca publik karena kebijakan bucket lama. Tim baru tahu dari laporan peneliti keamanan.",
      "Kamu bisa menangani S3 pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        term(
          "Jalankan di terminal: S3",
          "Periksa kebijakan bucket dokumen pelanggan untuk melihat siapa yang diizinkan membaca. Ketik perintah AWS CLI menampilkan bucket policy bucket itu.",
          "Bucket: dokumen-pelanggan-prod\nTugas: tampilkan bucket policy-nya.",
          ["aws\\s+s3api\\s+get-bucket-policy", "aws\\s+s3api\\s+get-public-access-block"],
          ["Lihat policy-nya, bukan isinya.", "aws s3api get-bucket-policy --bucket dokumen-pelanggan-prod."],
          "Policy mengizinkan Principal * membaca: bucket dokumen pelanggan terbuka untuk seluruh internet.",
          "Terminal membuktikan bucket publik; penutupan dimulai.",
          [
            ["aws\\s+s3\\s+rm|delete", "Menghapus isi bucket menghancurkan data pelanggan dan bukti."],
            ["aws\\s+s3\\s+ls", "Daftar isi tidak menunjukkan siapa yang boleh membaca."],
          ]
        ),
        pilih(
          "Keputusan: S3",
          "Tindakan penutupan dan pencegahan yang benar apa?",
          [
            ["Aktifkan S3 Block Public Access di akun, perbaiki policy, periksa log akses untuk unduhan asing", true, "Benar. Tutup, cegah terulang di level akun, dan nilai dampaknya."],
            ["Ganti nama bucket agar tidak ketahuan", false, "Belum tepat. Pemindai menemukan bucket publik apa pun namanya."],
            ["Hapus bucket beserta isinya sekarang juga", false, "Belum tepat. Data pelanggan dan bukti akses ikut hilang."],
          ],
          ["Block Public Access adalah pagar level akun.", "Log akses menentukan apakah data sempat diambil."],
          "Tutup akses publik, pagar di level akun, dan periksa jejak unduhan.",
          "Bucket ditutup, Block Public Access aktif, log akses diperiksa."
        ),
        isi(
          "Tantangan: terapkan S3",
          "Isi kebijakan S3 perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Bucket baru", terima: ["Privat secara bawaan, enkripsi aktif, versioning untuk data penting"], opsi: ["Privat secara bawaan, enkripsi aktif, versioning untuk data penting", "Publik dulu, ditutup bila perlu", "Tanpa enkripsi agar cepat"] },
            { label: "Akses aplikasi ke S3", terima: ["Lewat role IAM seminimal bucket dan aksi yang perlu"], opsi: ["Lewat role IAM seminimal bucket dan aksi yang perlu", "Access key admin tertanam di aplikasi", "Bucket publik agar aplikasi mudah membaca"] },
          ],
          "Bucket baru: {0}. Akses aplikasi: {1}.",
          ["Privat secara bawaan, dibuka hanya dengan alasan.", "Role sempit membatasi dampak aplikasi jebol."],
          "Bawaan privat terenkripsi dan role sempit menjaga S3 tetap aman.",
          "Kebijakan S3 perusahaan tercatat."
        ),
      ],
      "S3 aman: Block Public Access di level akun, bucket privat terenkripsi secara bawaan, akses lewat role sempit. Bucket publik ditemukan pemindai dalam hitungan menit.",
      ["Block Public Access level akun", "Privat dan terenkripsi secara bawaan", "Periksa log setelah paparan"]
    ),
    // VPC
    sesi(
      "VPC: jaringan AWS yang berlapis",
      "Semua sumber daya AWS perusahaan ada di subnet publik: database bisa dijangkau internet dan security group membuka semua port dari mana pun.",
      "Kamu bisa menangani VPC pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: VPC",
          "Tandai kelemahan desain VPC ini.",
          ["Keadaan", "Keterangan"],
          [
            ["Database di subnet publik terjangkau internet", "paparan langsung"],
            ["Security group membuka semua port dari 0.0.0.0/0", "tanpa pembatasan"],
            ["Tidak ada pemisahan subnet publik dan privat", "satu lapisan"],
            ["Load balancer di subnet publik, aplikasi di privat", "praktik benar"],
            ["Tidak ada VPC Flow Logs", "buta lalu lintas"],
          ],
          [0, 1, 2, 4],
          ["Yang tidak perlu terekspos, jangan terekspos.", "Subnet privat untuk aplikasi dan database."],
          "Database publik dengan security group terbuka adalah undangan pemindaian dan serangan langsung.",
          "Kelemahan VPC terpetakan."
        ),
        pilih(
          "Keputusan: VPC",
          "Desain VPC yang benar untuk aplikasi perusahaan apa?",
          [
            ["ALB di subnet publik, aplikasi dan database di subnet privat, security group seminimal aliran, Flow Logs aktif", true, "Benar. Hanya pintu depan yang terekspos, sisanya berlapis."],
            ["Semua di subnet publik agar mudah diakses tim", false, "Belum tepat. Kemudahan tim adalah kemudahan penyerang."],
            ["Satu security group terbuka untuk semua agar tidak error", false, "Belum tepat. Error koneksi diperbaiki dengan aturan sempit, bukan membuka semua."],
          ],
          ["Lapisan jaringan mengikuti kebutuhan paparan.", "Security group adalah firewall per sumber daya."],
          "Subnet berlapis dan security group sempit membatasi jangkauan penyerang.",
          "Desain VPC berlapis disetujui."
        ),
        isi(
          "Tantangan: terapkan VPC",
          "Isi aturan jaringan AWS perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Akses admin ke server", terima: ["Lewat SSM Session Manager/bastion terkendali, bukan SSH terbuka internet"], opsi: ["SSH terbuka 0.0.0.0/0 dengan password", "Lewat SSM Session Manager/bastion terkendali, bukan SSH terbuka internet", "RDP terbuka untuk semua"] },
            { label: "Egress dari subnet privat", terima: ["Lewat NAT dengan pemantauan, tujuan dibatasi seperlunya"], opsi: ["Lewat NAT dengan pemantauan, tujuan dibatasi seperlunya", "Bebas ke mana pun tanpa catatan", "Dimatikan total termasuk update keamanan"] },
          ],
          "Akses admin: {0}. Egress: {1}.",
          ["Admin tidak perlu pintu terbuka ke internet.", "Egress terpantau menangkap eksfiltrasi."],
          "Akses admin terkendali dan egress terpantau menutup jalur jaringan utama.",
          "Aturan jaringan AWS tercatat."
        ),
      ],
      "VPC berlapis: pintu depan di subnet publik, aplikasi dan database di privat, security group seminimal aliran, Flow Logs aktif.",
      ["Hanya pintu depan yang terekspos", "Security group seminimal aliran", "Flow Logs membuat lalu lintas terlihat"]
    ),
    // CloudTrail
    sesi(
      "CloudTrail: siapa melakukan apa",
      "Sebuah bucket berubah jadi publik minggu lalu dan tidak ada yang tahu siapa mengubahnya. CloudTrail hanya aktif di satu region dan log-nya bisa dihapus admin biasa.",
      "Kamu bisa menangani CloudTrail pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: CloudTrail",
          "Tandai kelemahan pencatatan CloudTrail perusahaan.",
          ["Keadaan", "Keterangan"],
          [
            ["Trail hanya di satu region", "aktivitas region lain buta"],
            ["Log bisa dihapus/dimodifikasi admin biasa", "bukti bisa dihilangkan"],
            ["Tidak ada alert untuk perubahan sensitif", "kejadian lewat diam-diam"],
            ["Trail multi-region ke bucket khusus terkunci", "praktik benar"],
            ["Tidak ada yang meninjau log secara berkala", "catatan tak berguna"],
          ],
          [0, 1, 2, 4],
          ["Log yang bisa dihapus pelaku bukan bukti.", "CloudTrail mencatat panggilan API: siapa, apa, kapan."],
          "Trail satu region dengan log yang bisa dihapus membuat perubahan bucket publik tidak terlacak.",
          "Kelemahan CloudTrail terpetakan."
        ),
        pilih(
          "Keputusan: CloudTrail",
          "Konfigurasi CloudTrail yang benar apa?",
          [
            ["Trail multi-region organisasi, log ke bucket khusus dengan Object Lock dan enkripsi, alert perubahan sensitif", true, "Benar. Lengkap, tak bisa diubah, dan terpantau."],
            ["Trail di region utama saja agar hemat", false, "Belum tepat. Penyerang senang memakai region yang tidak dipantau."],
            ["Log disimpan di bucket yang sama dengan data aplikasi", false, "Belum tepat. Yang menguasai aplikasi bisa menghapus jejaknya."],
          ],
          ["Bukti harus lengkap dan tidak bisa diubah pelaku.", "Alert mengubah log pasif jadi deteksi aktif."],
          "Multi-region, terkunci, terenkripsi, dan dialert adalah standar CloudTrail.",
          "Konfigurasi CloudTrail baru disetujui."
        ),
        isi(
          "Tantangan: terapkan CloudTrail",
          "Isi keputusan pemantauan AWS perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perubahan sensitif (policy, bucket publik, root login)", terima: ["Alert seketika ke tim keamanan"], opsi: ["Alert seketika ke tim keamanan", "Dicatat saja tanpa alert", "Diketahui saat audit tahunan"] },
            { label: "Retensi log", terima: ["Cukup panjang untuk investigasi, sesuai kebutuhan hukum"], opsi: ["Cukup panjang untuk investigasi, sesuai kebutuhan hukum", "7 hari agar hemat", "Dihapus tiap bulan"] },
          ],
          "Perubahan sensitif: {0}. Retensi log: {1}.",
          ["Serangan sering baru ketahuan berminggu-minggu kemudian.", "Alert seketika memangkas waktu reaksi."],
          "Alert dan retensi cukup membuat CloudTrail benar-benar berguna saat insiden.",
          "Kebijakan pemantauan AWS tercatat."
        ),
      ],
      "CloudTrail multi-region dengan log terkunci terenkripsi dan alert perubahan sensitif menjawab siapa melakukan apa. Log yang bisa dihapus pelaku bukan bukti.",
      ["Trail multi-region organisasi", "Log terkunci dan terenkripsi", "Alert perubahan sensitif"]
    ),
    // Deteksi Ancaman
    sesi(
      "Deteksi ancaman di AWS",
      "Akun AWS perusahaan tidak punya deteksi ancaman. Access key yang bocor dipakai menambang kripto semalam dan baru ketahuan dari tagihan.",
      "Kamu bisa menangani Deteksi Ancaman pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Deteksi Ancaman",
          "Tandai sinyal ancaman AWS yang seharusnya terdeteksi dini.",
          ["Sinyal", "Keterangan"],
          [
            ["Access key dipakai dari negara asing tiba-tiba", "kredensial bocor"],
            ["Lonjakan instance GPU di region tak biasa", "penambangan kripto"],
            ["Panggilan API enumerasi IAM besar-besaran", "pengintaian"],
            ["Deploy terjadwal dari pipeline resmi", "aktivitas normal"],
            ["Upaya mematikan CloudTrail/GuardDuty", "penyerang menutup mata"],
          ],
          [0, 1, 2, 4],
          ["Perilaku menyimpang dari pola normal akun.", "GuardDuty menganalisis log untuk ancaman yang dikenal dan anomali."],
          "Key asing, lonjakan GPU, enumerasi IAM, dan upaya mematikan deteksi adalah sinyal kompromi akun.",
          "Sinyal ancaman AWS terpetakan."
        ),
        pilih(
          "Keputusan: Deteksi Ancaman",
          "Lapisan deteksi yang tepat untuk akun ini apa?",
          [
            ["GuardDuty aktif semua region, alert diteruskan ke tim, respons otomatis untuk temuan kritis tertentu", true, "Benar. Deteksi terkelola plus tindak lanjut manusia/otomatis."],
            ["Cek tagihan tiap akhir bulan saja", false, "Belum tepat. Tagihan adalah deteksi paling lambat dan mahal."],
            ["Matikan semua access key agar tidak ada yang bocor", false, "Belum tepat. Beban kerja butuh kredensial; yang benar role dan deteksi."],
          ],
          ["Deteksi harus berjalan sebelum tagihan datang.", "Alert tanpa tindak lanjut hanya menumpuk."],
          "GuardDuty menyeluruh dengan alert dan respons memangkas waktu kompromi.",
          "GuardDuty diaktifkan di semua region dengan jalur alert."
        ),
        isi(
          "Tantangan: terapkan Deteksi Ancaman",
          "Isi keputusan respons ancaman AWS. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Access key terindikasi bocor", terima: ["Dinonaktifkan segera, aktivitasnya ditinjau, diganti bila perlu"], opsi: ["Dinonaktifkan segera, aktivitasnya ditinjau, diganti bila perlu", "Ditunggu sampai pemiliknya mengaku", "Dibiarkan sampai rotasi jadwal"] },
            { label: "Batas biaya dan kuota", terima: ["Budget alert dan batas layanan untuk menahan penyalahgunaan"], opsi: ["Budget alert dan batas layanan untuk menahan penyalahgunaan", "Tanpa batas agar bisnis fleksibel", "Hanya dicek saat tagihan datang"] },
          ],
          "Key bocor: {0}. Batas biaya: {1}.",
          ["Kecepatan menonaktifkan key menentukan kerugian.", "Budget alert adalah deteksi cadangan yang murah."],
          "Respons key cepat dan budget alert membatasi dampak kompromi akun.",
          "Kebijakan deteksi dan respons AWS tercatat."
        ),
      ],
      "GuardDuty di semua region dengan alert dan respons menangkap kredensial bocor dan penyalahgunaan akun sebelum tagihan yang memberi tahu.",
      ["GuardDuty semua region", "Alert harus ditindaklanjuti", "Budget alert sebagai cadangan"]
    ),
    // KMS
    sesi(
      "KMS: kunci enkripsi terkelola",
      "Data perusahaan di S3 dan database terenkripsi dengan kunci bawaan, tetapi tidak ada yang tahu siapa boleh memakai kunci itu dan apakah pemakaiannya tercatat.",
      "Kamu bisa menangani KMS pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: KMS",
          "Tandai hal yang perlu dipastikan pada pengelolaan kunci KMS.",
          ["Pertanyaan audit", "Keterangan"],
          [
            ["Siapa saja yang boleh memakai kunci untuk dekripsi", "kebijakan kunci"],
            ["Apakah pemakaian kunci tercatat di CloudTrail", "audit penggunaan"],
            ["Apakah rotasi kunci otomatis aktif", "kebersihan kunci"],
            ["Warna ikon kunci di konsol", "tidak relevan"],
            ["Apakah kunci terpisah per aplikasi/lingkungan", "pemisahan dampak"],
          ],
          [0, 1, 2, 4],
          ["Enkripsi sekuat pengelolaan kuncinya.", "Kebijakan kunci menentukan siapa bisa membuka data."],
          "Tanpa kejelasan pemakai, audit, rotasi, dan pemisahan kunci, enkripsi hanya rasa aman semu.",
          "Pertanyaan audit KMS terpetakan."
        ),
        pilih(
          "Keputusan: KMS",
          "Pengelolaan KMS yang benar untuk data sensitif perusahaan apa?",
          [
            ["Kunci terkelola pelanggan per aplikasi/lingkungan, kebijakan kunci seminimal pemakai, rotasi otomatis, pemakaian teraudit", true, "Benar. Kunci adalah kontrol akses tersendiri."],
            ["Satu kunci untuk semua data agar sederhana", false, "Belum tepat. Satu kunci bocor membuka semuanya."],
            ["Berikan hak dekripsi ke semua pengembang agar tidak terhambat", false, "Belum tepat. Hak dekripsi sama dengan hak membaca data."],
          ],
          ["Siapa memegang kunci, dia membaca data.", "Pisahkan kunci menurut dampak kebocoran."],
          "Kunci per aplikasi dengan kebijakan sempit dan audit menjaga enkripsi berarti.",
          "Desain KMS perusahaan disetujui."
        ),
        isi(
          "Tantangan: terapkan KMS",
          "Isi kebijakan kunci perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penghapusan kunci KMS", terima: ["Masa tunggu dan persetujuan berlapis, dialert"], opsi: ["Masa tunggu dan persetujuan berlapis, dialert", "Bisa dihapus siapa pun seketika", "Tidak pernah dipikirkan"] },
            { label: "Kunci untuk data sangat sensitif", terima: ["Pertimbangkan HSM/CloudHSM sesuai kebutuhan regulasi"], opsi: ["Pertimbangkan HSM/CloudHSM sesuai kebutuhan regulasi", "Simpan kunci di spreadsheet tim", "Satu kunci bersama vendor"] },
          ],
          "Penghapusan kunci: {0}. Data sangat sensitif: {1}.",
          ["Kunci terhapus berarti data terenkripsi hilang selamanya.", "Kebutuhan regulasi menentukan tingkat perlindungan kunci."],
          "Penghapusan terkendali dan perlindungan sesuai sensitivitas menjaga kunci tetap aman.",
          "Kebijakan KMS tercatat."
        ),
      ],
      "KMS: kunci per aplikasi/lingkungan, kebijakan seminimal pemakai, rotasi otomatis, pemakaian teraudit di CloudTrail. Hak dekripsi adalah hak membaca data.",
      ["Enkripsi sekuat pengelolaan kunci", "Kunci terpisah per dampak", "Pemakaian kunci teraudit"]
    ),
    // SCP
    sesi(
      "SCP: pagar organisasi AWS",
      "Perusahaan punya banyak akun AWS. Satu akun pengembangan pernah mematikan CloudTrail dan membuat bucket publik, dan tidak ada pagar yang mencegahnya.",
      "Kamu bisa menangani SCP pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        kode(
          "Perbaiki konfigurasi: SCP",
          "Perbaiki Service Control Policy ini agar menolak mematikan CloudTrail dan menolak membuat bucket publik lewat Block Public Access yang dimatikan. Tambahkan aksi yang dilarang.",
          "json",
          "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Sid\": \"LindungiAudit\",\n    \"Effect\": \"Deny\",\n    \"Action\": [\n      \"cloudtrail:StopLogging\"\n    ],\n    \"Resource\": \"*\"\n  }]\n}",
          [
            ["Menolak StopLogging", "cloudtrail:StopLogging"],
            ["Menolak DeleteTrail", "cloudtrail:DeleteTrail"],
            ["Menolak mematikan Block Public Access", "s3:PutAccountPublicAccessBlock"],
            ["Effect Deny", "\"Effect\":\\s*\"Deny\""],
          ],
          "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Sid\": \"LindungiAudit\",\n    \"Effect\": \"Deny\",\n    \"Action\": [\n      \"cloudtrail:StopLogging\",\n      \"cloudtrail:DeleteTrail\",\n      \"s3:PutAccountPublicAccessBlock\"\n    ],\n    \"Resource\": \"*\"\n  }]\n}",
          ["SCP Deny adalah pagar yang tidak bisa dilompati admin akun.", "Tambahkan DeleteTrail dan PutAccountPublicAccessBlock ke daftar Deny."],
          "SCP menolak mematikan audit dan membuka akses publik di semua akun anggota, siapa pun adminnya.",
          "SCP pelindung audit dan akses publik terpasang di organisasi."
        ),
        pilih(
          "Keputusan: SCP",
          "Kenapa SCP lebih kuat daripada kebijakan IAM di tiap akun?",
          [
            ["SCP membatasi hak maksimum semua akun anggota dan tidak bisa dilompati admin akun itu sendiri", true, "Benar. Pagar organisasi di atas admin akun."],
            ["SCP membuat aplikasi lebih cepat", false, "Belum tepat. SCP soal batas hak, bukan kinerja."],
            ["SCP menggantikan semua kebijakan IAM", false, "Belum tepat. SCP pagar maksimum; IAM tetap mengatur hak di dalamnya."],
          ],
          ["SCP adalah langit-langit hak, bukan pemberian hak.", "Admin akun tidak bisa mengubah pagar organisasi."],
          "SCP menjaga garis merah organisasi walau admin akun berniat melanggarnya.",
          "Peran SCP dipahami dan diterima tim platform."
        ),
        isi(
          "Tantangan: terapkan SCP",
          "Isi garis merah organisasi AWS perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Region yang boleh dipakai", terima: ["Hanya region yang disetujui perusahaan"], opsi: ["Hanya region yang disetujui perusahaan", "Semua region bebas", "Region termurah tiap bulan"] },
            { label: "Akun baru", terima: ["Dibuat lewat proses organisasi dengan pagar dan logging sejak lahir"], opsi: ["Dibuat lewat proses organisasi dengan pagar dan logging sejak lahir", "Siapa pun boleh buat akun sendiri", "Akun pribadi karyawan untuk kerja"] },
          ],
          "Region: {0}. Akun baru: {1}.",
          ["Pagar berlaku sejak akun lahir.", "Region tak terpakai adalah tempat penyerang bersembunyi."],
          "Garis merah SCP dan akun terkendali menjaga organisasi tetap rapi.",
          "Kebijakan organisasi AWS tercatat."
        ),
      ],
      "SCP adalah pagar hak maksimum organisasi yang tidak bisa dilompati admin akun: lindungi audit, akses publik, dan region yang disetujui.",
      ["SCP = langit-langit hak organisasi", "Admin akun tidak bisa melompatinya", "Pagar sejak akun lahir"]
    ),
    // Well-Architected Security
    sesi(
      "Well-Architected Security Pillar",
      "Perusahaan ingin menilai keamanan AWS-nya secara menyeluruh, bukan tambal sulam per temuan. Mereka memakai Security Pillar AWS Well-Architected sebagai kerangka.",
      "Kamu bisa menangani Well-Architected Security pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Well-Architected Security",
          "Tandai area yang dinilai Security Pillar pada tinjauan ini.",
          ["Area penilaian", "Keterangan"],
          [
            ["Fondasi akun dan identitas (IAM, root, organisasi)", "fondasi"],
            ["Deteksi: logging, pemantauan, alert", "melihat kejadian"],
            ["Perlindungan infrastruktur dan data", "jaringan dan enkripsi"],
            ["Respons insiden yang terlatih", "siap saat kejadian"],
            ["Warna tema konsol AWS", "tidak dinilai"],
          ],
          [0, 1, 2, 3],
          ["Pilar keamanan menilai fondasi sampai respons.", "Kerangka mencegah titik buta antar kontrol."],
          "Fondasi, deteksi, perlindungan infrastruktur/data, dan respons insiden adalah area inti Security Pillar.",
          "Area tinjauan Well-Architected terpetakan."
        ),
        urut(
          "Urutkan proses: Well-Architected Security",
          "Urutkan cara memakai tinjauan Well-Architected untuk perbaikan nyata.",
          [
            "Nilai keadaan saat ini per area pilar dengan bukti",
            "Identifikasi risiko tertinggi dan celah fondasi",
            "Susun perbaikan berprioritas risiko dengan pemilik dan tenggat",
            "Kerjakan perbaikan dan ukur ulang",
            "Jadwalkan tinjauan berkala agar tidak mundur lagi",
          ],
          ["Mulai dari bukti keadaan saat ini.", "Prioritas berdasarkan risiko, bukan kemudahan."],
          "Nilai, prioritaskan risiko, perbaiki dengan pemilik, ukur ulang, tinjau berkala.",
          "Rencana tinjauan Well-Architected disepakati."
        ),
        isi(
          "Tantangan: terapkan Well-Architected Security",
          "Isi keputusan tata kelola keamanan AWS perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Tinjauan keamanan", terima: ["Berkala dengan tindak lanjut berprioritas risiko"], opsi: ["Berkala dengan tindak lanjut berprioritas risiko", "Sekali saat migrasi dulu", "Hanya setelah insiden"] },
            { label: "Temuan tanpa pemilik", terima: ["Diberi pemilik dan tenggat, dipantau sampai selesai"], opsi: ["Diberi pemilik dan tenggat, dipantau sampai selesai", "Dibiarkan di laporan", "Dihapus agar laporan bersih"] },
          ],
          "Tinjauan: {0}. Temuan: {1}.",
          ["Temuan tanpa pemilik tidak akan pernah selesai.", "Kerangka hanya berguna bila ditindaklanjuti."],
          "Tinjauan berkala dan kepemilikan temuan mengubah kerangka jadi perbaikan nyata.",
          "Tata kelola keamanan AWS tercatat."
        ),
      ],
      "Security Pillar Well-Architected menilai fondasi, identitas, deteksi, perlindungan infrastruktur/data, dan respons insiden. Nilai dengan bukti, prioritaskan risiko, tinjau berkala.",
      ["Kerangka mencegah titik buta", "Prioritas berdasarkan risiko", "Temuan wajib punya pemilik"]
    ),
  ],
}
