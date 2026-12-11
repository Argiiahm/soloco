/* Dokumentasi lengkap course baru bagian 1 (Fase BE-DOK-2):
   CI/CD GitHub Actions dan Deploy dan Observability. Urutan array
   sama dengan urutan lesson di backend-be6.ts. Materi parafrase
   original Bahasa Indonesia, grounded ke dokumentasi GitHub
   Actions, Docker, Prometheus, Grafana, dan OpenTelemetry. */
import type { BeDocs } from "./backend-data"

const GH_UNDERSTAND: [string, string] = [
  "GitHub Actions, memahami workflow",
  "https://docs.github.com/en/actions/get-started/understand-github-actions",
]
const GH_SYNTAX: [string, string] = [
  "GitHub Actions, sintaks workflow",
  "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax",
]
const GH_SECRETS: [string, string] = [
  "GitHub Actions, memakai secret",
  "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets",
]
const GH_CACHE: [string, string] = [
  "GitHub Actions, dependency caching",
  "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching",
]
const GH_MATRIX: [string, string] = [
  "GitHub Actions, variasi job matrix",
  "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations",
]
const GH_EXPR: [string, string] = [
  "GitHub Actions, expressions",
  "https://docs.github.com/en/actions/reference/workflows-and-actions/expressions",
]
const COMPOSE: [string, string] = [
  "Docker Compose, dokumentasi",
  "https://docs.docker.com/compose/",
]
const PROM_OVERVIEW: [string, string] = [
  "Prometheus, pengantar",
  "https://prometheus.io/docs/introduction/overview/",
]
const PROM_QUERY: [string, string] = [
  "Prometheus, dasar PromQL",
  "https://prometheus.io/docs/prometheus/latest/querying/basics/",
]
const GRAFANA: [string, string] = [
  "Grafana, fundamentals",
  "https://grafana.com/docs/grafana/latest/fundamentals/",
]
const OTEL_SIGNALS: [string, string] = [
  "OpenTelemetry, sinyal",
  "https://opentelemetry.io/docs/concepts/signals/",
]

