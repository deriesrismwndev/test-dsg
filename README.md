# Task Management System API (Coding Test)

REST API sederhana untuk sistem manajemen tugas (todo) yang dibangun dengan standar industri menggunakan Node.js, Express, dan PostgreSQL.

## 🕒 Waktu Pengerjaan
- **Waktu Mulai:** 18:15:00 (Senin, 6 April 2026)
- **Waktu Selesai:** 18:50:00 (Senin, 6 April 2026)
- **Total Durasi:** Sekitar kurang lebih 35 Menit.

## 🚀 Cara Menjalankan Project

### 1. Instalasi
Pastikan Anda memiliki Node.js dan PostgreSQL terinstal.
```bash
npm install
```

### 2. Konfigurasi Database
Salin file `.env.example` menjadi `.env` dan sesuaikan `DATABASE_URL`.
```bash
cp .env.example .env
```
Default: `postgresql://postgres:postgres@localhost:5432/task_management?schema=public`

### 3. Migrasi & Seed Data
Jalankan perintah ini untuk membuat tabel dan mengisi data awal (Category & Task):
```bash
npx prisma migrate dev --name init
npx prisma db seed
```

### 4. Menjalankan Aplikasi
- **Development:** `npm run dev` (Server berjalan di port 3000)
- **Testing:** `npm run test` (Menjalankan unit test dengan Jest)
- **Build Production:** `npm run build && npm start`

## 🛠️ Keputusan Teknis

1.  **Arsitektur Layered (Controller-Service):** Memisahkan logika routing (Controller) dengan logika bisnis/database (Service). Hal ini membuat kode lebih mudah diuji (testable) dan dipelihara.
2.  **TypeScript 5.4 (LTS):** Memilih menggunakan versi stabil untuk menghindari isu deprecation pada `baseUrl` yang ada di versi preview (TS 6.0), menjamin kompatibilitas jangka panjang.
3.  **Prisma ORM:** Digunakan untuk mendapatkan *type-safety* penuh saat berinteraksi dengan database dan mempermudah pengelolaan migrasi.
4.  **Zod Validation:** Implementasi validasi skema pada level middleware untuk memastikan data yang masuk ke database selalu valid dan memberikan pesan error yang jelas bagi client.
5.  **Database Indexing:** Menambahkan index pada kolom `status` dan `createdAt` karena kedua kolom ini adalah yang paling sering digunakan untuk filtering dan sorting, sehingga meningkatkan performa saat data bertambah banyak.
6.  **Relasi Database:** Menambahkan model `Category` untuk mendemonstrasikan kemampuan menangani relasi *one-to-many* dalam database relasional.

## 📝 Asumsi yang Dibuat

1.  **Lingkungan Lokal:** Mengasumsikan database PostgreSQL tersedia di `localhost:5432` dengan user/password standar (atau disesuaikan via `.env`).
2.  **UUID:** Menggunakan UUID sebagai Primary Key untuk skalabilitas database jika nantinya ingin diimplementasikan dalam sistem terdistribusi.
3.  **Soft Error Handling:** Mengasumsikan bahwa error log sistem (seperti stack trace Zod) harus disembunyikan saat fase testing agar output terminal tetap bersih dan fokus pada hasil tes.
4.  **Eksposur Data:** Mengasumsikan bahwa info kategori harus selalu disertakan (*eager loading*) saat mengambil data Task untuk kenyamanan penggunaan API di sisi Frontend.

---
