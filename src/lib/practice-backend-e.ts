import type { BackendPracticeSpec } from "./practice"
import { beSesi, isi, pilih, tandai, term, urut } from "./practice-build"

/* Fase Praktik Backend 2 (bagian E): TypeScript dari Nol,
   Node.js Dasar, NestJS dari Nol. Dua langkah workspace per
   lesson; langkah tantangan dari latihan ngoding lama. */

export const PRACTICE_BACKEND_E: Record<string, BackendPracticeSpec[]> = {
  "typescript-dari-nol": [
    beSesi(
      "Label produk bertipe",
      "Toko kopi di Bandung mulai memakai TypeScript untuk katalog. Nama produk, harga, dan stok tidak boleh tertukar tipenya sejak di editor.",
      "Kamu bisa memilih anotasi tipe dan const atau let yang tepat untuk data produk.",
      [
        isi(
          "Beri tipe datanya",
          "Pilih deklarasi yang tepat untuk data Kopi Arabika.",
          [
            {
              label: "Nama produk tetap",
              terima: ['const produk: string = "Kopi Arabika"'],
              opsi: [
                'const produk: string = "Kopi Arabika"',
                'let produk: number = "Kopi Arabika"',
                "const produk = 85000",
              ],
            },
            {
              label: "Harga bisa berubah",
              terima: ["let harga: number = 85000"],
              opsi: [
                "let harga: number = 85000",
                'const harga: string = "85000"',
                "let harga: boolean = 85000",
              ],
            },
            {
              label: "Stok tersedia atau tidak",
              terima: ["let tersedia: boolean = true"],
              opsi: [
                "let tersedia: boolean = true",
                'let tersedia: string = "ya"',
                "const tersedia: number = true",
              ],
            },
            {
              label: "Rangkai label",
              terima: ["`${produk} Rp${harga}`"],
              opsi: [
                "`${produk} Rp${harga}`",
                '"produk + harga"',
                "produk.harga",
              ],
            },
          ],
          "{0}\n{1}\n{2}\nconst label = {3}",
          [
            "Anotasi tipe ditulis setelah titik dua.",
            "const untuk tetap, let untuk yang berubah; template literal merangkai teks.",
          ],
          "Tipe dasar string, number, boolean menangkap tertukarnya data sejak editor.",
          "Label katalog tampil: Kopi Arabika Rp85000."
        ),
        tandai(
          "Temukan kesalahan tipe",
          "Editor menandai beberapa baris. Tandai baris yang memang salah tipe.",
          ["Baris", "Maksud"],
          [
            ['let harga: number = "85000"', "harga dari formulir"],
            ["let stok: number = 12", "stok gudang"],
            ["const nama: string = 42", "nama produk"],
            ["let aktif: boolean = true", "produk aktif"],
            ['harga = "gratis"', "promo dadakan"],
          ],
          [0, 2, 4],
          [
            "Bandingkan tipe anotasi dengan nilai yang diberikan.",
            "Harga number tidak bisa diisi string, meski isinya angka.",
          ],
          "TypeScript menolak nilai yang tidak cocok dengan anotasinya sebelum program jalan.",
          "Tiga kesalahan tipe ketahuan di editor, bukan di tangan pelanggan."
        ),
      ],
      "Tipe dasar adalah pagar pertama TypeScript: data katalog tidak lagi tertukar diam-diam."
    ),
    beSesi(
      "Fungsi total kasir",
      "Kasir katering di Surabaya menghitung total dari harga dan jumlah. Fungsi hitungnya harus menolak teks dan selalu mengembalikan angka.",
      "Kamu bisa menentukan tipe parameter, tipe return, dan bentuk arrow function yang setara.",
      [
        isi(
          "Tentukan tanda tangannya",
          "Pilih potongan fungsi totalHarga yang bertipe benar.",
          [
            {
              label: "Parameter",
              terima: ["harga: number, jumlah: number"],
              opsi: [
                "harga: number, jumlah: number",
                "harga: string, jumlah: string",
                "harga, jumlah",
              ],
            },
            {
              label: "Tipe return",
              terima: ["): number {"],
              opsi: ["): number {", "): string {", ") {"],
            },
            {
              label: "Isi fungsi",
              terima: ["return harga * jumlah"],
              opsi: [
                "return harga * jumlah",
                "return harga + jumlah",
                "console.log(harga)",
              ],
            },
            {
              label: "Panggilan sah",
              terima: ["totalHarga(25000, 4)"],
              opsi: [
                'totalHarga("25000", 4)',
                "totalHarga(25000, 4)",
                "totalHarga(25000)",
              ],
            },
          ],
          "function totalHarga({0}{1}\n  {2}\n}\nconst total = {3} // 100000",
          [
            "Tipe parameter dan return ditulis eksplisit.",
            "Total adalah harga dikali jumlah, hasilnya number.",
          ],
          "Tanda tangan bertipe membuat panggilan salah ketahuan di editor.",
          "totalHarga(25000, 4) menghasilkan 100000 dengan aman."
        ),
        pilih(
          "Arrow function yang setara",
          "Tim ingin bentuk singkat totalHarga sebagai arrow function. Pilihan mana yang setara dan tetap bertipe?",
          [
            [
              "const totalHarga = (harga: number, jumlah: number): number => harga * jumlah",
              true,
              "Benar. Arrow function bentuk singkat dengan tipe yang sama.",
            ],
            [
              "const totalHarga = (harga, jumlah) => harga + jumlah",
              false,
              "Belum tepat. Tanpa tipe dan operasinya berubah jadi penjumlahan.",
            ],
            [
              "const totalHarga = harga * jumlah",
              false,
              "Belum tepat. Itu bukan function dan variabelnya tidak dikenal.",
            ],
          ],
          [
            "Bentuk singkat tidak boleh mengubah perilaku.",
            "Periksa tipe dan operasi perkaliannya.",
          ],
          "Arrow function hanya sintaks lain; kontrak tipenya tetap sama.",
          "totalHarga versi arrow lolos pemeriksaan tipe dan hasil."
        ),
      ],
      "Function bertipe adalah kontrak kecil yang bisa dipercaya pemanggilnya."
    ),
    beSesi(
      "Nilai lulus bimbel",
      "Bimbel di Yogyakarta menyaring nilai siswa yang lulus minimal 60 lalu menampilkannya sebagai label. Data asal tidak boleh ikut berubah.",
      "Kamu bisa memilih urutan filter dan map serta memprediksi hasilnya.",
      [
        isi(
          "Susun saring dan ubahnya",
          "Dari nilai [80, 45, 90, 60, 75], pilih operasi yang menghasilkan label siswa lulus.",
          [
            {
              label: "Saring yang lulus",
              terima: ["nilai.filter((n) => n >= 60)"],
              opsi: [
                "nilai.filter((n) => n >= 60)",
                "nilai.filter((n) => n < 60)",
                "nilai.map((n) => n >= 60)",
              ],
            },
            {
              label: "Ubah jadi label",
              terima: [".map((n) => `Nilai ${n}`)"],
              opsi: [
                ".map((n) => `Nilai ${n}`)",
                ".filter((n) => `Nilai ${n}`)",
                ".push(`Nilai ${n}`)",
              ],
            },
            {
              label: "Jumlah yang lulus",
              terima: ["4"],
              opsi: ["3", "4", "5"],
            },
            {
              label: "Array asal sesudahnya",
              terima: ["tetap [80, 45, 90, 60, 75]"],
              opsi: [
                "tetap [80, 45, 90, 60, 75]",
                "berubah jadi yang lulus saja",
                "kosong",
              ],
            },
          ],
          "const lulus = {0}\nconst label = lulus{1}\n// lulus ada {2} siswa, asal {3}",
          [
            "filter menyaring, map mengubah bentuk.",
            "60 termasuk lulus karena minimal 60.",
          ],
          "filter dan map menghasilkan array baru; array asal tidak berubah.",
          "Empat label nilai lulus tampil dan data asal utuh."
        ),
        tandai(
          "Siapa yang lulus",
          "Tandai nilai yang masuk daftar lulus minimal 60.",
          ["Siswa", "Nilai"],
          [
            ["Andi", "80"],
            ["Bina", "45"],
            ["Citra", "90"],
            ["Dodi", "60"],
            ["Eka", "75"],
          ],
          [0, 2, 3, 4],
          [
            "Batasnya >= 60, jadi 60 ikut lulus.",
            "Hanya 45 yang di bawah batas.",
          ],
          "Predikat filter menentukan keanggotaan; batas inklusif harus disadari.",
          "Andi, Citra, Dodi, dan Eka masuk daftar lulus."
        ),
      ],
      "Array bertipe plus filter dan map adalah pola harian backend untuk mengolah daftar data."
    ),
    beSesi(
      "Bentuk data pengguna",
      "Aplikasi kos di Malang menyimpan pengguna dengan id, nama, email, dan nomor kamar yang kadang belum ditentukan. Bentuk datanya harus jelas.",
      "Kamu bisa merancang interface dengan field wajib dan opsional yang tepat.",
      [
        isi(
          "Rancang interface-nya",
          "Pilih deklarasi field Pengguna yang sesuai kebutuhan kos.",
          [
            {
              label: "Id pengguna",
              terima: ["id: number"],
              opsi: ["id: number", "id?: number", "id: string"],
            },
            {
              label: "Email wajib",
              terima: ["email: string"],
              opsi: ["email: string", "email?: string", "email: boolean"],
            },
            {
              label: "Nomor kamar kadang kosong",
              terima: ["kamar?: string"],
              opsi: ["kamar?: string", "kamar: string", "kamar: number"],
            },
            {
              label: "Object sah",
              terima: ['{ id: 1, nama: "Sari", email: "sari@contoh.id" }'],
              opsi: [
                '{ id: 1, nama: "Sari", email: "sari@contoh.id" }',
                '{ nama: "Sari" }',
                '{ id: "1", nama: "Sari", email: "sari@contoh.id" }',
              ],
            },
          ],
          "interface Pengguna {\n  {0}\n  nama: string\n  {1}\n  {2}\n}\nconst sari: Pengguna = {3}",
          [
            "Tanda tanya membuat field opsional.",
            "Field wajib tidak boleh hilang dari object.",
          ],
          "Interface menjelaskan bentuk object; opsional hanya untuk yang memang boleh kosong.",
          "Pengguna Sari sah tanpa nomor kamar, tetapi id dan email wajib ada."
        ),
        pilih(
          "Semua field dibuat opsional",
          "Agar tidak ada error, rekanmu membuat semua field Pengguna opsional. Apa akibatnya?",
          [
            [
              "Object kosong pun lolos tipe, sehingga perlindungan interface hilang",
              true,
              "Benar. Opsional untuk semua sama saja tidak ada kontrak.",
            ],
            [
              "Program jadi lebih aman karena fleksibel",
              false,
              "Belum tepat. Fleksibilitas tanpa batas menyembunyikan data hilang.",
            ],
            [
              "TypeScript akan mengisi field kosong otomatis",
              false,
              "Belum tepat. TypeScript tidak mengarang nilai saat runtime.",
            ],
          ],
          [
            "Pikirkan object paling kosong yang akan lolos.",
            "Kontrak yang tidak menolak apa pun bukan kontrak.",
          ],
          "Field opsional dipakai hemat: hanya yang benar-benar boleh tidak ada.",
          "Hanya kamar yang opsional, sisanya tetap wajib."
        ),
      ],
      "Interface adalah cetak biru data backend; wajib dan opsionalnya harus mencerminkan kenyataan."
    ),
    beSesi(
      "Peran dan status tanpa typo",
      "Panel admin percetakan di Semarang punya peran admin, editor, dan tamu. Satu typo peran pernah membuat editor kehilangan akses tanpa pesan error.",
      "Kamu bisa membatasi pilihan nilai dengan union dan literal type.",
      [
        isi(
          "Batasi pilihannya",
          "Pilih tipe peran dan pemeriksaan edit yang menolak typo.",
          [
            {
              label: "Tipe peran",
              terima: ['type Peran = "admin" | "editor" | "tamu"'],
              opsi: [
                'type Peran = "admin" | "editor" | "tamu"',
                "type Peran = string",
                "type Peran = boolean",
              ],
            },
            {
              label: "Nilai sah",
              terima: ['const peran: Peran = "editor"'],
              opsi: [
                'const peran: Peran = "editor"',
                'const peran: Peran = "editro"',
                'const peran: Peran = "superuser"',
              ],
            },
            {
              label: "Boleh edit",
              terima: ['peran === "admin" || peran === "editor"'],
              opsi: [
                'peran === "admin" || peran === "editor"',
                'peran !== "tamu" saja tanpa tipe',
                "selalu true",
              ],
            },
          ],
          "{0}\n{1}\nconst boleh = {2}",
          [
            "Union membatasi pilihan nilai yang sah.",
            "Literal type mencegah typo status dan peran.",
          ],
          'Dengan union, "editro" ditolak editor sebelum sempat jalan.',
          "Peran editor dikenali dan typo peran tidak bisa lolos."
        ),
        tandai(
          "Nilai yang ditolak tipe",
          'Tipe StatusPesanan adalah "baru" | "dibayar" | "dikirim" | "selesai". Tandai nilai yang ditolak.',
          ["Nilai", "Sumber"],
          [
            ['"baru"', "pesanan masuk"],
            ['"dibayar"', "pembayaran lunas"],
            ['"terkirim"', "salah ketik status"],
            ['"selesai"', "pesanan tuntas"],
            ['"batalkan"', "status karangan"],
          ],
          [2, 4],
          [
            "Hanya empat literal yang sah.",
            '"terkirim" mirip "dikirim" tetapi tetap typo.',
          ],
          "Literal union membuat daftar status eksplisit dan typo langsung ketahuan.",
          "Dua status karangan ditolak TypeScript."
        ),
      ],
      "Union dan literal type cocok untuk status dan peran: pilihan terbatas, typo tertangkap awal."
    ),
    beSesi(
      "Menunggu stok dari database",
      "API toko alat tulis di Solo mengambil stok dari database yang butuh waktu. Kode harus menunggu hasil tanpa memblokir dan menangani kegagalan.",
      "Kamu bisa mengurutkan async, await, dan penanganan error pada pengambilan stok.",
      [
        urut(
          "Urutkan alur async-nya",
          "Susun langkah mengambil stok sampai hasilnya ditampilkan.",
          [
            "async function ambilStok dinyatakan mengembalikan Promise<number>",
            "Panggil ambilStok dan await hasilnya",
            "Hasil stok diterima sebagai number",
            "Tampilkan stok ke pengguna",
            "Bila gagal, tangkap error dan tampilkan pesan",
          ],
          [
            "async function selalu return Promise.",
            "await menunggu hasil sebelum baris berikutnya memakai nilainya.",
          ],
          "Query database selalu async; await membuat alurnya terbaca berurutan.",
          "Stok tampil setelah data tiba, kegagalan tertangani."
        ),
        isi(
          "Tentukan tanda tangan async",
          "Pilih potongan ambilStok dan pemanggilannya yang benar.",
          [
            {
              label: "Deklarasi",
              terima: [
                "async function ambilStok(produk: string): Promise<number>",
              ],
              opsi: [
                "async function ambilStok(produk: string): Promise<number>",
                "function ambilStok(produk: string): number",
                "async function ambilStok(): string",
              ],
            },
            {
              label: "Pemanggilan",
              terima: ['const stok = await ambilStok("Pulpen")'],
              opsi: [
                'const stok = await ambilStok("Pulpen")',
                'const stok = ambilStok("Pulpen")',
                "const stok = await 12",
              ],
            },
            {
              label: "Tanpa await, stok berisi",
              terima: ["Promise yang belum selesai"],
              opsi: [
                "Promise yang belum selesai",
                "angka 12 langsung",
                "undefined selalu",
              ],
            },
          ],
          "{0} { return 12 }\n{1}\n// tanpa await: {2}",
          [
            "Promise<number> berarti janji angka, bukan angka itu sendiri.",
            "await membuka janji menjadi nilainya.",
          ],
          "Lupa await adalah bug async paling umum: yang dipegang masih Promise.",
          "stok berisi angka 12, bukan Promise menggantung."
        ),
      ],
      "Async dan await adalah bahasa sehari-hari backend karena database dan jaringan selalu butuh waktu."
    ),
    beSesi(
      "Penghitung antrean klinik",
      "Klinik di Bogor membuat class Penghitung untuk nomor antrean. Nilai hitungannya tidak boleh diubah sembarangan dari luar.",
      "Kamu bisa merancang class dengan field private dan method yang mengubahnya.",
      [
        isi(
          "Rancang class-nya",
          "Pilih potongan class Penghitung yang menjaga nilainya.",
          [
            {
              label: "Field hitungan",
              terima: ["private nilai = 0"],
              opsi: [
                "private nilai = 0",
                "public nilai = 0",
                'nilai: string = "0"',
              ],
            },
            {
              label: "Method naik",
              terima: ["naik() { this.nilai++ }"],
              opsi: [
                "naik() { this.nilai++ }",
                "naik() { nilai++ }",
                "naik = 1",
              ],
            },
            {
              label: "Method baca",
              terima: ["sekarang() { return this.nilai }"],
              opsi: [
                "sekarang() { return this.nilai }",
                "sekarang() { this.nilai = 0 }",
                "sekarang = nilai",
              ],
            },
            {
              label: "Pemakaian",
              terima: ["const antre = new Penghitung()"],
              opsi: [
                "const antre = new Penghitung()",
                "const antre = Penghitung",
                "antre.nilai = 99",
              ],
            },
          ],
          "class Penghitung {\n  {0}\n  {1}\n  {2}\n}\n{3}",
          [
            "private membatasi akses dari luar class.",
            "this menunjuk object sendiri.",
          ],
          "Class menggabungkan data dan perilaku; private menjaga invariant hitungan.",
          "Antrean naik lewat method dan tidak bisa dilompat dari luar."
        ),
        pilih(
          "Mengubah nilai dari luar",
          "Petugas mencoba antre.nilai = 99 agar antrean cepat selesai. Apa yang terjadi dan kenapa itu baik?",
          [
            [
              "TypeScript menolak karena nilai private; perubahan harus lewat method class",
              true,
              "Benar. Enkapsulasi menjaga aturan hitungan tetap di satu tempat.",
            ],
            [
              "Berhasil dan memang itu cara memakai class",
              false,
              "Belum tepat. Itu membatalkan alasan field dibuat private.",
            ],
            [
              "Nilai berubah tetapi method sekarang tetap lama",
              false,
              "Belum tepat. Masalahnya akses langsungnya, bukan method bacanya.",
            ],
          ],
          [
            "Ingat arti private.",
            "Method adalah pintu resmi mengubah keadaan.",
          ],
          "private memaksa semua perubahan melewati perilaku yang dirancang class.",
          "Nomor antrean hanya bergerak lewat naik()."
        ),
      ],
      "Class dengan private adalah pola NestJS nanti: service menyimpan keadaan dan membuka method yang aman."
    ),
    beSesi(
      "Satu fungsi untuk banyak tipe",
      "Gudang distributor di Cirebon butuh fungsi mengambil elemen terakhir daftar, kadang daftar nama produk, kadang daftar harga. Menyalin fungsi per tipe terasa boros.",
      "Kamu bisa memakai generics agar satu fungsi aman untuk banyak tipe.",
      [
        isi(
          "Tulis generics-nya",
          "Pilih tanda tangan terakhir yang aman untuk string maupun number.",
          [
            {
              label: "Deklarasi",
              terima: ["function terakhir<T>(items: T[]): T"],
              opsi: [
                "function terakhir<T>(items: T[]): T",
                "function terakhir(items: any[]): any",
                "function terakhir(items: string[]): string",
              ],
            },
            {
              label: "Panggilan daftar nama",
              terima: ['terakhir(["Kopi", "Teh"])'],
              opsi: [
                'terakhir(["Kopi", "Teh"])',
                'terakhir("Kopi")',
                'terakhir([1, "Teh"])',
              ],
            },
            {
              label: "Hasil daftar harga",
              terima: ["number"],
              opsi: ["number", "string", "any tanpa kepastian"],
            },
            {
              label: "Contoh generics lain",
              terima: ["Promise<T>"],
              opsi: ["Promise<T>", "string[] saja", "console.log"],
            },
          ],
          '{0} { return items[items.length - 1] }\n{1} // "Teh"\nterakhir([85000, 25000]) // {2}\n// kerabatnya: {3}',
          [
            "Parameter tipe ditulis dalam kurung sudut.",
            "T mengikuti tipe elemen array yang diberikan.",
          ],
          "Generics memberi satu kode untuk banyak tipe tanpa kehilangan keamanan tipe.",
          "terakhir bekerja untuk nama dan harga, hasilnya bertipe tepat."
        ),
        pilih(
          "Memakai any agar cepat",
          "Rekanmu mengganti generics dengan any[] dan any. Apa yang hilang?",
          [
            [
              "Pemeriksaan tipe hasil: salah pakai tidak ketahuan editor dan bug pindah ke runtime",
              true,
              "Benar. any mematikan perlindungan TypeScript pada titik itu.",
            ],
            [
              "Tidak ada yang hilang, any sama amannya",
              false,
              "Belum tepat. any berarti menyerah pada pemeriksaan tipe.",
            ],
            [
              "Fungsi jadi tidak bisa dipanggil dua kali",
              false,
              "Belum tepat. Masalahnya keamanan tipe, bukan jumlah panggilan.",
            ],
          ],
          [
            "Bandingkan T yang terikat dan any yang bebas.",
            "Editor tidak bisa lagi menolong pemanggil.",
          ],
          "Generics adalah any yang disiplin: fleksibel tetapi tetap terikat tipe.",
          "Fungsi terakhir kembali memakai <T>."
        ),
      ],
      "Generics muncul di mana-mana di backend TypeScript, dari Promise sampai repository dan response API."
    ),
  ],
  "node-dasar": [
    beSesi(
      "Urutan event loop warung",
      "Program Node kasir warung mencetak log, menjadwalkan timer, dan memakai Promise. Urutan keluarnya menentukan apakah log debugging bisa dipercaya.",
      "Kamu bisa memprediksi urutan sinkron, microtask, dan timer pada event loop Node.",
      [
        urut(
          "Prediksi urutan cetaknya",
          "Kode menjalankan console.log satu, setTimeout 0 mencetak tiga, Promise.then mencetak dua, lalu console.log empat. Urutkan keluarannya.",
          [
            "satu dari kode sinkron pertama",
            "empat dari kode sinkron berikutnya",
            "dua dari microtask Promise",
            "tiga dari timer setTimeout",
          ],
          [
            "Kode sinkron selesai dulu seluruhnya.",
            "Microtask berjalan sebelum timer.",
          ],
          "Urutan Node: sinkron, lalu microtask, lalu timer, meski timer-nya 0 milidetik.",
          "Keluaran terbukti: satu, empat, dua, tiga."
        ),
        pilih(
          "I/O tidak memblokir",
          "Server Node melayani banyak request sambil menunggu database. Kenapa satu thread cukup?",
          [
            [
              "I/O tidak memblokir thread utama; Node menunggu lewat event loop dan melayani request lain",
              true,
              "Benar. Menunggu jaringan dan disk diserahkan ke sistem, bukan thread.",
            ],
            [
              "Node membuat thread baru untuk tiap baris kode",
              false,
              "Belum tepat. JavaScript pengguna berjalan di satu thread utama.",
            ],
            [
              "Database menjawab seketika sehingga tidak perlu menunggu",
              false,
              "Belum tepat. Justru penantian I/O yang dikelola event loop.",
            ],
          ],
          [
            "Bedakan menunggu I/O dan menghitung CPU.",
            "Event loop mengurus penantian, bukan perhitungan berat.",
          ],
          "Model non-blocking membuat Node efisien untuk API yang banyak menunggu I/O.",
          "Kasir tetap melayani request lain selagi database berpikir."
        ),
      ],
      "Memahami event loop mencegah kebingungan urutan log dan pilihan async yang salah."
    ),
    beSesi(
      "Module sapa terpisah",
      "Aplikasi absensi sekolah di Depok memecah kode jadi berkas sapa.mjs dan berkas utama. Yang dibagikan dan yang diambil harus eksplisit.",
      "Kamu bisa memilih export dan import yang benar antar module Node.",
      [
        isi(
          "Susun module-nya",
          "Pilih potongan export di sapa.mjs dan import di berkas utama.",
          [
            {
              label: "Di sapa.mjs",
              terima: ["export function sapa(nama)"],
              opsi: [
                "export function sapa(nama)",
                "function sapa(nama) saja tanpa export",
                "module.exports = sapa di berkas .mjs",
              ],
            },
            {
              label: "Di berkas utama",
              terima: ['import { sapa } from "./sapa.mjs"'],
              opsi: [
                'import { sapa } from "./sapa.mjs"',
                'import sapa from "sapa"',
                'const sapa = require("./sapa.mjs") di module ESM',
              ],
            },
            {
              label: "Module bawaan Node",
              terima: ["node:fs"],
              opsi: ["node:fs", "fs-bawaan", "./fs"],
            },
          ],
          "// sapa.mjs\n{0} { return `Halo, ${nama}` }\n// utama.mjs\n{1}\n// bawaan contohnya {2}",
          [
            "Satu berkas satu module; export membagikan, import mengambil.",
            "Module bawaan berawalan node: dan berkas lokal memakai path relatif.",
          ],
          "Nama export dan nama import harus cocok persis pada named export.",
          "sapa bisa dipakai berkas utama tanpa menyalin kodenya."
        ),
        tandai(
          "Import yang akan gagal",
          "Tandai baris import yang bermasalah pada proyek ESM Node.",
          ["Baris", "Maksud"],
          [
            ['import { sapa } from "./sapa.mjs"', "ambil fungsi sapa"],
            ['import { halo } from "./sapa.mjs"', "nama tidak diekspor"],
            ['import fs from "node:fs"', "module bawaan"],
            ['import { sapa } from "sapa.mjs"', "tanpa path relatif"],
            ['import path from "node:path"', "module path"],
          ],
          [1, 3],
          [
            "Nama harus diekspor dan berkas lokal butuh ./ di depan.",
            "Awalan node: untuk bawaan adalah benar.",
          ],
          "Kegagalan import biasanya soal nama export atau path, bukan isi fungsinya.",
          "Dua import bermasalah teridentifikasi sebelum program dijalankan."
        ),
      ],
      "Module yang eksplisit membuat proyek Node tumbuh tanpa berkas raksasa."
    ),
    beSesi(
      "Laporan harian ke berkas",
      "Toko kelontong di Bogor menulis laporan penjualan ke berkas teks lalu membacanya kembali dengan Node. Urutan tulis dan baca tidak boleh tertukar.",
      "Kamu bisa mengurutkan fs/promises dan memilih encoding yang menghasilkan teks.",
      [
        urut(
          "Urutkan operasi berkasnya",
          "Susun langkah menulis lalu membaca laporan harian.",
          [
            "Impor readFile dan writeFile dari node:fs/promises",
            "await writeFile menulis laporan.txt",
            "await readFile membaca laporan.txt dengan utf8",
            "Cetak isi laporan ke terminal",
          ],
          [
            "Tulis selesai dulu sebelum dibaca.",
            "utf8 membuat hasil baca berupa teks, bukan Buffer.",
          ],
          "fs/promises berbasis Promise sehingga await membuat alur berkas terbaca berurutan.",
          "Laporan tertulis lalu terbaca kembali sebagai teks."
        ),
        isi(
          "Pilih potongannya",
          "Pilih impor dan pemanggilan fs yang benar untuk laporan.",
          [
            {
              label: "Impor",
              terima: [
                'import { readFile, writeFile } from "node:fs/promises"',
              ],
              opsi: [
                'import { readFile, writeFile } from "node:fs/promises"',
                'import fs from "./fs"',
                'const fs = require("fs") di berkas .mjs',
              ],
            },
            {
              label: "Menulis",
              terima: ['await writeFile("laporan.txt", isi, "utf8")'],
              opsi: [
                'await writeFile("laporan.txt", isi, "utf8")',
                'writeFile("laporan.txt") tanpa isi',
                'await readFile("laporan.txt", isi)',
              ],
            },
            {
              label: "Membaca sebagai teks",
              terima: ['await readFile("laporan.txt", "utf8")'],
              opsi: [
                'await readFile("laporan.txt", "utf8")',
                'await readFile("laporan.txt") lalu dianggap teks',
                'await writeFile("laporan.txt", "utf8")',
              ],
            },
          ],
          "{0}\n{1}\nconst teks = {2}",
          [
            "await di tingkat atas tersedia di berkas .mjs.",
            "Tanpa utf8, readFile mengembalikan Buffer.",
          ],
          "Encoding menentukan apakah yang diterima teks siap pakai atau byte mentah.",
          "Isi laporan tampil sebagai teks yang bisa dibaca manusia."
        ),
      ],
      "fs/promises adalah cara modern Node mengurus berkas: async, jelas, dan tanpa callback bersarang."
    ),
    beSesi(
      "Alamat berkas gambar produk",
      "API katalog di Semarang menyusun alamat berkas gambar dari folder data dan nama berkas. Menggabung string manual rawan salah pemisah antar sistem operasi.",
      "Kamu bisa memakai path.join, extname, dan basename dengan tepat.",
      [
        isi(
          "Susun alamatnya",
          "Pilih fungsi path untuk tiap kebutuhan berkas gambar.",
          [
            {
              label: "Gabung folder dan berkas",
              terima: ['path.join("data", "gambar", "kopi.png")'],
              opsi: [
                'path.join("data", "gambar", "kopi.png")',
                '"data" + "gambar" + "kopi.png"',
                'path.extname("data/gambar/kopi.png")',
              ],
            },
            {
              label: "Ambil ekstensi",
              terima: ['path.extname("kopi.png")'],
              opsi: [
                'path.extname("kopi.png")',
                'path.basename("kopi.png")',
                'path.join("kopi", "png")',
              ],
            },
            {
              label: "Ambil nama berkas",
              terima: ['path.basename("data/gambar/kopi.png")'],
              opsi: [
                'path.basename("data/gambar/kopi.png")',
                'path.extname("data/gambar/kopi.png")',
                'path.dirname("kopi.png")',
              ],
            },
            {
              label: "Hasil extname",
              terima: ['".png"'],
              opsi: ['".png"', '"png" tanpa titik', '"kopi.png"'],
            },
          ],
          "alamat = {0}\nekstensi = {1} // {3}\nnama = {2}",
          [
            "path.join menyusun dengan pemisah yang benar.",
            "extname menyertakan titiknya.",
          ],
          "Modul path mengurus perbedaan pemisah Windows dan Linux untukmu.",
          "Alamat gambar tersusun benar dan ekstensinya terbaca .png."
        ),
        pilih(
          "Menggabung dengan garis miring manual",
          'Kode memakai "data" + "/" + namaBerkas di semua tempat. Kapan ini mulai menyakiti?',
          [
            [
              "Saat berjalan di Windows atau nama berkas mengandung pemisah tak terduga, alamat jadi salah",
              true,
              "Benar. path.join menangani pemisah dan normalisasi.",
            ],
            [
              "Tidak pernah, garis miring selalu benar",
              false,
              "Belum tepat. Pemisah dan segmen kosong bisa mengacaukan alamat.",
            ],
            [
              "Hanya bila berkasnya gambar besar",
              false,
              "Belum tepat. Ukuran berkas tidak berhubungan dengan alamatnya.",
            ],
          ],
          [
            "Pikirkan perbedaan sistem operasi.",
            "Fungsi path ada justru untuk ini.",
          ],
          "Memakai path sejak awal menghindarkan bug alamat yang sulit dilacak.",
          "Semua alamat berkas disusun lewat path.join."
        ),
      ],
      "path adalah perkakas kecil yang mencegah bug alamat berkas lintas sistem operasi."
    ),
    beSesi(
      "Server HTTP tanpa framework",
      "Sebelum memakai NestJS, tim klinik di Malang membuat server Node polos yang membalas JSON sehat. Mereka ingin paham apa yang framework lakukan di balik layar.",
      "Kamu bisa menyusun createServer, writeHead, dan res.end dengan benar.",
      [
        isi(
          "Susun servernya",
          "Pilih potongan server HTTP Node yang membalas status ok.",
          [
            {
              label: "Impor server",
              terima: ['import { createServer } from "node:http"'],
              opsi: [
                'import { createServer } from "node:http"',
                'import server from "node:fs"',
                'const http = require("http") di berkas .mjs',
              ],
            },
            {
              label: "Kepala response",
              terima: [
                'res.writeHead(200, { "Content-Type": "application/json" })',
              ],
              opsi: [
                'res.writeHead(200, { "Content-Type": "application/json" })',
                "res.writeHead(404)",
                'console.log("200")',
              ],
            },
            {
              label: "Tutup response",
              terima: ['res.end(JSON.stringify({ status: "ok" }))'],
              opsi: [
                'res.end(JSON.stringify({ status: "ok" }))',
                "res.end tanpa kurung",
                'return { status: "ok" } saja',
              ],
            },
            {
              label: "Dengarkan port",
              terima: ["server.listen(3000)"],
              opsi: [
                "server.listen(3000)",
                "server.start(3000)",
                "listen(server)",
              ],
            },
          ],
          "{0}\nconst server = createServer((req, res) => {\n  {1}\n  {2}\n})\n{3}",
          [
            "createServer menerima handler req dan res.",
            "writeHead mengatur status dan header, res.end menutup response.",
          ],
          "Tanpa framework pun polanya sama: request masuk, response ditulis, ditutup.",
          "Server polos membalas JSON status ok di port 3000."
        ),
        term(
          "Uji server polosnya",
          "Server berjalan di port 3000. Ketik curl untuk menguji alamat lokalnya.",
          "$ (server Node berjalan di :3000)",
          ["^curl\\s+(http://)?(localhost|127\\.0\\.0\\.1):3000/?$"],
          ["curl ke localhost port 3000.", "curl http://localhost:3000"],
          "Menguji server polos membuktikan handler dan listen bekerja.",
          'Terminal menampilkan {"status":"ok"}.',
          [["^curl.*:8080", "Port-nya 3000 pada server ini, bukan 8080."]]
        ),
      ],
      "Server tanpa framework menunjukkan fondasi yang nanti dibungkus NestJS."
    ),
    beSesi(
      "package.json api-toko",
      "Proyek api-toko baru dibuat. package.json adalah identitasnya: nama, versi, tipe module, dan script menjalankan server.",
      "Kamu bisa melengkapi package.json dan memilih perintah npm yang tepat.",
      [
        isi(
          "Lengkapi identitas proyek",
          "Pilih nilai package.json api-toko versi 1.0.0 bertipe module.",
          [
            {
              label: "Nama proyek",
              terima: ['"name": "api-toko"'],
              opsi: [
                '"name": "api-toko"',
                '"name": "API Toko!"',
                '"nama": "api-toko"',
              ],
            },
            {
              label: "Tipe module",
              terima: ['"type": "module"'],
              opsi: [
                '"type": "module"',
                '"type": "commonjs" untuk import',
                '"module": true',
              ],
            },
            {
              label: "Script start",
              terima: ['"start": "node src/main.mjs"'],
              opsi: [
                '"start": "node src/main.mjs"',
                '"start": "npm run start"',
                '"mulai": "node src/main.mjs"',
              ],
            },
            {
              label: "Menjalankannya",
              terima: ["npm start"],
              opsi: ["npm start", "node package.json", "npm run package"],
            },
          ],
          '{\n  {0},\n  "version": "1.0.0",\n  {1},\n  "scripts": { {2} }\n}\n// jalankan: {3}',
          [
            "type module mengaktifkan import dan export.",
            "npm run menjalankan script; start punya jalan pintas npm start.",
          ],
          "package.json yang benar membuat proyek bisa dijalankan siapa pun dengan satu perintah.",
          "npm start menjalankan api-toko dari script yang terdaftar."
        ),
        pilih(
          "Meng-commit node_modules",
          "Folder node_modules ikut ter-commit sehingga repo membengkak. Perbaikan yang benar?",
          [
            [
              "Tambahkan node_modules ke .gitignore dan andalkan package.json serta lockfile untuk instalasi ulang",
              true,
              "Benar. Dependensi dipulihkan npm install, bukan disimpan di repo.",
            ],
            [
              "Kompres node_modules agar repo kecil",
              false,
              "Belum tepat. Isinya tetap bukan kode sumber proyek.",
            ],
            [
              "Hapus package.json agar tidak perlu node_modules",
              false,
              "Belum tepat. package.json justru daftar dependensinya.",
            ],
          ],
          [
            "Bedakan kode sumber dan hasil instalasi.",
            "Lockfile menjaga versi dependensi tetap sama.",
          ],
          "Repo menyimpan resep dependensi, bukan hasil masakannya.",
          "Repo ramping dan npm install memulihkan dependensi persis."
        ),
      ],
      "package.json dan npm adalah pintu masuk setiap proyek Node, termasuk NestJS."
    ),
    beSesi(
      "Konfigurasi dari environment",
      "Server api-toko harus membaca port dan secret dari environment. Nilai env selalu string dan yang wajib tidak boleh kosong diam-diam.",
      "Kamu bisa membaca process.env, mengubah port ke number, dan gagal cepat untuk secret.",
      [
        isi(
          "Baca konfigurasinya",
          "Pilih cara membaca PORT dan JWT_SECRET yang aman.",
          [
            {
              label: "Port dengan cadangan",
              terima: ["Number(process.env.PORT ?? 3000)"],
              opsi: [
                "Number(process.env.PORT ?? 3000)",
                "process.env.PORT saja dianggap number",
                '"3000" ditulis tetap di kode',
              ],
            },
            {
              label: "Secret wajib",
              terima: ["if (!process.env.JWT_SECRET) throw new Error"],
              opsi: [
                "if (!process.env.JWT_SECRET) throw new Error",
                'process.env.JWT_SECRET ?? "rahasia123"',
                "abaikan bila kosong",
              ],
            },
            {
              label: "Tipe nilai env",
              terima: ["selalu string"],
              opsi: [
                "selalu string",
                "mengikuti isi: angka jadi number",
                "boolean bila true",
              ],
            },
          ],
          'const port = {0}\n{1}("JWT_SECRET wajib diset")\n// nilai env {2}',
          [
            "Nilai env selalu string, ubah sendiri ke number.",
            "Gagal cepat untuk yang wajib, cadangan hanya untuk yang aman.",
          ],
          "Port boleh berdefault, secret tidak pernah.",
          "Server jalan di port dari env dan menolak jalan tanpa secret."
        ),
        term(
          "Jalankan dengan port khusus",
          "Jalankan server src/main.mjs dengan PORT 4000 lewat environment di terminal Linux.",
          "$ (folder api-toko, berkas src/main.mjs)",
          ["^PORT=4000\\s+node\\s+src/main\\.mjs$"],
          [
            "Variabel env ditulis sebelum perintah node.",
            "PORT=4000 node src/main.mjs",
          ],
          "Environment mengatur perilaku tanpa mengubah kode.",
          "Server mendengarkan di port 4000.",
          [["^node\\s+PORT=4000", "PORT harus sebelum node, bukan sesudahnya."]]
        ),
      ],
      "Konfigurasi environment memisahkan kode dari tempat ia berjalan, pola yang sama di NestJS nanti."
    ),
    beSesi(
      "API kecil menerima body JSON",
      "API kecil bengkel menerima POST berisi JSON nama pelanggan. Body tiba sebagai stream potongan demi potongan, bukan sekaligus.",
      "Kamu bisa mengurutkan pengumpulan stream, parsing JSON, dan balasan handler async.",
      [
        urut(
          "Urutkan handler-nya",
          "Susun langkah handler async menerima body JSON sampai membalas.",
          [
            "Periksa method POST dan path yang dituju",
            "Kumpulkan potongan body dengan for await",
            "Gabungkan potongan menjadi teks",
            "JSON.parse teks menjadi object",
            "Balas JSON hasil dengan res.end",
          ],
          [
            "Body request adalah stream yang dikumpulkan dulu.",
            "Parsing terjadi setelah teks utuh terkumpul.",
          ],
          "for await mengumpulkan potongan stream secara berurutan di handler async.",
          "Nama pelanggan terbaca utuh dan dibalas sebagai JSON."
        ),
        isi(
          "Tentukan detailnya",
          "Pilih potongan handler body JSON yang benar dan aman.",
          [
            {
              label: "Kumpulkan potongan",
              terima: ["for await (const potongan of req)"],
              opsi: [
                "for await (const potongan of req)",
                "const body = req.body langsung",
                "req.json() bawaan Node polos",
              ],
            },
            {
              label: "Ubah jadi object",
              terima: ["JSON.parse(teks)"],
              opsi: [
                "JSON.parse(teks)",
                "JSON.stringify(teks)",
                "teks.toObject()",
              ],
            },
            {
              label: "JSON rusak dari client",
              terima: ["tangkap error dan balas 400"],
              opsi: [
                "tangkap error dan balas 400",
                "biarkan server crash",
                "balas 200 kosong",
              ],
            },
          ],
          "{0} { teks += potongan }\nconst data = {1}\n// bila parse gagal: {2}",
          [
            "Node polos tidak menyediakan req.body; stream dikumpulkan manual.",
            "JSON rusak adalah kesalahan client, statusnya 400.",
          ],
          "Framework nanti menyembunyikan stream ini, tetapi alurnya tetap sama.",
          "POST JSON terbaca dan JSON rusak ditolak 400 tanpa crash."
        ),
      ],
      "Memahami body sebagai stream membuat perilaku framework tidak lagi terasa ajaib."
    ),
  ],
  "nestjs-dari-nol": [
    beSesi(
      "Tiga berkas fitur produk",
      "Fitur produk toko oleh-oleh dibangun di NestJS: module mengelompokkan, controller menerima HTTP, service berisi logika. Decorator menandai peran tiap class.",
      "Kamu bisa menempatkan decorator dan tanggung jawab pada module, controller, dan service.",
      [
        isi(
          "Tempatkan decorator-nya",
          "Pilih decorator dan isi yang tepat untuk tiap berkas fitur produk.",
          [
            {
              label: "ProdukService",
              terima: ["@Injectable()"],
              opsi: ["@Injectable()", "@Controller()", "@Module()"],
            },
            {
              label: "ProdukController",
              terima: ['@Controller("produk")'],
              opsi: ['@Controller("produk")', "@Injectable()", "@Get() saja"],
            },
            {
              label: "ProdukModule",
              terima: [
                "@Module({ controllers: [ProdukController], providers: [ProdukService] })",
              ],
              opsi: [
                "@Module({ controllers: [ProdukController], providers: [ProdukService] })",
                "@Module() kosong tanpa isi",
                "@Injectable() pada module",
              ],
            },
            {
              label: "Logika daftar produk",
              terima: ["di ProdukService"],
              opsi: ["di ProdukService", "di controller", "di module"],
            },
          ],
          "{0} class ProdukService\n{1} class ProdukController\n{2} class ProdukModule\n// logika: {3}",
          [
            "Controller tipis, service berisi logika.",
            "Module mendaftarkan controller dan provider fiturnya.",
          ],
          "Decorator adalah label peran yang dibaca Nest untuk merakit aplikasi.",
          "Fitur produk terakit: module, controller, service pada tempatnya."
        ),
        pilih(
          "Logika menumpuk di controller",
          "Controller produk menghitung stok, memvalidasi bisnis, dan menyusun data sekaligus. Apa akibatnya?",
          [
            [
              "Logika sulit diuji tanpa HTTP dan tersalin saat fitur lain membutuhkannya; pindahkan ke service",
              true,
              "Benar. Controller hanya memetakan HTTP ke panggilan service.",
            ],
            [
              "Tidak apa-apa selama endpoint-nya sedikit",
              false,
              "Belum tepat. Kekusutan mulai dari endpoint pertama yang dibiarkan.",
            ],
            [
              "Nest melarang method panjang di controller",
              false,
              "Belum tepat. Ini soal desain, bukan larangan framework.",
            ],
          ],
          [
            "Pikirkan pengujian logika tanpa request HTTP.",
            "Service bisa dipakai controller lain dan test.",
          ],
          "Controller tipis dan service berisi logika adalah pola inti NestJS.",
          "Logika produk pindah ke service dan controller kembali ringkas."
        ),
      ],
      "Module, controller, service adalah tulang punggung setiap fitur NestJS."
    ),
    beSesi(
      "Suntikan StokService",
      "ProdukService butuh StokService untuk memeriksa ketersediaan. Nest menyediakan instance-nya lewat constructor, bukan dibuat manual dengan new.",
      "Kamu bisa menyusun dependency injection lewat constructor dan memasang tiruan saat test.",
      [
        isi(
          "Susun suntikannya",
          "Pilih cara ProdukService menerima dan memakai StokService.",
          [
            {
              label: "Penanda provider",
              terima: ["@Injectable() pada StokService"],
              opsi: [
                "@Injectable() pada StokService",
                "@Controller() pada StokService",
                "tanpa decorator apa pun",
              ],
            },
            {
              label: "Menerima dependensi",
              terima: ["constructor(private stok: StokService) {}"],
              opsi: [
                "constructor(private stok: StokService) {}",
                "const stok = new StokService() di tiap method",
                "StokService global dari window",
              ],
            },
            {
              label: "Memakai dependensi",
              terima: ["this.stok.tersedia(id)"],
              opsi: [
                "this.stok.tersedia(id)",
                "stok.tersedia(id) tanpa this",
                "new StokService().tersedia(id)",
              ],
            },
            {
              label: "Saat test",
              terima: ["pasang tiruan StokService sebagai provider"],
              opsi: [
                "pasang tiruan StokService sebagai provider",
                "ubah kode service untuk test",
                "nyalakan semua service asli",
              ],
            },
          ],
          "{0}\nclass ProdukService {\n  {1}\n  cek(id: number) { return {2} }\n}\n// test: {3}",
          [
            "Dependensi masuk lewat constructor.",
            "Nest menyediakan instance provider yang terdaftar.",
          ],
          "DI membuat dependensi terlihat dan tiruan mudah dipasang saat test.",
          "ProdukService memakai StokService suntikan dan siap diuji dengan tiruan."
        ),
        pilih(
          "new di dalam method",
          "Service membuat new StokService() sendiri di tiap method agar tidak perlu mendaftarkan provider. Kerugiannya?",
          [
            [
              "Dependensi tersembunyi dan tidak bisa diganti tiruan saat test; konfigurasi StokService ikut tersalin",
              true,
              "Benar. DI lewat constructor menyelesaikan ketiganya.",
            ],
            [
              "Tidak ada kerugian, new selalu lebih cepat",
              false,
              "Belum tepat. Kecepatan membuat object bukan masalahnya.",
            ],
            [
              "Nest akan menolak menjalankan aplikasi",
              false,
              "Belum tepat. Aplikasi jalan, tetapi desainnya yang rugi.",
            ],
          ],
          [
            "Pikirkan pengujian dan konfigurasi bersama.",
            "Yang disembunyikan sulit diganti.",
          ],
          "Menerima dependensi dari luar adalah inti dependency injection.",
          "StokService kembali disuntikkan lewat constructor."
        ),
      ],
      "Dependency injection adalah alasan NestJS mudah diuji: dependensi datang dari luar, bukan dibuat diam-diam."
    ),
    beSesi(
      "DTO pendaftaran pengguna",
      "Formulir pendaftaran bimbel mengirim nama, email, dan umur. DTO menjelaskan bentuk body dan decorator validasi menjaga aturannya.",
      "Kamu bisa memilih decorator class-validator dan pemasangan ValidationPipe yang benar.",
      [
        isi(
          "Atur DTO-nya",
          "Pilih decorator validasi untuk tiap field BuatPenggunaDto.",
          [
            {
              label: "Nama tidak kosong",
              terima: ["@IsString() dan @IsNotEmpty()"],
              opsi: [
                "@IsString() dan @IsNotEmpty()",
                "@IsEmail()",
                "tanpa decorator",
              ],
            },
            {
              label: "Email berformat",
              terima: ["@IsEmail()"],
              opsi: ["@IsEmail()", "@IsString() saja cukup", "@Min(0)"],
            },
            {
              label: "Umur minimal 17",
              terima: ["@IsInt() dan @Min(17)"],
              opsi: ["@IsInt() dan @Min(17)", "@IsString()", "@Max(17)"],
            },
            {
              label: "Menjalankan validasi",
              terima: ["ValidationPipe global"],
              opsi: [
                "ValidationPipe global",
                "decorator bekerja sendiri",
                "validasi di frontend saja",
              ],
            },
          ],
          "class BuatPenggunaDto {\n  {0} nama: string\n  {1} email: string\n  {2} umur: number\n}\n// dijalankan oleh {3}",
          [
            "Decorator class-validator adalah aturannya.",
            "ValidationPipe global yang menjalankannya pada tiap request.",
          ],
          "DTO plus ValidationPipe menolak body buruk sebelum masuk service.",
          "Pendaftaran dengan email rusak ditolak 400 secara otomatis."
        ),
        tandai(
          "Body yang ditolak DTO",
          "DTO mewajibkan nama tidak kosong, email berformat, umur minimal 17. Tandai body yang ditolak.",
          ["Body", "Isi"],
          [
            ["A", 'nama "Sari", email sari@contoh.id, umur 20'],
            ["B", 'nama "", email sari@contoh.id, umur 20'],
            ["C", 'nama "Sari", email "bukan-email", umur 20'],
            ["D", 'nama "Sari", email sari@contoh.id, umur 15'],
            ["E", 'nama "Budi", email budi@contoh.id, umur 17'],
          ],
          [1, 2, 3],
          [
            "Periksa tiap field terhadap aturannya.",
            "Umur 17 tepat di batas minimal, jadi lolos.",
          ],
          "Validasi DTO memeriksa semua aturan sekaligus dan melaporkan yang gagal.",
          "Tiga body buruk ditolak, dua body sah diteruskan ke service."
        ),
      ],
      "DTO adalah kontrak body API; validasi otomatis menjaga service dari data kotor."
    ),
    beSesi(
      "Pipe parameter produk",
      "Route produk menerima id dan halaman sebagai teks dari URL. Pipe mengubahnya menjadi number dan menolak yang tidak masuk akal.",
      "Kamu bisa memilih ParseIntPipe dan DefaultValuePipe untuk parameter route dan query.",
      [
        isi(
          "Pasang pipe-nya",
          "Pilih pipe untuk parameter id dan halaman katalog.",
          [
            {
              label: "Id produk di path",
              terima: ['@Param("id", ParseIntPipe) id: number'],
              opsi: [
                '@Param("id", ParseIntPipe) id: number',
                '@Param("id") id: number tanpa pipe',
                '@Body("id") id: number',
              ],
            },
            {
              label: "Halaman query boleh kosong",
              terima: ["DefaultValuePipe(1) lalu ParseIntPipe"],
              opsi: [
                "DefaultValuePipe(1) lalu ParseIntPipe",
                "ParseIntPipe saja tanpa cadangan",
                "biarkan string diteruskan ke service",
              ],
            },
            {
              label: "Id berisi abc",
              terima: ["ditolak 400 oleh ParseIntPipe"],
              opsi: [
                "ditolak 400 oleh ParseIntPipe",
                "menjadi NaN dan diteruskan",
                "menjadi 0 diam-diam",
              ],
            },
          ],
          '@Get(":id") detail({0}) {}\n@Get() daftar(@Query("halaman", {1}) halaman: number) {}\n// id abc: {2}',
          [
            "Parameter tiba sebagai string, pipe yang mengubahnya.",
            "DefaultValuePipe memberi cadangan sebelum diubah ke number.",
          ],
          "Pipe menjaga handler menerima tipe yang dijanjikan tanda tangannya.",
          "Id dan halaman tiba di handler sebagai number yang sah."
        ),
        pilih(
          "Mengubah sendiri di handler",
          "Handler mengubah id dengan Number(id) sendiri tanpa memeriksa NaN. Apa yang lolos?",
          [
            [
              "Id abc menjadi NaN dan mengalir ke service serta query, menghasilkan perilaku aneh",
              true,
              "Benar. ParseIntPipe menolaknya 400 di pintu masuk.",
            ],
            [
              "Tidak ada, Number selalu menghasilkan angka sah",
              false,
              'Belum tepat. Number("abc") adalah NaN.',
            ],
            [
              "Nest otomatis menolak NaN dari handler",
              false,
              "Belum tepat. Tanpa pipe, tidak ada yang memeriksa.",
            ],
          ],
          [
            "Ingat hasil Number untuk teks bukan angka.",
            "Pemeriksaan di batas lebih baik daripada NaN berkeliaran.",
          ],
          "Pipe mengubah sekaligus memeriksa; handler menerima nilai bersih.",
          "ParseIntPipe dipasang dan id rusak berhenti di 400."
        ),
      ],
      "Pipe adalah penjaga parameter: ubah tipe dan tolak nilai buruk sebelum handler bekerja."
    ),
    beSesi(
      "Guard admin dasar",
      "Endpoint hapus produk hanya untuk admin. Guard memutuskan request boleh lewat atau berhenti sebelum handler.",
      "Kamu bisa menyusun canActivate, pembacaan peran dari request, dan akibat false.",
      [
        isi(
          "Susun guard-nya",
          "Pilih potongan AdminGuard yang benar.",
          [
            {
              label: "Penanda guard",
              terima: ["@Injectable() dan implements CanActivate"],
              opsi: [
                "@Injectable() dan implements CanActivate",
                "@Controller() saja",
                "function biasa tanpa class",
              ],
            },
            {
              label: "Method keputusan",
              terima: ["canActivate(context: ExecutionContext): boolean"],
              opsi: [
                "canActivate(context: ExecutionContext): boolean",
                "bolehLewat(): string",
                "handle(req, res, next)",
              ],
            },
            {
              label: "Peran dibaca dari",
              terima: ["request.user.peran"],
              opsi: [
                "request.user.peran",
                "body request",
                "query string peran",
              ],
            },
            {
              label: "canActivate false berarti",
              terima: ["403 Forbidden"],
              opsi: ["403 Forbidden", "200 kosong", "handler tetap jalan"],
            },
          ],
          '{0}\nclass AdminGuard {\n  {1} {\n    const req = context.switchToHttp().getRequest()\n    return {2} === "admin"\n  }\n}\n// false -> {3}',
          [
            "Guard memutuskan request lanjut atau berhenti.",
            "False berarti 403 dan handler tidak dijalankan.",
          ],
          "Guard berjalan sebelum handler, cocok untuk keputusan boleh atau tidak.",
          "Hanya admin yang mencapai handler hapus produk."
        ),
        pilih(
          "Peran dari query string",
          "Guard membaca peran dari ?peran=admin agar mudah diuji manual. Apa masalahnya?",
          [
            [
              "Siapa pun bisa menulis peran=admin sendiri; peran harus berasal dari token terverifikasi di request.user",
              true,
              "Benar. Identitas tidak boleh diklaim sendiri oleh client.",
            ],
            [
              "Tidak masalah selama query-nya rahasia",
              false,
              "Belum tepat. Query terlihat di log dan mudah ditebak.",
            ],
            [
              "Masalahnya hanya URL jadi panjang",
              false,
              "Belum tepat. Ini lubang otorisasi penuh.",
            ],
          ],
          [
            "Pikirkan siapa yang mengendalikan query string.",
            "request.user diisi dari token yang terverifikasi.",
          ],
          "Guard hanya sekuat sumber identitas yang dibacanya.",
          "Peran dibaca dari request.user hasil verifikasi token."
        ),
      ],
      "Guard adalah gerbang otorisasi NestJS: keputusan dibuat sebelum handler tersentuh."
    ),
    beSesi(
      "Bentuk error yang seragam",
      "Client aplikasi laundry mengeluh bentuk error API berubah-ubah tiap endpoint. Exception filter membentuk semua error dengan pola yang sama.",
      "Kamu bisa menyusun filter HttpException dan memasangnya global.",
      [
        isi(
          "Susun filter-nya",
          "Pilih potongan SemuaErrorFilter yang membentuk error seragam.",
          [
            {
              label: "Penanda filter",
              terima: ["@Catch(HttpException)"],
              opsi: [
                "@Catch(HttpException)",
                "@Controller()",
                "@Injectable() saja",
              ],
            },
            {
              label: "Method filter",
              terima: ["catch(exception: HttpException, host: ArgumentsHost)"],
              opsi: [
                "catch(exception: HttpException, host: ArgumentsHost)",
                "handleError(pesan: string)",
                "canActivate(context)",
              ],
            },
            {
              label: "Status diambil dari",
              terima: ["exception.getStatus()"],
              opsi: ["exception.getStatus()", "selalu 500", "query string"],
            },
            {
              label: "Pemasangan",
              terima: ["global untuk semua route"],
              opsi: [
                "global untuk semua route",
                "satu per satu di tiap handler",
                "hanya di module produk",
              ],
            },
          ],
          "{0}\nclass SemuaErrorFilter {\n  {1} {\n    const status = {2}\n    // bentuk response error seragam\n  }\n}\n// dipasang {3}",
          [
            "HttpException membawa status dan pesan.",
            "Filter global membentuk response error untuk semua route.",
          ],
          "Satu filter global menjamin kontrak error yang sama di seluruh API.",
          "Semua error API laundry kini berbentuk sama untuk client."
        ),
        tandai(
          "Field error yang berguna",
          "Tandai field response error yang membantu client dan penelusuran tanpa membocorkan internal.",
          ["Field", "Contoh"],
          [
            ["statusCode", "404"],
            ["message", "Produk tidak ditemukan"],
            ["timestamp", "waktu kejadian"],
            ["path", "/produk/99"],
            ["stack trace lengkap", "baris kode internal"],
            ["query SQL", "SELECT ..."],
          ],
          [0, 1, 2, 3],
          [
            "Status, pesan, waktu, dan path cukup untuk client.",
            "Stack trace dan SQL adalah urusan log server.",
          ],
          "Bentuk error seragam yang aman: cukup untuk bertindak, tanpa detail internal.",
          "Client menampilkan pesan yang benar dan tim bisa menelusuri dari log."
        ),
      ],
      "Exception filter menjaga kontrak error tetap satu bentuk di seluruh API."
    ),
    beSesi(
      "ConfigModule untuk aplikasi",
      "Aplikasi travel membaca PORT dan DATABASE_URL dari environment. ConfigModule membuatnya tersedia rapi di semua module.",
      "Kamu bisa memasang ConfigModule global dan menyuntikkan ConfigService.",
      [
        isi(
          "Pasang konfigurasinya",
          "Pilih pemasangan ConfigModule dan pemakaian ConfigService.",
          [
            {
              label: "Di AppModule",
              terima: ["ConfigModule.forRoot({ isGlobal: true })"],
              opsi: [
                "ConfigModule.forRoot({ isGlobal: true })",
                "ConfigModule tanpa forRoot",
                "impor .env sebagai module",
              ],
            },
            {
              label: "isGlobal berarti",
              terima: ["tersedia di semua module tanpa impor ulang"],
              opsi: [
                "tersedia di semua module tanpa impor ulang",
                "config bisa diubah client",
                "semua env tampil di response",
              ],
            },
            {
              label: "Membaca nilai",
              terima: ['config.get<string>("DATABASE_URL")'],
              opsi: [
                'config.get<string>("DATABASE_URL")',
                "process.env dibaca acak di tiap file",
                "nilai ditulis tetap di service",
              ],
            },
            {
              label: "ConfigService masuk lewat",
              terima: ["constructor injection"],
              opsi: [
                "constructor injection",
                "variabel global",
                "parameter query",
              ],
            },
          ],
          "imports: [{0}]\n// {1}\nconstructor(private config: ConfigService) {} // {3}\nconst url = this.{2}",
          [
            "ConfigModule membaca environment sekali di akar aplikasi.",
            "ConfigService bisa disuntikkan seperti provider lain.",
          ],
          "Konfigurasi terpusat membuat nilai env mudah diganti dan diuji.",
          "Semua module membaca konfigurasi dari satu sumber."
        ),
        pilih(
          "process.env tersebar di mana-mana",
          "Tiap service membaca process.env sendiri-sendiri dengan nama variabel yang kadang berbeda ejaan. Akibatnya?",
          [
            [
              "Salah eja diam-diam menghasilkan undefined dan sulit dilacak; ConfigService memusatkan pembacaan",
              true,
              "Benar. Satu pintu konfigurasi lebih mudah divalidasi.",
            ],
            [
              "Tidak ada akibat, env selalu benar ejaannya",
              false,
              "Belum tepat. Salah eja env adalah bug klasik yang senyap.",
            ],
            [
              "Aplikasi jadi lebih cepat karena tanpa module",
              false,
              "Belum tepat. Kecepatan bukan taruhannya di sini.",
            ],
          ],
          [
            "Pikirkan nama variabel yang salah ketik.",
            "Pemusatan memungkinkan validasi saat startup.",
          ],
          "ConfigModule dan ConfigService adalah pola resmi Nest untuk environment.",
          "Pembacaan env terpusat dan bisa divalidasi sejak startup."
        ),
      ],
      "Konfigurasi yang terpusat mencegah bug senyap salah eja variabel environment."
    ),
    beSesi(
      "CRUD produk di memori",
      "Sebelum database, fitur produk toko kerajinan dibuat CRUD di memori: service memegang data dan logika, controller memetakan method HTTP.",
      "Kamu bisa memasangkan operasi CRUD dengan method HTTP dan exception yang tepat.",
      [
        isi(
          "Pasangkan CRUD-nya",
          "Pilih method HTTP dan perilaku service untuk tiap operasi produk.",
          [
            {
              label: "Daftar produk",
              terima: ["GET /produk memanggil service.daftar()"],
              opsi: [
                "GET /produk memanggil service.daftar()",
                "POST /produk memanggil service.daftar()",
                "DELETE /produk memanggil service.daftar()",
              ],
            },
            {
              label: "Buat produk",
              terima: ["POST /produk memanggil service.buat(dto)"],
              opsi: [
                "POST /produk memanggil service.buat(dto)",
                "GET /produk/buat",
                "PUT /produk semua",
              ],
            },
            {
              label: "Produk tidak ada",
              terima: ["NotFoundException menjadi 404"],
              opsi: [
                "NotFoundException menjadi 404",
                "kembalikan null menjadi 200",
                "lempar Error biasa menjadi 500",
              ],
            },
            {
              label: "Data dipegang oleh",
              terima: ["service, bukan controller"],
              opsi: ["service, bukan controller", "controller", "module"],
            },
          ],
          "{0}\n{1}\ndetail hilang -> {2}\ndata: {3}",
          [
            "Controller memetakan method HTTP ke method service.",
            "NotFoundException adalah cara Nest membalas 404.",
          ],
          "CRUD di memori melatih pola yang sama persis sebelum Prisma masuk.",
          "CRUD produk jalan: daftar, buat, detail, dan 404 yang benar."
        ),
        urut(
          "Alur request buat produk",
          "Susun perjalanan POST /produk dari pintu masuk sampai response.",
          [
            "Controller menerima POST /produk dan DTO",
            "ValidationPipe memeriksa DTO",
            "Controller memanggil service.buat(dto)",
            "Service menyimpan produk dan mengembalikan hasilnya",
            "Nest membalas 201 dengan produk baru",
          ],
          [
            "Validasi sebelum service bekerja.",
            "POST yang berhasil membuat resource membalas 201.",
          ],
          "Alur ini sama untuk semua fitur Nest: pipe, controller, service, response.",
          "Produk baru tercipta dan client menerima 201."
        ),
      ],
      "CRUD di memori adalah fondasi sebelum database: pola controller dan service-nya tidak berubah."
    ),
  ],
}
