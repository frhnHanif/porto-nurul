# SPRINT PLAN & QA CHECKLIST — WEBSITE PORTOFOLIO NURUL HIDAYAH (MODULAR + `/edit-media`)

> **Tujuan**: Menjaga pengerjaan bersama Antigravity (`agy`) tetap terukur, mudah direview per checkpoint, dan minim bug sebelum lanjut ke tahap berikutnya.  
> **Pendekatan Media**: **Full Dummy First** (`SmartImage` placeholder editorial) + halaman CMS khusus **`/edit-media`** (geser urutan navbar & section, tambah/kurangi/edit konten EN & ID, upload/assign foto & PDF).  
> **Stack & Storage Gratis**: Vite + React + TypeScript + Tailwind CSS + React Router DOM + Vercel + **Neon Postgres (Free Tier)** + **Vercel Blob (Hobby Free Tier — 1 GB CDN gratis)**.  
> **Referensi Utama**: [`PROMPT_AGY_PORTOFOLIO_NURUL.md`](./PROMPT_AGY_PORTOFOLIO_NURUL.md)

---

## Ringkasan Roadmap (Sprint 1, 2, 3A, 3B)

| Checkpoint | Fokus Utama | Deliverable Utama | Fokus Risiko & Pencegahan Bug | Gerbang Review |
|------------|-------------|-------------------|-------------------------------|----------------|
| **Sprint 1** | Foundation, Skema Modular, `SmartImage` Dummy, Design System, i18n, Navbar Dinamis, Hero & Work Gallery | Project Vite+React+TW, `portfolio.ts`, `defaultContent.ts`, `ContentContext`, `SectionRenderer`, `SmartImage`, Light/Dark + EN/ID, Navbar dinamis, Hero, Work Gallery, PDF di `public/docs/` | Overflow horizontal marquee hero, flicker dark mode, navbar tidak sinkron dengan `sections`, placeholder dummy jelek/gepeng | Wajib review & approve sebelum Sprint 2 |
| **Sprint 2** | Seluruh Section Profil Modular & Arsip `/work` (`#engineering` & `#design`) | Capabilities, About + Trait Stack, Experience (5), Organizations (4) + Photo Deck, Trainings (5), Awards (9), Contact UI, `/work` + CaseStudyModal (+ SVG DMAIC) + Lightbox | Salah fakta/angka vs CV, sisa istilah web dev, terjemahan EN/ID tidak lengkap, modal/lightbox tidak tertutup dengan `Esc` | Wajib review & approve sebelum Sprint 3A |
| **Sprint 3A** | Backend API, Auth & Persistence (Neon Postgres + Vercel Blob Free Tier) | `db/schema.sql`, `.env.example`, `api/auth.ts`, `api/content.ts`, `api/media.ts`, `api/contact.ts`, integrasi `ContentContext` & `ContactModal` + fallback lokal | Kebocoran secret env ke bundle `dist/`, endpoint tulis tidak terproteksi cookie, crash saat `DATABASE_URL` / `BLOB_READ_WRITE_TOKEN` kosong di lokal | Wajib review & approve sebelum Sprint 3B |
| **Sprint 3B** | Halaman `/edit-media` Modular CMS, SEO/A11y Polish & Vercel Ready | Login `/edit-media`, 4 Tab CMS (`Layout & Navbar`, `Content CRUD`, `Media Library & Uploader`, `Inbox & Backup`), OpenGraph, favicon `N`, `README.md` deploy | Order navbar gagal update saat section digeser, data JSON rusak saat edit/import, quota `localStorage` penuh saat uji lokal, 404 saat refresh `/work` atau `/edit-media` | Final QA & Go-Live Checklist |

---

## Sprint 1 — Foundation, Skema Modular, `SmartImage` Dummy, Design System, i18n, Navbar, Hero & Work Gallery

