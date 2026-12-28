# Portofolio Pribadi — Nurul Hidayah (Modular + `/edit-media`)

Website portofolio pribadi **Nurul Hidayah** (Lulusan S1 Teknik Kimia Universitas Diponegoro dengan pengalaman *Process Engineering*, *Refinery Planning*, *Lean Six Sigma*, *Production Administration*, serta *Graphic Design & Technical Visual Communication*).

## Fitur Utama
- **Desain Editorial Minimalis**: Monochrome base + aksen **Industrial Teal/Blue**, latar pola garis gelombang SVG halus, floating glassmorphic navbar, serta mode **Light & Dark**.
- **Bilingual Penuh (`EN | ID`)**: Toggle bahasa di navbar desktop & mobile (tersimpan di `localStorage`).
- **Full Dummy First (`SmartImage`)**: Seluruh slot foto dimulai sebagai placeholder editorial yang rapi (lengkap dengan nama slot & rasio ideal), siap diganti foto HD asli kapan saja tanpa edit kode.
- **Arsitektur Modular (`/edit-media`)**:
  - **Layout & Navbar**: geser urutan section naik/turun (drag-and-drop / tombol), toggle `Visible` & `Show in Navbar`, edit label EN/ID — otomatis menyinkronkan urutan halaman utama **dan** link navbar.
  - **Content Editor (CRUD EN/ID)**: tambah, edit, hapus, & geser urutan item untuk seluruh section (Profile/PDF, Hero/About, Capabilities, Projects, Design Works, Experience, Organizations + multi-photo stack, Trainings, Awards, Contact).
  - **Media Library & Uploader**: upload JPG/PNG/WebP/GIF/PDF ke **Vercel Blob Free Tier** atau tambah via URL eksternal, lalu assign 1-klik ke slot mana pun.
  - **Inbox & Backup**: baca pesan masuk dari form Contact (mark read/unread), **Export/Import JSON**, dan **Reset ke Default CV Seed**.
- **Halaman Arsip `/work`**: `#engineering` (6 studi kasus + `CaseStudyModal` + diagram SVG DMAIC) & `#design` (*Beyond Engineering* + filter + `Lightbox`).
- **100% Free-Tier Friendly**: Vite + React + TypeScript + Tailwind CSS + **Vercel** + **Neon Postgres (Free Tier)** + **Vercel Blob (Hobby Free Tier)**.

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.  
Saat berjalan lokal tanpa env server, halaman **`/edit-media`** otomatis masuk ke **Local Preview Mode** (tersimpan di `localStorage` browser sehingga seluruh fitur reorder, CRUD, dan penggantian media dummy langsung bisa dicoba).

### Cek Typecheck & Build Produksi
```bash
npm run typecheck
npm run build
```

---

## Panduan Deploy ke Vercel + Neon Postgres + Vercel Blob (Gratis)

### 1. Setup Neon Postgres (Free Tier)
1. Daftar / login di [neon.tech](https://neon.tech) dan buat project baru (mis. `porto-nurul`, region terdekat seperti Singapore).
2. Buka tab **SQL Editor**, salin dan jalankan seluruh isi file [`db/schema.sql`](./db/schema.sql).
3. Salin **Connection String** (`DATABASE_URL`, pastikan berakhiran `?sslmode=require`).

### 2. Deploy ke Vercel & Aktifkan Vercel Blob (Hobby Free Tier)
1. Push repository ini ke GitHub.
2. Import repository di [vercel.com](https://vercel.com) (Framework preset: **Vite**).
3. Di project Vercel, buka tab **Storage → Create Database → Blob** → hubungkan ke project (Vercel otomatis menambahkan `BLOB_READ_WRITE_TOKEN`).

### 3. Tambahkan Environment Variables di Vercel
Buka **Settings → Environment Variables**, lalu isi 4 variabel berikut (lihat juga [`.env.example`](./.env.example)):

| Key | Value |
|-----|-------|
| `DATABASE_URL` | Connection string dari Neon Postgres (`?sslmode=require`) |
| `BLOB_READ_WRITE_TOKEN` | Otomatis terisi saat Vercel Blob dihubungkan |
| `ADMIN_PASSWORD` | Passcode kuat pilihan Anda untuk login `/edit-media` |
| `ADMIN_SESSION_SECRET` | String acak minimal 32 karakter (untuk tanda tangan cookie sesi) |

### 4. Redeploy & Mulai Mengisi Media
1. Klik **Redeploy** di Vercel agar semua environment variable aktif.
2. Buka `https://<domain-anda>.vercel.app/edit-media`.
3. Login dengan `ADMIN_PASSWORD` → buka tab **Media** untuk upload foto asli → assign ke slot Hero, About, Proyek, Organisasi, Desain Grafis, dan Awards → klik **Save Changes**.

---

## Struktur Utama
- `api/` — Vercel Serverless Functions (`auth.ts`, `content.ts`, `media.ts`, `contact.ts`, `appreciate.ts`)
- `db/schema.sql` — Skema 4 tabel Neon Postgres
- `public/docs/` — File PDF CV & Portofolio Lengkap
- `src/data/defaultContent.ts` — Seed data terverifikasi EN/ID (Full Dummy First)
- `src/components/admin/` — Komponen modular CMS `/edit-media`
