import type { BackendPracticeSpec } from "./practice"
import { beSesi, isi, pilih, tandai, term, urut } from "./practice-build"

/* Fase Praktik Backend 3 (bagian I, penutup): Microservices dan
   Message Queue, System Design untuk Backend. Dua langkah workspace
   per lesson; langkah tantangan dari latihan ngoding lama. */

export const PRACTICE_BACKEND_I: Record<string, BackendPracticeSpec[]> = {
  "microservices-queue": [
    beSesi(
      "Monolith dulu untuk toko kecil",
      "Toko online tim tiga orang dengan 500 pesanan per hari ingin langsung memakai microservices karena terdengar modern.",
      "Kamu bisa memutuskan arsitektur dari bukti dan menyebut pemicu pemecahan.",
      [
        isi(
          "Tulis keputusannya",
          "Pilih keputusan arsitektur toko kecil ini.",
          [
            {
              label: "Keputusan",
              terima: ["modular monolith satu database"],
              opsi: [
                "modular monolith satu database",
                "delapan microservices sejak awal",
                "tanpa struktur sama sekali",
              ],
            },
            {
              label: "Alasan utama",
              terima: ["tim kecil dan beban masih rendah"],
              opsi: [
                "tim kecil dan beban masih rendah",
                "microservices selalu lebih cepat",
                "monolith tidak bisa diuji",
              ],
            },
            {
              label: "Pemicu pecah",
              terima: ["bagian tertentu butuh skala atau tim sendiri"],
              opsi: [
                "bagian tertentu butuh skala atau tim sendiri",
                "bosan dengan monolith",
                "ada framework baru",
              ],
            },
          ],
          "Keputusan: {0}\nAlasan: {1}, transaksi lokal sederhana, deploy satu unit\nPemicu pecah: {2}",
          [
            "Monolith modular titik awal.",
            "Pecah berdasarkan bukti, bukan tren.",
          ],
          "Biaya terdistribusi itu nyata: jaringan, konsistensi, dan observability lintas service.",
          "Tim bergerak cepat tanpa membayar biaya terdistribusi."
        ),
        pilih(
          "Biaya tersembunyi microservices",
          "Apa yang paling sering diremehkan saat memecah service terlalu dini?",
          [
            [
              "Konsistensi data, kegagalan jaringan, dan penelusuran lintas service",
              true,
              "Benar. Tiga hal itu datang bersama pemecahan.",
            ],
            [
              "Nama service yang bagus",
              false,
              "Belum tepat. Itu mudah dan tidak berisiko.",
            ],
            [
              "Jumlah folder proyek",
              false,
              "Belum tepat. Folder bukan biaya operasional.",
            ],
          ],
          [
            "Transaksi lokal berubah jadi saga.",
            "Panggilan fungsi berubah jadi jaringan yang bisa gagal.",
          ],
          "Memahami biaya terdistribusi membuat keputusan pecah jadi sadar.",
          "Pemecahan ditunda sampai buktinya kuat."
        ),
      ],
      "Monolith modular dulu, pecah berdasarkan bukti."
    ),
    beSesi(
      "Batas service kepemilikan data",
      "Service pesanan toko membaca langsung tabel pembayaran dan perubahan skema pembayaran merusak pesanan tanpa peringatan.",
      "Kamu bisa membagi service per kemampuan bisnis dengan data dimiliki masing-masing.",
      [
        tandai(
          "Tandai kepemilikan yang sehat",
          "Klik baris pembagian service dan datanya yang benar.",
          ["Service", "Data dan akses"],
          [
            ["katalog", "memiliki produk, diakses lewat API"],
            ["pesanan", "memiliki pesanan, menerbitkan event pesanan.dibuat"],
            ["pembayaran", "memiliki pembayaran, diakses lewat API dan event"],
            ["notifikasi", "membaca tabel pembayaran langsung"],
            ["semua service", "berbagi satu tabel pengguna bersama"],
          ],
          [0, 1, 2],
          [
            "Tiap service memiliki datanya.",
            "Akses lewat API atau event, bukan query lintas database.",
          ],
          "Kepemilikan data membuat skema bisa berubah tanpa merusak service lain.",
          "Batas service dan datanya terpetakan bersih."
        ),
        pilih(
          "Query lintas database demi cepat",
          "JOIN langsung ke database pembayaran terasa paling cepat. Apa utang jangka panjangnya?",
          [
            [
              "Skema pembayaran terkunci oleh konsumennya dan batas service jadi palsu",
              true,
              "Benar. Itu monolith terdistribusi, yang terburuk dari dua dunia.",
            ],
            [
              "Tidak ada utang",
              false,
              "Belum tepat. Coupling skema adalah utang nyata.",
            ],
            [
              "Database jadi lebih aman",
              false,
              "Belum tepat. Akses langsung memperluas permukaan risiko.",
            ],
          ],
          [
            "Batas tanpa kepemilikan data hanya dekorasi.",
            "API dan event adalah kontraknya.",
          ],
          "Kontrak API dan event melindungi kebebasan berubah tiap service.",
          "Pesanan berhenti membaca tabel pembayaran langsung."
        ),
      ],
      "Pecah per kemampuan bisnis, data dimiliki, akses lewat kontrak."
    ),
    beSesi(
      "HTTP antar service timeout retry",
      "Service pesanan menunggu katalog tanpa batas waktu dan seluruh checkout ikut menggantung saat katalog lambat.",
      "Kamu bisa memasang timeout, retry terbatas dengan backoff, dan meneruskan request id.",
      [
        isi(
          "Susun panggilan amannya",
          "Pilih potongan function ambilProduk antar service.",
          [
            {
              label: "Batas waktu",
              terima: ["AbortSignal.timeout 2000"],
              opsi: [
                "AbortSignal.timeout 2000",
                "tanpa timeout",
                "timeout satu jam",
              ],
            },
            {
              label: "Retry hanya untuk",
              terima: ["error jaringan atau 5xx"],
              opsi: [
                "error jaringan atau 5xx",
                "semua status termasuk 404",
                "tidak pernah retry",
              ],
            },
            {
              label: "Penelusuran diteruskan lewat",
              terima: ["header x-request-id"],
              opsi: [
                "header x-request-id",
                "nama service saja",
                "tidak diteruskan",
              ],
            },
          ],
          "fetch(`${KATALOG_URL}/produk/${id}`, { signal: AbortSignal.timeout(2000), headers: { 'x-request-id': requestId } }) // {0}, {2}\n// retry maks 3 kali backoff 200ms kali percobaan, hanya {1}",
          [
            "Setiap panggilan punya timeout.",
            "Retry hanya kegagalan sementara.",
          ],
          "Timeout dan retry terbatas mengubah kegagalan menggantung jadi kegagalan cepat yang tertangani.",
          "Checkout gagal cepat dengan pesan jelas, bukan menggantung."
        ),
        pilih(
          "Retry POST pembayaran tanpa idempotency",
          "Panggilan pembayaran timeout lalu di-retry otomatis dan pembeli terdebit dua kali. Pengamannya?",
          [
            [
              "Idempotency key agar retry dikenali sebagai operasi yang sama",
              true,
              "Benar. Retry aman hanya untuk operasi idempoten.",
            ],
            [
              "Retry lebih banyak agar pasti berhasil",
              false,
              "Belum tepat. Itu memperbanyak debit ganda.",
            ],
            [
              "Timeout diperpanjang selamanya",
              false,
              "Belum tepat. Menggantung bukan pengaman.",
            ],
          ],
          [
            "Timeout tidak berarti operasi gagal.",
            "Idempotency membuat pengulangan aman.",
          ],
          "Retry dan idempotency adalah pasangan wajib untuk operasi berakibat.",
          "Pembayaran aman di-retry tanpa debit ganda."
        ),
      ],
      "Timeout selalu, retry terbatas, request id diteruskan, idempotency untuk akibat."
    ),
    beSesi(
      "Event RabbitMQ pembayaran",
      "Setelah pembayaran toko berhasil, statistik dan notifikasi harus bereaksi tanpa memperlambat respons pembayaran.",
      "Kamu bisa memakai exchange topic RabbitMQ dengan pesan persistent dan queue durable.",
      [
        urut(
          "Urutkan alur event RabbitMQ",
          "Susun perjalanan event pembayaran.berhasil.",
          [
            "Pembayaran tersimpan dan event diterbitkan ke exchange toko",
            "Exchange topic mengarahkan berdasar routing key",
            "Queue statistik.pembayaran menampung pesan",
            "Consumer memproses lalu ack",
            "Statistik terbarui tanpa memperlambat pembayaran",
          ],
          [
            "Exchange mengarahkan, queue menampung.",
            "Event adalah fakta yang sudah terjadi.",
          ],
          "Antrean memisahkan penerbit dari pendengar dan menampung lonjakan.",
          "Statistik dan notifikasi bereaksi asinkron."
        ),
        isi(
          "Atur ketahanannya",
          "Pilih pengaturan agar event tidak hilang saat broker restart.",
          [
            {
              label: "Exchange dan queue",
              terima: ["durable"],
              opsi: ["durable", "sementara", "tanpa deklarasi"],
            },
            {
              label: "Pesan diterbitkan",
              terima: ["persistent true"],
              opsi: ["persistent true", "di memori saja", "tanpa isi"],
            },
            {
              label: "Isi event",
              terima: ["pesananId dan total"],
              opsi: [
                "pesananId dan total",
                "seluruh database",
                "kata sandi pengguna",
              ],
            },
          ],
          "exchange toko topic {0}\npublish pembayaran.berhasil { pesananId, total } {1} // isi {2}",
          [
            "Durable dan persistent untuk ketahanan.",
            "Isi event secukupnya untuk pendengar.",
          ],
          "Ketahanan broker dan pesan menjaga event melewati restart.",
          "Event pembayaran selamat dari restart broker."
        ),
      ],
      "Exchange mengarahkan, queue menampung, durable dan persistent menjaga."
    ),
    beSesi(
      "Ack DLQ consumer idempoten",
      "Satu pesan email rusak membuat consumer notifikasi toko gagal berulang dan memblokir antrean di belakangnya.",
      "Kamu bisa memakai ack setelah selesai, DLQ untuk pesan beracun, dan consumer idempoten.",
      [
        isi(
          "Susun deklarasi antreannya",
          "Pilih potongan queue pekerjaan email dan DLQ-nya.",
          [
            {
              label: "Queue utama",
              terima: ["pekerjaan.email durable"],
              opsi: [
                "pekerjaan.email durable",
                "antrean sementara",
                "tanpa queue",
              ],
            },
            {
              label: "Pesan gagal diarahkan ke",
              terima: ["deadLetterExchange toko.dlx"],
              opsi: [
                "deadLetterExchange toko.dlx",
                "dibuang diam-diam",
                "kembali selamanya",
              ],
            },
            {
              label: "Ack dilakukan",
              terima: ["setelah kirimEmail berhasil"],
              opsi: [
                "setelah kirimEmail berhasil",
                "sebelum memproses",
                "tidak pernah",
              ],
            },
          ],
          "queue {0} dengan {1} dan deadLetterRoutingKey pekerjaan.gagal\nqueue pekerjaan.gagal durable terikat toko.dlx\nconsumer ack {2}, nack tanpa requeue bila gagal permanen",
          [
            "Ack hanya setelah selesai.",
            "DLQ menampung pesan beracun agar antrean jalan.",
          ],
          "DLQ mengubah pesan beracun dari pemblokir menjadi bahan pemeriksaan.",
          "Email rusak masuk DLQ, antrean lain tetap mengalir."
        ),
        pilih(
          "Pesan terkirim dua kali",
          "Consumer mengirim email lalu crash sebelum ack; pesan diantar ulang dan email terkirim lagi. Pengamannya?",
          [
            [
              "Consumer idempoten: catat id pekerjaan yang sudah diproses",
              true,
              "Benar. Pengiriman minimal sekali adalah kenyataan antrean.",
            ],
            [
              "Ack sebelum mengirim",
              false,
              "Belum tepat. Crash sesudah ack menghilangkan pekerjaan.",
            ],
            [
              "Matikan redelivery",
              false,
              "Belum tepat. Itu menukar duplikat dengan kehilangan.",
            ],
          ],
          [
            "Minimal sekali plus idempoten adalah pasangannya.",
            "Catat yang sudah selesai.",
          ],
          "Idempotency consumer membuat redelivery tidak berakibat ganda.",
          "Email terkirim sekali walau pesan diantar ulang."
        ),
      ],
      "Ack setelah selesai, DLQ untuk beracun, consumer idempoten."
    ),
    beSesi(
      "Kafka topic dan consumer group",
      "Event pesanan toko harus dibaca statistik dan gudang secara mandiri, dan riwayatnya perlu diputar ulang saat ada bug.",
      "Kamu bisa merancang topic Kafka dengan partition, kunci urutan, dan consumer group.",
      [
        isi(
          "Rancang topic-nya",
          "Pilih keputusan rancangan Kafka event pesanan.",
          [
            {
              label: "Kunci pesan",
              terima: ["pesananId menjaga urutan per pesanan"],
              opsi: [
                "pesananId menjaga urutan per pesanan",
                "acak tanpa kunci",
                "nama pembeli",
              ],
            },
            {
              label: "Dua pembaca mandiri",
              terima: ["consumer group statistik dan gudang"],
              opsi: [
                "consumer group statistik dan gudang",
                "satu group berebut",
                "baca tabel langsung",
              ],
            },
            {
              label: "Riwayat disimpan",
              terima: ["retensi beberapa hari untuk replay"],
              opsi: [
                "retensi beberapa hari untuk replay",
                "dihapus setelah dibaca",
                "selamanya tanpa batas",
              ],
            },
          ],
          "Topic: pesanan.events, partition secukupnya untuk paralelisme\nKunci: {0}\nConsumer group: {1}\nRetensi: {2}",
          [
            "Kunci menentukan urutan di dalam partition.",
            "Offset per consumer group membuat pembaca mandiri.",
          ],
          "Kafka adalah log yang bisa diputar ulang, bukan antrean yang mengosongkan diri.",
          "Statistik dan gudang membaca event yang sama secara mandiri."
        ),
        pilih(
          "Urutan global semua pesanan",
          "Tim menuntut urutan global seluruh pesanan dengan satu partition. Apa biayanya?",
          [
            [
              "Paralelisme hilang; urutan per pesanan biasanya yang benar-benar dibutuhkan",
              true,
              "Benar. Kunci pesananId memberi urutan yang relevan.",
            ],
            [
              "Tidak ada biaya",
              false,
              "Belum tepat. Satu partition berarti satu consumer aktif per group.",
            ],
            [
              "Kafka menolak satu partition",
              false,
              "Belum tepat. Boleh, tetapi mengorbankan skala.",
            ],
          ],
          [
            "Urutan yang dibutuhkan biasanya per entitas.",
            "Partition adalah satuan paralelisme.",
          ],
          "Merancang kunci dari kebutuhan urutan menjaga skala dan kebenaran.",
          "Urutan per pesanan terjaga, pemrosesan tetap paralel."
        ),
      ],
      "Topic terbagi partition, kunci menjaga urutan, group membaca mandiri."
    ),
    beSesi(
      "Outbox dan saga pemesanan",
      "Pesanan tersimpan tetapi event-nya gagal terkirim karena broker mati sesaat; stok dan pembayaran jadi tidak sinkron.",
      "Kamu bisa memakai outbox untuk menyatukan data dan event serta saga dengan kompensasi.",
      [
        urut(
          "Urutkan saga pemesanan",
          "Susun langkah saga dan kompensasinya.",
          [
            "Buat pesanan dan tulis event ke outbox satu transaksi",
            "Kurangi stok, terbitkan stok.dikurangi",
            "Proses pembayaran",
            "Pembayaran gagal: kompensasi kembalikan stok",
            "Pesanan ditandai batal dengan event pembatalan",
          ],
          [
            "Outbox menyatukan data dan event.",
            "Saga mengganti transaksi terdistribusi dengan kompensasi.",
          ],
          "Konsistensi akhirnya dicapai lewat langkah lokal dan kompensasi yang jelas.",
          "Kegagalan pembayaran mengembalikan stok secara teratur."
        ),
        pilih(
          "Kirim event setelah commit tanpa outbox",
          "Aplikasi commit pesanan lalu publish event; proses mati di antara keduanya. Apa yang hilang?",
          [
            [
              "Event tidak pernah terkirim dan service lain tidak tahu pesanan ada",
              true,
              "Benar. Outbox menutup celah dua penulisan itu.",
            ],
            [
              "Pesanan ikut terhapus",
              false,
              "Belum tepat. Commit sudah permanen.",
            ],
            [
              "Broker mengirim ulang otomatis",
              false,
              "Belum tepat. Broker tidak tahu event yang belum diterbitkan.",
            ],
          ],
          [
            "Dua penulisan terpisah selalu punya celah crash.",
            "Satu transaksi lokal adalah jawabannya.",
          ],
          "Outbox mengubah masalah dua penulisan menjadi satu transaksi plus relay.",
          "Event pesanan tidak lagi bisa hilang di celah commit."
        ),
      ],
      "Outbox menyatukan data dan event, saga berkompensasi."
    ),
    beSesi(
      "API gateway toko",
      "Klien mobile toko harus tahu alamat katalog, pesanan, dan auth, dan tiap service memasang rate limit sendiri-sendiri.",
      "Kamu bisa memakai gateway untuk mengarahkan dan melindungi tanpa logika bisnis.",
      [
        isi(
          "Rancang gateway-nya",
          "Pilih aturan route gateway toko.",
          [
            {
              label: "Route katalog",
              terima: ["publik dengan rate limit longgar"],
              opsi: [
                "publik dengan rate limit longgar",
                "wajib admin",
                "tanpa batas",
              ],
            },
            {
              label: "Route pesanan",
              terima: ["wajib auth dan rate limit ketat"],
              opsi: [
                "wajib auth dan rate limit ketat",
                "publik bebas",
                "tanpa auth",
              ],
            },
            {
              label: "Header diteruskan",
              terima: ["x-request-id dan traceparent"],
              opsi: [
                "x-request-id dan traceparent",
                "kata sandi pengguna",
                "tidak ada",
              ],
            },
          ],
          "/katalog -> katalog, {0}\n/pesanan -> pesanan, {1}\n/auth -> auth, rate limit login ketat\nteruskan {2}",
          [
            "Gateway mengarahkan dan melindungi.",
            "Konteks trace diteruskan ke service.",
          ],
          "Gateway memberi satu pintu masuk dengan aturan tepi yang konsisten.",
          "Klien cukup tahu satu alamat gateway."
        ),
        pilih(
          "Logika bisnis di gateway",
          "Perhitungan diskon pesanan ditaruh di gateway agar cepat diubah. Apa masalahnya?",
          [
            [
              "Gateway jadi service bisnis tersembunyi yang sulit diuji dan dimiliki",
              true,
              "Benar. Logika bisnis tinggal di service pemiliknya.",
            ],
            [
              "Diskon jadi lebih akurat",
              false,
              "Belum tepat. Akurasi datang dari data pesanan, bukan lokasi kode.",
            ],
            [
              "Gateway menolak perhitungan",
              false,
              "Belum tepat. Gateway bisa menjalankan kode apa pun, itu justru godaan.",
            ],
          ],
          [
            "Gateway untuk tepi: route, auth, rate limit.",
            "Bisnis di service pemilik data.",
          ],
          "Menjaga gateway tipis mencegah monolith baru di pintu masuk.",
          "Diskon kembali ke service pesanan."
        ),
      ],
      "Gateway mengarahkan dan melindungi, tanpa logika bisnis."
    ),
  ],
  "system-design": [
    beSesi(
      "Klarifikasi sebelum solusi",
      "Wawancara desain layanan tautan pendek dimulai dan kandidat langsung menyebut Kafka sebelum tahu kebutuhannya.",
      "Kamu bisa mengklarifikasi kebutuhan fungsional, non-fungsional, skala, dan di luar cakupan lebih dulu.",
      [
        isi(
          "Susun klarifikasinya",
          "Pilih isi klarifikasi desain tautan pendek.",
          [
            {
              label: "Fungsional",
              terima: ["buat tautan, alihkan, hitung klik"],
              opsi: [
                "buat tautan, alihkan, hitung klik",
                "fitur sosial lengkap",
                "editor dokumen",
              ],
            },
            {
              label: "Non-fungsional",
              terima: ["latensi pengalihan rendah dan ketersediaan tinggi"],
              opsi: [
                "latensi pengalihan rendah dan ketersediaan tinggi",
                "secepatnya saja",
                "tanpa target",
              ],
            },
            {
              label: "Skala",
              terima: ["baca jauh lebih besar dari tulis"],
              opsi: [
                "baca jauh lebih besar dari tulis",
                "tulis mendominasi",
                "tidak ditanyakan",
              ],
            },
          ],
          "Fungsional: {0}\nNon-fungsional: {1}\nSkala: {2}\nDi luar cakupan: analitik mendalam dan akun tim",
          ["Klarifikasi sebelum solusi.", "Non-fungsional harus terukur."],
          "Kebutuhan menentukan teknologi, bukan sebaliknya.",
          "Desain berangkat dari kebutuhan yang disepakati."
        ),
        pilih(
          "Teknologi dulu",
          "Kenapa menyebut sharding dan Kafka di menit pertama adalah tanda bahaya?",
          [
            [
              "Solusi dipilih sebelum masalah dan skala diketahui",
              true,
              "Benar. Angka dan kebutuhan yang memandu arsitektur.",
            ],
            [
              "Kafka selalu salah",
              false,
              "Belum tepat. Kafka tepat untuk masalah tertentu.",
            ],
            [
              "Wawancara melarang nama teknologi",
              false,
              "Belum tepat. Urutannya yang penting.",
            ],
          ],
          [
            "Masalah dulu, alat kemudian.",
            "Skala kecil sering cukup dengan yang sederhana.",
          ],
          "Kerangka merancang dimulai dari kebutuhan dan angka.",
          "Teknologi dipilih setelah skala jelas."
        ),
      ],
      "Kebutuhan dulu, teknologi belakangan."
    ),
    beSesi(
      "Estimasi kapasitas pesanan",
      "Layanan pesanan 2 juta per bulan terdengar besar, tetapi tim belum tahu apakah itu 1 atau 1.000 request per detik.",
      "Kamu bisa mengestimasi rata-rata, puncak, dan penyimpanan dengan orde besaran yang benar.",
      [
        isi(
          "Hitung estimasinya",
          "Pilih angka orde besaran yang benar.",
          [
            {
              label: "Rata-rata pesanan",
              terima: ["sekitar 1 per detik"],
              opsi: [
                "sekitar 1 per detik",
                "sekitar 1.000 per detik",
                "sekitar 100.000 per detik",
              ],
            },
            {
              label: "Puncak 3x",
              terima: ["sekitar 3 per detik"],
              opsi: [
                "sekitar 3 per detik",
                "sekitar 300 per detik",
                "sama dengan rata-rata",
              ],
            },
            {
              label: "Penyimpanan setahun",
              terima: ["puluhan GB"],
              opsi: ["puluhan GB", "puluhan petabyte", "beberapa KB"],
            },
          ],
          "Rata-rata: 2 juta / 30 hari / 86.400 detik = {0}\nPuncak: {1}, baca katalog 50x lipat\nPenyimpanan: 2 juta x 2 KB x 12 = {2}\nKesimpulan: satu database terindeks cukup, fokus ke baca katalog",
          [
            "Orde besaran yang benar lebih penting dari desimal.",
            "Hitung puncak, bukan hanya rata-rata.",
          ],
          "Angka memandu arsitektur dan sering menunjukkan kesederhanaan cukup.",
          "Tim berhenti merancang untuk skala yang tidak ada."
        ),
        term(
          "Hitung rata-rata per detik",
          "Ketik perintah shell menghitung 2000000 pesanan dibagi detik dalam 30 hari.",
          "$ (kalkulator shell)",
          ["^echo\\s+.*2000000.*2592000.*$"],
          [
            "30 hari adalah 2.592.000 detik.",
            "echo $((2000000 / 2592000)) atau echo 2000000/2592000",
          ],
          "Estimasi kasar yang dihitung mengalahkan kesan besar yang menakutkan.",
          "Rata-rata di bawah satu pesanan per detik terbukti.",
          [
            [
              "^echo\\s+2000000$",
              "Pembaginya belum ikut; bagi dengan detik dalam sebulan.",
            ],
          ]
        ),
      ],
      "Estimasi orde besaran memandu arsitektur yang proporsional."
    ),
    beSesi(
      "Load balancer stateless",
      "API toko satu instance kewalahan saat promo dan sesi pengguna tersimpan di memori instance itu.",
      "Kamu bisa men-scale ke tiga instance dengan load balancer dan keadaan di layanan bersama.",
      [
        tandai(
          "Tandai yang harus keluar dari instance",
          "Klik baris keadaan yang harus pindah agar instance stateless.",
          ["Keadaan", "Tempat baru"],
          [
            ["sesi login", "Redis atau token JWT"],
            ["berkas unggahan", "object storage bersama"],
            ["cache lokal per instance", "Redis bersama"],
            ["kode aplikasi", "tetap di image tiap instance"],
            ["log lokal saja", "dikirim ke pengumpul log"],
          ],
          [0, 1, 2, 4],
          [
            "Keadaan di layanan bersama.",
            "Instance yang bisa dibuang kapan pun adalah tujuan.",
          ],
          "Stateless membuat load balancer bebas mengarahkan request ke instance mana pun.",
          "Tiga instance melayani promo tanpa sesi hilang."
        ),
        urut(
          "Urutkan deploy tanpa downtime",
          "Susun pergantian versi di belakang load balancer.",
          [
            "Instance versi baru start dan lulus healthcheck",
            "Load balancer mulai mengirim request ke versi baru",
            "Instance lama berhenti menerima request baru",
            "Request lama yang berjalan diselesaikan",
            "Instance lama dimatikan",
          ],
          [
            "Healthcheck menentukan instance menerima lalu lintas.",
            "Drain sebelum mati.",
          ],
          "Deploy bergantian menjaga layanan tetap tersedia selama pergantian.",
          "Versi baru melayani tanpa downtime."
        ),
      ],
      "Load balancer plus healthcheck, keadaan di layanan bersama."
    ),
    beSesi(
      "Caching berlapis katalog",
      "Katalog toko dibaca 50 kali lebih sering daripada diubah, tetapi tiap pembacaan menghantam database.",
      "Kamu bisa menyusun cache CDN, HTTP, dan Redis dengan invalidasi dan perlindungan stampede.",
      [
        isi(
          "Susun lapisan cache-nya",
          "Pilih strategi cache katalog toko.",
          [
            {
              label: "Lapisan terluar",
              terima: ["CDN dengan TTL dan header cache"],
              opsi: [
                "CDN dengan TTL dan header cache",
                "database langsung",
                "cache di klien saja",
              ],
            },
            {
              label: "Lapisan aplikasi",
              terima: ["Redis cache-aside invalidasi saat berubah"],
              opsi: [
                "Redis cache-aside invalidasi saat berubah",
                "cache tanpa TTL",
                "salinan di tiap instance",
              ],
            },
            {
              label: "Data pribadi",
              terima: ["tidak di-cache bersama"],
              opsi: [
                "tidak di-cache bersama",
                "di CDN publik",
                "di Redis tanpa batas",
              ],
            },
          ],
          "CDN: {0}\nRedis: {1}\nStampede: kunci muat ulang satu proses atau TTL acak\nPribadi: {2}",
          ["CDN, HTTP, Redis berlapis.", "Invalidasi disadari sejak desain."],
          "Tiap lapisan menyerap pembacaan sebelum mencapai database.",
          "Katalog cepat dan database terlindungi."
        ),
        pilih(
          "Cache stampede saat TTL habis",
          "Key produk terlaris kedaluwarsa dan ribuan request bersamaan menghantam database. Pengamannya?",
          [
            [
              "Satu proses memuat ulang dengan kunci, sisanya menunggu atau memakai nilai lama sesaat",
              true,
              "Benar. Stampede dicegah dengan koordinasi muat ulang.",
            ],
            [
              "Hapus cache katalog",
              false,
              "Belum tepat. Itu membuat semua request menghantam database selalu.",
            ],
            [
              "TTL dibuat selamanya",
              false,
              "Belum tepat. Harga basi selamanya bukan jawaban.",
            ],
          ],
          [
            "Kedaluwarsa serentak adalah masalah koordinasi.",
            "TTL acak menyebar kedaluwarsa.",
          ],
          "Perlindungan stampede adalah bagian dari desain cache skala besar.",
          "Database selamat saat key populer kedaluwarsa."
        ),
      ],
      "Cache berlapis dengan invalidasi, anti stampede, dan data pribadi terpisah."
    ),
    beSesi(
      "Scaling database bertahap",
      "Bacaan toko 50 kali tulisan dan database mulai lambat; usulan pertama langsung sharding ke 16 server.",
      "Kamu bisa mengurutkan scaling database dari index sampai sharding sebagai langkah terakhir.",
      [
        urut(
          "Urutkan tahap scaling database",
          "Susun langkah dari yang termurah sampai terakhir.",
          [
            "Perbaiki query dan tambah index",
            "Tambahkan cache untuk bacaan panas",
            "Tambahkan replika baca",
            "Partisi tabel besar berdasarkan waktu",
            "Sharding bila semua tahap habis",
          ],
          ["Index dan cache sebelum replika.", "Sharding langkah terakhir."],
          "Tiap tahap lebih murah dan kurang berisiko daripada tahap berikutnya.",
          "Database bernapas tanpa sharding prematur."
        ),
        isi(
          "Tentukan risiko replikanya",
          "Pilih keputusan replika baca dan kunci shard.",
          [
            {
              label: "Replika baca untuk",
              terima: ["bacaan katalog yang toleran basi sesaat"],
              opsi: [
                "bacaan katalog yang toleran basi sesaat",
                "cek stok checkout",
                "saldo pembayaran",
              ],
            },
            {
              label: "Risiko replika",
              terima: ["replication lag data belum sampai"],
              opsi: [
                "replication lag data belum sampai",
                "data berlipat ganda",
                "query lebih lambat selalu",
              ],
            },
            {
              label: "Kunci shard bila terpaksa",
              terima: ["penggunaId menyebar merata"],
              opsi: [
                "penggunaId menyebar merata",
                "tanggal hari ini saja",
                "status pesanan",
              ],
            },
          ],
          "Replika: {0}, risiko {1}\nShard: {2} agar beban tersebar dan query pengguna lokal",
          [
            "Replication lag disadari per operasi.",
            "Kunci shard menentukan sebaran dan lokalitas query.",
          ],
          "Scaling database adalah tangga, bukan lompatan ke sharding.",
          "Bacaan terdistribusi dengan risiko lag yang dipahami."
        ),
      ],
      "Index, cache, replika, partisi, sharding terakhir."
    ),
    beSesi(
      "Antrean notifikasi skala",
      "Promo toko memicu 100 ribu notifikasi dan request checkout ikut menunggu pengiriman email dan WhatsApp.",
      "Kamu bisa memisahkan pekerjaan asinkron ke antrean dengan retry, DLQ, dan alert umur antrean.",
      [
        isi(
          "Rancang antreannya",
          "Pilih keputusan antrean notifikasi toko.",
          [
            {
              label: "Masuk antrean",
              terima: ["email dan WhatsApp notifikasi"],
              opsi: [
                "email dan WhatsApp notifikasi",
                "cek stok checkout",
                "pembayaran",
              ],
            },
            {
              label: "Tetap sinkron",
              terima: ["pembuatan pesanan dan pembayaran"],
              opsi: [
                "pembuatan pesanan dan pembayaran",
                "laporan bulanan",
                "email promo",
              ],
            },
            {
              label: "Gagal berulang",
              terima: ["retry backoff lalu DLQ"],
              opsi: [
                "retry backoff lalu DLQ",
                "retry tanpa henti",
                "diam-diam dibuang",
              ],
            },
          ],
          "Antrean: {0}\nSinkron: {1}\nLonjakan 10x: antrean menampung, worker ditambah\nGagal: {2}\nAlert: umur pesan tertua dan panjang antrean",
          [
            "Pekerjaan lambat keluar request.",
            "Alert umur antrean, bukan hanya panjangnya.",
          ],
          "Antrean menyerap lonjakan dan memisahkan kegagalan notifikasi dari checkout.",
          "Checkout tetap cepat saat notifikasi menumpuk."
        ),
        pilih(
          "Antrean makin tua",
          "Panjang antrean stabil tetapi umur pesan tertua naik terus. Artinya?",
          [
            [
              "Worker tidak mengejar laju masuk atau tersangkut pesan bermasalah",
              true,
              "Benar. Umur antrean adalah metrik dampak ke pengguna.",
            ],
            [
              "Sistem sehat karena panjang stabil",
              false,
              "Belum tepat. Pesan lama berarti notifikasi terlambat.",
            ],
            [
              "Tambahkan pesan ke antrean",
              false,
              "Belum tepat. Itu memperparah tumpukan.",
            ],
          ],
          [
            "Umur pesan adalah keterlambatan yang dirasakan.",
            "Panjang saja bisa menipu.",
          ],
          "Alert umur antrean menangkap kemacetan yang panjang antrean sembunyikan.",
          "Worker ditambah sebelum notifikasi basi."
        ),
      ],
      "Pekerjaan lambat ke antrean, retry backoff, DLQ, alert umur."
    ),
    beSesi(
      "Idempotency anti pesanan ganda",
      "Pembeli menekan bayar dua kali saat jaringan lambat dan tercipta dua pesanan untuk keranjang yang sama.",
      "Kamu bisa memakai idempotency key yang disimpan bersama pesanan dalam satu transaksi.",
      [
        urut(
          "Urutkan logika idempotency",
          "Susun penanganan pembuatan pesanan dengan idempotency key.",
          [
            "Terima header idempotency-key dari klien",
            "Periksa tabel idempotency berdasar kunci dan pengguna",
            "Bila ada, kembalikan pesanan tersimpan",
            "Bila belum, buat pesanan dan simpan kunci satu transaksi",
            "Retry berikutnya mengembalikan hasil yang sama",
          ],
          [
            "Kunci plus pengguna adalah identitas operasi.",
            "Simpan kunci dan hasil dalam satu transaksi.",
          ],
          "Idempotency mengubah pengulangan yang tak terhindarkan menjadi aman.",
          "Tekan bayar dua kali tetap satu pesanan."
        ),
        isi(
          "Pilih konsistensinya",
          "Tentukan konsistensi per operasi toko.",
          [
            {
              label: "Stok dan pembayaran",
              terima: ["konsistensi kuat"],
              opsi: ["konsistensi kuat", "akhirnya saja", "tanpa jaminan"],
            },
            {
              label: "Statistik penjualan",
              terima: ["konsistensi akhirnya toleran"],
              opsi: [
                "konsistensi akhirnya toleran",
                "kuat selalu",
                "tidak boleh basi sedetik",
              ],
            },
            {
              label: "Partisi jaringan",
              terima: ["CAP memilih ketersediaan atau konsistensi per operasi"],
              opsi: [
                "CAP memilih ketersediaan atau konsistensi per operasi",
                "keduanya penuh selalu",
                "abaikan partisi",
              ],
            },
          ],
          "Stok/pembayaran: {0}\nStatistik: {1}\nCAP: {2}",
          [
            "Konsistensi dipilih per operasi.",
            "Yang toleran basi tidak perlu membayar harga konsistensi kuat.",
          ],
          "Desain yang matang membedakan operasi kritis dan yang toleran.",
          "Checkout kuat, statistik santai, keduanya disengaja."
        ),
      ],
      "Idempotency key anti ganda, konsistensi dipilih per operasi."
    ),
    beSesi(
      "Desain tautan pendek lengkap",
      "Studi penutup: layanan tautan pendek dengan pengalihan yang didominasi bacaan dan klik yang harus dihitung tanpa memperlambat pengalihan.",
      "Kamu bisa menyusun desain lengkap: API, kode unik, model data, cache pengalihan, dan klik asinkron.",
      [
        isi(
          "Susun desainnya",
          "Pilih potongan desain tautan pendek skala besar.",
          [
            {
              label: "Kode unik dari",
              terima: ["ID ter-encode base62"],
              opsi: [
                "ID ter-encode base62",
                "acak tanpa cek tabrakan",
                "judul halaman",
              ],
            },
            {
              label: "Jalur pengalihan",
              terima: ["cache Redis sebelum database"],
              opsi: [
                "cache Redis sebelum database",
                "database selalu",
                "hitung klik dulu",
              ],
            },
            {
              label: "Hitungan klik",
              terima: ["asinkron lewat antrean"],
              opsi: [
                "asinkron lewat antrean",
                "update sinkron tiap klik",
                "tidak dihitung",
              ],
            },
          ],
          "API: POST /tautan, GET /{kode}\nKode: {0}\nModel: kode, url tujuan, dibuatPada\nPengalihan: {1}\nKlik: {2}\nScaling: replika baca dan cache, titik pecah pertama database tulis",
          [
            "Pengalihan didominasi cache.",
            "Klik dihitung asinkron agar pengalihan cepat.",
          ],
          "Desain lengkap menyatukan API, data, cache, antrean, dan titik pecah.",
          "Tautan pendek mengalihkan cepat dan klik terhitung rapi."
        ),
        pilih(
          "Titik pecah pertama",
          "Bacaan pengalihan naik 100 kali lipat. Bagian mana yang pecah lebih dulu dan mitigasinya?",
          [
            [
              "Database bacaan; mitigasi cache berlapis dan replika baca",
              true,
              "Benar. Jalur baca adalah beban dominan tautan pendek.",
            ],
            [
              "Pembuatan kode; tambah karakter acak",
              false,
              "Belum tepat. Tulis jauh lebih kecil dari baca.",
            ],
            [
              "Antrean klik; matikan hitungan",
              false,
              "Belum tepat. Antrean justru menyerap lonjakan klik.",
            ],
          ],
          [
            "Skala baca lawan tulis menentukan titik pecah.",
            "Cache adalah mitigasi pertama jalur baca.",
          ],
          "Menyebut titik pecah dan mitigasi adalah penutup desain yang matang.",
          "Desain siap tumbuh mengikuti beban pengalihan."
        ),
      ],
      "Kode unik, pengalihan ber-cache, klik asinkron, titik pecah disadari."
    ),
  ],
}