### Tujuan & Scope
1. Inisialisasi proyek **Vite + React + TypeScript + Tailwind CSS** beserta `react-router-dom`, `lucide-react`, dan `vercel.json`.
2. Salin 2 file PDF sumber ke `public/docs/` (`CV_Nurul_Hidayah.pdf` & `Portofolio_Lengkap_Nurul_Hidayah.pdf`) — **tidak mengekstrak gambar dari PDF**.
3. Bangun fondasi arsitektur modular sejak hari pertama:
   - `src/types/portfolio.ts` (`SectionId`, `SectionConfig`, `MediaSlot`, `LocalizedText`, `PortfolioContent`).
   - `src/data/defaultContent.ts` (seluruh teks terverifikasi EN/ID; semua foto `src: ""` dengan `placeholderLabel` & `aspectRatio`).
   - `src/components/SmartImage.tsx` (render gambar asli jika `src` valid, atau dummy placeholder editorial yang rapi).
   - `src/context/ContentContext.tsx` (local/fallback terlebih dahulu; siap dihubungkan ke `/api/content` di Sprint 3A).
   - `src/components/SectionRenderer.tsx` (render section dinamis berdasar `order` & `visible`).
4. Setup CSS design tokens (`Monochrome + Industrial Teal/Blue`), Google Fonts (`Inter`, `JetBrains Mono`, `Great Vibes`), `body::before` wavy SVG pattern, `ThemeContext`, dan `LanguageContext`.
5. Implementasi `Navbar` **dinamis** (membaca `content.sections`), `Hero` (marquee `NURUL HIDAYAH`, concentric circles, `SmartImage` dummy `3:4`), `WorkGallery` (coverflow desktop + mobile stack), dan placeholder `/work`, `/edit-media`, serta `Footer`.

### Checklist Review & Pencegahan Bug (Sprint 1)
- [ ] `npx tsc --noEmit` dan `npm run build` lulus tanpa error.
- [ ] Tidak ada error di Browser Console atau 404 pada `public/docs/*.pdf`.
- [ ] Semua slot foto tampil rapi sebagai **dummy placeholder editorial** (`SmartImage`) bertema Monochrome + Industrial Teal/Blue dengan label slot & rasio yang jelas.
- [ ] Marquee `NURUL HIDAYAH` bergerak mulus tanpa scrollbar horizontal di desktop (`1440px`) maupun mobile (`390px`).
- [ ] Menu **Navbar** di-generate otomatis dari `content.sections` (bukan array hardcoded).
- [ ] Tombol **Light/Dark** dan **EN / ID** berfungsi & tersimpan di `localStorage` saat di-refresh.
- [ ] Carousel `#work` dapat dinavigasi dengan klik kartu samping, tombol panah, dan keyboard (desktop) serta swipe/tap (mobile).
- [ ] Akses `/work` dan `/edit-media` menampilkan halaman kerangka tanpa crash.

### Template Prompt Persetujuan ke Sprint 2
```text
Sprint 1 sudah saya review dan disetujui.
[Opsional - tuliskan revisi kecil jika ada.]
Sekarang lanjutkan eksekusi **Sprint 2** sesuai PROMPT_AGY_PORTOFOLIO_NURUL.md dan SPRINT_PLAN_PORTOFOLIO_NURUL.md. Setelah selesai dan build lulus, BERHENTI dan laporkan hasilnya untuk saya review.
```

---

## Sprint 2 — Full Profile Sections (Modular) & `/work` Dual Archive

