# Task Management API - Test DSG

Ini adalah project REST API simpel buat manajemen task (todo). Dibangun pake Node.js, Express, dan PostgreSQL (pake Prisma ORM).

## 🕒 Waktu Pengerjaan
- **Mulai:** 17:00:00 (Senin, 6 April 2026)
- **Selesai:** 18:50:00 (Senin, 6 April 2026)
- **Total durasi:** Sekitar kurang lebih 110 Menit.

## 🚀 Cara Jalanin Project

1. **Install library:**
   ```bash
   npm install
   ```
2. **Setup Env & DB:**
   Rename `.env.example` jadi `.env`. Terus sesuaikan `DATABASE_URL` punyanya masing-masing.
   ```bash
   # Default di localhost
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/task_management?schema=public"
   ```
3. **Database Setup:**
   Biar tabel kebuat dan ada data awalnya, jalanin perintah di bawah:
   ```bash
   npx prisma migrate dev --name init
   npx prisma db seed
   ```
4. **Running:**
   - Dev mode: `npm run dev`
   - Unit test: `npm run test`

## 💡 Keputusan Teknis & Struktur
Poin-poin di bawah ini adalah sedikit gambaran kenapa struktur dan library-nya begini:
- **Separation of Concerns:** Kodenya dipisah antara **Controller** buat urusan routing dan **Service** buat urusan database logic. Biar kalau ada perubahan di db nggak ngerusak routing, dan kodenya jadi gampang di-test.
- **Prisma ORM:** Sengaja pake Prisma karena *type-safe* dan gampang banget buat urusan migrasi.
- **Zod Schema:** Buat urusan validasi data masuk, saya pake Zod. Lebih fleksibel dan pesannya jelas kalau ada yang salah kirim body request.
- **Relasi & Indexing:** Saya tambahin tabel `Category` buat buktiin relasi (*one-to-many*) dan saya pasang **Index** di kolom `status` & `createdAt` biar query-nya tetep kenceng pas datanya nanti udah ribuan.

## 📝 Asumsi yang Dibuat
- DB PostgreSQL udah jalan di port default (5432).
- Pake UUID buat ID task biar lebih aman kalau nantinya datanya makin gede.
- Info kategory langsung ditempelin (*include*) pas mapping data task biar mempermudah orang front-end.
