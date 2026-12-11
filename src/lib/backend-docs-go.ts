/* Dokumentasi lengkap jalur Go (Fase BE-DOK-1): Go dari Nol,
   Go Lanjutan dan Concurrency, HTTP API dengan Gin. Urutan array sama
   dengan urutan lesson di backend-data.ts dan backend-be2.ts.
   Materi parafrase original Bahasa Indonesia, grounded ke go.dev,
   pkg.go.dev, dan dokumentasi Gin. */
import type { BeDocs } from "./backend-data"

export const DOCS_GO: Record<string, BeDocs[]> = {
  "go-dari-nol": [
    {
      definisi:
        "Program Go yang bisa dijalankan dimulai dari package main dengan function main sebagai titik masuk. Package adalah satuan pengelompokan kode; import mengambil package lain, misalnya fmt untuk format dan cetak. Perintah go run menjalankan langsung, go build menghasilkan binary.",
      sintaks: {
        lang: "go",
        code: `package main

import "fmt"

func main() {
	fmt.Println("Halo, backend!")
}`,
      },
      tabel: {
        judul: "Bagian program dan perintah go",
        kolom: ["Bagian / perintah", "Arti", "Catatan"],
        baris: [
          ["package main", "Package program yang bisa dieksekusi", "Package lain adalah library, tidak punya main."],
          ["import \"fmt\"", "Ambil package fmt", "Import yang tidak dipakai adalah error compile."],
          ["func main()", "Titik masuk program", "Tanpa argumen dan tanpa nilai balik."],
          ["fmt.Println(...)", "Cetak argumen dipisah spasi, diakhiri baris baru", "fmt.Printf untuk format, fmt.Sprintf menghasilkan string."],
          ["go run main.go", "Compile lalu jalankan", "Untuk pengembangan."],
          ["go build -o app .", "Hasilkan binary bernama app", "Satu berkas, siap disalin ke server."],
          ["go fmt ./...", "Format kode sesuai gaya baku Go", "Tidak ada debat gaya; gofmt yang memutuskan."],
          ["go mod init nama", "Mulai module dengan go.mod", "Mencatat dependensi dan versi Go."],
        ],
      },
      hasil:
        "Program mencetak Halo, backend! lalu selesai dengan kode keluar 0. Error compile dilaporkan dengan nama berkas dan nomor baris.",
      contoh: {
        lang: "go",
        code: `package main

import "fmt"

func main() {
	nama := "Budi"
	fmt.Printf("Halo, %s! Selamat belajar Go.\\n", nama)
}`,
        output: `Halo, Budi! Selamat belajar Go.`,
      },
      error: [
        ["undefined: fmt", "Package fmt dipakai tetapi belum di-import. Tambahkan import \"fmt\"."],
        ["imported and not used", "Import tidak terpakai. Hapus import-nya atau pakai package-nya."],
        ["function main is undeclared in the main package", "package main tanpa func main, atau salah eja nama function-nya."],
      ],
      catatan: [
        "Titik koma di akhir baris tidak ditulis; compiler menyisipkannya otomatis, jadi kurung kurawal buka harus sebaris dengan func/if/for.",
        "Nama berawalan huruf besar diekspor ke package lain, huruf kecil hanya untuk package sendiri.",
        "Jalankan gofmt atau aktifkan format-on-save; kode Go sedunia terlihat sama.",
      ],
      refs: [
        ["A Tour of Go, Basics", "https://go.dev/tour/basics/1"],
        ["pkg.go.dev, package fmt", "https://pkg.go.dev/fmt"],
      ],
    },
    {
      definisi:
        "Variabel menyimpan nilai bertipe tetap yang ditentukan saat deklarasi. Go punya tipe dasar string, bool, int, float64, dan byte/rune. Deklarasi singkat := menyimpulkan tipe dari nilai; var menyebut tipe eksplisit; const untuk nilai yang tidak pernah berubah dan diketahui saat compile.",
      sintaks: {
        lang: "go",
        code: `var nama string = "Kopi Arabika"
harga := 85000          // int, disimpulkan
var stok int            // 0, zero value
const pajak = 0.11
aktif := true
berat := 1.5            // float64`,
      },
      tabel: {
        judul: "Tipe dasar dan zero value",
        kolom: ["Tipe", "Contoh nilai", "Zero value"],
        baris: [
          ["string", "\"Kopi\", `teks mentah`", "\"\" (string kosong)"],
          ["int, int64", "85000, -5", "0"],
          ["float64", "3.14, 1.5e3", "0"],
          ["bool", "true, false", "false"],
          ["byte (alias uint8)", "'A', data biner", "0"],
          ["rune (alias int32)", "'é', satu karakter Unicode", "0"],
          ["[]T, map[K]V, *T", "Slice, map, pointer", "nil"],
        ],
      },
      hasil:
        "Variabel tanpa nilai awal selalu berisi zero value tipenya, tidak pernah sampah memori. Konversi tipe harus eksplisit, misalnya float64(harga).",
      contoh: {
        lang: "go",
        code: `package main

import "fmt"

func main() {
	nama := "Teh Melati"
	harga := 25000
	var stok int
	fmt.Println(nama, harga, stok)
	fmt.Println(float64(harga) * 1.11)
}`,
        output: `Teh Melati 25000 0
27750`,
      },
      error: [
        ["no new variables on left side of :=", "Semua variabel di kiri sudah ada. Pakai = untuk mengubah, atau tambahkan variabel baru."],
        ["cannot use harga (int) as float64", "Go tidak mengonversi diam-diam. Tulis float64(harga)."],
        ["declared and not used", "Variabel lokal wajib dipakai. Hapus, atau pakai _ bila memang sengaja dibuang."],
      ],
      catatan: [
        ":= hanya di dalam function; di level package pakai var.",
        "Pilih int untuk hitungan biasa, int64 untuk id dan uang besar, float64 hanya untuk ukuran yang memang berkoma.",
        "String tidak bisa diubah per indeks; bangun string baru atau pakai []byte/strings.Builder.",
      ],
      refs: [
        ["A Tour of Go, Basics", "https://go.dev/tour/basics/1"],
        ["Spesifikasi bahasa Go", "https://go.dev/ref/spec"],
      ],
    },
    {
      definisi:
        "if memilih jalur berdasarkan kondisi boolean, else if dan else menangani sisanya. switch membandingkan satu nilai ke banyak kasus tanpa rantai if panjang, dan bisa juga tanpa nilai sebagai pengganti rantai kondisi. Keduanya bisa diawali statement pendek, misalnya mengambil nilai sekaligus memeriksa.",
      sintaks: {
        lang: "go",
        code: `if stok > 0 {
	fmt.Println("tersedia")
} else if stok == 0 {
	fmt.Println("habis")
} else {
	fmt.Println("data tidak valid")
}

switch status {
case "baru":
	fmt.Println("menunggu pembayaran")
case "dibayar", "dikirim":
	fmt.Println("sedang diproses")
default:
	fmt.Println("status lain")
}`,
      },
      tabel: {
        judul: "Bentuk percabangan",
        kolom: ["Bentuk", "Arti", "Catatan"],
        baris: [
          ["if kondisi { }", "Jalan bila kondisi true", "Kondisi wajib bool, angka tidak dianggap benar."],
          ["if x := f(); x > 0 { }", "Statement awal, x hanya hidup di if-else ini", "Pola umum: if err := ...; err != nil."],
          ["else if / else", "Jalur berikutnya", "else harus sebaris dengan kurung tutup sebelumnya."],
          ["switch nilai { case ... }", "Cocokkan nilai ke kasus", "Tidak jatuh ke kasus berikutnya, tanpa break."],
          ["case a, b:", "Satu kasus banyak nilai", "Dipisah koma."],
          ["switch { case kondisi: }", "Switch tanpa nilai = rantai if-else", "Kasus pertama yang true yang jalan."],
          ["fallthrough", "Lanjut paksa ke kasus berikutnya", "Jarang dipakai; pikir dua kali."],
        ],
      },
      hasil:
        "Tepat satu jalur yang dieksekusi. Variabel dari statement awal if tidak terlihat di luar bloknya.",
      contoh: {
        lang: "go",
        code: `package main

import "fmt"

func main() {
	harga := 85000
	if harga >= 100000 {
		fmt.Println("gratis ongkir")
	} else if harga >= 50000 {
		fmt.Println("ongkir setengah")
	} else {
		fmt.Println("ongkir penuh")
	}
}`,
        output: `ongkir setengah`,
      },
      error: [
        ["non-boolean condition in if statement", "Kondisi bukan bool, misalnya if stok. Tulis if stok > 0."],
        ["syntax error: unexpected else", "else ditaruh di baris baru setelah }. Pindahkan sebaris: } else {."],
        ["Kasus switch tidak pernah cocok", "Tipe atau nilai kasus beda, misalnya membandingkan string dengan huruf besar berbeda."],
      ],
      catatan: [
        "Operator logika: && dan, || atau, ! bukan. Perbandingan: ==, !=, <, >, <=, >=.",
        "Jaga jalur sukses tetap lurus: tangani error lebih dulu dengan return, hindari if bersarang dalam.",
        "switch lebih terbaca daripada rantai else if panjang untuk satu nilai.",
      ],
      refs: [
        ["A Tour of Go, Flow control", "https://go.dev/tour/flowcontrol/1"],
        ["Effective Go", "https://go.dev/doc/effective_go"],
      ],
    },
    {
      definisi:
        "for adalah satu-satunya kata pengulangan di Go, dengan tiga bentuk: gaya C bertiga bagian, gaya while berkondisi saja, dan range untuk menelusuri slice, map, string, atau channel. break menghentikan, continue melompat ke putaran berikutnya.",
      sintaks: {
        lang: "go",
        code: `for i := 0; i < 5; i++ {
	fmt.Println(i)
}

stok := 3
for stok > 0 {
	stok--
}

buah := []string{"apel", "mangga"}
for i, nama := range buah {
	fmt.Println(i, nama)
}`,
      },
      tabel: {
        judul: "Bentuk for dan range",
        kolom: ["Bentuk", "Arti", "Catatan"],
        baris: [
          ["for init; kondisi; akhir { }", "Loop terhitung klasik", "Ketiga bagian boleh kosong sebagian."],
          ["for kondisi { }", "Loop selama kondisi true", "Pengganti while."],
          ["for { }", "Loop tanpa akhir", "Keluar lewat break atau return; pola server dan worker."],
          ["for i, v := range slice", "Indeks dan nilai tiap elemen", "v adalah salinan; mengubah v tidak mengubah slice."],
          ["for _, v := range slice", "Nilai saja, indeks dibuang", "_ menampung yang tidak dipakai."],
          ["for k, v := range map", "Kunci dan nilai map", "Urutan acak, jangan bergantung padanya."],
          ["for i := range 5", "Angka 0 sampai 4 (Go 1.22+)", "Ringkas untuk pengulangan terhitung."],
        ],
      },
      hasil:
        "Blok berjalan berulang sampai kondisi gagal, break, atau return. Variabel loop hanya hidup di dalam loop.",
      contoh: {
        lang: "go",
        code: `package main

import "fmt"

func main() {
	harga := []int{85000, 25000, 18000}
	total := 0
	for _, h := range harga {
		total += h
	}
	fmt.Println("total", total)
}`,
        output: `total 128000`,
      },
      error: [
        ["Loop tidak pernah berhenti", "Kondisi tidak pernah false: variabel tidak berubah di dalam loop. Periksa langkah akhirnya."],
        ["Mengubah elemen lewat variabel range tidak berpengaruh", "v salinan. Ubah lewat indeks: buah[i] = ..."],
        ["Indeks di luar jangkauan: index out of range", "Mengakses slice[i] melewati panjangnya. Periksa len sebelum akses."],
      ],
      catatan: [
        "Sejak Go 1.22 variabel loop dibuat baru tiap putaran, aman ditangkap goroutine dan closure.",
        "range atas string memberi indeks byte dan rune; karakter Unicode multi-byte tertangani benar.",
        "Label break (break NamaLabel) keluar dari loop bersarang, pakai seperlunya saja.",
      ],
      refs: [
        ["A Tour of Go, Flow control", "https://go.dev/tour/flowcontrol/1"],
        ["Spesifikasi bahasa Go", "https://go.dev/ref/spec"],
      ],
    },
    {
      definisi:
        "Function mengelompokkan logika dengan parameter bertipe dan nilai balik. Go istimewa: function bisa mengembalikan banyak nilai sekaligus, dan pola idiomatiknya adalah (hasil, error) sehingga kegagalan adalah nilai biasa yang diperiksa pemanggil, bukan exception yang melompat. Variadic menerima jumlah argumen bebas, named return memberi nama pada hasil.",
      sintaks: {
        lang: "go",
        code: `func tambah(a, b int) int {
	return a + b
}

func bagi(a, b float64) (float64, error) {
	if b == 0 {
		return 0, errors.New("pembagi nol")
	}
	return a / b, nil
}

func total(angka ...int) (jumlah int) {
	for _, n := range angka {
		jumlah += n
	}
	return
}`,
      },
      tabel: {
        judul: "Parameter, nilai balik, dan variadic",
        kolom: ["Elemen", "Bentuk", "Arti"],
        baris: [
          ["Parameter setipe", "func f(a, b int)", "a dan b sama-sama int, tipe ditulis sekali."],
          ["Nilai balik tunggal", "func f() int", "Satu hasil, dikembalikan dengan return nilai."],
          ["Nilai balik ganda", "func f() (int, error)", "Hasil plus error; pemanggil wajib memeriksa error."],
          ["Named return", "func f() (jumlah int)", "Hasil bernama, bisa diisi bertahap lalu return polos."],
          ["Variadic", "func f(angka ...int)", "Di dalam function angka adalah []int; panggil f(1, 2, 3) atau f(slice...)."],
          ["Function sebagai nilai", "operasi := tambah", "Function bisa disimpan, dikirim, dan dikembalikan."],
          ["Closure", "func() int { return x }", "Function anonim yang menangkap variabel sekitarnya."],
        ],
      },
      hasil:
        "Pemanggil menerima semua nilai balik sekaligus. Error nil berarti sukses; error non-nil berarti hasil lain tidak boleh dipercaya.",
      contoh: {
        lang: "go",
        code: `package main

import (
	"errors"
	"fmt"
)

func bagi(a, b float64) (float64, error) {
	if b == 0 {
		return 0, errors.New("pembagi nol")
	}
	return a / b, nil
}

func main() {
	hasil, err := bagi(10, 4)
	if err != nil {
		fmt.Println("gagal:", err)
		return
	}
	fmt.Println(hasil)
}`,
        output: `2.5`,
      },
      error: [
        ["assignment mismatch: 1 variable but bagi returns 2 values", "Tampung semua nilai balik: hasil, err := bagi(...)."],
        ["missing return at end of function", "Ada jalur tanpa return. Pastikan semua jalur mengembalikan nilai."],
        ["Mengabaikan error dengan _ lalu program aneh", "Error yang dibuang menyembunyikan kegagalan. Periksa dan tangani, atau teruskan ke pemanggil."],
      ],
      catatan: [
        "Error adalah nilai: periksa segera setelah panggilan, jangan ditunda.",
        "Named return membantu dokumentasi, tetapi return polos di function panjang membingungkan; pakai seperlunya.",
        "Function kecil satu tugas lebih mudah diuji daripada function raksasa.",
      ],
      refs: [
        ["A Tour of Go, Basics", "https://go.dev/tour/basics/1"],
        ["pkg.go.dev, package errors", "https://pkg.go.dev/errors"],
        ["Effective Go", "https://go.dev/doc/effective_go"],
      ],
    },
    {
      definisi:
        "Slice adalah daftar dinamis yang bisa tumbuh, dibangun di atas array. Ia menyimpan penunjuk ke array, panjang (len), dan kapasitas (cap). append menambah elemen dan bisa mengalokasikan array baru bila kapasitas habis, jadi hasil append selalu harus ditampung kembali.",
      sintaks: {
        lang: "go",
        code: `buah := []string{"apel", "mangga"}
buah = append(buah, "jeruk")
buah = append(buah, "pisang", "anggur")
fmt.Println(len(buah), buah[0], buah[1:3])

kosong := make([]int, 0, 10)
angka := []int{3, 1, 2}
slices.Sort(angka)`,
      },
      tabel: {
        judul: "Operasi slice penting",
        kolom: ["Operasi", "Arti", "Catatan"],
        baris: [
          ["s[i]", "Elemen indeks i, mulai 0", "Di luar len menyebabkan panic."],
          ["len(s) / cap(s)", "Jumlah elemen / ruang array di belakang", "cap >= len selalu."],
          ["append(s, x...)", "Tambah elemen, kembalikan slice baru", "Selalu tampung: s = append(s, x)."],
          ["s[a:b]", "Sub-slice elemen a sampai sebelum b", "Berbagi array yang sama; ubah satu, yang lain ikut."],
          ["make([]T, len, cap)", "Buat slice dengan ukuran awal", "Siapkan cap bila jumlah akhir diketahui."],
          ["copy(dst, src)", "Salin elemen antar slice", "Menyalin sebanyak yang muat di dst."],
          ["slices.Sort / Contains / Index", "Urut dan cari (package slices)", "Standar sejak Go 1.21."],
          ["var s []int", "Slice nil, len 0", "append tetap bekerja; JSON-nya null, bukan []."],
        ],
      },
      hasil:
        "Slice tumbuh sesuai kebutuhan. append mengembalikan slice yang mungkin menunjuk array baru, itulah sebabnya hasilnya wajib ditampung.",
      contoh: {
        lang: "go",
        code: `package main

import "fmt"

func main() {
	keranjang := []string{"Kopi"}
	keranjang = append(keranjang, "Teh", "Gula")
	fmt.Println(len(keranjang), keranjang)
	fmt.Println(keranjang[1:])
}`,
        output: `3 [Kopi Teh Gula]
[Teh Gula]`,
      },
      error: [
        ["append tanpa ditampung, elemen hilang", "append mengembalikan slice baru. Tulis s = append(s, x)."],
        ["panic: index out of range", "Indeks melewati len. Periksa len, ingat indeks terakhir len-1."],
        ["Sub-slice mengubah slice asal tanpa sengaja", "Keduanya berbagi array. Salin dengan slices.Clone bila butuh mandiri."],
      ],
      catatan: [
        "Array [3]int ukurannya bagian dari tipe dan jarang dipakai langsung; slice adalah alat sehari-hari.",
        "Menghapus elemen tengah: s = append(s[:i], s[i+1:]...) atau slices.Delete.",
        "Untuk response JSON daftar kosong, inisialisasi []T{} agar keluar [] bukan null.",
      ],
      refs: [
        ["A Tour of Go, More types", "https://go.dev/tour/moretypes/1"],
        ["pkg.go.dev, package slices", "https://pkg.go.dev/slices"],
      ],
    },
    {
      definisi:
        "Map adalah pasangan kunci-nilai untuk pencarian cepat berdasarkan kunci, misalnya stok per nama produk atau pengguna per id. Membaca kunci yang tidak ada memberi zero value, jadi pola koma-ok membedakan tidak ada dari nilai nol yang sah. Map tidak aman dipakai bersamaan dari banyak goroutine tanpa pengaman.",
      sintaks: {
        lang: "go",
        code: `stok := map[string]int{
	"Kopi": 12,
	"Teh":  30,
}
stok["Gula"] = 50
jumlah, ada := stok["Kopi"]
delete(stok, "Teh")
fmt.Println(jumlah, ada, len(stok))`,
      },
      tabel: {
        judul: "Operasi map",
        kolom: ["Operasi", "Arti", "Catatan"],
        baris: [
          ["make(map[K]V)", "Buat map kosong siap diisi", "Map nil bisa dibaca, menulis ke map nil panic."],
          ["m[k] = v", "Tambah atau timpa nilai kunci k", "Kunci harus tipe yang bisa dibandingkan: string, int, dan sejenisnya."],
          ["v := m[k]", "Baca nilai; zero value bila tidak ada", "Tidak membedakan tidak ada vs nilai nol."],
          ["v, ok := m[k]", "Baca plus penanda keberadaan", "Pola koma-ok, wajib untuk keputusan penting."],
          ["delete(m, k)", "Hapus kunci", "Menghapus kunci yang tidak ada tidak error."],
          ["len(m)", "Jumlah pasangan", ""],
          ["for k, v := range m", "Telusuri semua pasangan", "Urutan acak setiap kali jalan."],
        ],
      },
      hasil:
        "Pencarian berdasarkan kunci berlangsung nyaris seketika berapa pun besar map-nya. ok bernilai false bila kunci tidak ada.",
      contoh: {
        lang: "go",
        code: `package main

import "fmt"

func main() {
	harga := map[string]int{"Kopi": 85000, "Teh": 25000}
	if h, ada := harga["Gula"]; ada {
		fmt.Println("harga gula", h)
	} else {
		fmt.Println("gula tidak dijual")
	}
	fmt.Println("jumlah produk", len(harga))
}`,
        output: `gula tidak dijual
jumlah produk 2`,
      },
      error: [
        ["panic: assignment to entry in nil map", "Map dideklarasikan var m map[string]int tanpa make. Buat dengan make atau literal."],
        ["Mengira nilai 0 berarti tidak ada", "Pakai koma-ok: v, ok := m[k]."],
        ["fatal error: concurrent map writes", "Map ditulis dari banyak goroutine. Lindungi sync.Mutex atau pakai sync.Map."],
      ],
      catatan: [
        "Kunci string dan int paling umum; struct kecil juga bisa jadi kunci.",
        "Untuk urutan tampil yang pasti, kumpulkan kunci ke slice lalu urutkan.",
        "Map cocok untuk cache dan indeks di memori; data utama tetap di database.",
      ],
      refs: [
        ["A Tour of Go, More types", "https://go.dev/tour/moretypes/1"],
        ["pkg.go.dev, package maps", "https://pkg.go.dev/maps"],
      ],
    },
    {
      definisi:
        "Struct mengelompokkan field bertipe menjadi satu tipe buatan sendiri, misalnya Produk dengan Nama, Harga, Stok. Method adalah function dengan receiver yang menempel pada tipe itu. Huruf besar di awal nama berarti diekspor keluar package, termasuk untuk JSON dan package lain.",
      sintaks: {
        lang: "go",
        code: `type Produk struct {
	Nama  string
	Harga int
	Stok  int
}

func (p Produk) NilaiStok() int {
	return p.Harga * p.Stok
}

func (p *Produk) KurangiStok(n int) {
	p.Stok -= n
}

kopi := Produk{Nama: "Kopi Arabika", Harga: 85000, Stok: 12}`,
      },
      tabel: {
        judul: "Struct dan method",
        kolom: ["Elemen", "Bentuk", "Arti"],
        baris: [
          ["Field", "Nama string", "Huruf besar diekspor; huruf kecil privat package."],
          ["Literal berlabel", "Produk{Nama: \"Kopi\", Harga: 85000}", "Field lain zero value. Cara yang dianjurkan."],
          ["Akses field", "kopi.Harga", "Titik, tanpa getter/setter wajib."],
          ["Method value receiver", "func (p Produk) NilaiStok()", "Menerima salinan; cocok untuk membaca/menghitung."],
          ["Method pointer receiver", "func (p *Produk) KurangiStok(n int)", "Mengubah struct asli; wajib untuk mutasi."],
          ["Embedding", "type Admin struct { Pengguna; Level int }", "Field dan method Pengguna terangkat ke Admin."],
          ["Tag struct", "json:\"nama\" di belakang field", "Petunjuk untuk encoder JSON, validasi, ORM."],
        ],
      },
      hasil:
        "Data dan perilaku yang berkaitan tinggal bersama. Method pointer mengubah data asli; method value bekerja pada salinan.",
      contoh: {
        lang: "go",
        code: `package main

import "fmt"

type Produk struct {
	Nama  string
	Harga int
	Stok  int
}

func (p Produk) NilaiStok() int { return p.Harga * p.Stok }

func main() {
	kopi := Produk{Nama: "Kopi Arabika", Harga: 85000, Stok: 12}
	fmt.Println(kopi.Nama, kopi.NilaiStok())
}`,
        output: `Kopi Arabika 1020000`,
      },
      error: [
        ["Method mengubah field tetapi tidak berpengaruh", "Receiver value menerima salinan. Ganti menjadi pointer receiver *Produk."],
        ["Field tidak muncul di JSON", "Field huruf kecil tidak diekspor. Besarkan hurufnya dan beri tag json."],
        ["too few values in struct literal", "Literal tanpa label harus mengisi semua field berurutan. Pakai label."],
      ],
      catatan: [
        "Go tidak punya class dan pewarisan; struct, method, interface, dan embedding menggantikannya.",
        "Struct kosong Produk{} sah, semua field zero value.",
        "Konsisten: bila satu method pointer, jadikan semua method tipe itu pointer.",
      ],
      refs: [
        ["A Tour of Go, More types", "https://go.dev/tour/moretypes/1"],
        ["A Tour of Go, Methods and interfaces", "https://go.dev/tour/methods/1"],
      ],
    },
  ],
  "go-lanjutan": [
    {
      definisi:
        "Method pointer receiver mengubah struct asli, method value receiver bekerja pada salinan. Interface adalah daftar method; tipe apa pun yang memiliki method itu otomatis memenuhinya, tanpa deklarasi implements. Gabungan keduanya membuat kode bergantung pada perilaku, bukan tipe konkret, sehingga mudah diuji dan diganti.",
      sintaks: {
        lang: "go",
        code: `type Dompet struct{ Saldo int }

func (d *Dompet) Tambah(jumlah int) { d.Saldo += jumlah }

type Penambah interface {
	Tambah(jumlah int)
}

func isi(p Penambah) { p.Tambah(50000) }

dompet := &Dompet{Saldo: 10000}
isi(dompet)`,
      },
      tabel: {
        judul: "Receiver dan interface",
        kolom: ["Konsep", "Bentuk", "Aturan"],
        baris: [
          ["Value receiver", "func (d Dompet) SaldoAwal() int", "Salinan; tidak bisa mengubah asli. Method set milik Dompet dan *Dompet."],
          ["Pointer receiver", "func (d *Dompet) Tambah(n int)", "Mengubah asli. Method set hanya milik *Dompet."],
          ["Interface", "type Penambah interface{ Tambah(int) }", "Dipenuhi otomatis oleh tipe bermethod cocok."],
          ["Interface kosong", "any (alias interface{})", "Menerima tipe apa pun; pakai sehemat mungkin."],
          ["Type assertion", "d, ok := p.(*Dompet)", "Ambil tipe konkret dari interface dengan aman."],
          ["Type switch", "switch v := x.(type) { case string: ... }", "Cabang berdasarkan tipe dinamis."],
          ["Interface kecil", "io.Reader, io.Writer", "Satu-dua method; idiom Go: terima interface, kembalikan struct."],
        ],
      },
      hasil:
        "Function isi bekerja untuk tipe apa pun yang bisa ditambah, termasuk mock saat pengujian. dompet.Saldo menjadi 60000.",
      contoh: {
        lang: "go",
        code: `package main

import "fmt"

type Dompet struct{ Saldo int }

func (d *Dompet) Tambah(jumlah int) { d.Saldo += jumlah }

type Penambah interface{ Tambah(jumlah int) }

func main() {
	dompet := &Dompet{Saldo: 10000}
	var p Penambah = dompet
	p.Tambah(5000)
	fmt.Println(dompet.Saldo)
}`,
        output: `15000`,
      },
      error: [
        ["Dompet does not implement Penambah (method Tambah has pointer receiver)", "Method pointer hanya ada di *Dompet. Kirim &dompet, bukan dompet."],
        ["Interface nil tetapi tidak sama dengan nil", "Interface berisi tipe dan nilai; pointer nil di dalam interface membuat interface tidak nil. Kembalikan nil polos untuk error kosong."],
        ["Panic saat type assertion tanpa ok", "Pakai bentuk dua nilai: v, ok := x.(Tipe)."],
      ],
      catatan: [
        "Definisikan interface di sisi pemakai, sekecil kebutuhan pemakai itu.",
        "Jangan membuat interface untuk satu implementasi yang tidak akan pernah diganti atau di-mock.",
        "Konsistensi receiver: satu method pointer, semua method tipe itu pointer.",
      ],
      refs: [
        ["A Tour of Go, Methods and interfaces", "https://go.dev/tour/methods/1"],
        ["Effective Go, Interfaces", "https://go.dev/doc/effective_go"],
      ],
    },
    {
      definisi:
        "Error handling idiomatik Go memperlakukan error sebagai nilai yang diperiksa di setiap lapisan. Sentinel error adalah error bernama untuk kondisi yang dikenal, misalnya ErrStokHabis. Wrapping membungkus error dengan konteks memakai %w, dan errors.Is serta errors.As menelusuri rantai bungkus itu tanpa mencocokkan teks pesan.",
      sintaks: {
        lang: "go",
        code: `var ErrStokHabis = errors.New("stok habis")

func ambilStok(id int) error {
	if stokKosong(id) {
		return fmt.Errorf("ambil produk %d: %w", id, ErrStokHabis)
	}
	return nil
}

err := ambilStok(42)
if errors.Is(err, ErrStokHabis) {
	fmt.Println("tampilkan pesan stok habis")
}`,
      },
      tabel: {
        judul: "Alat error package errors dan fmt",
        kolom: ["Alat", "Bentuk", "Kegunaan"],
        baris: [
          ["errors.New", "errors.New(\"stok habis\")", "Buat sentinel error sederhana."],
          ["fmt.Errorf %w", "fmt.Errorf(\"konteks: %w\", err)", "Bungkus error dengan konteks, rantai tetap bisa ditelusuri."],
          ["fmt.Errorf %v", "fmt.Errorf(\"konteks: %v\", err)", "Hanya teksnya; rantai terputus."],
          ["errors.Is", "errors.Is(err, ErrStokHabis)", "Apakah rantai mengandung sentinel ini."],
          ["errors.As", "var e *ErrorValidasi; errors.As(err, &e)", "Ambil error bertipe tertentu dari rantai beserta datanya."],
          ["Tipe error kustom", "type E struct{...}; func (e *E) Error() string", "Error membawa data terstruktur, misalnya field validasi."],
          ["errors.Join", "errors.Join(err1, err2)", "Gabung banyak error, misalnya semua validasi gagal."],
        ],
      },
      hasil:
        "Pemanggil membedakan jenis kegagalan secara programatis dan memilih respons yang tepat, sementara log tetap mendapat konteks lengkap rantainya.",
      contoh: {
        lang: "go",
        code: `package main

import (
	"errors"
	"fmt"
)

var ErrStokHabis = errors.New("stok habis")

func pesan(id int) error {
	return fmt.Errorf("pesanan produk %d: %w", id, ErrStokHabis)
}

func main() {
	err := pesan(42)
	fmt.Println(err)
	fmt.Println(errors.Is(err, ErrStokHabis))
}`,
        output: `pesanan produk 42: stok habis
true`,
      },
      error: [
        ["Mencocokkan error lewat teks pesan", "Teks berubah, logika patah. Pakai sentinel dan errors.Is."],
        ["Membungkus dengan %v lalu errors.Is gagal", "%v memutus rantai. Pakai %w untuk membungkus."],
        ["Menelan error: if err != nil { return nil }", "Kegagalan hilang. Teruskan dengan konteks atau tangani tuntas."],
      ],
      catatan: [
        "Tambahkan konteks yang berguna di tiap lapisan: operasi dan id, bukan mengulang pesan yang sama.",
        "Pesan error huruf kecil tanpa titik akhir, karena sering disambung konteks lain.",
        "panic hanya untuk bug programer yang tidak bisa dipulihkan, bukan untuk kegagalan biasa.",
      ],
      refs: [
        ["pkg.go.dev, package errors", "https://pkg.go.dev/errors"],
        ["pkg.go.dev, package fmt", "https://pkg.go.dev/fmt"],
      ],
    },
    {
      definisi:
        "Goroutine adalah unit kerja ringan yang dijalankan runtime Go secara bersamaan, dimulai dengan kata kunci go di depan panggilan function. Ribuan goroutine bisa hidup sekaligus. sync.WaitGroup menunggu sekelompok goroutine selesai sebelum program lanjut atau berakhir.",
      sintaks: {
        lang: "go",
        code: `var wg sync.WaitGroup

for i := 1; i <= 3; i++ {
	wg.Add(1)
	go func(id int) {
		defer wg.Done()
		fmt.Println("pekerja", id, "selesai")
	}(i)
}
wg.Wait()
fmt.Println("semua selesai")`,
      },
      tabel: {
        judul: "Goroutine dan WaitGroup",
        kolom: ["Elemen", "Bentuk", "Aturan"],
        baris: [
          ["go f()", "Jalankan f sebagai goroutine baru", "Panggilan langsung kembali; f berjalan bersamaan."],
          ["wg.Add(n)", "Tambah hitungan pekerjaan", "Panggil sebelum goroutine dimulai, bukan di dalamnya."],
          ["defer wg.Done()", "Kurangi hitungan saat function selesai", "defer menjamin terpanggil walau return dini."],
          ["wg.Wait()", "Blokir sampai hitungan nol", "Program utama menunggu semua pekerja."],
          ["runtime.GOMAXPROCS", "Jumlah thread OS yang menjalankan goroutine", "Default sejumlah CPU; jarang perlu diubah."],
        ],
      },
      hasil:
        "Tiga pekerja berjalan bersamaan, urutan cetaknya tidak dijamin. wg.Wait memastikan baris semua selesai tercetak paling akhir.",
      contoh: {
        lang: "go",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	var wg sync.WaitGroup
	for i := 1; i <= 3; i++ {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			fmt.Println("pekerja", id)
		}(i)
	}
	wg.Wait()
	fmt.Println("semua selesai")
}`,
        output: `pekerja 2
pekerja 1
pekerja 3
semua selesai`,
      },
      error: [
        ["Program selesai sebelum goroutine jalan", "main kembali, semua goroutine mati. Tunggu dengan WaitGroup atau channel."],
        ["Deadlock: WaitGroup tidak pernah nol", "Add dan Done tidak seimbang. Pastikan tiap Add punya Done, idealnya defer."],
        ["Data race pada variabel bersama", "Dua goroutine menulis variabel sama. Jalankan go run -race untuk menemukannya."],
      ],
      catatan: [
        "Goroutine murah tetapi bukan gratis; ribuan wajar, jutaan perlu dipikir.",
        "Setiap goroutine harus punya jalan keluar yang jelas, kalau tidak ia bocor selamanya.",
        "Kirim nilai loop sebagai argumen atau andalkan semantik Go 1.22 yang membuat variabel baru tiap putaran.",
      ],
      refs: [
        ["A Tour of Go, Concurrency", "https://go.dev/tour/concurrency/1"],
        ["pkg.go.dev, package sync", "https://pkg.go.dev/sync"],
      ],
    },
    {
      definisi:
        "Channel adalah pipa bertipe untuk goroutine bertukar data dan menyinkronkan diri, sesuai motto Go: jangan berkomunikasi dengan berbagi memori, berbagi memorilah dengan berkomunikasi. Channel tanpa buffer menyerahkan data langsung dari pengirim ke penerima; channel berbuffer menampung sejumlah nilai.",
      sintaks: {
        lang: "go",
        code: `hasil := make(chan int)
go func() {
	hasil <- 42
}()
nilai := <-hasil

antre := make(chan string, 3)
antre <- "pesanan-1"
close(antre)
for p := range antre {
	fmt.Println(p)
}`,
      },
      tabel: {
        judul: "Operasi channel",
        kolom: ["Operasi", "Bentuk", "Perilaku"],
        baris: [
          ["make(chan T)", "Channel tanpa buffer", "Kirim blokir sampai ada penerima, dan sebaliknya."],
          ["make(chan T, n)", "Channel berbuffer n", "Kirim blokir hanya bila buffer penuh."],
          ["ch <- v", "Kirim nilai v", ""],
          ["v := <-ch", "Terima nilai", "Memberi zero value bila channel tertutup dan kosong."],
          ["v, ok := <-ch", "Terima plus penanda terbuka", "ok false berarti channel tertutup dan habis."],
          ["close(ch)", "Tutup channel", "Hanya pengirim yang menutup, sekali saja."],
          ["for v := range ch", "Terima sampai channel ditutup", "Pola konsumen standar."],
          ["chan<- T / <-chan T", "Channel arah kirim saja / terima saja", "Membatasi hak di tanda tangan function."],
        ],
      },
      hasil:
        "Data berpindah antar goroutine dengan sinkronisasi bawaan, tanpa mutex untuk data yang berpindah tangan itu.",
      contoh: {
        lang: "go",
        code: `package main

import "fmt"

func main() {
	hasil := make(chan int, 3)
	for i := 1; i <= 3; i++ {
		go func(n int) { hasil <- n * n }(i)
	}
	for i := 0; i < 3; i++ {
		fmt.Println(<-hasil)
	}
}`,
        output: `4
1
9`,
      },
      error: [
        ["fatal error: all goroutines are asleep - deadlock!", "Semua menunggu selamanya: kirim tanpa penerima atau terima tanpa pengirim. Periksa pasangan operasinya."],
        ["panic: send on closed channel", "Mengirim setelah close. Hanya satu pihak yang berhak menutup, dan tidak ada kiriman setelahnya."],
        ["panic: close of closed channel", "close dipanggil dua kali. Tetapkan satu pemilik penutup."],
      ],
      catatan: [
        "Channel nil blokir selamanya saat kirim/terima; sifat ini dipakai untuk mematikan kasus select.",
        "Buffer bukan obat deadlock, hanya menunda. Rancang aliran datanya dulu.",
        "Tutup channel untuk memberi sinyal selesai, bukan untuk membuang isi.",
      ],
      refs: [
        ["A Tour of Go, Concurrency", "https://go.dev/tour/concurrency/1"],
        ["Effective Go, Concurrency", "https://go.dev/doc/effective_go"],
      ],
    },
    {
      definisi:
        "select menunggu beberapa operasi channel sekaligus dan menjalankan kasus pertama yang siap. Ia fondasi timeout, pembatalan, dan penggabungan banyak sumber data. Kasus default membuat select tidak memblokir, dan time.After menyediakan channel yang berbunyi setelah durasi tertentu.",
      sintaks: {
        lang: "go",
        code: `select {
case hasil := <-hasilCh:
	fmt.Println("hasil", hasil)
case err := <-errCh:
	fmt.Println("gagal", err)
case <-time.After(2 * time.Second):
	fmt.Println("timeout")
case <-ctx.Done():
	fmt.Println("dibatalkan")
}`,
      },
      tabel: {
        judul: "Kasus select",
        kolom: ["Kasus", "Siap bila", "Kegunaan"],
        baris: [
          ["case v := <-ch", "Ada nilai untuk diterima", "Menunggu hasil pekerjaan."],
          ["case ch <- v", "Penerima/buffer siap menerima", "Mengirim tanpa blokir selamanya."],
          ["case <-time.After(d)", "Durasi d berlalu", "Timeout operasi."],
          ["case <-ctx.Done()", "Context dibatalkan/kedaluwarsa", "Berhenti sopan mengikuti pembatalan pemanggil."],
          ["case <-ticker.C", "Tiap interval ticker", "Pekerjaan berkala."],
          ["default", "Tidak ada kasus lain yang siap", "Operasi non-blokir; hati-hati busy loop."],
        ],
      },
      hasil:
        "Tepat satu kasus berjalan. Bila beberapa siap bersamaan, Go memilih satu secara acak agar tidak ada yang kelaparan.",
      contoh: {
        lang: "go",
        code: `package main

import (
	"fmt"
	"time"
)

func main() {
	hasil := make(chan string)
	go func() {
		time.Sleep(100 * time.Millisecond)
		hasil <- "selesai"
	}()
	select {
	case h := <-hasil:
		fmt.Println(h)
	case <-time.After(2 * time.Second):
		fmt.Println("timeout")
	}
}`,
        output: `selesai`,
      },
      error: [
        ["select dengan default membakar CPU", "Loop select-default tanpa jeda berputar jutaan kali. Blokirlah, atau beri tidur/ticker."],
        ["Timeout tidak pernah tercapai", "time.After dibuat ulang tiap putaran loop sehingga selalu mundur. Buat timer sekali di luar loop."],
        ["Kasus channel nil tidak pernah siap, disangka bug", "Itu memang sifatnya; dipakai sengaja untuk mematikan kasus."],
      ],
      catatan: [
        "select di dalam for adalah pola loop peristiwa standar di Go.",
        "time.After pada loop panjang menumpuk timer; pakai time.NewTimer dan Reset bila perlu.",
        "Gabungkan select dengan ctx.Done agar setiap pekerjaan lama bisa dibatalkan.",
      ],
      refs: [
        ["A Tour of Go, Concurrency", "https://go.dev/tour/concurrency/1"],
        ["pkg.go.dev, package context", "https://pkg.go.dev/context"],
      ],
    },
    {
      definisi:
        "context.Context membawa sinyal pembatalan, tenggat waktu, dan nilai berskala request melintasi batas API dan goroutine. Server membuat context per request; bila client putus atau timeout, pekerjaan turunan berhenti. Context selalu parameter pertama function, bernama ctx, dan tidak disimpan di struct.",
      sintaks: {
        lang: "go",
        code: `ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
defer cancel()

hasil, err := ambilData(ctx, id)
if errors.Is(err, context.DeadlineExceeded) {
	fmt.Println("melewati tenggat")
}`,
      },
      tabel: {
        judul: "Pembuat dan isi context",
        kolom: ["Fungsi / method", "Arti", "Catatan"],
        baris: [
          ["context.Background()", "Context akar kosong", "Titik mulai di main dan test."],
          ["WithCancel(parent)", "Context plus fungsi cancel manual", "cancel wajib dipanggil, biasanya defer."],
          ["WithTimeout(parent, d)", "Batal otomatis setelah durasi d", "Tenggat untuk query, HTTP keluar, dan sebagainya."],
          ["WithDeadline(parent, t)", "Batal pada waktu t", ""],
          ["ctx.Done()", "Channel tertutup saat dibatalkan", "Ditunggu lewat select."],
          ["ctx.Err()", "Alasan batal: Canceled atau DeadlineExceeded", "Periksa dengan errors.Is."],
          ["WithValue(parent, kunci, nilai)", "Titip nilai berskala request", "Hanya untuk data request seperti request id, bukan parameter biasa."],
        ],
      },
      hasil:
        "Pembatalan merambat ke semua pekerjaan turunan: query database berhenti, request HTTP keluar dibatalkan, goroutine keluar dengan rapi.",
      contoh: {
        lang: "go",
        code: `package main

import (
	"context"
	"fmt"
	"time"
)

func kerja(ctx context.Context) error {
	select {
	case <-time.After(5 * time.Second):
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}

func main() {
	ctx, cancel := context.WithTimeout(context.Background(), 100*time.Millisecond)
	defer cancel()
	fmt.Println(kerja(ctx))
}`,
        output: `context deadline exceeded`,
      },
      error: [
        ["the cancel function returned by WithTimeout should be called", "Peringatan vet: cancel tidak dipanggil, sumber daya bocor sampai timeout. defer cancel() segera."],
        ["Context disimpan di struct", "Umurnya jadi tidak jelas. Teruskan sebagai parameter pertama tiap panggilan."],
        ["WithValue dipakai mengirim parameter bisnis", "Nilai context tidak terlihat di tanda tangan function. Parameter biasa lebih jujur."],
      ],
      catatan: [
        "Function yang menerima ctx harus menghormatinya: periksa ctx.Done di pekerjaan lama.",
        "Batalkan context induk membatalkan semua turunannya; sebaliknya tidak.",
        "Di handler HTTP, r.Context() sudah terikat umur request client.",
      ],
      refs: [
        ["pkg.go.dev, package context", "https://pkg.go.dev/context"],
      ],
    },
    {
      definisi:
        "sync.Mutex adalah kunci eksklusif yang menjaga data bersama dari akses bersamaan. Satu goroutine memegang kunci, yang lain menunggu. RWMutex mengizinkan banyak pembaca sekaligus selama tidak ada penulis. Mutex menjaga invarian data; channel memindahkan kepemilikan data. Pilih sesuai bentuk masalahnya.",
      sintaks: {
        lang: "go",
        code: `type Penghitung struct {
	mu    sync.Mutex
	nilai int
}

func (p *Penghitung) Tambah() {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.nilai++
}

func (p *Penghitung) Nilai() int {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.nilai
}`,
      },
      tabel: {
        judul: "Alat sinkronisasi package sync",
        kolom: ["Alat", "Bentuk", "Kegunaan"],
        baris: [
          ["sync.Mutex", "Lock / Unlock", "Satu pemegang pada satu waktu."],
          ["sync.RWMutex", "RLock/RUnlock, Lock/Unlock", "Banyak pembaca atau satu penulis."],
          ["sync.WaitGroup", "Add, Done, Wait", "Menunggu sekelompok goroutine."],
          ["sync.Once", "once.Do(f)", "Jalankan f tepat sekali, misalnya inisialisasi."],
          ["sync.Map", "Load, Store, Delete", "Map bersamaan untuk pola baca dominan tertentu."],
          ["sync.Pool", "Get, Put", "Daur ulang objek mahal untuk mengurangi alokasi."],
          ["atomic.Int64 dan kawan", "Add, Load, Store", "Penghitung sederhana tanpa kunci."],
        ],
      },
      hasil:
        "Bagian kritis berjalan satu per satu, data selalu konsisten. defer Unlock menjamin kunci lepas walau function return dini.",
      contoh: {
        lang: "go",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	var mu sync.Mutex
	total := 0
	var wg sync.WaitGroup
	for i := 0; i < 1000; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			mu.Lock()
			total++
			mu.Unlock()
		}()
	}
	wg.Wait()
	fmt.Println(total)
}`,
        output: `1000`,
      },
      error: [
        ["Deadlock karena Lock dua kali di goroutine sama", "Mutex Go tidak reentrant. Susun ulang agar kunci diambil sekali, atau pisahkan function internal tanpa kunci."],
        ["Menyalin struct berisi Mutex", "Salinan kunci adalah kunci berbeda dan vet memperingatkan. Teruskan pointer."],
        ["Lupa Unlock pada jalur error", "Pasangkan Lock dengan defer Unlock tepat di baris berikutnya."],
      ],
      catatan: [
        "Jaga bagian kritis sesingkat mungkin; jangan memanggil kode asing sambil memegang kunci.",
        "Urutkan pengambilan banyak kunci secara konsisten untuk menghindari deadlock antar goroutine.",
        "Jalankan pengujian dengan -race; data race sering tidak terlihat dari output saja.",
      ],
      refs: [
        ["pkg.go.dev, package sync", "https://pkg.go.dev/sync"],
        ["A Tour of Go, Concurrency", "https://go.dev/tour/concurrency/1"],
      ],
    },
    {
      definisi:
        "Worker pool membatasi jumlah goroutine yang mengerjakan antrean pekerjaan, misalnya memproses pesanan atau mengunduh berkas. Polanya: channel pekerjaan, sejumlah worker tetap yang membaca darinya, channel hasil, dan WaitGroup untuk menutup hasil setelah semua worker selesai. Batas ini melindungi database dan API luar dari banjir bersamaan.",
      sintaks: {
        lang: "go",
        code: `pekerjaan := make(chan int)
hasil := make(chan int)

var wg sync.WaitGroup
for w := 0; w < 3; w++ {
	wg.Add(1)
	go func() {
		defer wg.Done()
		for id := range pekerjaan {
			hasil <- proses(id)
		}
	}()
}

go func() {
	for id := 1; id <= 10; id++ {
		pekerjaan <- id
	}
	close(pekerjaan)
}()

go func() {
	wg.Wait()
	close(hasil)
}()

for h := range hasil {
	fmt.Println(h)
}`,
      },
      tabel: {
        judul: "Bagian worker pool",
        kolom: ["Bagian", "Peran", "Aturan"],
        baris: [
          ["Channel pekerjaan", "Antrean tugas masuk", "Ditutup pengirim setelah tugas habis."],
          ["Worker (n goroutine)", "Mengambil dan memproses tugas", "n dipilih sesuai beban: CPU, database, API luar."],
          ["Channel hasil", "Mengumpulkan keluaran", "Ditutup setelah WaitGroup selesai, oleh goroutine penutup."],
          ["WaitGroup", "Menghitung worker aktif", "Add sebelum worker mulai, Done dengan defer."],
          ["Buffer channel", "Menyerap lonjakan tugas", "Besar buffer adalah keputusan antrean, bukan asal."],
          ["Context", "Membatalkan seluruh pool", "Worker memeriksa ctx.Done di select."],
        ],
      },
      hasil:
        "Sepuluh pekerjaan diproses tiga sekaligus, hasil terkumpul lengkap, dan program berakhir bersih tanpa goroutine tertinggal.",
      contoh: {
        lang: "go",
        code: `package main

import (
	"fmt"
	"sync"
)

func main() {
	pekerjaan := make(chan int)
	hasil := make(chan int)
	var wg sync.WaitGroup
	for w := 0; w < 2; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for id := range pekerjaan {
				hasil <- id * 10
			}
		}()
	}
	go func() {
		for id := 1; id <= 4; id++ {
			pekerjaan <- id
		}
		close(pekerjaan)
	}()
	go func() {
		wg.Wait()
		close(hasil)
	}()
	total := 0
	for h := range hasil {
		total += h
	}
	fmt.Println("total", total)
}`,
        output: `total 100`,
      },
      error: [
        ["Deadlock: hasil tidak ada yang membaca", "Worker blokir mengirim hasil sementara pengirim blokir mengirim pekerjaan. Baca hasil di goroutine terpisah atau beri buffer cukup."],
        ["Channel hasil ditutup dua kali / terlalu dini", "Hanya goroutine penutup setelah wg.Wait yang menutup hasil."],
        ["Worker bocor setelah pekerjaan habis", "Channel pekerjaan tidak ditutup, range worker menunggu selamanya."],
      ],
      catatan: [
        "Error per pekerjaan dikirim sebagai bagian hasil, bukan panic di worker.",
        "Untuk pekerjaan terikat CPU, worker sejumlah inti; terikat jaringan/database bisa lebih banyak dengan batas jelas.",
        "Ukur sebelum menaikkan jumlah worker; batas sering ada di database, bukan di Go.",
      ],
      refs: [
        ["A Tour of Go, Concurrency", "https://go.dev/tour/concurrency/1"],
        ["pkg.go.dev, package sync", "https://pkg.go.dev/sync"],
      ],
    },
  ],
  "go-gin-api": [
    {
      definisi:
        "Gin adalah framework HTTP untuk Go yang ramping: router cepat, middleware berantai, dan binding JSON bawaan. gin.Default() membuat engine dengan middleware Logger dan Recovery; gin.New() polos tanpa keduanya. Handler menerima *gin.Context, pintu ke request, response, dan parameter.",
      sintaks: {
        lang: "go",
        code: `package main

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func main() {
	r := gin.Default()
	r.GET("/ping", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"pesan": "pong"})
	})
	r.Run(":8080")
}`,
      },
      tabel: {
        judul: "Fungsi awal Gin",
        kolom: ["Fungsi / method", "Arti", "Catatan"],
        baris: [
          ["gin.Default()", "Engine plus Logger dan Recovery", "Pilihan awal yang masuk akal."],
          ["gin.New()", "Engine polos", "Tambahkan middleware sendiri secara sadar."],
          ["r.GET/POST/PUT/PATCH/DELETE", "Daftarkan route per method", "Handler func(c *gin.Context)."],
          ["r.Run(\":8080\")", "Jalankan server di port 8080", "Mengembalikan error bila port terpakai; periksa."],
          ["c.JSON(status, data)", "Balas JSON dengan status", "gin.H adalah map[string]any untuk body cepat."],
          ["c.String / c.Data", "Balas teks / byte mentah", "Untuk health check dan berkas."],
          ["gin.SetMode(gin.ReleaseMode)", "Matikan log debug Gin", "Wajib di produksi, atau env GIN_MODE=release."],
        ],
      },
      hasil:
        "Server mendengarkan port 8080. GET /ping membalas 200 dengan body {\"pesan\":\"pong\"} dan Content-Type application/json.",
      contoh: {
        lang: "bash",
        code: `go mod init toko
go get github.com/gin-gonic/gin
go run .
curl -i http://localhost:8080/ping`,
        output: `HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{"pesan":"pong"}`,
      },
      error: [
        ["no required module provides package github.com/gin-gonic/gin", "Dependensi belum diambil. Jalankan go get github.com/gin-gonic/gin, atau go mod tidy."],
        ["bind: address already in use", "Port 8080 dipakai program lain. Ganti port atau matikan program itu."],
        ["[GIN-debug] memenuhi log produksi", "Set GIN_MODE=release di lingkungan produksi."],
      ],
      catatan: [
        "Recovery middleware mencegah satu panic handler menjatuhkan seluruh server.",
        "Untuk kontrol penuh (timeout, graceful shutdown) pakai http.Server dengan handler Gin, dibahas di Arsitektur Go.",
        "Jangan percaya port dari kode; baca dari environment variable di aplikasi sungguhan.",
      ],
      refs: [
        ["Dokumentasi Gin, Quickstart", "https://gin-gonic.com/en/docs/quickstart/"],
        ["pkg.go.dev, package gin", "https://pkg.go.dev/github.com/gin-gonic/gin"],
      ],
    },
    {
      definisi:
        "Routing Gin memetakan method plus pola path ke handler. Segmen :nama menangkap satu path param, *nama menangkap sisa path. Query string dibaca terpisah dari path param. Router Gin berbasis pohon radix, jadi pola yang bentrok bentuknya ditolak saat pendaftaran.",
      sintaks: {
        lang: "go",
        code: `r.GET("/produk/:id", func(c *gin.Context) {
	id := c.Param("id")
	kategori := c.DefaultQuery("kategori", "semua")
	c.JSON(http.StatusOK, gin.H{"id": id, "kategori": kategori})
})

r.GET("/berkas/*path", func(c *gin.Context) {
	c.String(http.StatusOK, "berkas: %s", c.Param("path"))
})`,
      },
      tabel: {
        judul: "Pola route dan pembaca parameter",
        kolom: ["Pola / method", "Arti", "Contoh"],
        baris: [
          ["/produk/:id", "Param satu segmen", "/produk/42, c.Param(\"id\") = \"42\""],
          ["/berkas/*path", "Wildcard sisa path termasuk garis miring", "/berkas/a/b.txt, path = \"/a/b.txt\""],
          ["c.Query(\"kunci\")", "Nilai query, string kosong bila tidak ada", "?kategori=kopi"],
          ["c.DefaultQuery(\"kunci\", \"bawaan\")", "Query dengan nilai default", ""],
          ["c.GetQuery(\"kunci\")", "Nilai plus penanda ada/tidak", "Membedakan kosong vs tidak dikirim."],
          ["c.QueryArray / QueryMap", "Query berulang / berbentuk map", "?tag=a&tag=b"],
          ["c.GetHeader(\"Nama\")", "Baca header request", "Authorization, X-Request-Id"],
        ],
      },
      hasil:
        "Handler menerima param dan query sebagai string, siap dikonversi dan divalidasi. Route tidak cocok membalas 404 bawaan Gin.",
      contoh: {
        lang: "bash",
        code: `curl "http://localhost:8080/produk/42?kategori=kopi"`,
        output: `{"id":"42","kategori":"kopi"}`,
      },
      error: [
        ["panic: path segment ':id' conflicts with existing wildcard", "Dua pola bentrok bentuk, misalnya /produk/:id dan /produk/:nama. Samakan nama param pada posisi yang sama."],
        ["id terbaca kosong", "Nama di c.Param tidak sama dengan nama di pola route. Samakan ejaannya."],
        ["Query tidak terbaca karena & di terminal", "Bungkus URL curl dengan tanda kutip."],
      ],
      catatan: [
        "Param dan query selalu string; konversi angka dengan strconv.Atoi dan balas 400 bila gagal.",
        "Batasi route wildcard; ia menelan semua sisa path termasuk yang tidak kamu maksud.",
        "r.NoRoute dan r.NoMethod menyesuaikan response 404/405 agar seformat API kamu.",
      ],
      refs: [
        ["Dokumentasi Gin, Quickstart", "https://gin-gonic.com/en/docs/quickstart/"],
        ["pkg.go.dev, package gin", "https://pkg.go.dev/github.com/gin-gonic/gin"],
      ],
    },
    {
      definisi:
        "Binding mengubah body request menjadi struct Go sekaligus memvalidasinya lewat tag. ShouldBindJSON membaca JSON dan mengembalikan error untuk kamu tangani; BindJSON langsung membalas 400 sendiri. Tag binding memakai aturan validator seperti required, min, max, email.",
      sintaks: {
        lang: "go",
        code: `type BuatProduk struct {
	Nama  string \`json:"nama" binding:"required,min=3"\`
	Harga int    \`json:"harga" binding:"required,gt=0"\`
	Stok  int    \`json:"stok" binding:"min=0"\`
}

r.POST("/produk", func(c *gin.Context) {
	var input BuatProduk
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusCreated, input)
})`,
      },
      tabel: {
        judul: "Binding dan aturan validasi",
        kolom: ["Method / tag", "Arti", "Catatan"],
        baris: [
          ["c.ShouldBindJSON(&x)", "Parse body JSON ke struct, error dikembalikan", "Kamu menentukan bentuk response error. Pilihan utama."],
          ["c.ShouldBindQuery(&x)", "Binding dari query string", "Tag form:\"nama\" pada field."],
          ["c.ShouldBindUri(&x)", "Binding dari path param", "Tag uri:\"id\"; bisa sekaligus konversi angka."],
          ["binding:\"required\"", "Field wajib ada dan tidak zero value", "Untuk angka 0 yang sah, pakai pointer atau aturan lain."],
          ["min / max", "Batas panjang string atau nilai angka", "min=3 pada string berarti minimal 3 karakter."],
          ["gt / gte / lt / lte", "Perbandingan angka", "gt=0 harga positif."],
          ["email / url / uuid", "Format khusus", "Validasi bentuk, bukan keberadaan."],
          ["oneof=admin pelanggan", "Nilai harus salah satu daftar", "Untuk status dan peran."],
        ],
      },
      hasil:
        "Input valid menjadi struct siap pakai. Input tidak valid menghasilkan error yang menyebut field dan aturannya, diterjemahkan handler menjadi 400.",
      contoh: {
        lang: "bash",
        code: `curl -X POST http://localhost:8080/produk \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Teh","harga":25000,"stok":30}'`,
        output: `{"nama":"Teh","harga":25000,"stok":30}`,
      },
      error: [
        ["Field selalu kosong padahal JSON terkirim", "Nama field JSON tidak cocok tag, atau field huruf kecil tidak diekspor. Periksa tag json dan huruf besar."],
        ["required menolak harga 0 yang sah", "required pada angka berarti bukan nol. Pakai pointer *int atau gte=0 sesuai aturan bisnis."],
        ["Pesan error validator mentah membingungkan client", "Petakan error per field menjadi pesan Bahasa Indonesia di format error API kamu."],
      ],
      catatan: [
        "Struct input terpisah dari struct database: client tidak boleh mengisi id, peran, atau kolom internal.",
        "Binding memvalidasi bentuk; aturan bisnis (stok cukup, email belum terdaftar) tetap tugas service.",
        "Batasi ukuran body dengan middleware MaxBytesReader agar payload raksasa tidak menghabiskan memori.",
      ],
      refs: [
        ["Dokumentasi Gin, Binding", "https://gin-gonic.com/en/docs/binding/"],
        ["pkg.go.dev, package gin", "https://pkg.go.dev/github.com/gin-gonic/gin"],
      ],
    },
    {
      definisi:
        "Middleware adalah handler yang berjalan sebelum dan sesudah handler utama: mencatat log, memeriksa token, membatasi laju, menangani panic. Di Gin middleware adalah gin.HandlerFunc biasa; c.Next() meneruskan ke handler berikutnya, c.Abort() menghentikan rantai. Urutan pendaftaran adalah urutan jalan.",
      sintaks: {
        lang: "go",
        code: `func wajibLogin() gin.HandlerFunc {
	return func(c *gin.Context) {
		token := c.GetHeader("Authorization")
		if token == "" {
			c.AbortWithStatusJSON(http.StatusUnauthorized,
				gin.H{"error": "token wajib ada"})
			return
		}
		c.Set("pengguna_id", 7)
		c.Next()
	}
}

r.GET("/profil", wajibLogin(), handlerProfil)`,
      },
      tabel: {
        judul: "Alat middleware Gin",
        kolom: ["Alat", "Arti", "Catatan"],
        baris: [
          ["r.Use(mw)", "Middleware global semua route", "Logger, Recovery, CORS biasanya di sini."],
          ["r.GET(path, mw, handler)", "Middleware khusus route", "Auth hanya pada route yang butuh."],
          ["c.Next()", "Jalankan handler berikutnya, lalu kembali", "Kode setelah Next berjalan saat response selesai."],
          ["c.Abort()", "Hentikan rantai handler", "Handler utama tidak jalan."],
          ["c.AbortWithStatusJSON(status, body)", "Abort sekaligus balas JSON", "Pola penolakan auth/validasi."],
          ["c.Set / c.Get", "Titip data antar handler dalam satu request", "pengguna_id dari auth ke handler."],
          ["gin.Logger() / gin.Recovery()", "Log request / tangkap panic", "Sudah termasuk gin.Default()."],
        ],
      },
      hasil:
        "Request melewati rantai middleware sesuai urutan. Penolakan menghentikan rantai dengan response yang jelas; data titipan tersedia di handler utama.",
      contoh: {
        lang: "bash",
        code: `curl -i http://localhost:8080/profil
curl -H "Authorization: Bearer token" http://localhost:8080/profil`,
        output: `HTTP/1.1 401 Unauthorized
{"error":"token wajib ada"}

{"id":7,"nama":"Budi"}`,
      },
      error: [
        ["Handler tetap jalan setelah penolakan", "Lupa c.Abort() atau return setelah menulis response. Pakai AbortWithStatusJSON lalu return."],
        ["Middleware tidak berpengaruh", "Didaftarkan setelah route-nya. Use harus sebelum route yang ingin dilindungi."],
        ["Data c.Set tidak ditemukan handler", "Kunci berbeda ejaan, atau middleware auth tidak terpasang di route itu."],
      ],
      catatan: [
        "Middleware yang mengukur waktu: catat mulai, c.Next(), lalu hitung durasi dan baca c.Writer.Status().",
        "Jangan menyimpan data request di variabel global; c.Set memang untuk itu.",
        "Satu middleware satu tugas: auth, log, rate limit terpisah agar mudah diuji.",
      ],
      refs: [
        ["Dokumentasi Gin, Middleware", "https://gin-gonic.com/en/docs/middleware/"],
        ["pkg.go.dev, package gin", "https://pkg.go.dev/github.com/gin-gonic/gin"],
      ],
    },
    {
      definisi:
        "Route group mengelompokkan route berawalan sama dan bisa membawa middleware bersama. Ini cara rapi membuat versi API /v1, kelompok admin, atau area publik vs terlindungi tanpa mengulang awalan dan middleware di tiap route.",
      sintaks: {
        lang: "go",
        code: `v1 := r.Group("/v1")
{
	v1.GET("/produk", daftarProduk)
	v1.POST("/produk", buatProduk)

	admin := v1.Group("/admin", wajibAdmin())
	admin.DELETE("/produk/:id", hapusProduk)
}`,
      },
      tabel: {
        judul: "Route group",
        kolom: ["Bentuk", "Arti", "Contoh hasil"],
        baris: [
          ["r.Group(\"/v1\")", "Kelompok berawalan /v1", "/v1/produk"],
          ["Group dengan middleware", "r.Group(\"/admin\", wajibAdmin())", "Semua route grup melewati middleware itu."],
          ["Grup bersarang", "v1.Group(\"/admin\")", "/v1/admin/... middleware menumpuk."],
          ["Blok kurung kurawal", "Pengelompokan visual saja", "Tidak mengubah perilaku, membantu membaca."],
        ],
      },
      hasil:
        "Struktur route mencerminkan struktur API: versi, area, dan perlindungan terlihat dari susunan kodenya.",
      contoh: {
        lang: "bash",
        code: `curl http://localhost:8080/v1/produk
curl -X DELETE http://localhost:8080/v1/admin/produk/42`,
        output: `[{"id":42,"nama":"Kopi Arabika","harga":85000}]
{"error":"token wajib ada"} (401, tanpa token admin)`,
      },
      error: [
        ["Route grup membalas 404", "Awalan ganda atau kurang: grup /v1 plus route /v1/produk menjadi /v1/v1/produk. Route di dalam grup ditulis relatif."],
        ["Middleware grup mengenai route publik", "Route publik terdaftar di dalam grup terlindungi. Pisahkan grupnya."],
        ["Urutan middleware tidak sesuai harapan", "Middleware global jalan dulu, lalu grup luar, grup dalam, route. Periksa susunannya."],
      ],
      catatan: [
        "Versi API sebagai grup membuat v2 berdampingan dengan v1 tanpa menyentuh handler lama.",
        "Nama grup tidak ada di Gin; variabel Go-nya yang memberi nama.",
        "Jaga kedalaman grup tetap dangkal agar awalan mudah dilacak.",
      ],
      refs: [
        ["Dokumentasi Gin, Grouping routes", "https://gin-gonic.com/en/docs/routing/grouping-routes/"],
        ["pkg.go.dev, package gin", "https://pkg.go.dev/github.com/gin-gonic/gin"],
      ],
    },
    {
      definisi:
        "Error response yang konsisten di Gin dicapai dengan satu fungsi pembantu yang menulis format error baku API, dipakai semua handler. Handler menerjemahkan error domain (tidak ditemukan, validasi, bentrok) menjadi status dan kode yang tepat, dan tidak pernah membocorkan detail internal pada 500.",
      sintaks: {
        lang: "go",
        code: `func balasError(c *gin.Context, status int, code, pesan string) {
	c.JSON(status, gin.H{
		"error": gin.H{"code": code, "message": pesan},
	})
}

func ambilProduk(c *gin.Context) {
	produk, err := repo.Cari(c.Param("id"))
	if errors.Is(err, ErrTidakDitemukan) {
		balasError(c, http.StatusNotFound, "PRODUK_TIDAK_ADA", "Produk tidak ditemukan")
		return
	}
	if err != nil {
		log.Printf("ambil produk: %v", err)
		balasError(c, http.StatusInternalServerError, "SERVER_ERROR", "Terjadi kesalahan, coba lagi")
		return
	}
	c.JSON(http.StatusOK, produk)
}`,
      },
      tabel: {
        judul: "Pemetaan error ke status",
        kolom: ["Kejadian", "Status", "Kode error contoh"],
        baris: [
          ["JSON rusak / validasi gagal", "400", "VALIDASI_GAGAL plus details per field"],
          ["Token tidak ada/tidak valid", "401", "BELUM_LOGIN"],
          ["Token sah, izin kurang", "403", "TIDAK_BERIZIN"],
          ["Resource tidak ada", "404", "PRODUK_TIDAK_ADA"],
          ["Bentrok unik/keadaan", "409", "EMAIL_SUDAH_TERDAFTAR"],
          ["Rate limit", "429", "TERLALU_BANYAK_REQUEST"],
          ["Bug/kegagalan server", "500", "SERVER_ERROR, detail hanya di log"],
        ],
      },
      hasil:
        "Semua kegagalan berbentuk sama dan berkode jujur. Client menulis satu penanganan error untuk seluruh API.",
      contoh: {
        lang: "bash",
        code: `curl -i http://localhost:8080/v1/produk/9999`,
        output: `HTTP/1.1 404 Not Found
Content-Type: application/json; charset=utf-8

{"error":{"code":"PRODUK_TIDAK_ADA","message":"Produk tidak ditemukan"}}`,
      },
      error: [
        ["Response tertulis dua kali, log Gin memperingatkan", "Handler menulis error lalu lanjut menulis sukses. Return setelah setiap penulisan error."],
        ["Detail SQL bocor ke client", "err.Error() mentah dikirim pada 500. Log detailnya, balas pesan umum."],
        ["Format error beda antar handler", "Ada yang menulis gin.H{\"error\": ...}, ada yang string polos. Semua lewat satu pembantu."],
      ],
      catatan: [
        "c.Error(err) mencatat error ke konteks untuk middleware log terpusat.",
        "Sertakan request id di body error dan log agar laporan pengguna bisa ditelusuri.",
        "Recovery middleware adalah jaring terakhir, bukan strategi error utama.",
      ],
      refs: [
        ["Dokumentasi Gin, Middleware", "https://gin-gonic.com/en/docs/middleware/"],
        ["RFC 9457, Problem Details for HTTP APIs", "https://www.rfc-editor.org/rfc/rfc9457.html"],
      ],
    },
    {
      definisi:
        "Struktur proyek Gin yang rapi memisahkan main, routing, handler, service, dan repository ke package sendiri, mengikuti arah dependensi ke dalam. Handler hanya urusan HTTP, service aturan bisnis, repository database. Pemisahan ini yang membuat proyek bisa tumbuh dan diuji tanpa mengacak semuanya.",
      sintaks: {
        lang: "text",
        code: `toko/
  go.mod
  cmd/api/main.go        titik masuk, rakit dependensi
  internal/
    handler/             HTTP: binding, status, JSON
    service/             aturan bisnis
    repository/          query database
    model/               struct domain dan DTO
    middleware/          auth, log, rate limit
  migrations/            skema database`,
      },
      tabel: {
        judul: "Lapisan dan tanggung jawabnya",
        kolom: ["Lapisan", "Boleh tahu tentang", "Tidak boleh"],
        baris: [
          ["handler", "gin.Context, DTO, service", "Query SQL, aturan bisnis rumit"],
          ["service", "model, interface repository", "gin.Context, status HTTP"],
          ["repository", "database, model", "HTTP, format response"],
          ["model", "dirinya sendiri", "Lapisan lain mana pun"],
          ["cmd/api", "semua, untuk merakit", "Logika bisnis"],
        ],
      },
      hasil:
        "Perubahan format HTTP tidak menyentuh bisnis, perubahan database tidak menyentuh handler, dan service bisa diuji dengan repository palsu.",
      contoh: {
        lang: "go",
        code: `// cmd/api/main.go
func main() {
	db := bukaDatabase()
	repo := repository.NewProduk(db)
	svc := service.NewProduk(repo)
	h := handler.NewProduk(svc)

	r := gin.Default()
	r.GET("/v1/produk/:id", h.Ambil)
	r.Run(":8080")
}`,
        output: `Server jalan dengan handler, service, dan repository terakit eksplisit.`,
      },
      error: [
        ["import cycle not allowed", "Dua package saling mengimpor. Balik arah dependensi: definisikan interface di sisi pemakai."],
        ["Semua kode di package main", "Bekerja untuk contoh, menyiksa saat tumbuh. Pindahkan ke internal/ sejak awal proyek sungguhan."],
        ["Handler berisi SQL dan aturan bisnis", "Tidak bisa diuji tanpa HTTP dan database. Turunkan ke service dan repository."],
      ],
      catatan: [
        "internal/ membuat package tidak bisa diimpor proyek lain; pagar yang sehat.",
        "Mulai sederhana: pisahkan saat rasa sakitnya terasa, tetapi arah dependensinya benar sejak awal.",
        "Nama package pendek satu kata, tanpa garis bawah.",
      ],
      refs: [
        ["Dokumentasi Gin, Quickstart", "https://gin-gonic.com/en/docs/quickstart/"],
        ["Effective Go", "https://go.dev/doc/effective_go"],
      ],
    },
    {
      definisi:
        "CRUD lengkap di memori menggabungkan semua lesson Gin: routing, binding dan validasi, middleware, grup versi, dan error konsisten, dengan penyimpanan map yang dijaga mutex. Ini prototipe API yang benar bentuknya sebelum database masuk; mengganti map dengan PostgreSQL nanti tidak mengubah kontrak HTTP-nya.",
      sintaks: {
        lang: "go",
        code: `type toko struct {
	mu     sync.Mutex
	produk map[int]Produk
	idBaru int
}

v1 := r.Group("/v1")
v1.POST("/produk", h.buat)
v1.GET("/produk", h.daftar)
v1.GET("/produk/:id", h.ambil)
v1.PATCH("/produk/:id", h.ubah)
v1.DELETE("/produk/:id", h.hapus)`,
      },
      tabel: {
        judul: "Endpoint CRUD dan perilakunya",
        kolom: ["Endpoint", "Sukses", "Gagal"],
        baris: [
          ["POST /v1/produk", "201 + produk ber-id baru", "400 validasi"],
          ["GET /v1/produk", "200 + array (boleh kosong)", ""],
          ["GET /v1/produk/:id", "200 + produk", "404 tidak ada, 400 id bukan angka"],
          ["PATCH /v1/produk/:id", "200 + produk setelah diubah", "400 validasi, 404 tidak ada"],
          ["DELETE /v1/produk/:id", "204 tanpa body", "404 tidak ada"],
        ],
      },
      hasil:
        "API produk utuh yang bisa diuji curl dari ujung ke ujung. Data hilang saat server restart, itu batas sadar versi memori.",
      contoh: {
        lang: "bash",
        code: `curl -X POST http://localhost:8080/v1/produk \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Kopi Arabika","harga":85000,"stok":12}'
curl http://localhost:8080/v1/produk/1
curl -X DELETE -i http://localhost:8080/v1/produk/1`,
        output: `{"id":1,"nama":"Kopi Arabika","harga":85000,"stok":12}
{"id":1,"nama":"Kopi Arabika","harga":85000,"stok":12}
HTTP/1.1 204 No Content`,
      },
      error: [
        ["fatal error: concurrent map writes", "Map diakses handler bersamaan tanpa mutex. Kunci setiap akses baca dan tulis."],
        ["ID bentrok setelah hapus", "ID dari len(map)+1 mengulang nomor. Pakai penghitung idBaru yang hanya naik."],
        ["Daftar produk urutannya berubah-ubah", "Map tidak berurutan. Kumpulkan ke slice dan urutkan berdasarkan id."],
      ],
      catatan: [
        "Kembalikan salinan data dari penyimpanan, jangan pointer ke isi map yang bisa diubah pemanggil.",
        "Bentuk handler dan kontrak inilah yang dipertahankan saat repository database menggantikan map.",
        "Tulis test handler dengan httptest sebelum mengganti penyimpanan, agar perilaku terkunci.",
      ],
      refs: [
        ["Dokumentasi Gin, Binding", "https://gin-gonic.com/en/docs/binding/"],
        ["pkg.go.dev, package gin", "https://pkg.go.dev/github.com/gin-gonic/gin"],
      ],
    },
  ],
}