### Tujuan & Scope
1. Melengkapi seluruh section halaman utama yang terhubung ke `ContentContext` + `SectionRenderer` + `SmartImage`:
   - `Capabilities` (`#what-i-can-do`): 2 grup tool icons + 2 Bento Cards (`01 Process Engineering & Quality Analysis`, `02 Graphic Design & Technical Visual Communication`).
   - `About` (`#about`): foto dummy formal, verified badge, 3 stats (`GPA 3.82/4.00`, `AWARDS 9`, `UNDIP 2026`), bio EN/ID + `TOEFL: 580`, tombol Download CV & Portfolio PDF, strip `CURRENTLY`, dan interactive draggable **Trait Card Stack**.
   - `Experience` (`#experience`): vertical timeline 5 item (`PT COX Furniture`, `CELC`, `PT Instech Solusi Nusantara`, `PT TPPI Tuban`, `PT KPI RU II Dumai`) dengan badge `Current`/`Completed`.
   - `Organizations` (`#organizations`): 4 kartu alternating (`BKKMTKI DIII`, `FST Undip`, `CREATION 2023`, `HMTK Undip`) dengan interactive stacked photo deck (dummy slots siap diisi banyak foto).
   - `Trainings` (`#trainings`): 5 pelatihan/sertifikasi (`Lean Six Sigma Green Belt`, `Excel`, `Word`, `PowerPoint`, `Aspen HYSYS`).
   - `Awards` (`#awards`): kolase dummy slot + daftar **9 penghargaan (2023–2025)**.
   - `Contact` (`#contact`) + `ContactModal` UI (terhubung ke API di Sprint 3A).
2. Membangun halaman `/work` penuh:
   - **`#engineering`**: 6 baris proyek bernomor (`01`–`06`) + **`CaseStudyModal`** (ringkasan, ruang lingkup, metrik kuantitatif terverifikasi, tools, dummy slot + diagram SVG kustom DMAIC untuk proyek DFT).
   - **`#design` ("Beyond Engineering")**: hero card + grid 4 kategori desain (`Social Media`, `Posters`, `Presentations`, `Banners`), filter kategori, dan **`Lightbox`**.
3. Melengkapi seluruh terjemahan `src/i18n/en.ts` dan `src/i18n/id.ts`.

### Checklist Review & Pencegahan Bug (Sprint 2)
- [ ] `npx tsc --noEmit` dan `npm run build` lulus bersih.
- [ ] **Akurasi fakta 100%** sesuai CV & PDF Portofolio:
  - Nama instansi benar: `PT Trans-Pacific Petrochemical Indotama (TPPI)`, `Tuban, East Java`.
  - Tidak ada typo sumber lama (`Trans-Pasific`, `Tiuban`, `Intership`, `Intermediet`).
  - Angka kunci tepat: `GPA 3.82/4.00`, `TOEFL: 580`, `NPSHa 8.748 m`, `TDH 119.258 m`, `98,000 BD`, `$224,384/day`, `8.5% → <0.5%`, `12,000 tons/year`, `IRR 26.02%`, `50+` konten CELC, `+9.5K` views, `19` himpunan BKKMTKI, `9` penghargaan.
- [ ] **Zero sisa web developer**: tidak ada kata `BSIT`, `PHP`, `MySQL`, `CodeIgniter`, `Django`, `Flask`, `GitHub`, `Hackathon`, `RFID`, atau `Get me a coffee` di UI publik.
- [ ] Tombol `Download CV` dan `Full Portfolio PDF` mengunduh/membuka PDF dari `public/docs/` dengan benar.
- [ ] Semua komponen halaman utama membaca data dari `ContentContext` (tidak ada data konten hardcoded di JSX).
- [ ] `CaseStudyModal` (`#engineering`) & `Lightbox` (`#design`) bisa dibuka dan ditutup lewat tombol `X`, klik backdrop, serta `Esc`.
- [ ] Switch **EN / ID** bersih tanpa string campuran atau key mentah (`t.xxx`).

### Template Prompt Persetujuan ke Sprint 3A
```text
Sprint 2 sudah saya review dan disetujui.
[Opsional - tuliskan revisi kecil jika ada.]
Sekarang lanjutkan eksekusi **Sprint 3A** (Backend API Serverless, Auth Passcode, Neon Postgres Schema & Vercel Blob Integration + local fallback) sesuai PROMPT_AGY_PORTOFOLIO_NURUL.md dan SPRINT_PLAN_PORTOFOLIO_NURUL.md. Setelah selesai dan build lulus, BERHENTI dan laporkan hasilnya untuk saya review.
```

---

## Sprint 3A — Backend API, Auth & Persistence (Neon Postgres + Vercel Blob Free Tier)

