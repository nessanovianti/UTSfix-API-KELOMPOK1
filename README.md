# REST API Toko Online ATK

REST API untuk mengelola kategori dan produk toko ATK. Project ini menggunakan Node.js, Express, dan PostgreSQL.

## Teknologi

- Node.js
- Express.js
- PostgreSQL dan package `pg`
- `dotenv` untuk konfigurasi environment
- `cors` untuk Cross-Origin Resource Sharing
- Nodemon untuk development

## Struktur Direktori

```text
UTS-API/
├── screenshot/
│   ├── HardDelete.png
│   ├── HasilTestPostman.png
│   ├── PsqlTerminal.png
│   ├── S07-DELETE.png
│   ├── S10 - PATCH.png
│   ├── S13 - POST.png
│   ├── dbS07Softdelete.png
│   └── dbS10Restore.png
├── sql/
│   ├── schema.sql
│   └── seed.sql
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── kategoriController.js
│   │   └── produkController.js
│   ├── middlewares/
│   │   ├── parseId.js
│   │   ├── validateKategori.js
│   │   └── validateProduk.js
│   ├── repositories/
│   │   ├── kategoriRepository.js
│   │   └── produkRepository.js
│   ├── routes/
│   │   ├── kategoriRoutes.js
│   │   └── produkRoutes.js
│   ├── app.js
│   └── server.js
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
├── UTS Environment.postman_environment.json
└── uts.postman_collection.json
```

## Persiapan dan Instalasi

### 1. Buat database PostgreSQL

Contoh nama database yang digunakan project adalah `db_utsfix`.

```sql
CREATE DATABASE db_utsfix;
```

### 2. Buat tabel dan data awal

Eksekusi file berikut menggunakan pgAdmin atau PostgreSQL Query Tool:

1. `sql/schema.sql` untuk membuat tabel `kategori` dan `produk`.
2. `sql/seed.sql` untuk memasukkan data awal.

Urutan eksekusi harus schema dahulu, baru seed.

### 3. Buat file `.env`

Salin `.env.example` menjadi `.env`, lalu sesuaikan nilai database:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password_postgresql
DB_NAME=db_utsfix
```

### 4. Pasang dependency

```bash
npm install
```

### 5. Jalankan server

Mode normal:

```bash
npm start
```

Mode development:

```bash
npm run dev
```

Server berjalan di:

```text
http://localhost:3000
```

## Struktur Aplikasi

Alur request:

```text
Postman
  -> routes
  -> middlewares
  -> controllers
  -> repositories
  -> PostgreSQL