export const DOCS_BE6A: Record<string, BeDocs[]> = {
  "cicd-github-actions": [
    {
      definisi:
        "Workflow GitHub Actions adalah berkas YAML di .github/workflows yang mendefinisikan otomatisasi: kapan berjalan (on), job apa saja, dan step di tiap job. Runner adalah mesin virtual bersih tempat job dieksekusi, misalnya ubuntu-latest. Dipakai untuk CI test, build, dan deploy yang konsisten di setiap perubahan.",
      sintaks: {
        lang: "yaml",
        code: "name: CI\non:\n  push:\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: go test ./...",
      },
      tabel: {
        judul: "Kunci utama workflow",
        kolom: ["Kunci", "Arti", "Catatan"],
        baris: [
          ["name", "Nama workflow di tab Actions", "Bebas, pilih yang jelas."],
          [
            "on",
            "Trigger peristiwa",
            "push, pull_request, schedule, workflow_dispatch.",
          ],
          [
            "jobs.<id>",
            "Satu unit kerja di satu runner",
            "Job berjalan paralel secara bawaan.",
          ],
          ["runs-on", "Label runner", "ubuntu-latest pilihan umum."],
          [
            "steps",
            "Urutan langkah dalam job",
            "Berhenti pada step pertama yang gagal.",
          ],
          [
            "uses",
            "Memanggil action siap pakai",
            "Pin versi mayor, misalnya @v4.",
          ],
          ["run", "Perintah shell", "Bisa banyak baris dengan |."],
          [
            "env",
            "Environment variable",
            "Di tingkat workflow, job, atau step.",
          ],
        ],
      },
      hasil:
        "Setiap push menjalankan job di mesin bersih. Tab Actions menampilkan status per job dan log tiap step; kegagalan membuat commit ditandai merah.",
      contoh: {
        lang: "bash",
        code: 'git add .github/workflows/ci.yml\ngit commit -m "ci: test otomatis"\ngit push',
        output:
          "Actions: CI / test (ubuntu-latest) berhasil dalam 1 menit 12 detik",
      },
      error: [
        [
          "Workflow tidak muncul di Actions",
          "Berkas di luar .github/workflows atau ekstensi bukan .yml/.yaml.",
        ],
        [
          "YAML tidak valid",
          'Indentasi memakai tab atau kunci on terbaca boolean di parser lama. Gunakan spasi dan kutip "on" bila perlu.',
        ],
        [
          "Perintah tidak ditemukan",
          "Bahasa belum disiapkan. Tambahkan action setup sebelum run.",
        ],
      ],
      catatan: [
        "Pin versi action agar perilaku tidak berubah diam-diam.",
        "Runner bersih berarti tidak ada keadaan dari run sebelumnya; cache adalah pengecualian yang disengaja.",
        "Workflow yang sama harus bisa direproduksi lokal sebisa mungkin.",
      ],
      refs: [GH_UNDERSTAND, GH_SYNTAX],
    },
    {
      definisi:
        "Trigger menentukan peristiwa yang memulai workflow. push dan pull_request adalah tulang punggung CI, workflow_dispatch untuk manual, schedule untuk berkala, dan tag untuk rilis. Filter branches, paths, dan types mempersempit kapan workflow berjalan.",
      sintaks: {
        lang: "yaml",
        code: "on:\n  push:\n    branches: [main]\n    paths-ignore: ['**/*.md']\n  pull_request:\n    branches: [main]\n  workflow_dispatch:\n  schedule:\n    - cron: '0 2 * * *'",
      },
      tabel: {
        judul: "Trigger dan filter",
        kolom: ["Trigger / filter", "Berjalan saat", "Catatan"],
        baris: [
          [
            "push branches",
            "Push ke cabang tertentu",
            "CI utama dan deploy dari main.",
          ],
          [
            "pull_request",
            "PR dibuka atau diperbarui",
            "Umpan balik sebelum merge.",
          ],
          [
            "workflow_dispatch",
            "Dijalankan manual dari UI",
            "Bisa menerima input.",
          ],
          [
            "schedule cron",
            "Jadwal berkala UTC",
            "Untuk test malam dan pembersihan.",
          ],
          ["push tags", "Tag rilis dibuat", "Pola v* untuk versi."],
          [
            "paths / paths-ignore",
            "Berkas tertentu berubah",
            "Menghemat run yang tidak relevan.",
          ],
          [
            "types",
            "Jenis aktivitas peristiwa",
            "Misalnya pull_request closed.",
          ],
        ],
      },
      hasil:
        "Workflow berjalan tepat pada peristiwa yang dimaksud: PR teruji sebelum merge, deploy hanya dari main atau tag, dan perubahan dokumentasi tidak membuang menit CI.",
      contoh: {
        lang: "bash",
        code: "git tag v1.2.0 && git push origin v1.2.0",
        output: "Actions: workflow rilis berjalan untuk tag v1.2.0",
      },
      error: [
        [
          "Deploy jalan dari cabang fitur",
          "Trigger push tanpa filter branches. Batasi ke main dan periksa github.ref di job deploy.",
        ],
        [
          "Cron terasa salah jam",
          "Cron GitHub memakai UTC. Konversikan dari WIB dengan mengurangi 7 jam.",
        ],
        [
          "PR dari fork tidak mendapat secret",
          "Itu perlindungan keamanan; workflow PR fork berjalan tanpa secret repo.",
        ],
      ],
      catatan: [
        "Required status checks di branch protection membuat CI menjadi gerbang merge.",
        "paths-ignore yang terlalu luas bisa melewatkan perubahan penting.",
        "Satu workflow satu tanggung jawab: ci.yml, deploy.yml, rilis.yml.",
      ],
      refs: [GH_SYNTAX, GH_EXPR],
    },
    {
      definisi:
        "Matrix strategy menjalankan satu definisi job dalam banyak variasi kombinasi, misalnya versi bahasa dan sistem operasi. Tiap kombinasi menjadi job sendiri yang berjalan paralel dan dilaporkan terpisah.",
      sintaks: {
        lang: "yaml",
        code: "strategy:\n  fail-fast: false\n  matrix:\n    node: [20, 22]\n    os: [ubuntu-latest]\nsteps:\n  - uses: actions/setup-node@v4\n    with:\n      node-version: ${{ matrix.node }}",
      },
      tabel: {
        judul: "Bagian matrix strategy",
        kolom: ["Bagian", "Arti", "Catatan"],
        baris: [
          [
            "strategy.matrix",
            "Sumbu variasi dan nilainya",
            "Kombinasi adalah hasil kali semua sumbu.",
          ],
          [
            "matrix.<nama>",
            "Nilai variasi job ini",
            "Dipakai di with, run, dan nama job.",
          ],
          [
            "fail-fast",
            "Batalkan sisa saat satu gagal",
            "false agar semua variasi terlihat hasilnya.",
          ],
          [
            "include",
            "Tambah kombinasi khusus",
            "Untuk pasangan nilai tertentu.",
          ],
          [
            "exclude",
            "Buang kombinasi tertentu",
            "Misalnya versi lama di OS baru.",
          ],
          [
            "max-parallel",
            "Batas job matrix bersamaan",
            "Mengendalikan beban dan kuota.",
          ],
        ],
      },
      hasil:
        "Dua versi Node menghasilkan dua job test yang jelas statusnya. Kegagalan pada satu versi tidak menyembunyikan hasil versi lain bila fail-fast dimatikan.",
      contoh: {
        lang: "text",
        code: "test-node (20) berhasil\ntest-node (22) berhasil",
        output: "dua job matrix dilaporkan terpisah di tab Actions",
      },
      error: [
        [
          "Matrix meledak jadi puluhan job",
          "Sumbu terlalu banyak. Uji kombinasi yang benar-benar didukung.",
        ],
        [
          "Versi terbaca angka desimal",
          "go-version 1.26 tanpa kutip bisa menjadi 1.26 float. Kutip versi bahasa.",
        ],
        [
          "Satu gagal membatalkan semua",
          "Atur fail-fast: false untuk melihat gambaran utuh.",
        ],
      ],
      catatan: [
        "Matrix cocok untuk versi bahasa dan OS, bukan untuk membagi test secara acak.",
        "Nama job menyertakan nilai matrix agar mudah dibaca.",
        "Batas 256 job per workflow run berlaku untuk matrix.",
      ],
      refs: [GH_MATRIX, GH_SYNTAX],
    },
    {
      definisi:
        "Dependency caching menyimpan folder dependensi antar run agar instalasi tidak mengunduh ulang dari nol. Action setup bahasa punya cache bawaan; actions/cache memberi kendali penuh dengan kunci berdasarkan hash berkas lock.",
      sintaks: {
        lang: "yaml",
        code: "- uses: actions/cache@v4\n  with:\n    path: ~/.npm\n    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}\n    restore-keys: |\n      ${{ runner.os }}-node-",
      },
      tabel: {
        judul: "Bagian konfigurasi cache",
        kolom: ["Bagian", "Arti", "Catatan"],
        baris: [
          ["path", "Folder yang disimpan", "Bisa banyak baris."],
          [
            "key",
            "Kunci persis cache",
            "Sertakan hash lockfile agar berubah saat dependensi berubah.",
          ],
          [
            "restore-keys",
            "Awalan cadangan",
            "Cache sebagian lebih baik daripada kosong.",
          ],
          [
            "cache-hit",
            "Output apakah kunci persis kena",
            "Untuk melewati instalasi bila aman.",
          ],
          [
            "Batas ukuran",
            "Cache repo terbatas",
            "Cache lama terbuang otomatis.",
          ],
        ],
      },
      hasil:
        "Run berikutnya memulihkan dependensi dalam hitungan detik. Saat lockfile berubah, kunci baru membuat cache segar tanpa keracunan versi lama.",
      contoh: {
        lang: "text",
        code: "Cache restored from key: Linux-node-9f2c1a...\nnpm ci selesai 8 detik",
        output: "step instalasi jauh lebih cepat pada run kedua",
      },
      error: [
        [
          "Cache basi menyebabkan bug aneh",
          "Kunci tidak menyertakan lockfile. Tambahkan hashFiles.",
        ],
        [
          "Cache tidak pernah kena",
          "Path salah atau kunci berubah tiap run, misalnya menyertakan SHA commit.",
        ],
        [
          "Menyimpan node_modules langsung",
          "Bisa tidak cocok antar OS. Cache folder unduhan, instalasi tetap jalan.",
        ],
      ],
      catatan: [
        "Coba cache bawaan setup-go dan setup-node sebelum actions/cache manual.",
        "Jangan cache berkas berisi secret.",
        "Ukur durasi sebelum dan sesudah; cache yang tidak membantu sebaiknya dihapus.",
      ],
      refs: [GH_CACHE],
    },
    {
      definisi:
        "Service container adalah container pendamping job, misalnya PostgreSQL dan Redis, yang berjalan di jaringan yang sama dengan runner. Test integrasi terhubung lewat port yang diteruskan, dengan healthcheck memastikan layanan siap.",
      sintaks: {
        lang: "yaml",
        code: "services:\n  postgres:\n    image: postgres:17-alpine\n    env:\n      POSTGRES_PASSWORD: rahasia-ci\n      POSTGRES_DB: toko_test\n    ports:\n      - 5432:5432\n    options: >-\n      --health-cmd pg_isready\n      --health-interval 5s\n      --health-retries 10",
      },
      tabel: {
        judul: "Bagian service container",
        kolom: ["Bagian", "Arti", "Catatan"],
        baris: [
          [
            "services.<nama>",
            "Nama layanan pendamping",
            "Menjadi hostname bila job di container.",
          ],
          ["image", "Image Docker layanan", "Pin versi sama dengan produksi."],
          ["env", "Environment container", "Kredensial sekali pakai CI."],
          ["ports", "Teruskan ke runner", "Test di runner memakai localhost."],
          [
            "options health",
            "Flag healthcheck docker",
            "Job menunggu sampai sehat.",
          ],
          [
            "credentials",
            "Login registry privat",
            "Untuk image service privat.",
          ],
        ],
      },
      hasil:
        "Test integrasi berjalan melawan PostgreSQL sungguhan yang bersih di setiap run, tanpa bergantung database bersama yang kotor.",
      contoh: {
        lang: "bash",
        code: "go test ./... # TEST_DATABASE_URL menunjuk localhost:5432/toko_test",
        output: "ok toko/internal/produk 1.204s, test integrasi lulus",
      },
      error: [
        [
          "Test mulai sebelum database siap",
          "Healthcheck belum dipasang di options.",
        ],
        [
          "Port bentrok antar service",
          "Dua service meneruskan port host yang sama. Bedakan sisi kiri.",
        ],
        [
          "Kredensial CI dipakai ulang di produksi",
          "Nilai CI sekali pakai dan diketahui publik di berkas workflow.",
        ],
      ],
      catatan: [
        "Samakan versi mayor database CI dan produksi.",
        "Migration dijalankan sebagai step sebelum test integrasi.",
        "Service container hanya untuk job; bukan pengganti compose lokal.",
      ],
      refs: [GH_SYNTAX],
    },
    {
      definisi:
        "Secret adalah nilai terenkripsi di pengaturan repo, organization, atau environment, disuntikkan ke workflow lewat konteks secrets. Nilainya dimasker di log. Environment menambahkan perlindungan seperti reviewer wajib dan cabang yang diizinkan untuk deploy.",
      sintaks: {
        lang: "yaml",
        code: "jobs:\n  deploy:\n    environment: production\n    permissions:\n      contents: read\n    steps:\n      - run: ./deploy.sh\n        env:\n          DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}",
      },
      tabel: {
        judul: "Tingkat secret dan perlindungan",
        kolom: ["Tingkat", "Cakupan", "Catatan"],
        baris: [
          [
            "Repository secret",
            "Semua workflow repo",
            "Untuk token deploy umum.",
          ],
          [
            "Environment secret",
            "Hanya job environment itu",
            "Produksi terpisah dari staging.",
          ],
          ["Organization secret", "Banyak repo", "Dikelola terpusat."],
          [
            "GITHUB_TOKEN",
            "Token bawaan per run",
            "Batasi dengan permissions.",
          ],
          [
            "Required reviewers",
            "Persetujuan manusia",
            "Gerbang deploy produksi.",
          ],
          [
            "Deployment branches",
            "Cabang yang boleh deploy",
            "Hanya main ke production.",
          ],
        ],
      },
      hasil:
        "Workflow memakai kredensial tanpa pernah menuliskannya di repo, dan deploy produksi menunggu persetujuan serta hanya dari cabang yang diizinkan.",
      contoh: {
        lang: "text",
        code: "Job deploy menunggu persetujuan environment production\nReviewer menyetujui, job berjalan, secret termasker di log",
        output: "gerbang manusia sebelum produksi berubah",
      },
      error: [
        [
          "Secret tercetak di log",
          "Masking bisa dilewati encoding. Jangan pernah mencetak secret.",
        ],
        [
          "Secret kosong di PR fork",
          "Perlindungan bawaan; rancang CI PR tanpa secret.",
        ],
        [
          "Permissions terlalu luas",
          "Token bawaan bisa menulis repo. Atur hak minimum per job.",
        ],
      ],
      catatan: [
        "Rotasi secret berkala dan segera bila ada dugaan bocor.",
        "OIDC ke penyedia cloud lebih baik daripada kunci statis berumur panjang.",
        "Nama secret jelas: DEPLOY_TOKEN_PRODUCTION, bukan TOKEN1.",
      ],
      refs: [GH_SECRETS, GH_SYNTAX],
    },
    {
      definisi:
        "Build dan push image di CI menghasilkan satu artefak Docker bertag commit SHA di registry seperti GHCR. Artefak yang sama diuji dan di-deploy, sehingga tidak ada perbedaan antara yang lulus CI dan yang berjalan di produksi.",
      sintaks: {
        lang: "yaml",
        code: "- uses: docker/build-push-action@v6\n  with:\n    context: .\n    push: true\n    tags: ghcr.io/${{ github.repository }}:${{ github.sha }}\n    cache-from: type=gha\n    cache-to: type=gha,mode=max",
      },
      tabel: {
        judul: "Bagian build dan push image",
        kolom: ["Bagian", "Arti", "Catatan"],
        baris: [
          [
            "docker/login-action",
            "Login registry",
            "GHCR memakai GITHUB_TOKEN.",
          ],
          [
            "permissions packages write",
            "Izin mendorong paket",
            "Hak minimum untuk job image.",
          ],
          [
            "tags dengan github.sha",
            "Identitas artefak",
            "Bisa dilacak dan di-rollback.",
          ],
          [
            "cache type=gha",
            "Cache layer di Actions",
            "Build ulang jauh lebih cepat.",
          ],
          [
            "needs test",
            "Image hanya dari kode lulus",
            "Urutan job yang benar.",
          ],
          [
            "platforms",
            "Arsitektur target",
            "linux/amd64, tambah arm64 bila perlu.",
          ],
        ],
      },
      hasil:
        "Registry menyimpan image per commit. Deploy dan rollback cukup memilih tag SHA yang dimaksud.",
      contoh: {
        lang: "bash",
        code: "docker pull ghcr.io/argiiahm/toko-api:9f2c1a4e",
        output:
          "image commit 9f2c1a4e terunduh persis seperti yang dibangun CI",
      },
      error: [
        [
          "denied: permission_denied saat push",
          "permissions packages write belum ada atau paket terikat repo lain.",
        ],
        [
          "Tag latest saja",
          "Tidak tahu versi mana yang berjalan. Selalu tag SHA.",
        ],
        [
          "Image berisi secret",
          ".dockerignore belum menutup .env. Perbaiki dan rotasi.",
        ],
      ],
      catatan: [
        "Tambahkan tag semver pada rilis, SHA tetap identitas utama.",
        "Pindai image untuk kerentanan sebagai step CI.",
        "Bersihkan image lama yang tidak terpakai secara berkala.",
      ],
      refs: [GH_SYNTAX, GH_SECRETS],
    },
    {
      definisi:
        "Deploy otomatis yang aman menggabungkan gerbang environment, concurrency agar deploy tidak bertabrakan, penarikan image bertag SHA, migration kompatibel, dan healthcheck penentu keberhasilan. Rollback adalah deploy ulang tag sebelumnya.",
      sintaks: {
        lang: "yaml",
        code: "concurrency:\n  group: deploy-production\n  cancel-in-progress: false\njobs:\n  deploy:\n    if: github.ref == 'refs/heads/main'\n    needs: image\n    environment: production",
      },
      tabel: {
        judul: "Pengaman deploy otomatis",
        kolom: ["Pengaman", "Mencegah", "Catatan"],
        baris: [
          [
            "if refs/heads/main",
            "Deploy dari cabang sembarangan",
            "Ditambah protection environment.",
          ],
          [
            "concurrency group",
            "Dua deploy bersamaan",
            "cancel-in-progress false agar antre.",
          ],
          [
            "environment production",
            "Deploy tanpa persetujuan",
            "Reviewer dan secret khusus.",
          ],
          ["Tag SHA", "Versi tidak jelas", "Rollback memilih tag lama."],
          [
            "Healthcheck setelah deploy",
            "Sukses palsu",
            "Workflow merah bila tidak sehat.",
          ],
          [
            "Migration expand",
            "Skema mematahkan kode lama",
            "Rollback aplikasi tetap mungkin.",
          ],
        ],
      },
      hasil:
        "Setiap merge ke main mengalir menjadi deploy yang tergerbang, terantre, dan terbukti sehat, dengan jalan pulang yang jelas bila bermasalah.",
      contoh: {
        lang: "text",
        code: "merge main -> test lulus -> image :9f2c1a4e -> persetujuan -> deploy -> healthcheck hijau",
        output: "produksi menjalankan commit 9f2c1a4e",
      },
      error: [
        ["Dua deploy saling menimpa", "Concurrency group belum dipasang."],
        [
          "Deploy hijau padahal aplikasi mati",
          "Tidak ada healthcheck penentu. Tambahkan curl --fail.",
        ],
        [
          "Rollback mustahil karena migration merusak",
          "Pakai pola expand-contract.",
        ],
      ],
      catatan: [
        "Catat tag yang sedang aktif di server untuk rollback cepat.",
        "Deploy kecil dan sering lebih aman daripada rilis raksasa.",
        "Uji rollback secara berkala, bukan pertama kali saat insiden.",
      ],
      refs: [GH_SYNTAX, GH_SECRETS],
    },
  ],
  "deploy-observability": [
    {
      definisi:
        "Strategi deploy menentukan bagaimana versi baru menggantikan versi lama: recreate sederhana, rolling bergantian, blue-green dua lingkungan, atau canary sebagian trafik. Pilihan mengikuti kebutuhan downtime dan risiko. Healthcheck adalah bukti versi baru siap menerima trafik.",
      sintaks: {
        lang: "bash",
        code: "IMAGE_TAG=$TAG docker compose pull api\nIMAGE_TAG=$TAG docker compose up -d api\ncurl --fail --retry 10 --retry-delay 3 http://localhost:3000/health",
      },
      tabel: {
        judul: "Strategi deploy",
        kolom: ["Strategi", "Cara", "Cocok untuk"],
        baris: [
          [
            "Recreate",
            "Matikan lama, nyalakan baru",
            "Layanan kecil, downtime singkat diterima.",
          ],
          [
            "Rolling",
            "Ganti instance bergantian",
            "Banyak instance di belakang load balancer.",
          ],
          [
            "Blue-green",
            "Dua lingkungan, alihkan trafik",
            "Rollback seketika, biaya dua kali.",
          ],
          [
            "Canary",
            "Sebagian kecil trafik ke versi baru",
            "Risiko tinggi, pemantauan ketat.",
          ],
          [
            "Feature flag",
            "Kode terdeploy, fitur dimatikan",
            "Memisahkan deploy dari rilis.",
          ],
        ],
      },
      hasil:
        "Versi baru terbukti sehat sebelum dianggap berhasil. Bila healthcheck gagal, deploy dinyatakan gagal dan versi lama dipertahankan atau dikembalikan.",
      contoh: {
        lang: "bash",
        code: "./deploy.sh 9f2c1a4e",
        output: "deploy berhasil: 9f2c1a4e, healthcheck hijau",
      },
      error: [
        [
          "Healthcheck hanya memeriksa proses hidup",
          "Database mati tidak terdeteksi. Periksa dependensi kritis secukupnya.",
        ],
        [
          "Healthcheck terlalu berat",
          "Membebani database tiap beberapa detik. Query paling ringan.",
        ],
        [
          "Deploy dinyatakan sukses tanpa bukti",
          "Tambahkan healthcheck penentu dan kode keluar bukan nol bila gagal.",
        ],
      ],
      catatan: [
        "Endpoint health jangan memerlukan autentikasi, tetapi jangan membocorkan detail internal.",
        "Sertakan versi berjalan di respons health untuk verifikasi deploy.",
        "Latih rollback sampai menjadi prosedur biasa.",
      ],
      refs: [COMPOSE],
    },
    {
      definisi:
        "Deploy container ke server memakai image dari registry dan Docker Compose produksi: restart policy, volume persisten, environment dari berkas aman, dan port aplikasi hanya di localhost di belakang reverse proxy HTTPS.",
      sintaks: {
        lang: "yaml",
        code: "services:\n  api:\n    image: ghcr.io/argiiahm/toko-api:${IMAGE_TAG:?wajib}\n    restart: unless-stopped\n    env_file: [.env]\n    ports: ['127.0.0.1:3000:3000']",
      },
      tabel: {
        judul: "Bagian compose produksi",
        kolom: ["Bagian", "Tugas", "Catatan"],
        baris: [
          ["image bertag", "Artefak persis dari CI", "Bukan build di server."],
          [
            "restart unless-stopped",
            "Bangkit setelah reboot",
            "Kecuali sengaja dimatikan.",
          ],
          [
            "env_file .env",
            "Konfigurasi dan secret",
            "Izin berkas ketat, tidak di repo.",
          ],
          [
            "127.0.0.1 port",
            "Hanya reverse proxy lokal",
            "Publik lewat HTTPS proxy.",
          ],
          ["volume pgdata", "Data persisten", "Dicadangkan berkala."],
          [
            "depends_on healthy",
            "Urutan startup benar",
            "Database siap sebelum API.",
          ],
        ],
      },
      hasil:
        "Server menjalankan tumpukan yang sama persis dengan yang teruji, bangkit sendiri setelah reboot, dan hanya terekspos lewat HTTPS.",
      contoh: {
        lang: "bash",
        code: "IMAGE_TAG=9f2c1a4e docker compose up -d\ndocker compose ps",
        output: "api Up (healthy) 127.0.0.1:3000->3000/tcp",
      },
      error: [
        [
          "Port API terbuka ke internet",
          "Bind ke 127.0.0.1 dan biarkan reverse proxy yang publik.",
        ],
        [
          "Server membangun image sendiri",
          "Hasil bisa beda dari CI. Tarik image registry.",
        ],
        [
          ".env terbaca semua pengguna server",
          "Atur izin 600 dan pemilik pengguna deploy.",
        ],
      ],
      catatan: [
        "Caddy memberi HTTPS otomatis yang sederhana untuk server tunggal.",
        "Perbarui sistem operasi dan Docker secara terjadwal.",
        "Cadangan database diuji pemulihannya, bukan hanya dibuat.",
      ],
      refs: [COMPOSE],
    },
    {
      definisi:
        "Migration saat deploy memakai pola expand-contract agar skema kompatibel dengan kode lama dan baru. Expand menambah struktur baru yang boleh kosong, kode baru memakainya, lalu contract menghapus struktur lama pada rilis berikutnya setelah semua beralih.",
      sintaks: {
        lang: "sql",
        code: "-- expand\nALTER TABLE produk ADD COLUMN kategori TEXT;\n-- rilis berikutnya, contract\nALTER TABLE produk ALTER COLUMN kategori SET NOT NULL;",
      },
      tabel: {
        judul: "Tahap expand-contract",
        kolom: ["Tahap", "Perubahan", "Kompatibilitas"],
        baris: [
          [
            "Expand",
            "Tambah kolom/tabel boleh kosong",
            "Kode lama mengabaikan, kode baru memakai.",
          ],
          ["Isi data", "Backfill bertahap", "Tanpa mengunci tabel lama."],
          [
            "Beralih",
            "Kode membaca dan menulis baru",
            "Dua versi sempat bersamaan dengan aman.",
          ],
          [
            "Contract",
            "Hapus kolom lama, ketatkan constraint",
            "Setelah tidak ada kode lama.",
          ],
          [
            "Cadangan",
            "pg_dump sebelum perubahan besar",
            "Jalan pulang terakhir.",
          ],
        ],
      },
      hasil:
        "Deploy dan rollback aplikasi selalu mungkin karena skema tidak pernah mematahkan versi yang sedang berjalan.",
      contoh: {
        lang: "bash",
        code: 'pg_dump "$DATABASE_URL" > cadangan.sql\nnpx prisma migrate deploy\nIMAGE_TAG=$TAG docker compose up -d api',
        output: "migration expand terpasang, aplikasi baru sehat",
      },
      error: [
        [
          "Menghapus kolom yang masih dipakai kode lama",
          "Pisahkan expand dan contract ke rilis berbeda.",
        ],
        [
          "Backfill satu transaksi raksasa",
          "Mengunci tabel lama. Kerjakan berkelompok kecil.",
        ],
        [
          "Tidak ada cadangan sebelum migration besar",
          "pg_dump dulu dan uji pemulihannya.",
        ],
      ],
      catatan: [
        "Migration diuji dari salinan skema produksi.",
        "Constraint NOT NULL ditambahkan setelah data terisi penuh.",
        "Catat versi skema yang berjalan bersama versi aplikasi.",
      ],
      refs: [COMPOSE],
    },
    {
      definisi:
        "Log terstruktur adalah catatan peristiwa berbentuk data, biasanya JSON satu baris, dengan level, waktu, konteks, dan request id. Ia menggantikan kalimat bebas agar log bisa dicari, difilter, dan dihubungkan antar service.",
      sintaks: {
        lang: "json",
        code: '{"level":"info","requestId":"9f2c1a4e","method":"POST","url":"/pesanan","status":201,"durationMs":42,"msg":"request selesai"}',
      },
      tabel: {
        judul: "Field log yang berguna",
        kolom: ["Field", "Isi", "Catatan"],
        baris: [
          ["level", "debug, info, warn, error", "Diatur environment."],
          ["time", "Waktu ISO dengan zona", "Sinkronkan jam server."],
          [
            "requestId",
            "Pengenal satu request",
            "Menyambung log lintas service.",
          ],
          [
            "method, url, status",
            "Ringkasan HTTP",
            "Satu log per request selesai.",
          ],
          ["durationMs", "Lama proses", "Menemukan endpoint lambat."],
          [
            "msg",
            "Pesan manusia singkat",
            "Detail di field, bukan kalimat panjang.",
          ],
        ],
      },
      hasil:
        "Satu request bisa ditelusuri dari log pertama sampai terakhir, dan pola error bisa dihitung serta dialertkan.",
      contoh: {
        lang: "bash",
        code: "docker compose logs api | grep 9f2c1a4e",
        output:
          "tiga baris log request yang sama dari middleware sampai respons",
      },
      error: [
        [
          "Password dan token terlog",
          "Saring header Authorization dan body auth.",
        ],
        [
          "Log kalimat bebas tanpa field",
          "Sulit difilter. Pakai logger terstruktur.",
        ],
        [
          "Terlalu banyak log debug di produksi",
          "Level info bawaan, debug sementara saat insiden.",
        ],
      ],
      catatan: [
        "Kirim log ke pengumpul terpusat agar bertahan saat container berganti.",
        "Request id dari klien dihormati bila valid.",
        "Log error menyertakan stack di server, pesan ke klien tetap umum.",
      ],
      refs: [OTEL_SIGNALS],
    },
    {
      definisi:
        "Prometheus mengumpulkan metrics deret waktu dengan menarik endpoint /metrics aplikasi. Counter menghitung kejadian yang hanya naik, gauge mengukur nilai saat ini, dan histogram mencatat distribusi latensi dalam bucket.",
      sintaks: {
        lang: "yaml",
        code: "global:\n  scrape_interval: 15s\nscrape_configs:\n  - job_name: toko-api\n    metrics_path: /metrics\n    static_configs:\n      - targets: ['api:3000']",
      },
      tabel: {
        judul: "Jenis metrics Prometheus",
        kolom: ["Jenis", "Perilaku", "Contoh"],
        baris: [
          ["Counter", "Hanya naik, reset saat restart", "http_requests_total"],
          ["Gauge", "Naik dan turun", "Koneksi aktif, panjang antrean"],
          ["Histogram", "Bucket distribusi", "http_request_duration_seconds"],
          [
            "Summary",
            "Kuantil di sisi klien",
            "Jarang dipilih dibanding histogram",
          ],
          [
            "Label",
            "Dimensi pengiris",
            "method, route, status; hindari label ber kardinalitas tinggi",
          ],
        ],
      },
      hasil:
        "Kesehatan aplikasi menjadi deret waktu yang bisa digrafikkan dan dialertkan: laju request, error, dan latensi per route.",
      contoh: {
        lang: "bash",
        code: "curl -s localhost:3000/metrics | head",
        output:
          'http_requests_total{method="GET",route="/produk",status="200"} 1523',
      },
      error: [
        [
          "Label berisi id pengguna",
          "Kardinalitas meledak dan Prometheus berat. Label hanya dimensi terbatas.",
        ],
        [
          "Endpoint metrics terbuka publik",
          "Batasi ke jaringan internal atau autentikasi.",
        ],
        [
          "Counter dibaca sebagai nilai mutlak",
          "Gunakan rate untuk laju per detik.",
        ],
      ],
      catatan: [
        "Nama metrics berakhiran satuan: _seconds, _bytes, _total untuk counter.",
        "Ekspos metrics bisnis penting: pesanan dibuat, pembayaran gagal.",
        "Retensi Prometheus disesuaikan kebutuhan dan disk.",
      ],
      refs: [PROM_OVERVIEW, PROM_QUERY],
    },
    {
      definisi:
        "Grafana memvisualkan metrics menjadi dashboard. Metode RED merangkum layanan dalam Rate, Errors, dan Duration, dihitung dengan PromQL dari counter dan histogram aplikasi.",
      sintaks: {
        lang: "promql",
        code: 'sum(rate(http_requests_total[5m])) by (route)\nsum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m]))\nhistogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))',
      },
      tabel: {
        judul: "Panel RED dan querynya",
        kolom: ["Panel", "Query inti", "Membaca"],
        baris: [
          ["Rate", "rate counter per route", "Seberapa sibuk layanan."],
          [
            "Errors",
            "Rasio 5xx terhadap total",
            "Seberapa rusak bagi pengguna.",
          ],
          [
            "Duration p50/p95/p99",
            "histogram_quantile",
            "Latensi tipikal dan ekor lambat.",
          ],
          ["Saturasi", "CPU, memori, koneksi pool", "Seberapa dekat ke batas."],
          [
            "Antrean",
            "Panjang dan umur pekerjaan",
            "Ketertinggalan pekerjaan latar.",
          ],
        ],
      },
      hasil:
        "Satu dashboard menjawab kesehatan layanan dalam sekali lihat dan menjadi layar pertama saat insiden.",
      contoh: {
        lang: "text",
        code: "Rate 120 req/detik, Errors 0,2 persen, Duration p95 180 ms",
        output: "tiga angka kesehatan toko-api saat ini",
      },
      error: [
        [
          "Dashboard penuh grafik tanpa makna",
          "Mulai RED, tambah hanya yang menjawab pertanyaan nyata.",
        ],
        [
          "Rata-rata latensi menyembunyikan ekor",
          "Tampilkan p95 dan p99, bukan hanya rata-rata.",
        ],
        [
          "Jendela rate terlalu pendek",
          "Grafik berisik. Lima menit titik awal yang baik.",
        ],
      ],
      catatan: [
        "Simpan dashboard sebagai kode agar bisa ditinjau dan dipulihkan.",
        "Tandai deploy di grafik untuk menghubungkan perubahan dan gejala.",
        "Dashboard per layanan dan satu ringkasan keseluruhan.",
      ],
      refs: [GRAFANA, PROM_QUERY],
    },
    {
      definisi:
        "Tracing OpenTelemetry mengikuti satu request sebagai rangkaian span lintas fungsi dan service. Konteks trace diteruskan lewat header traceparent, dan collector menerima, memproses, serta meneruskan trace ke penyimpanan seperti Jaeger atau Tempo.",
      sintaks: {
        lang: "yaml",
        code: "environment:\n  OTEL_SERVICE_NAME: toko-api\n  OTEL_EXPORTER_OTLP_ENDPOINT: http://otel-collector:4318\n  OTEL_TRACES_SAMPLER: parentbased_traceidratio\n  OTEL_TRACES_SAMPLER_ARG: '0.1'",
      },
      tabel: {
        judul: "Konsep tracing",
        kolom: ["Konsep", "Arti", "Catatan"],
        baris: [
          ["Trace", "Perjalanan satu request", "Terdiri dari banyak span."],
          [
            "Span",
            "Satu operasi berbatas waktu",
            "Handler, query, panggilan HTTP.",
          ],
          ["traceparent", "Header konteks W3C", "Menyambung antar service."],
          [
            "Atribut span",
            "Data pencari",
            "route, status, pesanan id; tanpa rahasia.",
          ],
          ["Sampling", "Sebagian trace disimpan", "10 persen awal yang wajar."],
          [
            "Collector",
            "Penerima dan penyalur telemetri",
            "Memisahkan aplikasi dari penyimpanan.",
          ],
        ],
      },
      hasil:
        "Request lambat bisa dibuka dan terlihat langkah mana yang memakan waktu, termasuk query dan panggilan service lain.",
      contoh: {
        lang: "text",
        code: "POST /pesanan 842 ms\n  handler 5 ms\n  query stok 12 ms\n  panggilan pembayaran 810 ms",
        output: "trace menunjukkan pembayaran sebagai sumber kelambatan",
      },
      error: [
        [
          "Semua trace disimpan di trafik tinggi",
          "Biaya dan beban besar. Atur sampling.",
        ],
        [
          "Atribut berisi data pribadi",
          "Hanya pengenal dan kategori, bukan isi sensitif.",
        ],
        [
          "Konteks tidak diteruskan",
          "Header traceparent harus ikut panggilan keluar.",
        ],
      ],
      catatan: [
        "Instrumentasi otomatis HTTP dan database memberi nilai tercepat.",
        "Span manual untuk operasi bisnis penting.",
        "Hubungkan trace id ke log agar dua dunia menyambung.",
      ],
      refs: [OTEL_SIGNALS],
    },
    {
      definisi:
        "Alert Prometheus adalah aturan PromQL yang berbunyi saat kondisi bertahan selama durasi tertentu. Alert yang baik berbasis dampak pengguna, punya severity, dan menautkan runbook berisi langkah pemeriksaan dan mitigasi.",
      sintaks: {
        lang: "yaml",
        code: 'groups:\n  - name: toko-api\n    rules:\n      - alert: RasioErrorTinggi\n        expr: sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m])) > 0.05\n        for: 5m\n        labels: { severity: page }\n        annotations:\n          runbook: https://wiki.contoh.id/runbook/error-tinggi',
      },
      tabel: {
        judul: "Bagian aturan alert",
        kolom: ["Bagian", "Arti", "Panduan"],
        baris: [
          ["expr", "Kondisi PromQL", "Berbasis gejala pengguna."],
          ["for", "Durasi bertahan sebelum bunyi", "Mencegah lonjakan sesaat."],
          [
            "severity page",
            "Bangunkan orang sekarang",
            "Dampak pengguna nyata.",
          ],
          ["severity ticket", "Tangani jam kerja", "Degradasi perlahan."],
          [
            "annotations summary",
            "Penjelasan singkat",
            "Apa yang terjadi dan seberapa parah.",
          ],
          [
            "annotations runbook",
            "Tautan prosedur",
            "Langkah pertama tanpa berpikir dari nol.",
          ],
        ],
      },
      hasil:
        "Tim dibangunkan hanya untuk masalah yang berdampak, lengkap dengan konteks dan prosedur penanganannya.",
      contoh: {
        lang: "text",
        code: "FIRING RasioErrorTinggi severity=page sejak 5 menit, runbook terlampir",
        output: "alert sampai ke kanal on-call dengan konteks",
      },
      error: [
        [
          "Alert untuk setiap CPU naik",
          "Kelelahan alert membuat yang penting diabaikan. Alert pada gejala.",
        ],
        ["Tanpa durasi for", "Lonjakan sesaat membangunkan orang."],
        [
          "Runbook tidak ada atau usang",
          "Tulis dan latih runbook bersama alert-nya.",
        ],
      ],
      catatan: [
        "Uji alert dengan memicu kondisi percobaan.",
        "Tinjau alert yang sering bunyi tanpa tindakan; perbaiki atau hapus.",
        "SLO dan error budget memberi dasar ambang yang masuk akal.",
      ],
      refs: [PROM_QUERY, GRAFANA],
    },
  ],
}