### Tujuan & Scope
1. Buat `db/schema.sql` (`portfolio_content`, `media_assets`, `contact_messages`, `portfolio_stats`) dan `.env.example` (`DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`).
2. Buat helper `api/_lib/auth.ts` (HMAC-SHA256 signed `HttpOnly` session cookie + `timingSafeEqual`) & `api/_lib/db.ts` (`@neondatabase/serverless`).
3. Implementasi Serverless Functions:
   - `api/auth.ts` (`GET` session status, `POST` login/logout).
   - `api/content.ts` (`GET` publik, `PUT` admin only).
   - `api/media.ts` (`GET` list media, `POST` upload ke **Vercel Blob** atau tambah URL eksternal, `DELETE` hapus DB + Blob — `POST`/`DELETE` admin only).
   - `api/contact.ts` (`POST` publik + validasi + honeypot, `GET`/`PATCH` inbox admin only).
   - *(Opsional)* `api/appreciate.ts`.
4. Hubungkan `ContentContext.tsx` ke `GET /api/content` & `PUT /api/content`, serta `ContactModal.tsx` ke `POST /api/contact`, lengkap dengan *graceful fallback* `localStorage`/demo saat env var belum tersedia di lokal.

### Checklist Review & Pencegahan Bug (Sprint 3A)
- [ ] `npx tsc --noEmit` dan `npm run build` lulus tanpa error.
- [ ] Tidak ada env rahasia (`DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`) yang memakai prefix `VITE_` atau muncul di hasil build `dist/`.
- [ ] Endpoint tulis (`PUT /api/content`, `POST/DELETE /api/media`, `GET/PATCH /api/contact`) mengembalikan `401 Unauthorized` jika dipanggil tanpa cookie sesi admin valid.
- [ ] Honeypot field pada `POST /api/contact` menolak bot spam secara diam-diam tanpa error ke bot.
- [ ] Mode fallback lokal berjalan mulus tanpa crash saat `DATABASE_URL` belum dikonfigurasi.

### Template Prompt Persetujuan ke Sprint 3B
```text
Sprint 3A sudah saya review dan disetujui.
[Opsional - tuliskan revisi kecil jika ada.]
Sekarang lanjutkan eksekusi **Sprint 3B** (Halaman `/edit-media` Modular CMS lengkap dengan 4 tab, SEO/A11y Polish, dan README panduan setup Vercel + Neon + Vercel Blob). Setelah selesai dan build lulus, BERHENTI dan laporkan hasilnya lengkap dengan panduan deploy.
```

---

## Sprint 3B — Halaman `/edit-media` Modular CMS, SEO/A11y Polish & Vercel Ready

### Tujuan & Scope
1. Implementasi halaman **`/edit-media`** (dilindungi login passcode) dengan 4 tab modular:
   - **Tab 1 — `Layout & Navbar`**: geser urutan section naik/turun (plus opsional drag-and-drop), toggle `Visible`, toggle `Show in Navbar`, edit label navbar EN & ID, tombol `Save Changes`.
   - **Tab 2 — `Content Editor (CRUD EN/ID)`**: tambah, edit, hapus, dan geser urutan item untuk semua koleksi (`Profile & PDFs`, `Hero`, `About & Stats & Traits`, `Capabilities & Tools`, `Engineering Projects`, `Design Works`, `Experiences`, `Organizations + multi-photo stack`, `Trainings`, `Awards`, `Contact`), plus picker **`Assign Media`**.
   - **Tab 3 — `Media Library & Uploader`**: upload gambar/PDF ke Vercel Blob Free Tier atau tambah via URL eksternal, validasi ukuran/format, salin URL, assign 1-klik ke slot mana pun, hapus media tak terpakai.
   - **Tab 4 — `Inbox & Backup`**: baca pesan masuk dari `contact_messages` (mark read/unread), **`Export JSON`**, **`Import JSON`**, dan **`Reset to Default CV Seed`**.
2. SEO, Aksesibilitas & Performance Polish:
   - Meta title, description, OpenGraph tags, & favicon SVG inisial **`N`** di `index.html`.
   - `prefers-reduced-motion`, fokus keyboard, kontras WCAG Light & Dark, `loading="lazy"`.
   - Audit responsivitas di `390px`, `768px`, `1280px`, `1440px`.
