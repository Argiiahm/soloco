/* Dokumentasi lengkap course baru bagian 2 (Fase BE-DOK-2):
   Microservices dan Message Queue dan System Design untuk Backend.
   Urutan array sama dengan urutan lesson di backend-be6.ts. Materi
   parafrase original Bahasa Indonesia, grounded ke dokumentasi
   RabbitMQ, Kafka, PostgreSQL, dan Redis. */
import type { BeDocs } from "./backend-data"

const RABBIT_AMQP: [string, string] = [
  "RabbitMQ, konsep AMQP",
  "https://www.rabbitmq.com/tutorials/amqp-concepts",
]
const RABBIT_CONFIRMS: [string, string] = [
  "RabbitMQ, acknowledgement dan publisher confirms",
  "https://www.rabbitmq.com/docs/confirms",
]
const KAFKA_DOCS: [string, string] = [
  "Apache Kafka, dokumentasi",
  "https://kafka.apache.org/documentation/",
]
const PG_HA: [string, string] = [
  "PostgreSQL, High Availability dan replikasi",
  "https://www.postgresql.org/docs/current/high-availability.html",
]
const REDIS_CACHE: [string, string] = [
  "Redis, pola cache-aside",
  "https://redis.io/docs/latest/develop/use-cases/cache-aside",
]

