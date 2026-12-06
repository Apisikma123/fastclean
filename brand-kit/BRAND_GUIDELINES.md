# FASTCLEAN Brand Kit & Identity Guidelines

Dokumentasi resmi identitas visual **FASTCLEAN**, jasa cleaning service profesional untuk rumah tangga, kost, apartemen, perkantoran, kamar mandi, dan tandon air di Semarang dan sekitarnya.

---

## 1. Konsep & Filosofi Brand

### Karakter Brand
- **Modern & Clean:** Visual lapang, terstruktur, rapi, tanpa ornamen berlebihan.
- **Fresh & Hygienic:** Nuansa teal-aqua yang merepresentasikan air bersih, kesegaran ruangan, dan kenyamanan.
- **Professional & Trustworthy:** Dipadukan dengan Deep Navy untuk menegaskan kesan perusahaan jasa yang serius, terukur, dan dapat dipercaya.

### Core Metaphor Logo ("Precision Sweep F")
Simbol FASTCLEAN dibangun melalui gabungan **Monogram + Product Action + Negative Space** tanpa kotak klise atau ikon generik pada grid geometris `48 x 48`:
1. **Struktur `F` Arsitektural (Deep Navy `#0F2438`):** Tulang vertikal kokoh dengan lengkung sudut kiri-atas yang halus dan potongan miring `22 deg` ke depan sebagai simbol kecepatan (**Responsif**) dan ruang yang tertata.
2. **Bilah Sapuan Tengah (Deep Teal `#0F766E`):** Terpisah oleh negative space yang bersih, melambangkan gerakan sapuan kerja yang teliti (**Detail & Bersih**).
3. **Aksen Tetesan / Quarter-Arc (Fresh Teal `#14B8A6`):** Sudut kanan bawah berbentuk quarter-arc presisi yang menyeimbangkan siluet logo dan melambangkan kesegaran akhir (**Wangi**).

---

## 2. Sistem Logo Utama

| Varian | File Aset | Penggunaan |
|---|---|---|
| **Logo Utama (Light)** | `public/brand/logo-primary.svg` | Navbar terang, dokumen resmi, kop surat, materi promosi latar terang. |
| **Logo Utama (Dark)** | `public/brand/logo-primary-dark.svg` | Navbar mode gelap, latar navy/gelap, media sosial bernuansa gelap. |

### Anatomi Wordmark
- **Wordmark:** `FASTCLEAN` (Plus Jakarta Sans ExtraBold `800`, letter-spacing `-0.03em`).
  - `FAST` menggunakan Deep Navy (`#0F2438`) pada latar terang atau Off-White (`#F1F5F9`) pada latar gelap.
  - `CLEAN` menggunakan Deep Teal (`#0F766E`) pada latar terang atau Fresh Teal (`#2DD4BF`) pada latar gelap.
- **Descriptor:** `CLEANING SERVICE` (Plus Jakarta Sans SemiBold `600`, uppercase, letter-spacing `0.14em`).

---

## 3. Logo Alternatif & Favicon

| Varian | File Aset | Penggunaan |
|---|---|---|
| **Logo Stacked (Vertikal)** | `public/brand/logo-stacked.svg` | Foto profil media sosial, seragam tim, spanduk vertikal, stiker peralatan. |
| **Icon Mark (Warna)** | `public/brand/logo-mark.svg` | Avatar aplikasi, badge WhatsApp Business, watermark berwarna. |
| **Icon Mark (Monokrom)** | `public/brand/logo-mark-mono.svg` | Stempel, nota cetak hitam-putih, bordir satu warna, sablon minimalis. |
| **Favicon** | `public/brand/favicon.svg` & `src/app/icon.svg` | Tab browser (`16px` - `64px`), bookmark, shortcut layar beranda. |
| **Identity Board** | `public/brand/brand-board.svg` | Ringkasan visual sistem identitas brand untuk presentasi internal/vendor. |

---

## 4. Palet Warna

