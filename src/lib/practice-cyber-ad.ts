import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 59-60 (16 lesson): GraphQL Security dan OAuth dan OIDC Deep Dive.
   Defensif lab legal: konfigurasi API aman, otorisasi, dan pengelolaan token. */

export const PRACTICE_CYBER_AD: Record<number, PracticeSession[]> = {
  59: [
    // Introspection
    sesi(
      "Introspection GraphQL di produksi",
      "API GraphQL perusahaan di produksi menjawab query introspection lengkap: semua tipe, field, dan mutasi terlihat siapa pun tanpa login.",
      "Kamu bisa menangani Introspection pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        term(
          "Jalankan di terminal: Introspection",
          "Buktikan introspection terbuka di endpoint lab perusahaan. Ketik perintah curl mengirim query introspection __schema ke endpoint GraphQL lab.",
          "Endpoint lab: https://api-lab.perusahaan.co.id/graphql\nTugas: kirim query { __schema { types { name } } } dengan curl.",
          ["curl.*__schema", "curl.*graphql.*introspection"],
          ["Kirim query __schema lewat curl.", "curl -X POST endpoint dengan body query __schema."],
          "Respons memuat seluruh skema: peta lengkap API tersedia untuk siapa pun, memudahkan penyerang menemukan field sensitif.",
          "Terminal membuktikan introspection terbuka di produksi.",
          [
            ["ping", "Ping tidak menunjukkan skema GraphQL."],
            ["curl\\s+https://api-lab\\.perusahaan\\.co\\.id/?\\s*$", "Itu hanya mengambil halaman utama, bukan query introspection."],
          ]
        ),
        pilih(
          "Keputusan: Introspection",
          "Keputusan yang benar soal introspection di produksi apa?",
          [
            ["Matikan introspection untuk publik di produksi; pengembang memakai skema dari repositori/dokumentasi internal", true, "Benar. Peta API tidak perlu dibagikan ke penyerang."],
            ["Biarkan, keamanan tidak boleh bergantung pada kerahasiaan skema saja", false, "Belum tepat. Betul bukan satu-satunya pertahanan, tetapi membagikan peta lengkap tetap mempermudah serangan."],
            ["Matikan seluruh API GraphQL", false, "Belum tepat. Yang dimatikan introspection-nya, bukan API-nya."],
          ],
          ["Pertahanan berlapis: jangan bagikan peta secara gratis.", "Otorisasi tetap wajib di tiap field walau introspection mati."],
          "Introspection mati di produksi dan otorisasi field tetap ditegakkan.",
          "Introspection produksi dimatikan dan diverifikasi."
        ),
        isi(
          "Tantangan: terapkan Introspection",
          "Isi kebijakan skema GraphQL perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Dokumentasi API untuk mitra", terima: ["Portal pengembang terautentikasi, bukan introspection publik"], opsi: ["Portal pengembang terautentikasi, bukan introspection publik", "Introspection terbuka untuk semua", "Tidak ada dokumentasi sama sekali"] },
            { label: "Field sensitif di skema", terima: ["Tetap dilindungi otorisasi, tidak mengandalkan tersembunyi"], opsi: ["Tetap dilindungi otorisasi, tidak mengandalkan tersembunyi", "Cukup disembunyikan dari skema", "Diberi nama sulit ditebak"] },
          ],
          "Dokumentasi mitra: {0}. Field sensitif: {1}.",
          ["Tersembunyi bukan berarti terlindungi.", "Mitra sah mendapat dokumentasi lewat jalur terautentikasi."],
          "Skema tidak dibagikan publik dan field sensitif tetap berotorisasi.",
          "Kebijakan skema GraphQL tercatat."
        ),
      ],
      "Introspection di produksi membagikan peta lengkap API ke siapa pun. Matikan untuk publik, dokumentasi lewat portal terautentikasi, otorisasi field tetap wajib.",
      ["Jangan bagikan peta API gratis", "Tersembunyi bukan terlindungi", "Dokumentasi mitra terautentikasi"]
    ),
    // Depth Limit
    sesi(
      "Depth limit: query bersarang tak berujung",
      "Skema GraphQL perusahaan punya relasi melingkar pengguna-teman-teman. Satu query bersarang sangat dalam membuat server bekerja keras dan melambat untuk semua.",
      "Kamu bisa menangani Depth Limit pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Depth Limit",
          "Tandai ciri query yang menyerang lewat kedalaman dan kompleksitas.",
          ["Query masuk", "Keterangan"],
          [
            ["Teman dari teman dari teman bersarang 20 tingkat", "kedalaman berlebihan"],
            ["Ribuan field diminta dalam satu query", "kompleksitas tinggi"],
            ["Alias yang sama diulang ratusan kali", "penggandaan beban"],
            ["Query profil pengguna kedalaman 3", "pemakaian normal"],
            ["Daftar tanpa batas pagination diminta sekaligus", "hasil raksasa"],
          ],
          [0, 1, 2, 4],
          ["Satu query GraphQL bisa meminta pekerjaan sebesar apa pun.", "Batas kedalaman dan kompleksitas membatasi pekerjaan per query."],
          "Nesting dalam, field ribuan, alias berulang, dan daftar tanpa pagination adalah beban yang harus dibatasi.",
          "Ciri query berlebihan terpetakan."
        ),
        kode(
          "Perbaiki konfigurasi: Depth Limit",
          "Pasang batas kedalaman dan kompleksitas pada server GraphQL ini. Lengkapi konfigurasi validasi query-nya.",
          "javascript",
          "const server = new ApolloServer({\n  typeDefs,\n  resolvers,\n  validationRules: [\n    // tambahkan batas di sini\n  ],\n})",
          [
            ["Batas kedalaman", "depthLimit\\(\\s*\\d+"],
            ["Batas kompleksitas/biaya", "(complexity|queryComplexity|costLimit)"],
            ["Aturan validasi terpasang", "validationRules"],
          ],
          "const server = new ApolloServer({\n  typeDefs,\n  resolvers,\n  validationRules: [\n    depthLimit(7),\n    createComplexityLimitRule(1000),\n  ],\n})",
          ["Dua batas: seberapa dalam dan seberapa mahal.", "depthLimit dan aturan kompleksitas di validationRules."],
          "Query melebihi kedalaman/biaya ditolak sebelum resolver bekerja, server tetap responsif.",
          "Batas kedalaman dan kompleksitas terpasang dan teruji."
        ),
        isi(
          "Tantangan: terapkan Depth Limit",
          "Isi keputusan batas query perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Nilai batas", terima: ["Berdasarkan query sah terdalam/termahal yang nyata, ditambah margin"], opsi: ["Berdasarkan query sah terdalam/termahal yang nyata, ditambah margin", "Sekecil mungkin tanpa melihat pemakaian sah", "Tanpa batas agar fleksibel"] },
            { label: "Pagination daftar", terima: ["Wajib batas maksimum hasil per permintaan"], opsi: ["Wajib batas maksimum hasil per permintaan", "Boleh minta semua data sekaligus", "Batas hanya untuk pengguna gratis"] },
          ],
          "Nilai batas: {0}. Pagination: {1}.",
          ["Batas yang mematahkan query sah akan dimatikan orang.", "Ukur pemakaian sah sebelum menetapkan angka."],
          "Batas berbasis data dan pagination wajib menjaga server tetap sehat.",
          "Kebijakan batas query tercatat."
        ),
      ],
      "Depth limit dan batas kompleksitas menolak query bersarang dan mahal sebelum resolver bekerja. Tetapkan dari pemakaian sah nyata dan wajibkan pagination.",
      ["Satu query bisa meminta pekerjaan raksasa", "Batas kedalaman dan kompleksitas", "Pagination wajib berbatas"]
    ),
    // Batching
    sesi(
      "Batching: banyak operasi satu permintaan",
      "Endpoint GraphQL perusahaan menerima array berisi ratusan operasi dalam satu HTTP request. Batas rate per request jadi tidak berarti untuk menebak password.",
      "Kamu bisa menangani Batching pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Batching",
          "Tandai penyalahgunaan batching pada temuan ini.",
          ["Fakta", "Keterangan"],
          [
            ["Ratusan percobaan login dalam satu request batch", "rate limit dilewati"],
            ["Batch dipakai menggandakan query mahal", "beban berlipat"],
            ["Alias login berulang dengan password berbeda", "tebakan kredensial"],
            ["Klien resmi mengirim satu operasi per request", "pemakaian normal"],
            ["Tidak ada batas jumlah operasi per batch", "tanpa pagar"],
          ],
          [0, 1, 2, 4],
          ["Rate limit per request runtuh bila satu request berisi ratusan operasi.", "Batching harus dibatasi atau dimatikan bila tidak dibutuhkan."],
          "Batch tanpa batas mengubah satu request jadi ratusan percobaan: rate limit dan biaya query dilewati.",
          "Penyalahgunaan batching terpetakan."
        ),
        pilih(
          "Keputusan: Batching",
          "Kebijakan batching yang benar untuk API ini apa?",
          [
            ["Matikan batching bila klien tidak butuh, atau batasi jumlah operasi dan hitung rate limit per operasi", true, "Benar. Pagar dihitung per operasi, bukan per request."],
            ["Biarkan, batching membuat API lebih efisien", false, "Belum tepat. Efisiensi tanpa batas adalah celah tebakan kredensial."],
            ["Naikkan batas rate per request agar seimbang", false, "Belum tepat. Itu justru memberi lebih banyak percobaan."],
          ],
          ["Hitung operasi, bukan request.", "Kebutuhan klien nyata menentukan batching hidup atau mati."],
          "Batching dimatikan/dibatasi dan rate dihitung per operasi menutup celahnya.",
          "Kebijakan batching diperbaiki dan teruji."
        ),
        isi(
          "Tantangan: terapkan Batching",
          "Isi perlindungan operasi sensitif GraphQL. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Mutasi login", terima: ["Rate limit ketat per akun dan IP, MFA, deteksi tebakan"], opsi: ["Rate limit ketat per akun dan IP, MFA, deteksi tebakan", "Tanpa batas agar pengguna nyaman", "Hanya captcha setelah 1000 gagal"] },
            { label: "Alias berulang pada field sensitif", terima: ["Dibatasi/dideteksi sebagai pola penyalahgunaan"], opsi: ["Dibatasi/dideteksi sebagai pola penyalahgunaan", "Bebas tanpa batas", "Hanya dibatasi di dokumentasi"] },
          ],
          "Mutasi login: {0}. Alias sensitif: {1}.",
          ["Operasi sensitif butuh pagar lebih ketat dari query biasa.", "Alias adalah batching menyamar dalam satu operasi."],
          "Rate limit per operasi dan deteksi alias menjaga mutasi sensitif.",
          "Kebijakan operasi sensitif tercatat."
        ),
      ],
      "Batching tanpa batas melewati rate limit dan menggandakan beban. Matikan bila tak dibutuhkan, batasi jumlah operasi, hitung rate per operasi.",
      ["Hitung operasi, bukan request", "Alias adalah batching menyamar", "Mutasi login berpagar ketat"]
    ),
    // Field Authorization
    sesi(
      "Field authorization: tiap field diperiksa",
      "Query profil pengguna mengembalikan field gaji dan catatan internal ke siapa pun yang login, karena otorisasi hanya diperiksa di level query, bukan field.",
      "Kamu bisa menangani Field Authorization pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        term(
          "Jalankan di terminal: Field Authorization",
          "Buktikan field sensitif bisa diminta pengguna biasa di lab. Ketik perintah curl mengirim query meminta field gaji pengguna lain ke endpoint lab dengan token pengguna biasa.",
          "Endpoint lab: https://api-lab.perusahaan.co.id/graphql, token pengguna biasa tersedia sebagai $TOKEN\nTugas: query user(id) { nama gaji } dengan header Authorization.",
          ["curl.*gaji", "curl.*Authorization.*graphql"],
          ["Minta field gaji secara eksplisit dalam query.", "curl dengan query user { nama gaji } dan token pengguna biasa."],
          "Field gaji pengguna lain kembali ke pengguna biasa: otorisasi field tidak ada, hanya login yang diperiksa.",
          "Terminal membuktikan field sensitif terbuka untuk pengguna biasa.",
          [
            ["curl.*__schema", "Itu introspection; tugas ini membuktikan field gaji bisa diminta."],
            ["ping", "Ping tidak membuktikan otorisasi field."],
          ]
        ),
        pilih(
          "Keputusan: Field Authorization",
          "Perbaikan otorisasi GraphQL yang benar apa?",
          [
            ["Periksa otorisasi di tiap field/resolver berdasarkan pemilik data dan peran, bukan hanya autentikasi query", true, "Benar. GraphQL meminta field apa pun; tiap field harus menjaga dirinya."],
            ["Sembunyikan field gaji dari dokumentasi", false, "Belum tepat. Field tetap bisa diminta siapa pun yang menebak namanya."],
            ["Ganti nama field gaji jadi kode acak", false, "Belum tepat. Nama acak bukan otorisasi."],
          ],
          ["Autentikasi menjawab siapa, otorisasi menjawab boleh apa.", "Kepemilikan data diperiksa per objek dan field."],
          "Otorisasi per field/resolver menutup kebocoran data antar pengguna.",
          "Otorisasi field diterapkan dan diuji dengan akun biasa."
        ),
        isi(
          "Tantangan: terapkan Field Authorization",
          "Isi kebijakan otorisasi GraphQL perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Field baru ditambahkan", terima: ["Wajib keputusan otorisasi sebelum rilis, bawaan menolak"], opsi: ["Wajib keputusan otorisasi sebelum rilis, bawaan menolak", "Terbuka dulu, dibatasi bila ada keluhan", "Mengikuti field sebelahnya tanpa ditinjau"] },
            { label: "Pengujian otorisasi", terima: ["Uji otomatis dengan akun peran berbeda dan pemilik berbeda"], opsi: ["Uji otomatis dengan akun peran berbeda dan pemilik berbeda", "Cukup uji dengan akun admin", "Tanpa uji, percaya resolver"] },
          ],
          "Field baru: {0}. Pengujian: {1}.",
          ["Bawaan menolak mencegah field sensitif terbuka tak sengaja.", "Uji dengan akun biasa menemukan kebocoran yang admin tidak lihat."],
          "Bawaan menolak dan uji lintas peran menjaga otorisasi field.",
          "Kebijakan otorisasi GraphQL tercatat."
        ),
      ],
      "Otorisasi GraphQL diperiksa per field/resolver berdasarkan pemilik dan peran. Autentikasi saja tidak cukup karena klien meminta field apa pun.",
      ["Tiap field menjaga dirinya", "Bawaan menolak untuk field baru", "Uji dengan akun biasa, bukan admin"]
    ),
    // Injection
    sesi(
      "Injection lewat argumen GraphQL",
      "Resolver pencarian perusahaan menyusun query database dengan menggabungkan argumen GraphQL langsung ke string SQL. GraphQL tidak otomatis kebal injection.",
      "Kamu bisa menangani Injection pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        kode(
          "Perbaiki konfigurasi: Injection",
          "Perbaiki resolver ini agar memakai parameter terikat, bukan penggabungan string.",
          "javascript",
          "const resolvers = {\n  Query: {\n    cariProduk: async (_, { kata }) => {\n      const sql = `SELECT * FROM produk WHERE nama LIKE '%${kata}%'`\n      return db.query(sql)\n    },\n  },\n}",
          [
            ["Parameter terikat placeholder", "LIKE \\?|LIKE \\$1|placeholder"],
            ["Argumen diteruskan sebagai parameter", "db\\.query\\([^,]+,\\s*\\["],
            ["Tidak ada penggabungan argumen ke SQL", "^(?!.*\\\\$\\\\{kata\\\\}).*$"],
          ],
          "const resolvers = {\n  Query: {\n    cariProduk: async (_, { kata }) => {\n      const sql = 'SELECT * FROM produk WHERE nama LIKE ?'\n      return db.query(sql, [`%${kata}%`])\n    },\n  },\n}",
          ["Pisahkan perintah SQL dari data pengguna.", "Placeholder ? dan argumen sebagai array parameter."],
          "Parameter terikat membuat argumen GraphQL selalu diperlakukan sebagai data, bukan perintah SQL.",
          "Resolver kini memakai parameter terikat dan lolos uji injection."
        ),
        pilih(
          "Keputusan: Injection",
          "Kenapa GraphQL tidak otomatis mencegah injection?",
          [
            ["GraphQL hanya mengantar argumen; resolver yang menyusun SQL/NoSQL tetap bisa menggabungkannya secara berbahaya", true, "Benar. Keamanan query database ada di resolver, bukan di GraphQL."],
            ["GraphQL memvalidasi semua argumen jadi aman", false, "Belum tepat. Validasi tipe bukan sanitasi query."],
            ["Injection hanya masalah REST", false, "Belum tepat. Jalur masuknya beda, celah resolvernya sama."],
          ],
          ["Argumen GraphQL adalah input pengguna seperti lainnya.", "Validasi tipe tidak menggantikan parameter terikat."],
          "Resolver wajib parameter terikat dan validasi argumen seperti API mana pun.",
          "Pemahaman injection GraphQL diterima tim."
        ),
        isi(
          "Tantangan: terapkan Injection",
          "Isi standar resolver perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Query database di resolver", terima: ["Selalu parameter terikat/ORM aman, tanpa gabung string input"], opsi: ["Selalu parameter terikat/ORM aman, tanpa gabung string input", "Gabung string bila input terlihat aman", "Escape manual seadanya"] },
            { label: "Argumen GraphQL", terima: ["Divalidasi tipe, panjang, dan rentang nilainya"], opsi: ["Divalidasi tipe, panjang, dan rentang nilainya", "Diterima apa adanya", "Hanya divalidasi di klien"] },
          ],
          "Query database: {0}. Argumen: {1}.",
          ["Validasi di server, bukan hanya klien.", "Parameter terikat adalah garis pertahanan utama."],
          "Standar resolver menutup injection dari argumen GraphQL.",
          "Standar resolver tercatat."
        ),
      ],
      "GraphQL tidak kebal injection: resolver yang menggabungkan argumen ke SQL/NoSQL tetap rentan. Parameter terikat dan validasi argumen adalah penangkalnya.",
      ["Argumen GraphQL adalah input pengguna", "Parameter terikat di resolver", "Validasi tipe dan rentang di server"]
    ),
    // Rate Limiting
    sesi(
      "Rate limiting GraphQL berbasis biaya",
      "Batas request per menit perusahaan sama untuk query profil ringan dan query laporan raksasa. Penyerang memakai query mahal berulang untuk menguras server.",
      "Kamu bisa menangani Rate Limiting pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Rate Limiting",
          "Tandai kelemahan rate limiting saat ini.",
          ["Keadaan", "Keterangan"],
          [
            ["Semua query dihitung sama walau biayanya beda jauh", "batas tidak adil"],
            ["Tidak ada batas per pengguna/akun", "satu akun menguras semua"],
            ["Mutasi sensitif tanpa batas khusus", "tebakan bebas"],
            ["Biaya query dihitung dari field yang diminta", "arah perbaikan"],
            ["Batas request per IP saja, IP bisa berganti", "mudah dilewati"],
          ],
          [0, 1, 2, 4],
          ["GraphQL: satu request bisa sangat ringan atau sangat mahal.", "Rate limit berbasis biaya dan identitas."],
          "Menghitung request tanpa biaya dan tanpa identitas membuat query mahal jadi senjata pengurasan.",
          "Kelemahan rate limiting terpetakan."
        ),
        pilih(
          "Keputusan: Rate Limiting",
          "Desain rate limiting GraphQL yang benar apa?",
          [
            ["Kuota berbasis biaya query per pengguna/klien, batas khusus operasi sensitif, timeout resolver", true, "Benar. Yang dibatasi adalah pekerjaan, bukan jumlah amplopnya."],
            ["Turunkan batas request untuk semua pengguna", false, "Belum tepat. Pengguna sah ikut terhukum, query mahal tetap lolos di bawah batas."],
            ["Blokir IP yang terlalu aktif selamanya", false, "Belum tepat. IP bersama dan berganti membuat blokir permanen salah sasaran."],
          ],
          ["Batasi pekerjaan, bukan amplop request.", "Identitas pengguna lebih stabil daripada IP."],
          "Kuota biaya per identitas dan timeout menjaga server dari pengurasan.",
          "Desain rate limiting berbasis biaya disetujui."
        ),
        isi(
          "Tantangan: terapkan Rate Limiting",
          "Isi kebijakan kuota API perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Klien yang melebihi kuota", terima: ["Respons jelas dengan waktu coba lagi, bukan error membingungkan"], opsi: ["Respons jelas dengan waktu coba lagi, bukan error membingungkan", "Diam-diam diperlambat tanpa keterangan", "Diblokir permanen"] },
            { label: "Pemantauan biaya query", terima: ["Query termahal terpantau untuk optimasi dan deteksi penyalahgunaan"], opsi: ["Query termahal terpantau untuk optimasi dan deteksi penyalahgunaan", "Tidak dipantau", "Hanya jumlah request yang dicatat"] },
          ],
          "Melebihi kuota: {0}. Pemantauan: {1}.",
          ["Klien sah butuh tahu kapan boleh mencoba lagi.", "Query mahal yang sah adalah kandidat optimasi."],
          "Kuota jelas dan pemantauan biaya menjaga API adil dan sehat.",
          "Kebijakan kuota GraphQL tercatat."
        ),
      ],
      "Rate limiting GraphQL berbasis biaya query per identitas, batas khusus operasi sensitif, dan timeout resolver. Menghitung request saja tidak adil dan mudah dilewati.",
      ["Batasi pekerjaan, bukan request", "Kuota per identitas pengguna", "Timeout resolver wajib"]
    ),
    // Persisted Query
    sesi(
      "Persisted query: hanya query terdaftar",
      "Aplikasi mobile perusahaan hanya memakai sejumlah query tetap, tetapi server menerima query GraphQL bebas apa pun dari siapa pun.",
      "Kamu bisa menangani Persisted Query pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Persisted Query",
          "Tandai manfaat persisted query untuk aplikasi ini.",
          ["Manfaat", "Keterangan"],
          [
            ["Server hanya menjalankan query yang terdaftar sebelumnya", "permukaan serangan menyempit"],
            ["Query bebas penyerang ditolak karena tidak terdaftar", "injeksi query tertutup"],
            ["Klien mengirim hash query, hemat bandwidth", "efisiensi"],
            ["Daftar query terdaftar harus dikelola saat rilis", "biaya operasional"],
            ["Persisted query menggantikan otorisasi field", "bukan manfaat: otorisasi tetap wajib"],
          ],
          [0, 1, 2, 3],
          ["Aplikasi dengan query tetap tidak perlu menerima query bebas.", "Persisted query = daftar putih operasi."],
          "Hanya query terdaftar yang berjalan menyempitkan permukaan serangan secara drastis.",
          "Manfaat dan biaya persisted query terpetakan."
        ),
        pilih(
          "Keputusan: Persisted Query",
          "Kapan persisted query paling tepat diterapkan?",
          [
            ["Klien resmi dengan himpunan query tetap, seperti aplikasi mobile perusahaan sendiri", true, "Benar. Daftar putih cocok untuk klien yang terkendali."],
            ["API publik untuk pengembang pihak ketiga yang bebas berquery", false, "Belum tepat. API publik memang menjanjikan query bebas; pakai batas lain."],
            ["Semua API tanpa kecuali", false, "Belum tepat. Kebutuhan klien menentukan; ada biaya pengelolaan daftar."],
          ],
          ["Daftar putih cocok untuk klien terkendali.", "API publik memakai depth/complexity/rate limit."],
          "Persisted query untuk klien resmi, pagar lain untuk API publik.",
          "Keputusan persisted query untuk aplikasi mobile disetujui."
        ),
        isi(
          "Tantangan: terapkan Persisted Query",
          "Isi penerapan persisted query perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pendaftaran query", terima: ["Otomatis dari proses build aplikasi, versi lama diberi masa transisi"], opsi: ["Otomatis dari proses build aplikasi, versi lama diberi masa transisi", "Manual lewat email ke tim server", "Query baru bebas tanpa pendaftaran"] },
            { label: "Otorisasi field", terima: ["Tetap ditegakkan walau query terdaftar"], opsi: ["Tetap ditegakkan walau query terdaftar", "Tidak perlu lagi karena query terdaftar", "Hanya untuk query tak terdaftar"] },
          ],
          "Pendaftaran: {0}. Otorisasi: {1}.",
          ["Otomatisasi pendaftaran mencegah daftar basi.", "Query terdaftar tetap bisa meminta data orang lain."],
          "Pendaftaran otomatis dan otorisasi tetap menjaga persisted query berarti.",
          "Kebijakan persisted query tercatat."
        ),
      ],
      "Persisted query membatasi server hanya menjalankan query terdaftar, cocok untuk klien resmi berquery tetap. Otorisasi field tetap wajib.",
      ["Daftar putih operasi untuk klien resmi", "Query bebas ditolak", "Otorisasi tetap ditegakkan"]
    ),
    // Error Handling
    sesi(
      "Error handling GraphQL yang tidak membocorkan",
      "Error GraphQL perusahaan mengembalikan stack trace, nama tabel database, dan pesan SQL mentah ke klien. Penyerang memakainya memetakan backend.",
      "Kamu bisa menangani Error Handling pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Error Handling",
          "Tandai informasi yang tidak boleh bocor lewat error GraphQL.",
          ["Isi error saat ini", "Keterangan"],
          [
            ["Stack trace lengkap dengan path file server", "peta backend"],
            ["Pesan SQL mentah beserta nama tabel", "struktur database"],
            ["Versi library dan framework", "bahan cari celah"],
            ["Kode error umum dan pesan ramah pengguna", "praktik benar"],
            ["Detail koneksi database internal", "rahasia infrastruktur"],
          ],
          [0, 1, 2, 4],
          ["Error untuk pengguna berbeda dari log untuk pengembang.", "Detail teknis tinggal di log server, bukan respons klien."],
          "Stack trace, SQL mentah, versi, dan detail koneksi adalah peta gratis untuk penyerang.",
          "Kebocoran error terpetakan."
        ),
        kode(
          "Perbaiki konfigurasi: Error Handling",
          "Perbaiki format error GraphQL ini agar detail internal tidak terkirim ke klien, tetapi tetap tercatat di log server.",
          "javascript",
          "const server = new ApolloServer({\n  typeDefs,\n  resolvers,\n  formatError: (err) => err,\n})",
          [
            ["Pesan umum ke klien", "Terjadi kesalahan|Internal server error|message:\\s*['\\\"][^'\\\"]*(kesalahan|error)"],
            ["Detail dicatat di log server", "console\\.error|logger\\.error"],
            ["Kode error disertakan", "code:"],
          ],
          "const server = new ApolloServer({\n  typeDefs,\n  resolvers,\n  formatError: (err) => {\n    logger.error(err)\n    return { message: 'Terjadi kesalahan, coba lagi nanti.', code: err.extensions?.code ?? 'INTERNAL' }\n  },\n})",
          ["Klien menerima pesan umum dan kode; detail masuk log.", "logger.error di server, pesan umum ke klien."],
          "Error aman: klien tahu ada masalah dan kodenya, penyerang tidak dapat peta backend.",
          "Format error aman terpasang dan teruji."
        ),
        isi(
          "Tantangan: terapkan Error Handling",
          "Isi kebijakan error API perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "ID korelasi error", terima: ["Diberikan ke klien untuk mencocokkan dengan log server"], opsi: ["Diberikan ke klien untuk mencocokkan dengan log server", "Tidak perlu, klien menebak sendiri", "Stack trace saja sebagai ID"] },
            { label: "Error validasi input", terima: ["Pesan spesifik yang membantu pengguna memperbaiki input"], opsi: ["Pesan spesifik yang membantu pengguna memperbaiki input", "Pesan umum untuk semua error termasuk validasi", "Pesan SQL mentah agar jelas"] },
          ],
          "ID korelasi: {0}. Error validasi: {1}.",
          ["ID korelasi menyambung keluhan pengguna ke log tanpa membocorkan detail.", "Error validasi boleh spesifik, error internal harus umum."],
          "ID korelasi dan pembedaan error validasi/internal menjaga kegunaan dan keamanan.",
          "Kebijakan error GraphQL tercatat."
        ),
      ],
      "Error GraphQL ke klien cukup pesan umum, kode, dan ID korelasi; stack trace dan SQL mentah tinggal di log server.",
      ["Detail internal tinggal di log", "Pesan umum + kode + ID korelasi", "Error validasi boleh spesifik"]
    ),
  ],
  60: [
    // Authorization Code
    sesi(
      "Authorization Code flow yang benar",
      "Aplikasi web perusahaan memakai implicit flow lama yang mengembalikan access token langsung di URL. Tim bermigrasi ke authorization code flow.",
      "Kamu bisa menangani Authorization Code pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        urut(
          "Urutkan proses: Authorization Code",
          "Urutkan alur Authorization Code yang benar untuk aplikasi web perusahaan.",
          [
            "Pengguna diarahkan ke authorization server untuk login dan persetujuan",
            "Authorization server mengembalikan authorization code ke redirect URI terdaftar",
            "Backend aplikasi menukar code menjadi token lewat kanal belakang dengan autentikasi klien",
            "Aplikasi memakai access token untuk memanggil API atas nama pengguna",
          ],
          ["Code dulu, token kemudian lewat kanal belakang.", "Token tidak pernah lewat URL browser."],
          "Code singkat umur ditukar di backend menjadi token; browser tidak pernah memegang access token di URL.",
          "Alur authorization code terdokumentasi untuk migrasi."
        ),
        pilih(
          "Keputusan: Authorization Code",
          "Kenapa authorization code lebih aman daripada implicit flow?",
          [
            ["Access token tidak terekspos di URL/browser dan penukaran code bisa diautentikasi serta dilindungi PKCE", true, "Benar. Token lahir di kanal belakang yang terkendali."],
            ["Code lebih panjang daripada token", false, "Belum tepat. Keamanannya dari kanal dan autentikasi, bukan panjang."],
            ["Implicit flow tidak memakai HTTPS", false, "Belum tepat. Masalahnya token di URL yang bocor lewat riwayat dan log."],
          ],
          ["URL bocor lewat riwayat, log, dan referer.", "Kanal belakang backend adalah tempat token diterbitkan."],
          "Authorization code + PKCE adalah flow yang direkomendasikan saat ini untuk hampir semua klien.",
          "Migrasi dari implicit ke authorization code disetujui."
        ),
        isi(
          "Tantangan: terapkan Authorization Code",
          "Isi keputusan flow OAuth perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Aplikasi mobile dan SPA", terima: ["Authorization code dengan PKCE"], opsi: ["Authorization code dengan PKCE", "Implicit flow agar sederhana", "Password grant meminta password pengguna"] },
            { label: "Parameter state", terima: ["Nilai acak diverifikasi untuk mencegah CSRF pada callback"], opsi: ["Nilai acak diverifikasi untuk mencegah CSRF pada callback", "Tidak perlu state", "State tetap sama untuk semua pengguna"] },
          ],
          "Mobile/SPA: {0}. State: {1}.",
          ["PKCE wajib untuk klien publik, dianjurkan untuk semua.", "State mengikat callback ke permintaan yang memulai."],
          "Authorization code + PKCE + state adalah fondasi login OAuth perusahaan.",
          "Kebijakan flow OAuth tercatat."
        ),
      ],
      "Authorization Code flow: code lewat browser, token ditukar di kanal belakang. Implicit flow ditinggalkan; PKCE dan state melengkapi perlindungan.",
      ["Token tidak lewat URL", "Code ditukar di kanal belakang", "PKCE dan state wajib"]
    ),
    // PKCE
    sesi(
      "PKCE melindungi code dari intersepsi",
      "Aplikasi mobile perusahaan menerima authorization code lewat deep link. Aplikasi jahat di perangkat yang sama bisa mendaftarkan skema deep link yang sama dan mencuri code.",
      "Kamu bisa menangani PKCE pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        urut(
          "Urutkan proses: PKCE",
          "Urutkan cara PKCE melindungi authorization code aplikasi mobile ini.",
          [
            "Aplikasi membuat code_verifier acak rahasia dan menurunkan code_challenge darinya",
            "Permintaan otorisasi mengirim code_challenge ke authorization server",
            "Authorization server mengembalikan code lewat deep link",
            "Penukaran code wajib menyertakan code_verifier asli; server mencocokkannya dengan challenge",
          ],
          ["Verifier rahasia tinggal di aplikasi, challenge yang dikirim.", "Pencuri code tidak punya verifier."],
          "Code curian tidak berguna tanpa code_verifier yang hanya dimiliki aplikasi yang memulai flow.",
          "Alur PKCE terdokumentasi untuk tim mobile."
        ),
        pilih(
          "Keputusan: PKCE",
          "Kenapa PKCE wajib untuk aplikasi mobile dan SPA?",
          [
            ["Klien publik tidak bisa menyimpan client secret, jadi PKCE membuktikan penukar code adalah peminta aslinya", true, "Benar. Verifier menggantikan peran secret untuk klien publik."],
            ["PKCE membuat login lebih cepat", false, "Belum tepat. PKCE soal bukti kepemilikan code, bukan kecepatan."],
            ["PKCE menggantikan kebutuhan HTTPS", false, "Belum tepat. HTTPS tetap wajib; PKCE melindungi code yang terintersepsi."],
          ],
          ["Klien publik tidak punya tempat menyimpan secret.", "Challenge S256, bukan plain."],
          "PKCE S256 adalah standar untuk klien publik dan dianjurkan untuk semua klien.",
          "PKCE S256 diwajibkan di semua klien perusahaan."
        ),
        isi(
          "Tantangan: terapkan PKCE",
          "Isi kebijakan PKCE perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Metode challenge", terima: ["S256 (hash SHA-256), bukan plain"], opsi: ["S256 (hash SHA-256), bukan plain", "plain agar sederhana", "Tanpa challenge, cukup verifier"] },
            { label: "Authorization server", terima: ["Menolak penukaran code tanpa verifier yang cocok"], opsi: ["Menolak penukaran code tanpa verifier yang cocok", "Menerima code tanpa verifier bila klien dikenal", "Verifier opsional untuk mobile"] },
          ],
          "Metode: {0}. Server: {1}.",
          ["Plain mengirim verifier apa adanya, mengalahkan tujuannya.", "Server yang longgar membatalkan PKCE."],
          "S256 dan penolakan tegas server membuat PKCE benar-benar melindungi.",
          "Kebijakan PKCE tercatat."
        ),
      ],
      "PKCE mengikat authorization code ke aplikasi pemintanya lewat code_verifier/challenge S256. Code curian tidak berguna tanpa verifier.",
      ["Verifier rahasia, challenge dikirim", "S256, bukan plain", "Wajib klien publik, dianjurkan semua"]
    ),
    // Refresh Rotation
    sesi(
      "Refresh token rotation dan deteksi pencurian",
      "Aplikasi perusahaan memakai refresh token berumur 90 hari yang tidak pernah berubah. Token yang bocor bisa dipakai berbulan-bulan tanpa ketahuan.",
      "Kamu bisa menangani Refresh Rotation pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Refresh Rotation",
          "Tandai kelemahan refresh token saat ini dan manfaat rotasi.",
          ["Fakta", "Keterangan"],
          [
            ["Refresh token sama dipakai 90 hari", "bocor berarti akses lama"],
            ["Pemakaian ulang token lama tidak terdeteksi", "pencurian tak terlihat"],
            ["Rotasi menerbitkan token baru tiap pemakaian", "jendela bocor menyempit"],
            ["Pemakaian ulang token lama menandakan pencurian", "sinyal deteksi"],
            ["Access token berumur pendek", "praktik baik"],
          ],
          [0, 1, 2, 3],
          ["Refresh token adalah kunci jangka panjang.", "Rotasi mengubah pencurian jadi sinyal yang terdeteksi."],
          "Token statis berumur panjang tidak terlihat bila bocor; rotasi dengan deteksi pakai-ulang mengubahnya.",
          "Kelemahan refresh token terpetakan."
        ),
        pilih(
          "Keputusan: Refresh Rotation",
          "Perilaku server yang benar saat refresh token lama dipakai ulang setelah rotasi apa?",
          [
            ["Anggap pencurian: cabut seluruh keluarga token sesi itu dan paksa login ulang", true, "Benar. Token lama hanya bisa muncul dari salinan curian."],
            ["Terbitkan token baru seperti biasa", false, "Belum tepat. Itu memberi penyerang dan korban sama-sama akses terus."],
            ["Catat saja, jangan ganggu pengguna", false, "Belum tepat. Sinyal pencurian sekuat ini harus ditindak."],
          ],
          ["Dua pihak memegang token yang sama berarti satu adalah pencuri.", "Cabut keluarga token, bukan hanya token itu."],
          "Deteksi pakai-ulang + pencabutan keluarga token menghentikan sesi curian.",
          "Rotasi dengan deteksi pencurian diterapkan."
        ),
        isi(
          "Tantangan: terapkan Refresh Rotation",
          "Isi kebijakan token perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Umur access token", terima: ["Pendek, hitungan menit sampai satu jam"], opsi: ["Pendek, hitungan menit sampai satu jam", "30 hari agar jarang refresh", "Tanpa kedaluwarsa"] },
            { label: "Refresh token di aplikasi web", terima: ["Cookie httpOnly, Secure, SameSite; rotasi aktif"], opsi: ["Cookie httpOnly, Secure, SameSite; rotasi aktif", "localStorage agar mudah diakses skrip", "URL query agar praktis"] },
          ],
          "Access token: {0}. Refresh token web: {1}.",
          ["Access token pendek membatasi dampak bocor.", "httpOnly menjauhkan token dari skrip halaman."],
          "Access pendek dan refresh terotasi terproteksi menjaga sesi tetap aman.",
          "Kebijakan token tercatat."
        ),
      ],
      "Refresh token rotation menerbitkan token baru tiap pemakaian; pemakaian ulang token lama menandakan pencurian dan memicu pencabutan keluarga token.",
      ["Rotasi tiap pemakaian refresh", "Pakai-ulang = sinyal pencurian", "Access token berumur pendek"]
    ),
    // Token Audience
    sesi(
      "Token audience: token untuk siapa",
      "API perusahaan menerima access token dari aplikasi mana pun di tenant yang sama tanpa memeriksa audience. Token untuk aplikasi laporan bisa dipakai ke API pembayaran.",
      "Kamu bisa menangani Token Audience pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        term(
          "Jalankan di terminal: Token Audience",
          "Periksa klaim audience pada token lab yang diterbitkan untuk aplikasi laporan. Ketik perintah menampilkan isi payload JWT lab dari file token.txt (decode base64 bagian tengah).",
          "File: token.txt berisi JWT lab\nTugas: tampilkan payload-nya untuk melihat klaim aud, iss, exp.",
          ["(cut|awk|base64).*token\\.txt", "jq.*token", "python3?.*token\\.txt"],
          ["Payload JWT adalah base64url bagian tengah.", "cut -d. -f2 token.txt lalu base64 -d."],
          "Payload menunjukkan aud untuk API laporan: token ini tidak ditujukan ke API pembayaran dan harus ditolak di sana.",
          "Terminal menampilkan klaim aud token lab.",
          [
            ["cat\\s+token\\.txt\\s*$", "Itu hanya menampilkan token mentah; payload-nya perlu didecode."],
            ["curl.*token", "Mengirim token ke mana pun bukan cara memeriksa klaimnya."],
          ]
        ),
        pilih(
          "Keputusan: Token Audience",
          "Validasi token yang benar di API pembayaran apa?",
          [
            ["Periksa tanda tangan, issuer, audience harus API pembayaran, dan kedaluwarsa", true, "Benar. Empat pemeriksaan dasar setiap token masuk."],
            ["Cukup periksa token belum kedaluwarsa", false, "Belum tepat. Token sah untuk aplikasi lain tetap bukan untuk API ini."],
            ["Percaya semua token dari tenant yang sama", false, "Belum tepat. Tenant sama bukan berarti tujuan sama."],
          ],
          ["Audience menjawab token ini untuk siapa.", "Issuer dan tanda tangan menjawab siapa menerbitkan."],
          "Validasi iss, aud, exp, dan tanda tangan menutup penyalahgunaan token antar aplikasi.",
          "Validasi audience diterapkan di semua API perusahaan."
        ),
        isi(
          "Tantangan: terapkan Token Audience",
          "Isi standar validasi token perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Scope token", terima: ["Seminimal tugas aplikasi, diperiksa per endpoint"], opsi: ["Seminimal tugas aplikasi, diperiksa per endpoint", "Satu scope admin untuk semua", "Scope tidak diperiksa, cukup login"] },
            { label: "ID token OIDC", terima: ["Untuk membuktikan login ke klien, bukan untuk memanggil API"], opsi: ["Untuk membuktikan login ke klien, bukan untuk memanggil API", "Dipakai sebagai access token API", "Dikirim ke semua API sebagai bukti"] },
          ],
          "Scope: {0}. ID token: {1}.",
          ["ID token dan access token beda tujuan.", "Scope sempit membatasi token yang bocor."],
          "Scope minimal dan pemisahan ID/access token menjaga token pada tujuannya.",
          "Standar validasi token tercatat."
        ),
      ],
      "Setiap API memvalidasi tanda tangan, issuer, audience, dan kedaluwarsa token. Token untuk aplikasi lain harus ditolak walau sah.",
      ["Audience = token untuk siapa", "Validasi iss, aud, exp, tanda tangan", "ID token bukan access token"]
    ),
    // Redirect URI
    sesi(
      "Redirect URI yang longgar mencuri code",
      "Authorization server perusahaan menerima redirect URI dengan wildcard subdomain dan pencocokan awalan. Penyerang bisa mengarahkan code ke subdomain yang ia kendalikan.",
      "Kamu bisa menangani Redirect URI pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Redirect URI",
          "Tandai kelemahan validasi redirect URI ini.",
          ["Keadaan", "Keterangan"],
          [
            ["Wildcard subdomain diterima", "code bisa ke subdomain penyerang"],
            ["Pencocokan awalan string saja", "URL mirip lolos"],
            ["Redirect ke http biasa diizinkan", "code terlihat di jaringan"],
            ["Redirect URI terdaftar persis dan https", "praktik benar"],
            ["Parameter redirect bisa ditambah open redirect di aplikasi", "rantai pengalihan"],
          ],
          [0, 1, 2, 4],
          ["Code dikirim ke redirect URI; siapa mengendalikannya, dia dapat code.", "Pencocokan persis adalah standarnya."],
          "Wildcard, awalan, http, dan open redirect menyerahkan authorization code ke penyerang.",
          "Kelemahan redirect URI terpetakan."
        ),
        pilih(
          "Keputusan: Redirect URI",
          "Validasi redirect URI yang benar apa?",
          [
            ["Cocok persis dengan yang terdaftar, https (kecuali localhost pengembangan), tanpa wildcard", true, "Benar. Satu karakter beda berarti ditolak."],
            ["Cukup domain utama sama, subdomain bebas", false, "Belum tepat. Subdomain bisa dikendalikan pihak lain."],
            ["Percaya redirect URI dari permintaan klien", false, "Belum tepat. Itulah celahnya: penyerang yang menentukan tujuan code."],
          ],
          ["Terdaftar dan cocok persis, tanpa pengecualian kreatif.", "Localhost untuk pengembangan adalah pengecualian baku."],
          "Pencocokan persis menutup pencurian code lewat redirect.",
          "Validasi redirect URI diperketat jadi cocok persis."
        ),
        isi(
          "Tantangan: terapkan Redirect URI",
          "Isi kebijakan redirect perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Redirect URI baru", terima: ["Didaftarkan lewat proses peninjauan pemilik aplikasi"], opsi: ["Didaftarkan lewat proses peninjauan pemilik aplikasi", "Ditambah bebas oleh siapa pun", "Wildcard agar fleksibel"] },
            { label: "Open redirect di aplikasi", terima: ["Dihilangkan/dibatasi ke tujuan internal terdaftar"], opsi: ["Dihilangkan/dibatasi ke tujuan internal terdaftar", "Dibiarkan untuk kemudahan tautan", "Bebas ke domain mana pun"] },
          ],
          "Redirect baru: {0}. Open redirect: {1}.",
          ["Rantai redirect sama berbahayanya dengan redirect longgar.", "Peninjauan pendaftaran mencegah URI asing masuk daftar."],
          "Pendaftaran terinjau dan tanpa open redirect menjaga code tetap ke pemiliknya.",
          "Kebijakan redirect tercatat."
        ),
      ],
      "Redirect URI wajib cocok persis dengan yang terdaftar, https, tanpa wildcard. Kelonggaran apa pun menyerahkan authorization code ke penyerang.",
      ["Cocok persis, tanpa wildcard", "Code mengikuti redirect URI", "Open redirect ikut ditutup"]
    ),
    // Consent Phishing
    sesi(
      "Consent phishing: izin aplikasi jahat",
      "Karyawan menerima tautan menyetujui aplikasi bernama mirip layanan perusahaan yang meminta akses baca email dan file. Tanpa mencuri password, penyerang masuk lewat izin itu.",
      "Kamu bisa menangani Consent Phishing pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Consent Phishing",
          "Tandai tanda consent phishing pada permintaan izin ini.",
          ["Tanda", "Keterangan"],
          [
            ["Aplikasi baru tak dikenal meminta akses luas baca email/file", "izin berlebihan"],
            ["Nama aplikasi meniru layanan resmi perusahaan", "peniruan identitas"],
            ["Tautan persetujuan datang dari email mendesak", "tekanan sosial"],
            ["Aplikasi resmi perusahaan dengan penerbit terverifikasi", "tanda sah"],
            ["Izin diminta jauh melebihi kebutuhan yang diklaim", "tidak sebanding"],
          ],
          [0, 1, 2, 4],
          ["Penyerang tidak mencuri password; ia meminta izin sah dari korban.", "Periksa penerbit dan luas izin yang diminta."],
          "Aplikasi peniru berizin luas lewat tautan mendesak adalah pola consent phishing.",
          "Tanda consent phishing terpetakan."
        ),
        pilih(
          "Keputusan: Consent Phishing",
          "Kontrol perusahaan yang tepat melawan consent phishing apa?",
          [
            ["Batasi persetujuan pengguna: aplikasi eksternal berizin luas butuh persetujuan admin, tinjau grant yang ada", true, "Benar. Izin luas tidak boleh diberikan satu karyawan sendirian."],
            ["Latih karyawan saja, tanpa kontrol teknis", false, "Belum tepat. Pelatihan membantu, tetapi gerbang admin menghentikan yang lolos."],
            ["Blokir semua aplikasi pihak ketiga tanpa kecuali", false, "Belum tepat. Aplikasi sah cukup lewat persetujuan admin."],
          ],
          ["Izin luas adalah keputusan organisasi, bukan individu.", "Admin consent workflow adalah gerbangnya."],
          "Persetujuan admin untuk izin luas dan peninjauan grant menutup consent phishing.",
          "Admin consent workflow diaktifkan di tenant perusahaan."
        ),
        isi(
          "Tantangan: terapkan Consent Phishing",
          "Isi kebijakan persetujuan aplikasi perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Grant aplikasi yang sudah terlanjur diberikan", terima: ["Ditinjau berkala, yang mencurigakan dicabut"], opsi: ["Ditinjau berkala, yang mencurigakan dicabut", "Dibiarkan selamanya", "Hanya ditinjau setelah insiden"] },
            { label: "Karyawan menerima permintaan izin mencurigakan", terima: ["Jangan setujui, laporkan ke IT"], opsi: ["Jangan setujui, laporkan ke IT", "Setujui dulu, tanya belakangan", "Teruskan ke rekan untuk dicoba"] },
          ],
          "Grant lama: {0}. Permintaan mencurigakan: {1}.",
          ["Grant lama adalah akses yang terlupakan.", "Laporan cepat membantu mencabut sebelum disalahgunakan."],
          "Peninjauan grant dan budaya lapor melengkapi gerbang admin consent.",
          "Kebijakan persetujuan aplikasi tercatat."
        ),
      ],
      "Consent phishing menipu pengguna menyetujui aplikasi jahat berizin luas. Admin consent workflow dan peninjauan grant adalah penangkalnya.",
      ["Izin luas butuh persetujuan admin", "Periksa penerbit dan luas izin", "Tinjau dan cabut grant mencurigakan"]
    ),
    // DPoP
    sesi(
      "DPoP: token terikat kunci klien",
      "Access token perusahaan bersifat bearer: siapa pun yang memegangnya bisa memakai. Token yang bocor dari log bisa dipakai dari mesin mana pun.",
      "Kamu bisa menangani DPoP pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: DPoP",
          "Tandai perbedaan token bearer biasa dan DPoP.",
          ["Pernyataan", "Keterangan"],
          [
            ["Bearer: pemegang token bisa memakainya dari mana pun", "bocor berarti bisa dipakai"],
            ["DPoP mengikat token ke pasangan kunci klien", "bukti kepemilikan kunci"],
            ["Setiap permintaan DPoP disertai bukti bertanda tangan kunci privat", "tidak bisa dipindah tangan"],
            ["Token DPoP curian tanpa kunci privat tidak berguna", "dampak bocor menyempit"],
            ["DPoP menggantikan kebutuhan HTTPS", "salah: HTTPS tetap wajib"],
          ],
          [0, 1, 2, 3],
          ["Bearer berarti siapa memegang, dia pemilik.", "DPoP: token terikat kunci, bukti di tiap permintaan."],
          "DPoP mengubah token curian jadi tidak berguna tanpa kunci privat klien aslinya.",
          "Perbedaan bearer dan DPoP terpetakan."
        ),
        pilih(
          "Keputusan: DPoP",
          "Kapan DPoP paling bernilai diterapkan?",
          [
            ["API bernilai tinggi dengan klien yang mampu mengelola kunci, untuk membatasi dampak token bocor", true, "Benar. Pengikatan kunci membayar kompleksitasnya di API sensitif."],
            ["Semua API tanpa kecuali hari ini juga", false, "Belum tepat. Kompleksitasnya ditimbang melawan nilai API dan kesiapan klien."],
            ["Tidak pernah, bearer sudah cukup selamanya", false, "Belum tepat. Token bocor dari log adalah kejadian nyata."],
          ],
          ["Nilai perlindungan ditimbang kompleksitasnya.", "Mulai dari API paling sensitif."],
          "DPoP untuk API bernilai tinggi, bearer terproteksi baik untuk sisanya.",
          "Rencana DPoP untuk API pembayaran disetujui."
        ),
        isi(
          "Tantangan: terapkan DPoP",
          "Isi keputusan pengikatan token perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Token di log dan URL", terima: ["Dilarang: token hanya di header Authorization, log disaring"], opsi: ["Dilarang: token hanya di header Authorization, log disaring", "Boleh di URL agar mudah debug", "Log token lengkap untuk audit"] },
            { label: "Umur access token bearer", terima: ["Pendek untuk membatasi dampak bocor"], opsi: ["Pendek untuk membatasi dampak bocor", "Panjang agar jarang refresh", "Tanpa kedaluwarsa"] },
          ],
          "Token di log/URL: {0}. Umur bearer: {1}.",
          ["Token yang tidak bocor tidak perlu diikat.", "Umur pendek adalah pengikatan waktu yang sederhana."],
          "Kebersihan token dan umur pendek melengkapi DPoP di API sensitif.",
          "Kebijakan pengikatan token tercatat."
        ),
      ],
      "DPoP mengikat access token ke kunci klien sehingga token curian tidak berguna tanpa kunci privatnya. Terapkan di API bernilai tinggi, jaga kebersihan token di mana pun.",
      ["Bearer: pemegang adalah pemilik", "DPoP mengikat token ke kunci", "Token tidak pernah di log/URL"]
    ),
    // Revocation
    sesi(
      "Revocation: mencabut token dan sesi",
      "Karyawan keluar perusahaan, tetapi refresh token aplikasi mobile-nya masih berlaku berminggu-minggu dan sesi web-nya tidak dicabut.",
      "Kamu bisa menangani Revocation pada situasi ini: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai terlihat hasilnya.",
      [
        tandai(
          "Tandai bukti: Revocation",
          "Tandai hal yang harus dicabut saat karyawan keluar atau akun terkompromi.",
          ["Yang dicabut", "Keterangan"],
          [
            ["Refresh token semua perangkat", "kunci jangka panjang"],
            ["Sesi web dan cookie login aktif", "akses berjalan"],
            ["Grant persetujuan aplikasi pihak ketiga", "izin yang tertinggal"],
            ["Access token berumur pendek yang segera kedaluwarsa sendiri", "dampak terbatas waktu"],
            ["Akun dinonaktifkan di penyedia identitas", "gerbang utama"],
          ],
          [0, 1, 2, 4],
          ["Menonaktifkan akun saja tidak mencabut token yang sudah terbit.", "Revocation menutup semua jalur yang sudah terbuka."],
          "Refresh token, sesi, grant, dan akun harus dicabut bersama; access token pendek kedaluwarsa sendiri.",
          "Daftar pencabutan terpetakan."
        ),
        pilih(
          "Keputusan: Revocation",
          "Kenapa access token JWT sulit dicabut seketika dan apa penawarnya?",
          [
            ["JWT divalidasi mandiri tanpa menanya server; penawarnya umur pendek plus pencabutan refresh token dan daftar cabut untuk kasus kritis", true, "Benar. Umur pendek membatasi jendela yang tidak bisa dicabut."],
            ["JWT bisa dicabut dengan menghapusnya dari server", false, "Belum tepat. JWT tidak disimpan server; validasinya mandiri."],
            ["Perpanjang umur JWT agar jarang perlu dicabut", false, "Belum tepat. Itu memperpanjang jendela penyalahgunaan."],
          ],
          ["Validasi mandiri berarti tidak ada tombol cabut bawaan.", "Umur pendek adalah penawar utamanya."],
          "Access pendek, refresh tercabut, dan daftar cabut kritis menutup celah revocation JWT.",
          "Strategi revocation perusahaan disepakati."
        ),
        isi(
          "Tantangan: terapkan Revocation",
          "Isi prosedur pencabutan perusahaan. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Akun terindikasi kompromi", terima: ["Cabut sesi dan refresh token, paksa login ulang dengan MFA, tinjau aktivitas"], opsi: ["Cabut sesi dan refresh token, paksa login ulang dengan MFA, tinjau aktivitas", "Cukup ganti password, sesi lama biarkan", "Tunggu token kedaluwarsa sendiri"] },
            { label: "Logout pengguna", terima: ["Mencabut refresh token di server, bukan hanya menghapus cookie lokal"], opsi: ["Mencabut refresh token di server, bukan hanya menghapus cookie lokal", "Hapus cookie lokal saja cukup", "Logout hanya menyembunyikan tombol"] },
          ],
          "Kompromi: {0}. Logout: {1}.",
          ["Ganti password tanpa cabut sesi membiarkan penyerang tetap masuk.", "Logout sejati mencabut di server."],
          "Pencabutan sesi menyeluruh dan logout server-side menutup akses yang tertinggal.",
          "Prosedur revocation tercatat."
        ),
      ],
      "Revocation mencabut refresh token, sesi, grant, dan akun bersamaan. JWT access token berumur pendek karena validasi mandiri tidak punya tombol cabut.",
      ["Nonaktifkan akun saja tidak cukup", "Cabut refresh, sesi, dan grant", "Access token pendek, logout di server"]
    ),
  ],
}
