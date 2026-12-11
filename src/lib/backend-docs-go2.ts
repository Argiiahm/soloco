/* Dokumentasi lengkap jalur Go lanjutan (Fase BE-DOK-2): Database
   dengan Go, Auth dan Keamanan API Go, Testing Go, Arsitektur Go,
   Proyek Akhir Go. Urutan array sama dengan urutan lesson di
   backend-be3.ts, backend-be4.ts, dan backend-be5.ts.
   Materi parafrase original Bahasa Indonesia, grounded ke go.dev,
   pkg.go.dev, dokumentasi PostgreSQL, Gin, dan OWASP. */
import type { BeDocs } from "./backend-data"

const GO_DB_QUERY: [string, string] = [
  "Dokumentasi Go, Querying for data",
  "https://go.dev/doc/database/querying",
]
const GO_DB_OPEN: [string, string] = [
  "Dokumentasi Go, Opening a database handle",
  "https://go.dev/doc/database/open-handle",
]
const GO_DB_TX: [string, string] = [
  "Dokumentasi Go, Executing transactions",
  "https://go.dev/doc/database/execute-transactions",
]
const PKG_SQL: [string, string] = [
  "pkg.go.dev, package database/sql",
  "https://pkg.go.dev/database/sql",
]
const PG_RETURNING: [string, string] = [
  "PostgreSQL, INSERT dan RETURNING",
  "https://www.postgresql.org/docs/current/sql-insert.html",
]
const OWASP_SQLI: [string, string] = [
  "OWASP, SQL Injection Prevention Cheat Sheet",
  "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
]
const OWASP_PW: [string, string] = [
  "OWASP, Password Storage Cheat Sheet",
  "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
]
const OWASP_JWT: [string, string] = [
  "OWASP, JSON Web Token Cheat Sheet",
  "https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html",
]
const RFC7519: [string, string] = [
  "RFC 7519, JSON Web Token",
  "https://www.rfc-editor.org/rfc/rfc7519",
]
const PKG_BCRYPT: [string, string] = [
  "pkg.go.dev, golang.org/x/crypto/bcrypt",
  "https://pkg.go.dev/golang.org/x/crypto/bcrypt",
]
const GIN_DOCS: [string, string] = [
  "Dokumentasi Gin",
  "https://gin-gonic.com/en/docs/",
]