```

- `src/server.js`: memuat environment variable, memulai HTTP server, dan menentukan port.
- `src/app.js`: membuat instance Express, mengaktifkan CORS dan parser JSON, memasang route, serta menangani error.
- `src/config/db.js`: membuat PostgreSQL connection pool.
- `src/routes`: memetakan HTTP method dan URL ke middleware serta controller.
- `src/middlewares`: memvalidasi request dan mengonversi/mengecek parameter `id`.
- `src/controllers`: menangani alur respons dan status HTTP.
- `src/repositories`: menjalankan query PostgreSQL.

## Routing

### Root

| Method | URL | Deskripsi |
|---|---|---|
| `GET` | `/` | Mengecek bahwa API berjalan |

Contoh response:

```json
{
  "status": "success",
  "message": "REST API Toko Online ATK berjalan dengan baik"
}
```

### Routing Kategori

Prefix route: `/api/kategori`

| Method | URL | Middleware | Deskripsi |
|---|---|---|---|
| `GET` | `/api/kategori` | - | Mengambil seluruh kategori |
| `GET` | `/api/kategori/:id` | `parseId` | Mengambil detail kategori |
| `GET` | `/api/kategori/:id/produk` | `parseId` | Mengambil produk aktif berdasarkan kategori |
| `POST` | `/api/kategori` | `validateKategori` | Menambah kategori |
| `DELETE` | `/api/kategori/:id` | `parseId` | Menghapus kategori permanen |

Kategori tidak dapat dihapus jika masih dipakai oleh produk karena foreign key menggunakan `ON DELETE RESTRICT`.

### Routing Produk

Prefix route: `/api/produk`

| Method | URL | Middleware | Deskripsi |
|---|---|---|---|
| `GET` | `/api/produk` | - | Mengambil seluruh produk aktif |
| `GET` | `/api/produk?kategori_id=1` | - | Memfilter produk aktif berdasarkan kategori |
| `GET` | `/api/produk/:id` | `parseId` | Mengambil detail produk aktif |
| `POST` | `/api/produk` | `validateProduk` | Menambah produk |
| `PUT` | `/api/produk/:id` | `parseId`, `validateProduk` | Memperbarui seluruh data produk |
| `PATCH` | `/api/produk/:id` | `parseId`, `validatePatchProduk` | Memperbarui sebagian data produk |
| `DELETE` | `/api/produk/:id` | `parseId` | Soft delete: mengisi `deleted_at` |
| `PATCH` | `/api/produk/:id/restore` | `parseId` | Mengembalikan produk yang sudah di-soft delete |
| `DELETE` | `/api/produk/:id/permanent` | `parseId` | Menghapus permanen produk yang sudah terhapus |

Data dengan `deleted_at` terisi tidak ditampilkan pada endpoint daftar atau pencarian produk aktif.

## Penjelasan Controller

### Controller Kategori

`kategoriController.js` berisi:

- `getAllKategori`: mengambil seluruh kategori.
- `getKategoriById`: mengambil satu kategori; menghasilkan `404` jika tidak ditemukan.
- `getProdukByKategori`: memastikan kategori ada, lalu mengambil seluruh produk aktif pada kategori tersebut.
- `createKategori`: membuat kategori baru; menangani nama duplikat sebagai `409`.
- `deleteKategori`: menghapus kategori; menangani kategori tidak ditemukan dan kategori yang masih dipakai produk.

### Controller Produk

`produkController.js` berisi:

- `getAllProduk`: mendapatkan produk aktif dan mendukung filter query `kategori_id`.
- `getProdukById`: mendapatkan detail produk aktif.
- `createProduk`: membuat produk baru.
- `updateProduk`: mengganti seluruh field menggunakan `PUT`.
- `patchProduk`: memperbarui hanya field yang dikirim menggunakan `PATCH`.
- `softDeleteProduk`: menandai produk sebagai terhapus.
- `restoreProduk`: mengembalikan produk dari soft delete.
- `permanentDeleteProduk`: menghapus permanen hanya jika produk sudah melalui soft delete.

Controller juga mengubah PostgreSQL error code menjadi respons API:

- `23505`: data unik duplikat, biasanya `409 Conflict`.
- `23503`: relasi kategori tidak ditemukan atau foreign key bermasalah, biasanya `422` atau `409`.
- Data tidak ditemukan: `404 Not Found`.

## Penjelasan Middleware

### `parseId`

Memeriksa nilai `:id` pada URL:

- Harus berupa bilangan bulat.
- Harus lebih besar atau sama dengan `1`.
- Jika valid, disimpan pada `req.parsedId`.

Contoh URL yang salah: `/api/produk/abc`.

### `validateKategori`

Memvalidasi request `POST /api/kategori`:

- `nama_kategori` wajib berupa string dan tidak boleh kosong.
- Maksimal `50` karakter.
- `deskripsi` bersifat opsional.
- `deskripsi` harus string dan maksimal `200` karakter.

### `validateProduk`

`validateProduk` digunakan oleh `POST` dan `PUT`:

- `kategori_id` harus bilangan bulat positif.
- `kode_produk` wajib, string, dan maksimal `20` karakter.
- `nama_produk` wajib, string, dan maksimal `100` karakter.
- `harga` harus bilangan bulat lebih besar dari `0`.
- `stok` harus bilangan bulat lebih besar atau sama dengan `0`.
- Pada `PUT`, `stok` wajib dikirim.

`validatePatchProduk` digunakan oleh `PATCH`:

- Minimal satu field yang didukung harus dikirim.
- Setiap field yang dikirim divalidasi sesuai tipenya.
- Field selain kelima field yang didukung tidak diterima sebagai bagian pembaruan.

## Body Request

### Membuat kategori

`POST /api/kategori`

```json
{
  "nama_kategori": "Peralatan Uji",
  "deskripsi": "Kebutuhan pengujian dan perlengkapan tambahan"
}
```

### Membuat produk

`POST /api/produk`

```json
{
  "kategori_id": 1,
  "kode_produk": "ATK-100",
  "nama_produk": "Pulpen Gel Biru",
  "harga": 12000,
  "stok": 30
}
```

### Memperbarui seluruh produk

`PUT /api/produk/1`

```json
{
  "kategori_id": 1,
  "kode_produk": "ATK-001-NEW",
  "nama_produk": "Pulpen Gel Hitam 0.5mm",
  "harga": 25000,
  "stok": 40
}
```

### Memperbarui sebagian produk

`PATCH /api/produk/1`

```json
{
  "stok": 45
}
```

## Penggunaan di Postman

### Import collection

1. Buka Postman.
2. Pilih **Import**.
3. Pilih file `uts.postman_collection.json`.
4. Collection bernama **UTS Pemrograman API** akan muncul.
5. Pastikan collection variable `baseUrl` bernilai `http://localhost:3000`.

Collection sudah berisi:

- Alur utama CRUD dan soft delete.
- Skenario validasi serta error response.
- Script test untuk memeriksa status dan menyimpan ID secara otomatis.

### Menjalankan request

Untuk contoh manual:

1. Jalankan server dengan `npm start`.
2. Buat request baru di Postman.
3. Pilih method yang sesuai.
4. Isi URL, misalnya `{{baseUrl}}/api/produk`.
5. Untuk request POST, PUT, atau PATCH:
   - Pilih tab **Body**.
   - Pilih **raw**.
   - Pilih tipe **JSON**.
   - Masukkan JSON pada body.
