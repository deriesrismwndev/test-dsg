# Task Management API - Test DSG

Ini adalah REST API sederhana buat manajemen task (todo list). Dibuat pake Node.js, Express, dan PostgreSQL (Prisma).

## Cara Jalanin
1. **Install library:**
   ```bash
   npm install
   ```
2. **Setup Database:**
   Copy file `.env.example` ke `.env`. Setting `DATABASE_URL` sesuai db masing-masing.
   ```bash
   # Contoh isi .env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/task_management?schema=public"
   ```
3. **Migrasi & Seed Data:**
   Biar tabelnya kebuat dan ada data contohnya:
   ```bash
   npx prisma migrate dev --name init
   npx prisma db seed
   ```
4. **Running:**
   - Dev: `npm run dev`
   - Test: `npm run test`

## Penjelasan Singkat
- **Tech stack:** Express + Prisma + Zod (buat validasi).
- **Struktur:** Dibagi jadi controller dan service biar rapi dikit.
- **Fitur:** Udah ada relasi ke `Category` juga biar nggak cuma satu tabel aja.
- **Database:** Pake index di kolom `status` biar query-nya agak cepetan kalau datanya udah banyak.

## Waktu Pengerjaan
- **Start:** 17:00:00 (Senin, 6 April 2026)
- **Finish:** 18:50:00 (Senin, 6 April 2026)
- **Total durasi:** Sekitar 110 menit.