export const DOCS_BE6B: Record<string, BeDocs[]> = {
  "microservices-queue": [
    {
      definisi:
        "Monolith modular adalah satu aplikasi terdeploy dengan module berbatas jelas di dalamnya. Microservices memecahnya menjadi service mandiri yang terdeploy terpisah. Pemecahan membayar biaya jaringan, konsistensi terdistribusi, dan operasi yang lebih rumit demi skala tim dan beban yang mandiri.",
      sintaks: {
        lang: "text",
        code: "Monolith modular: satu deploy, module berbatas\nMicroservices: banyak deploy, database dan rilis mandiri\nPecah saat bukti: tim saling menunggu, skala bagian berbeda jauh",
      },
      tabel: {
        judul: "Perbandingan monolith dan microservices",
        kolom: ["Aspek", "Monolith modular", "Microservices"],
        baris: [
          ["Deploy", "Satu kesatuan", "Mandiri per service"],
          [
            "Transaksi",
            "Satu database, ACID mudah",
            "Saga dan konsistensi akhirnya",
          ],
          [
            "Debug",
            "Satu proses, stack trace utuh",
            "Trace lintas service wajib",
          ],
          [
            "Skala beban",
            "Seluruh aplikasi bersama",
            "Per service sesuai kebutuhan",
          ],
          ["Skala tim", "Satu tim sampai beberapa", "Banyak tim mandiri"],
          ["Biaya operasi", "Rendah", "Tinggi: gateway, broker, observability"],
        ],
      },
      hasil:
        "Keputusan arsitektur berdasarkan bukti beban dan tim, dengan pemicu tertulis untuk meninjaunya kembali.",
      contoh: {
        lang: "text",
        code: "Tim 3 orang, 500 pesanan per hari: monolith modular\nTim 30 orang, 5 tim produk: pertimbangkan pecah per kemampuan bisnis",
        output: "arsitektur mengikuti skala organisasi dan beban",
      },
      error: [
        [
          "Memecah karena tren",
          "Biaya terdistribusi tanpa manfaat. Mulai monolith modular.",
        ],
        [
          "Monolith tanpa batas module",
          "Pecahan nanti menyakitkan. Jaga batas sejak awal.",
        ],
        [
          "Service terlalu kecil",
          "Chatty dan rapuh. Pecah per kemampuan bisnis.",
        ],
      ],
      catatan: [
        "Batas module yang bersih adalah investasi untuk masa depan.",
        "Satu tim kecil mengoperasikan banyak service adalah beban nyata.",
        "Catat keputusan dan pemicu peninjauan sebagai ADR.",
      ],
      refs: [RABBIT_AMQP],
    },
    {
      definisi:
        "Batas service mengikuti kemampuan bisnis dan kepemilikan data: tiap service memiliki tabelnya sendiri dan service lain mengakses lewat API atau event, tidak pernah query langsung. Data yang dibutuhkan lintas service disalin sebagai fakta saat kejadian atau diminta lewat API.",
      sintaks: {
        lang: "text",
        code: "Katalog -> produk, kategori\nPesanan -> pesanan, item (harga satuan tersalin)\nPembayaran -> transaksi\nNotifikasi -> tanpa data bisnis, mendengar event\nAturan: tidak ada query lintas database",
      },
      tabel: {
        judul: "Prinsip batas service",
        kolom: ["Prinsip", "Arti", "Contoh"],
        baris: [
          [
            "Per kemampuan bisnis",
            "Bukan per lapisan teknis",
            "Katalog, pesanan, pembayaran.",
          ],
          [
            "Data dimiliki satu service",
            "Satu penulis kebenaran",
            "Produk hanya diubah katalog.",
          ],
          [
            "Akses lewat API/event",
            "Kontrak eksplisit",
            "Harga diminta API katalog.",
          ],
          [
            "Salin fakta kejadian",
            "Riwayat stabil",
            "Harga satuan di item pesanan.",
          ],
          [
            "Kontrak berversi",
            "Perubahan tidak mematahkan",
            "Event v1 dan v2 berdampingan.",
          ],
        ],
      },
      hasil:
        "Service bisa berubah dan terdeploy mandiri tanpa mengoordinasikan skema database bersama.",
      contoh: {
        lang: "text",
        code: "Pesanan butuh harga: panggil API katalog, salin ke item\nBukan: SELECT harga FROM katalog.produk",
        output: "kemandirian service terjaga",
      },
      error: [
        [
          "Database bersama antar service",
          "Kopling tersembunyi menghapus manfaat pemecahan.",
        ],
        [
          "Service per tabel",
          "Terlalu kecil dan chatty. Kelompokkan per kemampuan.",
        ],
        [
          "Kontrak event berubah diam-diam",
          "Consumer pecah. Versi dan uji kontrak.",
        ],
      ],
      catatan: [
        "Gambar kepemilikan data sebelum menulis kode service.",
        "Duplikasi data yang disengaja lebih baik daripada kopling database.",
        "Nama event dan API memakai bahasa bisnis.",
      ],
      refs: [RABBIT_AMQP],
    },
    {
      definisi:
        "Komunikasi sinkron antar service menunggu jawaban lewat HTTP atau gRPC. Setiap panggilan wajib timeout, retry terbatas dengan backoff untuk kegagalan sementara, dan circuit breaker agar kegagalan satu service tidak menyeret pemanggilnya dalam antrean.",
      sintaks: {
        lang: "ts",
        code: 'const respons = await fetch(`${KATALOG_URL}/produk/${id}`, {\n  signal: AbortSignal.timeout(2000),\n  headers: { "x-request-id": requestId },\n});',
      },
      tabel: {
        judul: "Pengaman panggilan sinkron",
        kolom: ["Pengaman", "Mencegah", "Panduan"],
        baris: [
          [
            "Timeout",
            "Menunggu selamanya",
            "Lebih kecil dari batas request pengguna.",
          ],
          [
            "Retry backoff",
            "Kegagalan sementara",
            "Maksimal 3, hanya idempoten atau 5xx jaringan.",
          ],
          [
            "Circuit breaker",
            "Membanjiri service mati",
            "Buka sirkuit, gagal cepat, coba berkala.",
          ],
          [
            "Bulkhead",
            "Satu dependensi menghabiskan semua",
            "Batas konkurensi per dependensi.",
          ],
          [
            "Fallback",
            "Pengalaman rusak total",
            "Data cache atau pesan jujur.",
          ],
          [
            "Request id",
            "Penelusuran putus",
            "Teruskan ke semua panggilan keluar.",
          ],
        ],
      },
      hasil:
        "Kegagalan satu service terisolasi: pemanggil gagal cepat dengan jelas atau memakai fallback, bukan menggantung berantai.",
      contoh: {
        lang: "text",
        code: "Katalog lambat: timeout 2 detik, retry 2 kali, circuit terbuka\nPesanan membalas 503 jujur dalam 5 detik, bukan menggantung 60 detik",
        output: "kegagalan terisolasi dan terlihat",
      },
      error: [
        ["Tanpa timeout", "Thread dan koneksi menumpuk menunggu service mati."],
        [
          "Retry operasi tidak idempoten",
          "Pesanan atau pembayaran ganda. Idempotency key wajib.",
        ],
        ["Retry tanpa backoff", "Badai retry memperparah service yang sakit."],
      ],
      catatan: [
        "gRPC cocok untuk panggilan internal bervolume dan kontrak ketat; HTTP lebih sederhana dan mudah di-debug.",
        "Anggaran timeout dibagi antar langkah rantai panggilan.",
        "Uji perilaku saat dependensi dimatikan, bukan hanya saat sehat.",
      ],
      refs: [RABBIT_AMQP],
    },
    {
      definisi:
        "Komunikasi asinkron lewat RabbitMQ memisahkan publisher dan consumer dengan exchange dan queue. Publisher mengirim pesan ke exchange dengan routing key, binding mengarahkannya ke queue, consumer mengambil dan mengakui setelah memproses.",
      sintaks: {
        lang: "ts",
        code: 'await channel.assertExchange("toko", "topic", { durable: true });\nchannel.publish("toko", "pesanan.dibuat", Buffer.from(JSON.stringify(event)), { persistent: true });\nawait channel.assertQueue("notifikasi.pesanan", { durable: true });\nawait channel.bindQueue("notifikasi.pesanan", "toko", "pesanan.dibuat");',
      },
      tabel: {
        judul: "Konsep RabbitMQ",
        kolom: ["Konsep", "Peran", "Catatan"],
        baris: [
          ["Exchange direct", "Routing key persis", "Satu tujuan pasti."],
          ["Exchange topic", "Pola routing key", "pesanan.* atau pesanan.#."],
          ["Exchange fanout", "Ke semua queue terikat", "Siaran tanpa kunci."],
          [
            "Queue durable",
            "Bertahan restart broker",
            "Bersama pesan persistent.",
          ],
          [
            "Binding",
            "Aturan exchange ke queue",
            "Menentukan siapa menerima apa.",
          ],
          [
            "Prefetch",
            "Batas pesan belum ack per consumer",
            "Mengatur beban dan keadilan.",
          ],
        ],
      },
      hasil:
        "Pengirim selesai seketika dan penerima memproses dengan kecepatannya. Penerima yang mati tidak menghilangkan pesan; antrean menampungnya.",
      contoh: {
        lang: "text",
        code: "pesanan.dibuat -> exchange toko -> queue notifikasi, queue statistik\ndua consumer membaca event yang sama dari queue masing-masing",
        output: "satu event, banyak pendengar mandiri",
      },
      error: [
        [
          "Queue tidak durable dan pesan tidak persistent",
          "Restart broker menghilangkan pesan.",
        ],
        [
          "Satu queue untuk semua pendengar",
          "Mereka berebut pesan. Queue per pendengar untuk siaran.",
        ],
        [
          "Payload event raksasa",
          "Kirim id dan fakta penting, ambil detail lewat API.",
        ],
      ],
      catatan: [
        "Nama routing key bahasa bisnis: domain.kejadian.",
        "Publisher confirms memastikan broker menerima pesan penting.",
        "Pantau panjang queue dan umur pesan tertua.",
      ],
      refs: [RABBIT_AMQP, RABBIT_CONFIRMS],
    },
    {
      definisi:
        "Acknowledgement memberi tahu broker pesan selesai diproses dan boleh dihapus. Nack tanpa requeue mengirim pesan gagal ke dead letter queue lewat dead letter exchange. Karena pengiriman minimal sekali, consumer harus idempoten terhadap duplikat.",
      sintaks: {
        lang: "ts",
        code: 'await channel.assertQueue("pekerjaan.email", {\n  durable: true,\n  deadLetterExchange: "toko.dlx",\n  deadLetterRoutingKey: "pekerjaan.gagal",\n});\nchannel.consume("pekerjaan.email", async (msg) => {\n  try { await proses(msg); channel.ack(msg); }\n  catch { channel.nack(msg, false, false); }\n});',
      },
      tabel: {
        judul: "Mekanisme keandalan consumer",
        kolom: ["Mekanisme", "Perilaku", "Catatan"],
        baris: [
          [
            "ack setelah proses",
            "Pesan dihapus broker",
            "Ack sebelum proses berisiko hilang.",
          ],
          [
            "nack requeue true",
            "Pesan kembali ke antrean",
            "Bisa berputar selamanya bila selalu gagal.",
          ],
          [
            "nack requeue false",
            "Ke dead letter exchange",
            "Untuk ditinjau manusia.",
          ],
          [
            "Retry dengan TTL antrean tunda",
            "Coba lagi setelah jeda",
            "Backoff tanpa memblokir consumer.",
          ],
          [
            "Tabel event terproses",
            "Duplikat dikenali",
            "Idempotensi consumer.",
          ],
          [
            "Prefetch terbatas",
            "Beban consumer terkendali",
            "Misalnya 10 pesan bersamaan.",
          ],
        ],
      },
      hasil:
        "Tidak ada pesan hilang diam-diam dan tidak ada pesan beracun yang memutar selamanya; kegagalan berakhir di DLQ yang terpantau.",
      contoh: {
        lang: "text",
        code: "Email gagal 5 kali dengan backoff -> DLQ pekerjaan.gagal\nOperator memperbaiki alamat, memutar ulang pesan dari DLQ",
        output: "kegagalan terlihat dan bisa dipulihkan",
      },
      error: [
        [
          "Ack otomatis sebelum proses",
          "Consumer mati berarti pesan hilang. Ack manual.",
        ],
        [
          "Requeue tanpa batas",
          "Pesan beracun memblokir antrean. Batasi dan DLQ.",
        ],
        [
          "Consumer tidak idempoten",
          "Duplikat mengirim email dua kali. Catat event terproses.",
        ],
      ],
      catatan: [
        "Alert saat DLQ bertambah.",
        "Payload DLQ menyertakan sebab gagal dan jumlah percobaan.",
        "Uji consumer dengan pesan duplikat dan pesan rusak.",
      ],
      refs: [RABBIT_CONFIRMS, RABBIT_AMQP],
    },
    {
      definisi:
        "Kafka adalah log event terdistribusi: topic terbagi partition berurutan, producer menulis dengan kunci, consumer group membaca dengan offset masing-masing. Event tersimpan selama retensi dan bisa diputar ulang oleh pembaca baru.",
      sintaks: {
        lang: "bash",
        code: "kafka-topics.sh --create --topic pesanan-dibuat \\\n  --partitions 6 --replication-factor 3 \\\n  --bootstrap-server kafka:9092",
      },
      tabel: {
        judul: "Konsep Kafka",
        kolom: ["Konsep", "Arti", "Catatan"],
        baris: [
          ["Topic", "Aliran event sejenis", "pesanan-dibuat."],
          [
            "Partition",
            "Satuan urutan dan paralel",
            "Kunci menentukan partition.",
          ],
          ["Offset", "Posisi baca per group", "Disimpan Kafka, bisa di-reset."],
          [
            "Consumer group",
            "Pembaca yang berbagi partition",
            "Group berbeda membaca mandiri.",
          ],
          [
            "Replication factor",
            "Salinan partition",
            "3 untuk ketahanan produksi.",
          ],
          [
            "Retensi",
            "Lama event disimpan",
            "Hari sampai selamanya untuk log penting.",
          ],
        ],
      },
      hasil:
        "Aliran event bervolume besar terbaca paralel oleh banyak group mandiri, dan pembaca baru bisa memutar ulang riwayat.",
      contoh: {
        lang: "text",
        code: "Group notifikasi offset 15230, group analitik offset 14980\nkeduanya membaca topic yang sama tanpa saling mengganggu",
        output: "satu log, banyak pembaca mandiri",
      },
      error: [
        [
          "Tanpa kunci pesan",
          "Urutan per pengguna tidak terjaga. Kunci adalah entitasnya.",
        ],
        [
          "Partition terlalu sedikit",
          "Paralelisme consumer terbatas. Rencanakan sejak awal.",
        ],
        [
          "Consumer lambat tertinggal jauh",
          "Pantau consumer lag dan tambah anggota group.",
        ],
      ],
      catatan: [
        "Kafka untuk aliran event dan pemutaran ulang; RabbitMQ untuk antrean pekerjaan dan routing.",
        "Skema event berversi dengan registry bila banyak produsen.",
        "Exactly-once rumit; rancang idempoten di consumer.",
      ],
      refs: [KAFKA_DOCS],
    },
    {
      definisi:
        "Transactional outbox menyimpan event ke tabel outbox dalam transaksi database yang sama dengan perubahan bisnis, lalu relay menerbitkannya ke broker. Saga mengoordinasikan langkah lintas service dengan kompensasi saat langkah berikutnya gagal.",
      sintaks: {
        lang: "ts",
        code: 'await prisma.$transaction(async (tx) => {\n  const pesanan = await tx.pesanan.create({ data });\n  await tx.outbox.create({ data: { jenis: "pesanan.dibuat", payload: { pesananId: pesanan.id } } });\n});',
      },
      tabel: {
        judul: "Pola konsistensi terdistribusi",
        kolom: ["Pola", "Menjamin", "Catatan"],
        baris: [
          [
            "Outbox",
            "Data dan event lahir bersama",
            "Relay menerbitkan minimal sekali.",
          ],
          [
            "Relay polling",
            "Membaca outbox belum terkirim",
            "Tandai terkirim setelah broker ack.",
          ],
          [
            "Saga koreografi",
            "Service bereaksi pada event",
            "Sederhana, alur tersebar.",
          ],
          [
            "Saga orkestrasi",
            "Koordinator mengatur langkah",
            "Alur terlihat, koordinator kritis.",
          ],
          [
            "Kompensasi",
            "Membatalkan makna langkah",
            "Transaksi baru, bukan rollback.",
          ],
          [
            "Consumer idempoten",
            "Duplikat aman",
            "Pasangan wajib pengiriman minimal sekali.",
          ],
        ],
      },
      hasil:
        "Tidak ada pesanan tanpa event dan tidak ada event tanpa pesanan. Kegagalan lintas service berakhir konsisten lewat kompensasi.",
      contoh: {
        lang: "text",
        code: "Pembayaran gagal -> event pembayaran.gagal\n-> stok dikembalikan, pesanan dibatalkan",
        output: "saga berakhir konsisten tanpa transaksi terdistribusi",
      },
      error: [
        [
          "Menerbitkan event setelah commit tanpa outbox",
          "Proses mati di tengah menghilangkan event.",
        ],
        [
          "Kompensasi tidak idempoten",
          "Pengembalian stok ganda. Jaga dengan kunci.",
        ],
        [
          "Saga tanpa batas waktu",
          "Langkah menggantung selamanya. Timeout dan alert.",
        ],
      ],
      catatan: [
        "Bersihkan outbox terkirim berkala.",
        "Urutan event per entitas dijaga kunci partition atau routing.",
        "Gambar saga dan kompensasinya sebelum mengimplementasikan.",
      ],
      refs: [RABBIT_CONFIRMS],
    },
    {
      definisi:
        "API gateway adalah pintu masuk tunggal di depan service: routing, autentikasi awal, rate limit, dan terminasi TLS. Ia meneruskan konteks observability seperti request id dan traceparent agar permintaan bisa diikuti lintas service.",
      sintaks: {
        lang: "yaml",
        code: "routes:\n  - path: /api/produk/**\n    service: katalog\n  - path: /api/pesanan/**\n    service: pesanan\n    auth: wajib\n  - path: /api/auth/**\n    service: auth\n    rateLimit: 20/menit",
      },
      tabel: {
        judul: "Tugas gateway dan batasnya",
        kolom: ["Tugas gateway", "Contoh", "Bukan tugas gateway"],
        baris: [
          ["Routing", "Path ke service pemilik", "Logika bisnis."],
          [
            "Auth awal",
            "Validasi JWT, tolak tanpa token",
            "Otorisasi rinci per data.",
          ],
          ["Rate limit", "Per IP dan per pengguna", "Akses database service."],
          [
            "TLS dan header keamanan",
            "HTTPS, HSTS",
            "Transformasi bisnis rumit.",
          ],
          [
            "Konteks observability",
            "request id, traceparent",
            "Menyimpan keadaan sesi bisnis.",
          ],
        ],
      },
      hasil:
        "Klien mengenal satu alamat stabil sementara service di belakang bebas berubah, dan setiap permintaan terlacak ujung ke ujung.",
      contoh: {
        lang: "bash",
        code: "curl -si https://api.contoh.id/api/produk | grep -i x-request-id",
        output: "x-request-id: 9f2c1a4e, sama di log gateway dan katalog",
      },
      error: [
        [
          "Gateway menjadi monolith baru",
          "Logika bisnis menumpuk di gateway. Kembalikan ke service.",
        ],
        ["Konteks tidak diteruskan", "Penelusuran putus di pintu masuk."],
        [
          "Satu gateway tanpa redundansi",
          "Titik gagal tunggal. Jalankan beberapa instance.",
        ],
      ],
      catatan: [
        "Backend for frontend memisahkan gateway per jenis klien bila kebutuhan berbeda jauh.",
        "Versi API diatur di gateway dan service bersama.",
        "Ukur latensi tambahan gateway; harus kecil.",
      ],
      refs: [RABBIT_AMQP],
    },
  ],
  "system-design": [
    {
      definisi:
        "System design dimulai dari klarifikasi kebutuhan fungsional, non-fungsional terukur, skala, dan batasan, sebelum memilih teknologi. Kerangkanya: klarifikasi, estimasi, API, model data, arsitektur tingkat tinggi, pendalaman titik rawan, dan trade-off.",
      sintaks: {
        lang: "text",
        code: "1 Klarifikasi kebutuhan dan skala\n2 Estimasi beban dan penyimpanan\n3 API dan model data\n4 Arsitektur tingkat tinggi\n5 Pendalaman: cache, database, antrean\n6 Trade-off dan titik pecah",
      },
      tabel: {
        judul: "Kebutuhan non-fungsional terukur",
        kolom: ["Aspek", "Contoh terukur", "Memengaruhi"],
        baris: [
          ["Latensi", "p95 di bawah 200 ms", "Cache, index, kedekatan data."],
          ["Ketersediaan", "99,9 persen", "Redundansi, failover."],
          [
            "Konsistensi",
            "Stok kuat, katalog akhirnya",
            "Transaksi lawan cache.",
          ],
          ["Skala baca/tulis", "Baca 50 kali tulis", "Replika dan cache."],
          [
            "Ketahanan data",
            "Tidak ada pesanan hilang",
            "Cadangan, replikasi sinkron seperlunya.",
          ],
        ],
      },
      hasil:
        "Desain menjawab kebutuhan yang jelas dengan angka, dan setiap pilihan teknologi bisa ditunjuk alasannya.",
      contoh: {
        lang: "text",
        code: "Tautan pendek: alihan p95 di bawah 50 ms, baca 100 kali tulis\nKesimpulan awal: cache mendominasi jalur pengalihan",
        output: "kebutuhan mengarahkan arsitektur",
      },
      error: [
        [
          "Langsung menggambar teknologi",
          "Tanpa angka, desain adalah tebakan.",
        ],
        [
          "Non-fungsional kabur seperti cepat dan aman",
          "Beri angka dan batas.",
        ],
        ["Tidak menyebut di luar cakupan", "Lingkup melebar tanpa kendali."],
      ],
      catatan: [
        "Tulis asumsi secara eksplisit agar bisa ditantang.",
        "Desain sederhana yang memenuhi angka mengalahkan desain megah.",
        "Titik pecah pertama selalu disebut beserta mitigasinya.",
      ],
      refs: [PG_HA],
    },
    {
      definisi:
        "Estimasi kapasitas mengubah pengguna dan aktivitas menjadi request per detik, penyimpanan, dan bandwidth dengan orde besaran yang benar. Puncak dihitung dua sampai tiga kali rata-rata, dan hasilnya menentukan apakah satu server cukup atau perlu skala horizontal.",
      sintaks: {
        lang: "text",
        code: "Request per detik = request harian / 86.400\nPuncak = rata-rata x 3\nPenyimpanan = baris per hari x ukuran baris x hari retensi",
      },
      tabel: {
        judul: "Angka pegangan estimasi",
        kolom: ["Besaran", "Pegangan", "Catatan"],
        baris: [
          [
            "Detik per hari",
            "86.400, bulatkan 100 ribu",
            "Untuk hitung cepat.",
          ],
          [
            "Satu baris pesanan",
            "1 sampai 2 KB",
            "Termasuk item dan index kasar.",
          ],
          [
            "PostgreSQL tunggal",
            "Ribuan query sederhana per detik",
            "Tergantung query dan perangkat.",
          ],
          [
            "Redis",
            "Puluhan ribu operasi per detik",
            "Di memori, satu utas per shard.",
          ],
          [
            "Faktor puncak",
            "2 sampai 3 kali rata-rata",
            "Promosi bisa jauh lebih tinggi.",
          ],
        ],
      },
      hasil:
        "Keputusan arsitektur berdasar angka: kapan cache cukup, kapan replika perlu, dan kapan sharding benar-benar dipaksa.",
      contoh: {
        lang: "text",
        code: "2 juta pesanan per bulan = sekitar 0,8 per detik, puncak 2,4\nKesimpulan: satu PostgreSQL cukup lama, fokus baca katalog",
        output: "estimasi mencegah pembangunan berlebihan",
      },
      error: [
        ["Ketepatan semu", "Orde besaran cukup; jangan berpura-pura presisi."],
        ["Lupa faktor puncak", "Sistem runtuh tepat saat promosi."],
        ["Mengabaikan pertumbuhan", "Hitung satu dan tiga tahun."],
      ],
      catatan: [
        "Tulis asumsi di samping angka.",
        "Bandingkan estimasi dengan metrik nyata setelah berjalan.",
        "Penyimpanan termasuk index, cadangan, dan retensi.",
      ],
      refs: [PG_HA],
    },
    {
      definisi:
        "Load balancer membagi trafik ke instance aplikasi yang sehat. Aplikasi stateless tidak menyimpan sesi, berkas, atau cache penting di instance, sehingga instance bisa ditambah, dikurangi, dan diganti tanpa kehilangan keadaan.",
      sintaks: {
        lang: "text",
        code: "Klien -> Load Balancer -> API 1, API 2, API 3\nKeadaan bersama: PostgreSQL, Redis, object storage\nHealthcheck menentukan penerima trafik",
      },
      tabel: {
        judul: "Keadaan yang harus keluar instance",
        kolom: ["Keadaan", "Tempat yang benar", "Alasan"],
        baris: [
          [
            "Sesi login",
            "JWT dan refresh token database",
            "Instance mana pun melayani.",
          ],
          [
            "Berkas unggahan",
            "Object storage",
            "Tidak hilang saat instance berganti.",
          ],
          ["Cache", "Redis bersama", "Konsisten antar instance."],
          [
            "Pekerjaan terjadwal",
            "Pemimpin tunggal atau antrean",
            "Tidak berjalan dobel per instance.",
          ],
          [
            "Konfigurasi",
            "Environment dan secret manager",
            "Sama di semua instance.",
          ],
        ],
      },
      hasil:
        "Scaling horizontal menjadi menambah instance, dan deploy bergantian berjalan tanpa downtime.",
      contoh: {
        lang: "text",
        code: "Trafik naik 3 kali: tambah instance dari 2 ke 6\nTidak ada migrasi sesi karena stateless",
        output: "kapasitas mengikuti trafik",
      },
      error: [
        [
          "Sticky session menutupi keadaan lokal",
          "Rapuh saat instance mati. Keluarkan keadaan.",
        ],
        [
          "Healthcheck terlalu longgar",
          "Instance sakit tetap menerima trafik.",
        ],
        [
          "Pekerjaan cron berjalan di tiap instance",
          "Efek ganda. Gunakan pemimpin atau antrean.",
        ],
      ],
      catatan: [
        "Load balancer juga mengakhiri TLS dan mengatur timeout.",
        "Uji mematikan satu instance di tengah trafik.",
        "Autoscaling berdasarkan CPU dan latensi, dengan batas aman.",
      ],
      refs: [PG_HA],
    },
    {
      definisi:
        "Caching berlapis menaruh data dekat pembaca: CDN di tepi jaringan, header HTTP cache, Redis di aplikasi, dan cache proses untuk data sangat panas. Setiap lapisan punya TTL dan invalidasi yang disadari, dan data pribadi tidak masuk cache bersama.",
      sintaks: {
        lang: "text",
        code: "GET /produk publik: CDN 60 detik, Redis 60 detik, PostgreSQL sumber\nGET /pesanan pribadi: Cache-Control private, no-store",
      },
      tabel: {
        judul: "Lapisan cache",
        kolom: ["Lapisan", "Jarak", "Cocok untuk"],
        baris: [
          ["CDN", "Dekat pengguna global", "Aset dan respons publik."],
          ["HTTP cache", "Browser dan proxy", "Header Cache-Control dan ETag."],
          ["Redis", "Satu lompatan jaringan lokal", "Katalog, sesi, hitungan."],
          [
            "Cache proses",
            "Di memori instance",
            "Konfigurasi dan data sangat panas kecil.",
          ],
          [
            "Cache database",
            "Buffer pool PostgreSQL",
            "Otomatis, dibantu index yang benar.",
          ],
        ],
      },
      hasil:
        "Mayoritas baca dilayani tanpa menyentuh database, latensi turun, dan database fokus pada tulisan serta baca yang benar-benar baru.",
      contoh: {
        lang: "bash",
        code: "curl -si https://api.contoh.id/produk | grep -i cache",
        output: "cache-control: public, max-age=60, stale-while-revalidate=30",
      },
      error: [
        [
          "Data pribadi di CDN",
          "Kebocoran antar pengguna. Private dan no-store.",
        ],
        [
          "Tanpa invalidasi",
          "Data basi membingungkan. Hapus saat tulis plus TTL.",
        ],
        [
          "Cache stampede",
          "Banyak request mengisi ulang bersamaan. Kunci pengisian dan stale-while-revalidate.",
        ],
      ],
      catatan: [
        "Ukur hit rate tiap lapisan.",
        "TTL bervariasi acak mencegah kedaluwarsa serentak.",
        "Cache adalah optimasi; kebenaran tetap di database.",
      ],
      refs: [REDIS_CACHE],
    },
    {
      definisi:
        "Scaling database berjalan bertahap: query dan index yang benar, cache, connection pool, replika baca, partisi, dan terakhir sharding. Tiap tahap menjawab bukti bottleneck tertentu dan menambah kerumitan yang harus dioperasikan.",
      sintaks: {
        lang: "text",
        code: "Index dan EXPLAIN -> cache -> replika baca -> partisi -> sharding\nTulis ke primary, baca berat ke replika dengan kesadaran lag",
      },
      tabel: {
        judul: "Tahap scaling database",
        kolom: ["Tahap", "Menjawab", "Biaya"],
        baris: [
          [
            "Index dan query",
            "Query lambat tertentu",
            "Rendah, selalu pertama.",
          ],
          [
            "Cache Redis",
            "Baca panas berulang",
            "Invalidasi harus dipikirkan.",
          ],
          [
            "Replika baca",
            "Beban baca besar",
            "Replication lag dan baca basi sesaat.",
          ],
          ["Partisi", "Tabel sangat besar", "Manajemen partisi dan arsip."],
          [
            "Sharding",
            "Tulis dan ukuran melewati satu mesin",
            "Join dan transaksi lintas shard sulit.",
          ],
        ],
      },
      hasil:
        "Database tumbuh mengikuti bukti, bukan ketakutan, dan tahap mahal hanya diambil saat tahap murah habis.",
      contoh: {
        lang: "text",
        code: "Baca katalog 50 kali tulis: cache dan replika menyelesaikan\nSharding belum dibutuhkan bertahun-tahun",
        output: "tangga scaling dinaiki satu per satu",
      },
      error: [
        [
          "Sharding terlalu dini",
          "Kerumitan permanen untuk masalah yang belum ada.",
        ],
        [
          "Membaca replika setelah menulis",
          "Data baru belum terlihat karena lag. Baca penting ke primary.",
        ],
        ["Index tanpa mengukur", "Tulisan melambat tanpa manfaat terbukti."],
      ],
      catatan: [
        "Kunci shard mengikuti pola query terbanyak.",
        "Connection pooler seperti PgBouncer saat instance aplikasi banyak.",
        "Cadangan dan uji pemulihan tetap wajib di semua tahap.",
      ],
      refs: [PG_HA],
    },
    {
      definisi:
        "Antrean mengeluarkan pekerjaan lambat dari jalur request dan menyerap lonjakan. Worker memproses dengan kecepatan aman, retry backoff menangani kegagalan sementara, dan backpressure menolak beban berlebih secara terkendali.",
      sintaks: {
        lang: "text",
        code: "Request -> simpan -> antrean -> balas cepat\nWorker -> proses -> ack; gagal -> retry backoff -> DLQ\nAlert: umur pekerjaan tertua dan panjang antrean",
      },
      tabel: {
        judul: "Keputusan antrean",
        kolom: ["Keputusan", "Pilihan", "Catatan"],
        baris: [
          [
            "Yang diantrekan",
            "Email, laporan, webhook, gambar",
            "Yang boleh menyusul.",
          ],
          [
            "Yang sinkron",
            "Stok, pembayaran, simpan pesanan",
            "Butuh kepastian seketika.",
          ],
          [
            "Retry",
            "Backoff eksponensial terbatas",
            "Lalu DLQ untuk ditinjau.",
          ],
          [
            "Prioritas",
            "Antrean terpisah per jenis",
            "Yang penting tidak tertahan yang lambat.",
          ],
          [
            "Backpressure",
            "Tolak atau tunda saat penuh",
            "Lebih baik 429 jujur daripada runtuh.",
          ],
        ],
      },
      hasil:
        "Lonjakan menjadi ketertinggalan terukur, bukan kegagalan berantai, dan pengguna mendapat respons cepat.",
      contoh: {
        lang: "text",
        code: "Promosi: pesanan naik 10 kali, antrean email memanjang 20 menit\nAPI tetap 120 ms, worker ditambah untuk mengejar",
        output: "lonjakan diserap antrean",
      },
      error: [
        ["Semua pekerjaan sinkron", "Request menunggu email dan laporan."],
        ["Antrean tanpa alert", "Ketertinggalan tumbuh diam-diam."],
        ["Worker tidak idempoten", "Retry menghasilkan efek ganda."],
      ],
      catatan: [
        "Pantau umur pekerjaan tertua, bukan hanya panjang antrean.",
        "Payload antrean berisi id, bukan data besar atau sensitif.",
        "Skalakan worker horizontal mengikuti ketertinggalan.",
      ],
      refs: [REDIS_CACHE],
    },
    {
      definisi:
        "Teorema CAP menyatakan saat jaringan terpartisi, sistem memilih konsistensi kuat atau ketersediaan untuk operasi tertentu. Praktiknya pilihan dibuat per operasi: stok dan uang konsisten kuat, katalog dan hitungan menerima konsistensi akhirnya. Idempotency membuat pengulangan aman.",
      sintaks: {
        lang: "text",
        code: "Stok dan pembayaran: konsisten kuat, menolak lebih baik daripada salah\nKatalog dan klik: konsistensi akhirnya beberapa detik diterima\nPOST /pesanan + Idempotency-Key: ulangan aman",
      },
      tabel: {
        judul: "Pilihan konsistensi per operasi",
        kolom: ["Operasi", "Pilihan", "Alasan"],
        baris: [
          ["Kurangi stok", "Kuat, transaksi atomik", "Stok negatif merugikan."],
          ["Pembayaran", "Kuat dan idempoten", "Uang tidak boleh ganda."],
          [
            "Baca katalog",
            "Akhirnya, cache 60 detik",
            "Basi sesaat tidak merugikan.",
          ],
          ["Hitungan klik", "Akhirnya, berkelompok", "Perkiraan cukup."],
          [
            "Profil pengguna",
            "Baca setelah tulis ke primary",
            "Pengguna melihat ubahannya sendiri.",
          ],
        ],
      },
      hasil:
        "Sistem tetap tersedia untuk yang toleran dan tetap benar untuk yang kritis, tanpa memaksakan satu pilihan ke semuanya.",
      contoh: {
        lang: "bash",
        code: 'curl -X POST /pesanan -H "Idempotency-Key: 9f2c1a4e" -d \'{"items":[...]}\'',
        output:
          "pengiriman ulang mengembalikan pesanan yang sama, bukan pesanan kedua",
      },
      error: [
        [
          "Konsistensi kuat untuk semua hal",
          "Ketersediaan dan latensi dikorbankan tanpa perlu.",
        ],
        ["Konsistensi akhirnya untuk uang", "Saldo dan stok bisa salah."],
        ["Retry tanpa idempotency", "Efek ganda saat jaringan tidak pasti."],
      ],
      catatan: [
        "Partisi jaringan jarang, tetapi timeout dan retry terjadi tiap hari.",
        "Kunci idempotency disimpan cukup lama, misalnya 24 jam.",
        "Jelaskan pilihan konsistensi ke produk, bukan hanya teknis.",
      ],
      refs: [PG_HA],
    },
    {
      definisi:
        "Studi desain tautan pendek menggabungkan estimasi baca dominan, kode unik dari ID ter-encode base62, pengalihan yang didominasi cache, hitungan klik asinkron, dan scaling database bertahap.",
      sintaks: {
        lang: "text",
        code: "POST /tautan -> simpan, kode = base62(id)\nGET /:kode -> Redis, bila kosong DB, 302\nKlik -> antrean -> worker menambah hitungan berkelompok",
      },
      tabel: {
        judul: "Keputusan desain tautan pendek",
        kolom: ["Keputusan", "Pilihan", "Trade-off"],
        baris: [
          [
            "Kode unik",
            "Base62 dari ID naik",
            "Bisa ditebak berurutan; tambah pengacakan bila perlu.",
          ],
          [
            "Pengalihan",
            "302 lewat cache Redis dan CDN",
            "Basi singkat diterima, klik tetap tercatat asinkron.",
          ],
          [
            "Hitungan klik",
            "Antrean dan penambahan berkelompok",
            "Angka menyusul beberapa detik.",
          ],
          [
            "Database",
            "Index kode, replika baca",
            "Sharding per kode hanya bila terpaksa.",
          ],
          [
            "Ketersediaan",
            "Cache menanggung baca",
            "Database mati sesaat masih mengalihkan dari cache.",
          ],
        ],
      },
      hasil:
        "Pengalihan di bawah 50 ms pada skala besar, pembuatan tautan sederhana, dan titik pecah pertama diketahui beserta mitigasinya.",
      contoh: {
        lang: "bash",
        code: "curl -si https://taut.contoh.id/Ab3x9 | head -3",
        output:
          "HTTP/1.1 302 Found\nlocation: https://contoh.id/artikel-panjang",
      },
      error: [
        [
          "Kode acak tanpa cek tabrakan",
          "Tabrakan menimpa tautan orang. ID ter-encode menjamin unik.",
        ],
        [
          "Hitungan klik sinkron",
          "Pengalihan melambat karena update database. Antrekan.",
        ],
        [
          "Cache tanpa perlindungan stampede",
          "Tautan viral kedaluwarsa bersamaan membanjiri database.",
        ],
      ],
      catatan: [
        "Validasi URL tujuan dan cegah penyalahgunaan untuk phishing.",
        "Tautan kedaluwarsa dan penghapusan adalah fitur produk yang perlu keputusan.",
        "Ukur latensi pengalihan p95 sebagai metrik utama.",
      ],
      refs: [REDIS_CACHE, PG_HA],
    },
  ],
}