6. Tekan **Send**.

### Menggunakan variable Postman

Collection menggunakan variable berikut:

- `baseUrl`: alamat server, default `http://localhost:3000`.
- `kategoriId`: ID kategori yang digunakan pada skenario.
- `produkId`: ID produk yang digunakan pada skenario.
- `kategoriSementaraId`: ID kategori yang dibuat untuk pengujian penghapusan.

Gunakan sintaks `{{namaVariable}}` pada URL atau body.

### Urutan pengujian yang disarankan

1. Jalankan `GET /` untuk memastikan server aktif.
2. Jalankan `GET /api/kategori`.
3. Jalankan `GET /api/produk`.
4. Jalankan `POST /api/kategori`.
5. Jalankan `POST /api/produk` dengan `kategori_id` yang valid.
6. Jalankan `PUT` atau `PATCH` pada produk.
7. Jalankan soft delete menggunakan `DELETE /api/produk/:id`.
8. Jalankan restore menggunakan `PATCH /api/produk/:id/restore`.
9. Untuk pengujian hard delete, soft delete produk terlebih dahulu, lalu jalankan:
   `DELETE /api/produk/:id/permanent`.

## Format Respons

### Respons sukses

```json
{
  "status": "success",
  "message": "Daftar produk aktif berhasil diambil",
  "count": 6,
  "data": []
}
```

### Respons detail atau create/update

```json
{
  "status": "success",
  "message": "Produk berhasil ditambahkan",
  "data": {}
}
```

### Respons validasi

```json
{
  "status": "error",
  "message": "Validasi produk gagal",
  "errors": [
    "harga wajib berupa bilangan bulat > 0"
  ]
}
```

## Status HTTP

| Status | Keterangan |
|---|---|
| `200` | Request berhasil |
| `201` | Data berhasil dibuat |
| `204` | Berhasil tanpa respons body |
| `400` | Parameter atau body JSON tidak valid |
| `404` | Data atau route tidak ditemukan |
| `409` | Konflik data, duplikasi, atau kategori masih dipakai |
| `422` | Data relasi tidak memenuhi kondisi, misalnya kategori tidak ada |
| `500` | Kesalahan internal server |

## Skema Database

### Tabel `kategori`

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | SERIAL | Primary key |
| `nama_kategori` | VARCHAR(50) | Wajib, unik |
| `deskripsi` | VARCHAR(200) | Opsional |
| `created_at` | TIMESTAMP | Diisi otomatis |

### Tabel `produk`

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | SERIAL | Primary key |
| `kategori_id` | INTEGER | Foreign key ke `kategori.id` |
| `kode_produk` | VARCHAR(20) | Wajib, unik |
| `nama_produk` | VARCHAR(100) | Wajib |
| `harga` | INTEGER | Lebih besar dari `0` |
| `stok` | INTEGER | Lebih besar atau sama dengan `0` |
| `created_at` | TIMESTAMP | Diisi otomatis |
| `deleted_at` | TIMESTAMP | Null jika aktif |

## Keputusan Desain

- **PUT dibanding PATCH:** `PUT` digunakan untuk mengganti seluruh resource produk secara utuh, sehingga semua field produk wajib dikirim. `PATCH` digunakan untuk pembaruan parsial, yaitu hanya field yang ingin diubah yang perlu dikirim.
- **Dampak soft delete terhadap constraint:** soft delete mengisi `deleted_at = NOW()` tanpa menghapus baris produk. Karena constraint `UNIQUE` pada `kode_produk` tetap berlaku pada baris tersebut, penggunaan ulang kode produk yang sama akan memicu konflik dan API mengembalikan `409 Conflict`. Baris soft-deleted juga tetap memiliki referensi ke tabel `kategori`; karena itu hard delete kategori yang masih dirujuk tetap ditolak dengan `409 Conflict` dan kode error PostgreSQL `23503`.
- **Hard delete kategori:** tabel induk `kategori` dihapus menggunakan `DELETE FROM` apabila sudah tidak dirujuk oleh produk mana pun. Dengan tidak adanya referensi produk, penghapusan permanen aman dilakukan tanpa melanggar foreign key dan kategori yang tidak lagi digunakan tidak perlu disimpan sebagai data aktif.

## Bukti Pengujian

### Hasil Collection Runner (Folder 1 & Folder 2)

![Hasil Runner](screenshot/HasilTestPostman.png)

### Bukti Database setelah S07 (Soft Delete Produk)

![Soft Delete](screenshot/dbS07Softdelete.png)

### Bukti Database setelah S10 (Restore Produk)

![Restore](screenshot/dbS10Restore.png)

### Bukti Database setelah S14 (Hard Delete Kategori)

![Hard Delete](screenshot/HardDelete.png)