3. Buat `README.md` panduan deploy ke Vercel + setup Neon Postgres Free Tier + Vercel Blob Free Tier.

### Panduan Singkat Setup Layanan Gratis (Saat Deploy ke Vercel)
1. **Neon Postgres (Free Tier)**: Daftar di [neon.tech](https://neon.tech) → buat project `porto-nurul` (region Singapore) → jalankan `db/schema.sql` di **SQL Editor** → salin `DATABASE_URL` (`?sslmode=require`).
2. **Vercel & Vercel Blob (Hobby Free Tier)**: Push repo ke GitHub → Import ke [vercel.com](https://vercel.com) (preset **Vite**) → buka tab **Storage → Create Database → Blob** → hubungkan ke project (otomatis mengisi `BLOB_READ_WRITE_TOKEN`).
3. **Environment Variables di Vercel**:
   - `DATABASE_URL` = dari Neon
   - `BLOB_READ_WRITE_TOKEN` = otomatis dari Vercel Blob
   - `ADMIN_PASSWORD` = passcode kuat pilihan Anda untuk login `/edit-media`
   - `ADMIN_SESSION_SECRET` = string acak minimal 32 karakter
4. Klik **Redeploy**, lalu buka `https://<domain-anda>.vercel.app/edit-media` untuk mulai mengunggah foto asli Nurul dan mengatur urutan section/navbar!

### Final QA & Go-Live Checklist (Sprint 3B)
- [ ] `npx tsc --noEmit` dan `npm run build` lulus bersih.
- [ ] Menggeser urutan section di `/edit-media` → `Save Changes` → refresh halaman utama `/` **benar-benar** mengubah urutan section **DAN** urutan link di `Navbar`.
- [ ] Menyembunyikan (`Visible = off`) atau `Show in Navbar = off` satu section langsung berlaku setelah disimpan & di-refresh.
- [ ] Tambah / edit / hapus 1 item proyek & 1 item pengalaman (EN & ID) tampil benar di `/` dan `/work`.
- [ ] Upload 1 foto lewat `/edit-media` → assign ke Hero & About → muncul tajam di `/` menggantikan dummy placeholder (`SmartImage`).
- [ ] Export JSON → edit/hapus dummy → Import JSON mengembalikan data dengan utuh.
- [ ] Submit pesan test di form `Contact` → muncul di Tab `Inbox & Backup` di `/edit-media` dan di tabel `contact_messages` Neon.
- [ ] Hard refresh (`Ctrl+Shift+R`) di `/work` dan `/edit-media` pada domain Vercel tidak menghasilkan `404 Not Found`.
- [ ] Uji tampilan akhir di HP fisik (Android/iOS) mode Light & Dark serta bahasa EN & ID.

---

## Catatan Risiko Umum & Mitigasi
| Risiko | Mitigasi |
|--------|----------|
| File gambar yang di-upload terlalu besar sehingga lambat / boros kuota Blob | Validasi batas ukuran di client & server (saran maks `4 MB`, rekomendasi kompres ke WebP/JPG sebelum upload). |
| Data JSON rusak saat Import / edit di `/edit-media` | Validasi struktur skema sebelum menyimpan, sediakan tombol `Export JSON` backup & `Reset to Default CV Seed`. |
| Layout `localStorage` penuh saat uji upload gambar lokal tanpa Vercel Blob | Gunakan URL/peringatan ukuran di *Local Preview Mode*, jangan simpan banyak base64 besar ke `localStorage`. |
| Lupa password admin atau session bocor | Gunakan `HttpOnly; SameSite=Lax; Secure` HMAC cookie; `ADMIN_PASSWORD` mudah diganti kapan saja di Vercel Env Vars lalu Redeploy. |
| Marquee hero menyebabkan scroll horizontal di HP | Pastikan `#hero` memiliki `overflow-hidden` dan diuji pada lebar `390px` di setiap sprint. |