export const DOCS_GO2: Record<string, BeDocs[]> = {
  "go-database": [
    {
      definisi:
        "Package database/sql adalah antarmuka standar Go untuk database SQL, tetapi ia tidak tahu cara bicara ke PostgreSQL. Driver pgx yang menjembatani, didaftarkan lewat import blank. sql.Open hanya menyiapkan handle berupa connection pool; koneksi sungguhan baru dibuktikan dengan PingContext. Dipakai di awal program, sekali saja, lalu handle yang sama dipakai semua goroutine.",
      sintaks: {
        lang: "go",
        code: `db, err := sql.Open("pgx", os.Getenv("DATABASE_URL"))
ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
defer cancel()
err = db.PingContext(ctx)`,
      },
      tabel: {
        judul: "Fungsi koneksi dan parameternya",
        kolom: ["Fungsi / parameter", "Arti", "Catatan"],
        baris: [
          [
            "sql.Open(driver, dsn)",
            "Siapkan handle pool",
            "Belum menyambung; error di sini biasanya driver tidak terdaftar.",
          ],
          [
            'driver "pgx"',
            "Nama driver terdaftar",
            "Dari import blank github.com/jackc/pgx/v5/stdlib.",
          ],
          [
            "DATABASE_URL",
            "Connection string dari environment",
            "Format postgres://user:pass@host:5432/dbname?sslmode=disable.",
          ],
          [
            "db.PingContext(ctx)",
            "Buktikan koneksi hidup",
            "Wajib pakai timeout agar startup tidak menggantung.",
          ],
          [
            "db.Close()",
            "Tutup pool",
            "Dipanggil saat program berhenti, bukan per request.",
          ],
          [
            "*sql.DB",
            "Handle pool bersama",
            "Aman dipakai banyak goroutine sekaligus.",
          ],
        ],
      },
      hasil:
        "PingContext mengembalikan nil bila database bisa dihubungi dan kredensial benar. Bila gagal, error berisi sebabnya, misalnya connection refused atau password salah, dan program sebaiknya berhenti saat itu juga.",
      contoh: {
        lang: "go",
        code: `func bukaDB() (*sql.DB, error) {
\tdb, err := sql.Open("pgx", os.Getenv("DATABASE_URL"))
\tif err != nil {
\t\treturn nil, fmt.Errorf("buka database: %w", err)
\t}
\tctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
\tdefer cancel()
\tif err := db.PingContext(ctx); err != nil {
\t\tdb.Close()
\t\treturn nil, fmt.Errorf("ping database: %w", err)
\t}
\treturn db, nil
}`,
        output: `2026/12/11 23:55:01 terhubung ke database toko`,
      },
      error: [
        [
          'sql: unknown driver "pgx"',
          'Import blank driver belum ada atau salah path. Tambahkan _ "github.com/jackc/pgx/v5/stdlib" dan jalankan go mod tidy.',
        ],
        [
          "dial tcp: connect: connection refused",
          "PostgreSQL belum jalan atau host/port di DATABASE_URL salah. Cek container dan port-nya.",
        ],
        [
          "password authentication failed",
          "User atau password di connection string tidak cocok dengan database.",
        ],
      ],
      catatan: [
        "Jangan memanggil sql.Open per request; itu membuat pool baru terus dan menghabiskan koneksi.",
        "Connection string berisi password, jadi selalu dari environment, tidak pernah ditulis di kode atau di-commit.",
        "Di produksi tambahkan sslmode=require bila database mendukung TLS.",
      ],
      refs: [GO_DB_OPEN, PKG_SQL],
    },
    {
      definisi:
        "Query berparameter memisahkan perintah SQL dari nilai data. PostgreSQL memakai placeholder $1, $2, dan seterusnya; driver mengirim nilainya terpisah sehingga tidak pernah ditafsirkan sebagai perintah. Ini pertahanan utama melawan SQL injection dan dipakai untuk semua nilai yang berasal dari pengguna, tanpa kecuali.",
      sintaks: {
        lang: "go",
        code: `err := db.QueryRowContext(ctx,
\t"SELECT nama, harga FROM produk WHERE id = $1", id,
).Scan(&nama, &harga)

rows, err := db.QueryContext(ctx,
\t"SELECT id, nama FROM produk WHERE harga > $1 ORDER BY nama", 10000)

hasil, err := db.ExecContext(ctx,
\t"UPDATE produk SET stok = stok - $1 WHERE id = $2", jumlah, id)`,
      },
      tabel: {
        judul: "Method query dan kapan dipakai",
        kolom: ["Method", "Hasil", "Dipakai untuk"],
        baris: [
          [
            "QueryRowContext",
            "*sql.Row, Scan satu baris",
            "Ambil satu data berdasarkan id atau email.",
          ],
          [
            "QueryContext",
            "*sql.Rows, iterasi Next",
            "Daftar data; wajib rows.Close dan cek rows.Err.",
          ],
          [
            "ExecContext",
            "sql.Result, RowsAffected",
            "INSERT, UPDATE, DELETE tanpa baris balikan.",
          ],
          [
            "$1, $2, ...",
            "Placeholder PostgreSQL",
            "Urutan sesuai argumen setelah string SQL.",
          ],
          [
            "Scan(&a, &b)",
            "Isi variabel dari kolom",
            "Urutan dan tipe harus cocok dengan SELECT.",
          ],
          [
            "ctx context.Context",
            "Batas waktu dan pembatalan",
            "Query berhenti saat request dibatalkan.",
          ],
        ],
      },
      hasil:
        "Nilai argumen selalu diperlakukan sebagai data. QueryRowContext tidak error saat dipanggil; error muncul di Scan, termasuk sql.ErrNoRows bila baris tidak ada.",
      contoh: {
        lang: "go",
        code: `func cariNamaProduk(ctx context.Context, db *sql.DB, id int64) (string, error) {
\tvar nama string
\terr := db.QueryRowContext(ctx,
\t\t"SELECT nama FROM produk WHERE id = $1", id,
\t).Scan(&nama)
\tif err != nil {
\t\treturn "", err
\t}
\treturn nama, nil
}`,
        output: `Kopi Arabika 250g`,
      },
      error: [
        [
          'pq: syntax error at or near "?"',
          "Placeholder tanda tanya itu gaya MySQL. PostgreSQL memakai $1.",
        ],
        [
          "expected 1 arguments, got 2",
          "Jumlah placeholder tidak sama dengan jumlah argumen. Hitung ulang $1 sampai $n.",
        ],
        [
          "converting NULL to string is unsupported",
          "Kolom bisa NULL. Pakai sql.NullString atau COALESCE di query.",
        ],
      ],
      catatan: [
        "Nama tabel dan kolom tidak bisa jadi parameter; bila harus dinamis, pilih dari daftar putih yang tetap di kode.",
        "Jangan pernah memakai fmt.Sprintf untuk menyusun SQL dari input pengguna, walau terlihat praktis.",
        "Selalu pakai varian Context agar query yang lambat tidak menahan koneksi pool.",
      ],
      refs: [GO_DB_QUERY, OWASP_SQLI],
    },
    {
      definisi:
        "Repository adalah struct yang memegang *sql.DB dan menyediakan method per operasi data, misalnya Buat, Cari, Daftar, Ubah, Hapus. Handler HTTP tidak menulis SQL dan repository tidak tahu soal HTTP. Pola ini membuat akses data terkumpul di satu tempat, mudah diuji dengan mock, dan mudah diubah saat skema berubah.",
      sintaks: {
        lang: "go",
        code: `type ProdukRepo struct{ db *sql.DB }

func (r *ProdukRepo) Buat(ctx context.Context, p Produk) (int64, error) {
\tvar id int64
\terr := r.db.QueryRowContext(ctx,
\t\t"INSERT INTO produk (nama, harga) VALUES ($1, $2) RETURNING id",
\t\tp.Nama, p.Harga,
\t).Scan(&id)
\treturn id, err
}`,
      },
      tabel: {
        judul: "Bagian pola repository",
        kolom: ["Bagian", "Tanggung jawab", "Catatan"],
        baris: [
          [
            "struct Repo { db }",
            "Memegang pool bersama",
            "Dibuat sekali di main, disuntikkan ke handler.",
          ],
          [
            "Method per operasi",
            "Satu query atau satu transaksi",
            "Nama mengikuti bahasa domain: Buat, CariByID.",
          ],
          [
            "RETURNING id",
            "Ambil id hasil INSERT",
            "Satu query, tanpa SELECT tambahan.",
          ],
          [
            "RowsAffected()",
            "Jumlah baris berubah",
            "0 berarti data tidak ada, petakan ke 404.",
          ],
          [
            "ctx di tiap method",
            "Timeout dan pembatalan",
            "Diteruskan dari handler, jangan Background.",
          ],
          [
            "Error domain",
            "ErrTidakAda dan sejenisnya",
            "Handler tidak perlu tahu sql.ErrNoRows.",
          ],
        ],
      },
      hasil:
        "Buat mengembalikan id baru dari database. Hapus dan Ubah memakai RowsAffected untuk membedakan berhasil dan data tidak ditemukan.",
      contoh: {
        lang: "go",
        code: `func (r *ProdukRepo) Hapus(ctx context.Context, id int64) (bool, error) {
\thasil, err := r.db.ExecContext(ctx,
\t\t"DELETE FROM produk WHERE id = $1", id)
\tif err != nil {
\t\treturn false, err
\t}
\tjumlah, err := hasil.RowsAffected()
\treturn jumlah > 0, err
}`,
        output: `terhapus: true`,
      },
      error: [
        [
          "duplicate key value violates unique constraint",
          "Nilai unik sudah ada, misalnya email. Tangkap dan petakan ke 409 Conflict.",
        ],
        [
          "Scan error pada RETURNING",
          "Tipe variabel id tidak cocok, misalnya int untuk BIGINT. Pakai int64.",
        ],
        [
          "Handler menulis SQL sendiri",
          "Bukan error compiler, tapi utang desain. Pindahkan ke repository.",
        ],
      ],
      catatan: [
        "Repository mengembalikan struct domain, bukan baris mentah atau map.",
        "Satu repository per aggregate, misalnya ProdukRepo dan PesananRepo, bukan satu repo raksasa.",
        "Jangan membuka transaksi di handler; method repository yang butuh banyak query yang membuka transaksinya.",
      ],
      refs: [GO_DB_QUERY, PG_RETURNING],
    },
    {
      definisi:
        "Saat QueryRowContext tidak menemukan baris, Scan mengembalikan sql.ErrNoRows. Ini bukan kegagalan server, melainkan jawaban sah bahwa data tidak ada. Repository menerjemahkannya menjadi error domain sendiri, lalu handler memeriksanya dengan errors.Is untuk membalas 404, bukan 500.",
      sintaks: {
        lang: "go",
        code: `var ErrProdukTidakAda = errors.New("produk tidak ada")

err := r.db.QueryRowContext(ctx, query, id).Scan(&p.ID, &p.Nama)
if errors.Is(err, sql.ErrNoRows) {
\treturn Produk{}, ErrProdukTidakAda
}
if err != nil {
\treturn Produk{}, fmt.Errorf("cari produk: %w", err)
}`,
      },
      tabel: {
        judul: "Pemetaan error database ke HTTP",
        kolom: ["Error", "Arti", "Status HTTP"],
        baris: [
          ["sql.ErrNoRows", "Baris tidak ditemukan", "404 Not Found"],
          [
            "Pelanggaran UNIQUE (23505)",
            "Nilai unik sudah dipakai",
            "409 Conflict",
          ],
          [
            "Pelanggaran FOREIGN KEY (23503)",
            "Relasi menunjuk data tidak ada",
            "422 atau 400",
          ],
          [
            "Pelanggaran CHECK (23514)",
            "Nilai melanggar aturan tabel",
            "422 Unprocessable Entity",
          ],
          [
            "context deadline exceeded",
            "Query melewati batas waktu",
            "504 atau 500, catat di log",
          ],
          [
            "Error lain",
            "Kegagalan tak terduga",
            "500, detail hanya di log server",
          ],
        ],
      },
      hasil:
        "Klien menerima 404 dengan pesan yang jelas untuk data tidak ada, dan 500 hanya untuk kegagalan sungguhan. Detail SQL tidak bocor ke respons.",
      contoh: {
        lang: "go",
        code: `produk, err := repo.CariByID(ctx, id)
if errors.Is(err, ErrProdukTidakAda) {
\tc.JSON(http.StatusNotFound, gin.H{"error": "produk tidak ditemukan"})
\treturn
}
if err != nil {
\tc.JSON(http.StatusInternalServerError, gin.H{"error": "terjadi kesalahan"})
\treturn
}
c.JSON(http.StatusOK, produk)`,
        output: `HTTP/1.1 404 Not Found
{"error":"produk tidak ditemukan"}`,
      },
      error: [
        [
          "Membandingkan err == sql.ErrNoRows setelah dibungkus",
          "Perbandingan langsung gagal bila error dibungkus %w. Pakai errors.Is.",
        ],
        [
          "Semua error jadi 500",
          "ErrNoRows belum dipetakan. Tangani khusus sebelum cabang error umum.",
        ],
        [
          "Pesan SQL bocor ke klien",
          "Mengembalikan err.Error() mentah. Balas pesan umum, detail masuk log.",
        ],
      ],
      catatan: [
        "QueryContext untuk daftar tidak menghasilkan ErrNoRows; daftar kosong adalah hasil sah.",
        "Kode SQLSTATE PostgreSQL bisa dibaca dari error pgx untuk pemetaan yang presisi.",
        "Definisikan error domain di package domain agar handler dan repository sama-sama mengenalnya.",
      ],
      refs: [PKG_SQL, GO_DB_QUERY],
    },
    {
      definisi:
        "Transaksi mengelompokkan beberapa perintah SQL menjadi satu satuan: semua berhasil dan di-commit, atau satu gagal dan semuanya dibatalkan dengan rollback. Dipakai saat beberapa perubahan harus konsisten, misalnya mengurangi stok dan membuat pesanan. Di Go transaksi dimulai dengan db.BeginTx dan diakhiri Commit atau Rollback.",
      sintaks: {
        lang: "go",
        code: `tx, err := db.BeginTx(ctx, nil)
if err != nil {
\treturn err
}
defer tx.Rollback() // aman dipanggil setelah Commit

if _, err := tx.ExecContext(ctx, query1, a); err != nil {
\treturn err
}
if _, err := tx.ExecContext(ctx, query2, b); err != nil {
\treturn err
}
return tx.Commit()`,
      },
      tabel: {
        judul: "Operasi transaksi",
        kolom: ["Operasi", "Arti", "Catatan"],
        baris: [
          [
            "db.BeginTx(ctx, opts)",
            "Mulai transaksi, ambil satu koneksi",
            "opts bisa mengatur level isolasi dan read-only.",
          ],
          [
            "tx.ExecContext / QueryRowContext",
            "Perintah di dalam transaksi",
            "Wajib lewat tx, bukan db, agar ikut transaksi.",
          ],
          [
            "tx.Commit()",
            "Simpan semua perubahan",
            "Setelah ini Rollback tidak berpengaruh.",
          ],
          [
            "tx.Rollback()",
            "Batalkan semua perubahan",
            "Pola defer tx.Rollback menutup semua jalur error.",
          ],
          [
            "SELECT ... FOR UPDATE",
            "Kunci baris sampai transaksi selesai",
            "Mencegah dua transaksi mengubah stok yang sama.",
          ],
          [
            "sql.LevelSerializable",
            "Isolasi paling ketat",
            "Bisa gagal dan perlu diulang; pakai bila perlu saja.",
          ],
        ],
      },
      hasil:
        "Perubahan hanya terlihat pengguna lain setelah Commit. Bila ada error di tengah, Rollback mengembalikan database ke keadaan sebelum transaksi, tanpa data setengah jadi.",
      contoh: {
        lang: "go",
        code: `// kurangi stok dan buat pesanan dalam satu transaksi
tx, err := db.BeginTx(ctx, nil)
if err != nil {
\treturn err
}
defer tx.Rollback()

hasil, err := tx.ExecContext(ctx,
\t"UPDATE produk SET stok = stok - $1 WHERE id = $2 AND stok >= $1",
\tjumlah, produkID)
if err != nil {
\treturn err
}
if n, _ := hasil.RowsAffected(); n == 0 {
\treturn ErrStokTidakCukup
}
if _, err := tx.ExecContext(ctx,
\t"INSERT INTO pesanan (produk_id, jumlah) VALUES ($1, $2)",
\tprodukID, jumlah); err != nil {
\treturn err
}
return tx.Commit()`,
        output: `pesanan dibuat, stok tersisa 8`,
      },
      error: [
        [
          "sql: transaction has already been committed or rolled back",
          "Commit atau Rollback dipanggil dua kali secara eksplisit. Biarkan defer Rollback yang menutup.",
        ],
        [
          "Query lewat db di tengah transaksi",
          "Perintah itu di luar transaksi dan tidak ikut rollback. Selalu pakai tx.",
        ],
        [
          "deadlock detected",
          "Dua transaksi mengunci baris dengan urutan berbeda. Samakan urutan akses, misalnya urut id.",
        ],
      ],
      catatan: [
        "Jaga transaksi tetap pendek; jangan memanggil API eksternal di dalamnya karena koneksi dan kunci tertahan.",
        "Kondisi stok >= jumlah di UPDATE membuat pengecekan dan pengurangan atomik, bebas race condition.",
        "Transaksi yang gagal karena konflik serialisasi aman diulang dari awal bila logikanya idempoten.",
      ],
      refs: [GO_DB_TX, PKG_SQL],
    },
    {
      definisi:
        "Migration adalah perubahan skema database yang dicatat berurutan dan bisa dijalankan ulang di lingkungan mana pun: laptop, CI, produksi. Setiap migration berupa berkas SQL bernomor urut, dan tabel pencatat menyimpan mana yang sudah diterapkan. Dipakai sejak hari pertama agar skema tidak dibuat manual yang tidak terlacak.",
      sintaks: {
        lang: "sql",
        code: `-- migrations/0001_buat_produk.sql
CREATE TABLE produk (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nama TEXT NOT NULL,
  harga INTEGER NOT NULL CHECK (harga >= 0),
  stok INTEGER NOT NULL DEFAULT 0,
  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- migrations/0002_tambah_kategori.sql
ALTER TABLE produk ADD COLUMN kategori TEXT NOT NULL DEFAULT 'umum';`,
      },
      tabel: {
        judul: "Aturan migration yang sehat",
        kolom: ["Aturan", "Alasan", "Contoh"],
        baris: [
          [
            "Nama bernomor urut",
            "Urutan penerapan jelas",
            "0001_..., 0002_...",
          ],
          [
            "Satu perubahan logis per berkas",
            "Mudah ditinjau dan dibatalkan",
            "Tambah kolom terpisah dari buat tabel.",
          ],
          [
            "Tidak mengubah migration lama",
            "Lingkungan lain sudah menerapkannya",
            "Perbaikan lewat migration baru.",
          ],
          [
            "Tabel pencatat versi",
            "Tahu posisi skema saat ini",
            "schema_migrations (versi, diterapkan_pada).",
          ],
          [
            "Jalankan dalam transaksi",
            "Gagal di tengah tidak setengah jadi",
            "DDL PostgreSQL mendukung transaksi.",
          ],
          [
            "Uji di database kosong",
            "Memastikan urutan lengkap",
            "CI menjalankan semua migration dari nol.",
          ],
        ],
      },
      hasil:
        "Database baru bisa dibangun dari nol hanya dengan menjalankan migration berurutan, dan skema produksi selalu bisa dilacak ke commit tertentu.",
      contoh: {
        lang: "bash",
        code: `ls migrations/
# terapkan yang belum jalan, catat versinya
go run ./cmd/migrate up`,
        output: `0001_buat_produk.sql
0002_tambah_kategori.sql
menerapkan 0002_tambah_kategori.sql ... selesai
skema sekarang versi 2`,
      },
      error: [
        [
          'relation "produk" already exists',
          "Migration dijalankan dua kali tanpa pencatat. Periksa tabel schema_migrations sebelum menerapkan.",
        ],
        [
          "column contains null values",
          "Menambah kolom NOT NULL ke tabel berisi data tanpa DEFAULT. Beri DEFAULT atau isi bertahap.",
        ],
        [
          "Skema laptop dan produksi berbeda",
          "Ada perubahan manual di luar migration. Bekukan, lalu samakan lewat migration baru.",
        ],
      ],
      catatan: [
        "Alat populer: golang-migrate, goose, atau Atlas. Polanya sama, pilih satu dan konsisten.",
        "Migration yang menghapus kolom atau tabel harus dipastikan tidak ada kode lama yang masih memakainya.",
        "Sertakan migration dalam proses deploy sebelum versi aplikasi baru menerima trafik.",
      ],
      refs: [
        [
          "PostgreSQL, ALTER TABLE",
          "https://www.postgresql.org/docs/current/sql-altertable.html",
        ],
        [
          "golang-migrate, dokumentasi",
          "https://github.com/golang-migrate/migrate",
        ],
      ],
    },
    {
      definisi:
        "Connection pool adalah kumpulan koneksi database yang dipakai bergantian oleh banyak goroutine. Membuka koneksi baru itu mahal, jadi pool menyimpannya siap pakai. Batasnya diatur dengan SetMaxOpenConns, SetMaxIdleConns, dan SetConnMaxLifetime. Dipakai agar aplikasi cepat tanpa membanjiri database dengan koneksi.",
      sintaks: {
        lang: "go",
        code: `db.SetMaxOpenConns(25)
db.SetMaxIdleConns(25)
db.SetConnMaxLifetime(5 * time.Minute)
db.SetConnMaxIdleTime(1 * time.Minute)`,
      },
      tabel: {
        judul: "Pengaturan pool database/sql",
        kolom: ["Pengaturan", "Arti", "Panduan awal"],
        baris: [
          [
            "SetMaxOpenConns(n)",
            "Koneksi terbuka maksimum",
            "Mulai 25; sesuaikan dengan max_connections PostgreSQL.",
          ],
          [
            "SetMaxIdleConns(n)",
            "Koneksi menganggur yang disimpan",
            "Samakan dengan MaxOpen agar tidak buka-tutup terus.",
          ],
          [
            "SetConnMaxLifetime(d)",
            "Umur maksimum satu koneksi",
            "5 sampai 30 menit, membantu rotasi dan failover.",
          ],
          [
            "SetConnMaxIdleTime(d)",
            "Batas menganggur sebelum ditutup",
            "1 sampai 5 menit.",
          ],
          [
            "db.Stats()",
            "Statistik pool saat runtime",
            "Pantau WaitCount dan WaitDuration untuk antrean.",
          ],
          [
            "Default MaxOpenConns",
            "Tanpa batas (0)",
            "Berbahaya di produksi, selalu atur eksplisit.",
          ],
        ],
      },
      hasil:
        "Request yang datang saat semua koneksi sibuk akan menunggu, bukan error, sampai ada koneksi bebas atau context-nya habis waktu.",
      contoh: {
        lang: "go",
        code: `stats := db.Stats()
log.Printf("koneksi terbuka %d, dipakai %d, menganggur %d, menunggu %d kali",
\tstats.OpenConnections, stats.InUse, stats.Idle, stats.WaitCount)`,
        output: `koneksi terbuka 12, dipakai 3, menganggur 9, menunggu 0 kali`,
      },
      error: [
        [
          "too many connections for role",
          "Total pool semua instance melebihi batas PostgreSQL. Kecilkan MaxOpenConns atau pakai PgBouncer.",
        ],
        [
          "Request lambat padahal query cepat",
          "Koneksi habis dan request antre di pool. Cek Stats WaitDuration dan query yang menahan koneksi lama.",
        ],
        [
          "Koneksi bocor perlahan",
          "Rows tidak di-Close atau transaksi tidak di-Commit/Rollback. Selalu defer rows.Close.",
        ],
      ],
      catatan: [
        "Hitung total: MaxOpenConns dikali jumlah instance tidak boleh melewati max_connections database.",
        "Pool besar bukan berarti cepat; PostgreSQL punya batas kerja paralel yang sehat.",
        "Selalu beri timeout context pada query agar koneksi tidak tertahan tanpa batas.",
      ],
      refs: [PKG_SQL, GO_DB_OPEN],
    },
    {
      definisi:
        "Menghubungkan repository ke handler Gin berarti menyusun rantai handler, service bila ada, dan repository di satu tempat, biasanya main. Handler menerima repository lewat struct, membaca parameter request, memanggil method repository dengan context request, lalu memetakan hasil dan error ke status HTTP.",
      sintaks: {
        lang: "go",
        code: `type ProdukHandler struct {
\trepo *ProdukRepo
}

func (h *ProdukHandler) Detail(c *gin.Context) {
\tid, err := strconv.ParseInt(c.Param("id"), 10, 64)
\tif err != nil {
\t\tc.JSON(http.StatusBadRequest, gin.H{"error": "id tidak valid"})
\t\treturn
\t}
\tproduk, err := h.repo.CariByID(c.Request.Context(), id)
\t// petakan err ke 404 atau 500, lalu c.JSON(200, produk)
}`,
      },
      tabel: {
        judul: "Pembagian tanggung jawab handler dan repository",
        kolom: ["Lapisan", "Tugas", "Tidak boleh"],
        baris: [
          [
            "Handler Gin",
            "Parse input, validasi format, status HTTP",
            "Menulis SQL langsung.",
          ],
          [
            "Repository",
            "Query, transaksi, error domain",
            "Tahu soal gin.Context atau status HTTP.",
          ],
          ["main", "Susun db, repo, handler, router", "Logika bisnis."],
          [
            "c.Request.Context()",
            "Context yang batal saat klien pergi",
            "Diganti context.Background.",
          ],
          [
            "Struct JSON tag",
            "Bentuk respons API",
            "Membocorkan kolom sensitif seperti password_hash.",
          ],
          [
            "Middleware",
            "Auth, logging, recovery",
            "Query database per route secara tersembunyi.",
          ],
        ],
      },
      hasil:
        "Alur request lengkap: HTTP masuk, handler memvalidasi, repository mengambil data, respons JSON keluar dengan status yang tepat untuk tiap keadaan.",
      contoh: {
        lang: "go",
        code: `func main() {
\tdb := bukaDB()
\trepo := &ProdukRepo{db: db}
\thandler := &ProdukHandler{repo: repo}

\tr := gin.Default()
\tr.GET("/produk/:id", handler.Detail)
\tr.Run(":8080")
}`,
        output: `$ curl localhost:8080/produk/1
{"id":1,"nama":"Kopi Arabika 250g","harga":85000,"stok":12}`,
      },
      error: [
        [
          "nil pointer dereference pada repo",
          "Handler dibuat tanpa mengisi field repo. Susun dependensi lengkap di main.",
        ],
        [
          "Query jalan terus walau klien disconnect",
          "Context request tidak diteruskan. Pakai c.Request.Context di semua panggilan.",
        ],
        [
          "Respons berisi field internal",
          "Struct database langsung di-JSON-kan. Buat struct respons khusus.",
        ],
      ],
      catatan: [
        "Satu handler struct per resource menjaga router tetap terbaca.",
        "Tambahkan timeout per request lewat middleware context agar query lambat tidak menggantung.",
        "Pola susun manual ini adalah dependency injection sederhana; tidak perlu framework DI.",
      ],
      refs: [GIN_DOCS, GO_DB_QUERY],
    },
  ],
  "go-auth": [
    {
      definisi:
        "bcrypt adalah algoritma hash password yang sengaja lambat dan menyertakan salt acak di dalam hasilnya. Password asli tidak pernah disimpan; saat login, password yang dimasukkan dibandingkan dengan hash tersimpan. Dipakai untuk semua penyimpanan password karena database yang bocor tidak langsung membocorkan password pengguna.",
      sintaks: {
        lang: "go",
        code: `hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
// simpan string(hash) ke kolom password_hash

err = bcrypt.CompareHashAndPassword([]byte(hashTersimpan), []byte(password))
if err != nil {
\t// password salah
}`,
      },
      tabel: {
        judul: "Fungsi dan parameter bcrypt",
        kolom: ["Fungsi / parameter", "Arti", "Catatan"],
        baris: [
          [
            "GenerateFromPassword(pw, cost)",
            "Buat hash bersalt",
            "Hasil 60 karakter, simpan sebagai TEXT.",
          ],
          [
            "CompareHashAndPassword(hash, pw)",
            "Periksa kecocokan",
            "nil berarti cocok; selain itu salah.",
          ],
          [
            "bcrypt.DefaultCost",
            "Cost 10, sekitar 250 ms",
            "Naikkan seiring perangkat keras; ukur di servermu.",
          ],
          [
            "Salt",
            "Acak per password, tertanam di hash",
            "Dua password sama menghasilkan hash berbeda.",
          ],
          [
            "Batas 72 byte",
            "Input lebih panjang dipotong",
            "Tolak password sangat panjang atau pra-hash dengan hati-hati.",
          ],
          [
            "Alternatif modern",
            "Argon2id",
            "Pilihan OWASP pertama; bcrypt tetap layak.",
          ],
        ],
      },
      hasil:
        "Kolom password_hash berisi string seperti $2a$10$... yang tidak bisa dibalik menjadi password. Perbandingan berjalan dalam waktu yang dirancang lambat untuk menyulitkan tebakan massal.",
      contoh: {
        lang: "go",
        code: `hash, _ := bcrypt.GenerateFromPassword([]byte("rahasia123"), bcrypt.DefaultCost)
fmt.Println(string(hash))
fmt.Println(bcrypt.CompareHashAndPassword(hash, []byte("rahasia123")) == nil)
fmt.Println(bcrypt.CompareHashAndPassword(hash, []byte("salah")) == nil)`,
        output: `$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
true
false`,
      },
      error: [
        [
          "crypto/bcrypt: hashedSecret too short",
          "Hash tersimpan rusak atau terpotong kolom. Pastikan kolom TEXT dan nilai utuh.",
        ],
        [
          "Password benar tapi selalu ditolak",
          "Urutan argumen CompareHashAndPassword terbalik: hash dulu, baru password.",
        ],
        [
          "Login terasa sangat lambat",
          "Cost terlalu tinggi untuk server. Ukur; target sekitar 250 sampai 500 ms.",
        ],
      ],
      catatan: [
        "Jangan pernah meng-hash dengan SHA-256 polos; terlalu cepat untuk ditebak.",
        "Jangan mencatat password atau hash ke log.",
        "Saat cost dinaikkan, hash lama tetap bisa diverifikasi dan bisa diperbarui saat login berikutnya.",
      ],
      refs: [PKG_BCRYPT, OWASP_PW],
    },
    {
      definisi:
        "Register adalah alur membuat akun: validasi input, hash password, simpan pengguna, dan tangani email yang sudah terdaftar sebagai konflik. Respons tidak boleh membocorkan apakah email tertentu sudah punya akun secara berlebihan, dan password tidak pernah ikut dikembalikan.",
      sintaks: {
        lang: "go",
        code: `type DaftarRequest struct {
\tNama     string \`json:"nama" binding:"required,min=2"\`
\tEmail    string \`json:"email" binding:"required,email"\`
\tPassword string \`json:"password" binding:"required,min=8"\`
}

hash, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
id, err := repo.BuatPengguna(ctx, req.Nama, req.Email, string(hash))`,
      },
      tabel: {
        judul: "Langkah register dan status hasilnya",
        kolom: ["Langkah", "Pemeriksaan", "Status bila gagal"],
        baris: [
          [
            "Bind dan validasi JSON",
            "Email format benar, password minimal 8",
            "400 Bad Request",
          ],
          [
            "Normalisasi email",
            "Huruf kecil, tanpa spasi tepi",
            "Mencegah akun ganda beda kapital.",
          ],
          ["Hash password", "bcrypt cost sesuai", "500 bila gagal internal"],
          [
            "INSERT pengguna",
            "UNIQUE email di database",
            "409 Conflict bila sudah ada",
          ],
          ["Respons sukses", "id, nama, email saja", "201 Created"],
          [
            "Rate limit register",
            "Batas percobaan per IP",
            "429 Too Many Requests",
          ],
        ],
      },
      hasil:
        "Akun tersimpan dengan password ter-hash dan API membalas 201 berisi data publik pengguna. Email ganda menghasilkan 409 tanpa membuat baris baru.",
      contoh: {
        lang: "bash",
        code: `curl -i -X POST localhost:8080/auth/daftar \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Budi","email":"budi@contoh.id","password":"rahasia123"}'`,
        output: `HTTP/1.1 201 Created
{"id":7,"nama":"Budi","email":"budi@contoh.id"}`,
      },
      error: [
        [
          "duplicate key pada email",
          "Belum dipetakan. Tangkap SQLSTATE 23505 dan balas 409.",
        ],
        [
          "Password ikut di respons",
          "Struct pengguna database di-JSON-kan utuh. Buat struct respons tanpa password_hash.",
        ],
        [
          "Validasi hanya di frontend",
          "API bisa dipanggil langsung. Validasi selalu di server.",
        ],
      ],
      catatan: [
        "Constraint UNIQUE di database adalah penjaga terakhir; cek SELECT dulu saja tidak cukup karena race condition.",
        "Pertimbangkan verifikasi email sebelum akun bisa dipakai penuh.",
        "Catat waktu daftar dan jangan simpan password dalam bentuk apa pun selain hash.",
      ],
      refs: [OWASP_PW, GIN_DOCS],
    },
    {
      definisi:
        "JWT access token adalah token bertanda tangan yang membuktikan identitas pemegangnya tanpa server menyimpan sesi. Isinya klaim seperti sub (id pengguna), peran, dan exp (waktu kedaluwarsa). Login memeriksa password, lalu menerbitkan token berumur pendek, misalnya 15 menit, yang dikirim klien sebagai header Authorization Bearer.",
      sintaks: {
        lang: "go",
        code: `klaim := jwt.MapClaims{
\t"sub":   pengguna.ID,
\t"email": pengguna.Email,
\t"peran": pengguna.Peran,
\t"exp":   time.Now().Add(15 * time.Minute).Unix(),
\t"iat":   time.Now().Unix(),
}
token := jwt.NewWithClaims(jwt.SigningMethodHS256, klaim)
tokenString, err := token.SignedString([]byte(secret))`,
      },
      tabel: {
        judul: "Klaim JWT yang umum",
        kolom: ["Klaim", "Arti", "Catatan"],
        baris: [
          ["sub", "Subject, id pengguna", "Identitas utama token."],
          [
            "exp",
            "Waktu kedaluwarsa (Unix)",
            "Wajib ada; access token pendek saja.",
          ],
          ["iat", "Waktu diterbitkan", "Membantu audit dan pencabutan massal."],
          [
            "iss / aud",
            "Penerbit dan penerima token",
            "Periksa saat verifikasi di sistem besar.",
          ],
          [
            "peran",
            "Klaim khusus aplikasi",
            "Jangan isi data sensitif; payload bisa dibaca siapa pun.",
          ],
          [
            "alg HS256",
            "HMAC SHA-256 dengan secret bersama",
            "Secret panjang dan acak, dari environment.",
          ],
        ],
      },
      hasil:
        "Klien menerima accessToken dan memakainya di header Authorization. Server memverifikasi tanda tangan dan exp di tiap request tanpa query sesi.",
      contoh: {
        lang: "bash",
        code: `curl -X POST localhost:8080/auth/masuk \\
  -H "Content-Type: application/json" \\
  -d '{"email":"budi@contoh.id","password":"rahasia123"}'`,
        output: `{"accessToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjcsImV4cCI6MTc5NzAwODAwMH0.tanda-tangan"}`,
      },
      error: [
        [
          "Email ada tapi password salah dibalas beda",
          "Membocorkan keberadaan akun. Balas pesan sama: email atau password salah, 401.",
        ],
        [
          "token is expired",
          "exp sudah lewat. Klien memakai refresh token untuk token baru.",
        ],
        [
          "signature is invalid",
          "Secret berbeda antara penerbit dan pemeriksa, atau token diubah.",
        ],
      ],
      catatan: [
        "Payload JWT hanya di-encode, bukan dienkripsi; jangan taruh rahasia di dalamnya.",
        "Access token yang bocor berlaku sampai exp; karena itu umurnya pendek.",
        "Pesan error login selalu generik agar tidak membantu penyerang menebak akun.",
      ],
      refs: [RFC7519, OWASP_JWT],
    },
    {
      definisi:
        "Middleware auth Gin adalah fungsi yang berjalan sebelum handler untuk memeriksa header Authorization. Ia memverifikasi JWT, dan bila sah menyimpan identitas pengguna ke gin.Context agar handler berikutnya bisa memakainya. Bila tidak sah, request dihentikan dengan 401 dan handler tidak pernah berjalan.",
      sintaks: {
        lang: "go",
        code: `func AuthMiddleware(secret string) gin.HandlerFunc {
\treturn func(c *gin.Context) {
\t\theader := c.GetHeader("Authorization")
\t\ttokenString := strings.TrimPrefix(header, "Bearer ")
\t\ttoken, err := jwt.Parse(tokenString, func(t *jwt.Token) (any, error) {
\t\t\tif _, ok := t.Method.(*jwt.SigningMethodHMAC); !ok {
\t\t\t\treturn nil, fmt.Errorf("alg tidak dikenal")
\t\t\t}
\t\t\treturn []byte(secret), nil
\t\t})
\t\tif err != nil || !token.Valid {
\t\t\tc.AbortWithStatusJSON(http.StatusUnauthorized,
\t\t\t\tgin.H{"error": "token tidak valid"})
\t\t\treturn
\t\t}
\t\tklaim := token.Claims.(jwt.MapClaims)
\t\tc.Set("penggunaID", int64(klaim["sub"].(float64)))
\t\tc.Next()
\t}
}`,
      },
      tabel: {
        judul: "Bagian middleware auth",
        kolom: ["Bagian", "Tugas", "Catatan"],
        baris: [
          [
            'c.GetHeader("Authorization")',
            "Ambil header token",
            "Format Bearer <token>.",
          ],
          [
            "jwt.Parse + keyfunc",
            "Verifikasi tanda tangan dan exp",
            "Periksa alg untuk mencegah alg confusion.",
          ],
          [
            "c.AbortWithStatusJSON",
            "Hentikan rantai dengan 401",
            "Tanpa Abort, handler tetap jalan.",
          ],
          [
            "c.Set / c.Get",
            "Titip identitas ke handler",
            "Kunci string konsisten di seluruh kode.",
          ],
          [
            "c.Next()",
            "Lanjut ke handler berikut",
            "Dipanggil setelah identitas tersimpan.",
          ],
          [
            "r.Group + Use",
            "Pasang ke sekelompok route",
            "Route publik di luar grup.",
          ],
        ],
      },
      hasil:
        "Route terlindungi hanya bisa diakses dengan token sah. Handler membaca penggunaID dari context tanpa mengurai token lagi.",
      contoh: {
        lang: "bash",
        code: `curl -i localhost:8080/profil
curl -i localhost:8080/profil -H "Authorization: Bearer <redacted>`,
        output: `HTTP/1.1 401 Unauthorized
{"error":"token tidak valid"}

HTTP/1.1 200 OK
{"id":7,"email":"budi@contoh.id"}`,
      },
      error: [
        [
          "Handler tetap jalan walau token salah",
          "Lupa c.Abort. c.JSON saja tidak menghentikan rantai middleware Gin.",
        ],
        [
          "panic interface conversion sub",
          "Klaim sub bertipe float64 dari JSON. Konversi dengan pemeriksaan tipe.",
        ],
        [
          "Semua route kena auth termasuk login",
          "Middleware dipasang global. Pisahkan grup publik dan terlindungi.",
        ],
      ],
      catatan: [
        "Verifikasi alg secara eksplisit; jangan terima alg none.",
        "Simpan klaim yang sudah divalidasi sebagai struct bertipe agar handler aman.",
        "Middleware auth menjawab siapa kamu; otorisasi peran adalah langkah berikutnya.",
      ],
      refs: [GIN_DOCS, OWASP_JWT],
    },
    {
      definisi:
        "Otorisasi menentukan apa yang boleh dilakukan pengguna yang sudah terautentikasi. Pola paling sederhana adalah role: pengguna biasa dan admin. Middleware peran membaca klaim peran dari token dan menolak dengan 403 bila peran tidak cukup. Autentikasi gagal itu 401, peran kurang itu 403.",
      sintaks: {
        lang: "go",
        code: `func ButuhPeran(peran ...string) gin.HandlerFunc {
\treturn func(c *gin.Context) {
\t\tmilik, _ := c.Get("peran")
\t\tfor _, p := range peran {
\t\t\tif milik == p {
\t\t\t\tc.Next()
\t\t\t\treturn
\t\t\t}
\t\t}
\t\tc.AbortWithStatusJSON(http.StatusForbidden,
\t\t\tgin.H{"error": "akses ditolak"})
\t}
}

admin := r.Group("/admin", AuthMiddleware(secret), ButuhPeran("admin"))`,
      },
      tabel: {
        judul: "Keputusan akses dan statusnya",
        kolom: ["Keadaan", "Status", "Contoh"],
        baris: [
          [
            "Tanpa token atau token rusak",
            "401 Unauthorized",
            "GET /profil tanpa header.",
          ],
          [
            "Token sah, peran kurang",
            "403 Forbidden",
            "Pengguna biasa DELETE /produk/1.",
          ],
          [
            "Token sah, peran cukup",
            "200 atau sesuai aksi",
            "Admin menghapus produk.",
          ],
          [
            "Data milik orang lain",
            "403 atau 404",
            "Pesanan pengguna lain; 404 menyembunyikan keberadaan.",
          ],
          [
            "Peran berubah di database",
            "Berlaku di token berikutnya",
            "Token lama memuat peran lama sampai exp.",
          ],
        ],
      },
      hasil:
        "Endpoint admin hanya bisa dijangkau peran admin. Pengguna biasa menerima 403 yang jelas, bukan data atau error server.",
      contoh: {
        lang: "bash",
        code: `curl -i -X DELETE localhost:8080/produk/1 \\
  -H "Authorization: Bearer <redacted>`,
        output: `HTTP/1.1 403 Forbidden
{"error":"akses ditolak"}`,
      },
      error: [
        [
          "Cek peran hanya menyembunyikan tombol di frontend",
          "API tetap terbuka. Pemeriksaan wajib di server.",
        ],
        [
          "Peran dari body request dipercaya",
          "Klien bisa mengarang peran. Ambil dari token terverifikasi saja.",
        ],
        [
          "401 dan 403 tertukar",
          "401 belum terautentikasi, 403 sudah tapi tidak berhak.",
        ],
      ],
      catatan: [
        "Selain peran, periksa kepemilikan data: pengguna hanya boleh mengubah pesanannya sendiri.",
        "Untuk kebutuhan rumit, naik ke permission per aksi, misalnya produk:hapus.",
        "Uji matriks akses: tanpa token, pengguna, admin, untuk tiap endpoint sensitif.",
      ],
      refs: [OWASP_JWT, GIN_DOCS],
    },
    {
      definisi:
        "Refresh token adalah token berumur panjang untuk meminta access token baru tanpa login ulang. Berbeda dengan access token, refresh token disimpan di server dalam bentuk hash agar bisa dicabut. Setiap pemakaian menerbitkan refresh token baru dan membatalkan yang lama, pola ini disebut rotasi.",
      sintaks: {
        lang: "go",
        code: `// saat login: buat token acak, simpan hash-nya
mentah := acakToken(32)
hash := sha256.Sum256([]byte(mentah))
repo.SimpanRefresh(ctx, penggunaID, hex.EncodeToString(hash[:]),
\ttime.Now().Add(30*24*time.Hour))

// saat refresh: cocokkan hash, cabut lama, terbitkan pasangan baru`,
      },
      tabel: {
        judul: "Access token lawan refresh token",
        kolom: ["Aspek", "Access token", "Refresh token"],
        baris: [
          ["Umur", "Menit, misalnya 15", "Hari sampai minggu"],
          ["Disimpan server", "Tidak, JWT mandiri", "Ya, dalam bentuk hash"],
          ["Bisa dicabut", "Tidak sampai exp", "Ya, hapus barisnya"],
          ["Dikirim ke", "Semua endpoint API", "Hanya endpoint refresh"],
          ["Bentuk", "JWT bertanda tangan", "String acak buram (opaque)"],
          ["Rotasi", "Baru tiap refresh", "Lama dibatalkan tiap dipakai"],
        ],
      },
      hasil:
        "Pengguna tetap masuk berminggu-minggu tanpa password, tetapi sesi bisa dicabut kapan pun, misalnya saat logout atau ganti password.",
      contoh: {
        lang: "bash",
        code: `curl -X POST localhost:8080/auth/refresh \\
  -H "Content-Type: application/json" \\
  -d '{"refreshToken":"token-acak-panjang"}'`,
        output: `{"accessToken":"eyJ...baru","refreshToken":"token-acak-baru"}`,
      },
      error: [
        [
          "Refresh token lama masih bisa dipakai",
          "Rotasi belum membatalkan yang lama. Tandai terpakai dan tolak pemakaian ulang.",
        ],
        [
          "Refresh token disimpan mentah",
          "Database bocor berarti sesi bocor. Simpan hash SHA-256 saja.",
        ],
        [
          "Logout tidak berpengaruh",
          "Baris refresh token tidak dihapus saat logout.",
        ],
      ],
      catatan: [
        "Pemakaian ulang refresh token lama adalah tanda pencurian; cabut semua sesi pengguna itu.",
        "Untuk web, simpan refresh token di cookie httpOnly agar tidak terbaca JavaScript.",
        "Beri tiap perangkat baris sendiri agar bisa logout per perangkat.",
      ],
      refs: [OWASP_JWT, RFC7519],
    },
    {
      definisi:
        "Rate limit membatasi jumlah request dalam jendela waktu, misalnya 5 percobaan login per menit per IP, untuk memperlambat tebakan password dan penyalahgunaan. Header keamanan adalah header respons yang mengurangi risiko di browser, seperti X-Content-Type-Options dan Content-Security-Policy.",
      sintaks: {
        lang: "go",
        code: `func HeaderKeamanan() gin.HandlerFunc {
\treturn func(c *gin.Context) {
\t\tc.Header("X-Content-Type-Options", "nosniff")
\t\tc.Header("X-Frame-Options", "DENY")
\t\tc.Header("Referrer-Policy", "no-referrer")
\t\tc.Next()
\t}
}

// limiter sederhana per IP untuk endpoint auth
limiter := rate.NewLimiter(rate.Every(time.Minute/5), 5)`,
      },
      tabel: {
        judul: "Header keamanan dan batas laju",
        kolom: ["Header / batas", "Nilai contoh", "Melindungi dari"],
        baris: [
          [
            "X-Content-Type-Options",
            "nosniff",
            "Browser menebak tipe konten berbahaya.",
          ],
          ["X-Frame-Options", "DENY", "Clickjacking lewat iframe."],
          [
            "Content-Security-Policy",
            "default-src 'self'",
            "Script suntikan (XSS) di halaman web.",
          ],
          [
            "Strict-Transport-Security",
            "max-age=31536000",
            "Penurunan HTTPS ke HTTP.",
          ],
          [
            "Rate limit login",
            "5 per menit per IP",
            "Tebakan password massal.",
          ],
          [
            "Status terlampaui",
            "429 + Retry-After",
            "Klien tahu kapan mencoba lagi.",
          ],
        ],
      },
      hasil:
        "Percobaan login berlebihan dibalas 429 sebelum menyentuh database, dan respons membawa header yang memperkeras browser.",
      contoh: {
        lang: "bash",
        code: `curl -si -X POST localhost:8080/auth/masuk -d '{}' | head -8`,
        output: `HTTP/1.1 429 Too Many Requests
Retry-After: 42
X-Content-Type-Options: nosniff
{"error":"terlalu banyak percobaan, coba lagi nanti"}`,
      },
      error: [
        [
          "Semua pengguna kena limit bersama",
          "Kunci limit memakai IP proxy yang sama. Atur trusted proxies Gin agar IP asli terbaca.",
        ],
        [
          "Limit hanya di memori satu instance",
          "Di banyak instance batasnya berlipat. Pakai Redis untuk hitungan bersama.",
        ],
        [
          "Header keamanan hilang di respons error",
          "Middleware dipasang setelah route. Pasang paling awal secara global.",
        ],
      ],
      catatan: [
        "Batasi juga per akun, bukan hanya per IP, untuk serangan terdistribusi.",
        "Jangan memberi tahu sisa percobaan secara detail ke penyerang.",
        "Uji header dengan curl -i, bukan hanya percaya kode.",
      ],
      refs: [
        [
          "OWASP, HTTP Headers Cheat Sheet",
          "https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html",
        ],
        [
          "pkg.go.dev, golang.org/x/time/rate",
          "https://pkg.go.dev/golang.org/x/time/rate",
        ],
      ],
    },
    {
      definisi:
        "Secret adalah nilai sensitif seperti JWT secret, password database, dan kunci API. Ia dibaca dari environment variable saat program mulai, divalidasi keberadaan dan panjangnya, dan tidak pernah ditulis di kode atau di-commit ke Git. Program yang secret-nya kurang harus gagal cepat saat startup.",
      sintaks: {
        lang: "go",
        code: `secret := os.Getenv("JWT_SECRET")
if len(secret) < 32 {
\tlog.Fatal("JWT_SECRET wajib ada dan minimal 32 karakter")
}

dsn := os.Getenv("DATABASE_URL")
if dsn == "" {
\tlog.Fatal("DATABASE_URL wajib ada")
}`,
      },
      tabel: {
        judul: "Aturan mengelola secret",
        kolom: ["Aturan", "Alasan", "Contoh"],
        baris: [
          [
            "Dari environment",
            "Kode sama di semua lingkungan",
            'os.Getenv("JWT_SECRET")',
          ],
          [
            "Validasi saat startup",
            "Gagal cepat, bukan di request pertama",
            "log.Fatal bila kosong atau pendek.",
          ],
          [
            ".env tidak di-commit",
            "Git menyimpan selamanya",
            ".env masuk .gitignore, .env.example tanpa nilai.",
          ],
          ["Panjang dan acak", "Sulit ditebak", "openssl rand -hex 32"],
          [
            "Beda per lingkungan",
            "Bocor di dev tidak kena produksi",
            "Secret staging dan produksi terpisah.",
          ],
          [
            "Rotasi berkala",
            "Membatasi dampak kebocoran",
            "Ganti secret, token lama kedaluwarsa alami.",
          ],
        ],
      },
      hasil:
        "Aplikasi hanya berjalan bila konfigurasi lengkap. Repositori bersih dari secret dan tiap lingkungan memakai nilainya sendiri.",
      contoh: {
        lang: "bash",
        code: `JWT_SECRET=$(openssl rand -hex 32) \\
DATABASE_URL=postgres://toko:rahasia@localhost:5432/toko \\
./toko-api`,
        output: `2026/12/11 23:58:02 server berjalan di :8080`,
      },
      error: [
        [
          "Secret ter-commit ke Git",
          "Anggap bocor selamanya. Rotasi secretnya, jangan hanya menghapus berkas.",
        ],
        [
          "Program jalan dengan secret kosong",
          "Tidak ada validasi. Tambahkan pemeriksaan panjang minimum.",
        ],
        [
          "Secret tercetak di log startup",
          "Jangan log nilai konfigurasi sensitif, cukup nama yang kurang.",
        ],
      ],
      catatan: [
        "Di produksi gunakan secret manager platform atau berkas environment berizin ketat.",
        "Token yang ditandatangani secret lama tidak valid setelah rotasi; rencanakan masa transisi bila perlu.",
        ".env.example mendokumentasikan nama variabel tanpa nilai asli.",
      ],
      refs: [
        [
          "OWASP, Secrets Management Cheat Sheet",
          "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
        ],
        ["pkg.go.dev, package os", "https://pkg.go.dev/os"],
      ],
    },
  ],
}
