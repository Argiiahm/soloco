import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, urut } from "./practice-build"

/* Praktik Keamanan Siber course 19-20 (16 lesson).
   Contoh serangan hanya di aplikasi lab milik sendiri untuk diperbaiki. */

export const PRACTICE_CYBER_J: Record<number, PracticeSession[]> = {
  19: [
    // Reflected XSS
    sesi(
      "Kata kunci pencarian yang memantulkan skrip",
      "Halaman hasil pencarian aplikasi lab menampilkan kata kunci dari URL apa adanya ke HTML. Tautan lab berisi markup membuat skrip berjalan di browser siapa pun yang membukanya.",
      "Kamu bisa menutup reflected XSS dengan encoding keluaran.",
      [
        kode(
          "Encode kata kunci pencarian",
          "Perbaiki tampilan kata kunci lab memakai textContent agar markup dari URL tampil sebagai teks.",
          "JavaScript (browser)",
          "const kata = new URLSearchParams(location.search).get('q');\ndocument.getElementById('hasil').innerHTML = 'Hasil untuk: ' + kata;",
          [
            ["Memakai textContent", "textContent"],
            ["Tidak memakai innerHTML dengan data URL", "^(?![\\s\\S]*innerHTML)"],
          ],
          "const kata = new URLSearchParams(location.search).get('q');\ndocument.getElementById('hasil').textContent = 'Hasil untuk: ' + kata;",
          [
            "Data dari URL adalah data tak tepercaya.",
            "textContent menampilkan sebagai teks.",
          ],
          "Reflected XSS hidup dari data permintaan yang dipantulkan mentah.",
          "Kata kunci berbahaya kini tampil sebagai teks."
        ),
        pilih(
          "Kenapa reflected XSS berbahaya walau tidak tersimpan",
          "Kenapa reflected XSS tetap serius?",
          [
            ["Tautan berbahaya dikirim ke korban; skrip berjalan di origin situs tepercaya dengan sesi korban", true, "Benar. Korban melihat domain asli, skrip bertindak sebagai korban."],
            ["Tidak serius karena tidak tersimpan", false, "Satu klik tautan cukup untuk menjalankan skrip sebagai korban."],
            ["Hanya menyerang penyerang sendiri", false, "Tautan dikirim ke korban, bukan dibuka penyerang."],
          ],
          [
            "Domain asli plus sesi korban adalah kombinasinya.",
            "Skrip berjalan sebagai korban di situs tepercaya.",
          ],
          "Reflected XSS adalah phishing yang diperkuat origin asli.",
          "Risiko reflected XSS dipahami."
        ),
        tandai(
          "Tantangan: titik pantul lain",
          "Tandai tempat data permintaan dipantulkan mentah di lab.",
          ["Titik pantul", "Keterangan"],
          [
            ["Pesan error menampilkan nama file dari URL mentah", "pantul ke HTML"],
            ["Nama pengguna ditampilkan dengan textContent", "aman"],
            ["Parameter redirect ditulis ke href tanpa validasi skema", "javascript: bisa masuk"],
            ["Judul halaman dari query ditulis ke innerHTML", "pantul ke HTML"],
            ["Data JSON ditampilkan framework dengan auto-escape", "aman bawaan"],
          ],
          [0, 2, 3],
          [
            "Pantul mentah ke HTML dan href tanpa validasi adalah titiknya.",
            "Error nama file, href redirect, judul innerHTML berbahaya.",
          ],
          "Setiap pantulan data permintaan wajib encoding konteks.",
          "Titik pantul berbahaya terpetakan."
        ),
      ],
      "Reflected XSS ditutup encoding keluaran di titik pantul.",
      ["Data URL tak tepercaya", "textContent bukan innerHTML", "href wajib validasi skema"]
    ),
    // Stored XSS
    sesi(
      "Komentar yang menyerang moderator",
      "Forum komunitas aplikasi lab menyimpan komentar dan menampilkannya lewat innerHTML di halaman publik dan panel moderator. Satu komentar berbahaya berjalan di browser setiap pengunjung dan moderator.",
      "Kamu bisa menutup stored XSS di penyimpanan dan tampilan.",
      [
        pilih(
          "Kenapa stored XSS paling berbahaya",
          "Kenapa stored XSS umumnya paling berdampak?",
          [
            ["Satu suntikan tersimpan menyerang semua pengunjung berulang kali, termasuk admin", true, "Benar. Penyerang menanam sekali, korban datang sendiri."],
            ["Karena datanya besar", false, "Bukan ukuran, melainkan jangkauan dan pengulangannya."],
            ["Karena sulit dihapus dari database", false, "Penghapusan bisa dilakukan; dampak sebelum terdeteksi yang besar."],
          ],
          [
            "Tanam sekali, serang berkali-kali.",
            "Semua pengunjung dan admin kena.",
          ],
          "Stored XSS mengubah aplikasi jadi distributor serangan.",
          "Prioritas stored XSS ditetapkan tertinggi."
        ),
        kode(
          "Tampilkan komentar sebagai teks",
          "Perbaiki render komentar lab: buat elemen dan isi dengan textContent, bukan innerHTML dari isi komentar.",
          "JavaScript (browser)",
          "function renderKomentar(k) {\n  const el = document.createElement('div');\n  el.innerHTML = k.isi;\n  return el;\n}",
          [
            ["Memakai textContent untuk isi komentar", "textContent"],
            ["Tidak memakai innerHTML dari komentar", "^(?![\\s\\S]*innerHTML)"],
          ],
          "function renderKomentar(k) {\n  const el = document.createElement('div');\n  el.textContent = k.isi;\n  return el;\n}",
          [
            "Isi komentar adalah teks pengguna.",
            "el.textContent = k.isi",
          ],
          "Encoding di tampilan menutup stored XSS walau data kotor sudah tersimpan.",
          "Komentar berbahaya tampil sebagai teks."
        ),
        urut(
          "Tantangan: bersihkan yang sudah tersimpan",
          "Susun respons stored XSS yang sudah terlanjur tersimpan.",
          [
            "Perbaiki tampilan dengan encoding agar suntikan berhenti berjalan",
            "Cari dan karantina komentar berbahaya di database",
            "Periksa log akses admin selama suntikan aktif",
            "Cabut sesi yang mungkin dicuri dan paksa login ulang admin",
            "Tambah pengujian regresi XSS di pipeline",
          ],
          [
            "Hentikan serangan di tampilan, bersihkan data, periksa dampak.",
            "Encoding, karantina, cek log admin, cabut sesi, uji regresi.",
          ],
          "Memperbaiki tampilan menghentikan serangan seketika untuk semua data lama.",
          "Respons stored XSS dijalankan."
        ),
      ],
      "Stored XSS ditutup encoding tampilan dan pembersihan data tersimpan.",
      ["Tanam sekali serang berkali-kali", "Encoding menutup data lama", "Periksa sesi admin yang terpapar"]
    ),
    // DOM XSS
    sesi(
      "Fragment URL ditulis ke innerHTML",
      "Halaman sapaan aplikasi lab membaca nama dari fragment URL (#nama=...) dan menulisnya ke innerHTML. Server tidak pernah melihat fragment itu, jadi log server bersih walau serangan berjalan di browser.",
      "Kamu bisa mengenali DOM XSS dan sink berbahaya di sisi klien.",
      [
        tandai(
          "Pilah source dan sink",
          "Tandai yang merupakan sink berbahaya (tempat data menjadi kode/markup).",
          ["Kode klien lab", "Keterangan"],
          [
            ["el.innerHTML = dataDariUrl", "sink markup"],
            ["location.hash dibaca sebagai nama", "source data"],
            ["document.write(data)", "sink markup lama"],
            ["el.textContent = dataDariUrl", "aman, teks"],
            ["eval(dataDariUrl)", "sink eksekusi kode"],
          ],
          [0, 2, 4],
          [
            "Sink adalah tempat data ditafsirkan: innerHTML, document.write, eval.",
            "Ketiganya sink berbahaya.",
          ],
          "DOM XSS adalah aliran source tak tepercaya ke sink berbahaya.",
          "Sink berbahaya terpetakan."
        ),
        kode(
          "Perbaiki sapaan dari fragment",
          "Perbaiki sapaan lab memakai textContent untuk nama dari fragment URL.",
          "JavaScript (browser)",
          "const nama = decodeURIComponent(location.hash.slice(1));\ndocument.getElementById('sapa').innerHTML = 'Halo ' + nama;",
          [
            ["Memakai textContent", "textContent"],
            ["Tidak memakai innerHTML", "^(?![\\s\\S]*innerHTML)"],
          ],
          "const nama = decodeURIComponent(location.hash.slice(1));\ndocument.getElementById('sapa').textContent = 'Halo ' + nama;",
          [
            "Fragment adalah input penyerang lewat tautan.",
            "textContent untuk sapaan.",
          ],
          "Data yang tidak sampai server tetap bisa menyerang di browser.",
          "Sapaan fragment kini aman."
        ),
        pilih(
          "Tantangan: kenapa WAF tidak melihatnya",
          "Kenapa WAF dan log server tidak menangkap DOM XSS ini?",
          [
            ["Fragment URL tidak dikirim ke server; serangan seluruhnya terjadi di browser korban", true, "Benar. Pertahanan harus di kode klien dan CSP."],
            ["WAF-nya rusak", false, "WAF tidak bisa melihat yang tidak pernah lewat server."],
            ["Browser menyembunyikan serangan", false, "Fragment memang dirancang hanya untuk klien."],
          ],
          [
            "Fragment tinggal di browser.",
            "Pertahanan di kode klien dan CSP.",
          ],
          "DOM XSS menuntut audit kode frontend, bukan hanya server.",
          "Audit sink frontend dijadwalkan."
        ),
      ],
      "DOM XSS: source tak tepercaya mengalir ke sink berbahaya di browser.",
      ["innerHTML, document.write, eval adalah sink", "Fragment tidak sampai server", "Audit kode frontend wajib"]
    ),
    // Dangerous Sink
    sesi(
      "Daftar sink yang harus diaudit",
      "Tim frontend perusahaan mengaudit kode lama dan menemukan innerHTML, document.write, eval, dan setTimeout dengan string tersebar di banyak file.",
      "Kamu bisa mengganti sink berbahaya dengan API aman.",
      [
        tandai(
          "Pilah sink dan pengganti aman",
          "Tandai pasangan sink berbahaya dan pengganti amannya yang tepat.",
          ["Pasangan", "Keterangan"],
          [
            ["innerHTML data pengguna -> textContent", "teks aman"],
            ["eval(data) -> JSON.parse(data)", "data sebagai data"],
            ["document.write -> buat elemen DOM dan append", "API DOM modern"],
            ["setTimeout('kode()', 100) -> setTimeout(kode, 100)", "fungsi, bukan string"],
            ["innerHTML -> innerHTML dengan data lebih panjang", "tetap sink"],
          ],
          [0, 1, 2, 3],
          [
            "Pengganti aman memperlakukan data sebagai data.",
            "Empat pasangan pertama tepat.",
          ],
          "Setiap sink berbahaya punya pengganti aman yang jelas.",
          "Peta pengganti sink dibuat."
        ),
        pilih(
          "Framework modern dan sink",
          "Framework seperti React meng-escape tampilan secara bawaan. Kapan XSS masih bisa masuk?",
          [
            ["Saat pengembang memakai jalan pintas HTML mentah seperti dangerouslySetInnerHTML dengan data pengguna", true, "Benar. Nama API itu peringatan; data pengguna di sana adalah XSS."],
            ["Tidak pernah, framework kebal", false, "Jalan pintas HTML mentah membuka kembali celahnya."],
            ["Hanya di browser lama", false, "Sink berbahaya bekerja di browser modern."],
          ],
          [
            "Auto-escape bisa dilewati jalan pintas HTML mentah.",
            "dangerouslySetInnerHTML dengan data pengguna.",
          ],
          "Bawaan aman harus dijaga dari jalan pintas.",
          "Pemakaian HTML mentah diaudit."
        ),
        isi(
          "Tantangan: aturan lint",
          "Isi pencegahan sink berbahaya masuk lagi ke kode.",
          [
            { label: "Aturan lint melarang innerHTML dan eval tanpa", terima: ["peninjauan", "persetujuan", "pengecualian tercatat"], opsi: ["Peninjauan khusus", "Alasan apa pun", "Komentar"] },
            { label: "HTML kaya dari pengguna wajib lewat", terima: ["sanitasi", "sanitizer teruji", "dompurify"], opsi: ["Sanitizer teruji (DOMPurify)", "Regex buatan sendiri", "Tanpa proses"] },
          ],
          "Sink dilarang lint tanpa {0}; HTML kaya lewat {1}.",
          [
            "Lint menjaga kebiasaan, sanitizer menjaga HTML kaya.",
            "Peninjauan khusus dan DOMPurify.",
          ],
          "Otomasi lint lebih andal dari ingatan pengembang.",
          "Aturan lint anti-sink diaktifkan."
        ),
      ],
      "Sink berbahaya diganti API aman dan dijaga lint.",
      ["textContent, JSON.parse, elemen DOM", "HTML mentah framework adalah peringatan", "Lint melarang sink tanpa peninjauan"]
    ),
    // Context Encoding
    sesi(
      "Satu data, empat konteks tampilan",
      "Nama toko dari pengguna ditampilkan aplikasi lab di badan HTML, atribut title, URL tautan, dan string JavaScript. Encoding yang sama dipakai untuk semuanya dan satu konteks tetap bolong.",
      "Kamu bisa memilih encoding per konteks tampilan.",
      [
        tandai(
          "Cocokkan konteks dan pertahanan",
          "Tandai pasangan konteks dan pertahanan yang tepat.",
          ["Konteks dan pertahanan", "Keterangan"],
          [
            ["Badan HTML: encode < > &", "entitas HTML"],
            ["Atribut berpetik: encode petik dan <", "keluar atribut dicegah"],
            ["href: validasi skema http/https saja", "javascript: ditolak"],
            ["String JavaScript: JSON.stringify untuk data", "data sebagai literal aman"],
            ["Semua konteks: hapus kata script saja", "deny-list rapuh"],
          ],
          [0, 1, 2, 3],
          [
            "Tiap konteks karakter berbahayanya sendiri.",
            "Empat pasangan pertama tepat; hapus kata script rapuh.",
          ],
          "Encoding tanpa menyebut konteks adalah encoding yang salah.",
          "Peta encoding konteks dibuat."
        ),
        kode(
          "Tautan toko yang aman",
          "Perbaiki pembuatan tautan lab: hanya terima URL http/https dari pengguna, selain itu pakai '#'.",
          "JavaScript (browser)",
          "function tautanAman(urlPengguna) {\n  const a = document.createElement('a');\n  a.href = urlPengguna;\n  a.textContent = 'Kunjungi toko';\n  return a;\n}",
          [
            ["Memeriksa protokol http/https", "https?:"],
            ["Menolak skema lain", "'#'|\"#\""],
          ],
          "function tautanAman(urlPengguna) {\n  const a = document.createElement('a');\n  try {\n    const u = new URL(urlPengguna);\n    a.href = (u.protocol === 'https:' || u.protocol === 'http:') ? u.href : '#';\n  } catch {\n    a.href = '#';\n  }\n  a.textContent = 'Kunjungi toko';\n  return a;\n}",
          [
            "Parse URL lalu periksa protokolnya.",
            "https/http diterima, selain itu '#'.",
          ],
          "href adalah konteks URL; skema javascript: adalah XSS sekali klik.",
          "Tautan pengguna kini tervalidasi skema."
        ),
        pilih(
          "Tantangan: data di dalam skrip",
          "Cara aman menanam data server ke halaman sebagai JavaScript?",
          [
            ["JSON.stringify dengan encoding </script> atau kirim lewat elemen data JSON terpisah", true, "Benar. Data harus tetap data, tidak bisa menutup tag skrip."],
            ["Gabung string manual dengan petik", false, "Satu petik di data membobol string dan menjadi kode."],
            ["Sembunyikan di komentar HTML", false, "Komentar bukan tempat data yang aman."],
          ],
          [
            "Data di skrip harus di-encode sebagai data.",
            "JSON.stringify dan cegah penutup tag skrip.",
          ],
          "Konteks skrip adalah konteks paling sensitif.",
          "Penanaman data diperbaiki."
        ),
      ],
      "Encoding dipilih per konteks: HTML, atribut, URL, JavaScript.",
      ["href wajib validasi skema", "JSON.stringify untuk data di skrip", "Hapus kata script itu rapuh"]
    ),
    // Trusted Types
    sesi(
      "Trusted Types memaksa sink aman",
      "Aplikasi web besar perusahaan mengaktifkan Trusted Types lewat CSP agar innerHTML hanya menerima nilai yang sudah disanitasi kebijakan resmi, bukan string mentah.",
      "Kamu bisa memahami dan menerapkan Trusted Types bertahap.",
      [
        pilih(
          "Cara kerja Trusted Types",
          "Apa yang dilakukan Trusted Types?",
          [
            ["Browser menolak string mentah ke sink berbahaya; hanya nilai dari kebijakan sanitasi yang diterima", true, "Benar. Sink menjadi aman secara bawaan dan terpusat."],
            ["Mengenkripsi HTML halaman", false, "Bukan enkripsi; ini penegakan tipe di sink DOM."],
            ["Memblokir semua JavaScript", false, "JavaScript tetap jalan; sink-nya yang dijaga."],
          ],
          [
            "Sink hanya menerima nilai terpercaya.",
            "String mentah ditolak browser.",
          ],
          "Trusted Types mengubah XSS DOM dari bug tersebar jadi kebijakan terpusat.",
          "Konsep Trusted Types dipahami."
        ),
        urut(
          "Terapkan Trusted Types bertahap",
          "Susun penerapan Trusted Types tanpa mematahkan aplikasi.",
          [
            "Aktifkan mode report-only lewat CSP dan kumpulkan pelanggaran",
            "Buat kebijakan sanitasi resmi memakai DOMPurify",
            "Perbaiki sink yang melanggar memakai kebijakan atau textContent",
            "Aktifkan penegakan require-trusted-types-for 'script'",
            "Pantau laporan pelanggaran",
          ],
          [
            "Amati, buat kebijakan, perbaiki, tegakkan, pantau.",
            "Report-only, kebijakan DOMPurify, perbaiki sink, enforce, pantau.",
          ],
          "Bertahap report-only mencegah aplikasi patah massal.",
          "Rencana Trusted Types disusun."
        ),
        isi(
          "Tantangan: kebijakan default",
          "Isi kehati-hatian kebijakan Trusted Types.",
          [
            { label: "Kebijakan sanitasi resmi memakai library", terima: ["dompurify", "sanitizer teruji"], opsi: ["DOMPurify", "Regex sendiri", "Tanpa sanitasi"] },
            { label: "Kebijakan yang mengembalikan string apa adanya sama dengan", terima: ["mematikan perlindungan", "tidak ada perlindungan", "percuma"], opsi: ["Mematikan perlindungan", "Perlindungan penuh", "Enkripsi"] },
          ],
          "Kebijakan memakai {0}; kebijakan lolos apa adanya berarti {1}.",
          [
            "Kebijakan harus benar-benar menyanitasi.",
            "DOMPurify dan mematikan perlindungan.",
          ],
          "Trusted Types sekuat kebijakan sanitasinya.",
          "Kebijakan sanitasi resmi ditetapkan."
        ),
      ],
      "Trusted Types memaksa sink hanya menerima nilai tersanitasi.",
      ["Browser menolak string mentah ke sink", "Report-only sebelum enforce", "Kebijakan wajib sanitasi nyata"]
    ),
    // Sanitizer
    sesi(
      "Sanitasi komentar kaya yang benar",
      "Forum perusahaan mengizinkan komentar dengan tebal, miring, dan tautan. Sanitasi lama memakai regex menghapus kata script dan terbukti bolong di lab dengan tag dan atribut lain.",
      "Kamu bisa memakai sanitizer teruji dengan allow-list tag.",
      [
        pilih(
          "Kenapa regex sanitasi gagal",
          "Kenapa menghapus kata script dengan regex tidak cukup?",
          [
            ["XSS punya banyak tag, atribut event, dan encoding; regex selalu ketinggalan", true, "Benar. Parser HTML jauh lebih rumit dari pola regex."],
            ["Regex terlalu lambat", false, "Bukan kecepatan, kelengkapan yang gagal."],
            ["Kata script tidak berbahaya", false, "Bahaya datang dari banyak vektor selain tag script."],
          ],
          [
            "HTML punya banyak jalan menjadi kode.",
            "Parser mengalahkan regex.",
          ],
          "Sanitasi HTML butuh parser dan allow-list, bukan regex.",
          "Sanitasi regex ditinggalkan."
        ),
        kode(
          "Sanitasi dengan DOMPurify",
          "Perbaiki sanitasi komentar lab memakai DOMPurify dengan allow-list tag b, i, a dan atribut href saja.",
          "JavaScript (browser)",
          "function bersihKomentar(html) {\n  return html.replace(/script/gi, '');\n}",
          [
            ["Memakai DOMPurify.sanitize", "DOMPurify\\.sanitize"],
            ["Allow-list tag dibatasi", "ALLOWED_TAGS"],
            ["Tidak lagi regex script", "^(?![\\s\\S]*replace\\(/script)"],
          ],
          "function bersihKomentar(html) {\n  return DOMPurify.sanitize(html, {\n    ALLOWED_TAGS: ['b', 'i', 'a'],\n    ALLOWED_ATTR: ['href'],\n  });\n}",
          [
            "DOMPurify dengan ALLOWED_TAGS dan ALLOWED_ATTR.",
            "Hanya b, i, a dan href yang lolos.",
          ],
          "Allow-list tag dan atribut adalah inti sanitasi aman.",
          "Komentar kaya kini tersanitasi benar."
        ),
        tandai(
          "Tantangan: yang harus dibuang sanitizer",
          "Tandai yang wajib dibuang sanitizer komentar.",
          ["Konten komentar", "Keterangan"],
          [
            ["Tag img dengan atribut onerror", "event handler berbahaya"],
            ["Tautan href javascript:...", "skema berbahaya"],
            ["Tag b untuk tebal", "diizinkan forum"],
            ["Atribut style dengan expression lama", "vektor lama berbahaya"],
            ["Tautan https ke situs mitra", "diizinkan"],
          ],
          [0, 1, 3],
          [
            "Event handler, skema javascript, style berbahaya dibuang.",
            "onerror, javascript:, style expression wajib hilang.",
          ],
          "Sanitizer membuang vektor, mempertahankan format sah.",
          "Aturan sanitasi diverifikasi."
        ),
      ],
      "Sanitasi HTML memakai parser teruji dan allow-list.",
      ["Regex kalah dari parser HTML", "DOMPurify allow-list tag/atribut", "Event handler dan javascript: dibuang"]
    ),
    // Nonce CSP
    sesi(
      "Nonce CSP yang statis sama di semua halaman",
      "Audit menemukan CSP situs memakai nonce yang sama di semua halaman dan semua pengguna, tertulis di template. Skrip suntikan di lab cukup menyalin nonce itu.",
      "Kamu bisa menerapkan nonce CSP acak per respons dengan benar.",
      [
        pilih(
          "Syarat nonce CSP",
          "Nonce CSP yang benar harus bagaimana?",
          [
            ["Acak kriptografis, unik per respons, tidak bisa ditebak penyerang", true, "Benar. Nonce yang diketahui penyerang tidak melindungi apa pun."],
            ["Sama di semua halaman agar mudah", false, "Itulah temuan audit ini; penyerang tinggal menyalin."],
            ["Pendek agar hemat", false, "Nonce pendek bisa ditebak."],
          ],
          [
            "Nonce adalah rahasia sesaat per respons.",
            "Acak unik per respons.",
          ],
          "Nonce statis adalah unsafe-inline yang menyamar.",
          "Nonce statis ditandai kritis."
        ),
        urut(
          "Alur nonce per respons",
          "Susun alur CSP nonce yang benar di server.",
          [
            "Server membuat nonce acak baru untuk respons ini",
            "Header CSP mencantumkan nonce itu di script-src",
            "Tag skrip sah halaman diberi atribut nonce yang sama",
            "Skrip tanpa nonce yang cocok ditolak browser",
            "Respons berikutnya memakai nonce berbeda",
          ],
          [
            "Buat acak, cantumkan di header, tandai skrip sah, tolak sisanya, ganti tiap respons.",
            "Nonce acak, header, atribut skrip, penolakan, nonce baru.",
          ],
          "Hanya skrip yang ditandai server yang berjalan.",
          "Alur nonce per respons diterapkan."
        ),
        isi(
          "Tantangan: strict-dynamic",
          "Isi keuntungan strict-dynamic bersama nonce.",
          [
            { label: "Skrip bernonce boleh memuat skrip lain yang", terima: ["dipercaya", "dimuatnya", "dibutuhkan"], opsi: ["Dimuatnya (dipercaya turunan)", "Sembarang dari internet", "Tanpa batas"] },
            { label: "Daftar host di script-src menjadi tidak", terima: ["diperlukan", "perlu"], opsi: ["Diperlukan", "Berbahaya", "Dilarang hukum"] },
          ],
          "strict-dynamic: skrip bernonce memuat yang {0}; daftar host tidak {1} lagi.",
          [
            "Kepercayaan menurun dari skrip bernonce.",
            "Dimuatnya dan diperlukan.",
          ],
          "Nonce + strict-dynamic adalah CSP modern yang praktis.",
          "CSP diperbarui ke nonce strict-dynamic."
        ),
      ],
      "Nonce CSP acak unik per respons; statis sama dengan tanpa perlindungan.",
      ["Nonce rahasia sesaat", "Skrip sah ditandai nonce sama", "strict-dynamic mempermudah pemeliharaan"]
    ),
  ],
  20: [
    // CSRF
    sesi(
      "Transfer yang terpicu dari situs lain",
      "Pengguna bank lab sedang login, lalu membuka situs asing yang diam-diam mengirim form transfer ke bank. Browser menyertakan cookie sesi, dan transfer berjalan atas nama pengguna.",
      "Kamu bisa mengenali CSRF dan memasang pertahanan berlapis.",
      [
        pilih(
          "Inti serangan CSRF",
          "Kenapa transfer dari situs asing itu berhasil?",
          [
            ["Browser menyertakan cookie sesi otomatis; server tidak bisa membedakan permintaan sah dan palsu", true, "Benar. Otoritas ambient cookie disalahgunakan situs lain."],
            ["Password pengguna bocor", false, "Tidak perlu password; sesi yang hidup yang disalahgunakan."],
            ["Situs asing membaca cookie bank", false, "Situs asing tidak membaca cookie; browser yang menyertakannya."],
          ],
          [
            "Cookie ikut otomatis, niat pengguna tidak diperiksa.",
            "Otoritas ambient disalahgunakan.",
          ],
          "CSRF menyerang kepercayaan server pada cookie yang datang.",
          "Mekanisme CSRF dipahami."
        ),
        tandai(
          "Syarat serangan CSRF",
          "Tandai syarat yang membuat CSRF bisa terjadi.",
          ["Syarat", "Keterangan"],
          [
            ["Aksi mengubah keadaan (transfer, ganti email)", "dampak nyata"],
            ["Autentikasi hanya mengandalkan cookie otomatis", "otoritas ambient"],
            ["Parameter permintaan bisa ditebak penyerang", "form palsu bisa dibuat"],
            ["Aksi hanya membaca halaman publik", "tanpa perubahan keadaan"],
            ["Tidak ada token anti-CSRF atau cek origin", "tanpa pembeda niat"],
          ],
          [0, 1, 2, 4],
          [
            "Ubah keadaan, cookie otomatis, parameter tertebak, tanpa token.",
            "Empat syarat itu membuat CSRF hidup.",
          ],
          "Memutus satu syarat saja bisa mematikan serangan.",
          "Syarat CSRF terpetakan."
        ),
        isi(
          "Tantangan: pertahanan berlapis",
          "Isi pertahanan CSRF berlapis untuk aplikasi bank lab.",
          [
            { label: "Form sensitif wajib token", terima: ["anti-csrf", "csrf", "anti csrf"], opsi: ["Anti-CSRF", "Diskon", "Antrean"] },
            { label: "Cookie sesi diatur SameSite", terima: ["lax", "strict"], opsi: ["Lax / Strict", "None tanpa Secure", "Tidak diatur"] },
            { label: "Transfer besar wajib autentikasi", terima: ["ulang", "tambahan", "re-authentication"], opsi: ["Ulang", "Dihapus", "Otomatis"] },
          ],
          "Token {0}, SameSite {1}, transfer besar autentikasi {2}.",
          [
            "Token, SameSite, re-auth berlapis.",
            "Anti-CSRF, Lax/Strict, ulang.",
          ],
          "Satu lapisan bisa gagal; gabungannya menutup CSRF.",
          "Pertahanan CSRF berlapis dipasang."
        ),
      ],
      "CSRF menyalahgunakan cookie otomatis; dilawan token, SameSite, re-auth.",
      ["Browser menyertakan cookie otomatis", "Aksi ubah keadaan adalah target", "Pertahanan berlapis"]
    ),
    // Ambient Authority
    sesi(
      "Cookie yang selalu ikut ke mana-mana",
      "Arsitek aplikasi menjelaskan ambient authority ke tim: cookie sesi terkirim otomatis pada permintaan ke domainnya, siapa pun yang memicu permintaan itu.",
      "Kamu bisa membedakan autentikasi ambient dan eksplisit.",
      [
        pilih(
          "Ambient authority artinya",
          "Apa arti ambient authority pada cookie sesi?",
          [
            ["Kredensial terkirim otomatis tanpa tindakan sadar pengguna pada tiap permintaan", true, "Benar. Itulah yang disalahgunakan CSRF."],
            ["Cookie hanya terkirim bila pengguna mengetik password", false, "Itu kebalikannya; cookie justru otomatis."],
            ["Cookie berlaku di semua domain", false, "Cookie terikat domainnya, tetapi otomatis di domain itu."],
          ],
          [
            "Otomatis tanpa niat sadar per permintaan.",
            "Kredensial ikut sendiri.",
          ],
          "Otoritas ambient adalah akar CSRF.",
          "Konsep ambient authority dipahami."
        ),
        tandai(
          "Pilah ambient dan eksplisit",
          "Tandai kredensial yang bersifat ambient (terkirim otomatis).",
          ["Kredensial", "Keterangan"],
          [
            ["Cookie sesi domain aplikasi", "otomatis oleh browser"],
            ["Header Authorization Bearer yang dipasang kode aplikasi", "eksplisit oleh aplikasi"],
            ["Sertifikat klien TLS yang dipilih browser otomatis", "ambient"],
            ["Token anti-CSRF di form yang disisipkan aplikasi", "eksplisit, membuktikan niat"],
            ["Autentikasi Basic yang di-cache browser", "otomatis terkirim"],
          ],
          [0, 2, 4],
          [
            "Otomatis oleh browser adalah ambient.",
            "Cookie, sertifikat klien otomatis, Basic cache adalah ambient.",
          ],
          "API dengan header eksplisit secara alami lebih tahan CSRF.",
          "Kredensial ambient terpetakan."
        ),
        isi(
          "Tantangan: desain API",
          "Isi pilihan desain API terhadap CSRF.",
          [
            { label: "API memakai header Authorization eksplisit sehingga situs asing tidak bisa", terima: ["memicu permintaan sah", "menyertakan kredensial", "membuat permintaan terautentikasi"], opsi: ["Menyertakan kredensial otomatis", "Membaca internet", "Menulis HTML"] },
            { label: "Bila tetap memakai cookie, wajib token", terima: ["anti-csrf", "csrf"], opsi: ["Anti-CSRF", "Promosi", "Antrean"] },
          ],
          "Header eksplisit mencegah situs asing {0}; cookie wajib token {1}.",
          [
            "Eksplisit melawan ambient.",
            "Menyertakan kredensial dan anti-CSRF.",
          ],
          "Desain kredensial menentukan permukaan CSRF.",
          "Standar API ditetapkan."
        ),
      ],
      "Ambient authority cookie adalah akar CSRF; header eksplisit melawannya.",
      ["Cookie terkirim otomatis", "Bearer header eksplisit tahan CSRF", "Cookie wajib token anti-CSRF"]
    ),
    // Anti-CSRF Token
    sesi(
      "Token rahasia di setiap form",
      "Aplikasi keuangan lab memasang token anti-CSRF: nilai acak per sesi yang disisipkan ke form dan diverifikasi server. Situs asing tidak tahu token itu.",
      "Kamu bisa menerapkan token anti-CSRF dengan benar.",
      [
        kode(
          "Verifikasi token anti-CSRF",
          "Perbaiki handler transfer lab: tolak 403 bila token form tidak cocok dengan token sesi, dibandingkan constant-time.",
          "JavaScript (Node.js)",
          "app.post('/transfer', requireAuth, (req, res) => {\n  lakukanTransfer(req.user, req.body.tujuan, req.body.jumlah);\n  res.sendStatus(200);\n});",
          [
            ["Membandingkan token form dan sesi", "_csrf|csrfToken"],
            ["Menolak 403 bila tidak cocok", "403"],
            ["Perbandingan constant-time", "timingSafeEqual"],
          ],
          "const crypto = require('crypto');\napp.post('/transfer', requireAuth, (req, res) => {\n  const dariForm = Buffer.from(req.body._csrf || '');\n  const dariSesi = Buffer.from(req.session.csrfToken || '');\n  const cocok = dariForm.length === dariSesi.length &&\n    crypto.timingSafeEqual(dariForm, dariSesi);\n  if (!cocok) return res.sendStatus(403);\n  lakukanTransfer(req.user, req.body.tujuan, req.body.jumlah);\n  res.sendStatus(200);\n});",
          [
            "Token sesi dibandingkan dengan token form secara constant-time.",
            "timingSafeEqual, tolak 403 bila beda.",
          ],
          "Situs asing tidak bisa membaca token, jadi form palsunya selalu gagal.",
          "Transfer palsu kini ditolak 403."
        ),
        pilih(
          "Kenapa token bekerja",
          "Kenapa token anti-CSRF memutus serangan?",
          [
            ["Situs asing tidak bisa membaca token dari halaman asli karena same-origin policy", true, "Benar. Token adalah rahasia yang hanya diketahui halaman sah."],
            ["Token membuat cookie tidak terkirim", false, "Cookie tetap terkirim; token membuktikan niat dari halaman sah."],
            ["Token mengenkripsi transfer", false, "Bukan enkripsi; ini bukti asal form."],
          ],
          [
            "Rahasia yang tidak bisa dibaca situs asing.",
            "Same-origin policy menjaga token.",
          ],
          "Token mengubah permintaan ambient menjadi bukti niat eksplisit.",
          "Cara kerja token dipahami."
        ),
        tandai(
          "Tantangan: kesalahan token",
          "Tandai penerapan token anti-CSRF yang lemah.",
          ["Penerapan", "Keterangan"],
          [
            ["Token sama untuk semua pengguna dan sesi", "bisa diambil dari akun sendiri"],
            ["Token hanya diperiksa di frontend", "API langsung melewati"],
            ["Token acak per sesi, diverifikasi server", "pola benar"],
            ["Token diterima lewat GET dan tercatat di log", "bocor lewat riwayat dan log"],
            ["Endpoint sensitif tertentu dikecualikan tanpa alasan", "lubang tersisa"],
          ],
          [0, 1, 3, 4],
          [
            "Sama untuk semua, cek frontend, lewat GET, pengecualian adalah lemah.",
            "Semua kecuali pola benar adalah kelemahan.",
          ],
          "Token harus rahasia, per sesi, dan diverifikasi server di semua aksi sensitif.",
          "Kelemahan token terpetakan."
        ),
      ],
      "Token anti-CSRF per sesi diverifikasi server memutus CSRF.",
      ["Situs asing tidak bisa membaca token", "Constant-time, tolak 403", "Semua aksi sensitif wajib token"]
    ),
    // SameSite
    sesi(
      "SameSite Lax dan Strict",
      "Aplikasi perusahaan mengatur cookie sesi SameSite=Lax. Tim bertanya bedanya dengan Strict dan kenapa Lax masih mengizinkan sebagian permintaan lintas situs.",
      "Kamu bisa memilih SameSite yang tepat per jenis cookie.",
      [
        pilih(
          "Perilaku SameSite=Lax",
          "Cookie SameSite=Lax terkirim pada permintaan lintas situs yang mana?",
          [
            ["Navigasi GET tingkat atas (klik tautan), tetapi tidak pada POST lintas situs", true, "Benar. Lax menjaga kenyamanan tautan masuk sambil memblokir POST CSRF."],
            ["Semua permintaan lintas situs", false, "Itu SameSite=None."],
            ["Tidak pernah lintas situs sama sekali", false, "Itu Strict."],
          ],
          [
            "Lax longgar untuk navigasi, ketat untuk POST.",
            "GET tingkat atas ya, POST lintas situs tidak.",
          ],
          "Lax adalah keseimbangan bawaan browser modern.",
          "Perilaku Lax dipahami."
        ),
        tandai(
          "Pilih SameSite per cookie",
          "Tandai pilihan SameSite yang tepat.",
          ["Cookie dan pilihan", "Keterangan"],
          [
            ["Cookie sesi aplikasi utama: Lax", "keseimbangan umum"],
            ["Cookie sesi admin sangat sensitif: Strict", "paling ketat"],
            ["Cookie embed pihak ketiga yang memang lintas situs: None + Secure", "syarat lintas situs"],
            ["Cookie sesi: None tanpa Secure", "terbuka dan tidak aman"],
            ["Cookie preferensi bahasa: Lax", "wajar"],
          ],
          [0, 1, 2, 4],
          [
            "Lax umum, Strict sensitif, None+Secure untuk embed sah.",
            "Semua kecuali None tanpa Secure tepat.",
          ],
          "SameSite dipilih mengikuti kebutuhan lintas situs yang nyata.",
          "Kebijakan SameSite per cookie dibuat."
        ),
        isi(
          "Tantangan: batas SameSite",
          "Isi batas perlindungan SameSite terhadap CSRF.",
          [
            { label: "Serangan dari subdomain yang kompromi masih bisa lolos karena dianggap", terima: ["same-site", "situs yang sama", "se-situs"], opsi: ["Same-site", "Berbeda planet", "Offline"] },
            { label: "Karena itu token anti-CSRF tetap", terima: ["diperlukan", "wajib", "dipakai"], opsi: ["Diperlukan", "Dihapus", "Dilarang"] },
          ],
          "Subdomain kompromi dianggap {0}; token tetap {1}.",
          [
            "SameSite bukan same-origin.",
            "Same-site dan diperlukan.",
          ],
          "SameSite adalah lapisan, token adalah fondasi.",
          "Pertahanan CSRF berlapis dipertahankan."
        ),
      ],
      "SameSite Lax/Strict adalah lapisan CSRF, bukan pengganti token.",
      ["Lax: GET atas ya, POST lintas tidak", "Strict untuk paling sensitif", "Subdomain kompromi lolos SameSite"]
    ),
    // Origin Check
    sesi(
      "Memeriksa Origin dan Referer",
      "API lab menambahkan pemeriksaan header Origin pada permintaan mengubah keadaan sebagai lapisan tambahan di samping token anti-CSRF.",
      "Kamu bisa menerapkan pemeriksaan Origin dengan benar.",
      [
        kode(
          "Periksa header Origin",
          "Perbaiki middleware lab: untuk POST, Origin harus sama dengan origin aplikasi; selain itu tolak 403.",
          "JavaScript (Node.js)",
          "app.use((req, res, next) => next());",
          [
            ["Membaca header origin", "headers\\.origin|headers\\['origin'\\]"],
            ["Membandingkan dengan origin aplikasi", "app\\.perusahaan\\.id|ORIGIN"],
            ["Menolak 403", "403"],
          ],
          "const ORIGIN_APLIKASI = 'https://app.perusahaan.id';\napp.use((req, res, next) => {\n  if (req.method !== 'GET' && req.headers.origin !== ORIGIN_APLIKASI) {\n    return res.sendStatus(403);\n  }\n  next();\n});",
          [
            "POST dari origin asing ditolak.",
            "Cek req.headers.origin untuk bukan GET, tolak 403.",
          ],
          "Origin memberi tahu situs pemicu permintaan secara andal di browser modern.",
          "POST lintas origin kini ditolak."
        ),
        pilih(
          "Origin vs Referer",
          "Kenapa Origin lebih andal dari Referer untuk cek CSRF?",
          [
            ["Origin selalu dikirim browser pada POST lintas origin dan tidak bisa dipalsukan halaman web", true, "Benar. Referer bisa hilang karena kebijakan privasi."],
            ["Referer selalu kosong", false, "Referer sering ada, hanya tidak selalu."],
            ["Origin dienkripsi", false, "Origin tidak dienkripsi; ia tidak bisa dipalsukan oleh halaman."],
          ],
          [
            "Origin wajib dan tak terpalsukan oleh halaman.",
            "Referer bisa hilang, Origin andal.",
          ],
          "Cek Origin adalah lapisan CSRF yang murah dan kuat.",
          "Cek Origin dipilih sebagai lapisan."
        ),
        isi(
          "Tantangan: permintaan tanpa Origin",
          "Sebagian klien non-browser tidak mengirim Origin. Isi kebijakannya.",
          [
            { label: "Permintaan cookie-auth tanpa Origin pada aksi sensitif sebaiknya", terima: ["ditolak", "membutuhkan token"], opsi: ["Ditolak / wajib token", "Selalu diterima", "Diabaikan"] },
            { label: "API token Bearer eksplisit tidak bergantung cek", terima: ["origin", "csrf"], opsi: ["Origin", "Password", "Warna"] },
          ],
          "Tanpa Origin aksi sensitif {0}; API Bearer tidak bergantung {1}.",
          [
            "Ketidakhadiran bukti bukan bukti sah.",
            "Ditolak dan Origin.",
          ],
          "Kebijakan tanpa Origin harus eksplisit, bukan lolos diam-diam.",
          "Kebijakan Origin ditetapkan."
        ),
      ],
      "Cek Origin adalah lapisan CSRF tambahan yang andal.",
      ["Origin tak terpalsukan halaman", "Referer bisa hilang", "Tanpa Origin jangan lolos diam-diam"]
    ),
    // Safe Methods
    sesi(
      "GET yang menghapus data",
      "Aplikasi lab punya tautan GET /hapus-akun dan GET /transfer yang mengubah keadaan. Gambar di situs asing yang memuat URL itu cukup untuk memicu aksinya saat pengguna login membukanya.",
      "Kamu bisa menegakkan metode aman hanya untuk membaca.",
      [
        pilih(
          "Prinsip metode aman",
          "GET dan HEAD seharusnya bagaimana?",
          [
            ["Hanya membaca, tidak mengubah keadaan; aksi ubah memakai POST/PUT/DELETE ber-token", true, "Benar. GET bisa dipicu gambar, tautan, dan prefetch tanpa niat."],
            ["Boleh menghapus asal cepat", false, "GET penghapus adalah undangan CSRF dan kecelakaan prefetch."],
            ["GET hanya untuk admin", false, "Bukan soal siapa, soal makna metodenya."],
          ],
          [
            "GET yang mengubah keadaan melanggar kontrak HTTP.",
            "Baca saja; ubah lewat POST ber-token.",
          ],
          "Metode aman yang benar memutus CSRF paling sederhana.",
          "Prinsip metode aman disepakati."
        ),
        tandai(
          "Temukan GET pengubah keadaan",
          "Tandai endpoint lab yang melanggar metode aman.",
          ["Endpoint", "Keterangan"],
          [
            ["GET /hapus-akun", "menghapus lewat GET"],
            ["GET /produk?kategori=buku", "membaca daftar"],
            ["GET /setujui-pembayaran?id=9", "menyetujui lewat GET"],
            ["POST /transfer dengan token anti-CSRF", "pola benar"],
            ["GET /logout yang mengakhiri sesi", "mengubah keadaan lewat GET"],
          ],
          [0, 2, 4],
          [
            "Hapus, setujui, logout lewat GET adalah pelanggaran.",
            "Ketiganya mengubah keadaan.",
          ],
          "Logout pun sebaiknya POST agar tidak dipicu situs asing.",
          "GET pengubah keadaan terdaftar."
        ),
        kode(
          "Ubah hapus akun jadi POST ber-token",
          "Perbaiki endpoint hapus akun lab menjadi POST dengan verifikasi token anti-CSRF.",
          "JavaScript (Node.js)",
          "app.get('/hapus-akun', requireAuth, (req, res) => {\n  db.hapusAkun(req.user.id);\n  res.sendStatus(200);\n});",
          [
            ["Metode POST", "app\\.post"],
            ["Token anti-CSRF diverifikasi", "csrf"],
            ["Menolak token salah", "403"],
          ],
          "app.post('/hapus-akun', requireAuth, (req, res) => {\n  if (req.body._csrf !== req.session.csrfToken) return res.sendStatus(403);\n  db.hapusAkun(req.user.id);\n  res.sendStatus(200);\n});",
          [
            "POST plus token, bukan GET.",
            "app.post dan cek _csrf, tolak 403.",
          ],
          "Aksi destruktif menuntut metode ubah dan bukti niat.",
          "Hapus akun kini POST ber-token."
        ),
      ],
      "GET hanya membaca; aksi ubah POST ber-token.",
      ["GET penghapus adalah undangan CSRF", "Prefetch bisa memicu GET", "Logout sebaiknya POST"]
    ),
    // Double Submit
    sesi(
      "Double submit cookie untuk API stateless",
      "API lab tidak menyimpan sesi server; token anti-CSRF memakai pola double submit: nilai acak di cookie dan header harus sama.",
      "Kamu bisa menerapkan double submit dengan benar dan tahu batasnya.",
      [
        urut(
          "Alur double submit",
          "Susun alur double submit cookie.",
          [
            "Server menetapkan cookie berisi token acak",
            "Aplikasi membaca cookie dan mengirim nilainya di header permintaan",
            "Server membandingkan nilai header dan cookie",
            "Cocok berarti permintaan berasal dari halaman yang bisa membaca cookie",
            "Tidak cocok ditolak 403",
          ],
          [
            "Cookie dan header harus sama; situs asing tidak bisa membaca cookie.",
            "Set cookie, header sama, bandingkan, cocok lanjut, beda tolak.",
          ],
          "Double submit membuktikan halaman bisa membaca cookie domain sendiri.",
          "Alur double submit diterapkan."
        ),
        pilih(
          "Kelemahan double submit polos",
          "Kelemahan double submit tanpa tanda tangan?",
          [
            ["Subdomain yang bisa menetapkan cookie bisa menanam token yang diketahui penyerang", true, "Benar. Token bertanda tangan (signed double submit) menutupnya."],
            ["Terlalu cepat", false, "Bukan soal kecepatan."],
            ["Tidak bekerja di HTTPS", false, "Bekerja normal di HTTPS."],
          ],
          [
            "Siapa yang bisa menanam cookie menentukan keamanannya.",
            "Subdomain penanam cookie adalah kelemahannya.",
          ],
          "Signed double submit mengikat token ke rahasia server.",
          "Token ditandatangani server."
        ),
        isi(
          "Tantangan: cookie token",
          "Isi pengaturan cookie token double submit.",
          [
            { label: "Cookie token harus bisa dibaca JavaScript aplikasi, jadi tanpa", terima: ["httponly"], opsi: ["HttpOnly", "Secure", "SameSite"] },
            { label: "Tetapi tetap wajib Secure dan SameSite", terima: ["lax", "strict"], opsi: ["Lax / Strict", "None", "Kosong"] },
          ],
          "Tanpa {0} agar terbaca aplikasi, tetap Secure dan SameSite {1}.",
          [
            "Terbaca aplikasi adalah syarat polanya.",
            "HttpOnly dan Lax.",
          ],
          "Cookie token berbeda dari cookie sesi: ia memang untuk dibaca aplikasi.",
          "Pengaturan cookie token ditetapkan."
        ),
      ],
      "Double submit: cookie dan header sama, sebaiknya bertanda tangan.",
      ["Situs asing tidak bisa membaca cookie", "Subdomain penanam cookie adalah risiko", "Signed token menutupnya"]
    ),
    // Re-authentication
    sesi(
      "Autentikasi ulang untuk aksi paling sensitif",
      "Aplikasi keuangan lab meminta password atau passkey lagi sebelum ganti email, tambah penerima transfer, dan cairkan dana besar, walau pengguna sudah login.",
      "Kamu bisa menerapkan re-authentication dan step-up yang proporsional.",
      [
        tandai(
          "Aksi yang wajib re-auth",
          "Tandai aksi yang wajar mewajibkan autentikasi ulang.",
          ["Aksi", "Keterangan"],
          [
            ["Mengganti email pemulihan akun", "menguasai pemulihan"],
            ["Melihat saldo", "baca biasa"],
            ["Menambah penerima transfer baru", "jalur uang baru"],
            ["Mengubah password", "kredensial inti"],
            ["Membaca riwayat transaksi sendiri", "baca biasa"],
          ],
          [0, 2, 3],
          [
            "Pemulihan, penerima baru, password adalah aksi kritis.",
            "Ketiganya wajib re-auth.",
          ],
          "Re-auth membatasi kerusakan sesi yang dicuri atau CSRF yang lolos.",
          "Daftar aksi wajib re-auth dibuat."
        ),
        pilih(
          "Kenapa re-auth melawan CSRF dan sesi curi",
          "Kenapa autentikasi ulang efektif untuk aksi kritis?",
          [
            ["Penyerang CSRF dan pencuri sesi tidak tahu password atau tidak memegang passkey korban", true, "Benar. Bukti segar membedakan pemilik dari pemegang sesi."],
            ["Membuat aplikasi lebih lambat sehingga penyerang bosan", false, "Bukan soal lambat, soal bukti kepemilikan segar."],
            ["Menghapus cookie sesi", false, "Sesi tetap ada; aksi kritis yang dijaga ekstra."],
          ],
          [
            "Bukti segar yang tidak dimiliki penyerang.",
            "Password/passkey korban tidak di tangan penyerang.",
          ],
          "Step-up authentication menjaga aksi, bukan hanya pintu masuk.",
          "Re-auth dipasang di aksi kritis."
        ),
        isi(
          "Tantangan: jendela re-auth",
          "Isi kebijakan jendela autentikasi ulang.",
          [
            { label: "Setelah re-auth, aksi kritis diizinkan selama beberapa", terima: ["menit", "menit saja"], opsi: ["Menit saja", "Hari", "Selamanya"] },
            { label: "Metode re-auth terkuat adalah", terima: ["passkey", "fido2", "kunci keamanan"], opsi: ["Passkey / FIDO2", "Kode ke email sama", "Pertanyaan rahasia"] },
          ],
          "Jendela re-auth beberapa {0}; metode terkuat {1}.",
          [
            "Singkat dan tahan phishing.",
            "Menit dan passkey.",
          ],
          "Jendela pendek membatasi penyalahgunaan bukti segar.",
          "Kebijakan re-auth ditetapkan."
        ),
      ],
      "Re-authentication menjaga aksi kritis dari CSRF dan sesi curi.",
      ["Email pemulihan dan penerima baru wajib re-auth", "Bukti segar membedakan pemilik", "Jendela menit, passkey terkuat"]
    ),
  ],
}
