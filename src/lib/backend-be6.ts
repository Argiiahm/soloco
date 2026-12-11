/* Data jalur Backend Developer Fase BE-DOK-2 bagian course baru:
   CI/CD GitHub Actions, Deploy dan Observability, Microservices dan
   Message Queue, System Design untuk Backend. Tiap course 8 lesson
   plus ujian praktik; seksi Dokumentasi tiap lesson ada di
   backend-docs-be6.ts. Latihan konfigurasi dan desain dicek pola. */
import type { BeCourse } from "./backend-data"

export const CICD_GITHUB_ACTIONS: BeCourse = {
  slug: "cicd-github-actions",
  title: "CI/CD GitHub Actions",
  group: "lanjut",
  level: "Lanjutan",
  desc: "Workflow CI/CD dengan GitHub Actions: trigger, job test Go dan Node, cache, service container PostgreSQL, secret, build dan push image, deploy otomatis yang aman.",
  refs: [
    [
      "GitHub Actions, memahami workflow",
      "https://docs.github.com/en/actions/get-started/understand-github-actions",
    ],
    [
      "GitHub Actions, sintaks workflow",
      "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax",
    ],
  ],
  lessons: [
    {
      title: "Workflow pertama: berkas YAML di .github/workflows",
      intro: [
        "GitHub Actions menjalankan otomatisasi dari berkas YAML di folder .github/workflows. Satu workflow berisi trigger (on), job yang berjalan di runner, dan step berupa action siap pakai atau perintah shell.",
        "Workflow CI paling sederhana: checkout kode, siapkan bahasa, jalankan test. Setiap push membuktikan kode masih sehat tanpa bergantung ingatan manusia.",
      ],
      example: {
        lang: "yaml",
        code: "name: CI\non: [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-go@v5\n        with:\n          go-version: '1.26'\n      - run: go test ./...",
        note: "uses memanggil action, run menjalankan perintah shell di runner.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis workflow CI bernama CI yang berjalan pada push, job test di ubuntu-latest, step checkout v4, setup-go v5 dengan go-version 1.26, lalu go vet ./... dan go test ./...",
        starter: "# .github/workflows/ci.yml\n",
        solution:
          'name: CI\non:\n  push:\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-go@v5\n        with:\n          go-version: "1.26"\n      - run: go vet ./...\n      - run: go test ./...\n',
        checks: [
          { label: "Trigger push", pattern: "on:\\s*\\n\\s+push:" },
          { label: "Runner ubuntu", pattern: "runs-on:\\s*ubuntu-latest" },
          {
            label: "Checkout dan setup-go",
            pattern: "actions/checkout@v4[\\s\\S]*actions/setup-go@v5",
          },
          {
            label: "Vet dan test",
            pattern: "go vet \\./\\.\\.\\.[\\s\\S]*go test \\./\\.\\.\\.",
          },
        ],
        hint: "Strukturnya name, on, jobs, steps. Versi Go ditulis sebagai string agar 1.26 tidak dibaca angka desimal.",
        local:
          "Buat berkas ini di repo proyekmu, push, lalu buka tab Actions dan perhatikan job test berjalan.",
        explain:
          "Workflow pertama ini fondasi semua otomatisasi berikutnya: test yang sama, di mesin bersih, setiap push.",
      },
      points: [
        "Workflow tinggal di .github/workflows",
        "on menentukan trigger, jobs berisi step",
        "uses untuk action, run untuk shell",
      ],
    },
    {
      title: "Trigger: push, pull request, dan jadwal",
      intro: [
        "Trigger menentukan kapan workflow berjalan. Pola sehat: CI pada pull request dan push ke main, deploy hanya dari main atau tag rilis, dan workflow_dispatch untuk menjalankan manual.",
        "Filter branches dan paths mencegah workflow berjalan untuk perubahan yang tidak relevan, misalnya dokumentasi saja.",
      ],
      example: {
        lang: "yaml",
        code: "on:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]\n  workflow_dispatch:\n  schedule:\n    - cron: '0 2 * * *'",
        note: "Cron GitHub Actions memakai UTC. Jam 02.00 UTC adalah 09.00 WIB.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis bagian on untuk workflow yang berjalan pada push ke main, pull_request ke main, dan bisa dijalankan manual dengan workflow_dispatch. Abaikan perubahan berkas Markdown pada push dengan paths-ignore.",
        starter: "# bagian on di sini\n",
        solution:
          'on:\n  push:\n    branches: [main]\n    paths-ignore:\n      - "**/*.md"\n  pull_request:\n    branches: [main]\n  workflow_dispatch:\n',
        checks: [
          {
            label: "Push ke main",
            pattern: "push:\\s*\\n\\s+branches:\\s*\\[main\\]",
          },
          {
            label: "Abaikan Markdown",
            pattern: "paths-ignore:[\\s\\S]*\\*\\*/\\*\\.md",
          },
          {
            label: "Pull request ke main",
            pattern: "pull_request:\\s*\\n\\s+branches:\\s*\\[main\\]",
          },
          { label: "Manual dispatch", pattern: "workflow_dispatch:" },
        ],
        hint: "branches menerima daftar dalam kurung siku. paths-ignore berisi pola glob.",
        local:
          "Tambahkan trigger ini ke workflow CI-mu, buat pull request, dan lihat workflow berjalan pada PR.",
        explain:
          "Trigger yang tepat membuat CI cepat memberi umpan balik dan deploy tidak pernah jalan dari cabang sembarangan.",
      },
      points: [
        "CI di pull request dan push main",
        "Deploy hanya dari main atau tag",
        "workflow_dispatch untuk manual",
      ],
    },
    {
      title: "Job test Go dan Node dengan matrix",
      intro: [
        "Matrix menjalankan job yang sama dalam beberapa variasi, misalnya dua versi Go atau Node. Untuk repo berisi backend Go dan NestJS, job terpisah per bahasa membuat kegagalan mudah dibaca.",
        "Job berjalan paralel secara bawaan. needs membuat job menunggu job lain, misalnya build menunggu test lulus.",
      ],
      example: {
        lang: "yaml",
        code: "jobs:\n  test-go:\n    runs-on: ubuntu-latest\n    strategy:\n      matrix:\n        go: ['1.25', '1.26']\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-go@v5\n        with:\n          go-version: ${{ matrix.go }}\n      - run: go test ./...",
        note: "Dua job test-go berjalan, satu per versi Go di matrix.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis job test-node dengan matrix node versi 20 dan 22 di ubuntu-latest: checkout, setup-node v4 dengan node-version dari matrix dan cache npm, lalu npm ci, npm test, dan npm run build.",
        starter: "jobs:\n  # job test-node di sini\n",
        solution:
          "jobs:\n  test-node:\n    runs-on: ubuntu-latest\n    strategy:\n      matrix:\n        node: [20, 22]\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: ${{ matrix.node }}\n          cache: npm\n      - run: npm ci\n      - run: npm test\n      - run: npm run build\n",
        checks: [
          {
            label: "Matrix node 20 dan 22",
            pattern: "matrix:\\s*\\n\\s+node:\\s*\\[20,\\s*22\\]",
          },
          {
            label: "Setup node dari matrix",
            pattern:
              "actions/setup-node@v4[\\s\\S]*node-version:\\s*\\$\\{\\{\\s*matrix\\.node\\s*\\}\\}",
          },
          { label: "Cache npm", pattern: "cache:\\s*npm" },
          {
            label: "Ci, test, build berurutan",
            pattern: "npm ci[\\s\\S]*npm test[\\s\\S]*npm run build",
          },
        ],
        hint: "Nilai matrix diakses lewat ekspresi matrix.node di dalam kurung kurawal ganda.",
        local:
          "Tambahkan job ini ke workflow proyek NestJS-mu dan perhatikan dua job matrix berjalan paralel.",
        explain:
          "Matrix membuktikan kode jalan di versi bahasa yang didukung, sebelum pengguna menemukannya.",
      },
      points: [
        "Matrix untuk variasi versi",
        "Job paralel, needs untuk urutan",
        "npm ci untuk instalasi persis lockfile",
      ],
    },
    {
      title: "Cache dependensi agar CI cepat",
      intro: [
        "Mengunduh dependensi dari nol di setiap run membuang menit dan kuota. setup-go dan setup-node punya cache bawaan, dan actions/cache menyimpan folder apa pun dengan kunci berdasarkan berkas lock.",
        "Kunci cache yang baik berubah saat dependensi berubah, dan restore-keys memberi jalan pintas sebagian.",
      ],
      example: {
        lang: "yaml",
        code: "- uses: actions/cache@v4\n  with:\n    path: ~/.cache/go-build\n    key: ${{ runner.os }}-go-${{ hashFiles('**/go.sum') }}\n    restore-keys: |\n      ${{ runner.os }}-go-",
        note: "hashFiles membuat kunci berubah tepat saat go.sum berubah.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis step actions/cache v4 untuk cache npm di ~/.npm dengan key berisi runner.os, kata node, dan hashFiles package-lock.json, plus restore-keys awalan yang sama.",
        starter: "steps:\n  # step cache di sini\n",
        solution:
          "steps:\n  - uses: actions/cache@v4\n    with:\n      path: ~/.npm\n      key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}\n      restore-keys: |\n        ${{ runner.os }}-node-\n",
        checks: [
          { label: "Action cache v4", pattern: "actions/cache@v4" },
          { label: "Path cache npm", pattern: "path:\\s*~/.npm" },
          {
            label: "Kunci dari hash lockfile",
            pattern: "key:[\\s\\S]*hashFiles\\('\\*\\*/package-lock\\.json'\\)",
          },
          { label: "Restore keys", pattern: "restore-keys:" },
        ],
        hint: "setup-node dengan cache: npm sebenarnya sudah melakukan ini; actions/cache untuk kebutuhan khusus.",
        local:
          "Jalankan workflow dua kali dan bandingkan durasi step instalasi pada run kedua.",
        explain:
          "CI yang cepat adalah CI yang tidak dilewati orang. Cache adalah kemenangan termudah.",
      },
      points: [
        "Kunci cache dari hash lockfile",
        "restore-keys untuk cache sebagian",
        "Cache bawaan setup action lebih dulu dicoba",
      ],
    },
    {
      title: "Service container PostgreSQL untuk test integrasi",
      intro: [
        "Service container menjalankan PostgreSQL dan Redis di samping job CI, sehingga test integrasi memakai database sungguhan versi yang sama dengan produksi. Healthcheck memastikan database siap sebelum test mulai.",
        "Kredensial di CI adalah nilai sekali pakai untuk runner, bukan secret produksi.",
      ],
      example: {
        lang: "yaml",
        code: "jobs:\n  test:\n    runs-on: ubuntu-latest\n    services:\n      postgres:\n        image: postgres:17-alpine\n        env:\n          POSTGRES_USER: toko\n          POSTGRES_PASSWORD: rahasia-ci\n          POSTGRES_DB: toko_test\n        ports:\n          - 5432:5432\n        options: >-\n          --health-cmd pg_isready\n          --health-interval 5s\n          --health-timeout 3s\n          --health-retries 10",
        note: "Test terhubung ke localhost:5432 karena port diteruskan ke runner.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis job test dengan service postgres image postgres:17-alpine, env user toko password rahasia-ci database toko_test, ports 5432:5432, healthcheck pg_isready, lalu step menjalankan test dengan env TEST_DATABASE_URL menunjuk localhost database toko_test.",
        starter:
          "jobs:\n  test:\n    runs-on: ubuntu-latest\n    # services dan steps di sini\n",
        solution:
          'jobs:\n  test:\n    runs-on: ubuntu-latest\n    services:\n      postgres:\n        image: postgres:17-alpine\n        env:\n          POSTGRES_USER: toko\n          POSTGRES_PASSWORD: rahasia-ci\n          POSTGRES_DB: toko_test\n        ports:\n          - 5432:5432\n        options: >-\n          --health-cmd pg_isready\n          --health-interval 5s\n          --health-timeout 3s\n          --health-retries 10\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-go@v5\n        with:\n          go-version: "1.26"\n      - run: go test ./...\n        env:\n          TEST_DATABASE_URL: postgres://toko:rahasia-ci@localhost:5432/toko_test\n',
        checks: [
          {
            label: "Service postgres",
            pattern:
              "services:\\s*\\n\\s+postgres:[\\s\\S]*image:\\s*postgres:17-alpine",
          },
          { label: "Database test", pattern: "POSTGRES_DB:\\s*toko_test" },
          {
            label: "Healthcheck pg_isready",
            pattern: "--health-cmd pg_isready",
          },
          {
            label: "TEST_DATABASE_URL localhost",
            pattern:
              "TEST_DATABASE_URL:\\s*postgres://toko:rahasia-ci@localhost:5432/toko_test",
          },
        ],
        hint: "options meneruskan flag healthcheck ke docker run service container.",
        local:
          "Pasang service ini di repo yang punya test integrasi dan buktikan test database jalan di CI.",
        explain:
          "Test integrasi di CI menangkap query dan constraint yang mock tidak bisa buktikan.",
      },
      points: [
        "Service container untuk database sungguhan",
        "Healthcheck sebelum test",
        "Kredensial CI sekali pakai",
      ],
    },
    {
      title: "Secret dan environment yang aman",
      intro: [
        "Secret GitHub Actions disimpan terenkripsi di pengaturan repo dan disuntikkan ke step lewat konteks secrets. Nilainya dimasker di log, tetapi tetap tidak boleh dicetak atau dikirim keluar.",
        "Environment GitHub menambahkan gerbang persetujuan dan secret khusus per lingkungan, misalnya production yang butuh reviewer.",
      ],
      example: {
        lang: "yaml",
        code: "jobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - run: ./deploy.sh\n        env:\n          DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}",
        note: "Secret masuk lewat env step, bukan ditulis di berkas workflow.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis job deploy di ubuntu-latest dengan environment production, permissions contents read, step checkout, lalu step run ./deploy.sh dengan env DEPLOY_TOKEN dari secrets dan DATABASE_URL dari secrets.",
        starter: "jobs:\n  # job deploy di sini\n",
        solution:
          "jobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: production\n    permissions:\n      contents: read\n    steps:\n      - uses: actions/checkout@v4\n      - run: ./deploy.sh\n        env:\n          DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}\n          DATABASE_URL: ${{ secrets.DATABASE_URL }}\n",
        checks: [
          {
            label: "Environment production",
            pattern: "environment:\\s*production",
          },
          {
            label: "Permissions minimal",
            pattern: "permissions:\\s*\\n\\s+contents:\\s*read",
          },
          {
            label: "Secret lewat env",
            pattern:
              "DEPLOY_TOKEN:\\s*\\$\\{\\{\\s*secrets\\.DEPLOY_TOKEN\\s*\\}\\}",
          },
          {
            label: "Database URL dari secret",
            pattern:
              "DATABASE_URL:\\s*\\$\\{\\{\\s*secrets\\.DATABASE_URL\\s*\\}\\}",
          },
        ],
        hint: "permissions membatasi token bawaan workflow ke hak minimum yang dibutuhkan.",
        local:
          "Buat environment production di repo latihanmu, tambahkan reviewer, dan lihat job menunggu persetujuan.",
        explain:
          "Secret yang benar tidak pernah ada di kode, dan deploy produksi bisa digerbang persetujuan manusia.",
      },
      points: [
        "Secret dari konteks secrets",
        "Environment untuk gerbang produksi",
        "Permissions hak minimum",
      ],
    },
    {
      title: "Build dan push image ke registry",
      intro: [
        "Setelah test lulus, CI membangun image Docker dan mendorongnya ke GitHub Container Registry dengan tag commit SHA. Image yang sama persis inilah yang nanti di-deploy, bukan build ulang di server.",
        "docker/build-push-action menangani build, cache layer, dan push. Login registry memakai GITHUB_TOKEN bawaan dengan izin packages write.",
      ],
      example: {
        lang: "yaml",
        code: "permissions:\n  contents: read\n  packages: write\nsteps:\n  - uses: actions/checkout@v4\n  - uses: docker/login-action@v3\n    with:\n      registry: ghcr.io\n      username: ${{ github.actor }}\n      password: ${{ secrets.GITHUB_TOKEN }}\n  - uses: docker/build-push-action@v6\n    with:\n      context: .\n      push: true\n      tags: ghcr.io/${{ github.repository }}:${{ github.sha }}",
        note: "Tag SHA membuat setiap image bisa dilacak ke commit persisnya.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis job image yang needs test, permissions contents read dan packages write, step checkout, login ghcr.io dengan GITHUB_TOKEN, lalu build-push dengan push true dan tags ghcr.io repository plus github.sha, cache-from dan cache-to type gha.",
        starter: "jobs:\n  # job image di sini\n",
        solution:
          "jobs:\n  image:\n    needs: test\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read\n      packages: write\n    steps:\n      - uses: actions/checkout@v4\n      - uses: docker/login-action@v3\n        with:\n          registry: ghcr.io\n          username: ${{ github.actor }}\n          password: ${{ secrets.GITHUB_TOKEN }}\n      - uses: docker/build-push-action@v6\n        with:\n          context: .\n          push: true\n          tags: ghcr.io/${{ github.repository }}:${{ github.sha }}\n          cache-from: type=gha\n          cache-to: type=gha,mode=max\n",
        checks: [
          { label: "Menunggu job test", pattern: "needs:\\s*test" },
          { label: "Izin packages write", pattern: "packages:\\s*write" },
          {
            label: "Login GHCR token bawaan",
            pattern: "registry:\\s*ghcr\\.io[\\s\\S]*secrets\\.GITHUB_TOKEN",
          },
          {
            label: "Tag SHA commit",
            pattern:
              "tags:\\s*ghcr\\.io/\\$\\{\\{\\s*github\\.repository\\s*\\}\\}:\\$\\{\\{\\s*github\\.sha\\s*\\}\\}",
          },
          { label: "Cache layer gha", pattern: "cache-from:\\s*type=gha" },
        ],
        hint: "needs memastikan image hanya dibangun dari kode yang testnya lulus.",
        local:
          "Jalankan workflow ini di repo dengan Dockerfile dan periksa paket image muncul di tab Packages.",
        explain:
          "Satu artefak image bertag SHA mengalir dari CI ke deploy. Tidak ada build misterius di server.",
      },
      points: [
        "Image dibangun sekali di CI",
        "Tag commit SHA",
        "Cache layer type gha",
      ],
    },
    {
      title: "Deploy otomatis yang aman: concurrency dan rollback",
      intro: [
        "Job deploy berjalan setelah image terbit, hanya dari main, dengan concurrency group agar dua deploy tidak bertabrakan. Deploy menarik image bertag SHA, menjalankan migration, lalu memeriksa healthcheck sebelum menyatakan berhasil.",
        "Rollback berarti men-deploy tag SHA sebelumnya yang diketahui sehat, bukan mengutak-atik server manual.",
      ],
      example: {
        lang: "yaml",
        code: "concurrency:\n  group: deploy-production\n  cancel-in-progress: false\njobs:\n  deploy:\n    if: github.ref == 'refs/heads/main'\n    needs: image\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - run: ./deploy.sh ${{ github.sha }}",
        note: "cancel-in-progress false membuat deploy antre, bukan saling membatalkan di tengah.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis concurrency group deploy-production cancel-in-progress false, dan job deploy yang if hanya refs/heads/main, needs image, environment production, step menjalankan ssh deploy dengan image tag github.sha dari secret SSH key lewat env, lalu step curl healthcheck https://api.contoh.id/health dengan --fail dan retry.",
        starter: "# concurrency dan job deploy di sini\n",
        solution:
          "concurrency:\n  group: deploy-production\n  cancel-in-progress: false\njobs:\n  deploy:\n    if: github.ref == 'refs/heads/main'\n    needs: image\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - name: Deploy image ke server\n        run: ssh deploy@server.contoh.id \"IMAGE_TAG=${{ github.sha }} ./deploy.sh\"\n        env:\n          SSH_KEY: ${{ secrets.SSH_KEY }}\n      - name: Periksa healthcheck\n        run: curl --fail --retry 10 --retry-delay 3 https://api.contoh.id/health\n",
        checks: [
          {
            label: "Concurrency deploy",
            pattern:
              "concurrency:\\s*\\n\\s+group:\\s*deploy-production\\s*\\n\\s+cancel-in-progress:\\s*false",
          },
          {
            label: "Hanya dari main",
            pattern: "if:\\s*github\\.ref == 'refs/heads/main'",
          },
          {
            label: "Needs image dan environment",
            pattern: "needs:\\s*image[\\s\\S]*environment:\\s*production",
          },
          {
            label: "Deploy tag SHA",
            pattern: "IMAGE_TAG=\\$\\{\\{\\s*github\\.sha\\s*\\}\\}",
          },
          {
            label: "Healthcheck curl fail retry",
            pattern: "curl --fail --retry 10[\\s\\S]*/health",
          },
        ],
        hint: "Deploy yang gagal healthcheck harus membuat workflow merah, bukan diam-diam sukses.",
        local:
          "Rancang skrip deploy.sh proyekmu: pull image tag, compose up, tunggu healthcheck, catat tag aktif untuk rollback.",
        explain:
          "Deploy otomatis yang aman punya gerbang, antrean, bukti sehat, dan jalan pulang yang jelas.",
      },
      points: [
        "Concurrency mencegah deploy bertabrakan",
        "Healthcheck menentukan berhasil",
        "Rollback adalah deploy tag lama",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: workflow CI/CD lengkap",
    intro:
      "Gabungkan trigger, test dengan service PostgreSQL, build image, dan deploy bergerbang dalam satu workflow.",
    kind: "check",
    lang: "yaml",
    prompt:
      "Tulis workflow lengkap bernama CI/CD: trigger push dan pull_request ke main. Job test dengan service postgres:17-alpine database toko_test healthcheck pg_isready, checkout, setup-go 1.26, go test ./... dengan TEST_DATABASE_URL. Job image needs test, hanya bila push ke main (if), login ghcr.io, build-push tag github.sha. Job deploy needs image, environment production, concurrency deploy-production, curl healthcheck --fail.",
    starter: "# workflow CI/CD lengkap di sini\n",
    solution:
      "name: CI/CD\non:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    services:\n      postgres:\n        image: postgres:17-alpine\n        env:\n          POSTGRES_USER: toko\n          POSTGRES_PASSWORD: rahasia-ci\n          POSTGRES_DB: toko_test\n        ports:\n          - 5432:5432\n        options: >-\n          --health-cmd pg_isready\n          --health-interval 5s\n          --health-timeout 3s\n          --health-retries 10\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-go@v5\n        with:\n          go-version: \"1.26\"\n      - run: go test ./...\n        env:\n          TEST_DATABASE_URL: postgres://toko:rahasia-ci@localhost:5432/toko_test\n  image:\n    if: github.event_name == 'push' && github.ref == 'refs/heads/main'\n    needs: test\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read\n      packages: write\n    steps:\n      - uses: actions/checkout@v4\n      - uses: docker/login-action@v3\n        with:\n          registry: ghcr.io\n          username: ${{ github.actor }}\n          password: ${{ secrets.GITHUB_TOKEN }}\n      - uses: docker/build-push-action@v6\n        with:\n          context: .\n          push: true\n          tags: ghcr.io/${{ github.repository }}:${{ github.sha }}\n          cache-from: type=gha\n          cache-to: type=gha,mode=max\n  deploy:\n    needs: image\n    runs-on: ubuntu-latest\n    environment: production\n    concurrency:\n      group: deploy-production\n      cancel-in-progress: false\n    steps:\n      - run: ssh deploy@server.contoh.id \"IMAGE_TAG=${{ github.sha }} ./deploy.sh\"\n        env:\n          SSH_KEY: ${{ secrets.SSH_KEY }}\n      - run: curl --fail --retry 10 --retry-delay 3 https://api.contoh.id/health\n",
    checks: [
      {
        label: "Trigger push dan PR main",
        pattern: "push:[\\s\\S]*branches:\\s*\\[main\\][\\s\\S]*pull_request:",
      },
      {
        label: "Service postgres sehat",
        pattern: "image:\\s*postgres:17-alpine[\\s\\S]*--health-cmd pg_isready",
      },
      {
        label: "Test dengan database test",
        pattern:
          "go test \\./\\.\\.\\.[\\s\\S]*TEST_DATABASE_URL:[\\s\\S]*toko_test",
      },
      {
        label: "Image hanya push main setelah test",
        pattern: "if:[\\s\\S]*refs/heads/main[\\s\\S]*needs:\\s*test",
      },
      {
        label: "Tag image SHA",
        pattern: "tags:\\s*ghcr\\.io/[\\s\\S]*github\\.sha",
      },
      {
        label: "Deploy bergerbang dan healthcheck",
        pattern:
          "environment:\\s*production[\\s\\S]*curl --fail[\\s\\S]*/health",
      },
    ],
    hint: "Tiga job berurutan lewat needs: test, image, deploy. PR hanya menjalankan test.",
    local:
      "Pasang workflow ini di proyek akhirmu dan buktikan satu push main mengalir sampai deploy atau minimal image terbit.",
    explain:
      "Ini pipa pengiriman lengkap: bukti test, artefak bertag, deploy bergerbang dengan healthcheck.",
  },
}

export const DEPLOY_OBSERVABILITY: BeCourse = {
  slug: "deploy-observability",
  title: "Deploy dan Observability",
  group: "lanjut",
  level: "Lanjutan",
  desc: "Deploy container ke server dengan aman, migration saat rilis, log terstruktur, metrics Prometheus, dashboard Grafana, tracing OpenTelemetry, alert dan runbook.",
  refs: [
    [
      "OpenTelemetry, sinyal observability",
      "https://opentelemetry.io/docs/concepts/signals/",
    ],
    [
      "Prometheus, pengantar",
      "https://prometheus.io/docs/introduction/overview/",
    ],
  ],
  lessons: [
    {
      title: "Strategi deploy dan healthcheck yang jujur",
      intro: [
        "Deploy adalah mengganti versi berjalan dengan versi baru tanpa memutus pengguna. Strategi sederhana yang sehat: jalankan versi baru, buktikan sehat lewat endpoint /health, baru alihkan trafik, dan simpan versi lama untuk rollback.",
        "Healthcheck harus jujur: memeriksa proses hidup dan dependensi kritis secukupnya, cepat, dan tidak mengubah data.",
      ],
      example: {
        lang: "ts",
        code: '@Get("health")\nasync health() {\n  await this.prisma.$queryRaw`SELECT 1`;\n  return { status: "ok", versi: process.env.APP_VERSION };\n}',
        note: "Healthcheck memeriksa database dengan query paling ringan dan melaporkan versi berjalan.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt:
          "Tulis skrip deploy sederhana: tarik image dengan tag dari argumen pertama, jalankan docker compose up -d, tunggu curl --fail ke localhost:3000/health sampai 10 kali percobaan, lalu cetak deploy berhasil dengan tag-nya. Bila healthcheck gagal, keluar dengan kode 1.",
        starter:
          "#!/usr/bin/env bash\nset -euo pipefail\n# skrip deploy di sini\n",
        solution:
          '#!/usr/bin/env bash\nset -euo pipefail\nTAG="${1:?tag image wajib diisi}"\nexport IMAGE_TAG="$TAG"\ndocker compose pull api\ndocker compose up -d api\nfor i in $(seq 1 10); do\n  if curl --fail --silent http://localhost:3000/health > /dev/null; then\n    echo "deploy berhasil: $TAG"\n    exit 0\n  fi\n  sleep 3\ndone\necho "healthcheck gagal untuk $TAG" >&2\nexit 1\n',
        checks: [
          { label: "Tag dari argumen", pattern: 'TAG=\\"\\$\\{1:' },
          {
            label: "Pull dan up compose",
            pattern: "docker compose pull api[\\s\\S]*docker compose up -d api",
          },
          {
            label: "Tunggu healthcheck",
            pattern: "curl --fail[\\s\\S]*localhost:3000/health",
          },
          {
            label: "Gagal keluar kode 1",
            pattern: "healthcheck gagal[\\s\\S]*exit 1",
          },
        ],
        hint: "set -euo pipefail membuat skrip berhenti pada error pertama, bukan lanjut membabi buta.",
        local:
          "Pakai skrip ini untuk deploy proyek akhirmu ke server atau VM lokal dan uji dengan tag yang salah.",
        explain:
          "Deploy yang menyatakan berhasil hanya setelah bukti sehat adalah deploy yang bisa dipercaya.",
      },
      points: [
        "Versi baru dibuktikan sehat dulu",
        "Healthcheck cepat dan jujur",
        "Rollback adalah deploy tag lama",
      ],
    },
    {
      title: "Deploy container ke server dengan Compose",
      intro: [
        "Server produksi sederhana menjalankan Docker Compose dengan image dari registry, bukan build di server. Berkas compose produksi memakai image bertag, restart unless-stopped, dan environment dari berkas berizin ketat.",
        "Reverse proxy seperti Caddy atau Nginx mengurus HTTPS dan meneruskan ke container aplikasi yang hanya mendengar di localhost.",
      ],
      example: {
        lang: "yaml",
        code: 'services:\n  api:\n    image: ghcr.io/argiiahm/toko-api:${IMAGE_TAG:?wajib}\n    restart: unless-stopped\n    env_file: .env\n    ports:\n      - "127.0.0.1:3000:3000"\n    depends_on:\n      postgres:\n        condition: service_healthy',
        note: "Port hanya di localhost; publik masuk lewat reverse proxy HTTPS.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis compose produksi: service api image ghcr.io/argiiahm/toko-api dengan tag IMAGE_TAG wajib, restart unless-stopped, env_file .env, ports 127.0.0.1:3000:3000, depends_on postgres service_healthy. Service postgres image postgres:17-alpine restart unless-stopped, volume pgdata, healthcheck pg_isready. Deklarasikan volume pgdata.",
        starter: "services:\n  # compose produksi di sini\n",
        solution:
          'services:\n  api:\n    image: ghcr.io/argiiahm/toko-api:${IMAGE_TAG:?IMAGE_TAG wajib diisi}\n    restart: unless-stopped\n    env_file:\n      - .env\n    ports:\n      - "127.0.0.1:3000:3000"\n    depends_on:\n      postgres:\n        condition: service_healthy\n  postgres:\n    image: postgres:17-alpine\n    restart: unless-stopped\n    environment:\n      POSTGRES_USER: toko\n      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?wajib}\n      POSTGRES_DB: toko\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U toko -d toko"]\n      interval: 5s\n      timeout: 3s\n      retries: 10\nvolumes:\n  pgdata:\n',
        checks: [
          {
            label: "Image bertag wajib",
            pattern: "image:\\s*ghcr\\.io/argiiahm/toko-api:\\$\\{IMAGE_TAG:",
          },
          {
            label: "Restart unless-stopped",
            pattern: "restart:\\s*unless-stopped",
          },
          {
            label: "Port hanya localhost",
            pattern: "127\\.0\\.0\\.1:3000:3000",
          },
          {
            label: "Tunggu postgres sehat",
            pattern: "condition:\\s*service_healthy",
          },
          {
            label: "Volume pgdata",
            pattern:
              "pgdata:/var/lib/postgresql/data[\\s\\S]*volumes:\\s*\\n\\s+pgdata:",
          },
        ],
        hint: "Sintaks ${VAR:?pesan} membuat compose gagal cepat bila variabel belum diatur.",
        local:
          "Jalankan compose ini di VM atau server latihan dan buktikan API hanya terjangkau lewat localhost.",
        explain:
          "Server tidak membangun apa pun; ia menarik artefak yang sudah teruji dan menjalankannya dengan rapi.",
      },
      points: [
        "Image dari registry, bukan build di server",
        "Port aplikasi hanya localhost",
        "Restart policy dan volume persisten",
      ],
    },
    {
      title: "Migration aman saat deploy: expand dan contract",
      intro: [
        "Perubahan skema saat deploy harus kompatibel dengan kode lama dan baru yang sempat berjalan bersamaan. Pola expand-contract: tambah kolom baru yang boleh kosong, deploy kode yang menulis keduanya, isi data lama, baru hapus kolom lama di rilis berikutnya.",
        "Migration dijalankan sebagai langkah deploy tersendiri sebelum trafik beralih, dan selalu ada cadangan database sebelum perubahan besar.",
      ],
      example: {
        lang: "sql",
        code: "-- rilis 1 (expand): tambah kolom baru, boleh kosong\nALTER TABLE produk ADD COLUMN kategori TEXT;\n-- kode baru menulis kategori, kode lama mengabaikannya\n-- rilis 2 (contract): setelah semua terisi\nALTER TABLE produk ALTER COLUMN kategori SET NOT NULL;",
        note: "Tidak ada satu deploy pun yang memaksa kode lama dan skema baru bertabrakan.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt:
          "Tulis urutan deploy bermigration sebagai komentar dan perintah: cadangkan database dengan pg_dump ke berkas bertanggal, jalankan npx prisma migrate deploy, deploy image tag baru dengan docker compose up -d api, lalu curl healthcheck. Tulis juga catatan rollback aplikasi tanpa rollback migration.",
        starter: "# urutan deploy bermigration di sini\n",
        solution:
          '# 1. Cadangkan database sebelum migration\npg_dump "$DATABASE_URL" > "cadangan-$(date +%Y%m%d-%H%M).sql"\n# 2. Jalankan migration yang kompatibel mundur (expand)\nnpx prisma migrate deploy\n# 3. Deploy versi aplikasi baru\nIMAGE_TAG="$TAG" docker compose up -d api\n# 4. Buktikan sehat\ncurl --fail --retry 10 --retry-delay 3 http://localhost:3000/health\n# Rollback: deploy tag aplikasi lama; migration expand tidak perlu dibatalkan\n',
        checks: [
          {
            label: "Cadangan pg_dump bertanggal",
            pattern: "pg_dump[\\s\\S]*cadangan-\\$\\(date",
          },
          { label: "Migration deploy", pattern: "npx prisma migrate deploy" },
          {
            label: "Deploy setelah migration",
            pattern: "migrate deploy[\\s\\S]*docker compose up -d api",
          },
          {
            label: "Healthcheck dan catatan rollback",
            pattern: "curl --fail[\\s\\S]*/health[\\s\\S]*[Rr]ollback",
          },
        ],
        hint: "Migration yang kompatibel mundur membuat rollback aplikasi selalu mungkin.",
        local:
          "Latih pola expand-contract pada satu kolom proyekmu dalam dua rilis berurutan.",
        explain:
          "Deploy aman adalah soal urutan dan kompatibilitas, bukan keberanian.",
      },
      points: [
        "Expand lalu contract",
        "Cadangan sebelum migration besar",
        "Rollback aplikasi tanpa membatalkan skema",
      ],
    },
    {
      title: "Log terstruktur dan request id",
      intro: [
        "Log terstruktur JSON dengan request id membuat satu request bisa ditelusuri dari masuk sampai selesai, lintas service. Level log diatur environment, dan data sensitif tidak pernah ikut tercatat.",
        "Di NestJS, pino lewat nestjs-pino populer; di Go, log/slog bawaan. Keduanya menghasilkan JSON satu baris per peristiwa.",
      ],
      example: {
        lang: "json",
        code: '{"level":"info","time":"2026-12-12T00:20:11+07:00","requestId":"9f2c1a4e","method":"POST","url":"/pesanan","status":201,"durationMs":42,"msg":"request selesai"}',
        note: "Satu baris JSON berisi semua yang dibutuhkan untuk mencari dan memfilter.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt:
          "Tulis middleware request id NestJS: ambil header x-request-id bila ada dan valid, selain itu buat randomUUID, simpan ke request dan header respons, lalu panggil next. Sertakan import yang perlu.",
        starter:
          'import { Injectable, NestMiddleware } from "@nestjs/common";\n// middleware di sini\n',
        solution:
          'import { Injectable, NestMiddleware } from "@nestjs/common";\nimport { randomUUID } from "node:crypto";\nimport { NextFunction, Request, Response } from "express";\n\n@Injectable()\nexport class RequestIdMiddleware implements NestMiddleware {\n  use(req: Request, res: Response, next: NextFunction) {\n    const masuk = req.headers["x-request-id"];\n    const id =\n      typeof masuk === "string" && /^[a-zA-Z0-9-]{8,64}$/.test(masuk)\n        ? masuk\n        : randomUUID();\n    req.headers["x-request-id"] = id;\n    res.setHeader("x-request-id", id);\n    next();\n  }\n}\n',
        checks: [
          { label: "Random UUID", pattern: "randomUUID\\(\\)" },
          {
            label: "Validasi header masuk",
            pattern: "x-request-id[\\s\\S]*test\\(masuk\\)",
          },
          {
            label: "Simpan ke request dan respons",
            pattern:
              'req\\.headers\\["x-request-id"\\] = id[\\s\\S]*res\\.setHeader\\("x-request-id", id\\)',
          },
          { label: "Panggil next", pattern: "next\\(\\);" },
        ],
        hint: "Request id dari klien dihormati bila formatnya wajar, agar penelusuran menyambung.",
        local:
          "Pasang middleware ini dan buktikan header x-request-id muncul di respons dan log.",
        explain:
          "Request id adalah benang merah observability: log, trace, dan laporan pengguna menyambung.",
      },
      points: [
        "JSON satu baris per peristiwa",
        "Request id menyambung penelusuran",
        "Tanpa data sensitif di log",
      ],
    },
    {
      title: "Metrics Prometheus: counter, gauge, histogram",
      intro: [
        "Metrics adalah angka yang diukur terus-menerus: jumlah request, error, dan latensi. Prometheus menarik (scrape) endpoint /metrics aplikasi secara berkala dan menyimpannya sebagai deret waktu.",
        "Tiga jenis utama: counter yang hanya naik, gauge yang naik turun, dan histogram untuk distribusi latensi.",
      ],
      example: {
        lang: "text",
        code: '# HELP http_requests_total Total request HTTP\n# TYPE http_requests_total counter\nhttp_requests_total{method="GET",route="/produk",status="200"} 1523\n# TYPE http_request_duration_seconds histogram\nhttp_request_duration_seconds_bucket{le="0.1"} 1400\nhttp_request_duration_seconds_bucket{le="0.5"} 1510\nhttp_request_duration_seconds_bucket{le="+Inf"} 1523',
        note: "Label method, route, dan status membuat metrics bisa diiris per endpoint.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis konfigurasi Prometheus: global scrape_interval 15s, job toko-api men-scrape target api:3000 path /metrics, dan job postgres-exporter target postgres-exporter:9187.",
        starter: "# prometheus.yml di sini\n",
        solution:
          'global:\n  scrape_interval: 15s\nscrape_configs:\n  - job_name: toko-api\n    metrics_path: /metrics\n    static_configs:\n      - targets: ["api:3000"]\n  - job_name: postgres-exporter\n    static_configs:\n      - targets: ["postgres-exporter:9187"]\n',
        checks: [
          { label: "Interval scrape", pattern: "scrape_interval:\\s*15s" },
          {
            label: "Job api path metrics",
            pattern:
              "job_name:\\s*toko-api[\\s\\S]*metrics_path:\\s*/metrics[\\s\\S]*api:3000",
          },
          {
            label: "Job postgres exporter",
            pattern:
              "job_name:\\s*postgres-exporter[\\s\\S]*postgres-exporter:9187",
          },
        ],
        hint: "Target memakai nama service Compose karena Prometheus berjalan di jaringan yang sama.",
        local:
          "Tambahkan Prometheus ke compose lokalmu dan buka halaman targets untuk melihat job UP.",
        explain:
          "Metrics mengubah pertanyaan apakah sistem sehat menjadi grafik yang bisa dijawab.",
      },
      points: [
        "Counter, gauge, histogram",
        "Prometheus menarik /metrics",
        "Label untuk mengiris per route",
      ],
    },
    {
      title: "Dashboard Grafana dan metode RED",
      intro: [
        "Grafana memvisualkan metrics Prometheus menjadi dashboard. Metode RED merangkum kesehatan layanan dalam tiga grafik: Rate (request per detik), Errors (tingkat error), Duration (latensi persentil).",
        "Query PromQL menghitung ketiganya dari counter dan histogram yang sudah diekspos aplikasi.",
      ],
      example: {
        lang: "promql",
        code: '# Rate: request per detik\nsum(rate(http_requests_total[5m]))\n# Errors: rasio status 5xx\nsum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m]))\n# Duration: latensi p95\nhistogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))',
        note: "Tiga query ini adalah dashboard kesehatan minimum setiap API.",
      },
      exercise: {
        kind: "check",
        lang: "promql",
        prompt:
          "Tulis tiga query PromQL berlabel komentar: rate request per detik per route, rasio error 5xx, dan latensi p95 dari histogram http_request_duration_seconds_bucket. Semua memakai jendela 5m.",
        starter: "# query RED di sini\n",
        solution:
          '# Rate per route\nsum(rate(http_requests_total[5m])) by (route)\n# Rasio error 5xx\nsum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m]))\n# Latensi p95\nhistogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))\n',
        checks: [
          {
            label: "Rate per route",
            pattern:
              "sum\\(rate\\(http_requests_total\\[5m\\]\\)\\) by \\(route\\)",
          },
          {
            label: "Rasio error 5xx",
            pattern: 'status=~"5\\.\\."[\\s\\S]*/ sum\\(rate',
          },
          {
            label: "P95 histogram quantile",
            pattern:
              "histogram_quantile\\(0\\.95,[\\s\\S]*http_request_duration_seconds_bucket\\[5m\\]",
          },
        ],
        hint: "rate mengubah counter menjadi per detik; histogram_quantile membaca bucket menjadi persentil.",
        local:
          "Buat dashboard Grafana dengan tiga panel RED ini untuk API proyekmu.",
        explain:
          "RED menjawab tiga pertanyaan pertama saat insiden: seberapa sibuk, seberapa rusak, seberapa lambat.",
      },
      points: [
        "Rate, Errors, Duration",
        "PromQL rate dan histogram_quantile",
        "Dashboard minimum tiap API",
      ],
    },
    {
      title: "Tracing OpenTelemetry: mengikuti request lintas service",
      intro: [
        "Trace mengikuti satu request melewati banyak langkah dan service sebagai rangkaian span: handler, query database, panggilan HTTP keluar. OpenTelemetry adalah standar instrumentasinya, dan konteks trace diteruskan lewat header traceparent.",
        "Instrumentasi otomatis menangkap HTTP dan database; span manual ditambah untuk logika bisnis penting.",
      ],
      example: {
        lang: "ts",
        code: 'const span = tracer.startSpan("buat-pesanan");\ntry {\n  span.setAttribute("pesanan.total", total);\n  return await this.simpanPesanan(dto);\n} catch (error) {\n  span.recordException(error as Error);\n  throw error;\n} finally {\n  span.end();\n}',
        note: "Span manual menandai operasi bisnis; atributnya membantu mencari trace yang relevan.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis konfigurasi environment OpenTelemetry untuk service api di compose: OTEL_SERVICE_NAME toko-api, OTEL_EXPORTER_OTLP_ENDPOINT http://otel-collector:4318, OTEL_TRACES_SAMPLER parentbased_traceidratio, OTEL_TRACES_SAMPLER_ARG 0.1. Sertakan service otel-collector image otel/opentelemetry-collector-contrib dengan port 4318.",
        starter:
          "services:\n  api:\n    image: toko-api\n    # environment OTEL di sini\n",
        solution:
          'services:\n  api:\n    image: toko-api\n    environment:\n      OTEL_SERVICE_NAME: toko-api\n      OTEL_EXPORTER_OTLP_ENDPOINT: http://otel-collector:4318\n      OTEL_TRACES_SAMPLER: parentbased_traceidratio\n      OTEL_TRACES_SAMPLER_ARG: "0.1"\n  otel-collector:\n    image: otel/opentelemetry-collector-contrib:latest\n    ports:\n      - "4318:4318"\n',
        checks: [
          {
            label: "Nama service OTEL",
            pattern: "OTEL_SERVICE_NAME:\\s*toko-api",
          },
          {
            label: "Endpoint collector",
            pattern:
              "OTEL_EXPORTER_OTLP_ENDPOINT:\\s*http://otel-collector:4318",
          },
          {
            label: "Sampling sepuluh persen",
            pattern: 'OTEL_TRACES_SAMPLER_ARG:\\s*"0\\.1"',
          },
          {
            label: "Service collector",
            pattern: "otel-collector:[\\s\\S]*opentelemetry-collector-contrib",
          },
        ],
        hint: "Sampling 10 persen menjaga biaya trace tetap masuk akal di trafik tinggi.",
        local:
          "Jalankan collector lokal dan kirim satu request; cari trace-nya berdasarkan request id.",
        explain:
          "Trace menunjukkan di langkah mana waktu request habis, sesuatu yang log dan metrics tidak bisa tunjukkan.",
      },
      points: [
        "Span merangkai perjalanan request",
        "Konteks lewat header traceparent",
        "Sampling mengendalikan biaya",
      ],
    },
    {
      title: "Alert yang berguna dan runbook",
      intro: [
        "Alert yang baik berbunyi saat pengguna terdampak, bukan setiap angka bergerak: rasio error 5xx tinggi, latensi p95 melewati ambang, atau healthcheck gagal. Setiap alert menautkan runbook berisi langkah pemeriksaan pertama.",
        "Alert tanpa runbook hanya memindahkan kebingungan ke orang yang dibangunkan.",
      ],
      example: {
        lang: "yaml",
        code: 'groups:\n  - name: toko-api\n    rules:\n      - alert: RasioErrorTinggi\n        expr: sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m])) > 0.05\n        for: 5m\n        labels:\n          severity: page\n        annotations:\n          summary: Rasio error 5xx di atas 5 persen selama 5 menit\n          runbook: https://wiki.contoh.id/runbook/error-tinggi',
        note: "for 5m mencegah alert berbunyi karena lonjakan sesaat.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis aturan alert Prometheus LatensiP95Tinggi: expr histogram_quantile 0.95 dari http_request_duration_seconds_bucket jendela 5m lebih besar 1 detik, for 10m, severity ticket, annotations summary dan runbook. Tambahkan alert ApiTidakTerjangkau memakai up job toko-api sama dengan 0, for 2m, severity page.",
        starter:
          "groups:\n  - name: toko-api\n    rules:\n      # aturan alert di sini\n",
        solution:
          'groups:\n  - name: toko-api\n    rules:\n      - alert: LatensiP95Tinggi\n        expr: histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le)) > 1\n        for: 10m\n        labels:\n          severity: ticket\n        annotations:\n          summary: Latensi p95 di atas 1 detik selama 10 menit\n          runbook: https://wiki.contoh.id/runbook/latensi-tinggi\n      - alert: ApiTidakTerjangkau\n        expr: up{job="toko-api"} == 0\n        for: 2m\n        labels:\n          severity: page\n        annotations:\n          summary: API tidak bisa di-scrape Prometheus\n          runbook: https://wiki.contoh.id/runbook/api-mati\n',
        checks: [
          {
            label: "Alert latensi p95",
            pattern:
              "alert:\\s*LatensiP95Tinggi[\\s\\S]*histogram_quantile\\(0\\.95[\\s\\S]*> 1",
          },
          {
            label: "Durasi dan severity ticket",
            pattern: "for:\\s*10m[\\s\\S]*severity:\\s*ticket",
          },
          {
            label: "Alert api mati",
            pattern:
              'alert:\\s*ApiTidakTerjangkau[\\s\\S]*up\\{job="toko-api"\\} == 0',
          },
          { label: "Runbook tertaut", pattern: "runbook:\\s*https://" },
        ],
        hint: "Severity page untuk yang membangunkan orang, ticket untuk yang menunggu jam kerja.",
        local:
          "Tulis runbook satu halaman untuk alert pertamamu: gejala, pemeriksaan, mitigasi, eskalasi.",
        explain:
          "Alert berbasis dampak pengguna plus runbook mengubah insiden menjadi prosedur, bukan kepanikan.",
      },
      points: [
        "Alert saat pengguna terdampak",
        "for mencegah bunyi sesaat",
        "Setiap alert punya runbook",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: tumpukan deploy dan observability",
    intro:
      "Susun compose produksi berisi API, PostgreSQL, Prometheus, dan Grafana, lengkap dengan healthcheck dan aturan alert error.",
    kind: "check",
    lang: "yaml",
    prompt:
      "Tulis compose dengan service api (image ghcr.io/argiiahm/toko-api tag IMAGE_TAG, restart unless-stopped, port 127.0.0.1:3000:3000, environment OTEL_SERVICE_NAME toko-api, depends_on postgres service_healthy), postgres:17-alpine dengan volume pgdata dan healthcheck pg_isready, prometheus image prom/prometheus dengan volume konfigurasi ./prometheus.yml ke /etc/prometheus/prometheus.yml dan port 127.0.0.1:9090:9090, grafana image grafana/grafana port 127.0.0.1:3001:3000 volume grafana-data. Deklarasikan volumes pgdata dan grafana-data.",
    starter: "services:\n  # tumpukan lengkap di sini\n",
    solution:
      'services:\n  api:\n    image: ghcr.io/argiiahm/toko-api:${IMAGE_TAG:?IMAGE_TAG wajib diisi}\n    restart: unless-stopped\n    ports:\n      - "127.0.0.1:3000:3000"\n    environment:\n      OTEL_SERVICE_NAME: toko-api\n      DATABASE_URL: postgres://toko:${POSTGRES_PASSWORD}@postgres:5432/toko\n    depends_on:\n      postgres:\n        condition: service_healthy\n  postgres:\n    image: postgres:17-alpine\n    restart: unless-stopped\n    environment:\n      POSTGRES_USER: toko\n      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?wajib}\n      POSTGRES_DB: toko\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U toko -d toko"]\n      interval: 5s\n      timeout: 3s\n      retries: 10\n  prometheus:\n    image: prom/prometheus:latest\n    restart: unless-stopped\n    ports:\n      - "127.0.0.1:9090:9090"\n    volumes:\n      - ./prometheus.yml:/etc/prometheus/prometheus.yml:ro\n  grafana:\n    image: grafana/grafana:latest\n    restart: unless-stopped\n    ports:\n      - "127.0.0.1:3001:3000"\n    volumes:\n      - grafana-data:/var/lib/grafana\nvolumes:\n  pgdata:\n  grafana-data:\n',
    checks: [
      {
        label: "API bertag dan localhost",
        pattern: "toko-api:\\$\\{IMAGE_TAG:[\\s\\S]*127\\.0\\.0\\.1:3000:3000",
      },
      {
        label: "Postgres sehat bervolume",
        pattern:
          "postgres:17-alpine[\\s\\S]*pgdata:/var/lib/postgresql/data[\\s\\S]*pg_isready",
      },
      {
        label: "Prometheus dengan konfigurasi",
        pattern:
          "prom/prometheus[\\s\\S]*prometheus\\.yml:/etc/prometheus/prometheus\\.yml",
      },
      {
        label: "Grafana bervolume",
        pattern: "grafana/grafana[\\s\\S]*grafana-data:/var/lib/grafana",
      },
      {
        label: "Volumes terdeklarasi",
        pattern: "volumes:\\s*\\n\\s+pgdata:\\s*\\n\\s+grafana-data:",
      },
    ],
    hint: "Semua port hanya di localhost; publik masuk lewat reverse proxy HTTPS.",
    local:
      "Jalankan tumpukan ini lokal, buat dashboard RED, dan picu satu alert percobaan.",
    explain:
      "Kamu baru menyusun fondasi operasi produksi: deploy rapi, metrics, dashboard, dan data persisten.",
  },
}

export const MICROSERVICES_QUEUE: BeCourse = {
  slug: "microservices-queue",
  title: "Microservices dan Message Queue",
  group: "lanjut",
  level: "Ahli",
  desc: "Kapan memecah monolith, batas service dan data, komunikasi sinkron dan asinkron, RabbitMQ, ack dan DLQ, Kafka, outbox, saga, dan API gateway.",
  refs: [
    [
      "RabbitMQ, konsep AMQP",
      "https://www.rabbitmq.com/tutorials/amqp-concepts",
    ],
    ["Apache Kafka, dokumentasi", "https://kafka.apache.org/documentation/"],
  ],
  lessons: [
    {
      title: "Monolith dulu: kapan microservices masuk akal",
      intro: [
        "Monolith modular adalah titik awal yang benar untuk hampir semua produk. Microservices membayar biaya jaringan, deploy terpisah, dan konsistensi terdistribusi untuk mendapatkan skala tim dan skala beban yang mandiri.",
        "Pecah service saat ada bukti: tim saling menginjak, satu bagian butuh skala jauh berbeda, atau kebutuhan rilis yang benar-benar terpisah.",
      ],
      example: {
        lang: "text",
        code: "Monolith modular:\n  satu deploy, module auth/produk/pesanan berbatas jelas\nMicroservices:\n  service auth, katalog, pesanan, notifikasi\n  tiap service: repo, deploy, database sendiri",
        note: "Batas module yang bersih di monolith adalah calon batas service di masa depan.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis keputusan arsitektur untuk toko online tim 3 orang, 500 pesanan per hari, satu database PostgreSQL: pilihan arsitektur, tiga alasan, dan dua pemicu yang akan membuatmu mempertimbangkan memecah service. Format baris berlabel Keputusan:, Alasan:, Pemicu pecah:.",
        starter: "# keputusan arsitektur di sini\n",
        solution:
          "Keputusan: monolith modular satu deploy dengan module auth, katalog, pesanan, notifikasi berbatas jelas.\nAlasan: tim kecil 3 orang, beban 500 pesanan per hari mudah ditangani satu instance, transaksi pesanan dan stok tetap sederhana dalam satu database.\nAlasan: deploy dan debug satu tempat, tanpa biaya jaringan dan konsistensi terdistribusi.\nPemicu pecah: tim tumbuh menjadi beberapa tim yang saling menunggu rilis, atau notifikasi dan laporan membebani proses utama.\nPemicu pecah: satu bagian butuh skala jauh berbeda, misalnya katalog dibaca 100 kali lebih sering daripada pesanan.\n",
        checks: [
          {
            label: "Keputusan monolith modular",
            pattern: "Keputusan:[\\s\\S]*monolith modular",
          },
          { label: "Alasan tim dan beban", pattern: "Alasan:[\\s\\S]*tim" },
          { label: "Pemicu pecah tim", pattern: "Pemicu pecah:[\\s\\S]*tim" },
          {
            label: "Pemicu pecah skala",
            pattern: "Pemicu pecah:[\\s\\S]*skala",
          },
        ],
        hint: "Keputusan arsitektur yang baik menyebut pemicu untuk meninjaunya kembali.",
        local:
          "Tulis keputusan serupa untuk proyek akhirmu dan simpan di README sebagai catatan arsitektur.",
        explain:
          "Microservices adalah alat skala organisasi dan beban, bukan syarat terlihat senior.",
      },
      points: [
        "Monolith modular titik awal",
        "Pecah berdasarkan bukti",
        "Biaya terdistribusi itu nyata",
      ],
    },
    {
      title: "Batas service dan kepemilikan data",
      intro: [
        "Service dipecah mengikuti kemampuan bisnis, bukan lapisan teknis: katalog, pesanan, pembayaran, notifikasi. Tiap service memiliki datanya sendiri; service lain tidak membaca tabelnya langsung, melainkan lewat API atau event.",
        "Berbagi database antar service menghapus kemandirian yang menjadi alasan memecah.",
      ],
      example: {
        lang: "text",
        code: "Service katalog  -> database katalog (produk, kategori)\nService pesanan  -> database pesanan (pesanan, item)\nService notifikasi -> tanpa database bisnis, menerima event\nAturan: tidak ada query lintas database service lain",
        note: "Harga produk disalin ke item pesanan saat transaksi, bukan di-join lintas service.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis pembagian service toko: katalog, pesanan, pembayaran, notifikasi. Untuk tiap service sebut data yang dimiliki dan cara service lain mengaksesnya (API atau event). Sertakan aturan tidak ada query lintas database.",
        starter: "# pembagian service di sini\n",
        solution:
          "Katalog: memiliki produk dan kategori; pesanan membaca harga lewat API katalog saat membuat pesanan.\nPesanan: memiliki pesanan dan item dengan harga satuan tersalin; menerbitkan event pesanan.dibuat.\nPembayaran: memiliki transaksi pembayaran; menerima perintah dari pesanan lewat API dan menerbitkan event pembayaran.berhasil.\nNotifikasi: tidak memiliki data bisnis; mendengarkan event pesanan.dibuat dan pembayaran.berhasil untuk mengirim email.\nAturan: tidak ada query lintas database; akses hanya lewat API atau event.\n",
        checks: [
          {
            label: "Katalog memiliki produk",
            pattern: "Katalog:[\\s\\S]*produk",
          },
          {
            label: "Pesanan menerbitkan event",
            pattern: "Pesanan:[\\s\\S]*event pesanan\\.dibuat",
          },
          {
            label: "Notifikasi mendengarkan event",
            pattern: "Notifikasi:[\\s\\S]*event",
          },
          {
            label: "Aturan tanpa query lintas",
            pattern: "tidak ada query lintas database",
          },
        ],
        hint: "Data yang dibutuhkan lintas service disalin sebagai fakta saat kejadian, atau diminta lewat API.",
        local:
          "Gambar batas module proyekmu dan tandai data milik tiap module.",
        explain:
          "Kepemilikan data yang jelas adalah yang membuat service benar-benar mandiri.",
      },
      points: [
        "Pecah per kemampuan bisnis",
        "Tiap service memiliki datanya",
        "Akses lewat API atau event",
      ],
    },
    {
      title: "Komunikasi sinkron: HTTP, timeout, dan retry",
      intro: [
        "Panggilan sinkron antar service memakai HTTP atau gRPC dan menunggu jawaban. Setiap panggilan wajib punya timeout, retry terbatas dengan backoff untuk kegagalan sementara, dan circuit breaker agar service yang mati tidak menyeret pemanggilnya.",
        "Retry hanya aman untuk operasi idempoten atau yang membawa idempotency key.",
      ],
      example: {
        lang: "ts",
        code: 'const respons = await fetch(`${KATALOG_URL}/produk/${id}`, {\n  signal: AbortSignal.timeout(2000),\n  headers: { "x-request-id": requestId },\n});\nif (!respons.ok) throw new Error(`katalog menjawab ${respons.status}`);',
        note: "Timeout 2 detik dan request id diteruskan agar penelusuran menyambung.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt:
          "Tulis function ambilProduk(id, requestId) yang memanggil fetch ke KATALOG_URL/produk/id dengan AbortSignal.timeout 2000 dan header x-request-id, mencoba ulang maksimal 3 kali dengan jeda backoff 200ms kali percobaan hanya untuk error jaringan atau status 5xx, dan melempar error bila tetap gagal. Status 4xx langsung dilempar tanpa retry.",
        starter:
          "const KATALOG_URL = process.env.KATALOG_URL;\n// function ambilProduk di sini\n",
        solution:
          'const KATALOG_URL = process.env.KATALOG_URL;\n\nasync function ambilProduk(id: number, requestId: string) {\n  let errorTerakhir: Error = new Error("tidak diketahui");\n  for (let percobaan = 1; percobaan <= 3; percobaan++) {\n    try {\n      const respons = await fetch(`${KATALOG_URL}/produk/${id}`, {\n        signal: AbortSignal.timeout(2000),\n        headers: { "x-request-id": requestId },\n      });\n      if (respons.ok) return respons.json();\n      if (respons.status < 500) {\n        throw new Error(`katalog menjawab ${respons.status}`);\n      }\n      errorTerakhir = new Error(`katalog menjawab ${respons.status}`);\n    } catch (error) {\n      if (error instanceof Error && /menjawab 4/.test(error.message)) throw error;\n      errorTerakhir = error as Error;\n    }\n    if (percobaan < 3) {\n      await new Promise((r) => setTimeout(r, 200 * percobaan));\n    }\n  }\n  throw errorTerakhir;\n}\n',
        checks: [
          {
            label: "Timeout dua detik",
            pattern: "AbortSignal\\.timeout\\(2000\\)",
          },
          {
            label: "Request id diteruskan",
            pattern: "x-request-id.*requestId",
          },
          { label: "Retry maksimal tiga", pattern: "percobaan <= 3" },
          { label: "Backoff bertambah", pattern: "200 \\* percobaan" },
          { label: "4xx tanpa retry", pattern: "status < 500" },
        ],
        hint: "Bedakan kegagalan sementara (jaringan, 5xx) dari kegagalan permanen (4xx).",
        local:
          "Uji function ini melawan server katalog lokal yang kamu matikan di tengah panggilan.",
        explain:
          "Timeout, retry terbatas, dan backoff adalah sopan santun dasar antar service.",
      },
      points: [
        "Setiap panggilan punya timeout",
        "Retry hanya kegagalan sementara",
        "Request id diteruskan",
      ],
    },
    {
      title: "Komunikasi asinkron: event dan antrean RabbitMQ",
      intro: [
        "Komunikasi asinkron memisahkan pengirim dan penerima lewat broker pesan. Di RabbitMQ, publisher mengirim ke exchange, binding mengarahkan ke queue berdasarkan routing key, dan consumer mengambil dari queue.",
        "Event menyatakan fakta yang sudah terjadi, misalnya pesanan.dibuat, dan banyak consumer boleh mendengarkannya.",
      ],
      example: {
        lang: "ts",
        code: '// publisher\nchannel.publish("toko", "pesanan.dibuat", Buffer.from(JSON.stringify({\n  pesananId: 100, penggunaId: 7, total: 170000,\n})), { persistent: true });\n\n// consumer\nawait channel.assertQueue("notifikasi.pesanan", { durable: true });\nawait channel.bindQueue("notifikasi.pesanan", "toko", "pesanan.dibuat");\nchannel.consume("notifikasi.pesanan", async (msg) => {\n  if (!msg) return;\n  const event = JSON.parse(msg.content.toString());\n  await kirimEmailPesanan(event);\n  channel.ack(msg);\n});',
        note: "Exchange topic toko mengarahkan routing key pesanan.dibuat ke queue notifikasi.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt:
          "Tulis publisher dan consumer RabbitMQ: exchange topic bernama toko durable, publish event pembayaran.berhasil berisi pesananId dan total dengan persistent true, consumer queue statistik.pembayaran durable terikat routing key pembayaran.berhasil, memproses lalu ack.",
        starter: "// publisher dan consumer di sini\n",
        solution:
          'await channel.assertExchange("toko", "topic", { durable: true });\nchannel.publish(\n  "toko",\n  "pembayaran.berhasil",\n  Buffer.from(JSON.stringify({ pesananId: 100, total: 170000 })),\n  { persistent: true },\n);\n\nawait channel.assertQueue("statistik.pembayaran", { durable: true });\nawait channel.bindQueue("statistik.pembayaran", "toko", "pembayaran.berhasil");\nchannel.consume("statistik.pembayaran", async (msg) => {\n  if (!msg) return;\n  const event = JSON.parse(msg.content.toString());\n  await catatPembayaran(event);\n  channel.ack(msg);\n});\n',
        checks: [
          {
            label: "Exchange topic durable",
            pattern:
              'assertExchange\\("toko", "topic", \\{ durable: true \\}\\)',
          },
          {
            label: "Publish persistent",
            pattern:
              "publish\\([\\s\\S]*pembayaran\\.berhasil[\\s\\S]*persistent: true",
          },
          {
            label: "Queue durable terikat",
            pattern:
              'assertQueue\\("statistik\\.pembayaran", \\{ durable: true \\}\\)[\\s\\S]*bindQueue',
          },
          {
            label: "Ack setelah proses",
            pattern:
              "catatPembayaran\\(event\\);\\s*\\n\\s*channel\\.ack\\(msg\\)",
          },
        ],
        hint: "Durable queue dan persistent message membuat pesan bertahan dari restart broker.",
        local:
          "Jalankan RabbitMQ lewat Docker dan buktikan event mengalir dari publisher ke consumer.",
        explain:
          "Event memisahkan waktu dan kegagalan: pesanan tetap tercipta walau notifikasi sedang mati.",
      },
      points: [
        "Exchange mengarahkan, queue menampung",
        "Event adalah fakta yang sudah terjadi",
        "Durable dan persistent untuk ketahanan",
      ],
    },
    {
      title: "Ack, retry, DLQ, dan consumer idempoten",
      intro: [
        "Consumer mengakui pesan dengan ack hanya setelah selesai memproses. Kegagalan sementara di-nack untuk dicoba ulang terbatas, dan pesan yang terus gagal dipindah ke dead letter queue untuk ditinjau manusia.",
        "Karena pengiriman bisa berulang, consumer wajib idempoten: memproses event yang sama dua kali menghasilkan keadaan yang sama.",
      ],
      example: {
        lang: "ts",
        code: 'channel.consume("notifikasi.pesanan", async (msg) => {\n  if (!msg) return;\n  const event = JSON.parse(msg.content.toString());\n  try {\n    const sudah = await prisma.eventTerproses.findUnique({\n      where: { id: event.id },\n    });\n    if (!sudah) {\n      await kirimEmailPesanan(event);\n      await prisma.eventTerproses.create({ data: { id: event.id } });\n    }\n    channel.ack(msg);\n  } catch {\n    channel.nack(msg, false, false); // ke DLQ lewat dead letter exchange\n  }\n});',
        note: "Tabel event terproses membuat pengiriman ulang tidak mengirim email dua kali.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt:
          "Tulis deklarasi queue pekerjaan.email durable dengan deadLetterExchange toko.dlx dan deadLetterRoutingKey pekerjaan.gagal, queue pekerjaan.gagal durable terikat ke exchange toko.dlx, dan consumer yang ack setelah kirimEmail berhasil dan nack tanpa requeue bila gagal.",
        starter: "// deklarasi queue, DLQ, dan consumer di sini\n",
        solution:
          'await channel.assertExchange("toko.dlx", "direct", { durable: true });\nawait channel.assertQueue("pekerjaan.gagal", { durable: true });\nawait channel.bindQueue("pekerjaan.gagal", "toko.dlx", "pekerjaan.gagal");\nawait channel.assertQueue("pekerjaan.email", {\n  durable: true,\n  deadLetterExchange: "toko.dlx",\n  deadLetterRoutingKey: "pekerjaan.gagal",\n});\nchannel.consume("pekerjaan.email", async (msg) => {\n  if (!msg) return;\n  try {\n    const pekerjaan = JSON.parse(msg.content.toString());\n    await kirimEmail(pekerjaan);\n    channel.ack(msg);\n  } catch {\n    channel.nack(msg, false, false);\n  }\n});\n',
        checks: [
          {
            label: "Dead letter exchange",
            pattern: 'deadLetterExchange:\\s*"toko\\.dlx"',
          },
          {
            label: "Queue gagal terikat",
            pattern:
              'assertQueue\\("pekerjaan\\.gagal"[\\s\\S]*bindQueue\\("pekerjaan\\.gagal", "toko\\.dlx"',
          },
          {
            label: "Ack setelah berhasil",
            pattern: "kirimEmail\\(pekerjaan\\);\\s*\\n\\s*channel\\.ack",
          },
          {
            label: "Nack tanpa requeue",
            pattern: "channel\\.nack\\(msg, false, false\\)",
          },
        ],
        hint: "Nack tanpa requeue mengirim pesan ke dead letter exchange, bukan memutarnya selamanya.",
        local:
          "Picu kegagalan consumer dan periksa pesan mendarat di queue gagal untuk ditinjau.",
        explain:
          "Ack yang jujur, DLQ, dan idempotensi mengubah antrean dari kotak hitam menjadi sistem yang bisa dioperasikan.",
      },
      points: [
        "Ack hanya setelah selesai",
        "DLQ untuk pesan beracun",
        "Consumer wajib idempoten",
      ],
    },
    {
      title: "Kafka: log terdistribusi dan consumer group",
      intro: [
        "Kafka menyimpan event sebagai log berurutan dalam topic yang terbagi partition. Consumer group membagi partition antar anggota untuk paralelisme, dan offset mencatat posisi baca tiap group, sehingga event bisa diputar ulang.",
        "Kafka cocok untuk aliran event bervolume besar dan banyak pembaca mandiri; RabbitMQ cocok untuk antrean pekerjaan dan routing fleksibel.",
      ],
      example: {
        lang: "bash",
        code: "kafka-topics.sh --create --topic pesanan-dibuat \\\n  --partitions 6 --replication-factor 3 \\\n  --bootstrap-server kafka:9092",
        note: "Kunci pesan, misalnya penggunaId, menentukan partition agar urutan per pengguna terjaga.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis rancangan Kafka untuk event pesanan: nama topic, jumlah partition dan alasannya, kunci pesan dan jaminan urutan, dua consumer group berbeda beserta tugasnya, dan kebijakan retensi. Format baris berlabel Topic:, Partition:, Kunci:, Consumer group:, Retensi:.",
        starter: "# rancangan Kafka di sini\n",
        solution:
          "Topic: pesanan-dibuat, berisi fakta pesanan tercipta dengan pesananId, penggunaId, total, dan waktu.\nPartition: 6 partition agar enam consumer dalam satu group bisa memproses paralel mengikuti pertumbuhan trafik.\nKunci: penggunaId sebagai kunci pesan, sehingga semua event satu pengguna masuk partition yang sama dan urutannya terjaga.\nConsumer group: notifikasi untuk mengirim email, dan analitik untuk laporan; keduanya membaca log yang sama dengan offset mandiri.\nRetensi: 7 hari, cukup untuk memutar ulang event saat consumer baru ditambah atau bug diperbaiki.\n",
        checks: [
          { label: "Topic pesanan", pattern: "Topic:[\\s\\S]*pesanan-dibuat" },
          { label: "Partition paralel", pattern: "Partition:[\\s\\S]*paralel" },
          {
            label: "Kunci pengguna urutan",
            pattern: "Kunci:[\\s\\S]*penggunaId[\\s\\S]*urutan",
          },
          {
            label: "Dua consumer group",
            pattern: "Consumer group:[\\s\\S]*notifikasi[\\s\\S]*analitik",
          },
          { label: "Retensi", pattern: "Retensi:[\\s\\S]*hari" },
        ],
        hint: "Partition adalah satuan paralelisme dan urutan di Kafka.",
        local:
          "Jalankan Kafka lokal lewat Docker dan kirim event berkunci untuk melihat distribusi partition.",
        explain:
          "Kafka adalah log yang bisa diputar ulang; RabbitMQ adalah antrean pekerjaan. Pilih sesuai bentuk masalah.",
      },
      points: [
        "Topic terbagi partition",
        "Offset per consumer group",
        "Kunci menentukan urutan",
      ],
    },
    {
      title: "Outbox dan saga: konsistensi tanpa transaksi terdistribusi",
      intro: [
        "Menulis database lalu menerbitkan event adalah dua operasi yang bisa gagal di tengah. Pola transactional outbox menyimpan event ke tabel outbox dalam transaksi yang sama, lalu relay menerbitkannya ke broker.",
        "Saga mengoordinasikan transaksi lintas service sebagai langkah-langkah dengan kompensasi bila langkah berikutnya gagal, misalnya batalkan pesanan bila pembayaran gagal.",
      ],
      example: {
        lang: "ts",
        code: 'await prisma.$transaction(async (tx) => {\n  const pesanan = await tx.pesanan.create({ data });\n  await tx.outbox.create({\n    data: {\n      jenis: "pesanan.dibuat",\n      payload: { pesananId: pesanan.id, total: pesanan.total },\n    },\n  });\n  return pesanan;\n});\n// relay terpisah membaca outbox belum terkirim dan menerbitkannya',
        note: "Pesanan dan event-nya lahir bersama atau tidak sama sekali.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis rancangan saga pemesanan tiga langkah: buat pesanan, kurangi stok, proses pembayaran. Untuk tiap langkah sebut event sukses dan kompensasi bila langkah berikutnya gagal. Sertakan peran outbox di tiap service.",
        starter: "# rancangan saga di sini\n",
        solution:
          "Langkah 1 buat pesanan: event pesanan.dibuat lewat outbox; kompensasi batalkan pesanan menjadi status dibatalkan.\nLangkah 2 kurangi stok: event stok.terkurangi lewat outbox; kompensasi kembalikan stok sejumlah yang dikurangi.\nLangkah 3 proses pembayaran: event pembayaran.berhasil lewat outbox; bila gagal, jalankan kompensasi langkah 2 lalu langkah 1.\nOutbox: tiap service menyimpan event ke tabel outbox dalam transaksi lokal yang sama, relay menerbitkannya ke broker dengan pengiriman minimal sekali, consumer idempoten menangani duplikat.\n",
        checks: [
          {
            label: "Langkah pesanan dan kompensasi",
            pattern: "Langkah 1[\\s\\S]*kompensasi",
          },
          {
            label: "Langkah stok dan kompensasi",
            pattern: "Langkah 2[\\s\\S]*kembalikan stok",
          },
          {
            label: "Pembayaran gagal memicu kompensasi",
            pattern: "Langkah 3[\\s\\S]*kompensasi",
          },
          {
            label: "Outbox transaksi lokal",
            pattern: "Outbox:[\\s\\S]*transaksi lokal",
          },
        ],
        hint: "Kompensasi adalah transaksi baru yang membatalkan makna langkah sebelumnya, bukan rollback database.",
        local:
          "Terapkan outbox sederhana di proyekmu untuk event pesanan dibuat.",
        explain:
          "Outbox dan saga memberi konsistensi akhirnya tanpa transaksi terdistribusi yang rapuh.",
      },
      points: [
        "Outbox menyatukan data dan event",
        "Saga dengan kompensasi",
        "Pengiriman minimal sekali plus idempoten",
      ],
    },
    {
      title: "API gateway dan observability antar service",
      intro: [
        "API gateway adalah pintu masuk tunggal klien: routing ke service, autentikasi awal, rate limit, dan agregasi seperlunya. Di belakangnya, request id dan trace context diteruskan agar satu permintaan bisa diikuti lintas service.",
        "Gateway tidak boleh menjadi tempat logika bisnis menumpuk; ia mengarahkan dan melindungi, service yang memutuskan.",
      ],
      example: {
        lang: "yaml",
        code: "routes:\n  - path: /api/produk/**\n    service: katalog\n  - path: /api/pesanan/**\n    service: pesanan\n    auth: wajib\n  - path: /api/auth/**\n    service: auth\n    rateLimit: 20/menit",
        note: "Klien mengenal satu alamat; pembagian service di belakang bebas berubah.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis rancangan gateway toko: tiga route ke katalog, pesanan, auth beserta aturan auth dan rate limit-nya, header yang diteruskan untuk observability, dan dua hal yang sengaja tidak dilakukan gateway.",
        starter: "# rancangan gateway di sini\n",
        solution:
          "Route /api/produk ke katalog, publik untuk GET, rate limit 300 per menit per IP.\nRoute /api/pesanan ke pesanan, wajib JWT valid, rate limit 60 per menit per pengguna.\nRoute /api/auth ke auth, publik untuk daftar dan masuk, rate limit ketat 20 per menit per IP.\nHeader diteruskan: Authorization, x-request-id, dan traceparent agar log dan trace menyambung lintas service.\nGateway tidak menjalankan logika bisnis seperti menghitung total pesanan.\nGateway tidak mengakses database service mana pun secara langsung.\n",
        checks: [
          {
            label: "Route katalog publik",
            pattern: "/api/produk[\\s\\S]*katalog",
          },
          {
            label: "Route pesanan wajib JWT",
            pattern: "/api/pesanan[\\s\\S]*JWT",
          },
          {
            label: "Rate limit auth ketat",
            pattern: "/api/auth[\\s\\S]*rate limit",
          },
          {
            label: "Header observability",
            pattern: "x-request-id[\\s\\S]*traceparent",
          },
          {
            label: "Tanpa logika bisnis",
            pattern: "tidak menjalankan logika bisnis",
          },
        ],
        hint: "Gateway melindungi dan mengarahkan; keputusan bisnis tetap di service pemiliknya.",
        local:
          "Pasang reverse proxy sederhana di depan dua service lokal dan buktikan request id menyambung di log keduanya.",
        explain:
          "Pintu masuk tunggal plus konteks yang diteruskan membuat sistem terdistribusi tetap bisa dioperasikan.",
      },
      points: [
        "Gateway mengarahkan dan melindungi",
        "Konteks trace diteruskan",
        "Tanpa logika bisnis di gateway",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: rancangan sistem pesanan terdistribusi",
    intro:
      "Rancang pemecahan toko menjadi service dengan event, outbox, dan gateway, lengkap dengan jaminan konsistensinya.",
    kind: "check",
    lang: "text",
    prompt:
      "Tulis rancangan lengkap: service katalog, pesanan, pembayaran, notifikasi beserta data miliknya; alur membuat pesanan dari gateway sampai notifikasi memakai event pesanan.dibuat dan pembayaran.berhasil; peran outbox; kompensasi bila pembayaran gagal; observability request id dan traceparent. Format paragraf berlabel Service:, Alur:, Outbox:, Kompensasi:, Observability:.",
    starter: "# rancangan sistem di sini\n",
    solution:
      "Service: katalog memiliki produk, pesanan memiliki pesanan dan item berharga satuan tersalin, pembayaran memiliki transaksi, notifikasi tanpa data bisnis. Tidak ada query lintas database.\nAlur: klien masuk lewat gateway ke pesanan dengan JWT, pesanan mengurangi stok lewat API katalog dan menyimpan pesanan, menerbitkan event pesanan.dibuat; pembayaran memproses dan menerbitkan pembayaran.berhasil; notifikasi mendengarkan kedua event untuk mengirim email.\nOutbox: pesanan dan pembayaran menyimpan event ke tabel outbox dalam transaksi lokal yang sama, relay menerbitkan ke broker, consumer idempoten menangani pengiriman ulang.\nKompensasi: bila pembayaran gagal, event pembayaran.gagal memicu pengembalian stok di katalog dan pembatalan pesanan.\nObservability: gateway membuat x-request-id dan meneruskan traceparent, semua service mencatat log JSON dan span dengan konteks yang sama.\n",
    checks: [
      {
        label: "Service dan kepemilikan data",
        pattern: "Service:[\\s\\S]*katalog[\\s\\S]*tidak ada query lintas",
        flags: "i",
      },
      {
        label: "Alur event lengkap",
        pattern: "Alur:[\\s\\S]*pesanan\\.dibuat[\\s\\S]*pembayaran\\.berhasil",
      },
      {
        label: "Outbox transaksi lokal",
        pattern: "Outbox:[\\s\\S]*transaksi lokal",
      },
      {
        label: "Kompensasi pembayaran gagal",
        pattern:
          "Kompensasi:[\\s\\S]*pengembalian stok[\\s\\S]*pembatalan pesanan",
      },
      {
        label: "Observability konteks",
        pattern: "Observability:[\\s\\S]*x-request-id[\\s\\S]*traceparent",
      },
    ],
    hint: "Ikuti satu pesanan dari gateway sampai email, dan satu kegagalan pembayaran sampai kompensasinya.",
    local:
      "Gambar rancangan ini dan presentasikan ke diri sendiri dalam lima menit; catat pertanyaan yang muncul.",
    explain:
      "Rancangan ini menggabungkan batas service, event, outbox, saga, dan observability dalam satu sistem utuh.",
  },
}

export const SYSTEM_DESIGN: BeCourse = {
  slug: "system-design",
  title: "System Design untuk Backend",
  group: "lanjut",
  level: "Ahli",
  desc: "Merancang sistem skala besar: kebutuhan dan estimasi, load balancer, caching, scaling database, antrean, konsistensi, dan studi desain lengkap.",
  refs: [
    [
      "PostgreSQL, High Availability dan replikasi",
      "https://www.postgresql.org/docs/current/high-availability.html",
    ],
    [
      "Redis, pola cache-aside",
      "https://redis.io/docs/latest/develop/use-cases/cache-aside",
    ],
  ],
  lessons: [
    {
      title: "Kerangka merancang: kebutuhan dulu, teknologi belakangan",
      intro: [
        "System design dimulai dari kebutuhan fungsional, kebutuhan non-fungsional seperti latensi dan ketersediaan, serta batasan. Teknologi dipilih setelah angka dan trade-off jelas.",
        "Kerangka yang rapi: klarifikasi, estimasi, API, model data, arsitektur tingkat tinggi, lalu pendalaman titik rawan.",
      ],
      example: {
        lang: "text",
        code: "Fungsional: buat tautan pendek, alihkan, hitung klik\nNon-fungsional: alihan di bawah 50 ms, tersedia 99,9 persen\nSkala: 100 juta tautan, baca jauh lebih banyak dari tulis\nDi luar cakupan: akun pengguna, analitik rinci",
        note: "Menyebut yang di luar cakupan sama pentingnya dengan yang di dalam.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis klarifikasi desain layanan tautan pendek: kebutuhan fungsional tiga hal, non-fungsional latensi dan ketersediaan, skala baca lawan tulis, dan dua hal di luar cakupan. Format berlabel Fungsional:, Non-fungsional:, Skala:, Di luar cakupan:.",
        starter: "# klarifikasi desain di sini\n",
        solution:
          "Fungsional: membuat tautan pendek dari URL panjang, mengalihkan pengunjung ke URL asli, menghitung jumlah klik per tautan.\nNon-fungsional: pengalihan di bawah 50 ms pada p95, ketersediaan 99,9 persen, tautan tidak pernah menunjuk URL yang salah.\nSkala: 10 juta tautan baru per bulan, pengalihan 100 kali lebih banyak daripada pembuatan, jadi sistem didominasi baca.\nDi luar cakupan: akun pengguna dan dashboard analitik rinci pada versi pertama.\n",
        checks: [
          {
            label: "Fungsional tiga hal",
            pattern:
              "Fungsional:[\\s\\S]*tautan pendek[\\s\\S]*mengalihkan[\\s\\S]*klik",
          },
          {
            label: "Non-fungsional terukur",
            pattern: "Non-fungsional:[\\s\\S]*50 ms[\\s\\S]*99,9",
          },
          {
            label: "Skala baca dominan",
            pattern: "Skala:[\\s\\S]*baca|Skala:[\\s\\S]*pengalihan 100 kali",
          },
          { label: "Di luar cakupan", pattern: "Di luar cakupan:" },
        ],
        hint: "Angka latensi dan ketersediaan yang terukur memandu semua keputusan berikutnya.",
        local:
          "Latih kerangka ini pada sistem yang kamu kenal, misalnya katalog toko proyekmu.",
        explain:
          "Desain yang baik adalah jawaban atas kebutuhan yang jelas, bukan daftar teknologi.",
      },
      points: [
        "Klarifikasi sebelum solusi",
        "Non-fungsional terukur",
        "Sebut di luar cakupan",
      ],
    },
    {
      title: "Estimasi kapasitas: dari pengguna ke angka",
      intro: [
        "Estimasi kasar mengubah skala menjadi angka: request per detik, penyimpanan per tahun, dan bandwidth. Orde besaran yang benar lebih penting daripada ketepatan semu.",
        "Rumus dasar: request harian dibagi 86.400 detik, dikali faktor puncak dua sampai tiga kali rata-rata.",
      ],
      example: {
        lang: "text",
        code: "10 juta pengalihan per hari\nRata-rata: 10.000.000 / 86.400 = sekitar 116 per detik\nPuncak 3x: sekitar 350 per detik\nSatu baris tautan 200 byte, 10 juta per bulan:\n  2 GB per bulan, 24 GB per tahun sebelum index",
        note: "Angka sekecil ini menunjukkan satu server dan cache sudah cukup lama.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Hitung estimasi layanan pesanan: 2 juta pesanan per bulan, tiap pesanan 2 KB termasuk item, baca katalog 50 kali lipat pesanan. Tulis rata-rata pesanan per detik, puncak 3x, penyimpanan pesanan per tahun, dan kesimpulan kapasitas. Format berlabel Rata-rata:, Puncak:, Penyimpanan:, Kesimpulan:.",
        starter: "# estimasi kapasitas di sini\n",
        solution:
          "Rata-rata: 2.000.000 pesanan per bulan dibagi 30 hari dibagi 86.400 detik, sekitar 0,8 pesanan per detik.\nPuncak: 3 kali rata-rata, sekitar 2,4 pesanan per detik; baca katalog 50 kali lipat, sekitar 120 request baca per detik saat puncak.\nPenyimpanan: 2 juta kali 2 KB sama dengan 4 GB per bulan, sekitar 48 GB per tahun sebelum index dan cadangan.\nKesimpulan: beban tulis kecil untuk satu PostgreSQL, fokus kapasitas pada baca katalog dengan cache dan index, bukan sharding.\n",
        checks: [
          {
            label: "Rata-rata per detik",
            pattern: "Rata-rata:[\\s\\S]*per detik",
          },
          { label: "Puncak tiga kali", pattern: "Puncak:[\\s\\S]*3 kali" },
          {
            label: "Penyimpanan per tahun",
            pattern: "Penyimpanan:[\\s\\S]*GB per tahun",
          },
          {
            label: "Kesimpulan tanpa sharding dini",
            pattern: "Kesimpulan:[\\s\\S]*cache",
          },
        ],
        hint: "Bagi dengan 86.400 untuk per detik, dan selalu hitung puncak, bukan hanya rata-rata.",
        local:
          "Estimasikan beban proyek akhirmu dengan angka pengguna yang kamu bayangkan.",
        explain:
          "Estimasi mencegah dua kesalahan: membangun berlebihan dan kaget saat trafik datang.",
      },
      points: [
        "Orde besaran yang benar",
        "Hitung puncak, bukan rata-rata",
        "Angka memandu arsitektur",
      ],
    },
    {
      title: "Load balancer dan aplikasi stateless",
      intro: [
        "Load balancer membagi request ke banyak instance aplikasi dan berhenti mengirim ke instance yang tidak sehat. Syaratnya aplikasi stateless: sesi dan berkas tidak disimpan di memori atau disk instance, melainkan di database, Redis, atau object storage.",
        "Dengan stateless, menambah instance adalah cara scaling horizontal yang lurus.",
      ],
      example: {
        lang: "text",
        code: "Klien -> Load Balancer -> API instance 1\n                        -> API instance 2\n                        -> API instance 3\nSemua instance -> PostgreSQL + Redis yang sama\nHealthcheck menentukan instance yang menerima trafik",
        note: "Instance mana pun bisa melayani request mana pun karena tidak menyimpan keadaan lokal.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis rancangan scaling API toko dari satu ke tiga instance: peran load balancer dan healthcheck, tiga hal yang harus keluar dari instance agar stateless (sesi, berkas unggahan, cache lokal) beserta tempat barunya, dan cara deploy tanpa downtime.",
        starter: "# rancangan scaling di sini\n",
        solution:
          "Load balancer membagi request ke tiga instance API dan hanya mengirim ke instance yang lulus healthcheck /health.\nSesi login memakai JWT mandiri dan refresh token di database, bukan memori instance.\nBerkas unggahan disimpan ke object storage, bukan disk lokal instance.\nCache katalog memakai Redis bersama, bukan cache memori per instance yang tidak konsisten.\nDeploy tanpa downtime: instance diperbarui bergantian, load balancer mengosongkan trafik instance lama sebelum diganti dan hanya mengembalikan trafik setelah healthcheck hijau.\n",
        checks: [
          {
            label: "Load balancer healthcheck",
            pattern: "[Ll]oad balancer[\\s\\S]*healthcheck",
          },
          {
            label: "Sesi keluar instance",
            pattern: "Sesi[\\s\\S]*JWT|refresh token di database",
          },
          { label: "Berkas ke object storage", pattern: "object storage" },
          { label: "Cache Redis bersama", pattern: "Redis bersama" },
          {
            label: "Deploy bergantian",
            pattern: "bergantian[\\s\\S]*healthcheck",
          },
        ],
        hint: "Stateless berarti instance bisa dimatikan kapan pun tanpa kehilangan apa pun.",
        local:
          "Periksa proyekmu: adakah keadaan yang hanya ada di memori atau disk satu instance?",
        explain:
          "Stateless adalah tiket masuk scaling horizontal dan deploy tanpa downtime.",
      },
      points: [
        "Load balancer plus healthcheck",
        "Keadaan di layanan bersama",
        "Deploy bergantian tanpa downtime",
      ],
    },
    {
      title: "Caching berlapis: CDN, Redis, dan HTTP cache",
      intro: [
        "Cache menyimpan hasil kerja mahal di tempat yang lebih dekat dan cepat. Lapisan dari luar: CDN untuk aset dan respons publik, HTTP cache dengan header Cache-Control, Redis untuk data aplikasi, dan cache proses untuk yang sangat panas.",
        "Setiap lapisan butuh strategi invalidasi dan TTL yang disadari.",
      ],
      example: {
        lang: "text",
        code: "GET /produk (publik)\n  CDN cache 60 detik, stale-while-revalidate\n  Redis katalog:produk TTL 60 detik, dihapus saat produk berubah\n  PostgreSQL sumber kebenaran\nGET /pesanan (pribadi) tidak di-cache bersama",
        note: "Data publik di-cache agresif, data pribadi tidak pernah di cache bersama.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis strategi cache katalog toko: lapisan CDN dengan TTL dan header, Redis cache-aside dengan invalidasi saat produk berubah, perlindungan cache stampede, dan aturan data pribadi. Format berlabel CDN:, Redis:, Stampede:, Pribadi:.",
        starter: "# strategi cache di sini\n",
        solution:
          "CDN: respons GET /produk publik di-cache 60 detik dengan Cache-Control public, max-age=60, stale-while-revalidate=30.\nRedis: katalog disimpan cache-aside TTL 60 detik dan dihapus setiap produk dibuat, diubah, atau dihapus.\nStampede: saat cache kedaluwarsa, satu permintaan mengisi ulang dengan kunci Redis singkat, permintaan lain memakai data basi sesaat atau menunggu singkat.\nPribadi: respons pesanan dan profil memakai Cache-Control private, no-store dan tidak masuk CDN maupun Redis bersama.\n",
        checks: [
          { label: "CDN TTL dan header", pattern: "CDN:[\\s\\S]*max-age=60" },
          {
            label: "Redis invalidasi saat berubah",
            pattern: "Redis:[\\s\\S]*dihapus setiap produk",
          },
          {
            label: "Perlindungan stampede",
            pattern: "Stampede:[\\s\\S]*kunci",
          },
          {
            label: "Data pribadi no-store",
            pattern: "Pribadi:[\\s\\S]*no-store",
          },
        ],
        hint: "Cache stampede terjadi saat banyak request bersamaan mengisi cache yang baru kedaluwarsa.",
        local:
          "Tambahkan header Cache-Control yang benar ke endpoint katalog proyekmu dan uji dengan curl -i.",
        explain:
          "Caching berlapis yang sadar invalidasi adalah cara termurah melayani baca dalam skala besar.",
      },
      points: [
        "CDN, HTTP, Redis berlapis",
        "Invalidasi disadari",
        "Data pribadi tidak di-cache bersama",
      ],
    },
    {
      title: "Scaling database: index, replika, partisi, sharding",
      intro: [
        "Database diskalakan bertahap: index dan query yang benar dulu, lalu connection pool dan cache, replika baca untuk beban baca, partisi tabel besar, dan terakhir sharding membagi data ke banyak database.",
        "Sharding adalah langkah paling mahal karena join dan transaksi lintas shard menjadi sulit; lakukan hanya saat bukti memaksa.",
      ],
      example: {
        lang: "text",
        code: "Tahap 1: index, EXPLAIN, perbaiki query N+1\nTahap 2: cache Redis untuk baca panas\nTahap 3: replika baca, tulis ke primary\nTahap 4: partisi tabel pesanan per bulan\nTahap 5: sharding per pengguna_id bila semua tahap habis",
        note: "Sebagian besar sistem tidak pernah melewati tahap tiga.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis rencana scaling database toko yang bacanya 50 kali tulisnya: urutan tahap dari index sampai sharding, kapan replika baca dipakai dan risiko replication lag-nya, serta kunci shard yang dipilih bila terpaksa beserta alasannya.",
        starter: "# rencana scaling database di sini\n",
        solution:
          "Tahap awal: index dari query nyata, perbaiki N+1, dan cache katalog di Redis karena baca 50 kali tulis.\nReplika baca: daftar katalog dan laporan membaca replika, tulisan tetap ke primary; risiko replication lag membuat data baru sesaat belum terlihat di replika, jadi baca setelah tulis penting tetap ke primary.\nPartisi: tabel pesanan dipartisi per bulan agar arsip dan index tetap ringan.\nSharding terakhir: kunci pengguna_id karena hampir semua query pesanan menyertakan pengguna, sehingga data satu pengguna utuh di satu shard dan join lintas shard jarang dibutuhkan.\n",
        checks: [
          { label: "Index dan cache dulu", pattern: "index[\\s\\S]*cache" },
          { label: "Replika dan lag", pattern: "[Rr]eplika[\\s\\S]*lag" },
          {
            label: "Baca setelah tulis ke primary",
            pattern: "baca setelah tulis[\\s\\S]*primary",
          },
          {
            label: "Kunci shard pengguna",
            pattern: "[Ss]harding[\\s\\S]*pengguna_id",
          },
        ],
        hint: "Kunci shard yang baik mengikuti pola query terbanyak.",
        local:
          "Petakan query terberat proyekmu dan tentukan tahap scaling yang sebenarnya kamu butuhkan.",
        explain:
          "Scaling database adalah tangga; naik satu anak tangga berdasarkan bukti, bukan melompat ke sharding.",
      },
      points: [
        "Index dan cache sebelum replika",
        "Replication lag disadari",
        "Sharding langkah terakhir",
      ],
    },
    {
      title: "Antrean dan pekerjaan asinkron dalam skala",
      intro: [
        "Pekerjaan lambat atau bisa ditunda dikeluarkan dari request: email, laporan, pemrosesan gambar, webhook. Antrean menyerap lonjakan, worker memproses dengan kecepatan yang aman, dan retry dengan backoff menangani kegagalan sementara.",
        "Backpressure adalah kemampuan sistem menolak atau menunda beban berlebih secara terkendali, bukan runtuh.",
      ],
      example: {
        lang: "text",
        code: "POST /pesanan -> simpan, masukkan antrean email, balas 201 cepat\nWorker email -> ambil, kirim, ack; gagal: retry backoff, lalu DLQ\nLonjakan 10x -> antrean memanjang, API tetap responsif\nAlert saat umur pekerjaan tertua melewati 5 menit",
        note: "Pengguna tidak menunggu email terkirim untuk melihat pesanannya berhasil.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis rancangan antrean notifikasi toko: apa yang masuk antrean dan apa yang tetap sinkron, perilaku saat lonjakan 10 kali, retry dan DLQ, serta dua metrik alert antrean.",
        starter: "# rancangan antrean di sini\n",
        solution:
          "Masuk antrean: email konfirmasi, notifikasi pembayaran, dan pembuatan laporan; yang tetap sinkron adalah penyimpanan pesanan dan pengurangan stok karena pengguna butuh kepastian seketika.\nLonjakan: antrean menyerap 10 kali beban, API tetap membalas cepat, worker ditambah horizontal untuk mengejar ketertinggalan.\nRetry: kegagalan sementara dicoba ulang dengan backoff eksponensial maksimal 5 kali, lalu masuk DLQ untuk ditinjau dan diputar ulang manual.\nAlert: umur pekerjaan tertua melewati 5 menit dan jumlah pesan DLQ bertambah.\n",
        checks: [
          {
            label: "Yang masuk antrean",
            pattern: "Masuk antrean:[\\s\\S]*email",
          },
          {
            label: "Yang tetap sinkron",
            pattern: "tetap sinkron[\\s\\S]*stok",
          },
          {
            label: "Lonjakan diserap",
            pattern: "Lonjakan:[\\s\\S]*antrean menyerap",
          },
          {
            label: "Retry backoff DLQ",
            pattern: "Retry:[\\s\\S]*backoff[\\s\\S]*DLQ",
          },
          {
            label: "Alert umur pekerjaan",
            pattern: "Alert:[\\s\\S]*umur pekerjaan tertua",
          },
        ],
        hint: "Pisahkan yang butuh kepastian seketika dari yang boleh menyusul.",
        local:
          "Pindahkan satu pekerjaan lambat proyekmu ke antrean Redis sederhana.",
        explain:
          "Antrean mengubah lonjakan yang meruntuhkan menjadi ketertinggalan yang terukur.",
      },
      points: [
        "Pekerjaan lambat keluar request",
        "Retry backoff lalu DLQ",
        "Alert umur antrean",
      ],
    },
    {
      title: "Konsistensi, CAP, dan idempotency",
      intro: [
        "Saat jaringan terpartisi, sistem terdistribusi memilih ketersediaan atau konsistensi kuat untuk operasi tertentu. Banyak sistem menerima konsistensi akhirnya: data menyusul benar dalam hitungan detik, asal pengguna tidak dirugikan.",
        "Idempotency key membuat pengulangan request aman, fondasi pembayaran dan pesanan yang tidak boleh ganda.",
      ],
      example: {
        lang: "text",
        code: "Stok dan pembayaran: konsistensi kuat, lebih baik menolak daripada salah\nKatalog dan hitungan klik: konsistensi akhirnya diterima\nPOST /pesanan dengan Idempotency-Key: pengulangan mengembalikan pesanan yang sama",
        note: "Pilihan konsistensi dibuat per operasi, bukan satu untuk seluruh sistem.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt:
          "Tulis logika idempotency pembuatan pesanan: terima header idempotency-key, periksa tabel idempotency berdasarkan kunci dan pengguna, bila ada kembalikan pesanan tersimpan, bila belum buat pesanan dan simpan kunci beserta pesananId dalam satu transaksi. Tulis sebagai pseudocode TypeScript dengan prisma.",
        starter: "// idempotency pesanan di sini\n",
        solution:
          "async function buatPesananIdempoten(penggunaId: number, kunci: string, dto: BuatPesananDto) {\n  const lama = await prisma.idempotency.findUnique({\n    where: { penggunaId_kunci: { penggunaId, kunci } },\n  });\n  if (lama) {\n    return prisma.pesanan.findUnique({ where: { id: lama.pesananId } });\n  }\n  return prisma.$transaction(async (tx) => {\n    const pesanan = await buatPesananDalamTransaksi(tx, penggunaId, dto);\n    await tx.idempotency.create({\n      data: { penggunaId, kunci, pesananId: pesanan.id },\n    });\n    return pesanan;\n  });\n}\n",
        checks: [
          {
            label: "Periksa kunci lama",
            pattern: "idempotency\\.findUnique[\\s\\S]*penggunaId_kunci",
          },
          {
            label: "Kembalikan pesanan tersimpan",
            pattern: "if \\(lama\\)[\\s\\S]*pesanan\\.findUnique",
          },
          {
            label: "Simpan kunci satu transaksi",
            pattern: "\\$transaction[\\s\\S]*idempotency\\.create",
          },
        ],
        hint: "Constraint unik pada pasangan pengguna dan kunci adalah penjaga terakhir dari lomba dua request bersamaan.",
        local:
          "Tambahkan idempotency key ke endpoint pesanan proyekmu dan uji pengiriman ganda.",
        explain:
          "Idempotency mengubah jaringan yang tidak pasti menjadi operasi yang aman diulang.",
      },
      points: [
        "Konsistensi dipilih per operasi",
        "Konsistensi akhirnya untuk yang toleran",
        "Idempotency key anti ganda",
      ],
    },
    {
      title: "Studi desain lengkap: layanan tautan pendek skala besar",
      intro: [
        "Menggabungkan semuanya pada layanan tautan pendek: API buat dan alihkan, kode pendek dari ID ter-encode, cache berlapis untuk pengalihan, hitungan klik asinkron, dan database yang diskalakan bertahap.",
        "Desain yang baik menyebut trade-off tiap keputusan dan titik yang akan pecah lebih dulu saat skala naik.",
      ],
      example: {
        lang: "text",
        code: "POST /tautan -> simpan URL, kode = base62(id), balas tautan pendek\nGET /:kode -> cache Redis, bila kosong baca DB, 302 ke URL asli\nKlik -> masuk antrean, worker menambah hitungan berkala\nBaca dominan: CDN dan Redis menanggung hampir semua pengalihan",
        note: "Kode dari ID menjamin unik tanpa memeriksa tabrakan.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis desain tautan pendek lengkap berlabel: API dua endpoint, pembuatan kode unik, model data, jalur pengalihan dengan cache, hitungan klik asinkron, scaling database, dan titik pecah pertama beserta mitigasinya.",
        starter: "# desain tautan pendek di sini\n",
        solution:
          "API: POST /tautan menerima URL panjang dan membalas kode pendek; GET /:kode mengalihkan 302 ke URL asli.\nKode unik: ID database yang naik di-encode base62 menjadi kode pendek, unik tanpa cek tabrakan dan tanpa acak yang bisa ditebak berurutan bila ditambah pengacakan ringan.\nModel data: tabel tautan berisi id, kode unik, url_asli, dibuat_pada, dan jumlah_klik.\nPengalihan: periksa Redis kode ke URL dengan TTL panjang, bila kosong baca database lalu isi cache; CDN boleh meng-cache pengalihan populer singkat.\nKlik asinkron: pengalihan memasukkan event klik ke antrean, worker menambah jumlah_klik berkelompok agar jalur pengalihan tetap di bawah 50 ms.\nScaling database: index kode, replika baca, cache menanggung hampir semua baca; sharding per kode hanya bila volume tulis dan ukuran memaksa.\nTitik pecah pertama: database saat cache dingin massal; mitigasi TTL bervariasi, perlindungan stampede, dan pemanasan cache tautan populer.\n",
        checks: [
          {
            label: "API dua endpoint",
            pattern: "API:[\\s\\S]*POST /tautan[\\s\\S]*GET /:kode",
          },
          { label: "Kode base62 unik", pattern: "base62" },
          {
            label: "Pengalihan cache Redis",
            pattern: "Pengalihan:[\\s\\S]*Redis",
          },
          {
            label: "Klik asinkron antrean",
            pattern: "Klik asinkron:[\\s\\S]*antrean",
          },
          {
            label: "Scaling dan titik pecah",
            pattern: "Scaling database:[\\s\\S]*Titik pecah pertama:",
          },
        ],
        hint: "Ikuti dua jalur: pembuatan yang jarang dan pengalihan yang sangat sering.",
        local:
          "Bangun versi kecil layanan ini sebagai latihan portofolio dan ukur latensi pengalihannya.",
        explain:
          "Satu desain utuh menunjukkan bagaimana estimasi, cache, antrean, dan scaling database saling mengunci.",
      },
      points: [
        "Kode unik dari ID ter-encode",
        "Pengalihan didominasi cache",
        "Klik dihitung asinkron",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: desain platform katalog dan pesanan skala besar",
    intro:
      "Rancang toko online yang tumbuh dari proyek akhir menjadi layanan skala besar, dengan angka dan trade-off yang jelas.",
    kind: "check",
    lang: "text",
    prompt:
      "Tulis desain lengkap berlabel: Kebutuhan dan skala (pengguna, pesanan per hari, rasio baca tulis), API utama, Arsitektur (load balancer, instance stateless, gateway), Cache katalog, Database dan scaling bertahap, Antrean notifikasi, Konsistensi stok dan idempotency pesanan, Observability RED dan alert, Titik pecah pertama dan mitigasi.",
    starter: "# desain platform toko di sini\n",
    solution:
      "Kebutuhan dan skala: katalog publik, pesanan, pembayaran; 1 juta pengguna terdaftar, 50 ribu pesanan per hari, baca katalog 50 kali tulis, latensi katalog p95 di bawah 200 ms.\nAPI: GET /produk dengan pagination, POST /pesanan dengan Idempotency-Key, POST /pembayaran, GET /pesanan milik pengguna.\nArsitektur: CDN dan load balancer di depan tiga instance API stateless, JWT untuk sesi, berkas ke object storage, gateway mengatur rate limit auth.\nCache: katalog di CDN 60 detik dan Redis cache-aside TTL 60 detik dihapus saat produk berubah, data pribadi no-store.\nDatabase: PostgreSQL primary untuk tulis, index dari query nyata, replika baca untuk katalog dan laporan dengan kesadaran replication lag, partisi pesanan per bulan, sharding per pengguna_id hanya bila tahap sebelumnya habis.\nAntrean: email dan notifikasi lewat antrean dengan worker idempoten, retry backoff, DLQ, alert umur pekerjaan tertua.\nKonsistensi: stok dikurangi atomik dalam transaksi, pesanan idempoten per kunci, katalog menerima konsistensi akhirnya beberapa detik.\nObservability: log JSON ber-request-id, metrics RED per route, dashboard Grafana, alert rasio error dan latensi p95 dengan runbook.\nTitik pecah pertama: database primary saat promosi besar; mitigasi cache katalog yang agresif, antrean pesanan yang menyerap lonjakan, dan replika baca yang siap ditambah.\n",
    checks: [
      {
        label: "Kebutuhan dan skala berangka",
        pattern: "Kebutuhan dan skala:[\\s\\S]*pesanan per hari",
      },
      {
        label: "API dengan idempotency",
        pattern: "API:[\\s\\S]*Idempotency-Key",
      },
      {
        label: "Arsitektur stateless",
        pattern: "Arsitektur:[\\s\\S]*stateless",
      },
      {
        label: "Cache dan invalidasi",
        pattern: "Cache:[\\s\\S]*Redis[\\s\\S]*dihapus",
      },
      {
        label: "Database bertahap",
        pattern: "Database:[\\s\\S]*replika[\\s\\S]*sharding",
      },
      { label: "Antrean dan DLQ", pattern: "Antrean:[\\s\\S]*DLQ" },
      {
        label: "Konsistensi stok",
        pattern: "Konsistensi:[\\s\\S]*stok[\\s\\S]*idempoten",
      },
      {
        label: "Observability dan titik pecah",
        pattern: "Observability:[\\s\\S]*RED[\\s\\S]*Titik pecah pertama:",
      },
    ],
    hint: "Setiap keputusan menunjuk angka atau trade-off yang melahirkannya.",
    local:
      "Bandingkan desain ini dengan proyek akhirmu dan tandai tahap yang sudah kamu miliki.",
    explain:
      "Desain ini adalah peta jalan dari monolith proyek akhir menuju sistem skala besar yang tetap bisa dioperasikan.",
  },
}
