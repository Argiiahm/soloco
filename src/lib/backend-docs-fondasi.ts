/* Dokumentasi lengkap course fondasi (Fase BE-DOK-1):
   Cara Kerja Web dan HTTP, Git dan Terminal, Database dan SQL dari Nol,
   Desain REST API. Urutan array sama dengan urutan lesson di
   backend-data.ts. Materi parafrase original Bahasa Indonesia,
   grounded ke dokumentasi resmi MDN, git-scm, PostgreSQL, dan RFC. */
import type { BeDocs } from "./backend-data"

export const DOCS_FONDASI: Record<string, BeDocs[]> = {
  "web-http": [
    {
      definisi:
        "HTTP adalah protokol request-response: client (browser, aplikasi mobile, atau program lain) mengirim request ke server, server menjawab dengan response, lalu percakapan selesai. Backend adalah program di sisi server yang menerima request itu, mengolahnya (sering sambil membaca database), dan menyusun response. Setiap request dialamatkan memakai URL yang menunjukkan skema, host, port, path, dan query.",
      sintaks: {
        lang: "http",
        code: `skema://host:port/path?query#fragment

https://api.toko.id:443/produk/42?warna=merah#ulasan

GET /produk/42?warna=merah HTTP/1.1
Host: api.toko.id
Accept: application/json`,
      },
      tabel: {
        judul: "Bagian-bagian URL",
        kolom: ["Bagian", "Contoh", "Arti"],
        baris: [
          ["skema", "https", "Protokol yang dipakai. https berarti HTTP terenkripsi TLS, http polos tanpa enkripsi."],
          ["host", "api.toko.id", "Nama domain atau alamat IP server tujuan. DNS menerjemahkannya menjadi IP."],
          ["port", "443", "Pintu layanan di server. Default https 443 dan http 80, boleh tidak ditulis bila default."],
          ["path", "/produk/42", "Alamat resource di dalam server. Inilah yang di-routing backend kamu."],
          ["query", "?warna=merah", "Parameter tambahan berbentuk pasangan kunci=nilai, dipisah tanda &."],
          ["fragment", "#ulasan", "Penanda posisi di halaman. Hanya untuk browser, tidak pernah dikirim ke server."],
        ],
      },
      hasil:
        "Server membalas response berisi status code, header, dan body. Client tidak menebak-nebak: semua informasi hasil ada di tiga bagian itu.",
      contoh: {
        lang: "http",
        code: `GET /produk/42 HTTP/1.1
Host: api.toko.id
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

{"id":42,"nama":"Kopi Arabika","harga":85000}`,
        output: `200 OK, body JSON produk 42 diterima client.`,
      },
      error: [
        ["DNS_PROBE_FINISHED_NXDOMAIN / could not resolve host", "Domain tidak ditemukan DNS. Periksa ejaan host, atau server memang belum punya record DNS."],
        ["Connection refused", "Server hidup tetapi tidak ada program mendengarkan di port itu. Periksa port dan apakah backend sudah jalan."],
        ["404 Not Found padahal server jalan", "Path tidak cocok dengan route mana pun. Periksa ejaan path, huruf besar-kecil, dan trailing slash."],
      ],
      catatan: [
        "HTTP bersifat stateless: server tidak mengingat request sebelumnya. Identitas pengguna dibawa ulang tiap request, misalnya lewat cookie atau token.",
        "Fragment (#...) tidak sampai ke server, jadi jangan menaruh data penting untuk backend di sana.",
        "Di lokal, http://localhost:3000 artinya skema http, host komputer sendiri, port 3000.",
      ],
      refs: [
        ["MDN, Overview of HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"],
        ["MDN, URL API", "https://developer.mozilla.org/en-US/docs/Web/API/URL"],
      ],
    },
    {
      definisi:
        "Method adalah kata kerja pada request yang menyatakan niat client terhadap resource. Lima method utama REST: GET membaca, POST membuat, PUT mengganti utuh, PATCH mengubah sebagian, DELETE menghapus. Memilih method yang tepat membuat API bisa ditebak perilakunya dan aman di-cache atau diulang sesuai sifatnya.",
      sintaks: {
        lang: "http",
        code: `GET    /produk        daftar produk
GET    /produk/42     satu produk
POST   /produk        buat produk baru (body JSON)
PUT    /produk/42     ganti seluruh data produk 42
PATCH  /produk/42     ubah sebagian field produk 42
DELETE /produk/42     hapus produk 42`,
      },
      tabel: {
        judul: "Method, sifat, dan body",
        kolom: ["Method", "Safe / Idempotent", "Keterangan"],
        baris: [
          ["GET", "Safe, idempotent", "Hanya membaca, tidak mengubah data. Tanpa body. Hasil boleh di-cache."],
          ["POST", "Tidak keduanya", "Membuat resource baru atau memicu aksi. Body berisi data. Diulang bisa membuat data ganda."],
          ["PUT", "Idempotent", "Mengganti resource secara utuh. Diulang dengan body sama, hasil akhir sama."],
          ["PATCH", "Umumnya tidak idempotent", "Mengubah sebagian field. Sifatnya tergantung isi perubahan yang dikirim."],
          ["DELETE", "Idempotent", "Menghapus resource. Pengulangan berikutnya wajar membalas 404, hasil akhir tetap terhapus."],
          ["HEAD / OPTIONS", "Safe", "HEAD seperti GET tanpa body. OPTIONS menanyakan method yang diizinkan, dipakai CORS preflight."],
        ],
      },
      hasil:
        "Server membalas status yang sesuai niatnya: GET sukses 200, POST membuat data 201, DELETE sukses 200 atau 204 tanpa body.",
      contoh: {
        lang: "http",
        code: `POST /produk HTTP/1.1
Host: api.toko.id
Content-Type: application/json

{"nama":"Teh Melati","harga":25000}

HTTP/1.1 201 Created
Location: /produk/43
Content-Type: application/json

{"id":43,"nama":"Teh Melati","harga":25000}`,
        output: `201 Created, produk baru id 43, alamatnya di header Location.`,
      },
      error: [
        ["405 Method Not Allowed", "Path ada tetapi method tidak didukung route itu. Periksa method yang kamu kirim, misalnya POST ke route yang hanya GET."],
        ["Data ganda setelah POST diulang", "POST tidak idempotent. Cegah dengan tombol yang dinonaktifkan, atau idempotency key di server."],
        ["GET mengubah data lalu ter-cache", "GET harus safe. Pindahkan aksi pengubah data ke POST, PUT, PATCH, atau DELETE."],
      ],
      catatan: [
        "Safe artinya tidak mengubah keadaan server. Idempotent artinya diulang berkali-kali hasil akhirnya sama seperti sekali.",
        "Jangan menaruh data sensitif di URL GET: URL tercatat di log server, proxy, dan riwayat browser.",
        "Form HTML bawaan hanya mendukung GET dan POST; method lain dikirim lewat JavaScript fetch atau client HTTP lain.",
      ],
      refs: [
        ["MDN, HTTP request methods", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods"],
        ["RFC 9110, HTTP Semantics", "https://www.rfc-editor.org/rfc/rfc9110.html"],
      ],
    },
    {
      definisi:
        "Status code adalah angka tiga digit di baris pertama response yang merangkum hasil request. Digit pertama menentukan kelasnya: 1xx informasi, 2xx sukses, 3xx pengalihan, 4xx kesalahan client, 5xx kesalahan server. Client dan monitoring membaca angka ini lebih dulu sebelum body.",
      sintaks: {
        lang: "http",
        code: `HTTP/1.1 200 OK
HTTP/1.1 201 Created
HTTP/1.1 404 Not Found
HTTP/1.1 500 Internal Server Error`,
      },
      tabel: {
        judul: "Status code yang paling sering dipakai backend",
        kolom: ["Kode", "Nama", "Kapan dipakai"],
        baris: [
          ["200", "OK", "Request sukses dan body berisi hasil."],
          ["201", "Created", "Resource baru berhasil dibuat, biasanya dari POST. Sertakan header Location."],
          ["204", "No Content", "Sukses tanpa body, umum untuk DELETE."],
          ["301 / 302", "Moved Permanently / Found", "Resource pindah alamat, client diarahkan ke header Location."],
          ["304", "Not Modified", "Versi cache client masih berlaku, body tidak dikirim ulang."],
          ["400", "Bad Request", "Request tidak valid: JSON rusak, field wajib kosong, format salah."],
          ["401", "Unauthorized", "Belum login atau token tidak valid. Client harus autentikasi dulu."],
          ["403", "Forbidden", "Sudah dikenal tetapi tidak punya izin untuk aksi ini."],
          ["404", "Not Found", "Resource atau route tidak ada."],
          ["409", "Conflict", "Bentrok dengan keadaan sekarang, misalnya email sudah terdaftar."],
          ["422", "Unprocessable Content", "Format benar tetapi isi gagal validasi bisnis."],
          ["429", "Too Many Requests", "Rate limit terlampaui, client diminta menunggu."],
          ["500", "Internal Server Error", "Bug atau kegagalan tak terduga di server. Detailnya dicatat di log, bukan dibocorkan."],
          ["502 / 503", "Bad Gateway / Service Unavailable", "Server di belakang proxy bermasalah, atau layanan sedang tidak tersedia."],
        ],
      },
      hasil:
        "Client memutuskan langkah berikutnya dari kode ini: menampilkan data, meminta login ulang, menampilkan pesan validasi, atau mencoba lagi nanti.",
      contoh: {
        lang: "http",
        code: `GET /produk/9999 HTTP/1.1
Host: api.toko.id

HTTP/1.1 404 Not Found
Content-Type: application/json

{"error":"Produk tidak ditemukan"}`,
        output: `404 Not Found dengan pesan error JSON yang bisa ditampilkan client.`,
      },
      error: [
        ["Semua error membalas 200 dengan body error", "Client dan monitoring menganggapnya sukses. Balas kode yang jujur sesuai kelas kesalahannya."],
        ["401 dan 403 tertukar", "401 berarti belum terautentikasi, 403 berarti sudah terautentikasi tetapi tidak berizin."],
        ["500 untuk input user yang salah", "Input salah adalah 400 atau 422. Simpan 500 untuk kegagalan server sungguhan."],
      ],
      catatan: [
        "Jangan mengarang kode di luar standar; client dan library hanya paham kode resmi.",
        "Body error tetap perlu untuk manusia, status code untuk mesin. Keduanya saling melengkapi.",
        "Redirect 301 di-cache agresif browser, hati-hati memakainya untuk alamat yang masih bisa berubah.",
      ],
      refs: [
        ["MDN, HTTP response status codes", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status"],
        ["RFC 9110, Status Codes", "https://www.rfc-editor.org/rfc/rfc9110.html"],
      ],
    },
    {
      definisi:
        "Header adalah pasangan nama-nilai metadata yang menyertai request dan response: format body, identitas, cache, dan sebagainya. Header tidak berisi data utama, tetapi menentukan bagaimana data utama ditafsirkan. Nama header tidak peka huruf besar-kecil.",
      sintaks: {
        lang: "http",
        code: `GET /produk HTTP/1.1
Host: api.toko.id
Accept: application/json
Authorization: Bearer <token>
User-Agent: aplikasi-toko/1.0

HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Cache-Control: max-age=60
Content-Length: 128`,
      },
      tabel: {
        judul: "Header penting untuk backend",
        kolom: ["Header", "Arah", "Fungsi"],
        baris: [
          ["Host", "Request", "Domain tujuan. Wajib di HTTP/1.1, dipakai server memilih situs."],
          ["Content-Type", "Keduanya", "Format body, misalnya application/json. Tanpa ini server menebak-nebak."],
          ["Accept", "Request", "Format response yang diinginkan client."],
          ["Authorization", "Request", "Kredensial, umumnya Bearer <token> untuk API."],
          ["Cookie", "Request", "Cookie yang disimpan browser untuk domain ini, dikirim otomatis."],
          ["Set-Cookie", "Response", "Perintah server agar browser menyimpan cookie."],
          ["Cache-Control", "Response", "Aturan cache, misalnya max-age=60 atau no-store untuk data sensitif."],
          ["Location", "Response", "Alamat resource baru (201) atau tujuan redirect (3xx)."],
          ["Content-Length", "Keduanya", "Ukuran body dalam byte."],
          ["X-Request-Id", "Keduanya", "ID korelasi buatan sendiri untuk menelusuri log. Bukan standar, tapi umum dipakai."],
        ],
      },
      hasil:
        "Server membaca header untuk memutuskan parsing body, memeriksa identitas, dan mengatur cache. Client membaca header response untuk tahu format dan aturan simpan.",
      contoh: {
        lang: "bash",
        code: `curl -i https://api.toko.id/produk \\
  -H "Accept: application/json" \\
  -H "Authorization: Bearer token-rahasia"`,
        output: `HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Cache-Control: max-age=60

[{"id":42,"nama":"Kopi Arabika","harga":85000}]`,
      },
      error: [
        ["415 Unsupported Media Type", "Content-Type body tidak didukung server. Kirim application/json untuk body JSON."],
        ["Body JSON tidak terbaca server", "Sering karena Content-Type hilang atau salah, sehingga parser JSON tidak jalan."],
        ["Token ditolak padahal benar", "Periksa format Authorization: kata Bearer, satu spasi, lalu token tanpa tanda kutip."],
      ],
      catatan: [
        "Jangan menaruh rahasia di header buatan sendiri yang tercatat log; Authorization pun harus disensor di log.",
        "Header kustom diawali X- sudah tidak dianjurkan standar baru, tetapi masih banyak dipakai; nama bebas yang jelas lebih baik.",
        "Nilai header hanya teks ASCII aman; data biner harus di-encode, misalnya Base64.",
      ],
      refs: [
        ["MDN, HTTP headers", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers"],
        ["MDN, HTTP messages", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages"],
      ],
    },
    {
      definisi:
        "JSON (JavaScript Object Notation) adalah format teks untuk bertukar data terstruktur antara client dan server. Strukturnya object (pasangan kunci-nilai), array, string, number, boolean, dan null. Hampir semua API modern memakai JSON sebagai body request dan response.",
      sintaks: {
        lang: "json",
        code: `{
  "id": 42,
  "nama": "Kopi Arabika",
  "harga": 85000,
  "stok": 12,
  "aktif": true,
  "diskon": null,
  "tag": ["kopi", "arabika"],
  "penjual": { "id": 7, "nama": "Toko Berkah" }
}`,
      },
      tabel: {
        judul: "Tipe nilai JSON",
        kolom: ["Tipe", "Contoh", "Catatan"],
        baris: [
          ["string", "\"Kopi Arabika\"", "Selalu tanda kutip ganda. Kutip tunggal tidak valid."],
          ["number", "85000, 3.14, -5", "Tidak ada beda integer dan desimal. Angka sangat besar bisa kehilangan presisi."],
          ["boolean", "true, false", "Huruf kecil semua."],
          ["null", "null", "Nilai kosong yang disengaja, beda dari field tidak ada."],
          ["array", "[1, 2, 3]", "Daftar berurutan, boleh campur tipe, di API sebaiknya seragam."],
          ["object", "{\"id\": 42}", "Kunci selalu string, urutan kunci tidak bermakna."],
        ],
      },
      hasil:
        "Server mem-parsing body JSON menjadi struktur data bahasanya (struct Go, object TypeScript), memvalidasi field, lalu membalas JSON juga dengan Content-Type application/json.",
      contoh: {
        lang: "bash",
        code: `curl -X POST https://api.toko.id/produk \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Teh Melati","harga":25000}'`,
        output: `{"id":43,"nama":"Teh Melati","harga":25000,"stok":0}`,
      },
      error: [
        ["400 Bad Request, unexpected end of JSON input", "Body terpotong atau kosong. Periksa kurung kurawal dan koma terakhir yang menggantung."],
        ["Kunci tanpa tanda kutip ditolak", "Itu sintaks JavaScript, bukan JSON. Semua kunci wajib tanda kutip ganda."],
        ["Tanggal berubah format", "JSON tidak punya tipe tanggal. Sepakati string ISO 8601, misalnya 2026-12-11T10:00:00Z."],
      ],
      catatan: [
        "Koma di akhir daftar (trailing comma) tidak valid di JSON, beda dengan JavaScript dan Go.",
        "Uang sebaiknya integer satuan terkecil (rupiah utuh) untuk menghindari galat floating point.",
        "Validasi selalu di server. JSON valid secara sintaks belum tentu valid secara bisnis.",
      ],
      refs: [
        ["MDN, JSON", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON"],
        ["MDN, HTTP messages", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages"],
      ],
    },
    {
      definisi:
        "Path param adalah bagian variabel dari path URL yang mengidentifikasi resource, misalnya id pada /produk/42. Query string adalah parameter tambahan setelah tanda tanya untuk menyaring, mengurutkan, dan membagi halaman. Keduanya cara client memberi masukan lewat URL, terutama pada GET.",
      sintaks: {
        lang: "http",
        code: `GET /produk/42
GET /produk?kategori=kopi&urut=harga&halaman=2&per_halaman=20
GET /pengguna/7/pesanan/99?status=dikirim`,
      },
      tabel: {
        judul: "Path param vs query string",
        kolom: ["Aspek", "Path param", "Query string"],
        baris: [
          ["Posisi", "Di dalam path: /produk/42", "Setelah ?: ?kategori=kopi"],
          ["Peran", "Mengidentifikasi resource", "Menyaring, mengurut, paginasi, opsi tampilan"],
          ["Wajib?", "Ya, route tidak cocok tanpanya", "Umumnya opsional, ada nilai default"],
          ["Contoh lain", "/toko/3/produk/42", "?cari=kopi&stok_min=1"],
        ],
      },
      hasil:
        "Framework memberi handler nilai param dan query sebagai string. Tugas backend mengubahnya ke tipe yang benar (angka, boolean) dan memvalidasinya sebelum dipakai query database.",
      contoh: {
        lang: "bash",
        code: `curl "https://api.toko.id/produk?kategori=kopi&urut=harga"`,
        output: `[{"id":42,"nama":"Kopi Arabika","harga":85000},
 {"id":51,"nama":"Kopi Robusta","harga":62000}]`,
      },
      error: [
        ["Parameter terbaca kosong di shell", "Tanda & di terminal memisah perintah. Bungkus URL query dengan tanda kutip saat memakai curl."],
        ["Spasi dan karakter khusus rusak", "Encode URL: spasi menjadi %20 atau +, tanda & di dalam nilai menjadi %26."],
        ["halaman=abc membuat server 500", "Konversi query ke angka harus divalidasi; balas 400, bukan meledak."],
      ],
      catatan: [
        "Semua nilai query datang sebagai string, termasuk angka dan boolean.",
        "Parameter boleh berulang (?tag=kopi&tag=promo) dan banyak framework mengumpulkannya jadi array.",
        "Jangan menaruh token atau password di query string karena URL tercatat di mana-mana.",
      ],
      refs: [
        ["MDN, URLSearchParams", "https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams"],
        ["MDN, URL API", "https://developer.mozilla.org/en-US/docs/Web/API/URL"],
      ],
    },
    {
      definisi:
        "Cookie adalah potongan kecil data yang server minta browser simpan lewat header Set-Cookie, lalu browser mengirimnya kembali otomatis pada request berikutnya ke domain yang sama. Session adalah data keadaan pengguna yang disimpan di server, cookie hanya membawa ID session-nya. Pasangan ini cara klasik menjaga login di web.",
      sintaks: {
        lang: "http",
        code: `HTTP/1.1 200 OK
Set-Cookie: session_id=abc123; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=86400

GET /profil HTTP/1.1
Host: toko.id
Cookie: session_id=abc123`,
      },
      tabel: {
        judul: "Atribut Set-Cookie",
        kolom: ["Atribut", "Arti", "Anjuran"],
        baris: [
          ["HttpOnly", "JavaScript di halaman tidak bisa membaca cookie", "Selalu untuk cookie session, mengurangi dampak XSS."],
          ["Secure", "Hanya dikirim lewat HTTPS", "Selalu di produksi."],
          ["SameSite=Lax", "Tidak dikirim pada POST lintas situs", "Default aman; Strict lebih ketat, None wajib Secure."],
          ["Max-Age / Expires", "Umur cookie dalam detik / tanggal kedaluwarsa", "Tanpa keduanya cookie hilang saat browser ditutup."],
          ["Path", "Path yang boleh menerima cookie", "Umumnya / agar berlaku se-situs."],
          ["Domain", "Domain yang boleh menerima cookie", "Biarkan default host saat ini kecuali perlu subdomain."],
        ],
      },
      hasil:
        "Server mengenali pengguna dari session_id, mengambil data session dari penyimpanannya (memori, Redis, database), dan tahu siapa yang sedang login tanpa meminta password lagi.",
      contoh: {
        lang: "bash",
        code: `curl -i -c cookies.txt -X POST https://toko.id/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"budi@contoh.id","password":"rahasia"}'
curl -b cookies.txt https://toko.id/profil`,
        output: `Set-Cookie: session_id=abc123; Path=/; HttpOnly; Secure; SameSite=Lax
{"id":7,"nama":"Budi"}`,
      },
      error: [
        ["Cookie tidak terkirim setelah login", "Periksa atribut Secure di http lokal, Path yang terlalu sempit, dan domain yang tidak cocok."],
        ["Login hilang setiap server restart", "Session disimpan di memori proses. Pindah ke Redis atau database untuk produksi."],
        ["CSRF: aksi terjadi tanpa sepengetahuan pengguna", "Cookie terkirim otomatis lintas situs. Pakai SameSite dan token CSRF untuk form."],
      ],
      catatan: [
        "Isi cookie terlihat pengguna, jangan menaruh data sensitif atau bisa ditebak di dalamnya; ID acak panjang saja.",
        "API untuk mobile umumnya memakai token Authorization, bukan cookie, karena tidak ada browser yang mengelola cookie.",
        "Logout harus menghapus session di server dan mengosongkan cookie, bukan hanya salah satu.",
      ],
      refs: [
        ["MDN, Using HTTP cookies", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"],
        ["MDN, Set-Cookie header", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie"],
      ],
    },
    {
      definisi:
        "curl adalah alat baris perintah untuk mengirim request HTTP persis seperti yang kamu tulis, tanpa browser. Backend developer memakainya untuk menguji API, mereproduksi bug, dan memeriksa header serta status apa adanya. Hampir semua dokumentasi API memberi contoh dalam curl.",
      sintaks: {
        lang: "bash",
        code: `curl [opsi] URL
curl https://api.toko.id/produk
curl -i https://api.toko.id/produk/42
curl -X POST https://api.toko.id/produk -H "Content-Type: application/json" -d '{"nama":"Teh","harga":25000}'`,
      },
      tabel: {
        judul: "Opsi curl yang paling sering dipakai",
        kolom: ["Opsi", "Arti", "Contoh"],
        baris: [
          ["-i", "Tampilkan header response juga", "curl -i URL"],
          ["-X METHOD", "Tentukan method", "curl -X DELETE URL/produk/42"],
          ["-H \"Nama: nilai\"", "Tambah header request", "-H \"Authorization: Bearer token\""],
          ["-d 'data'", "Kirim body; otomatis membuat method POST", "-d '{\"nama\":\"Teh\"}'"],
          ["-o berkas", "Simpan body ke berkas", "curl -o produk.json URL"],
          ["-s", "Diam: sembunyikan progress meter", "curl -s URL | jq ."],
          ["-w format", "Cetak info setelah selesai", "-w \"\\n%{http_code}\\n\""],
          ["-v", "Verbose: lihat request dan response mentah", "curl -v URL"],
          ["-c / -b berkas", "Simpan / kirim cookie dari berkas", "curl -c cookies.txt URL"],
        ],
      },
      hasil:
        "Body response tercetak ke terminal. Dengan -i kamu juga melihat status dan header, persis yang diterima client sungguhan.",
      contoh: {
        lang: "bash",
        code: `curl -s -w "\\nStatus: %{http_code}\\n" https://api.toko.id/produk/42`,
        output: `{"id":42,"nama":"Kopi Arabika","harga":85000}
Status: 200`,
      },
      error: [
        ["Query string terpotong di tanda &", "Shell menafsirkan &. Bungkus seluruh URL dengan tanda kutip ganda."],
        ["JSON body rusak karena kutip", "Bungkus body dengan kutip tunggal dan JSON memakai kutip ganda di dalamnya."],
        ["curl: (7) Failed to connect", "Server tidak jalan atau port salah. Periksa backend lokalmu lebih dulu."],
      ],
      catatan: [
        "curl tidak menganggap status 404/500 sebagai kegagalan perintah; tambahkan --fail bila skrip harus berhenti saat error HTTP.",
        "Token di perintah curl tercatat di riwayat shell. Untuk rahasia sungguhan, baca dari environment variable.",
        "Pasangkan dengan jq untuk memformat dan menyaring JSON response.",
      ],
      refs: [
        ["curl, man page resmi", "https://curl.se/docs/manpage.html"],
        ["curl, HTTP scripting", "https://curl.se/docs/httpscripting.html"],
      ],
    },
  ],
  "git-terminal": [
    {
      definisi:
        "Terminal adalah cara mengendalikan komputer lewat perintah teks. Backend developer hidup di sini: menjalankan server, melihat log, mengelola berkas, dan memakai Git. Empat perintah navigasi dasarnya pwd (di mana saya), ls (isi folder), cd (pindah folder), dan mkdir (buat folder).",
      sintaks: {
        lang: "bash",
        code: `pwd
ls
ls -la
cd proyek-toko
cd ..
cd ~
mkdir proyek-toko
mkdir -p src/handlers`,
      },
      tabel: {
        judul: "Perintah navigasi dan opsinya",
        kolom: ["Perintah", "Arti", "Opsi penting"],
        baris: [
          ["pwd", "Cetak folder kerja saat ini", "Tanpa opsi untuk pemakaian harian."],
          ["ls", "Daftar isi folder", "-l format panjang, -a termasuk berkas tersembunyi, -h ukuran mudah dibaca."],
          ["cd folder", "Pindah ke folder", "cd .. naik satu tingkat, cd ~ ke home, cd - kembali ke folder sebelumnya."],
          ["mkdir nama", "Buat folder baru", "-p buat sekalian folder induk yang belum ada."],
          ["touch berkas", "Buat berkas kosong / perbarui waktu ubah", "touch main.go"],
          ["rm berkas", "Hapus berkas", "-r hapus folder beserta isinya. Tidak ada tempat sampah, hati-hati."],
          ["cp / mv", "Salin / pindah atau ganti nama", "cp -r untuk folder, mv lama baru untuk rename."],
        ],
      },
      hasil:
        "Setiap perintah mengubah keadaan shell atau berkas dan umumnya diam bila sukses. Prompt kembali berarti perintah selesai; pesan error muncul bila gagal.",
      contoh: {
        lang: "bash",
        code: `mkdir -p proyek-toko/src
cd proyek-toko
pwd
ls -la`,
        output: `/home/budi/proyek-toko
total 12
drwxr-xr-x 3 budi budi 4096 Des 11 23:40 .
drwxr-xr-x 20 budi budi 4096 Des 11 23:40 ..
drwxr-xr-x 2 budi budi 4096 Des 11 23:40 src`,
      },
      error: [
        ["command not found", "Perintah tidak terpasang atau salah ketik. Periksa ejaan, lalu pasang programnya bila memang belum ada."],
        ["No such file or directory", "Path salah atau kamu berada di folder yang keliru. Jalankan pwd dan ls untuk orientasi."],
        ["Permission denied", "Berkas/folder tidak boleh diakses user ini. Periksa kepemilikan dengan ls -l, jangan asal sudo."],
      ],
      catatan: [
        "Path absolut diawali / dari akar sistem, path relatif dihitung dari folder kerja saat ini.",
        "Tombol Tab melengkapi nama berkas, panah atas memanggil perintah sebelumnya. Dua kebiasaan ini menghemat banyak waktu.",
        "Nama berkas dengan spasi harus dibungkus tanda kutip, misalnya cd \"proyek toko\".",
      ],
      refs: [
        ["man7.org, ls(1) manual page", "https://man7.org/linux/man-pages/man1/ls.1.html"],
        ["Pro Git, buku resmi Git", "http://git-scm.com/book/en/v2.html"],
      ],
    },
    {
      definisi:
        "cat mencetak isi berkas, echo mencetak teks (dan bisa menulis ke berkas lewat pengalihan), grep menyaring baris yang cocok dengan pola. Bertiga mereka alat bedah cepat untuk konfigurasi dan log: baca berkas, cari baris error, tulis berkas kecil tanpa membuka editor.",
      sintaks: {
        lang: "bash",
        code: `cat config.yaml
echo "PORT=3000" > .env
echo "DEBUG=true" >> .env
grep "ERROR" app.log
grep -rn "TODO" src/
cat app.log | grep "500" | tail -20`,
      },
      tabel: {
        judul: "Perintah dan operatornya",
        kolom: ["Perintah / operator", "Arti", "Catatan"],
        baris: [
          ["cat berkas", "Cetak seluruh isi berkas", "Untuk berkas panjang pakai less, head, atau tail."],
          ["echo teks", "Cetak teks ke terminal", "echo $HOME mencetak isi variabel."],
          ["> berkas", "Tulis output ke berkas, menimpa isi lama", "Berbahaya bila salah berkas, isi lama hilang."],
          [">> berkas", "Tambahkan output ke akhir berkas", "Aman untuk menambah baris konfigurasi."],
          ["grep pola berkas", "Cetak baris yang mengandung pola", "-i abaikan huruf besar-kecil, -n tampilkan nomor baris."],
          ["grep -r pola folder", "Cari rekursif di semua berkas folder", "Tambahkan --include untuk membatasi ekstensi."],
          ["| (pipe)", "Output perintah kiri jadi input perintah kanan", "Fondasi merangkai alat kecil jadi satu alur."],
          ["tail -f berkas", "Ikuti berkas yang terus bertambah", "Cara standar memantau log server langsung."],
        ],
      },
      hasil:
        "Output tercetak ke terminal atau dialihkan ke berkas. grep memberi kode keluar 0 bila menemukan, 1 bila tidak, berguna di skrip.",
      contoh: {
        lang: "bash",
        code: `grep -n "ERROR" app.log`,
        output: `128:2026-12-11T10:02:11 ERROR gagal konek database
431:2026-12-11T10:15:47 ERROR timeout pembayaran`,
      },
      error: [
        ["Berkas konfigurasi kosong setelah echo >", "Operator > menimpa. Bila maksudmu menambah baris, pakai >>."],
        ["grep tidak menemukan apa-apa", "Pola peka huruf besar-kecil secara default. Coba -i, dan periksa kamu mencari di berkas yang benar."],
        ["Output cat membanjiri terminal", "Berkas terlalu panjang. Pakai tail -50 untuk 50 baris terakhir atau less untuk membaca bertahap."],
      ],
      catatan: [
        "Pola grep adalah regex dasar; titik berarti karakter apa pun, jadi cari titik literal dengan \\.",
        "Jangan menulis rahasia lewat echo di server bersama: perintah tercatat di riwayat shell.",
        "2> mengalihkan pesan error, misalnya perintah 2> error.log untuk memisahkan log kegagalan.",
      ],
      refs: [
        ["man7.org, grep(1) manual page", "https://man7.org/linux/man-pages/man1/grep.1.html"],
        ["Pro Git, buku resmi Git", "http://git-scm.com/book/en/v2.html"],
      ],
    },
    {
      definisi:
        "Git mencatat riwayat perubahan proyek sebagai rangkaian commit. Alur dasarnya tiga tahap: ubah berkas di working tree, pilih perubahan yang masuk lewat git add ke staging area, lalu simpan permanen sebagai commit dengan git commit. git status menunjukkan keadaan di setiap tahap.",
      sintaks: {
        lang: "bash",
        code: `git init
git status
git add main.go
git add .
git commit -m "feat: endpoint produk pertama"
git log --oneline`,
      },
      tabel: {
        judul: "Perintah alur dasar",
        kolom: ["Perintah", "Arti", "Catatan"],
        baris: [
          ["git init", "Buat repository baru di folder ini", "Membuat folder .git berisi seluruh riwayat."],
          ["git status", "Lihat berkas berubah, ter-stage, belum terlacak", "Jalankan sesering mungkin, ini kompasmu."],
          ["git add berkas", "Masukkan perubahan ke staging", "git add . memasukkan semua, periksa dulu dengan status."],
          ["git commit -m \"pesan\"", "Simpan staging sebagai commit", "Pesan singkat menjelaskan kenapa, bukan hanya apa."],
          ["git diff", "Lihat perubahan belum ter-stage", "git diff --staged untuk yang sudah ter-stage."],
          ["git log --oneline", "Riwayat commit ringkas", "Tambahkan -5 untuk lima terakhir."],
        ],
      },
      hasil:
        "Setiap commit punya hash unik, penulis, waktu, dan potret isi proyek saat itu. Kamu bisa kembali ke titik mana pun tanpa kehilangan pekerjaan lain.",
      contoh: {
        lang: "bash",
        code: `git init
echo "package main" > main.go
git add main.go
git commit -m "chore: mulai proyek toko"
git log --oneline`,
        output: `Initialized empty Git repository in /home/budi/proyek-toko/.git/
[main (root-commit) a1b2c3d] chore: mulai proyek toko
 1 file changed, 1 insertion(+)
a1b2c3d chore: mulai proyek toko`,
      },
      error: [
        ["Please tell me who you are", "Identitas Git belum diatur. Jalankan git config --global user.name dan user.email sekali saja."],
        ["nothing to commit, working tree clean", "Belum ada perubahan ter-stage. Ubah berkas lalu git add dulu."],
        ["fatal: not a git repository", "Kamu di luar folder proyek. cd ke folder yang punya .git, atau git init bila memang proyek baru."],
      ],
      catatan: [
        "Commit kecil dan sering lebih mudah ditinjau dan dibatalkan daripada satu commit raksasa.",
        "Staging memungkinkan satu sesi kerja dipecah jadi beberapa commit logis.",
        "Jangan pernah commit berkas .env berisi rahasia; sekali masuk riwayat, menghapusnya sulit.",
      ],
      refs: [
        ["Dokumentasi Git, git-init", "https://git-scm.com/docs/git-init"],
        ["Pro Git, buku resmi Git", "http://git-scm.com/book/en/v2.html"],
      ],
    },
    {
      definisi:
        ".gitignore adalah daftar pola berkas yang sengaja tidak dilacak Git: hasil build, dependensi, berkas rahasia, dan sampah editor. git log menampilkan riwayat commit untuk menelusuri kapan dan kenapa sesuatu berubah.",
      sintaks: {
        lang: "bash",
        code: `# .gitignore
node_modules/
dist/
.env
*.log
.DS_Store

git log --oneline -10
git log --oneline --graph --all
git show a1b2c3d`,
      },
      tabel: {
        judul: "Pola .gitignore dan opsi log",
        kolom: ["Pola / opsi", "Arti", "Contoh"],
        baris: [
          ["nama/", "Abaikan folder bernama itu di mana pun", "node_modules/"],
          ["*.log", "Abaikan semua berkas berakhiran .log", "app.log, error.log"],
          ["/dist", "Hanya folder dist di akar repo", "Tidak mengenai src/dist"],
          ["!penting.log", "Pengecualian: tetap lacak berkas ini", "Membatalkan pola sebelumnya"],
          ["git log --oneline", "Satu baris per commit", "Hash pendek plus pesan"],
          ["git log --graph --all", "Gambar cabang semua branch", "Melihat bentuk riwayat tim"],
          ["git show <hash>", "Detail satu commit beserta diff-nya", "git show HEAD untuk commit terakhir"],
        ],
      },
      hasil:
        "Repository bersih dari berkas turunan dan rahasia, ukuran clone kecil, dan riwayat mudah dibaca manusia maupun alat lain.",
      contoh: {
        lang: "bash",
        code: `printf "node_modules/\\n.env\\n" > .gitignore
git status --short
git log --oneline -3`,
        output: `?? .gitignore
f3e2d1c feat: validasi DTO produk
b7a8c9d feat: endpoint daftar produk
a1b2c3d chore: mulai proyek toko`,
      },
      error: [
        ["Berkas tetap terlacak padahal sudah di .gitignore", ".gitignore hanya untuk berkas yang belum terlacak. Keluarkan dulu: git rm --cached berkas."],
        ["Rahasia terlanjur ter-commit", "Menghapus dari commit berikutnya tidak menghapus riwayat. Ganti rahasianya (rotasi) dan bersihkan riwayat bila perlu."],
        ["git log membuka pager yang membingungkan", "Tekan q untuk keluar. Tambahkan --oneline agar ringkas."],
      ],
      catatan: [
        "Tulis .gitignore sejak commit pertama, sebelum berkas sampah sempat terlacak.",
        "Setiap bahasa/framework punya templat .gitignore baku; mulai dari sana lalu sesuaikan.",
        ".env.example berisi nama variabel tanpa nilai rahasia aman dan berguna untuk dilacak.",
      ],
      refs: [
        ["Dokumentasi Git, gitignore", "https://git-scm.com/docs/gitignore"],
        ["Dokumentasi Git, git-log", "https://git-scm.com/docs/git-log"],
      ],
    },
    {
      definisi:
        "Branch adalah penunjuk bergerak ke rangkaian commit, memungkinkanmu mengerjakan fitur terpisah tanpa mengganggu main. Merge menggabungkan branch kembali. Model ini membuat banyak orang bisa bekerja bersamaan pada proyek yang sama dengan aman.",
      sintaks: {
        lang: "bash",
        code: `git branch
git switch -c fitur/keranjang
git switch main
git merge fitur/keranjang
git branch -d fitur/keranjang`,
      },
      tabel: {
        judul: "Perintah branch dan merge",
        kolom: ["Perintah", "Arti", "Catatan"],
        baris: [
          ["git branch", "Daftar branch lokal, bintang menandai yang aktif", "git branch -a termasuk branch remote."],
          ["git switch -c nama", "Buat branch baru dan pindah ke sana", "Cara modern pengganti checkout -b."],
          ["git switch nama", "Pindah branch", "Perubahan belum commit ikut terbawa bila tidak bentrok."],
          ["git merge nama", "Gabungkan branch itu ke branch aktif", "Fast-forward bila main belum bergerak, merge commit bila bercabang."],
          ["git branch -d nama", "Hapus branch yang sudah ter-merge", "-D memaksa hapus walau belum ter-merge."],
          ["git log --graph --all --oneline", "Lihat bentuk percabangan", "Wajib sebelum merge besar."],
        ],
      },
      hasil:
        "Fitur selesai di branch-nya, ter-merge ke main, lalu branch dihapus. Riwayat main tetap lurus dan bisa dirilis kapan pun.",
      contoh: {
        lang: "bash",
        code: `git switch -c fitur/keranjang
echo "// keranjang" >> main.go
git add main.go && git commit -m "feat: keranjang belanja"
git switch main
git merge fitur/keranjang`,
        output: `Switched to a new branch 'fitur/keranjang'
[fitur/keranjang c4d5e6f] feat: keranjang belanja
Switched to branch 'main'
Updating a1b2c3d..c4d5e6f
Fast-forward`,
      },
      error: [
        ["Perubahan lokal akan tertimpa saat switch", "Commit atau stash dulu perubahanmu sebelum pindah branch."],
        ["Merge conflict", "Dua branch mengubah baris yang sama. Selesaikan manual, lesson konflik membahasnya tuntas."],
        ["Bekerja langsung di main lalu menyesal", "Buat branch dari keadaan sekarang: git switch -c fitur/x, commit di sana, main tetap bersih."],
      ],
      catatan: [
        "Branch di Git murah: hanya penunjuk 41 byte. Buat branch per fitur atau perbaikan.",
        "Nama branch yang jelas membantu tim: fitur/keranjang, fix/login-timeout.",
        "Perbarui branch fitur dari main secara berkala agar merge akhir tidak meledak.",
      ],
      refs: [
        ["Dokumentasi Git, git-branch", "https://git-scm.com/docs/git-branch"],
        ["Dokumentasi Git, git-merge", "https://git-scm.com/docs/git-merge"],
      ],
    },
    {
      definisi:
        "Remote adalah salinan repository di server lain, umumnya GitHub. clone menyalin repo remote ke komputermu, push mengirim commit lokal ke remote, pull mengambil commit remote dan menggabungkannya. Remote bawaan hasil clone bernama origin.",
      sintaks: {
        lang: "bash",
        code: `git clone https://github.com/Argiiahm/soloco.git
git remote -v
git push origin main
git push -u origin fitur/keranjang
git pull`,
      },
      tabel: {
        judul: "Perintah remote",
        kolom: ["Perintah", "Arti", "Catatan"],
        baris: [
          ["git clone URL", "Salin repo beserta seluruh riwayatnya", "Otomatis membuat remote origin dan branch main lokal."],
          ["git remote -v", "Lihat alamat fetch dan push", "Periksa bila push pergi ke tempat yang salah."],
          ["git push origin main", "Kirim commit main ke remote", "Ditolak bila remote punya commit yang belum kamu punya."],
          ["git push -u origin branch", "Push sekaligus kaitkan branch lokal-remote", "Setelahnya cukup git push dan git pull."],
          ["git fetch", "Ambil commit remote tanpa menggabungkan", "Aman untuk mengintip sebelum merge."],
          ["git pull", "Fetch lalu merge branch remote", "Jalankan sebelum mulai bekerja setiap hari."],
        ],
      },
      hasil:
        "Kode tersimpan aman di server, bisa dikerjakan dari komputer lain, dan siap ditinjau tim lewat pull request.",
      contoh: {
        lang: "bash",
        code: `git switch -c fitur/pencarian
git add . && git commit -m "feat: pencarian produk"
git push -u origin fitur/pencarian`,
        output: `Enumerating objects: 5, done.
To https://github.com/budi/proyek-toko.git
 * [new branch]      fitur/pencarian -> fitur/pencarian
branch 'fitur/pencarian' set up to track 'origin/fitur/pencarian'.`,
      },
      error: [
        ["rejected, fetch first / non-fast-forward", "Remote lebih maju dari lokalmu. git pull dulu, selesaikan bila konflik, lalu push lagi."],
        ["Permission denied (publickey) / 403", "Kredensial tidak diterima. Periksa akun, SSH key, atau izin repo yang dipilih."],
        ["Push ke branch yang salah", "Periksa git branch dan remote -v sebelum push; branch aktif adalah yang terkirim."],
      ],
      catatan: [
        "Jangan force push ke branch bersama tanpa kesepakatan tim; riwayat orang lain bisa hilang.",
        "Pull sebelum push adalah kebiasaan yang mencegah sebagian besar penolakan.",
        "Repo publik berarti semua orang bisa membaca kode dan riwayatnya, termasuk rahasia yang terlanjur masuk.",
      ],
      refs: [
        ["Dokumentasi Git, git-clone", "https://git-scm.com/docs/git-clone"],
        ["Dokumentasi Git, git-push", "https://git-scm.com/docs/git-push"],
        ["Dokumentasi Git, git-pull", "https://git-scm.com/docs/git-pull"],
      ],
    },
    {
      definisi:
        "Undo yang aman bergantung pada tahapnya. Perubahan belum ter-stage dibuang dengan git restore. Commit yang sudah ter-push dibatalkan dengan git revert yang membuat commit pembalik, tanpa menulis ulang riwayat bersama. git reset mengubah riwayat dan hanya aman untuk commit lokal yang belum dibagikan.",
      sintaks: {
        lang: "bash",
        code: `git restore main.go
git restore --staged main.go
git revert HEAD
git reset --soft HEAD~1
git commit --amend`,
      },
      tabel: {
        judul: "Pilih alat undo yang tepat",
        kolom: ["Situasi", "Perintah", "Efek"],
        baris: [
          ["Berkas berubah, belum di-add, mau dibuang", "git restore berkas", "Kembali ke versi commit terakhir. Perubahan hilang permanen."],
          ["Sudah di-add, mau keluarkan dari staging", "git restore --staged berkas", "Perubahan tetap ada di working tree, hanya batal ter-stage."],
          ["Commit terakhir salah pesan, belum push", "git commit --amend", "Menulis ulang commit terakhir."],
          ["Commit sudah ter-push dan ternyata salah", "git revert HEAD", "Commit baru yang membalikkan perubahan. Aman untuk tim."],
          ["Commit lokal mau dibongkar, perubahan dipertahankan", "git reset --soft HEAD~1", "Commit hilang, perubahan kembali ke staging."],
          ["Commit lokal mau dibuang total", "git reset --hard HEAD~1", "Commit dan perubahannya hilang. Paling berbahaya."],
        ],
      },
      hasil:
        "Kesalahan terkoreksi tanpa merusak riwayat orang lain. Prinsipnya: riwayat yang sudah dibagikan tidak ditulis ulang, dibalik dengan commit baru.",
      contoh: {
        lang: "bash",
        code: `git log --oneline -2
git revert HEAD --no-edit
git log --oneline -3`,
        output: `c4d5e6f feat: diskon otomatis
a1b2c3d feat: endpoint produk
[main e7f8a9b] Revert "feat: diskon otomatis"
e7f8a9b Revert "feat: diskon otomatis"
c4d5e6f feat: diskon otomatis
a1b2c3d feat: endpoint produk`,
      },
      error: [
        ["git restore membuang pekerjaan yang masih dibutuhkan", "Restore tidak bisa di-undo. Periksa git diff dulu, atau stash sebagai cadangan."],
        ["Reset --hard pada commit yang sudah ter-push", "Lokal dan remote berpisah; push berikutnya ditolak dan tim kebingungan. Pakai revert."],
        ["Amend setelah push", "Hash commit berubah, remote menolak. Amend hanya untuk commit yang belum dibagikan."],
      ],
      catatan: [
        "git reflog mencatat perpindahan HEAD dan sering bisa menyelamatkan commit yang ter-reset.",
        "HEAD~1 berarti satu commit sebelum HEAD, HEAD~3 tiga commit sebelumnya.",
        "Ragu memilih? Revert hampir selalu pilihan aman.",
      ],
      refs: [
        ["Dokumentasi Git, git-restore", "https://git-scm.com/docs/git-restore"],
        ["Dokumentasi Git, git-revert", "https://git-scm.com/docs/git-revert"],
      ],
    },
    {
      definisi:
        "Konflik merge terjadi bila dua branch mengubah bagian yang sama dan Git tidak bisa memutuskan sendiri. Git menandai bagian itu di berkas dan menunggu manusia memilih. Stash menyimpan perubahan setengah jadi ke laci sementara agar kamu bisa pindah konteks dengan bersih.",
      sintaks: {
        lang: "bash",
        code: `git merge fitur/harga
# CONFLICT (content): Merge conflict in main.go
git status
# sunting berkas, hapus penanda konflik
git add main.go
git commit

git stash push -m "setengah jadi"
git stash list
git stash pop`,
      },
      tabel: {
        judul: "Penanda konflik dan perintah stash",
        kolom: ["Penanda / perintah", "Arti", "Tindakan"],
        baris: [
          ["<<<<<<< HEAD", "Awal versi branch aktifmu", "Baca dan bandingkan."],
          ["=======", "Pemisah dua versi", "Di atas versi kamu, di bawah versi yang masuk."],
          [">>>>>>> fitur/harga", "Akhir versi branch yang di-merge", "Pilih, gabungkan, lalu hapus semua penanda."],
          ["git merge --abort", "Batalkan merge, kembali seperti semula", "Jalan keluar aman bila konflik terlalu besar."],
          ["git stash push -m pesan", "Simpan perubahan belum commit ke laci", "Working tree bersih untuk pindah branch."],
          ["git stash pop", "Kembalikan stash terakhir dan hapus dari laci", "Bisa konflik juga bila berkas berubah."],
          ["git stash list / drop", "Lihat / buang isi laci", "Bersihkan stash lama secara berkala."],
        ],
      },
      hasil:
        "Konflik selesai menjadi satu versi yang disepakati, ter-commit sebagai merge commit. Stash membuat konteks berpindah tanpa commit setengah jadi.",
      contoh: {
        lang: "bash",
        code: `cat main.go`,
        output: `<<<<<<< HEAD
harga := 85000
=======
harga := 79000 // promo
>>>>>>> fitur/harga`,
      },
      error: [
        ["Penanda konflik ikut ter-commit", "Cari <<<<<<< di seluruh proyek sebelum commit; editor dan git diff --check membantu."],
        ["Memilih satu versi membuang perbaikan lain", "Baca kedua sisi dan riwayatnya; sering jawaban benar adalah gabungan, bukan salah satu."],
        ["Stash terlupakan berbulan-bulan", "git stash list secara berkala; stash bukan tempat penyimpanan jangka panjang."],
      ],
      catatan: [
        "Konflik kecil dan sering lebih sehat daripada konflik raksasa di akhir bulan.",
        "Setelah menyelesaikan konflik, jalankan test sebelum commit merge.",
        "Berkas biner dan lockfile sering lebih mudah diselesaikan dengan mengambil satu versi utuh lalu generate ulang.",
      ],
      refs: [
        ["Dokumentasi Git, git-merge", "https://git-scm.com/docs/git-merge"],
        ["Dokumentasi Git, git-stash", "https://git-scm.com/docs/git-stash"],
      ],
    },
  ],
  "database-sql": [
    {
      definisi:
        "Database relasional menyimpan data dalam tabel: kolom adalah atribut bertipe tetap, baris adalah satu catatan. CREATE TABLE mendefinisikan struktur itu sekali di awal. PostgreSQL menegakkan tipe dan aturan di level database, jadi data kotor tertolak sebelum masuk, bukan ditemukan belakangan di aplikasi.",
      sintaks: {
        lang: "sql",
        code: `CREATE TABLE produk (
  id     BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nama   TEXT NOT NULL,
  harga  INTEGER NOT NULL CHECK (harga >= 0),
  stok   INTEGER NOT NULL DEFAULT 0,
  dibuat TIMESTAMPTZ NOT NULL DEFAULT now()
);`,
      },
      tabel: {
        judul: "Tipe kolom PostgreSQL yang paling sering dipakai",
        kolom: ["Tipe", "Untuk apa", "Catatan"],
        baris: [
          ["BIGINT / INTEGER", "Angka bulat: id, harga rupiah, stok", "INTEGER sampai 2,1 miliar; id pakai BIGINT agar tidak mentok."],
          ["TEXT", "Teks bebas: nama, deskripsi, email", "Tidak perlu VARCHAR(n) kecuali batasnya aturan bisnis."],
          ["BOOLEAN", "true / false: aktif, lunas", "Boleh NULL berarti belum diketahui, beda dari false."],
          ["TIMESTAMPTZ", "Waktu dengan zona waktu", "Simpan waktu dunia nyata selalu dengan zona; tampilkan sesuai zona pengguna."],
          ["NUMERIC(12,2)", "Angka desimal persis: uang berkoma, kurs", "Hindari FLOAT untuk uang karena galat pembulatan."],
          ["UUID", "Identitas acak global", "Bagus untuk id publik, lebih besar dari BIGINT."],
          ["JSONB", "Dokumen JSON yang bisa di-query", "Untuk data fleksibel; kolom biasa tetap lebih baik untuk data inti."],
        ],
      },
      hasil:
        "Tabel tercipta kosong dengan aturan yang ditegakkan database. PRIMARY KEY menjamin tiap baris punya identitas unik dan tidak kosong.",
      contoh: {
        lang: "sql",
        code: `CREATE TABLE kategori (
  id   BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nama TEXT NOT NULL UNIQUE
);
\\d kategori`,
        output: `CREATE TABLE
            Table "public.kategori"
 Column |  Type  | Nullable |      Default
--------+--------+----------+-------------------
 id     | bigint | not null | generated always as identity
 nama   | text   | not null |
Indexes:
    "kategori_pkey" PRIMARY KEY, btree (id)
    "kategori_nama_key" UNIQUE CONSTRAINT, btree (nama)`,
      },
      error: [
        ["relation \"produk\" already exists", "Tabel sudah ada. Periksa dengan \\dt, atau pakai CREATE TABLE IF NOT EXISTS untuk skrip yang diulang."],
        ["type \"string\" does not exist", "Itu tipe bahasa pemrograman. Di PostgreSQL teks adalah TEXT."],
        ["syntax error at or near \")\"", "Koma menggantung setelah kolom terakhir, atau kurung tidak seimbang."],
      ],
      catatan: [
        "Nama tabel dan kolom huruf kecil dengan garis bawah (snake_case); PostgreSQL melipat nama tanpa kutip jadi huruf kecil.",
        "Rancang skema sebelum data masuk: mengubah struktur tabel berisi jutaan baris jauh lebih mahal.",
        "Setiap tabel hampir selalu butuh primary key, walau kelihatannya tidak.",
      ],
      refs: [
        ["PostgreSQL, CREATE TABLE", "https://www.postgresql.org/docs/current/sql-createtable.html"],
        ["PostgreSQL, Data Types", "https://www.postgresql.org/docs/current/datatype.html"],
      ],
    },
    {
      definisi:
        "INSERT menambah baris baru ke tabel. Kamu menyebut kolom yang diisi dan nilainya; kolom lain memakai DEFAULT atau NULL. Klausa RETURNING mengembalikan baris yang baru dibuat, termasuk id hasil generate, dalam satu perjalanan ke database.",
      sintaks: {
        lang: "sql",
        code: `INSERT INTO produk (nama, harga, stok)
VALUES ('Kopi Arabika', 85000, 12)
RETURNING id, nama;

INSERT INTO produk (nama, harga, stok) VALUES
  ('Teh Melati', 25000, 30),
  ('Gula Aren', 18000, 50);`,
      },
      tabel: {
        judul: "Bagian INSERT",
        kolom: ["Bagian", "Arti", "Catatan"],
        baris: [
          ["INSERT INTO tabel (kolom...)", "Kolom yang akan diisi, urutannya bebas", "Selalu sebut kolomnya; jangan bergantung urutan tabel."],
          ["VALUES (...), (...)", "Satu kelompok nilai per baris", "Banyak baris sekaligus jauh lebih cepat daripada satu-satu."],
          ["DEFAULT", "Pakai nilai bawaan kolom", "Juga terjadi otomatis bila kolom tidak disebut."],
          ["RETURNING kolom", "Kembalikan baris hasil insert", "Cara bersih mengambil id baru untuk response API."],
          ["ON CONFLICT ... DO NOTHING", "Abaikan baris yang bentrok unik", "Berguna untuk impor data yang mungkin dobel."],
          ["ON CONFLICT (kolom) DO UPDATE", "Upsert: insert atau perbarui bila bentrok", "Pola umum sinkronisasi data."],
        ],
      },
      hasil:
        "Database melaporkan jumlah baris yang masuk, misalnya INSERT 0 2. Dengan RETURNING, aplikasi langsung menerima id dan nilai default tanpa SELECT tambahan.",
      contoh: {
        lang: "sql",
        code: `INSERT INTO produk (nama, harga, stok)
VALUES ('Kopi Robusta', 62000, 20)
RETURNING id, nama, dibuat;`,
        output: ` id |     nama     |            dibuat
----+--------------+-------------------------------
  3 | Kopi Robusta | 2026-12-11 23:45:00.123456+07
(1 row)`,
      },
      error: [
        ["null value in column \"nama\" violates not-null constraint", "Kolom wajib tidak diisi dan tidak punya default. Lengkapi nilainya."],
        ["duplicate key value violates unique constraint", "Nilai unik sudah ada, misalnya email sama. Tangani sebagai konflik 409 di API."],
        ["invalid input syntax for type integer", "Teks masuk ke kolom angka. Periksa tipe data dari aplikasi, jangan kirim string angka mentah tanpa validasi."],
      ],
      catatan: [
        "String SQL memakai kutip tunggal; kutip ganda untuk nama kolom/tabel.",
        "Dari aplikasi, selalu pakai parameter ($1, $2), jangan menempel nilai ke teks SQL: itu celah SQL injection.",
        "Insert massal ribuan baris: satu INSERT banyak VALUES atau COPY, bukan loop satu-satu.",
      ],
      refs: [
        ["PostgreSQL, INSERT", "https://www.postgresql.org/docs/current/sql-insert.html"],
      ],
    },
    {
      definisi:
        "SELECT membaca data. WHERE menyaring baris dengan kondisi boolean. Urutan penulisan klausa tetap: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT, walau urutan eksekusi logisnya berbeda. Menguasai WHERE berarti menguasai separuh SQL harian.",
      sintaks: {
        lang: "sql",
        code: `SELECT id, nama, harga
FROM produk
WHERE harga BETWEEN 20000 AND 90000
  AND stok > 0
  AND nama ILIKE '%kopi%';`,
      },
      tabel: {
        judul: "Operator WHERE yang penting",
        kolom: ["Operator", "Arti", "Contoh"],
        baris: [
          ["=, <>, <, >, <=, >=", "Perbandingan biasa", "harga >= 50000"],
          ["AND / OR / NOT", "Gabungan logika", "stok > 0 AND harga < 100000"],
          ["BETWEEN a AND b", "Rentang inklusif kedua ujung", "harga BETWEEN 20000 AND 90000"],
          ["IN (daftar)", "Salah satu dari daftar nilai", "kategori_id IN (1, 3, 5)"],
          ["LIKE / ILIKE", "Pola teks; % bebas, _ satu karakter", "nama ILIKE '%kopi%' (ILIKE abaikan huruf besar-kecil)"],
          ["IS NULL / IS NOT NULL", "Periksa kosong", "diskon IS NULL. Bukan = NULL, itu tidak pernah benar."],
          ["NOT IN / NOT LIKE", "Negasi daftar dan pola", "status NOT IN ('batal', 'kedaluwarsa')"],
        ],
      },
      hasil:
        "Himpunan baris yang memenuhi kondisi, hanya kolom yang diminta. Tanpa WHERE, seluruh tabel dikembalikan.",
      contoh: {
        lang: "sql",
        code: `SELECT nama, harga, stok
FROM produk
WHERE stok > 0 AND harga < 70000
ORDER BY harga;`,
        output: `     nama     | harga | stok
--------------+-------+------
 Gula Aren    | 18000 |   50
 Teh Melati   | 25000 |   30
 Kopi Robusta | 62000 |   20
(3 rows)`,
      },
      error: [
        ["Hasil kosong padahal data ada", "Periksa huruf besar-kecil pada =, spasi tersembunyi, dan kondisi AND yang saling meniadakan."],
        ["WHERE diskon = NULL tidak menemukan apa-apa", "Perbandingan dengan NULL menghasilkan tidak diketahui. Pakai IS NULL."],
        ["column \"harga\" does not exist", "Salah nama kolom atau tabel. Lihat struktur dengan \\d produk."],
      ],
      catatan: [
        "SELECT * nyaman untuk eksplorasi, tetapi di kode aplikasi sebut kolomnya agar perubahan skema tidak mengejutkan.",
        "Kondisi OR dengan AND perlu kurung yang jelas: AND mengikat lebih kuat daripada OR.",
        "ILIKE '%kata%' tidak memakai index biasa; untuk pencarian teks besar ada full-text search.",
      ],
      refs: [
        ["PostgreSQL, SELECT", "https://www.postgresql.org/docs/current/sql-select.html"],
      ],
    },
    {
      definisi:
        "ORDER BY mengurutkan hasil, LIMIT membatasi jumlah baris, OFFSET melewati sejumlah baris di awal. Bertiga mereka fondasi pagination daftar produk, pesanan, dan halaman admin. Tanpa ORDER BY, urutan baris tidak dijamin apa pun.",
      sintaks: {
        lang: "sql",
        code: `SELECT id, nama, harga
FROM produk
ORDER BY harga DESC, id ASC
LIMIT 20 OFFSET 40;`,
      },
      tabel: {
        judul: "Klausa urut dan batasi",
        kolom: ["Klausa", "Arti", "Catatan"],
        baris: [
          ["ORDER BY kolom ASC", "Urut menaik, ini default", "ASC boleh tidak ditulis."],
          ["ORDER BY kolom DESC", "Urut menurun", "Terbaru/termahal di atas."],
          ["ORDER BY a, b", "Urut a, seri dipecahkan b", "Tambahkan id sebagai penentu akhir agar stabil."],
          ["NULLS FIRST / LAST", "Posisi nilai NULL dalam urutan", "Default DESC menaruh NULL di awal."],
          ["LIMIT n", "Ambil paling banyak n baris", "Selalu pasangkan dengan ORDER BY."],
          ["OFFSET n", "Lewati n baris pertama", "Halaman ke-k: OFFSET (k-1) * per_halaman."],
        ],
      },
      hasil:
        "Jendela baris yang terurut pasti. Untuk halaman 3 berisi 20 per halaman: LIMIT 20 OFFSET 40.",
      contoh: {
        lang: "sql",
        code: `SELECT nama, harga FROM produk
ORDER BY harga DESC
LIMIT 2;`,
        output: `     nama      | harga
---------------+-------
 Kopi Arabika  | 85000
 Kopi Robusta  | 62000
(2 rows)`,
      },
      error: [
        ["Baris yang sama muncul di dua halaman", "Urutan tidak stabil karena nilai seri. Tambahkan kunci unik sebagai urutan terakhir, misalnya id."],
        ["OFFSET besar makin lambat", "Database tetap membaca baris yang dilewati. Untuk data besar pakai keyset pagination: WHERE id > terakhir."],
        ["Hasil berubah-ubah tanpa ORDER BY", "Itu perilaku yang sah. Database bebas mengembalikan urutan apa pun tanpa ORDER BY."],
      ],
      catatan: [
        "LIMIT tanpa ORDER BY mengambil baris sembarang, bukan yang terbaru.",
        "Hitung total halaman dengan COUNT(*) terpisah, atau ambil per_halaman+1 baris untuk tahu ada halaman berikutnya.",
        "Batasi per_halaman maksimum di API agar client tidak meminta sejuta baris sekaligus.",
      ],
      refs: [
        ["PostgreSQL, LIMIT and OFFSET", "https://www.postgresql.org/docs/current/queries-limit.html"],
        ["PostgreSQL, SELECT", "https://www.postgresql.org/docs/current/sql-select.html"],
      ],
    },
    {
      definisi:
        "UPDATE mengubah baris yang sudah ada, DELETE menghapusnya. Keduanya memakai WHERE untuk menentukan sasaran. Tanpa WHERE, seluruh tabel kena. Inilah dua perintah paling berbahaya di SQL harian, dan kedisiplinan WHERE adalah pengamannya.",
      sintaks: {
        lang: "sql",
        code: `UPDATE produk
SET harga = 79000, stok = stok - 1
WHERE id = 42
RETURNING id, nama, harga, stok;

DELETE FROM produk
WHERE id = 42
RETURNING id;`,
      },
      tabel: {
        judul: "Bagian UPDATE dan DELETE",
        kolom: ["Bagian", "Arti", "Catatan"],
        baris: [
          ["SET kolom = nilai", "Nilai baru; boleh memakai nilai lama", "stok = stok - 1 aman dari race dibanding baca-lalu-tulis di aplikasi."],
          ["WHERE kondisi", "Baris sasaran", "Hampir selalu berdasarkan primary key atau kondisi bisnis yang sempit."],
          ["RETURNING kolom", "Kembalikan baris yang berubah/terhapus", "Konfirmasi sekaligus data untuk response."],
          ["FROM tabel_lain (UPDATE)", "Ambil nilai dari tabel lain", "UPDATE ... FROM ... WHERE ... untuk update massal berelasi."],
          ["USING tabel_lain (DELETE)", "Saring hapus berdasarkan tabel lain", "DELETE ... USING ... WHERE ..."],
        ],
      },
      hasil:
        "Database melaporkan jumlah baris terpengaruh, misalnya UPDATE 1. Nol baris berarti sasaran tidak ditemukan; API menerjemahkannya menjadi 404.",
      contoh: {
        lang: "sql",
        code: `UPDATE produk SET stok = stok - 2
WHERE id = 42 AND stok >= 2
RETURNING nama, stok;`,
        output: `     nama      | stok
---------------+------
 Kopi Arabika  |   10
(1 row)`,
      },
      error: [
        ["Seluruh tabel berubah/terhapus", "WHERE lupa ditulis. Biasakan menulis WHERE lebih dulu, dan bungkus eksperimen dalam transaksi."],
        ["Stok menjadi negatif", "Tambahkan syarat stok >= jumlah di WHERE dan CHECK (stok >= 0) di skema sebagai pagar terakhir."],
        ["foreign key violation saat DELETE", "Baris masih dirujuk tabel lain, misalnya produk ada di pesanan. Arsipkan (soft delete) atau tangani rujukannya."],
      ],
      catatan: [
        "Uji WHERE yang sama dengan SELECT dulu sebelum UPDATE/DELETE besar.",
        "Soft delete (kolom dihapus_pada) menjaga riwayat untuk data bisnis seperti produk dan pengguna.",
        "Di dalam transaksi, kamu bisa ROLLBACK bila jumlah baris terpengaruh tidak masuk akal.",
      ],
      refs: [
        ["PostgreSQL, UPDATE", "https://www.postgresql.org/docs/current/sql-update.html"],
        ["PostgreSQL, DELETE", "https://www.postgresql.org/docs/current/sql-delete.html"],
      ],
    },
    {
      definisi:
        "Constraint adalah aturan yang ditegakkan database pada data: NOT NULL wajib isi, UNIQUE tidak boleh dobel, CHECK syarat boolean, PRIMARY KEY identitas, FOREIGN KEY rujukan ke tabel lain harus ada. Constraint adalah pagar terakhir yang tetap bekerja walau aplikasi punya bug.",
      sintaks: {
        lang: "sql",
        code: `CREATE TABLE pengguna (
  id       BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email    TEXT NOT NULL UNIQUE,
  umur     INTEGER CHECK (umur >= 0 AND umur <= 150),
  peran    TEXT NOT NULL DEFAULT 'pelanggan'
           CHECK (peran IN ('admin', 'pelanggan'))
);

ALTER TABLE produk
  ADD CONSTRAINT produk_harga_positif CHECK (harga >= 0);`,
      },
      tabel: {
        judul: "Jenis constraint",
        kolom: ["Constraint", "Menjamin", "Contoh pemakaian"],
        baris: [
          ["PRIMARY KEY", "Unik dan tidak kosong, identitas baris", "id di setiap tabel"],
          ["NOT NULL", "Kolom wajib terisi", "nama, email, harga"],
          ["UNIQUE", "Tidak ada dua baris bernilai sama", "email pengguna, kode produk"],
          ["CHECK", "Syarat boolean selalu benar", "harga >= 0, status dalam daftar sah"],
          ["FOREIGN KEY", "Nilai menunjuk baris yang benar-benar ada", "pesanan.pengguna_id ke pengguna.id"],
          ["DEFAULT", "Nilai bawaan bila tidak diisi", "stok 0, dibuat now()"],
          ["EXCLUDE", "Aturan bentrok lanjutan, misalnya rentang waktu tumpang tindih", "Jadwal ruangan tidak boleh dobel"],
        ],
      },
      hasil:
        "Data yang melanggar ditolak dengan error yang menyebut nama constraint-nya. Aplikasi menerjemahkan penolakan itu menjadi pesan yang ramah, misalnya 409 email sudah terdaftar.",
      contoh: {
        lang: "sql",
        code: `INSERT INTO pengguna (email, umur) VALUES ('budi@contoh.id', 25);
INSERT INTO pengguna (email, umur) VALUES ('budi@contoh.id', 30);`,
        output: `INSERT 0 1
ERROR:  duplicate key value violates unique constraint "pengguna_email_key"
DETAIL:  Key (email)=(budi@contoh.id) already exists.`,
      },
      error: [
        ["check constraint violated", "Nilai di luar syarat, misalnya harga negatif. Validasi di aplikasi untuk pesan ramah, constraint tetap pagar."],
        ["Menambah NOT NULL gagal pada tabel berisi", "Ada baris lama bernilai NULL. Isi dulu datanya, baru tambahkan constraint."],
        ["UNIQUE mengizinkan banyak NULL", "Di SQL, NULL tidak dianggap sama. Bila perlu unik termasuk kosong, rancang ulang kolomnya."],
      ],
      catatan: [
        "Validasi aplikasi memberi pengalaman baik, constraint database memberi jaminan. Pakai keduanya.",
        "Beri nama constraint yang jelas agar error mudah dilacak ke aturan bisnisnya.",
        "FOREIGN KEY dengan ON DELETE CASCADE menghapus anak otomatis; kuat, tetapi pikirkan matang sebelum memakai.",
      ],
      refs: [
        ["PostgreSQL, Constraints", "https://www.postgresql.org/docs/current/ddl-constraints.html"],
      ],
    },
    {
      definisi:
        "Relasi menghubungkan tabel lewat foreign key: pesanan menyimpan pengguna_id, item_pesanan menyimpan produk_id. JOIN menggabungkan baris dari beberapa tabel berdasarkan kecocokan itu dalam satu query, menggantikan banyak query bolak-balik dari aplikasi.",
      sintaks: {
        lang: "sql",
        code: `SELECT p.id, u.nama AS pembeli, pr.nama AS produk, ip.jumlah
FROM pesanan p
JOIN pengguna u       ON u.id = p.pengguna_id
JOIN item_pesanan ip  ON ip.pesanan_id = p.id
JOIN produk pr        ON pr.id = ip.produk_id
WHERE p.status = 'dibayar';`,
      },
      tabel: {
        judul: "Jenis JOIN",
        kolom: ["Jenis", "Baris yang keluar", "Kapan dipakai"],
        baris: [
          ["INNER JOIN (JOIN)", "Hanya yang cocok di kedua sisi", "Pesanan beserta pembelinya yang pasti ada."],
          ["LEFT JOIN", "Semua baris kiri, kanan kosong bila tak cocok", "Semua produk, termasuk yang belum pernah dipesan."],
          ["RIGHT JOIN", "Kebalikan LEFT JOIN", "Jarang; tukar posisi tabel dan pakai LEFT."],
          ["FULL JOIN", "Semua baris kedua sisi", "Rekonsiliasi dua sumber data."],
          ["CROSS JOIN", "Semua kombinasi baris", "Jarang dan meledak cepat; hati-hati."],
          ["Self JOIN", "Tabel digabung dengan dirinya", "Karyawan beserta atasannya di tabel yang sama."],
        ],
      },
      hasil:
        "Satu himpunan baris gabungan. Kolom dari tabel kanan bernilai NULL pada LEFT JOIN yang tidak menemukan pasangan, dan itu informasi, bukan error.",
      contoh: {
        lang: "sql",
        code: `SELECT pr.nama, ip.jumlah
FROM produk pr
LEFT JOIN item_pesanan ip ON ip.produk_id = pr.id
ORDER BY pr.id;`,
        output: `     nama      | jumlah
---------------+--------
 Kopi Arabika  |      2
 Teh Melati    |      1
 Gula Aren     |   NULL
 Kopi Robusta  |   NULL
(4 rows)`,
      },
      error: [
        ["Jumlah baris meledak berlipat", "JOIN ke tabel anak menggandakan baris induk per anak. Itu benar secara relasi; agregasi atau DISTINCT bila perlu ringkasan."],
        ["column reference \"id\" is ambiguous", "Kedua tabel punya kolom id. Kualifikasi dengan alias: p.id, u.id."],
        ["Baris hilang setelah JOIN", "INNER JOIN membuang yang tak berpasangan. Pakai LEFT JOIN bila baris kiri harus tetap tampil."],
      ],
      catatan: [
        "Alias tabel pendek (p, u, pr) membuat query JOIN terbaca.",
        "Index pada kolom foreign key mempercepat JOIN secara dramatis di tabel besar.",
        "Satu query JOIN hampir selalu lebih cepat daripada loop query per baris (masalah N+1).",
      ],
      refs: [
        ["PostgreSQL, Joins Between Tables", "https://www.postgresql.org/docs/current/tutorial-join.html"],
        ["PostgreSQL, SELECT", "https://www.postgresql.org/docs/current/sql-select.html"],
      ],
    },
    {
      definisi:
        "Fungsi agregat merangkum banyak baris menjadi satu nilai: COUNT menghitung, SUM menjumlah, AVG rata-rata, MIN dan MAX ekstrem. GROUP BY membagi baris menjadi kelompok dulu, lalu agregat dihitung per kelompok. HAVING menyaring kelompok setelah agregasi, berbeda dari WHERE yang menyaring baris sebelum agregasi.",
      sintaks: {
        lang: "sql",
        code: `SELECT kategori_id,
       COUNT(*)        AS jumlah_produk,
       SUM(stok)       AS total_stok,
       AVG(harga)      AS rata_rata_harga
FROM produk
WHERE aktif = true
GROUP BY kategori_id
HAVING COUNT(*) >= 3
ORDER BY total_stok DESC;`,
      },
      tabel: {
        judul: "Fungsi agregat utama",
        kolom: ["Fungsi", "Hasil", "Catatan"],
        baris: [
          ["COUNT(*)", "Jumlah baris, termasuk yang NULL", "COUNT(kolom) melewati NULL."],
          ["COUNT(DISTINCT kolom)", "Jumlah nilai unik", "Berapa pembeli berbeda bulan ini."],
          ["SUM(kolom)", "Total nilai", "NULL diabaikan; semua NULL menghasilkan NULL, bukan 0."],
          ["AVG(kolom)", "Rata-rata", "Hasil numeric, bulatkan di tampilan."],
          ["MIN / MAX(kolom)", "Nilai terkecil / terbesar", "Bekerja juga untuk teks dan waktu."],
          ["STRING_AGG(kolom, ', ')", "Gabung teks sekelompok", "Daftar nama produk per kategori dalam satu sel."],
          ["COALESCE(SUM(x), 0)", "Ganti NULL hasil agregat jadi 0", "Pola wajib untuk laporan yang rapi."],
        ],
      },
      hasil:
        "Satu baris per kelompok dengan nilai ringkasannya. Tanpa GROUP BY, seluruh tabel menjadi satu kelompok dan hasilnya tepat satu baris.",
      contoh: {
        lang: "sql",
        code: `SELECT status, COUNT(*) AS jumlah, SUM(total) AS omzet
FROM pesanan
GROUP BY status
ORDER BY omzet DESC;`,
        output: `  status  | jumlah |  omzet
----------+--------+---------
 dibayar  |    128 | 45200000
 dikirim  |     64 | 21800000
 baru     |     12 |  3100000
(3 rows)`,
      },
      error: [
        ["column must appear in the GROUP BY clause", "Kolom di SELECT bukan agregat dan tidak ada di GROUP BY. Tambahkan ke GROUP BY atau agregasikan."],
        ["SUM menghasilkan NULL padahal mengharap 0", "Tidak ada baris yang cocok. Bungkus COALESCE(SUM(...), 0)."],
        ["HAVING dan WHERE tertukar", "Saring baris mentah dengan WHERE, saring hasil kelompok dengan HAVING."],
      ],
      catatan: [
        "COUNT(*) pada tabel besar tetap membaca index; untuk perkiraan kasar ada statistik tabel.",
        "Agregat di database jauh lebih cepat daripada menarik semua baris lalu menjumlah di aplikasi.",
        "Laporan berkala yang berat bisa dimaterialisasi, tetapi mulai dari query agregat biasa dulu.",
      ],
      refs: [
        ["PostgreSQL, Aggregate Functions", "https://www.postgresql.org/docs/current/tutorial-agg.html"],
        ["PostgreSQL, Aggregate Functions Reference", "https://www.postgresql.org/docs/current/functions-aggregate.html"],
      ],
    },
  ],
  "desain-rest-api": [
    {
      definisi:
        "REST memodelkan API sebagai resource (kata benda) yang dialamatkan URL, dan aksi dinyatakan method HTTP. URL yang bersih memakai kata benda jamak, huruf kecil, dan hierarki seperlunya. Desain ini membuat API bisa ditebak: sekali paham polanya, client menebak endpoint lain dengan benar.",
      sintaks: {
        lang: "http",
        code: `GET    /produk
GET    /produk/42
POST   /produk
PATCH  /produk/42
DELETE /produk/42
GET    /pengguna/7/pesanan
POST   /pesanan/99/batalkan`,
      },
      tabel: {
        judul: "Aturan URL resource",
        kolom: ["Aturan", "Contoh baik", "Hindari"],
        baris: [
          ["Kata benda jamak", "/produk, /pesanan", "/ambilProduk, /get-product"],
          ["Method menyatakan aksi", "DELETE /produk/42", "/produk/42/hapus lewat GET"],
          ["Hierarki seperlunya", "/pengguna/7/pesanan", "/toko/1/kategori/2/produk/42/ulasan/9 yang dalam"],
          ["Huruf kecil, pisah tanda hubung", "/item-pesanan", "/ItemPesanan, /item_pesanan (campur gaya)"],
          ["Query untuk saring/urut", "/produk?kategori=kopi", "/produk/kategori/kopi untuk saringan biasa"],
          ["Aksi bukan CRUD sebagai sub-resource", "POST /pesanan/99/batalkan", "GET /batalkanPesanan?id=99"],
        ],
      },
      hasil:
        "Peta endpoint yang konsisten. Dokumentasi, client, dan backend baru semua berbicara bahasa yang sama.",
      contoh: {
        lang: "http",
        code: `GET /toko/3/produk?stok_min=1&urut=harga HTTP/1.1
Host: api.toko.id
Accept: application/json`,
        output: `200 OK
[{"id":42,"nama":"Kopi Arabika","harga":85000,"stok":10}]`,
      },
      error: [
        ["Endpoint verb di mana-mana", "/buatProduk, /editProduk, /hapusProduk. Ganti kata benda plus method."],
        ["ID di query untuk resource tunggal", "/produk?id=42 menyembunyikan identitas. Pakai /produk/42, query untuk opsi."],
        ["Gaya URL berubah antar endpoint", "Sebagian jamak sebagian tunggal membingungkan client. Sepakati satu gaya dan patuhi."],
      ],
      catatan: [
        "URL adalah kontrak publik; mengubahnya mematahkan client. Rancang dengan sadar sejak awal.",
        "Jangan membocorkan struktur tabel mentah bila model bisnisnya berbeda; resource adalah konsep, bukan tabel.",
        "Trailing slash: putuskan satu perilaku (terima keduanya atau redirect) dan konsisten.",
      ],
      refs: [
        ["MDN, Overview of HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"],
        ["RFC 9110, HTTP Semantics", "https://www.rfc-editor.org/rfc/rfc9110.html"],
      ],
    },
    {
      definisi:
        "CRUD memetakan empat operasi dasar data ke method dan status code yang tepat. Pasangan method-status yang jujur membuat client bisa menangani sukses dan gagal tanpa menebak isi body. Tabel di bawah adalah peta yang dipakai hampir semua API REST.",
      sintaks: {
        lang: "http",
        code: `POST   /produk        -> 201 Created + body + Location
GET    /produk        -> 200 OK + array
GET    /produk/42     -> 200 OK + object
PUT    /produk/42     -> 200 OK + object utuh baru
PATCH  /produk/42     -> 200 OK + object setelah diubah
DELETE /produk/42     -> 204 No Content`,
      },
      tabel: {
        judul: "Peta CRUD, method, dan status",
        kolom: ["Operasi", "Method + URL", "Status sukses / gagal umum"],
        baris: [
          ["Create", "POST /produk", "201; 400 validasi, 409 bentrok unik"],
          ["Read daftar", "GET /produk", "200; array kosong tetap 200, bukan 404"],
          ["Read satu", "GET /produk/42", "200; 404 bila tidak ada"],
          ["Update utuh", "PUT /produk/42", "200; 404, 400. Field yang tidak dikirim dianggap kosong."],
          ["Update sebagian", "PATCH /produk/42", "200; 404, 400. Hanya field terkirim yang berubah."],
          ["Delete", "DELETE /produk/42", "204; 404 bila sudah tidak ada, 409 bila masih dirujuk"],
        ],
      },
      hasil:
        "Client menangani tiap operasi secara seragam di seluruh API. Status code memberi tahu hasil, body memberi detailnya.",
      contoh: {
        lang: "http",
        code: `PATCH /produk/42 HTTP/1.1
Content-Type: application/json

{"harga": 79000}

HTTP/1.1 200 OK
Content-Type: application/json

{"id":42,"nama":"Kopi Arabika","harga":79000,"stok":10}`,
        output: `200 OK, hanya harga berubah, field lain utuh.`,
      },
      error: [
        ["Daftar kosong membalas 404", "Koleksi ada, isinya nol. Balas 200 dengan array kosong []."],
        ["PUT dipakai untuk ubah satu field lalu field lain hilang", "PUT mengganti utuh. Untuk sebagian, pakai PATCH."],
        ["DELETE membalas 200 dengan body error saat gagal", "Gagal harus berkode gagal: 404 atau 409, bukan 200 menyamar."],
      ],
      catatan: [
        "Kembalikan object hasil akhir pada POST/PATCH agar client tidak perlu GET ulang.",
        "Header Location pada 201 menunjuk alamat resource baru.",
        "Operasi yang butuh proses lama bisa membalas 202 Accepted dengan alamat status pekerjaan.",
      ],
      refs: [
        ["MDN, HTTP request methods", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods"],
        ["MDN, HTTP response status codes", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status"],
      ],
    },
    {
      definisi:
        "Format response yang konsisten berarti setiap endpoint membungkus data dengan bentuk yang sama, sehingga client menulis satu cara membaca untuk semua. Isinya data utama plus metadata seperlunya seperti pagination. Konsistensi ini lebih penting daripada bentuk persisnya; pilih satu dan patuhi di semua endpoint.",
      sintaks: {
        lang: "json",
        code: `{
  "data": [
    { "id": 42, "nama": "Kopi Arabika", "harga": 85000 }
  ],
  "meta": {
    "halaman": 1,
    "per_halaman": 20,
    "total": 137
  }
}`,
      },
      tabel: {
        judul: "Elemen amplop response",
        kolom: ["Elemen", "Isi", "Catatan"],
        baris: [
          ["data", "Object atau array resource", "Selalu kunci yang sama, apa pun endpoint-nya."],
          ["meta", "Pagination, waktu server, versi", "Opsional, tetapi bentuknya tetap bila ada."],
          ["links", "URL halaman berikut/sebelumnya", "Membantu client tidak menyusun URL sendiri."],
          ["Penamaan field", "snake_case atau camelCase, pilih satu", "Campur gaya membuat client menebak-nebak."],
          ["Tanggal", "String ISO 8601 UTC", "2026-12-11T16:45:00Z di semua endpoint."],
          ["Angka uang", "Integer rupiah utuh", "Hindari desimal floating untuk uang."],
        ],
      },
      hasil:
        "Client membaca data di tempat yang sama, menampilkan pagination dari meta, dan tidak perlu perlakuan khusus per endpoint.",
      contoh: {
        lang: "json",
        code: `{
  "data": { "id": 42, "nama": "Kopi Arabika", "harga": 85000, "stok": 10 }
}`,
        output: `Response satu resource: data berisi object, tanpa meta pagination.`,
      },
      error: [
        ["Sebagian endpoint array polos, sebagian terbungkus", "Client menulis cabang khusus. Samakan amplopnya di semua endpoint, termasuk yang lama lewat versi baru."],
        ["Field berubah nama antar endpoint", "harga di satu tempat, price di tempat lain. Buat kamus penamaan dan patuhi."],
        ["Membocorkan kolom internal", "password_hash, catatan internal ikut terkirim. Petakan response secara eksplisit, jangan dump baris database."],
      ],
      catatan: [
        "Amplop menambah sedikit byte, menghemat banyak kebingungan. Untuk API publik, konsistensi menang.",
        "Jangan mengubah arti field yang sudah terbit; tambahkan field baru, pensiunkan yang lama lewat versi.",
        "Null vs field hilang: putuskan satu, misalnya field opsional selalu ada bernilai null.",
      ],
      refs: [
        ["MDN, HTTP messages", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages"],
        ["RFC 9110, HTTP Semantics", "https://www.rfc-editor.org/rfc/rfc9110.html"],
      ],
    },
    {
      definisi:
        "Format error yang membantu memberi client tiga hal: kode mesin yang stabil untuk logika program, pesan manusia yang jelas, dan detail per field untuk validasi. RFC 9457 Problem Details adalah bentuk standar yang bisa diadopsi. Yang terpenting: satu bentuk untuk semua error, dan status code yang jujur.",
      sintaks: {
        lang: "json",
        code: `{
  "error": {
    "code": "VALIDASI_GAGAL",
    "message": "Data produk tidak valid",
    "details": [
      { "field": "harga", "message": "harga harus lebih dari 0" },
      { "field": "nama", "message": "nama wajib diisi" }
    ]
  }
}`,
      },
      tabel: {
        judul: "Elemen error yang baik",
        kolom: ["Elemen", "Untuk siapa", "Contoh"],
        baris: [
          ["Status code HTTP", "Mesin dan monitoring", "400 validasi, 404 tidak ada, 409 bentrok, 500 bug server"],
          ["code", "Logika client, stabil antar versi", "EMAIL_SUDAH_TERDAFTAR, STOK_HABIS"],
          ["message", "Manusia, boleh berubah redaksinya", "Email sudah terdaftar, silakan login"],
          ["details[]", "Form client, per field", "field harga: harus lebih dari 0"],
          ["request_id", "Tim support menelusuri log", "req_01JXYZ, sama dengan yang di log server"],
        ],
      },
      hasil:
        "Client menampilkan pesan tepat di field yang salah, program bercabang berdasarkan code, dan support menemukan log dari request_id.",
      contoh: {
        lang: "http",
        code: `POST /pengguna HTTP/1.1
Content-Type: application/json

{"email":"budi@contoh.id","password":"rahasia"}

HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":{"code":"EMAIL_SUDAH_TERDAFTAR","message":"Email sudah terdaftar, silakan login"}}`,
        output: `409 Conflict dengan kode mesin yang bisa ditangani client.`,
      },
      error: [
        ["Pesan error membocorkan isi server", "Stack trace, query SQL, dan nama tabel tidak boleh sampai client. Catat di log, balas pesan umum."],
        ["Client mencocokkan teks message", "Redaksi berubah, logika patah. Sediakan code stabil dan arahkan client memakainya."],
        ["Error validasi hanya menyebut satu field", "Kumpulkan semua kesalahan validasi sekaligus agar pengguna tidak bolak-balik."],
      ],
      catatan: [
        "Untuk 500, pesan ke client selalu umum; detailnya milik log server dengan request_id yang sama.",
        "Jangan membedakan email tidak ada vs password salah pada login, itu membocorkan keberadaan akun.",
        "Dokumentasikan daftar code error sebagai bagian kontrak API.",
      ],
      refs: [
        ["RFC 9457, Problem Details for HTTP APIs", "https://www.rfc-editor.org/rfc/rfc9457.html"],
        ["MDN, HTTP response status codes", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status"],
      ],
    },
    {
      definisi:
        "Pagination membagi daftar panjang menjadi halaman, filtering menyaring isi, sorting mengurutkan. Ketiganya dinyatakan lewat query string dengan nama yang konsisten di semua endpoint daftar. Tanpa pagination, satu request bisa menarik sejuta baris dan melumpuhkan server serta client.",
      sintaks: {
        lang: "http",
        code: `GET /produk?kategori=kopi&harga_max=100000&urut=-harga&halaman=2&per_halaman=20`,
      },
      tabel: {
        judul: "Parameter daftar yang baku",
        kolom: ["Parameter", "Arti", "Aturan"],
        baris: [
          ["halaman", "Nomor halaman mulai 1", "Default 1, minimum 1."],
          ["per_halaman", "Jumlah item per halaman", "Default 20, maksimum misalnya 100."],
          ["urut", "Kolom urutan, awalan - berarti menurun", "urut=-harga, urut=nama. Daftar kolom yang diizinkan, bukan bebas."],
          ["cari", "Kata kunci pencarian teks", "Cari di nama/deskripsi sesuai endpoint."],
          ["Filter per field", "kategori=kopi, status=dibayar, harga_min=...", "Nama mengikuti field resource."],
          ["cursor", "Penanda posisi untuk keyset pagination", "Alternatif halaman untuk data sangat besar dan berubah cepat."],
        ],
      },
      hasil:
        "Response berisi data halaman itu plus meta total dan halaman, sehingga client bisa menggambar navigasi tanpa menebak.",
      contoh: {
        lang: "json",
        code: `{
  "data": [
    { "id": 51, "nama": "Kopi Robusta", "harga": 62000 }
  ],
  "meta": { "halaman": 2, "per_halaman": 1, "total": 137, "total_halaman": 137 }
}`,
        output: `Halaman 2 berisi 1 item dari total 137, terurut sesuai parameter.`,
      },
      error: [
        ["per_halaman=100000 diterima", "Batasi maksimum di server; abaikan atau potong permintaan berlebihan."],
        ["urut menerima kolom apa saja", "Client bisa mengurut kolom sensitif atau memicu query lambat. Pakai daftar putih kolom."],
        ["Filter tidak dikenal diam-diam diabaikan", "Client mengira tersaring padahal tidak. Balas 400 untuk parameter yang tidak dikenal atau tidak valid."],
      ],
      catatan: [
        "Urutan default harus stabil, misalnya terbaru dulu dengan id sebagai penentu akhir.",
        "Offset pagination sederhana dan cukup untuk kebanyakan API; cursor untuk umpan data yang terus bergerak.",
        "Total COUNT bisa mahal di tabel raksasa; sebagian API hanya memberi ada/tidak halaman berikutnya.",
      ],
      refs: [
        ["PostgreSQL, LIMIT and OFFSET", "https://www.postgresql.org/docs/current/queries-limit.html"],
        ["MDN, URLSearchParams", "https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams"],
      ],
    },
    {
      definisi:
        "Versioning memberi jalan mengubah API tanpa mematahkan client lama. Cara paling umum dan terlihat adalah versi di path, /v1/produk. Versi naik hanya untuk perubahan yang mematahkan kontrak; penambahan field baru yang tidak mengganggu tidak butuh versi baru.",
      sintaks: {
        lang: "http",
        code: `GET /v1/produk
GET /v2/produk
Accept: application/vnd.toko.v2+json`,
      },
      tabel: {
        judul: "Cara versioning dan sifat perubahan",
        kolom: ["Cara / perubahan", "Contoh", "Catatan"],
        baris: [
          ["Path /v1/", "/v1/produk, /v2/produk", "Paling jelas, mudah di-routing dan di-cache. Pilihan umum."],
          ["Header Accept", "Accept: application/vnd.toko.v2+json", "URL bersih, tetapi sulit diuji manual dan di-cache."],
          ["Query ?versi=2", "/produk?versi=2", "Mudah, tetapi mudah terlupa dan tercampur parameter lain."],
          ["Menambah field response", "Tambah field diskon", "Tidak mematahkan; tanpa versi baru."],
          ["Menghapus/mengganti nama field", "harga menjadi harga_rupiah", "Mematahkan; wajib versi baru."],
          ["Mengubah arti field", "harga dari rupiah jadi sen", "Mematahkan walau namanya sama; versi baru."],
        ],
      },
      hasil:
        "Client lama tetap jalan di v1, client baru pindah ke v2 sesuai jadwalnya. Server memelihara dua kontrak selama masa transisi yang diumumkan.",
      contoh: {
        lang: "http",
        code: `GET /v1/produk/42  ->  {"id":42,"nama":"Kopi Arabika","harga":85000}
GET /v2/produk/42  ->  {"id":42,"nama":"Kopi Arabika","harga":{"jumlah":85000,"mata_uang":"IDR"}}`,
        output: `Bentuk harga berubah di v2, client v1 tidak terganggu.`,
      },
      error: [
        ["Mengubah kontrak tanpa versi", "Client lama rusak diam-diam. Setiap perubahan mematahkan masuk versi baru."],
        ["Versi naik untuk setiap rilis kecil", "Versi membengkak dan membingungkan. Penambahan aman tidak butuh versi."],
        ["Mematikan v1 tanpa pengumuman", "Umumkan jadwal pensiun, pantau pemakaian, beri masa transisi."],
      ],
      catatan: [
        "API internal satu tim yang deploy bersamaan bisa tanpa versioning formal; API publik tidak.",
        "Header Deprecation dan Sunset membantu memberi tahu client secara mesin.",
        "Dokumentasi per versi harus tetap tersedia selama versi itu hidup.",
      ],
      refs: [
        ["RFC 9110, HTTP Semantics", "https://www.rfc-editor.org/rfc/rfc9110.html"],
        ["MDN, Overview of HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview"],
      ],
    },
    {
      definisi:
        "Auth header membawa kredensial pada setiap request API, bentuk bakunya Authorization: Bearer <token>. Bearer berarti siapa pun yang memegang token dianggap pemiliknya, jadi token harus rahasia dan hanya lewat HTTPS. Server memvalidasi token, mengenali pengguna, lalu memeriksa izinnya per aksi.",
      sintaks: {
        lang: "http",
        code: `GET /profil HTTP/1.1
Host: api.toko.id
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm="api"`,
      },
      tabel: {
        judul: "Skema Authorization dan responsnya",
        kolom: ["Skema / status", "Bentuk", "Kapan dipakai"],
        baris: [
          ["Bearer", "Authorization: Bearer <token>", "Token akses OAuth/JWT untuk API modern."],
          ["Basic", "Authorization: Basic base64(user:password)", "Hanya lewat HTTPS; umum untuk API sederhana dan webhook."],
          ["API key", "Header khusus, misalnya X-Api-Key", "Identitas aplikasi, bukan pengguna. Bukan standar HTTP."],
          ["401 Unauthorized", "Token tidak ada, kedaluwarsa, atau tidak valid", "Client login/refresh lalu ulangi."],
          ["403 Forbidden", "Token sah, izin kurang", "Jangan minta login ulang; memang tidak boleh."],
          ["WWW-Authenticate", "Header tantangan pada 401", "Memberi tahu client skema yang diterima server."],
        ],
      },
      hasil:
        "Setiap request terikat identitas yang terverifikasi. Server memutuskan boleh tidaknya berdasarkan peran dan kepemilikan resource.",
      contoh: {
        lang: "bash",
        code: `curl https://api.toko.id/profil \\
  -H "Authorization: Bearer $TOKEN"`,
        output: `{"id":7,"nama":"Budi","peran":"pelanggan"}`,
      },
      error: [
        ["Token dikirim di query string", "Tercatat di log dan riwayat. Selalu di header Authorization."],
        ["401 dan 403 tertukar", "Belum terautentikasi itu 401, tidak berizin itu 403. Client menanganinya berbeda."],
        ["Token tidak pernah kedaluwarsa", "Token bocor berlaku selamanya. Beri umur pendek plus refresh token yang bisa dicabut."],
      ],
      catatan: [
        "Autentikasi menjawab siapa kamu, otorisasi menjawab boleh apa. Keduanya wajib, berurutan.",
        "Sensor header Authorization di semua log.",
        "Periksa kepemilikan resource di server: token sah tidak berarti boleh membaca pesanan orang lain.",
      ],
      refs: [
        ["MDN, HTTP authentication", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication"],
        ["MDN, Authorization header", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization"],
        ["RFC 6750, OAuth 2.0 Bearer Token Usage", "https://www.rfc-editor.org/rfc/rfc6750.html"],
      ],
    },
    {
      definisi:
        "Idempotency berarti mengulang request yang sama menghasilkan keadaan akhir yang sama seperti sekali. GET, PUT, dan DELETE secara alami idempotent; POST tidak. Untuk POST penting seperti pembayaran dan pembuatan pesanan, client mengirim Idempotency-Key unik dan server mengingat hasil pertama untuk kunci itu.",
      sintaks: {
        lang: "http",
        code: `POST /pembayaran HTTP/1.1
Content-Type: application/json
Idempotency-Key: 9f1c2a7e-3b4d-4e5f-8a6b-1c2d3e4f5a6b

{"pesanan_id": 99, "jumlah": 170000}`,
      },
      tabel: {
        judul: "Idempotency per method dan mekanismenya",
        kolom: ["Method / elemen", "Idempotent?", "Catatan"],
        baris: [
          ["GET, HEAD", "Ya, dan safe", "Boleh diulang dan di-cache bebas."],
          ["PUT, DELETE", "Ya", "Pengulangan tidak mengubah hasil akhir."],
          ["POST", "Tidak secara bawaan", "Klik ganda bisa membuat dua pesanan."],
          ["PATCH", "Tergantung isi", "Set harga=79000 idempotent, tambah stok 1 tidak."],
          ["Idempotency-Key", "Kunci unik buatan client per niat operasi", "UUID acak; kunci sama untuk retry niat yang sama."],
          ["Penyimpanan server", "Kunci + hash body + response tersimpan", "Retry dengan kunci sama membalas response pertama."],
        ],
      },
      hasil:
        "Retry karena jaringan putus tidak menggandakan pembayaran atau pesanan. Client aman mencoba lagi sampai mendapat jawaban pasti.",
      contoh: {
        lang: "http",
        code: `POST /pesanan  Idempotency-Key: abc-123  ->  201 {"id":99}
POST /pesanan  Idempotency-Key: abc-123  ->  201 {"id":99}   (hasil tersimpan, bukan pesanan baru)`,
        output: `Dua request, satu pesanan id 99.`,
      },
      error: [
        ["Kunci dipakai ulang untuk body berbeda", "Server harus menolak: kunci sama tetapi isi beda berarti bug client, balas 422."],
        ["Kunci disimpan selamanya tanpa kedaluwarsa", "Beri masa simpan, misalnya 24 jam, cukup untuk jendela retry."],
        ["Mengandalkan tombol nonaktif di UI saja", "Jaringan dan retry otomatis tetap bisa menggandakan. Jaminan harus di server."],
      ],
      catatan: [
        "Idempotency key melengkapi, bukan menggantikan, constraint unik bisnis seperti nomor invoice.",
        "Simpan kunci bersama transaksi operasinya agar tidak ada celah di antara keduanya.",
        "Dokumentasikan header ini di kontrak API pembayaran dan pesanan.",
      ],
      refs: [
        ["MDN, HTTP request methods", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods"],
        ["RFC 9110, Idempotent Methods", "https://www.rfc-editor.org/rfc/rfc9110.html"],
      ],
    },
  ],
}
