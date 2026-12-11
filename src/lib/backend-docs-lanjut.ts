/* Dokumentasi lengkap lanjutan bersama (Fase BE-DOK-2): Database
   Lanjutan dan Redis, Docker dari Nol. Urutan array sama dengan
   urutan lesson di backend-be5.ts. Materi parafrase original Bahasa
   Indonesia, grounded ke dokumentasi PostgreSQL, Redis, dan Docker. */
import type { BeDocs } from "./backend-data"

const PG_INDEX: [string, string] = [
  "PostgreSQL, Indexes",
  "https://www.postgresql.org/docs/current/indexes.html",
]
const PG_EXPLAIN: [string, string] = [
  "PostgreSQL, Using EXPLAIN",
  "https://www.postgresql.org/docs/current/using-explain.html",
]
const PG_TX: [string, string] = [
  "PostgreSQL, Transaction Isolation",
  "https://www.postgresql.org/docs/current/transaction-iso.html",
]
const PG_LOCK: [string, string] = [
  "PostgreSQL, Explicit Locking",
  "https://www.postgresql.org/docs/current/explicit-locking.html",
]
const REDIS_TYPES: [string, string] = [
  "Redis, Data types",
  "https://redis.io/docs/latest/develop/data-types/",
]
const REDIS_CACHE: [string, string] = [
  "Redis, Cache-aside pattern",
  "https://redis.io/docs/latest/develop/use-cases/cache-aside",
]
const DOCKERFILE: [string, string] = [
  "Docker, Dockerfile reference",
  "https://docs.docker.com/reference/dockerfile/",
]
const DOCKER_MULTI: [string, string] = [
  "Docker, Multi-stage builds",
  "https://docs.docker.com/build/building/multi-stage/",
]
const COMPOSE: [string, string] = [
  "Docker Compose, dokumentasi",
  "https://docs.docker.com/compose/",
]
const COMPOSE_START: [string, string] = [
  "Docker Compose, urutan startup",
  "https://docs.docker.com/compose/how-tos/startup-order/",
]

