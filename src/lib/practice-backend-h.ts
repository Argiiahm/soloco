import type { BackendPracticeSpec } from "./practice"
import { beSesi, isi, pilih, tandai, term, urut } from "./practice-build"

/* Fase Praktik Backend 3 (bagian H): Docker dari Nol, CI/CD GitHub
   Actions, Deploy dan Observability. Dua langkah workspace per
   lesson; langkah tantangan dari latihan ngoding lama lesson sama. */

export const PRACTICE_BACKEND_H: Record<string, BackendPracticeSpec[]> = {
  "docker-dari-nol": [
    beSesi(
      "Image dan container PostgreSQL",
      "Pengembang baru toko di Pontianak butuh PostgreSQL lokal tanpa memasang database langsung di laptopnya.",
      "Kamu bisa menjalankan container dari image dengan port dan environment yang benar.",
      [
        isi(
          "Susun perintah docker run",
          "Pilih potongan perintah menjalankan PostgreSQL lokal.",
          [
            {
              label: "Mode latar belakang",
              terima: ["-d"],
              opsi: ["-d", "-it saja", "tanpa flag"],
            },
            {
              label: "Port diteruskan",
              terima: ["-p 5432:5432"],
              opsi: ["-p 5432:5432", "-p 80:5432 acak", "tanpa port"],
            },
            {
              label: "Kata sandi lewat",
              terima: ["-e POSTGRES_PASSWORD dari environment"],
              opsi: [
                "-e POSTGRES_PASSWORD dari environment",
                "ditulis di nama container",
                "tanpa kata sandi",
              ],
            },
          ],
          "docker run {0} --name postgres-lokal {2} {1} postgres:17-alpine",
          [
            "Image adalah cetakan, container yang berjalan.",
            "-p host:container, -e mengisi environment.",
          ],
          "Container memberi database terisolasi yang bisa dibuang dan dibuat ulang.",
          "PostgreSQL lokal berjalan di container postgres-lokal."
        ),
        term(
          "Lihat container yang berjalan",
          "Ketik perintah Docker menampilkan container yang sedang berjalan.",
          "$ (postgres-lokal baru dijalankan)",
          ["^docker\\s+ps$"],
          ["ps menampilkan proses container.", "docker ps"],
          "docker ps adalah pemeriksaan pertama apakah container hidup.",
          "postgres-lokal terlihat berjalan beserta portnya.",
          [
            [
              "^docker\\s+images",
              "images menampilkan cetakan, bukan container berjalan.",
            ],
          ]
        ),
      ],
      "Image cetakan, container berjalan, port dan environment menjembatani host."
    ),
    beSesi(
      "Dockerfile Go multi-stage",
      "Image API Go toko mencapai 900 MB karena compiler dan source ikut terbawa ke produksi.",
      "Kamu bisa memakai multi-stage build agar image akhir hanya berisi binary statis.",
      [
        urut(
          "Urutkan stage Dockerfile Go",
          "Susun lapisan build sampai runtime polos.",
          [
            "Stage build dari golang alpine",
            "COPY go.mod go.sum lalu go mod download",
            "COPY source dan build binary statis",
            "Stage runtime dari alpine polos",
            "COPY --from=build binary saja",
          ],
          [
            "Dependensi sebelum source agar cache layer awet.",
            "Compiler tidak ikut ke image akhir.",
          ],
          "Multi-stage memisahkan alat build dari hasil akhir yang dijalankan.",
          "Image akhir ramping berisi binary saja."
        ),
        isi(
          "Tentukan detail build-nya",
          "Pilih potongan Dockerfile Go yang benar.",
          [
            {
              label: "Binary statis dengan",
              terima: ["CGO_ENABLED=0"],
              opsi: ["CGO_ENABLED=0", "CGO_ENABLED=1", "tanpa pengaturan"],
            },
            {
              label: "Target build",
              terima: ["go build -o /toko-api ./cmd/api"],
              opsi: [
                "go build -o /toko-api ./cmd/api",
                "go run . di produksi",
                "salin source saja",
              ],
            },
            {
              label: "Runtime menjalankan",
              terima: ["binary /toko-api sebagai CMD"],
              opsi: [
                "binary /toko-api sebagai CMD",
                "go run dari source",
                "shell interaktif",
              ],
            },
          ],
          'RUN {0} {1}\nCOPY --from=build /toko-api /toko-api\nCMD ["/toko-api"] // {2}',
          [
            "Binary statis jalan di runtime polos.",
            "CMD menjalankan binary, bukan compiler.",
          ],
          "Binary statis dan runtime polos membuat image kecil dan permukaan serangan sempit.",
          "API Go berjalan dari image ramping."
        ),
      ],
      "Multi-stage Go: compiler di stage build, binary statis di runtime."
    ),
    beSesi(
      "Dockerfile NestJS multi-stage",
      "Image NestJS toko membengkak oleh dev dependency dan proses berjalan sebagai root di server.",
      "Kamu bisa membangun NestJS dengan npm ci, membuang dev dependency, dan berjalan sebagai USER node.",
      [
        isi(
          "Susun Dockerfile NestJS",
          "Pilih potongan build dan runtime NestJS.",
          [
            {
              label: "Instalasi persis lockfile",
              terima: ["npm ci"],
              opsi: [
                "npm ci",
                "npm install bebas",
                "salin node_modules laptop",
              ],
            },
            {
              label: "Runtime membuang dev dengan",
              terima: ["npm ci --omit=dev"],
              opsi: [
                "npm ci --omit=dev",
                "npm ci lengkap",
                "hapus manual acak",
              ],
            },
            {
              label: "Proses berjalan sebagai",
              terima: ["USER node"],
              opsi: ["USER node", "root", "pengguna acak"],
            },
          ],
          "COPY package.json package-lock.json; RUN {0}; COPY . .; RUN npm run build\nENV NODE_ENV=production; RUN {1}; COPY --from=build /app/dist ./dist\n{2}",
          [
            "npm ci mengunci versi persis lockfile.",
            "Root di container adalah risiko yang tidak perlu.",
          ],
          "Build yang bisa diulang dan pengguna non-root adalah standar image NestJS produksi.",
          "Image NestJS ramping dan berjalan sebagai node."
        ),
        pilih(
          "Salin node_modules dari laptop",
          "Agar cepat, node_modules laptop disalin ke image. Apa masalahnya?",
          [
            [
              "Binary native bisa beda platform dan build tidak bisa diulang di mesin lain",
              true,
              "Benar. Dependensi dipasang ulang di dalam image dengan npm ci.",
            ],
            [
              "Image jadi terlalu kecil",
              false,
              "Belum tepat. Justru biasanya membengkak.",
            ],
            [
              "Docker menolak folder node_modules",
              false,
              "Belum tepat. Docker menyalin apa saja yang tidak diabaikan.",
            ],
          ],
          [
            "Build harus sama di laptop dan CI.",
            ".dockerignore mengecualikan node_modules.",
          ],
          "Dependensi dipasang di image agar hasil build konsisten di mana pun.",
          "npm ci di dalam image menggantikan salinan laptop."
        ),
      ],
      "NestJS di Docker: npm ci, omit dev, USER node."
    ),
    beSesi(
      "Dockerignore dan cache layer",
      "Build image toko lambat dan .env berisi secret hampir ikut masuk image karena konteks build menyapu seluruh folder.",
      "Kamu bisa menulis .dockerignore dan mengurutkan layer agar cache bekerja.",
      [
        tandai(
          "Tandai yang wajib diabaikan",
          "Klik baris yang harus masuk .dockerignore proyek NestJS.",
          ["Path", "Alasan"],
          [
            ["node_modules", "dipasang ulang di image"],
            [".env", "secret tidak masuk image"],
            [".git", "riwayat tidak dibutuhkan runtime"],
            ["src/main.ts", "source aplikasi"],
            ["coverage", "hasil test lokal"],
          ],
          [0, 1, 2, 4],
          [
            "Yang diabaikan adalah hasil lokal dan rahasia.",
            "Source aplikasi justru bahan build.",
          ],
          ".dockerignore menjaga konteks kecil dan secret tetap di luar image.",
          "Konteks build ramping dan .env aman."
        ),
        urut(
          "Urutkan layer agar cache awet",
          "Susun Dockerfile dari yang jarang berubah ke yang sering.",
          [
            "COPY package.json dan package-lock.json",
            "RUN npm ci memasang dependensi",
            "COPY source aplikasi",
            "RUN npm run build",
          ],
          [
            "Dependensi jarang berubah, source sering.",
            "Layer berubah membatalkan cache di bawahnya.",
          ],
          "Urutan layer menentukan apakah perubahan satu file memicu instalasi ulang.",
          "Build berikutnya memakai cache dependensi."
        ),
      ],
      ".dockerignore menjaga secret, urutan layer menjaga kecepatan build."
    ),
    beSesi(
      "Compose app database Redis",
      "Menjalankan app, PostgreSQL, dan Redis toko dengan tiga perintah docker run terpisah membuat anggota tim baru tersesat.",
      "Kamu bisa menyusun compose.yaml tiga service dengan nama service sebagai hostname.",
      [
        isi(
          "Susun compose-nya",
          "Pilih potongan compose.yaml tumpukan toko.",
          [
            {
              label: "App menjangkau database di",
              terima: ["db:5432 nama service"],
              opsi: ["db:5432 nama service", "localhost:5432", "ip laptop"],
            },
            {
              label: "Data database dijaga",
              terima: ["volume pgdata"],
              opsi: [
                "volume pgdata",
                "folder container sementara",
                "cache Redis",
              ],
            },
            {
              label: "App menunggu",
              terima: ["depends_on db dan redis"],
              opsi: [
                "depends_on db dan redis",
                "tidur 30 detik tetap",
                "tanpa urutan",
              ],
            },
          ],
          'services:\n  app: { build: ., ports: ["8080:8080"], environment: [DATABASE_URL=postgres://toko:rahasia-lokal@db:5432/toko, REDIS_URL=redis://redis:6379] } // {0}, {2}\n  db: { image: postgres:alpine, volumes: [pgdata:/var/lib/postgresql/data] } // {1}\n  redis: { image: redis:alpine }',
          [
            "Nama service adalah hostname di network Compose.",
            "Volume menjaga data melewati container.",
          ],
          "Satu berkas Compose mendokumentasikan seluruh tumpukan dan hubungannya.",
          "Tiga service naik dengan satu perintah."
        ),
        term(
          "Nyalakan seluruh tumpukan",
          "Ketik perintah Compose menyalakan semua service di latar belakang.",
          "$ (folder proyek, ada compose.yaml)",
          ["^docker\\s+compose\\s+up\\s+-d$"],
          ["up menyalakan, -d latar belakang.", "docker compose up -d"],
          "Compose membaca satu berkas dan menyalakan tumpukan sesuai urutan.",
          "App, db, dan redis berjalan bersama.",
          [["^docker\\s+compose\\s+down", "down justru mematikan tumpukan."]]
        ),
      ],
      "Compose: satu berkas, nama service jadi hostname, volume menjaga data."
    ),
    beSesi(
      "Volume network environment",
      "Data PostgreSQL toko hilang setelah container dibuat ulang, dan kata sandi database ter-commit di compose.yaml.",
      "Kamu bisa memakai named volume dan secret lewat environment yang tidak ter-commit.",
      [
        isi(
          "Perbaiki compose db-nya",
          "Pilih potongan service db yang aman dan persisten.",
          [
            {
              label: "Kata sandi dari",
              terima: ["${POSTGRES_PASSWORD} environment"],
              opsi: [
                "${POSTGRES_PASSWORD} environment",
                "teks tetap ter-commit",
                "nama service",
              ],
            },
            {
              label: "Nama database bawaan",
              terima: ["${POSTGRES_DB:-toko}"],
              opsi: [
                "${POSTGRES_DB:-toko}",
                "wajib selalu diisi",
                "acak tiap start",
              ],
            },
            {
              label: "Data bertahan di",
              terima: ["named volume pgdata"],
              opsi: [
                "named volume pgdata",
                "lapisan container",
                "memori Redis",
              ],
            },
          ],
          "db:\n  image: postgres:alpine\n  environment: [POSTGRES_PASSWORD={0}, POSTGRES_DB={1}]\n  volumes: [pgdata:/var/lib/postgresql/data] // {2}\nvolumes: { pgdata: {} }",
          [
            "Secret lewat .env yang tidak ter-commit.",
            "Named volume hidup lebih lama dari container.",
          ],
          "Volume dan environment memisahkan data dan rahasia dari image serta repo.",
          "Data bertahan dan kata sandi keluar dari repo."
        ),
        pilih(
          "down --volumes di produksi",
          "Untuk membersihkan, seseorang menjalankan docker compose down --volumes di server toko. Apa yang terjadi?",
          [
            [
              "Named volume ikut terhapus dan data database hilang",
              true,
              "Benar. Flag itu menghapus volume beserta datanya.",
            ],
            [
              "Hanya container yang berhenti",
              false,
              "Belum tepat. Itu perilaku down tanpa flag.",
            ],
            [
              "Data pindah ke Redis",
              false,
              "Belum tepat. Tidak ada pemindahan otomatis.",
            ],
          ],
          [
            "--volumes adalah perintah penghapus data.",
            "Di produksi, perlakukan seperti DROP DATABASE.",
          ],
          "down biasa aman, down --volumes menghapus data persisten.",
          "Tim menandai flag itu sebagai terlarang di produksi."
        ),
      ],
      "Named volume menjaga data, environment menjaga secret, --volumes menghapus keduanya."
    ),
    beSesi(
      "Healthcheck urutan startup",
      "App toko start sebelum PostgreSQL siap menerima koneksi dan langsung crash, padahal depends_on sudah dipasang.",
      "Kamu bisa memakai healthcheck dan condition service_healthy agar app menunggu kesiapan nyata.",
      [
        isi(
          "Susun healthcheck-nya",
          "Pilih potongan Compose yang menunggu kesiapan nyata.",
          [
            {
              label: "App menunggu dengan",
              terima: ["condition service_healthy"],
              opsi: [
                "condition service_healthy",
                "depends_on biasa saja",
                "restart manual",
              ],
            },
            {
              label: "Database sehat bila",
              terima: ["pg_isready berhasil"],
              opsi: [
                "pg_isready berhasil",
                "container sekadar jalan",
                "port terbuka sesaat",
              ],
            },
            {
              label: "Redis sehat bila",
              terima: ["redis-cli ping membalas"],
              opsi: ["redis-cli ping membalas", "image terunduh", "volume ada"],
            },
          ],
          "app: { depends_on: { db: { condition: service_healthy }, redis: { condition: service_healthy } } } // {0}\ndb: { healthcheck: { test: [CMD-SHELL, pg_isready -U toko -d toko], interval: 5s, retries: 5 } } // {1}\nredis: { healthcheck: { test: [CMD, redis-cli, ping] } } // {2}",
          [
            "depends_on biasa hanya menunggu container start.",
            "Healthcheck membuktikan layanan siap menerima kerja.",
          ],
          "service_healthy mengubah urutan start menjadi urutan kesiapan.",
          "App start setelah database dan Redis benar-benar siap."
        ),
        pilih(
          "Healthcheck cukup selamanya?",
          "Setelah healthcheck dipasang, apakah app boleh membuang retry koneksi database?",
          [
            [
              "Tidak; database bisa restart di tengah jalan, app tetap butuh retry",
              true,
              "Benar. Healthcheck mengatur start, retry mengatur gangguan sesudahnya.",
            ],
            [
              "Boleh, healthcheck menjamin selamanya",
              false,
              "Belum tepat. Jaminan itu hanya saat startup.",
            ],
            [
              "Retry hanya untuk Redis",
              false,
              "Belum tepat. Semua dependensi jaringan bisa putus.",
            ],
          ],
          [
            "Start yang rapi bukan kekebalan gangguan.",
            "Retry adalah pertahanan runtime.",
          ],
          "Healthcheck dan retry menutup dua fase kegagalan yang berbeda.",
          "App tahan restart database sesaat."
        ),
      ],
      "service_healthy menunggu siap, retry menjaga sesudah start."
    ),
    beSesi(
      "Debug container bermasalah",
      "Container app toko mati berulang di server dan tim hanya menebak-nebak tanpa melihat bukti.",
      "Kamu bisa men-debug berurutan: ps, logs, exec, dan memeriksa dependensi dari dalam.",
      [
        urut(
          "Urutkan langkah debug",
          "Susun pemeriksaan container app yang crash.",
          [
            "docker compose ps melihat status dan exit code",
            "docker compose logs -f app membaca alasan mati",
            "docker compose exec app env memeriksa environment",
            "docker compose exec db pg_isready memeriksa database",
          ],
          [
            "Status dulu, log kemudian, isi container terakhir.",
            "Log menyimpan alasan container mati.",
          ],
          "Urutan debug yang tetap mencegah tebakan dan mempercepat akar masalah.",
          "Penyebab crash ditemukan dari log, bukan dugaan."
        ),
        pilih(
          "Localhost di dalam container",
          "App di container menghubungi localhost:5432 untuk database dan gagal. Kenapa?",
          [
            [
              "Localhost di container adalah container itu sendiri; database dijangkau lewat nama service db",
              true,
              "Benar. Tiap container punya localhost sendiri.",
            ],
            [
              "Port database harus 80",
              false,
              "Belum tepat. Masalahnya alamat, bukan nomor port.",
            ],
            [
              "PostgreSQL menolak container lain",
              false,
              "Belum tepat. Network Compose memang untuk antar service.",
            ],
          ],
          [
            "Localhost selalu berarti diri sendiri.",
            "Nama service adalah hostname antar container.",
          ],
          "Memahami localhost per container menyelesaikan separuh masalah jaringan Docker.",
          "App terhubung ke db:5432 dan crash berhenti."
        ),
      ],
      "ps, logs, exec berurutan; localhost container bukan host."
    ),
  ],
  "cicd-github-actions": [
    beSesi(
      "Workflow CI pertama",
      "Test API Go toko hanya jalan di laptop penulisnya; kode rusak lolos ke main karena tidak ada pemeriksaan otomatis.",
      "Kamu bisa menulis workflow GitHub Actions pertama yang menjalankan vet dan test tiap push.",
      [
        isi(
          "Susun workflow-nya",
          "Pilih potongan .github/workflows/ci.yml.",
          [
            {
              label: "Workflow berjalan saat",
              terima: ["on push"],
              opsi: ["on push", "on komentar saja", "manual tanpa trigger"],
            },
            {
              label: "Job berjalan di",
              terima: ["ubuntu-latest"],
              opsi: ["ubuntu-latest", "laptop penulis", "server produksi"],
            },
            {
              label: "Langkah pemeriksaan",
              terima: ["go vet dan go test"],
              opsi: ["go vet dan go test", "deploy langsung", "hapus branch"],
            },
          ],
          "name: CI\non: [push] // {0}\njobs:\n  test:\n    runs-on: {1}\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-go@v5\n      - run: go vet ./... && go test ./... // {2}",
          [
            "uses untuk action, run untuk shell.",
            "Workflow tinggal di .github/workflows.",
          ],
          "CI memindahkan pemeriksaan dari ingatan manusia ke mesin yang tidak lupa.",
          "Setiap push kini divet dan dites otomatis."
        ),
        pilih(
          "CI merah tetapi tetap merge",
          "Workflow gagal tetapi pull request tetap digabung karena buru-buru. Apa yang hilang?",
          [
            [
              "Gerbang kualitas; main bisa rusak dan semua orang menanggungnya",
              true,
              "Benar. CI hanya berguna bila hasilnya dihormati.",
            ],
            [
              "Tidak ada, CI hanya hiasan",
              false,
              "Belum tepat. Test yang gagal adalah sinyal nyata.",
            ],
            [
              "Branch otomatis terhapus",
              false,
              "Belum tepat. GitHub tidak menghapus karena CI merah.",
            ],
          ],
          [
            "Otomasi tanpa gerbang hanya jadi laporan.",
            "Branch protection menegakkan gerbang.",
          ],
          "CI plus branch protection menjaga main selalu bisa dirilis.",
          "Merge menunggu CI hijau."
        ),
      ],
      "Workflow pertama: trigger, job, step checkout, setup, vet, test."
    ),
    beSesi(
      "Trigger push PR dan manual",
      "Workflow toko berjalan untuk semua branch dan perubahan README, membakar menit CI, sementara deploy harus hanya dari main.",
      "Kamu bisa mengatur trigger push main, pull request, workflow_dispatch, dan paths-ignore.",
      [
        isi(
          "Atur trigger-nya",
          "Pilih bagian on workflow toko.",
          [
            {
              label: "Push yang diperiksa",
              terima: ["push ke main"],
              opsi: ["push ke main", "push semua branch", "push tag saja"],
            },
            {
              label: "Sebelum merge diperiksa lewat",
              terima: ["pull_request ke main"],
              opsi: [
                "pull_request ke main",
                "komentar manual",
                "jadwal mingguan",
              ],
            },
            {
              label: "Perubahan Markdown",
              terima: ["paths-ignore mengabaikannya"],
              opsi: [
                "paths-ignore mengabaikannya",
                "tetap full CI",
                "memicu deploy",
              ],
            },
          ],
          "on:\n  push: { branches: [main], paths-ignore: ['**.md'] } // {0}, {2}\n  pull_request: { branches: [main] } // {1}\n  workflow_dispatch:",
          [
            "CI di pull request dan push main.",
            "workflow_dispatch untuk menjalankan manual.",
          ],
          "Trigger yang tepat menghemat menit dan menjaga gerbang merge.",
          "CI berjalan saat perlu, diam saat hanya README berubah."
        ),
        pilih(
          "Deploy dari branch fitur",
          "Workflow deploy terpicu push branch fitur dan menimpa produksi. Perbaikan trigger-nya?",
          [
            [
              "Batasi deploy hanya main atau tag rilis",
              true,
              "Benar. Produksi hanya menerima kode yang sudah digabung.",
            ],
            [
              "Tambahkan sleep sebelum deploy",
              false,
              "Belum tepat. Penundaan tidak mengubah sumber kode.",
            ],
            [
              "Deploy semua branch bergantian",
              false,
              "Belum tepat. Produksi jadi rebutan branch.",
            ],
          ],
          [
            "Sumber deploy adalah keputusan keamanan.",
            "Main atau tag adalah gerbangnya.",
          ],
          "Trigger deploy yang sempit mencegah kode belum ditinjau menyentuh produksi.",
          "Hanya main yang bisa men-deploy."
        ),
      ],
      "Trigger menentukan kapan CI memeriksa dan kapan deploy boleh jalan."
    ),
    beSesi(
      "Matrix Node 20 dan 22",
      "API NestJS toko harus jalan di Node 20 server lama dan Node 22 server baru; test satu versi menyembunyikan masalah versi lain.",
      "Kamu bisa memakai matrix untuk menguji beberapa versi secara paralel.",
      [
        isi(
          "Susun job matrix-nya",
          "Pilih potongan job test-node.",
          [
            {
              label: "Versi diuji",
              terima: ["matrix node 20 dan 22"],
              opsi: [
                "matrix node 20 dan 22",
                "satu versi acak",
                "versi terbaru saja",
              ],
            },
            {
              label: "Instalasi persis",
              terima: ["npm ci"],
              opsi: ["npm ci", "npm install bebas", "salin node_modules"],
            },
            {
              label: "Urutan job lain",
              terima: ["needs untuk menunggu test"],
              opsi: [
                "needs untuk menunggu test",
                "semua selalu urut",
                "tanpa hubungan",
              ],
            },
          ],
          "jobs:\n  test-node:\n    strategy: { matrix: { node: [20, 22] } } // {0}\n    steps: [checkout, setup-node cache npm, run npm ci, run npm test, run npm run build] // {1}\n  image: { needs: test-node } // {2}",
          ["Matrix untuk variasi versi.", "Job paralel, needs untuk urutan."],
          "Matrix membuktikan kompatibilitas versi sebelum server yang membuktikannya.",
          "Node 20 dan 22 sama-sama hijau."
        ),
        pilih(
          "Satu versi matrix gagal",
          "Node 22 hijau, Node 20 gagal karena API baru. Keputusan yang benar?",
          [
            [
              "Perbaiki kode atau naikkan server lama; jangan abaikan kaki matrix yang merah",
              true,
              "Benar. Matrix ada untuk menangkap tepat masalah ini.",
            ],
            [
              "Hapus Node 20 dari matrix diam-diam",
              false,
              "Belum tepat. Server lama masih memakainya.",
            ],
            [
              "Merge karena mayoritas hijau",
              false,
              "Belum tepat. Satu kaki merah berarti satu lingkungan rusak.",
            ],
          ],
          [
            "Tiap kaki matrix adalah lingkungan nyata.",
            "Merah berarti belum siap.",
          ],
          "Matrix yang dihormati mencegah kejutan versi di server.",
          "Kode kompatibel dua versi atau server dinaikkan sadar."
        ),
      ],
      "Matrix menguji variasi versi, needs mengatur urutan job."
    ),
    beSesi(
      "Cache dependensi CI",
      "CI toko mengunduh ulang seluruh dependensi npm tiap run dan memakan enam menit sebelum test mulai.",
      "Kamu bisa meng-cache dependensi dengan kunci dari hash lockfile dan restore-keys.",
      [
        isi(
          "Susun cache-nya",
          "Pilih potongan actions/cache untuk npm.",
          [
            {
              label: "Kunci cache dari",
              terima: ["hashFiles package-lock.json"],
              opsi: [
                "hashFiles package-lock.json",
                "tanggal hari ini",
                "nama branch",
              ],
            },
            {
              label: "Cache sebagian lewat",
              terima: ["restore-keys awalan yang sama"],
              opsi: [
                "restore-keys awalan yang sama",
                "tanpa cadangan",
                "kunci acak",
              ],
            },
            {
              label: "Yang di-cache",
              terima: ["folder ~/.npm"],
              opsi: ["folder ~/.npm", "seluruh repo", "database test"],
            },
          ],
          "- uses: actions/cache@v4\n  with:\n    path: ~/.npm // {2}\n    key: ${{ runner.os }}-node-${{ hashFiles('package-lock.json') }} // {0}\n    restore-keys: ${{ runner.os }}-node- // {1}",
          [
            "Kunci berubah saat lockfile berubah.",
            "Cache bawaan setup action dicoba lebih dulu.",
          ],
          "Cache yang benar mempercepat tanpa menyajikan dependensi basi.",
          "CI mulai test dalam hitungan detik."
        ),
        pilih(
          "Cache node_modules langsung",
          "Meng-cache node_modules utuh terasa lebih cepat. Apa risikonya dibanding cache unduhan npm?",
          [
            [
              "Isi bisa basi atau beda platform; npm ci dari cache unduhan lebih aman",
              true,
              "Benar. Lockfile tetap sumber kebenaran.",
            ],
            [
              "Tidak ada risiko sama sekali",
              false,
              "Belum tepat. Binary native sensitif platform dan versi Node.",
            ],
            [
              "GitHub melarang cache folder",
              false,
              "Belum tepat. Cache folder memang fitur actions/cache.",
            ],
          ],
          [
            "Cache unduhan, pasang ulang yang persis.",
            "node_modules adalah hasil, bukan bahan.",
          ],
          "Meng-cache bahan unduhan menjaga kecepatan dan kebenaran sekaligus.",
          "CI cepat dengan instalasi yang tetap persis lockfile."
        ),
      ],
      "Kunci cache dari hash lockfile, restore-keys untuk cache sebagian."
    ),
    beSesi(
      "Service container PostgreSQL CI",
      "Test integrasi toko memakai mock database dan melewatkan migration yang rusak; CI butuh PostgreSQL sungguhan sekali pakai.",
      "Kamu bisa memakai service container PostgreSQL dengan healthcheck di workflow.",
      [
        isi(
          "Susun service-nya",
          "Pilih potongan job test dengan PostgreSQL.",
          [
            {
              label: "Database CI dari",
              terima: ["service postgres 17-alpine"],
              opsi: [
                "service postgres 17-alpine",
                "database produksi",
                "mock selamanya",
              ],
            },
            {
              label: "Test menunggu",
              terima: ["healthcheck pg_isready"],
              opsi: [
                "healthcheck pg_isready",
                "sleep tetap 60 detik",
                "tanpa menunggu",
              ],
            },
            {
              label: "Kredensial CI",
              terima: ["sekali pakai khusus test"],
              opsi: [
                "sekali pakai khusus test",
                "kredensial produksi",
                "tanpa kata sandi publik",
              ],
            },
          ],
          "services:\n  postgres: { image: postgres:17-alpine, env: { POSTGRES_USER: toko, POSTGRES_PASSWORD: rahasia-ci, POSTGRES_DB: toko_test }, ports: ['5432:5432'], options: --health-cmd pg_isready } // {0}, {1}, {2}",
          [
            "Service container untuk database sungguhan.",
            "Healthcheck sebelum test, bukan sleep.",
          ],
          "Database sungguhan di CI menangkap migration dan query yang mock lewatkan.",
          "Test integrasi berjalan melawan PostgreSQL asli."
        ),
        pilih(
          "Test ke database bersama tim",
          "Agar mirip produksi, CI diarahkan ke database staging bersama. Apa masalahnya?",
          [
            [
              "Test saling mengotori data dan bisa menghapus data staging orang lain",
              true,
              "Benar. Service container memberi database bersih tiap run.",
            ],
            [
              "Staging terlalu cepat",
              false,
              "Belum tepat. Masalahnya isolasi, bukan kecepatan.",
            ],
            [
              "GitHub tidak bisa menjangkau staging",
              false,
              "Belum tepat. Justru bisa, dan itu bahayanya.",
            ],
          ],
          [
            "Test butuh isolasi dan boleh mengosongkan.",
            "Bersama berarti saling ganggu.",
          ],
          "Database CI sekali pakai adalah isolasi yang membuat test bisa diulang.",
          "Tiap run CI mendapat database bersih sendiri."
        ),
      ],
      "Service container memberi database sungguhan yang bersih tiap run."
    ),
    beSesi(
      "Secret dan environment aman",
      "Token deploy toko pernah ter-commit di workflow; sekarang secret harus datang dari konteks secrets dengan gerbang environment produksi.",
      "Kamu bisa memakai secrets, environment, dan permissions hak minimum.",
      [
        isi(
          "Susun job deploy aman",
          "Pilih potongan job deploy toko.",
          [
            {
              label: "Token datang dari",
              terima: ["secrets DEPLOY_TOKEN"],
              opsi: [
                "secrets DEPLOY_TOKEN",
                "teks di workflow",
                "komentar commit",
              ],
            },
            {
              label: "Gerbang produksi",
              terima: ["environment production"],
              opsi: ["environment production", "branch fitur", "tanpa gerbang"],
            },
            {
              label: "Hak token workflow",
              terima: ["permissions contents read"],
              opsi: [
                "permissions contents read",
                "semua hak tulis",
                "admin repo",
              ],
            },
          ],
          "jobs:\n  deploy:\n    environment: production // {1}\n    permissions: { contents: read } // {2}\n    steps:\n      - run: ./deploy.sh\n        env: { DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }} } // {0}",
          [
            "Secret dari konteks secrets, bukan teks.",
            "Permissions hak minimum membatasi kerusakan.",
          ],
          "Environment memberi persetujuan dan secret khusus produksi, permissions membatasi token.",
          "Deploy berjalan tanpa secret terlihat di repo."
        ),
        pilih(
          "Secret tercetak di log",
          "Step debug mencetak seluruh environment termasuk token. Tindakan pertama?",
          [
            [
              "Anggap token bocor, cabut dan ganti, lalu hapus step debug itu",
              true,
              "Benar. Log yang terlihat harus dianggap publik.",
            ],
            [
              "Biarkan, log CI bersifat rahasia",
              false,
              "Belum tepat. Log bisa diakses banyak orang dan tersimpan.",
            ],
            [
              "Ganti nama variabel token",
              false,
              "Belum tepat. Nilai lama tetap bocor.",
            ],
          ],
          [
            "Secret yang terlihat adalah secret yang bocor.",
            "Rotasi dulu, bersih-bersih kemudian.",
          ],
          "Rotasi adalah satu-satunya jawaban untuk kredensial yang terekspos.",
          "Token lama dicabut dan log bersih dari secret."
        ),
      ],
      "Secrets dari konteks, environment sebagai gerbang, permissions minimum."
    ),
    beSesi(
      "Build dan push image registry",
      "Server toko membangun image sendiri dari source dan hasilnya beda dari yang dites CI; image harus dibangun sekali lalu dipromosikan.",
      "Kamu bisa membangun dan mendorong image ke GHCR dengan tag commit SHA.",
      [
        urut(
          "Urutkan pipeline image",
          "Susun perjalanan kode menjadi image siap deploy.",
          [
            "Job test hijau",
            "Job image needs test mulai",
            "Login GHCR dengan GITHUB_TOKEN",
            "Build dan push image bertag github.sha",
            "Server menarik image tag yang sama",
          ],
          ["Image dibangun sekali di CI.", "Tag SHA menunjuk commit persis."],
          "Image yang sama dites, didorong, dan dijalankan; tidak ada build ulang misterius.",
          "Produksi menjalankan image persis yang lulus CI."
        ),
        isi(
          "Tentukan izin dan tag-nya",
          "Pilih potongan job image.",
          [
            {
              label: "Izin mendorong paket",
              terima: ["packages write"],
              opsi: [
                "packages write",
                "contents write saja",
                "admin organisasi",
              ],
            },
            {
              label: "Tag image",
              terima: ["github.sha"],
              opsi: ["github.sha", "latest saja", "tanggal manual"],
            },
            {
              label: "Cache layer",
              terima: ["type gha"],
              opsi: ["type gha", "tanpa cache selamanya", "cache laptop"],
            },
          ],
          "permissions: { contents: read, packages: write } // {0}\ntags: ghcr.io/argiiahm/toko-api:${{ github.sha }} // {1}\ncache-from: type=gha; cache-to: type=gha // {2}",
          [
            "Tag SHA membuat rollback tinggal menarik tag lama.",
            "Cache gha mempercepat build berikutnya.",
          ],
          "Tag yang tidak bisa berubah membuat deploy dan rollback bisa dilacak.",
          "Image bertag SHA tersimpan di registry."
        ),
      ],
      "Bangun sekali di CI, tag SHA, promosikan image yang sama."
    ),
    beSesi(
      "Deploy aman concurrency rollback",
      "Dua merge berurutan memicu dua deploy toko bersamaan dan server berakhir dengan versi yang tidak jelas.",
      "Kamu bisa memakai concurrency, healthcheck penentu berhasil, dan rollback sebagai deploy tag lama.",
      [
        isi(
          "Susun deploy-nya",
          "Pilih potongan workflow deploy yang aman.",
          [
            {
              label: "Deploy bersamaan dicegah",
              terima: ["concurrency deploy-production"],
              opsi: [
                "concurrency deploy-production",
                "cancel semua run",
                "tanpa pengaturan",
              ],
            },
            {
              label: "Deploy yang berjalan",
              terima: ["cancel-in-progress false"],
              opsi: [
                "cancel-in-progress false",
                "dibatalkan di tengah",
                "diulang paksa",
              ],
            },
            {
              label: "Berhasil ditentukan",
              terima: ["curl healthcheck"],
              opsi: [
                "curl healthcheck",
                "perintah selesai saja",
                "log terlihat hijau",
              ],
            },
          ],
          "concurrency: { group: deploy-production, cancel-in-progress: false } // {0}, {1}\n- run: curl --fail https://toko.example/health // {2}",
          [
            "Concurrency mencegah deploy bertabrakan.",
            "Healthcheck menentukan berhasil, bukan exit code ssh.",
          ],
          "Deploy berurutan dan dibuktikan sehat sebelum dinyatakan berhasil.",
          "Satu deploy berjalan, berikutnya antre dengan rapi."
        ),
        pilih(
          "Rollback saat healthcheck gagal",
          "Versi baru gagal healthcheck di produksi. Langkah rollback yang benar?",
          [
            [
              "Deploy ulang image tag SHA sebelumnya yang terbukti sehat",
              true,
              "Benar. Rollback adalah deploy tag lama.",
            ],
            [
              "Perbaiki langsung di server produksi",
              false,
              "Belum tepat. Perbaikan darurat tanpa CI mengundang masalah baru.",
            ],
            [
              "Tunggu sampai pulih sendiri",
              false,
              "Belum tepat. Pengguna menanggung downtime.",
            ],
          ],
          [
            "Tag lama adalah jalan pulang yang teruji.",
            "Perbaiki di kode, rilis lewat pipeline.",
          ],
          "Rollback cepat membeli waktu untuk memperbaiki dengan benar.",
          "Produksi kembali ke versi sehat dalam menit."
        ),
      ],
      "Concurrency, healthcheck, dan rollback tag lama membuat deploy aman."
    ),
  ],
  "deploy-observability": [
    beSesi(
      "Healthcheck yang jujur",
      "Deploy toko dinyatakan berhasil padahal aplikasi tidak bisa menjangkau database; healthcheck hanya menjawab proses hidup.",
      "Kamu bisa membuat healthcheck jujur dan skrip deploy yang gagal bila versi baru tidak sehat.",
      [
        isi(
          "Susun skrip deploy-nya",
          "Pilih perilaku skrip deploy toko.",
          [
            {
              label: "Image ditarik dengan",
              terima: ["tag dari argumen pertama"],
              opsi: [
                "tag dari argumen pertama",
                "latest tebakan",
                "build di server",
              ],
            },
            {
              label: "Kesehatan dibuktikan",
              terima: ["curl --fail /health berulang"],
              opsi: [
                "curl --fail /health berulang",
                "container sekadar jalan",
                "log tanpa error sesaat",
              ],
            },
            {
              label: "Healthcheck gagal",
              terima: ["keluar kode bukan nol"],
              opsi: [
                "keluar kode bukan nol",
                "tetap cetak berhasil",
                "diam saja",
              ],
            },
          ],
          "docker compose pull api # tag {0}\ndocker compose up -d\nfor i in 1 2 3 4 5 6 7 8 9 10; do curl --fail localhost:3000/health && break; sleep 2; done # {1}\n# gagal: {2}",
          [
            "Versi baru dibuktikan sehat dulu.",
            "Healthcheck cepat dan jujur soal dependensi penting.",
          ],
          "Skrip deploy yang berani gagal mencegah versi sakit dinyatakan berhasil.",
          "Deploy hanya berhasil bila /health benar-benar sehat."
        ),
        pilih(
          "Healthcheck memeriksa semua hal",
          "Healthcheck memeriksa database, Redis, email, dan pembayaran; satu layanan luar lambat membuat deploy selalu gagal. Penyeimbangnya?",
          [
            [
              "Healthcheck inti cepat untuk kesiapan, pemeriksaan dalam terpisah untuk diagnosis",
              true,
              "Benar. Kesiapan dan diagnosis adalah dua kebutuhan.",
            ],
            [
              "Hapus healthcheck sama sekali",
              false,
              "Belum tepat. Tanpa bukti sehat deploy buta.",
            ],
            [
              "Tunggu 10 menit tiap deploy",
              false,
              "Belum tepat. Lambat bukan berarti jujur.",
            ],
          ],
          [
            "Healthcheck harus cepat dan relevan.",
            "Dependensi luar yang lambat bukan vonis versi baru.",
          ],
          "Healthcheck jujur memeriksa yang menentukan aplikasi bisa melayani.",
          "Deploy cepat dan tetap terbukti sehat."
        ),
      ],
      "Healthcheck jujur menentukan deploy berhasil atau rollback."
    ),
    beSesi(
      "Compose produksi di server",
      "Server toko menjalankan API dari build lokal, port terbuka ke internet, dan container mati tidak bangun lagi setelah reboot.",
      "Kamu bisa menyusun Compose produksi dari image registry dengan port localhost dan restart policy.",
      [
        isi(
          "Susun compose produksinya",
          "Pilih potongan compose server toko.",
          [
            {
              label: "Image dari",
              terima: ["registry dengan IMAGE_TAG wajib"],
              opsi: [
                "registry dengan IMAGE_TAG wajib",
                "build di server",
                "tag latest tebakan",
              ],
            },
            {
              label: "Port API",
              terima: ["127.0.0.1:3000:3000"],
              opsi: [
                "127.0.0.1:3000:3000",
                "3000 terbuka publik",
                "tanpa port",
              ],
            },
            {
              label: "Setelah reboot",
              terima: ["restart unless-stopped"],
              opsi: [
                "restart unless-stopped",
                "mati selamanya",
                "start manual",
              ],
            },
          ],
          "api:\n  image: ghcr.io/argiiahm/toko-api:${IMAGE_TAG:?wajib} # {0}\n  restart: unless-stopped # {2}\n  env_file: .env\n  ports: ['127.0.0.1:3000:3000'] # {1}",
          [
            "Image dari registry, bukan build di server.",
            "Reverse proxy yang menghadap publik, API cukup localhost.",
          ],
          "Compose produksi yang deklaratif membuat server bisa dibangun ulang dengan percaya diri.",
          "API bangun sendiri setelah reboot dan hanya terjangkau lewat proxy."
        ),
        pilih(
          "Edit kode langsung di server",
          "Perbaikan cepat dilakukan dengan mengedit file di server produksi. Apa utangnya?",
          [
            [
              "Server menyimpang dari repo dan deploy berikutnya menimpa atau menghidupkan bug lama",
              true,
              "Benar. Perubahan masuk lewat pipeline, bukan tangan di server.",
            ],
            [
              "Tidak ada, server adalah sumber kebenaran",
              false,
              "Belum tepat. Repo dan image adalah sumber kebenaran.",
            ],
            [
              "Image otomatis terbarui",
              false,
              "Belum tepat. Edit file tidak membangun image baru.",
            ],
          ],
          [
            "Server yang bisa dibangun ulang tidak diedit tangan.",
            "Pipeline adalah jalan perubahan.",
          ],
          "Disiplin image membuat produksi bisa direproduksi kapan pun.",
          "Perbaikan masuk lewat CI dan image baru."
        ),
      ],
      "Compose produksi: image registry, port localhost, restart policy, volume persisten."
    ),
    beSesi(
      "Migration expand contract",
      "Kolom nama_produk diganti nama sekaligus saat deploy dan versi aplikasi lama yang masih berjalan langsung error.",
      "Kamu bisa memakai expand lalu contract agar aplikasi lama dan baru hidup berdampingan.",
      [
        urut(
          "Urutkan expand contract",
          "Susun penggantian kolom yang aman saat deploy bertahap.",
          [
            "Expand: tambah kolom baru, kolom lama tetap ada",
            "Deploy aplikasi yang menulis kedua kolom",
            "Backfill data lama ke kolom baru",
            "Deploy aplikasi yang membaca kolom baru",
            "Contract: hapus kolom lama di rilis berikutnya",
          ],
          [
            "Skema berubah bertahap, bukan sekali lompat.",
            "Rollback aplikasi tanpa membatalkan skema.",
          ],
          "Expand-contract menjaga aplikasi lama dan baru sama-sama jalan selama transisi.",
          "Kolom berganti tanpa downtime dan tanpa error versi lama."
        ),
        isi(
          "Susun deploy bermigration",
          "Pilih urutan pengaman deploy dengan migration.",
          [
            {
              label: "Sebelum migration besar",
              terima: ["cadangkan database pg_dump"],
              opsi: [
                "cadangkan database pg_dump",
                "hapus backup lama",
                "tanpa cadangan",
              ],
            },
            {
              label: "Migration dijalankan",
              terima: ["prisma migrate deploy"],
              opsi: [
                "prisma migrate deploy",
                "migrate dev di produksi",
                "edit tabel manual",
              ],
            },
            {
              label: "Sesudah deploy",
              terima: ["curl healthcheck"],
              opsi: ["curl healthcheck", "anggap berhasil", "matikan log"],
            },
          ],
          "pg_dump ke berkas bertanggal # {0}\nnpx prisma migrate deploy # {1}\ndocker compose up -d api\ncurl --fail localhost:3000/health # {2}",
          [
            "Cadangan sebelum migration besar.",
            "migrate deploy untuk produksi, bukan dev.",
          ],
          "Cadangan, migration terkendali, dan healthcheck adalah trio deploy bermigration.",
          "Migration berjalan dengan jalan pulang yang jelas."
        ),
      ],
      "Expand lalu contract, cadangan dulu, healthcheck sesudah."
    ),
    beSesi(
      "Log terstruktur request id",
      "Log toko berupa kalimat bebas yang tidak bisa disaring; menelusuri satu checkout yang gagal memakan satu jam.",
      "Kamu bisa memakai log JSON satu baris dengan request id dan tanpa data sensitif.",
      [
        tandai(
          "Tandai baris log terstruktur yang sehat",
          "Klik baris log yang bisa disaring dan aman.",
          ["Format", "Isi"],
          [
            ["JSON", "level info, requestId abc, route /pesanan, durasi 120"],
            [
              "JSON",
              "level error, requestId abc, pesan gagal simpan pesanan 88",
            ],
            ["teks bebas", "sesuatu error tadi mungkin pembayaran"],
            ["JSON", "level info, kataSandi pembeli tercatat"],
            ["JSON", "level warn, requestId def, stok menipis produk 7"],
          ],
          [0, 1, 4],
          [
            "JSON satu baris per peristiwa bisa disaring mesin.",
            "Request id menyambung penelusuran, rahasia tidak ikut.",
          ],
          "Log terstruktur mengubah tumpukan teks jadi data yang bisa ditanya.",
          "Satu checkout gagal ditelusuri dalam hitungan menit."
        ),
        pilih(
          "Request id dari klien dipercaya penuh",
          "Middleware menerima x-request-id apa adanya, termasuk yang sangat panjang dan berisi karakter aneh. Perbaikannya?",
          [
            [
              "Validasi format dan panjang; buat UUID baru bila tidak valid",
              true,
              "Benar. Header klien adalah masukan tidak tepercaya.",
            ],
            [
              "Simpan apa adanya ke log",
              false,
              "Belum tepat. Log bisa dikotori dan disuntik baris palsu.",
            ],
            [
              "Tolak semua request berheader",
              false,
              "Belum tepat. Request id sah dari proxy berguna.",
            ],
          ],
          [
            "Terima yang valid, buat sendiri bila tidak.",
            "Log adalah data, jaga kebersihannya.",
          ],
          "Validasi request id menjaga log tetap bisa dipercaya.",
          "Request id bersih mengikuti tiap request."
        ),
      ],
      "JSON satu baris, request id menyambung, tanpa data sensitif."
    ),
    beSesi(
      "Metrics Prometheus toko",
      "Tim toko tahu server hidup tetapi tidak tahu berapa request per detik, seberapa sering error, dan berapa latensinya.",
      "Kamu bisa membedakan counter, gauge, histogram dan cara Prometheus menarik /metrics.",
      [
        isi(
          "Petakan jenis metriknya",
          "Pilih jenis metrik untuk tiap pertanyaan.",
          [
            {
              label: "Total request",
              terima: ["counter http_requests_total"],
              opsi: ["counter http_requests_total", "gauge sesaat", "log teks"],
            },
            {
              label: "Koneksi aktif sekarang",
              terima: ["gauge"],
              opsi: ["gauge", "counter", "histogram"],
            },
            {
              label: "Sebaran latensi",
              terima: ["histogram bucket"],
              opsi: ["histogram bucket", "counter saja", "rata-rata tunggal"],
            },
          ],
          "# {0} naik terus\n# koneksi aktif: {1}\n# latensi: {2} untuk p95",
          [
            "Counter hanya naik, gauge naik turun.",
            "Histogram memberi persentil, bukan cuma rata-rata.",
          ],
          "Jenis metrik yang tepat membuat pertanyaan operasional bisa dijawab.",
          "Request, koneksi, dan latensi terukur dengan jenis yang benar."
        ),
        term(
          "Periksa endpoint metrics",
          "Ketik perintah curl mengambil metrik dari API lokal.",
          "$ (API berjalan di localhost:3000 dengan /metrics)",
          ["^curl\\s+.*localhost:3000/metrics.*$"],
          [
            "Prometheus menarik /metrics secara berkala.",
            "curl http://localhost:3000/metrics",
          ],
          "Memeriksa /metrics langsung membuktikan metrik benar-benar terbit.",
          "Daftar metrik toko terlihat dan siap di-scrape.",
          [
            [
              "^curl\\s+.*\\/health",
              "/health untuk kesiapan, /metrics untuk pengukuran.",
            ],
          ]
        ),
      ],
      "Counter, gauge, histogram; Prometheus menarik /metrics."
    ),
    beSesi(
      "Dashboard RED Grafana",
      "Dashboard toko penuh grafik CPU tetapi tidak menjawab apakah pembeli mengalami error dan kelambatan.",
      "Kamu bisa memakai metode RED: Rate, Errors, Duration dengan PromQL yang tepat.",
      [
        isi(
          "Susun panel RED-nya",
          "Pilih query untuk tiap panel dashboard API.",
          [
            {
              label: "Rate",
              terima: ["rate request per detik per route"],
              opsi: [
                "rate request per detik per route",
                "total request sejak lahir",
                "CPU server",
              ],
            },
            {
              label: "Errors",
              terima: ["rasio error 5xx"],
              opsi: ["rasio error 5xx", "jumlah log warn", "uptime saja"],
            },
            {
              label: "Duration",
              terima: ["p95 histogram_quantile"],
              opsi: [
                "p95 histogram_quantile",
                "rata-rata saja",
                "request tercepat",
              ],
            },
          ],
          "# Rate: sum by (route) (rate(http_requests_total[5m])) // {0}\n# Errors: rasio 5xx dari rate yang sama // {1}\n# Duration: histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m])) // {2}",
          [
            "RED menjawab pengalaman pengguna API.",
            "p95 lebih jujur daripada rata-rata.",
          ],
          "Dashboard minimum tiap API adalah rate, error, dan durasi persentil.",
          "Kesehatan API terbaca dalam satu layar RED."
        ),
        pilih(
          "Rata-rata latensi terlihat bagus",
          "Rata-rata 80 ms tetapi pembeli mengeluh lambat; p95 ternyata 2,4 detik. Pelajarannya?",
          [
            [
              "Rata-rata menyembunyikan ekor lambat; pantau p95 atau p99",
              true,
              "Benar. Pengalaman buruk hidup di ekor sebaran.",
            ],
            [
              "Keluhan pembeli pasti salah",
              false,
              "Belum tepat. Data ekor membenarkan keluhan.",
            ],
            [
              "Tambahkan grafik CPU lagi",
              false,
              "Belum tepat. CPU bukan pengalaman pengguna.",
            ],
          ],
          [
            "Persentil menunjukkan ekor.",
            "Yang dirasakan pengguna adalah ekor itu.",
          ],
          "Histogram dan persentil membuat kelambatan yang dirasakan terlihat.",
          "Panel durasi memakai p95 dan keluhan terjelaskan."
        ),
      ],
      "RED: rate, errors, duration persentil untuk tiap API."
    ),
    beSesi(
      "Tracing OpenTelemetry",
      "Checkout toko lambat tetapi tidak jelas apakah waktu habis di API, database, atau layanan pembayaran.",
      "Kamu bisa memakai tracing dengan span dan konteks traceparent lintas service.",
      [
        urut(
          "Urutkan perjalanan trace",
          "Susun span checkout dari pintu masuk sampai pembayaran.",
          [
            "Span HTTP POST /pesanan dimulai",
            "Span query database stok",
            "Span panggilan layanan pembayaran dengan traceparent",
            "Span pembayaran memproses kartu",
            "Trace utuh terlihat sebagai satu pohon waktu",
          ],
          [
            "Span merangkai perjalanan request.",
            "Konteks lewat header traceparent.",
          ],
          "Trace menunjukkan di mana waktu benar-benar habis, bukan tebakan antar tim.",
          "Bagian checkout yang lambat terlihat jelas di pohon span."
        ),
        isi(
          "Atur sampling-nya",
          "Pilih konfigurasi OpenTelemetry service api.",
          [
            {
              label: "Nama service",
              terima: ["OTEL_SERVICE_NAME toko-api"],
              opsi: [
                "OTEL_SERVICE_NAME toko-api",
                "tanpa nama",
                "nama acak tiap start",
              ],
            },
            {
              label: "Collector di",
              terima: ["OTEL_EXPORTER_OTLP_ENDPOINT collector"],
              opsi: [
                "OTEL_EXPORTER_OTLP_ENDPOINT collector",
                "database pesanan",
                "berkas log saja",
              ],
            },
            {
              label: "Sampling",
              terima: ["parentbased ratio 0.1"],
              opsi: [
                "parentbased ratio 0.1",
                "semua trace selamanya",
                "tanpa sampling",
              ],
            },
          ],
          "OTEL_SERVICE_NAME=toko-api # {0}\nOTEL_EXPORTER_OTLP_ENDPOINT=http://otel-collector:4318 # {1}\nOTEL_TRACES_SAMPLER=parentbased_traceidratio, ARG=0.1 # {2}",
          [
            "Sampling mengendalikan biaya tracing.",
            "Parentbased menjaga trace utuh tidak terpotong.",
          ],
          "Sampling 10 persen memberi gambaran tanpa membanjiri collector.",
          "Trace checkout terkumpul dengan biaya terkendali."
        ),
      ],
      "Span merangkai request, traceparent meneruskan konteks, sampling mengendalikan biaya."
    ),
    beSesi(
      "Alert dan runbook berguna",
      "Alert toko berbunyi tiap CPU naik sesaat sampai tim mengabaikannya, termasuk saat error sungguhan terjadi.",
      "Kamu bisa membuat alert berbasis dampak pengguna dengan for dan runbook.",
      [
        isi(
          "Susun aturan alert-nya",
          "Pilih potongan alert latensi p95.",
          [
            {
              label: "Kondisi",
              terima: ["p95 di atas 1 detik"],
              opsi: [
                "p95 di atas 1 detik",
                "CPU naik sesaat",
                "satu request lambat",
              ],
            },
            {
              label: "Bertahan selama",
              terima: ["for 10m"],
              opsi: ["for 10m", "seketika", "sehari penuh"],
            },
            {
              label: "Tingkat keparahan",
              terima: ["severity ticket"],
              opsi: [
                "severity ticket",
                "page tengah malam selalu",
                "tanpa label",
              ],
            },
          ],
          "alert: LatensiP95Tinggi\nexpr: histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m])) > 1 # {0}\nfor: 10m # {1}\nlabels: { severity: ticket } # {2}\nannotations: { summary: p95 tinggi, runbook: tautan runbook }",
          ["Alert saat pengguna terdampak.", "for mencegah bunyi sesaat."],
          "Alert yang jarang tetapi berarti akan selalu ditanggapi.",
          "Alert latensi berbunyi hanya saat pembeli benar-benar terdampak."
        ),
        pilih(
          "Alert tanpa runbook",
          "Alert ApiTidakTerjangkau berbunyi jam 2 pagi dan petugas tidak tahu langkah pertama. Kekurangannya?",
          [
            [
              "Setiap alert wajib punya runbook: cek apa, perintah apa, eskalasi ke siapa",
              true,
              "Benar. Alert tanpa langkah adalah kepanikan terjadwal.",
            ],
            [
              "Alert harus lebih keras",
              false,
              "Belum tepat. Volume bukan kejelasan.",
            ],
            [
              "Matikan alert malam hari",
              false,
              "Belum tepat. Gangguan tidak mengenal jam.",
            ],
          ],
          [
            "Runbook mengubah alarm jadi tindakan.",
            "Ditulis saat tenang, dipakai saat panik.",
          ],
          "Runbook adalah separuh dari alert yang berguna.",
          "Petugas malam mengikuti runbook dengan tenang."
        ),
      ],
      "Alert berbasis dampak, for anti sesaat, runbook selalu menyertai."
    ),
  ],
}