### Warna Utama
| Nama | HEX | Peran | Kontras |
|---|---|---|---|
| **Deep Teal** | `#0F766E` | Warna utama brand, tombol CTA, aksen aktif, ikon. | 5.43:1 vs `#FFFFFF` (WCAG AA) |
| **Deep Teal Hover** | `#115E59` | State hover/active tombol utama. | 7.51:1 vs `#FFFFFF` (WCAG AAA) |
| **Deep Navy** | `#0F2438` | Warna sekunder brand, judul utama, teks kontras tinggi. | 15.8:1 vs `#FAFCFC` (WCAG AAA) |

### Warna Pendukung & Aksen
| Nama | HEX | Peran |
|---|---|---|
| **Fresh Teal** | `#14B8A6` | Warna brand pada mode gelap dan highlight visual. |
| **Aqua Glint** | `#5EEAD4` | Aksen kilau pada simbol logo dan highlight halus. |
| **Mist Tint** | `#E6F4F1` | Latar chip, ikon badge, dan highlight lembut pada mode terang. |
| **Slate Ink** | `#475B6D` | Teks isi (body copy) dan label sekunder. |

### Warna Netral (Permukaan)
| Nama | HEX (Light) | HEX (Dark) | Peran |
|---|---|---|---|
| **Canvas Surface** | `#FAFCFC` | `#09131D` | Latar utama halaman. |
| **Elevated Surface** | `#FFFFFF` | `#0F1E2D` | Kartu layanan, modal, input form. |
| **Muted Surface** | `#F1F6F6` | `#132536` | Bagian selingan (harga, testimoni, footer). |
| **Subtle Border** | `#DCE7E6` | `#1F364B` | Garis pemisah tipis dan border komponen. |

---

## 5. Tipografi

- **Tipografi Utama:** `Plus Jakarta Sans` (Geometric Sans-Serif modern, bersih, ramah, dan sangat jelas dibaca pada layar mobile maupun desktop).
- **Tipografi Pendukung / Fallback:** `ui-sans-serif, system-ui, sans-serif`.
- **Bobot yang Digunakan:**
  - `800 ExtraBold`: Wordmark, H1 Hero.
  - `700 Bold`: Heading section (`H2`, `H3`), harga paket, judul kartu.
  - `600 SemiBold`: Tombol CTA, label form, tab navigasi, eyebrow.
  - `500 Medium`: Link navigasi, badge informasi.
  - `400 Regular`: Paragraf deskripsi dan body text (`max-width: 65ch`, `leading-relaxed`).

---

## 6. Panduan Penggunaan

### Clear Space & Ukuran Minimum
- **Clear Space:** Sisakan ruang kosong minimal sebesar **1/4 tinggi ikon** (`0.25x`) di seluruh sisi logo agar tidak sesak.
- **Ukuran Minimum Digital:**
  - Logo Utama Horizontal: minimal tinggi `32px` (lebar ~`152px`).
  - Icon Mark / Favicon: minimal `16px x 16px`.
- **Ukuran Minimum Cetak:** lebar minimal `28mm` untuk logo utama, `10mm` untuk icon mark.

### Aturan Penggunaan (Do's & Don'ts)
- **Lakukan:**
  - Gunakan `logo-primary.svg` pada latar putih/terang dan `logo-primary-dark.svg` pada latar gelap.
  - Gunakan hanya satu warna aksen utama (`#0F766E` / `#14B8A6`) agar identitas tetap konsisten.
  - Pertahankan rasio aspek asli SVG tanpa distorsi.
- **Hindari:**
  - Mengubah warna `FAST` dan `CLEAN` di luar palet resmi.
  - Menambahkan drop shadow tebal, outline tambahan, atau gradient pelangi pada logo.
  - Memutar, memipihkan, atau memecah proporsi jarak ikon dan wordmark.
  - Menempatkan logo utama di atas foto ramai tanpa latar kontras yang bersih.

### Lokasi Aset di Repository
- Aset vektor siap pakai: `public/brand/`
- Favicon otomatis Next.js: `src/app/icon.svg`
- Token kode terpusat: `src/data/brand.ts`
- Komponen web reusable: `src/components/BrandMark.tsx`