export const DOCS_LANJUT: Record<string, BeDocs[]> = {
  "database-lanjutan-redis": [
    {
      definisi:
        "Index adalah struktur tambahan, biasanya B-tree, yang membuat pencarian dan pengurutan kolom tertentu jauh lebih cepat dengan biaya ruang dan tulisan yang sedikit lebih lambat. Index dibuat dari query nyata yang lambat, bukan menebak semua kolom.",
      sintaks: {
        lang: "sql",
        code: `CREATE INDEX idx_pesanan_pengguna_dibuat
  ON pesanan (pengguna_id, dibuat_pada DESC);

CREATE INDEX idx_produk_kategori_harga
  ON produk (kategori, harga);

-- index unik sekaligus penegak aturan
CREATE UNIQUE INDEX idx_pengguna_email ON pengguna (email);`,
      },
      tabel: {
        judul: "Jenis index dan pemakaiannya",
        kolom: ["Jenis", "Cocok untuk", "Catatan"],
        baris: [
          [
            "B-tree (bawaan)",
            "Kesamaan, rentang, urutan",
            "Pilihan pertama hampir selalu.",
          ],
          [
            "Index gabungan",
            "Filter dan urutan bersama",
            "Urutan kolom mengikuti query.",
          ],
          [
            "Index parsial",
            "Subset baris, misalnya status aktif",
            "WHERE status = 'baru', lebih kecil.",
          ],
          [
            "Index ekspresi",
            "Pencarian lower(email)",
            "Ekspresi query harus sama persis.",
          ],
          ["GIN", "JSONB, array, pencarian teks", "Untuk kebutuhan khusus."],
          [
            "CREATE INDEX CONCURRENTLY",
            "Tabel besar di produksi",
            "Tidak mengunci tulisan lama.",
          ],
        ],
      },
      hasil:
        "Query yang tadinya memindai seluruh tabel kini melompat langsung ke baris yang cocok. Buktinya terlihat di EXPLAIN sebagai Index Scan.",
      contoh: {
        lang: "sql",
        code: `EXPLAIN SELECT * FROM pesanan
WHERE pengguna_id = 7 ORDER BY dibuat_pada DESC LIMIT 10;`,
        output: `Limit  (cost=0.29..8.31 rows=10 width=64)
  ->  Index Scan using idx_pesanan_pengguna_dibuat on pesanan
        Index Cond: (pengguna_id = 7)`,
      },
      error: [
        [
          "Index tidak dipakai planner",
          "Statistik usang atau query tidak cocok pola index. Jalankan ANALYZE dan periksa bentuk query.",
        ],
        [
          "Terlalu banyak index",
          "Tulisan melambat dan ruang boros. Hapus index yang tidak pernah dipakai.",
        ],
        [
          "Index dibuat mengunci tabel produksi",
          "Gunakan CREATE INDEX CONCURRENTLY untuk tabel besar.",
        ],
      ],
      catatan: [
        "Primary key dan unique sudah otomatis berindex.",
        "Foreign key tidak otomatis berindex di PostgreSQL; tambahkan untuk join dan hapus induk.",
        "Ukur sebelum dan sesudah dengan EXPLAIN ANALYZE, bukan perasaan.",
      ],
      refs: [PG_INDEX, PG_EXPLAIN],
    },
    {
      definisi:
        "EXPLAIN menampilkan rencana query yang dipilih planner PostgreSQL, dan EXPLAIN ANALYZE menjalankannya sungguhan sambil mengukur waktu tiap langkah. Dibaca dari dalam ke luar untuk menemukan langkah termahal: pemindaian tabel penuh, urutan besar, atau perkiraan baris yang meleset.",
      sintaks: {
        lang: "sql",
        code: `EXPLAIN (ANALYZE, BUFFERS)
SELECT p.id, u.nama, p.total
FROM pesanan p
JOIN pengguna u ON u.id = p.pengguna_id
WHERE p.status = 'baru'
ORDER BY p.dibuat_pada DESC
LIMIT 20;`,
      },
      tabel: {
        judul: "Istilah rencana query",
        kolom: ["Istilah", "Arti", "Tanda masalah"],
        baris: [
          [
            "Seq Scan",
            "Memindai seluruh tabel",
            "Pada tabel besar dengan filter selektif.",
          ],
          [
            "Index Scan",
            "Mencari lewat index",
            "Umumnya sehat untuk sedikit baris.",
          ],
          [
            "Bitmap Heap Scan",
            "Index lalu ambil banyak baris",
            "Wajar untuk hasil menengah.",
          ],
          [
            "Nested Loop",
            "Join baris per baris",
            "Lambat bila sisi dalam besar tanpa index.",
          ],
          [
            "Hash Join",
            "Join dengan tabel hash",
            "Wajar untuk himpunan besar.",
          ],
          [
            "rows perkiraan lawan aktual",
            "Ketepatan statistik planner",
            "Meleset jauh berarti perlu ANALYZE.",
          ],
          [
            "actual time",
            "Waktu nyata langkah",
            "Fokus optimasi di langkah terbesar.",
          ],
          [
            "Buffers shared hit/read",
            "Data dari cache lawan disk",
            "Read besar berarti cache dingin atau data besar.",
          ],
        ],
      },
      hasil:
        "Kamu tahu persis langkah mana yang lambat dan kenapa planner memilihnya, sehingga perbaikan seperti index atau penulisan ulang query terarah.",
      contoh: {
        lang: "sql",
        code: `EXPLAIN (ANALYZE) SELECT * FROM produk WHERE kategori = 'minuman';`,
        output: `Seq Scan on produk  (cost=0.00..35.50 rows=120 width=64)
        (actual time=0.021..0.412 rows=118 loops=1)
  Filter: (kategori = 'minuman')
Planning Time: 0.083 ms
Execution Time: 0.438 ms`,
      },
      error: [
        [
          "EXPLAIN tanpa ANALYZE dianggap waktu nyata",
          "Itu hanya perkiraan. ANALYZE menjalankan query sungguhan.",
        ],
        [
          "ANALYZE pada UPDATE berbahaya",
          "Query benar-benar berjalan. Bungkus dalam transaksi lalu rollback.",
        ],
        [
          "Mengejar Seq Scan hilang di tabel kecil",
          "Untuk tabel kecil Seq Scan memang tercepat.",
        ],
      ],
      catatan: [
        "Jalankan beberapa kali; jalan pertama termasuk pemanasan cache.",
        "Perkiraan baris meleset jauh: jalankan ANALYZE tabelnya.",
        "Simpan rencana sebelum dan sesudah perubahan sebagai bukti.",
      ],
      refs: [PG_EXPLAIN],
    },
    {
      definisi:
        "Query N+1 adalah pola mengambil daftar dengan satu query, lalu satu query tambahan per baris untuk data terkaitnya, sehingga 100 pesanan menjadi 101 query. Obatnya mengambil relasi sekaligus: JOIN, query IN berkelompok, atau include pada ORM.",
      sintaks: {
        lang: "ts",
        code: `// buruk: 1 + N query
const pesanan = await prisma.pesanan.findMany({ take: 100 });
for (const p of pesanan) {
  p.pengguna = await prisma.pengguna.findUnique({ where: { id: p.penggunaId } });
}

// baik: relasi diambil sekaligus
const pesananBaik = await prisma.pesanan.findMany({
  take: 100,
  include: { pengguna: { select: { nama: true, email: true } } },
});`,
      },
      tabel: {
        judul: "Cara membasmi N+1",
        kolom: ["Cara", "Bentuk", "Catatan"],
        baris: [
          [
            "JOIN SQL",
            "Satu query menggabungkan tabel",
            "Paling langsung di SQL mentah.",
          ],
          [
            "include/select Prisma",
            "Relasi diambil efisien",
            "ORM menyusun query berkelompok.",
          ],
          [
            "Query IN berkelompok",
            "Ambil id, satu query WHERE id IN (...)",
            "Pola dataloader.",
          ],
          [
            "Denormalisasi terbatas",
            "Salin nama ke baris pesanan",
            "Hanya bila terbukti perlu.",
          ],
          [
            "Cache",
            "Simpan hasil relasi panas",
            "Pelengkap, bukan pengganti query benar.",
          ],
        ],
      },
      hasil:
        "Jumlah query tetap kecil berapa pun barisnya. Latensi daftar turun drastis dan database bernapas lega.",
      contoh: {
        lang: "text",
        code: `sebelum: GET /pesanan -> 101 query, 840 ms
sesudah: GET /pesanan -> 2 query, 38 ms`,
        output: `log query Prisma menunjukkan penurunan jumlah query`,
      },
      error: [
        [
          "N+1 tersembunyi di serializer",
          "Mengakses relasi saat membentuk respons memicu query per baris. Ambil relasi di query awal.",
        ],
        [
          "include semua relasi dalam",
          "Data membengkak. Select field yang dibutuhkan.",
        ],
        [
          "Tidak ada log query",
          "Aktifkan log query di pengembangan untuk melihat polanya.",
        ],
      ],
      catatan: [
        "Ukur jumlah query per endpoint, bukan hanya waktu total.",
        "Pagination dulu baru relasi, agar yang diambil memang satu halaman.",
        "Test bisa menghitung query untuk mencegah regresi N+1.",
      ],
      refs: [PG_EXPLAIN],
    },
    {
      definisi:
        "Transaksi dan locking menjaga konsistensi saat banyak pengguna mengubah data yang sama bersamaan. Level isolasi menentukan apa yang boleh terlihat antar transaksi, dan SELECT FOR UPDATE mengunci baris sampai transaksi selesai. Dipakai untuk stok, saldo, dan kuota.",
      sintaks: {
        lang: "sql",
        code: `BEGIN;
SELECT stok FROM produk WHERE id = 1 FOR UPDATE;
-- periksa stok di aplikasi, lalu kurangi
UPDATE produk SET stok = stok - 2 WHERE id = 1;
INSERT INTO pesanan (pengguna_id, total) VALUES (7, 170000);
COMMIT;`,
      },
      tabel: {
        judul: "Level isolasi PostgreSQL",
        kolom: ["Level", "Jaminan", "Dipakai saat"],
        baris: [
          [
            "Read Committed (bawaan)",
            "Hanya data ter-commit yang terlihat",
            "Hampir semua transaksi aplikasi.",
          ],
          [
            "Repeatable Read",
            "Snapshot tetap selama transaksi",
            "Laporan konsisten, konflik tulis terdeteksi.",
          ],
          [
            "Serializable",
            "Hasil seolah transaksi berurutan",
            "Aturan rumit lintas baris, siap retry.",
          ],
          [
            "FOR UPDATE",
            "Kunci baris sampai commit",
            "Stok dan saldo yang diperebutkan.",
          ],
          [
            "FOR UPDATE SKIP LOCKED",
            "Lewati baris terkunci",
            "Antrean pekerjaan banyak worker.",
          ],
          [
            "Advisory lock",
            "Kunci logis buatan aplikasi",
            "Mencegah dua proses menjalankan tugas sama.",
          ],
        ],
      },
      hasil:
        "Dua pembeli memperebutkan stok terakhir: satu berhasil, satu menunggu lalu melihat stok habis dan ditolak bersih. Tidak ada stok negatif.",
      contoh: {
        lang: "sql",
        code: `-- sesi A mengunci, sesi B menunggu, lalu:
UPDATE produk SET stok = stok - 1 WHERE id = 1 AND stok >= 1;
-- sesi B: UPDATE 0, stok sudah habis`,
        output: `UPDATE 0`,
      },
      error: [
        [
          "Deadlock detected",
          "Urutan kunci berbeda antar transaksi. Samakan urutan, misalnya urut id produk.",
        ],
        [
          "Transaksi terbuka lama",
          "Kunci tertahan dan sesi lain antre. Persingkat, jangan panggil API luar di dalamnya.",
        ],
        [
          "Serialization failure",
          "Pada level ketat, transaksi harus diulang. Siapkan retry terbatas.",
        ],
      ],
      catatan: [
        "UPDATE bersyarat stok >= jumlah sering cukup tanpa SELECT FOR UPDATE.",
        "Pantau pg_stat_activity untuk transaksi menggantung.",
        "Atur lock_timeout dan statement_timeout agar kegagalan cepat dan jelas.",
      ],
      refs: [PG_TX, PG_LOCK],
    },
    {
      definisi:
        "Normalisasi menyusun tabel agar tiap fakta disimpan sekali: data pengguna di tabel pengguna, bukan disalin ke tiap pesanan. Denormalisasi sadar menyalin sebagian data demi kecepatan atau riwayat, misalnya harga satuan di item pesanan, dengan alasan tertulis dan cara menjaga konsistensinya.",
      sintaks: {
        lang: "sql",
        code: `-- ternormalisasi: nama pengguna hanya di satu tempat
SELECT p.id, u.nama, p.total
FROM pesanan p JOIN pengguna u ON u.id = p.pengguna_id;

-- denormalisasi sadar: harga saat transaksi dibekukan
-- item_pesanan.harga_satuan disalin dari produk.harga`,
      },
      tabel: {
        judul: "Normalisasi lawan denormalisasi",
        kolom: ["Aspek", "Normalisasi", "Denormalisasi sadar"],
        baris: [
          ["Sumber kebenaran", "Satu tempat", "Salinan yang harus dijaga."],
          ["Tulisan", "Ubah sekali", "Ubah di banyak tempat atau terima basi."],
          ["Bacaan", "Perlu JOIN", "Lebih cepat, tanpa JOIN."],
          [
            "Riwayat",
            "Mengikuti nilai terbaru",
            "Membekukan nilai saat kejadian.",
          ],
          [
            "Contoh tepat",
            "Nama dan email pengguna",
            "Harga satuan, total pesanan, hitungan cache.",
          ],
        ],
      },
      hasil:
        "Skema bersih tanpa anomali ubah, dan salinan yang ada memang disengaja untuk riwayat atau kecepatan terukur.",
      contoh: {
        lang: "text",
        code: `produk.harga berubah 85000 -> 90000
pesanan lama tetap total 170000 karena harga_satuan beku`,
        output: `riwayat keuangan tidak ikut berubah`,
      },
      error: [
        [
          "Menyalin nama pengguna ke pesanan tanpa alasan",
          "Nama berubah, salinan basi dan membingungkan. JOIN saja.",
        ],
        [
          "Satu tabel raksasa semua kolom",
          "Anomali dan duplikasi. Pecah per entitas.",
        ],
        [
          "Denormalisasi sebelum mengukur",
          "Kompleksitas tanpa bukti kebutuhan. Ukur dulu.",
        ],
      ],
      catatan: [
        "Bentuk normal ketiga adalah titik awal yang sehat untuk aplikasi transaksional.",
        "Setiap salinan wajib punya pemilik dan aturan pembaruan.",
        "Materialized view adalah denormalisasi yang dikelola database.",
      ],
      refs: [PG_INDEX],
    },
    {
      definisi:
        "Redis adalah penyimpanan data di memori yang sangat cepat, dipakai sebagai cache di depan database. Pola cache-aside: aplikasi memeriksa Redis dulu, bila kosong membaca database lalu menyimpan hasilnya ke Redis dengan TTL. Cocok untuk data yang sering dibaca dan jarang berubah, seperti katalog produk.",
      sintaks: {
        lang: "ts",
        code: `async katalog(): Promise<Produk[]> {
  const kunci = "katalog:produk";
  const cache = await redis.get(kunci);
  if (cache) return JSON.parse(cache);

  const data = await prisma.produk.findMany({ orderBy: { id: "desc" } });
  await redis.set(kunci, JSON.stringify(data), "EX", 60);
  return data;
}`,
      },
      tabel: {
        judul: "Perintah Redis untuk cache",
        kolom: ["Perintah", "Arti", "Catatan"],
        baris: [
          ["GET kunci", "Ambil nilai atau null", "Null berarti cache miss."],
          [
            "SET kunci nilai EX detik",
            "Simpan dengan TTL",
            "TTL mencegah data basi selamanya.",
          ],
          ["DEL kunci", "Hapus cache", "Saat data berubah."],
          [
            "TTL kunci",
            "Sisa umur detik",
            "-2 tidak ada, -1 tanpa kedaluwarsa.",
          ],
          [
            "INCR kunci",
            "Naikkan angka atomik",
            "Untuk hitungan dan rate limit.",
          ],
          ["HSET/HGETALL", "Hash field-nilai", "Objek kecil tanpa JSON."],
        ],
      },
      hasil:
        "Pembacaan katalog berikutnya dilayani dari memori dalam milidetik sampai TTL habis atau cache dihapus karena perubahan.",
      contoh: {
        lang: "bash",
        code: `redis-cli SET katalog:produk '[{"id":1}]' EX 60
redis-cli GET katalog:produk
redis-cli TTL katalog:produk`,
        output: `OK
"[{\"id\":1}]"
(integer) 58`,
      },
      error: [
        ["Cache tanpa TTL", "Data basi selamanya. Selalu beri EX."],
        [
          "Menyimpan data sangat pribadi di cache bersama",
          "Kunci harus menyertakan pengguna atau jangan cache.",
        ],
        [
          "Redis mati menjatuhkan aplikasi",
          "Cache harus gagal terbuka: tangkap error dan baca database.",
        ],
      ],
      catatan: [
        "Nama kunci berawalan domain: katalog:produk, pengguna:7:profil.",
        "TTL pendek plus invalidasi saat tulis adalah kombinasi sehat.",
        "Pantau hit rate; cache yang jarang kena hanya menambah kerumitan.",
      ],
      refs: [REDIS_CACHE, REDIS_TYPES],
    },
    {
      definisi:
        "Invalidasi cache menghapus atau memperbarui entri Redis saat data sumber berubah, agar pembaca tidak melihat data basi. Rate limiting Redis memakai INCR dengan TTL jendela untuk membatasi request per pengguna atau IP secara bersama antar instance.",
      sintaks: {
        lang: "ts",
        code: `// invalidasi setelah produk berubah
await prisma.produk.update({ where: { id }, data });
await redis.del("katalog:produk", \`produk:\${id}\`);

// rate limit 100 request per menit per IP
const kunci = \`rate:\${ip}:\${Math.floor(Date.now() / 60000)}\`;
const jumlah = await redis.incr(kunci);
if (jumlah === 1) await redis.expire(kunci, 60);
if (jumlah > 100) throw new HttpException("terlalu banyak request", 429);`,
      },
      tabel: {
        judul: "Strategi invalidasi dan batas laju",
        kolom: ["Strategi", "Cara", "Catatan"],
        baris: [
          [
            "Hapus saat tulis",
            "DEL kunci terkait setelah update",
            "Paling sederhana dan benar.",
          ],
          [
            "TTL pendek",
            "Biarkan kedaluwarsa sendiri",
            "Basi terbatas waktu, cocok data toleran.",
          ],
          [
            "Versi kunci",
            "katalog:v3 berganti saat berubah",
            "Menghindari hapus banyak kunci.",
          ],
          [
            "Fixed window INCR",
            "Hitungan per jendela menit",
            "Sederhana, lonjakan di tepi jendela.",
          ],
          [
            "Sliding window sorted set",
            "Skor waktu tiap request",
            "Lebih halus, sedikit lebih rumit.",
          ],
          [
            "429 + Retry-After",
            "Beri tahu kapan mencoba lagi",
            "Klien yang baik akan menurut.",
          ],
        ],
      },
      hasil:
        "Perubahan produk langsung terlihat pembaca berikutnya, dan penyalahgunaan dibatasi konsisten walau aplikasi berjalan banyak instance.",
      contoh: {
        lang: "bash",
        code: `redis-cli INCR rate:203.0.113.7:29876543
redis-cli EXPIRE rate:203.0.113.7:29876543 60
redis-cli TTL rate:203.0.113.7:29876543`,
        output: `(integer) 1
(integer) 1
(integer) 60`,
      },
      error: [
        [
          "Lupa invalidasi salah satu kunci",
          "Daftar semua kunci turunan data itu, atau pakai versi kunci.",
        ],
        [
          "INCR tanpa EXPIRE pada jendela pertama",
          "Kunci tidak pernah mati. Atur expire saat jumlah 1, idealnya atomik dengan Lua.",
        ],
        [
          "Rate limit per instance saja",
          "Batas berlipat. Redis bersama menyatukannya.",
        ],
      ],
      catatan: [
        "Hapus cache setelah transaksi database commit, bukan sebelum.",
        "Batasi endpoint auth lebih ketat daripada katalog publik.",
        "Kunci rate menyertakan identitas: IP, pengguna, atau API key.",
      ],
      refs: [REDIS_CACHE, REDIS_TYPES],
    },
    {
      definisi:
        "Antrean sederhana dengan Redis list memakai LPUSH untuk memasukkan pekerjaan dan BRPOP untuk mengambilnya secara memblokir. Worker memproses satu per satu di luar request HTTP, misalnya mengirim email. Untuk kebutuhan retry dan jadwal, naik ke BullMQ atau broker pesan sungguhan.",
      sintaks: {
        lang: "ts",
        code: `// produsen: setelah pesanan dibuat
await redis.lpush("antrean:email", JSON.stringify({
  jenis: "pesanan-dibuat",
  pesananId: pesanan.id,
  email: pengguna.email,
}));

// worker
while (true) {
  const hasil = await redis.brpop("antrean:email", 0);
  if (!hasil) continue;
  const pekerjaan = JSON.parse(hasil[1]);
  await kirimEmail(pekerjaan);
}`,
      },
      tabel: {
        judul: "Perintah antrean Redis list",
        kolom: ["Perintah", "Arti", "Catatan"],
        baris: [
          [
            "LPUSH kunci nilai",
            "Masukkan ke kepala list",
            "Pasangan dengan BRPOP menjadi FIFO.",
          ],
          [
            "BRPOP kunci timeout",
            "Ambil dari ekor, tunggu bila kosong",
            "Timeout 0 berarti tunggu selamanya.",
          ],
          ["LLEN kunci", "Panjang antrean", "Dipantau untuk alert."],
          [
            "LMOVE / BRPOPLPUSH",
            "Pindah ke list proses",
            "Pola antrean andal: ack setelah selesai.",
          ],
          [
            "Payload JSON",
            "Isi pekerjaan",
            "Sertakan id dan jenis, bukan data besar.",
          ],
        ],
      },
      hasil:
        "Request HTTP selesai cepat, email terkirim oleh worker di latar. Lonjakan pesanan menjadi antrean, bukan kegagalan.",
      contoh: {
        lang: "bash",
        code: `redis-cli LPUSH antrean:email '{"jenis":"pesanan-dibuat","pesananId":100}'
redis-cli LLEN antrean:email
redis-cli BRPOP antrean:email 5`,
        output: `(integer) 1
(integer) 1
1) "antrean:email"
2) "{\\"jenis\\":\\"pesanan-dibuat\\",\\"pesananId\\":100}"`,
      },
      error: [
        [
          "Pekerjaan hilang saat worker mati di tengah",
          "List polos tidak punya ack. Pakai pola list proses atau BullMQ.",
        ],
        [
          "Payload berisi data sensitif besar",
          "Simpan id saja, worker membaca database.",
        ],
        [
          "Tidak ada penanganan gagal",
          "Catat, coba ulang terbatas, lalu antrean gagal untuk ditinjau.",
        ],
      ],
      catatan: [
        "Worker harus idempoten: pekerjaan yang sama dua kali tidak mengirim dua email.",
        "Pantau panjang antrean dan umur pekerjaan tertua.",
        "Pisahkan antrean per jenis pekerjaan agar yang lambat tidak memblokir yang cepat.",
      ],
      refs: [REDIS_TYPES],
    },
  ],
  "docker-dari-nol": [
    {
      definisi:
        "Image adalah cetakan beku berisi aplikasi dan dependensinya; container adalah image yang sedang berjalan terisolasi. Docker membuat lingkungan sama persis di laptop, CI, dan server, menyelesaikan masalah berjalan di komputerku.",
      sintaks: {
        lang: "bash",
        code: `docker run -d --name redis-lokal -p 6379:6379 redis:alpine
docker ps
docker logs redis-lokal
docker stop redis-lokal
docker rm redis-lokal`,
      },
      tabel: {
        judul: "Perintah dan flag dasar Docker",
        kolom: ["Perintah / flag", "Arti", "Catatan"],
        baris: [
          [
            "docker run image",
            "Buat dan jalankan container",
            "Mengunduh image bila belum ada.",
          ],
          ["-d", "Jalan di latar belakang", "Tanpa ini terminal tertahan."],
          ["--name nama", "Nama container", "Memudahkan logs dan stop."],
          [
            "-p host:container",
            "Teruskan port ke host",
            "Tanpa -p port tidak terjangkau dari luar.",
          ],
          [
            "-e KUNCI=nilai",
            "Environment variable",
            "Untuk konfigurasi dan secret lokal.",
          ],
          [
            "docker ps / ps -a",
            "Container berjalan / semua",
            "Yang berhenti tetap ada sampai rm.",
          ],
          [
            "docker logs nama",
            "Keluaran container",
            "Tambahkan -f untuk mengikuti.",
          ],
          [
            "docker exec -it nama sh",
            "Masuk shell container",
            "Untuk debug, bukan cara deploy.",
          ],
        ],
      },
      hasil:
        "Redis atau PostgreSQL berjalan dalam hitungan detik tanpa memasang apa pun di sistem operasi, dan bersih terhapus setelahnya.",
      contoh: {
        lang: "bash",
        code: `docker run -d --name postgres-lokal \\
  -e POSTGRES_PASSWORD=rahasia-lokal \\
  -e POSTGRES_DB=toko \\
  -p 5432:5432 postgres:17-alpine
docker ps`,
        output: `CONTAINER ID   IMAGE                STATUS         PORTS
a1b2c3d4e5f6   postgres:17-alpine   Up 5 seconds   0.0.0.0:5432->5432/tcp`,
      },
      error: [
        [
          "port is already allocated",
          "Port host dipakai proses lain. Ganti sisi kiri -p, misalnya 5433:5432.",
        ],
        [
          "Container langsung berhenti",
          "Lihat docker logs; biasanya environment wajib kurang atau perintah salah.",
        ],
        [
          "Data hilang setelah rm",
          "Belum ada volume. Data container bersifat sementara.",
        ],
      ],
      catatan: [
        "Selalu pin versi image, jangan latest, agar bisa direproduksi.",
        "Password contoh hanya lokal; produksi memakai secret aman.",
        "Image resmi Alpine lebih kecil untuk layanan pendukung.",
      ],
      refs: [DOCKERFILE, COMPOSE],
    },
    {
      definisi:
        "Dockerfile Go multi-stage membangun binary di image berisi compiler, lalu menyalin binary saja ke image runtime kecil. Hasilnya image akhir ramping tanpa source dan compiler, berjalan sebagai user non-root, dan cache layer membuat build ulang cepat.",
      sintaks: {
        lang: "dockerfile",
        code: `FROM golang:1.26-alpine AS build
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -o /toko-api ./cmd/api

FROM alpine:3.22
RUN adduser -D appuser
USER appuser
COPY --from=build /toko-api /toko-api
EXPOSE 8080
CMD ["/toko-api"]`,
      },
      tabel: {
        judul: "Instruksi Dockerfile Go",
        kolom: ["Instruksi", "Tugas", "Catatan"],
        baris: [
          [
            "FROM ... AS build",
            "Stage pembangunan",
            "Image besar hanya untuk build.",
          ],
          [
            "COPY go.mod go.sum lalu download",
            "Layer dependensi terpisah",
            "Berubah hanya saat dependensi berubah.",
          ],
          ["CGO_ENABLED=0", "Binary statis", "Jalan di Alpine polos."],
          [
            "COPY --from=build",
            "Ambil binary ke stage akhir",
            "Source dan compiler tertinggal.",
          ],
          ["USER appuser", "Jalan non-root", "Kurangi dampak kebobolan."],
          ["EXPOSE 8080", "Dokumentasi port", "Tidak meneruskan port sendiri."],
          [
            'CMD ["/toko-api"]',
            "Perintah utama bentuk exec",
            "Menerima sinyal SIGTERM dengan benar.",
          ],
        ],
      },
      hasil:
        "Image akhir belasan megabita, startup cepat, dan permukaan serangan kecil karena hanya berisi binary dan Alpine minimal.",
      contoh: {
        lang: "bash",
        code: `docker build -t toko-api:go .
docker images toko-api
docker run -d -p 8080:8080 --env-file .env toko-api:go`,
        output: `toko-api   go   a1b2c3d4e5f6   18MB
curl localhost:8080/produk -> [{"id":1,"nama":"Kopi Arabika 250g"}]`,
      },
      error: [
        [
          "Binary tidak jalan di Alpine",
          "CGO aktif menautkan library C. Set CGO_ENABLED=0.",
        ],
        [
          "Build mengunduh dependensi tiap kali",
          "Urutan COPY salah. go.mod dan go.sum sebelum source.",
        ],
        [
          "SIGTERM tidak sampai",
          "CMD bentuk shell membungkus proses. Pakai bentuk exec array.",
        ],
      ],
      catatan: [
        "Sertakan sertifikat CA bila aplikasi memanggil HTTPS keluar: paket ca-certificates.",
        "Pin versi Go dan Alpine agar build bisa direproduksi.",
        "Uji image hasil build, bukan hanya go run lokal.",
      ],
      refs: [DOCKER_MULTI, DOCKERFILE],
    },
    {
      definisi:
        "Dockerfile NestJS multi-stage memasang dependensi dan membangun TypeScript di stage build, lalu stage runtime hanya membawa node_modules produksi dan hasil dist. Image akhir lebih kecil dan tidak membawa compiler serta devDependencies.",
      sintaks: {
        lang: "dockerfile",
        code: `FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate && npm run build
RUN npm prune --omit=dev

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/package.json ./package.json
USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]`,
      },
      tabel: {
        judul: "Bagian Dockerfile NestJS",
        kolom: ["Bagian", "Tugas", "Catatan"],
        baris: [
          [
            "npm ci",
            "Pasang persis dari lockfile",
            "Bisa direproduksi, lebih cepat di CI.",
          ],
          [
            "prisma generate",
            "Hasilkan client sebelum build",
            "Skema harus ikut tersalin.",
          ],
          [
            "npm run build",
            "Kompilasi ke dist",
            "TypeScript tidak dibawa ke runtime.",
          ],
          [
            "npm prune --omit=dev",
            "Buang devDependencies",
            "Image runtime ramping.",
          ],
          [
            "USER node",
            "User non-root bawaan image",
            "Jangan jalan sebagai root.",
          ],
          [
            "CMD node dist/main.js",
            "Jalankan hasil build",
            "Bukan npm run start:dev.",
          ],
        ],
      },
      hasil:
        "Container menjalankan JavaScript hasil kompilasi dengan dependensi produksi saja. Ukuran dan permukaan serangan jauh lebih kecil daripada image pengembangan.",
      contoh: {
        lang: "bash",
        code: `docker build -t toko-api:nest .
docker run -d -p 3000:3000 --env-file .env toko-api:nest
curl localhost:3000/produk`,
        output: `[{"id":1,"nama":"Kopi Arabika 250g","harga":85000}]`,
      },
      error: [
        [
          "Cannot find module dist/main",
          "Struktur dist berbeda, misalnya dist/src/main.js. Periksa tsconfig dan sesuaikan CMD.",
        ],
        [
          "Prisma client tidak ditemukan",
          "generate belum jalan atau folder generated tidak tersalin.",
        ],
        [
          "npm install mengubah lockfile di build",
          "Pakai npm ci agar persis dan gagal bila lock tidak sinkron.",
        ],
      ],
      catatan: [
        "Migration dijalankan sebagai langkah deploy terpisah, bukan saat container aplikasi mulai secara membabi buta.",
        "Healthcheck endpoint membantu platform tahu aplikasi siap.",
        "Pin versi Node sama dengan pengembangan dan CI.",
      ],
      refs: [DOCKER_MULTI, DOCKERFILE],
    },
    {
      definisi:
        ".dockerignore menentukan berkas yang tidak dikirim ke konteks build, seperti node_modules, .git, dan .env. Cache layer Docker memakai ulang layer yang masukannya tidak berubah, sehingga urutan instruksi Dockerfile menentukan kecepatan build ulang.",
      sintaks: {
        lang: "text",
        code: `node_modules
dist
.git
.env
*.log
coverage
README.md`,
      },
      tabel: {
        judul: "Aturan cache layer dan ignore",
        kolom: ["Aturan", "Alasan", "Contoh"],
        baris: [
          [
            "Dependensi sebelum source",
            "Layer mahal ter-cache",
            "COPY package*.json, npm ci, baru COPY . .",
          ],
          [
            ".env di-ignore",
            "Secret tidak masuk image",
            "Environment diberikan saat run.",
          ],
          [
            "node_modules di-ignore",
            "Konteks kecil, instalasi bersih",
            "npm ci di dalam image.",
          ],
          [
            ".git di-ignore",
            "Riwayat tidak dibutuhkan runtime",
            "Konteks jauh lebih kecil.",
          ],
          [
            "Instruksi stabil di atas",
            "Cache tidak pecah dini",
            "FROM dan WORKDIR paling awal.",
          ],
        ],
      },
      hasil:
        "Build ulang setelah mengubah satu berkas source selesai dalam hitungan detik karena layer dependensi terpakai ulang, dan tidak ada secret yang ikut ke image.",
      contoh: {
        lang: "bash",
        code: `docker build -t toko-api:nest .`,
        output: `=> CACHED [build 3/6] RUN npm ci
=> [build 5/6] RUN npm run build
build selesai 6 detik`,
      },
      error: [
        [
          "Secret ditemukan di image",
          ".env tersalin COPY . . Tambahkan ke .dockerignore dan rotasi secret.",
        ],
        [
          "Cache selalu pecah",
          "COPY . . sebelum instalasi dependensi. Urutkan ulang.",
        ],
        [
          "Berkas dibutuhkan ikut ter-ignore",
          "Build gagal file not found. Periksa pola .dockerignore.",
        ],
      ],
      catatan: [
        "Periksa isi image dengan docker run --rm image ls untuk memastikan bersih.",
        "BuildKit cache mount bisa mempercepat npm dan go mod lebih jauh.",
        ".dockerignore di-commit bersama Dockerfile.",
      ],
      refs: [DOCKERFILE],
    },
    {
      definisi:
        "Docker Compose menjalankan banyak container sebagai satu kesatuan dari berkas compose.yaml: aplikasi, PostgreSQL, dan Redis dengan jaringan bersama. Service saling memanggil memakai nama service sebagai hostname, dan satu perintah menyalakan semuanya.",
      sintaks: {
        lang: "yaml",
        code: `services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://toko:rahasia@postgres:5432/toko
      REDIS_URL: redis://redis:6379
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_started
  postgres:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: toko
      POSTGRES_PASSWORD: rahasia
      POSTGRES_DB: toko
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U toko"]
      interval: 5s
      timeout: 3s
      retries: 10
  redis:
    image: redis:7-alpine
volumes:
  pgdata:`,
      },
      tabel: {
        judul: "Kunci compose.yaml yang penting",
        kolom: ["Kunci", "Arti", "Catatan"],
        baris: [
          [
            "services",
            "Daftar container",
            "Nama service menjadi hostname internal.",
          ],
          [
            "build / image",
            "Sumber container",
            "Aplikasi di-build, pendukung dari image.",
          ],
          ["ports", "Teruskan ke host", "Hanya yang perlu diakses dari luar."],
          [
            "environment",
            "Variabel container",
            "Secret produksi dari luar berkas.",
          ],
          [
            "depends_on condition",
            "Urutan dan kesiapan",
            "service_healthy menunggu healthcheck.",
          ],
          ["volumes", "Data persisten", "pgdata bertahan antar restart."],
          [
            "healthcheck",
            "Uji kesiapan service",
            "pg_isready untuk PostgreSQL.",
          ],
        ],
      },
      hasil:
        "docker compose up membangun dan menyalakan seluruh tumpukan. API terhubung ke postgres:5432 dan redis:6379 lewat jaringan internal Compose.",
      contoh: {
        lang: "bash",
        code: `docker compose up -d --build
docker compose ps
curl localhost:3000/produk`,
        output: `api        Up (healthy)   0.0.0.0:3000->3000/tcp
postgres   Up (healthy)   5432/tcp
redis      Up             6379/tcp`,
      },
      error: [
        [
          "API tidak bisa terhubung ke localhost database",
          "Di dalam container, localhost adalah dirinya. Pakai nama service postgres.",
        ],
        [
          "API mulai sebelum database siap",
          "depends_on tanpa condition hanya urutan mulai. Tambahkan healthcheck dan service_healthy.",
        ],
        [
          "Password berubah tapi database menolak",
          "Volume lama menyimpan kredensial lama. Samakan atau hapus volume dengan sadar.",
        ],
      ],
      catatan: [
        "Port database tidak perlu diteruskan ke host di produksi.",
        "Berkas compose untuk lokal dan produksi bisa dibedakan dengan override.",
        "docker compose down -v menghapus volume; hati-hati, data hilang.",
      ],
      refs: [COMPOSE, COMPOSE_START],
    },
    {
      definisi:
        "Volume menyimpan data di luar siklus hidup container, network menghubungkan container secara privat, dan environment memberi konfigurasi tanpa mengubah image. Tiga hal ini memisahkan data, komunikasi, dan konfigurasi dari kode aplikasi.",
      sintaks: {
        lang: "yaml",
        code: `services:
  api:
    image: toko-api:nest
    env_file:
      - .env
    networks:
      - internal
  postgres:
    image: postgres:17-alpine
    volumes:
      - pgdata:/var/lib/postgresql/data
    networks:
      - internal
volumes:
  pgdata:
networks:
  internal:`,
      },
      tabel: {
        judul: "Volume, network, environment",
        kolom: ["Konsep", "Jenis", "Dipakai untuk"],
        baris: [
          [
            "Named volume",
            "Dikelola Docker",
            "Data PostgreSQL dan Redis persisten.",
          ],
          [
            "Bind mount",
            "Folder host dipasang",
            "Pengembangan dengan hot reload.",
          ],
          [
            "Network bridge Compose",
            "Privat per proyek",
            "Service saling memanggil nama.",
          ],
          [
            "env_file",
            "Variabel dari berkas",
            "Lokal; produksi dari secret manager.",
          ],
          [
            "environment",
            "Variabel langsung di compose",
            "Nilai non-rahasia dan rujukan variabel host.",
          ],
        ],
      },
      hasil:
        "Data bertahan saat container dibuat ulang, service hanya terjangkau sesamanya, dan image yang sama berjalan di semua lingkungan dengan environment berbeda.",
      contoh: {
        lang: "bash",
        code: `docker compose down
docker compose up -d
docker volume ls`,
        output: `toko_pgdata
data produk tetap ada setelah container dibuat ulang`,
      },
      error: [
        [
          "Bind mount menimpa node_modules",
          "Folder host kosong menutupi isi image. Gunakan named volume atau pasang subfolder saja.",
        ],
        [
          "Environment tidak terbaca",
          "env_file salah path atau variabel belum diekspor. Periksa docker compose config.",
        ],
        [
          "Volume terhapus tidak sengaja",
          "down -v menghapus data. Cadangkan volume penting.",
        ],
      ],
      catatan: [
        "docker compose config menampilkan hasil akhir setelah interpolasi variabel.",
        "Jangan simpan data aplikasi penting hanya di volume tanpa cadangan.",
        "Network internal tanpa port terusan adalah bawaan aman untuk database.",
      ],
      refs: [COMPOSE],
    },
    {
      definisi:
        "Healthcheck adalah perintah berkala yang menyatakan container sehat atau tidak. Compose memakainya dengan depends_on condition service_healthy agar aplikasi mulai setelah database benar-benar siap menerima koneksi, bukan sekadar prosesnya menyala.",
      sintaks: {
        lang: "yaml",
        code: `healthcheck:
  test: ["CMD-SHELL", "pg_isready -U toko -d toko"]
  interval: 5s
  timeout: 3s
  retries: 10
  start_period: 10s`,
      },
      tabel: {
        judul: "Parameter healthcheck",
        kolom: ["Parameter", "Arti", "Panduan"],
        baris: [
          [
            "test",
            "Perintah uji, keluar 0 berarti sehat",
            "pg_isready, redis-cli ping, curl endpoint sehat.",
          ],
          ["interval", "Jeda antar uji", "5 sampai 30 detik."],
          ["timeout", "Batas satu uji", "Lebih kecil dari interval."],
          ["retries", "Gagal berturut sebelum unhealthy", "5 sampai 10."],
          [
            "start_period",
            "Masa tenggang awal",
            "Untuk service yang lambat siap.",
          ],
          [
            "condition service_healthy",
            "Tunggu sehat sebelum mulai",
            "Pada depends_on service pemakai.",
          ],
        ],
      },
      hasil:
        "Urutan startup dapat diandalkan: database sehat dulu, baru API menyala dan migration atau koneksi pertamanya berhasil.",
      contoh: {
        lang: "bash",
        code: `docker compose ps
docker inspect --format '{{.State.Health.Status}}' toko-postgres-1`,
        output: `postgres   Up (healthy)
healthy`,
      },
      error: [
        [
          "Healthcheck selalu gagal",
          "Perintah uji tidak ada di image, misalnya curl di Alpine polos. Pakai wget atau alat bawaan service.",
        ],
        [
          "depends_on dianggap menunggu siap",
          "Tanpa condition, hanya urutan mulai. Tambahkan service_healthy.",
        ],
        [
          "Aplikasi tetap harus retry koneksi",
          "Healthcheck mengurangi, bukan menghapus, kebutuhan retry dan gagal cepat yang jelas.",
        ],
      ],
      catatan: [
        "Endpoint /health aplikasi sebaiknya memeriksa dependensi kritis secukupnya.",
        "Platform deploy memakai healthcheck untuk memutuskan trafik.",
        "Jangan buat healthcheck terlalu berat; ia berjalan berkala.",
      ],
      refs: [COMPOSE_START, COMPOSE],
    },
    {
      definisi:
        "Debug container yang bermasalah mulai dari status dan log, lalu memeriksa konfigurasi efektif, jaringan, dan isi container. Urutan yang tenang ini menemukan sebagian besar masalah: environment kurang, port bentrok, volume salah, atau aplikasi gagal mulai.",
      sintaks: {
        lang: "bash",
        code: `docker compose ps
docker compose logs -f api
docker compose config
docker compose exec api sh
docker inspect toko-api-1
docker stats`,
      },
      tabel: {
        judul: "Gejala dan pemeriksaan pertama",
        kolom: ["Gejala", "Periksa", "Penyebab umum"],
        baris: [
          [
            "Container Exited",
            "docker compose logs api",
            "Environment kurang, migration gagal, port bentrok.",
          ],
          [
            "Restart terus",
            "Logs dan healthcheck",
            "Aplikasi crash saat mulai atau healthcheck salah.",
          ],
          [
            "Tidak bisa terhubung database",
            "Nama host dan network",
            "Memakai localhost, bukan nama service.",
          ],
          [
            "Perubahan kode tidak terlihat",
            "Image belum di-build ulang",
            "docker compose up -d --build.",
          ],
          ["Disk penuh", "docker system df", "Image dan volume lama menumpuk."],
          [
            "Lambat atau OOM",
            "docker stats dan logs",
            "Batas memori, query lambat, kebocoran.",
          ],
        ],
      },
      hasil:
        "Penyebab ditemukan dari bukti log dan konfigurasi, bukan tebakan. Perbaikan diterapkan di Dockerfile atau compose, bukan tambalan di dalam container berjalan.",
      contoh: {
        lang: "bash",
        code: `docker compose logs api --tail 5`,
        output: `api-1  | Error: JWT_SECRET wajib ada dan minimal 32 karakter
api-1  | Node.js v22.11.0`,
      },
      error: [
        [
          "Mengedit berkas di dalam container",
          "Hilang saat container dibuat ulang. Ubah source dan build ulang.",
        ],
        [
          "Menghapus volume untuk memperbaiki",
          "Data hilang. Cadangkan dan pahami dulu penyebabnya.",
        ],
        [
          "docker system prune membabi buta",
          "Bisa menghapus image dan cache yang dibutuhkan. Periksa df dulu.",
        ],
      ],
      catatan: [
        "docker compose config adalah kebenaran konfigurasi setelah interpolasi.",
        "Sertakan log relevan saat meminta bantuan, tanpa secret.",
        "Setelah perbaikan, uji dari compose down dan up bersih.",
      ],
      refs: [COMPOSE],
    },
  ],
}
