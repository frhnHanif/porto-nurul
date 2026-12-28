# MASTER PROMPT UNTUK ANTIGRAVITY (`agy`) — WEBSITE PORTOFOLIO NURUL HIDAYAH

> **Status dokumen**: Draft siap review sebelum eksekusi (Revisi: **Full Dummy First + Modular CMS `/edit-media`**).  
> **Target**: Membangun website portofolio pribadi **Nurul Hidayah** (Lulusan S1 Teknik Kimia Universitas Diponegoro dengan pengalaman *Process Engineering*, *Refinery Planning*, *Lean Six Sigma*, *Production Administration*, serta *Graphic Design & Technical Visual Communication*) yang bersifat **modular** — urutan navbar & section bisa digeser naik/turun, konten bisa ditambah/dikurangi (EN & ID), dan media bisa diganti sendiri lewat halaman khusus **`/edit-media`**.  
> **Referensi visual & arsitektur**: [`https://richardmiculob-portfolio.vercel.app/#work`](https://richardmiculob-portfolio.vercel.app/#work)  
> **Dokumen pendamping**: [`SPRINT_PLAN_PORTOFOLIO_NURUL.md`](./SPRINT_PLAN_PORTOFOLIO_NURUL.md)

---

## 1. Instruksi Penggunaan Singkat

1. Pastikan dua file sumber asli sudah berada di root folder workspace:
   - `CV PT CP_Nurul Hidayah..pdf`
   - `Portofolio lengkap_compressed.pdf`
2. Salin atau referensikan file ini (`PROMPT_AGY_PORTOFOLIO_NURUL.md`) kepada Antigravity (`agy`) dengan instruksi awal:
   > *"Baca `PROMPT_AGY_PORTOFOLIO_NURUL.md` dan `SPRINT_PLAN_PORTOFOLIO_NURUL.md`. Eksekusi **Sprint 1 saja**, jalankan verifikasi/build, lalu BERHENTI dan laporkan hasilnya untuk saya review sebelum lanjut ke Sprint 2."*
3. Setelah Sprint 1 disetujui, lanjutkan ke **Sprint 2**, lalu **Sprint 3A** (Backend API & Persistence) dan **Sprint 3B** (Halaman `/edit-media` CMS, Polish & Vercel Ready) menggunakan template persetujuan di `SPRINT_PLAN_PORTOFOLIO_NURUL.md`.

---

## 2. Peran, Tujuan & Aturan Eksekusi Sprint

Kamu adalah **Senior Frontend & Fullstack Engineer + UI/UX Designer**. Tugasmu adalah membangun website portofolio pribadi modular untuk **Nurul Hidayah** yang mengadaptasi **struktur layout, estetika editorial minimalis, micro-interactions, dan sistem light/dark mode** dari `https://richardmiculob-portfolio.vercel.app/#work`.

### Aturan Eksekusi Wajib (Sprint Gate)
1. **Kerjakan strictly per Checkpoint** — `Sprint 1` → berhenti & laporkan → tunggu persetujuan user → `Sprint 2` → berhenti & laporkan → tunggu persetujuan user → `Sprint 3A` → berhenti & laporkan → tunggu persetujuan user → `Sprint 3B` → berhenti & laporkan.
2. **Dilarang melompat ke sprint/checkpoint berikutnya** sebelum user menyetujui checkpoint berjalan.
3. Di akhir setiap checkpoint, wajib jalankan:
   - `npx tsc --noEmit && npm run build` tanpa error.
   - Pemeriksaan visual (desktop `1440px` & mobile `390px`, mode Light & Dark, bahasa EN & ID).
   - Laporan singkat berisi: daftar file dibuat/diubah, hasil verifikasi, potensi isu/catatan, dan cara preview lokal.
4. **Dilarang mengarang angka, pengalaman, atau prestasi.** Gunakan hanya data terverifikasi pada Bagian 8 dokumen ini dan dua PDF sumber di workspace.

### Guardrails Adaptasi Identitas ("Do's & Don'ts")
- **WAJIB HAPUS** seluruh sisa identitas *Web Developer* dari situs referensi:
  - Jangan menampilkan ikon/skill coding web (`HTML`, `CSS`, `JavaScript`, `React`, `Python`, `PHP`, `CodeIgniter`, `Flask`, `Django`, `MySQL`).
  - Jangan menampilkan tautan `GitHub`, gelar `BSIT`, kategori `Hackathons`, atau widget `"Get me a coffee"`.
  - Jangan menggunakan istilah proyek web/software (`Capstone System`, `RFID`, `CRUD`, `Full-stack`) pada konten portofolio publik.
- **WAJIB TONJOLKAN** keseimbangan dua kekuatan utama Nurul Hidayah:
  - **Chemical Engineering, Process Analysis & Quality Improvement** (Pertamina RU II Dumai, TPPI Tuban, Lean Six Sigma Green Belt DMAIC, Acetanilide Plant Design, riset membran PIMNAS 38 & WSEEC).
  - **Graphic Design & Technical Visual Communication** (PT Instech Solusi Nusantara, CELC, BKKMTKI DIII, FST Undip, CREATION, poster ilmiah/lomba, presentasi korporat/kompetisi, banner/MMT).

---

## 3. Referensi Desain & Arsitektur Visual

### A. Design Tokens (Monochrome Referensi + Aksen Industrial Teal / Blue)

Gunakan CSS variables di `src/index.css` yang terhubung dengan konfigurasi Tailwind (`darkMode: 'class'`):

```css
:root {
  /* Base Monochrome (selaras dengan referensi) */
  --bg: #d9dadd;
  --surface: #ffffff;
  --surface-2: #f5f5f7;
  --line: rgba(0, 0, 0, 0.08);
  --text: #000000;
  --muted: #555555;
  --light-gray: #bfc1c5;
  --surface-rgb: 255, 255, 255;

  /* Aksen Industrial Teal / Blue (nuansa Teknik Kimia) */
  --accent: #0f766e;
  --accent-2: #0369a1;
  --accent-soft: rgba(15, 118, 110, 0.10);
  --accent-border: rgba(15, 118, 110, 0.28);
}

.dark {
  --bg: #0f1115;
  --surface: #1a1d23;
  --surface-2: #252a33;
  --line: rgba(255, 255, 255, 0.10);
  --text: #e7e9ee;
  --muted: #9ca3af;
  --light-gray: #374151;
  --surface-rgb: 26, 29, 35;

  /* Aksen Industrial Teal / Blue (kontras optimal di dark mode) */
  --accent: #2dd4bf;
  --accent-2: #38bdf8;
  --accent-soft: rgba(45, 212, 191, 0.14);
  --accent-border: rgba(45, 212, 191, 0.32);
}
```

**Aturan pemakaian aksen**:
- Jaga dominasi monokrom editorial agar karya desain grafis Nurul yang penuh warna tetap menjadi *focal point* setelah di-upload.
- Pakai `--accent` / `--accent-2` secara elegan & terukur untuk: *section eyebrow/label*, badge `Current`, indikator aktif carousel/nav, highlight metrik kunci (`GPA 3.82`, `8.5% → <0.5%`, `IRR 26.02%`), hover state tombol/kartu, serta aksen garis pada timeline & judul `LET'S WORK TOGETHER`.

### B. Tipografi
Muat Google Fonts di `index.html`:
- **Display & Body**: `Inter` (`300;400;500;600;700;800;900`)
- **Label, Angka, Kode/Metrik & Eyebrow**: `JetBrains Mono` (`300;400;500`)
- **Aksen Signature Opsional**: `Great Vibes` (`400`)

### C. Latar & Komponen Khas Referensi
1. **Subtle Wavy SVG Line Background (`body::before`)**: pola garis gelombang kontur halus (opasitas rendah, berbeda untuk light & dark mode) yang menyerupai peta aliran proses/editorial seperti pada situs referensi.
2. **Floating Glassmorphic Navbar (`.nav-bar`) — DINAMIS**:
   - Fixed di atas tengah (`width: 90%`, `max-width: 1200px`, `border-radius` lembut, `backdrop-filter: blur(12px)`).
   - Saat scroll (`window.scrollY > 40`), aktifkan bayangan & blur lebih tegas (`.scrolled`).
   - Kiri: Logo kotak/bulat berinisial **`N`** + teks **`NURUL`**.
   - **Tengah (desktop) — DIGENERATE DINAMIS dari `content.sections`**:
     - Filter `s.visible && s.showInNavbar`, urutkan berdasarkan `s.order`, dan tampilkan `s.navLabel[language]`.
     - Sehingga saat urutan section digeser naik/turun atau disembunyikan di **`/edit-media`**, urutan tautan navbar dan section halaman utama **otomatis sinkron 100%**!
   - Kanan: **Language Toggle (`EN | ID`)**, **Theme Toggle (Light/Dark)**, dan CTA button **`Contact Me`** (di mobile masuk ke hamburger drawer rapi).
   - Pada halaman `/work`, menu tengah berubah menjadi `Engineering` (`#engineering`) & `Design` (`#design`) plus tautan kembali ke Home (`/`).
   - Halaman **`/edit-media`** **tidak** ditampilkan di navbar publik utama; akses melalui URL langsung `/edit-media` dan ikon kunci/pengaturan halus di bagian Footer.
3. **Hero Section (`#hero`)**:
   - Full viewport (`min-h-[600px]`, `100vh`).
   - Giant outlined marquee **`NURUL HIDAYAH`** (transparent fill + `-webkit-text-stroke: 1.5px var(--text)`), bergerak halus horizontal tanpa menyebabkan overflow halaman (`overflow: hidden`). Pada layar mobile tampilkan baris marquee tambahan seperti referensi.
   - **3 Concentric Circles** tipis di tengah belakang foto (aksen halus `--line` & `--accent-border`).
   - **Portrait Slot** Nurul di tengah menggunakan `SmartImage` (awalnya dummy placeholder elegan `Hero Portrait · 3:4`, bisa diganti foto cutout transparan/HD lewat `/edit-media`).
   - Sub-tagline elegan di bagian bawah (dinamis EN/ID).
   - Indikator **`Scroll Down`** dengan garis animasi di bagian bawah tengah.
4. **Animasi & Micro-Interactions**:
   - Scroll reveal `fade-up` (`opacity: 0 → 1`, `translateY(24px → 0)`) memakai `IntersectionObserver` (sekali tampil, hormati `prefers-reduced-motion`).
   - **Desktop Coverflow Carousel** di `#work` (kartu tengah skala `1`, samping `0.72` dengan offset dan opacity bertahap, klik kartu samping atau tombol prev/next untuk pindah, dukungan keyboard arrow).
   - **Mobile Swipeable Card Stack** untuk `#work` dan untuk `#organizations`.
   - **Draggable/Clickable Trait Card Stack** di `#about`.
   - **Lightbox/Modal halus** untuk Case Study proyek teknik dan galeri desain grafis (tutup dengan `Esc`, klik backdrop, atau tombol `X`).

---

## 4. Tech Stack, Routing, Database & Storage Gratis (Vercel + Neon + Vercel Blob)

### Stack Utama
- **Framework**: **Vite + React 18/19 + TypeScript**
- **Styling**: **Tailwind CSS** (v3 atau v4 yang stabil dengan `vite`) + custom CSS variables di `src/index.css`
- **Routing**: **React Router DOM** (`/` halaman utama modular, `/work` arsip `#engineering` & `#design`, `/edit-media` CMS modular terproteksi)
- **Icons**: **Lucide React**
- **Deployment**: **Vercel** (Static SPA + Serverless Functions `/api/*`)
- **Database Dinamis**: **Neon Postgres (Free Tier)** via `@neondatabase/serverless`
- **Media Storage Upload**: **Vercel Blob (Hobby Free Tier — 1 GB CDN gratis)** via `@vercel/blob` (plus dukungan paste URL eksternal / file lokal `public/`)

### Struktur Folder Proyek yang Direkomendasikan
```text
├── api/
│   ├── _lib/
│   │   ├── auth.ts           # Helper HMAC-SHA256 cookie verification
│   │   └── db.ts             # Helper koneksi Neon Postgres + env check
│   ├── auth.ts               # GET/POST /api/auth (session check, login, logout)
│   ├── content.ts            # GET /api/content (publik) & PUT /api/content (admin)
│   ├── media.ts              # GET/POST/DELETE /api/media (Vercel Blob + DB metadata, admin untuk POST/DELETE)
│   ├── contact.ts            # POST (publik + honeypot) & GET/PATCH (admin inbox)
│   └── appreciate.ts         # (Opsional) counter apresiasi anonim
├── db/
│   └── schema.sql            # DDL: portfolio_content, media_assets, contact_messages, portfolio_stats
├── public/
│   └── docs/
│       ├── CV_Nurul_Hidayah.pdf
│       └── Portofolio_Lengkap_Nurul_Hidayah.pdf
├── src/
│   ├── types/
│   │   └── portfolio.ts      # SectionId, SectionConfig, PortfolioContent, MediaAsset, LocalizedText
│   ├── data/
│   │   └── defaultContent.ts # Seed lengkap EN/ID terverifikasi dari CV & PDF (semua foto src: "")
│   ├── context/
│   │   ├── ThemeContext.tsx
│   │   ├── LanguageContext.tsx
│   │   └── ContentContext.tsx # Fetch /api/content + localStorage draft/fallback
│   ├── i18n/
│   │   ├── en.ts             # Kamus UI statis EN
│   │   └── id.ts             # Kamus UI statis ID
│   ├── components/
│   │   ├── SmartImage.tsx    # Render gambar asli ATAU dummy placeholder editorial
│   │   ├── SectionRenderer.tsx # Render section dinamis sesuai order & visible
│   │   ├── Navbar.tsx        # Menu dinamis dari content.sections
│   │   ├── Hero.tsx
│   │   ├── WorkGallery.tsx
│   │   ├── Capabilities.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Organizations.tsx
│   │   ├── Trainings.tsx
│   │   ├── Awards.tsx
│   │   ├── Contact.tsx
│   │   ├── ContactModal.tsx
│   │   ├── CaseStudyModal.tsx
│   │   ├── Lightbox.tsx
│   │   ├── Footer.tsx
│   │   ├── ScrollReveal.tsx
│   │   └── admin/            # Komponen modular khusus /edit-media
│   │       ├── AdminLogin.tsx
│   │       ├── LayoutTab.tsx
│   │       ├── ContentTab.tsx
│   │       ├── MediaTab.tsx
│   │       └── InboxBackupTab.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── WorkArchivePage.tsx
│   │   └── EditMediaPage.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js (atau konfigurasi CSS v4)
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

### Schema Database (`db/schema.sql`) — Neon Postgres Free Tier
```sql
CREATE TABLE IF NOT EXISTS portfolio_content (
  id TEXT PRIMARY KEY DEFAULT 'main',
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS media_assets (
  id SERIAL PRIMARY KEY,
  url TEXT NOT NULL,
  blob_pathname TEXT,
  filename VARCHAR(255) NOT NULL,
  mime_type VARCHAR(100),
  size_bytes INTEGER,
  category VARCHAR(64) DEFAULT 'general',
  alt_en TEXT DEFAULT '',
  alt_id TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  subject VARCHAR(200),
  message TEXT NOT NULL,
  language VARCHAR(8) DEFAULT 'en',
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS portfolio_stats (
  key VARCHAR(64) PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO portfolio_stats (key, count)
VALUES ('appreciations', 0)
ON CONFLICT (key) DO NOTHING;
```

### Environment Variables (`.env.example`)
```env
# Neon Postgres (Free Tier)
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require"

# Vercel Blob (Hobby Free Tier - 1 GB CDN gratis untuk upload foto/PDF dari /edit-media)
BLOB_READ_WRITE_TOKEN="vercel_blob_rw_xxxxxxxxx"

# Proteksi login halaman /edit-media
ADMIN_PASSWORD="ganti-dengan-passcode-kuat"
ADMIN_SESSION_SECRET="ganti-dengan-string-acak-minimal-32-karakter"
```

### Konfigurasi `vercel.json`
Pastikan route `/api/*` tetap menuju Serverless Functions, aset statis tidak terganggu, dan hard-refresh di `/work` maupun `/edit-media` tidak menghasilkan 404:
```json
{
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api/$1" },
    { "source": "/((?!api/|assets/|docs/|images/).*)", "destination": "/index.html" }
  ]
}
```
*(Pastikan tidak ada secret `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`, `ADMIN_PASSWORD`, atau `ADMIN_SESSION_SECRET` yang memakai prefix `VITE_` atau bocor ke bundle client `dist/`.)*

---

## 5. Strategi Media: **Full Dummy First** (Tanpa Ekstraksi PDF) + Komponen `SmartImage`

1. **Jangan mengekstrak gambar raster dari `Portofolio lengkap_compressed.pdf`** pada Sprint 1 — seluruh slot foto diinisialisasi sebagai **dummy placeholder editorial** agar user dapat langsung mereview struktur/layout dan menggantinya dengan foto HD asli melalui **`/edit-media`**.
2. **Salin hanya file PDF dokumen** ke `public/docs/` agar tombol *Download CV* dan *Full Portfolio PDF* langsung aktif (URL PDF ini juga dapat diperbarui lewat `/edit-media`):
   - `CV PT CP_Nurul Hidayah..pdf` → `public/docs/CV_Nurul_Hidayah.pdf`
   - `Portofolio lengkap_compressed.pdf` → `public/docs/Portofolio_Lengkap_Nurul_Hidayah.pdf`
3. **Buat komponen `SmartImage` (`src/components/SmartImage.tsx`)**:
   - Props utama: `src?: string`, `alt: string`, `placeholderLabel: string`, `aspectRatio?: string` (contoh: `'3/4'`, `'16/10'`, `'4/3'`, `'1/1'`), `className?: string`, `imgClassName?: string`, `fit?: 'cover' | 'contain'`.
   - Jika `src` terisi & berhasil dimuat → render `<img>` normal (`loading="lazy"`, animasi fade-in halus).
   - Jika `src` kosong (`""`) atau terjadi error muat → render **dummy placeholder bersih** selaras palet Monochrome + Industrial Teal/Blue (adaptif Light & Dark mode), menampilkan:
     - Grid/pola garis tipis halus editorial.
     - Ikon kamera/image dari Lucide.
     - Nama slot (mis. `Hero Portrait`, `Pertamina HCU`, `BKKMTKI Photo 1`).
     - Rasio rekomendasi (mis. `3:4`, `16:10`, `4:3`).
     - *(Opsional hanya saat preview lokal)* label mini *"Replace via /edit-media"*.
4. **Proyek Lean Six Sigma DFT (`03`)**: selain slot foto dummy yang bisa diganti di `/edit-media`, sediakan opsi visual **diagram SVG ringkas DMAIC (`8.5% → <0.5%`, variation `-60%`, Cpk trend)** berpalet Industrial Teal/Blue di dalam `CaseStudyModal`.

---

## 6. Arsitektur Modular & Halaman Khusus `/edit-media`

### A. Skema Tipe Modular (`src/types/portfolio.ts`)
```ts
export type LocalizedText = { en: string; id: string };

export type SectionId =
  | 'hero'
  | 'work'
  | 'what-i-can-do'
  | 'about'
  | 'experience'
  | 'organizations'
  | 'trainings'
  | 'awards'
  | 'contact';

export interface SectionConfig {
  id: SectionId;
  order: number;
  visible: boolean;
  showInNavbar: boolean;
  navLabel: LocalizedText;
}

export interface MediaSlot {
  src: string;                 // "" saat dummy, berisi URL Blob/eksternal saat sudah diganti
  alt: LocalizedText;
  placeholderLabel: string;
  aspectRatio: string;         // mis. "3/4", "16/10", "4/3", "1/1"
}
```
Seluruh entitas data di `PortfolioContent` (`sections`, `profile`, `hero`, `about`, `capabilities`, `projects`, `designWorks`, `experiences`, `organizations`, `trainings`, `awards`, `contact`, `updatedAt?`) memakai tipe `LocalizedText` untuk teks bilingual dan `MediaSlot` untuk gambar.

### B. `ContentContext` & `SectionRenderer`
- **`ContentContext.tsx`**:
  - Saat aplikasi dibuka, fetch `GET /api/content`.
  - Jika berhasil & mengembalikan data valid → pakai data live dari **Neon Postgres**.
  - Jika offline / `DATABASE_URL` belum di-set (dev lokal) → otomatis fallback ke draft `localStorage` (bila ada), atau seed `defaultContent.ts`.
  - Ekspos fungsi `updateContent`, `saveContent`, `resetToDefault`, `isLocalPreview`, dan `isSaving`.
- **`SectionRenderer.tsx`**:
  - Memetakan `SectionId` → komponen React terkait (`hero` → `<Hero />`, `work` → `<WorkGallery />`, dst.).
  - Me-render `content.sections.filter((s) => s.visible).sort((a, b) => a.order - b.order)` sehingga urutan section berubah instan mengikuti konfigurasi di `/edit-media`.

### C. Fitur Lengkap Halaman **`/edit-media`** (Dilindungi Passcode)
1. **Autentikasi Server-Side (`/api/auth`)**:
   - Form login passcode di `/edit-media`.
   - `POST /api/auth` (`action: 'login'`) mencocokkan passcode terhadap `process.env.ADMIN_PASSWORD` (gunakan `crypto.timingSafeEqual`), lalu menerbitkan cookie `HttpOnly; SameSite=Lax; Path=/` (tambahkan `Secure` di production) yang ditandatangani **HMAC-SHA256** menggunakan `process.env.ADMIN_SESSION_SECRET`.
   - `POST /api/auth` (`action: 'logout'`) menghapus cookie; `GET /api/auth` mengembalikan `{ authenticated, mode }`.
   - Semua endpoint tulis (`PUT /api/content`, `POST /api/media`, `DELETE /api/media`, `GET /api/contact`, `PATCH /api/contact`) **wajib** memverifikasi cookie sesi valid.
   - **Graceful Local Preview Mode**: jika `DATABASE_URL` atau `ADMIN_PASSWORD` belum diisi saat development lokal, tampilkan banner jelas **`Local Preview Mode`** dan simpan perubahan `/edit-media` ke `localStorage` agar seluruh fitur CMS bisa langsung dicoba tanpa terblokir.

2. **4 Tab Terorganisir di `/edit-media`**:
   - **Tab 1 — `Layout & Navbar`**:
     - Daftar semua section (`hero`, `work`, `what-i-can-do`, `about`, `experience`, `organizations`, `trainings`, `awards`, `contact`).
     - Tombol **Naik / Turun** (plus dukungan drag-and-drop bila praktis & bebas bug di mobile/desktop).
     - Toggle **`Visible`** (tampilkan/sembunyikan section di halaman utama).
     - Toggle **`Show in Navbar`** (tampilkan/sembunyikan tautan section di navbar).
     - Edit **`navLabel` EN & ID**.
     - Live preview hint + tombol **`Save Changes`**.
   - **Tab 2 — `Content Editor (CRUD EN/ID)`**:
     - Pilih koleksi: *Profile & PDFs*, *Hero*, *About & Stats & Trait Cards*, *Capabilities & Tools*, *Engineering Projects (+ metrik & modal)*, *Graphic Design Works*, *Experiences*, *Organizations (+ array multi-foto stack)*, *Trainings*, *Awards*, *Contact*.
     - Operasi **Tambah item baru**, **Edit**, **Hapus** (dengan konfirmasi), dan **Geser urutan item Naik/Turun**.
     - Switch sub-tab **EN / ID** yang rapi di tiap form.
     - Tombol **`Assign Media`** di setiap field gambar/PDF yang membuka picker dari Media Library.
   - **Tab 3 — `Media Library & Uploader`**:
     - Upload foto (`JPG`, `PNG`, `WebP`, saran kompres < 4 MB) atau dokumen `PDF` langsung ke **Vercel Blob (Free Tier)** lewat `POST /api/media` + catat metadata ke tabel `media_assets`.
     - Atau **Tambah via URL eksternal** (mis. link gambar publik).
     - Validasi tipe file & ukuran di client maupun server.
     - Grid library dengan preview, kategori, nama file, tombol **Salin URL**, **Assign ke Slot** (Hero, About, Project cover, Org photo stack, Design work, Award collage, CV PDF, Portfolio PDF), dan **Hapus** media yang tidak dipakai (sekalian hapus dari Vercel Blob bila memiliki `blob_pathname`).
     - Fallback lokal: jika `BLOB_READ_WRITE_TOKEN` belum di-set saat dev lokal, tampilkan peringatan bahwa upload preview sementara memakai Data URL / lokal (dan jangan simpan file sangat besar ke `localStorage` agar tidak kena quota limit).
   - **Tab 4 — `Inbox & Backup`**:
     - Tabel **Contact Inbox** dari tabel `contact_messages` (tampilkan pengirim, email, subjek, pesan, bahasa, waktu, tombol **`Mark as Read / Unread`**).
     - **`Export JSON`**: unduh backup seluruh konfigurasi `PortfolioContent`.
     - **`Import JSON`**: unggah & validasi file JSON backup sebelum menimpa state.
     - **`Reset to Default CV Seed`**: kembalikan ke `defaultContent.ts` (dengan dialog konfirmasi ganda).

---

## 7. Sistem Bilingual (EN / ID)

1. `src/context/LanguageContext.tsx` menyimpan state `'en' | 'id'` di `localStorage` (default: `'en'`, sinkron ke `<html lang="en|id">`).
2. `src/i18n/en.ts` dan `src/i18n/id.ts` menampung seluruh **label UI statis** (tombol, placeholder form, pesan validasi, modal labels, toast, status loading/error, footer, aria-labels).
3. Seluruh **data konten portofolio** menggunakan field `{ en, id }` di `defaultContent.ts` / Neon Postgres sehingga dapat diedit langsung lewat `/edit-media`.
4. Tombol toggle **`EN | ID`** ditempatkan di desktop navbar dan mobile drawer.
5. **Nol string tercampur** (kecuali nama resmi instansi, judul karya/poster asli, dan istilah baku teknik kimia seperti *P&ID*, *PFD*, *DMAIC*, *NPSHa*, *TDH*, *ASTM D86*, *TBP*, *Cpk*, *Gage R&R*).

---

## 8. Spesifikasi Data Seed Terverifikasi (`src/data/defaultContent.ts`)

> Seluruh typo dari PDF sumber sudah dibersihkan:
> - **PT Trans-Pacific Petrochemical Indotama (TPPI)**, **Tuban, East Java**
> - **Internship Experience**
> - **Intermediate | TOEFL: 580**
> - **Semua `MediaSlot.src` diinisialisasi `""` (dummy placeholder)** dengan `placeholderLabel` & `aspectRatio` jelas.

### A. Identitas & Kontak
- **Nama Lengkap**: Nurul Hidayah
- **Brand Navbar**: Logo **`N`** + **`NURUL`**
- **Lokasi**: Semarang, Central Java, Indonesia
- **Email**: `nurulhidayah21123@gmail.com` (`mailto:nurulhidayah21123@gmail.com`)
- **LinkedIn**: `https://www.linkedin.com/in/hidayah-nurul` (`linkedin.com/in/hidayah-nurul`)
- **WhatsApp / Telepon**: `+62 858-6111-7288` (`https://wa.me/6285861117288`)
- **PDF Default**: `/docs/CV_Nurul_Hidayah.pdf` & `/docs/Portofolio_Lengkap_Nurul_Hidayah.pdf`
- **Tagline Hero**:
  - EN: *Chemical Engineer • Process Analyst • Visual Communicator*
  - ID: *Sarjana Teknik Kimia • Analis Proses • Komunikator Visual*
- **Statistik Card About (3)**: `GPA 3.82/4.00` | `AWARDS 9` | `UNDIP 2026`
- **Bahasa**: Indonesian (Native), English (Intermediate | TOEFL: 580)
- **Pendidikan**:
  - **Diponegoro University** — Bachelor of Chemical Engineering (`2022 – 2026`), GPA `3.82/4.00`, Semarang, Central Java
  - **SMA Negeri 1 Pati** — Natural Science (`2019 – 2022`), Grade `91.78/100.00`

### B. Ringkasan Profil (`#about`)
- **Judul Section**:
  - EN: **`Process Analyst. Visual Communicator.`**
  - ID: **`Analis Proses. Komunikator Visual.`**
- **Bio EN**:
  > Chemical Engineering graduate from Diponegoro University (GPA 3.82/4.00) with hands-on exposure to process engineering, refinery planning, supply chain, Lean Six Sigma quality improvement, laboratory research, plant design, and graphic design. Experienced through industrial internships at PT Kilang Pertamina Internasional RU II Dumai and PT Trans-Pacific Petrochemical Indotama (TPPI), current production administration at PT COX Furniture, and visual communication projects translating complex technical insights into clear presentations, posters, infographics, and digital assets. Fluent in Indonesian and proficient in English (TOEFL: 580).
- **Bio ID**:
  > Lulusan S1 Teknik Kimia Universitas Diponegoro (IPK 3.82/4.00) dengan pengalaman di bidang rekayasa proses, perencanaan kilang, rantai pasok, peningkatan kualitas Lean Six Sigma, riset laboratorium, prarancangan pabrik, serta desain grafis. Berpengalaman melalui magang industri di PT Kilang Pertamina Internasional RU II Dumai dan PT Trans-Pacific Petrochemical Indotama (TPPI), administrasi produksi di PT COX Furniture, serta berbagai proyek komunikasi visual yang mengubah materi teknis kompleks menjadi presentasi, poster, infografis, dan aset digital yang mudah dipahami.
- **Strip `CURRENTLY` / `SAAT INI` (3)**:
  1. **Working / Bekerja**: Production Administration Staff at PT COX Furniture
  2. **Focusing / Fokus**: Chemical Compliance, Process Documentation & Continuous Improvement
  3. **Creating / Berkarya**: Educational Technical Visuals at CELC
- **Trait Card Stack (4)**: `Detail-Oriented` / `Teliti`, `Analytical Thinker` / `Analitis`, `Visual Storyteller` / `Komunikator Visual`, `Continuous Improver` / `Berorientasi Perbaikan`

### C. Capabilities & Tools (`#what-i-can-do`)
- **Engineering & Data Analysis**: `Aspen HYSYS`, `Minitab`, `Microsoft Excel`, `Scilab`, `ALOHA`, `MARPLOT`, `Microsoft Visio`
- **Visual Design & Productivity**: `Canva`, `Figma`, `CapCut`, `Microsoft PowerPoint`, `Microsoft Word`
- **2 Bento Cards**:
  - **`01` — Process Engineering & Quality Analysis**: `Process & Quality Evaluation`, `P&ID & PFD Interpretation`, `Material & Energy Balance`, `Hydraulic & Pump Sizing`, `Lean Six Sigma (DMAIC)`, `SPC / Gage R&R / Cpk`, `Plant Design`, `Technical & Production Reporting`
  - **`02` — Graphic Design & Technical Visual Communication**: `Corporate Presentation Decks`, `Scientific Posters & Infographics`, `Social Media Campaigns`, `Brand & Event Assets`, `Visual Data Storytelling`, `Canva`, `Figma`, `CapCut`, `PowerPoint`

### D. Professional Experience (`#experience` — 5 Item)
1. **PT COX Furniture** — *Production Administration Staff* | `Oct 2026 – Present` | `Current` | Jepara, Central Java
2. **Chemical Engineering Learning Centre (CELC)** — *Social Media & Creative Specialist (Freelance)* | `May 2024 – Present` | `Current` | Remote / Indonesia (`50+` posts, `+1.1k` profile activity, `+9.5K` views)
3. **PT Instech Solusi Nusantara** — *Graphic Design & Presentation Designer (Freelance)* | `Apr 2026 – Sep 2026` | `Completed` | Remote / Indonesia (*INSTECH SERIES — Zero Industrial Solid Waste* / BSF bioconversion)
4. **PT Trans-Pacific Petrochemical Indotama (TPPI)** — *Refinery Planning & Supply Chain Intern* | `Jan 2026 – Feb 2026` | `Completed` | Tuban, East Java
5. **PT Kilang Pertamina Internasional Refinery Unit II Dumai** — *Process Engineering Intern* | `Sep 2025` | `Completed` | Dumai, Riau

*(Sertakan seluruh bullet tanggung jawab dan skill pills sesuai CV PT CP_Nurul Hidayah..pdf.)*

### E. Engineering & Academic Projects (`#work` & `/work#engineering` — 6 Item + Highlight Visual `#7`)
| No | Judul Proyek | Institusi / Tahun | Ringkasan & Metrik Terverifikasi |
|---|---|---|---|
| `01` | **Evaluation of Hydraulic Calculations & Pump Sizing — UCO Injection System for HCU** | PT KPI RU II Dumai · Sep 2025 | Daytank DT-01/02 → HCU #211 tie-in (SAF). Flow `8.4 m³/h`, TDH `119.258 m`, NPSHa `8.748 m`, Friction Loss `3.3071 psia`, Equivalent Length `206.12 m`, Hydraulic Power `3.342 kW`, BHP `12.006 kW`, Motor `15 kW`. |
| `02` | **Condensate Feed Ratio Optimization for Unit 201 Prefractionation** | PT TPPI Tuban · Jan–Feb 2026 | 4 condensates (BRC `50%`, RU V `22%`, Tangguh `20%`, NWS `8%`), `12` blending scenarios, `98,000 BD`, ASTM D86 → TBP (Riazi). Optimum Density `0.758` (threshold `0.753–0.754`), Kerosene `3.3%`, Gas Oil `1.8%`, `4,978 BD/day`, `$224,384/day`. |
| `03` | **Reduction of Over/Under Dry Film Thickness (DFT) Reject Rate in Top Coat Painting Process** | Lean Six Sigma Green Belt — Anak Teknik Indonesia · 2026 | DMAIC, Gage R&R, SPC, Process Capability, Pareto, Fishbone, 5-Why, FMEA, hypothesis testing (Minitab). Root causes: paint viscosity & atomizing air pressure. Poka-Yoke interlock alarms, Control Plan, SOP revision. Variation **`~60%` reduction**, Cpk beyond target, reject rate **`8.5% → <0.5%`**. |
| `04` | **Acetanilide Plant Design — 12,000 Tons/Year** | Final Design Project, Undip · 2025–2026 | Liquid-phase acetylation of Aniline + Acetic Acid (CSTR, `1:2` ratio, `150°C`, `2.5 atm`, `99%` conversion, `99.76%` purity). PFD, P&ID, layout, utilities (`1,008,022 m³/day` cooling water, `38,865 m³/day` steam/BFW, `291.5 kW` electricity), economics: **`IRR 26.02%`**, **`ROI 29.64%`**, **`POT 5 yrs 2 mos`**, **`BEP 21.58%`**, **`SDP 10.03%`**. |
| `05` | **Quaternized Polysulfone-Based Anion Exchange Membrane Research** | Diponegoro University · 2024–2025 | Chloromethylation, TMA quaternization, `SiO₂` nano-silica reinforcement for fuel cells. FTIR, SEM, IEC, OH⁻ conductivity, water uptake, swelling, tensile testing. **Bronze Medal — PIMNAS 38 (2025)**. |
| `06` | **UV-Crosslinked PES/Gypsum Ultrafiltration Membrane Research** | Diponegoro University · 2023–2024 | 5 formulations via phase inversion for textile wastewater (Congo Red dye removal); 1% glutaraldehyde UV crosslinking across 4 filtration cycles. **Silver Medal — WSEEC (2023)** & PKM-RE Funded. |

### F. Graphic Design & Visual Communication Gallery (`/work#design` — "Beyond Engineering")
1. **`01` Social Media Campaigns & Educational Feeds**: CELC (`50+` posts, `+1.1k` profile activity, `+9.5K` views), BKKMTKI DIII (`20+` visuals/month), CREATION HMTK Undip, PT Instech Solusi Nusantara (BSF bioconversion & Instastory).
2. **`02` Scientific Infographic & Competition Posters**: PIMNAS 38 Bronze Medal Poster, BKKPII 1st Winner Poster (*Komitmen 2045*), 1st Winner Poster Design Competition (*Bangkitkan Potensi UMKM*), High-Fructose Syrup Coursework Poster, Pandan Laut PIMNAS Poster.
3. **`03` Corporate & Competition Presentation Decks**: PT Instech Solusi Nusantara (*INSTECH SERIES — Zero Industrial Solid Waste*), PIMNAS 38 (*QUATHEMICA*), ISOTERM / OKTAN 2026.
4. **`04` Event Branding, Outdoor MMT & Standing Banners**: CREATION 2023 Research Competition Banner, Tour de Semarang Banner, Bioconversion & UMKM Standing Banners.

### G. Organizations & Trainings (`#organizations` & `#trainings`)
**Organizational Leadership (4 kartu alternating + interactive stacked photo deck dummy slots)**:
1. **BKKMTKI DIII** — *Regional Leader of Publication & Documentation* (`Dec 2024 – May 2026`, **19** associations, **7-member** team)
2. **Forum Studi Teknik (FST), Diponegoro University** — *Sector Secretary of Creative Media* (`Nov 2023 – Nov 2024`) & *Staff of Creative Media* (`Mar – Nov 2023`, **20+** graphics/semester)
3. **CREATION 2023 (HMTK Chemical Engineering)** — *Vice Director of Marketing* (`May – Nov 2023`)
4. **HMTK Diponegoro University** — *Research & Technology Staff* (`Apr 2023 – Jul 2024`)

**Trainings & Certifications (5)**:
1. Lean Six Sigma Green Belt Training — Engineering Academy (Anak Teknik Indonesia) (`2026`)
2. Microsoft Excel Basic Specialization — MySkill (`2026`)
3. Microsoft Word Specialization — MySkill (`2026`)
4. Microsoft PowerPoint Specialization — MySkill (`2026`)
5. Aspen HYSYS Software Training — BKKMTKI & BKKPII (`2025`)

### H. Honors & Awards (`#awards` — 9 Item)
1. **Bronze Medal** – Poster & Presentation, PIMNAS 38 (`2025`)
2. **1st Winner** – Essay & Poster Competition, BKKPII (`2025`)
3. **PKM-AI Incentive Awardee** (`2024`)
4. **1st Winner** – Poster Design Competition (`2024`)
5. **BAZNAS Scholarship Awardee** (`2024`)
6. **Gold Medal** – International Innovation Competition, UiTM Kelantan (`2023`)
7. **Silver Medal** – World Science, Environment & Engineering Competition / WSEEC (`2023`)
8. **PKM-RE Research Funding Awardee** (`2023`)
9. **2nd Winner** – National Essay Competition (`2023`)

---

## 9. Rencana Kerja Terukur: Sprint 1, Sprint 2, Sprint 3A & Sprint 3B

> Checklist QA lengkap tersedia di [`SPRINT_PLAN_PORTOFOLIO_NURUL.md`](./SPRINT_PLAN_PORTOFOLIO_NURUL.md).

### Sprint 1 — Foundation, Arsitektur Modular, `SmartImage` Dummy, Design System, i18n, Navbar, Hero & Work Gallery
- Inisialisasi proyek Vite + React + TypeScript + Tailwind CSS + React Router DOM + Lucide React + `vercel.json`.
- Salin kedua PDF sumber ke `public/docs/` (**tanpa** ekstraksi gambar dari PDF).
- Bangun `src/types/portfolio.ts`, `src/data/defaultContent.ts` (semua `MediaSlot.src = ""`), `src/components/SmartImage.tsx`, `src/context/ThemeContext.tsx`, `src/context/LanguageContext.tsx`, `src/context/ContentContext.tsx` (sementara lokal/fallback), dan `src/components/SectionRenderer.tsx`.
- Implementasi CSS tokens (Monochrome + Industrial Teal/Blue), Google Fonts, `body::before` wavy SVG pattern, `Navbar` **dinamis** (membaca `content.sections`), `Hero`, `WorkGallery` (coverflow desktop + mobile stack), serta kerangka sementara `/work`, `/edit-media`, dan `Footer`.
- **CHECKPOINT**: `npx tsc --noEmit && npm run build` lulus → **BERHENTI & laporkan untuk review user**.

### Sprint 2 — Full Profile Sections (Modular) & `/work` Dual Archive
- Lengkapi seluruh section halaman utama yang dikendalikan `SectionRenderer` & `ContentContext`: `Capabilities`, `About` (+ Trait Card Stack + Download CV/Portfolio), `Experience` (5), `Organizations` (4 + stacked photo deck), `Trainings` (5), `Awards` (9 + collage dummy slot), dan `Contact` UI (`ContactModal` UI).
- Bangun halaman `/work` penuh: `#engineering` (6 baris bernomor + `CaseStudyModal` + SVG DMAIC visual untuk proyek DFT) & `#design` (*Beyond Engineering*: hero card + grid 4 kategori desain + filter + `Lightbox`).
- Pastikan seluruh teks UI & konten 100% EN/ID dan zero sisa istilah *web developer*.
- **CHECKPOINT**: `npx tsc --noEmit && npm run build` lulus → **BERHENTI & laporkan untuk review user**.

### Sprint 3A — Backend API & Persistence (Neon Postgres + Vercel Blob Free Tier)
- Buat `db/schema.sql`, `.env.example`, `api/_lib/auth.ts`, `api/_lib/db.ts`.
- Buat endpoint Serverless Functions: `api/auth.ts` (login/logout/session HMAC-SHA256 cookie), `api/content.ts` (`GET` publik, `PUT` admin), `api/media.ts` (`GET`, `POST` upload Vercel Blob / URL, `DELETE` admin), `api/contact.ts` (`POST` publik + honeypot, `GET/PATCH` admin), dan opsional `api/appreciate.ts`.
- Hubungkan `ContentContext` dan `ContactModal` ke `/api/content` & `/api/contact` dengan *graceful fallback* lokal saat `DATABASE_URL` / `BLOB_READ_WRITE_TOKEN` / `ADMIN_PASSWORD` belum tersedia.
- **CHECKPOINT**: `npx tsc --noEmit && npm run build` lulus → **BERHENTI & laporkan untuk review user**.

### Sprint 3B — Halaman `/edit-media` Modular CMS, SEO/A11y Polish & Vercel Ready
- Bangun halaman `/edit-media` terproteksi login passcode dengan 4 tab:
  1. `Layout & Navbar` (geser naik/turun section, toggle `Visible` & `Show in Navbar`, edit label EN/ID).
  2. `Content Editor (CRUD EN/ID)` (tambah/edit/hapus/geser urutan item di semua koleksi + edit PDF URL).
  3. `Media Library & Uploader` (upload Vercel Blob / tambah URL, assign 1-klik ke slot, hapus media).
  4. `Inbox & Backup` (baca pesan kontak + mark read, Export/Import JSON, Reset ke default CV).
- Tambahkan SEO/OpenGraph metadata, favicon SVG **`N`**, `prefers-reduced-motion`, audit A11y & responsivitas (`390px`, `768px`, `1280px`, `1440px`), serta `README.md` panduan setup Neon Postgres Free Tier + Vercel Blob Free Tier + deploy Vercel.
- **CHECKPOINT AKHIR**: `npx tsc --noEmit && npm run build` lulus → laporkan hasil final & Go-Live Checklist.
