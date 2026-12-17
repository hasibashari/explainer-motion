# Production Brief Template — Style Brief, Pacing VO, Beat Sheet, & Asset Manifest

> **[HARD STOP GATE — FASE 1 PRA-PRODUKSI PROYEK BARU]**
> Salin dan isi kerangka ini sebagai `production-brief.md` bersama draf naskah narasi **`vo-script.md`** di **workspace output user** (jangan menimpa berkas template asli skill) pada **Langkah 2–3**, sajikan ringkasannya kepada user, lalu **BERHENTI & TUNGGU PERSETUJUAN EKSPLISIT USER** sebelum menyalin starter atau menulis kode `index.html`. _(Untuk video pendek `≤ 30 dtk`, boleh memakai versi **Brief Ringkas** 5 baris + Beat Sheet ringkas + draf VO. Untuk **Mode Revisi / Upgrade** pada `index.html` yang sudah ada, lewati template ini dan langsung sunting + jalankan Audit QC Dua Lapis.)_

---

## 1. Style Brief

- **Topik & pesan utama (1 kalimat):** `<apa satu argumen yang ingin dibawa pulang penonton?>`
- **3 kata sifat nuansa:** `<mis. cerah, taktis, penasaran>`
- **Gaya / Jalur terpilih:** `<Cartoon Stage | Continuous Action | CSS / WAAPI Motion | Canvas 2D Procedural | WebGL / Three.js Modular>`
  - _Alasan pemilihan (dari Decision Tree & `references/tech-selection-matrix.md`):_ `<mengapa jalur ini paling tepat?>`
- **Rasio & Durasi:** `<16:9 | 9:16>` · `<durasi bebas sesuai kebutuhan, mis. 30 | 50 | 60 | 90 | 120 | 240>` detik
- **Color Script 70–20–10 (diturunkan dari topik/brand — bukan warna cerah merata atau placeholder abu-abu):**
  - 70% Latar / Environment _(keluarga analogus berkontras rendah)_: `#______` · `#______` _(sumber/alasan)_
  - 20% Arsitektur / Pendukung _(termasuk sisi gelap 2,5D `sh()`)_: `#______` _(sumber/alasan)_
  - 10% Subjek Utama / Titik Aksi _(kontras tinggi / suhu berlawanan)_: `#______` _(sumber/alasan)_
  - Tinta / Teks: `#______`
- **Arah Cahaya (_Light Direction Anchor_), Arah Angin (_Wind Anchor_), & Resep Ruang:** `<cahaya: kiri-atas → kanan-bawah>` · `<angin: kiri → kanan | tenang>` · `<Interior Window-Depth + Light Beam | Eksterior S-Curve | Pseudo-2.5D Vektor | Parallax>`
- **Tipografi:** Display `<nama font>` / Pendamping `<nama font>` _(untuk Cartoon Stage: khusus label diegetik)_
- **Arah gerak & kontinuitas (180° rule):** `<mis. subjek selalu melaju kiri → kanan>`
- **Momen visual istimewa (1× puncak video):** `<momen paling berkesan di detik ke-...>`

### 1B. Reference Coverage, Validasi Pra-Pakai, & Traceability _(Isi Hanya Kategori yang Relevan)_

_(Gunakan klasifikasi `[VERIFIED]`, `[INFERRED]`, `[TEMPORARY]`, `[MISSING]`, `[CONFLICTING]`, atau `[INVALID/INSUFFICIENT]` sesuai `references/reference-index.md` §1B. Referensi berstatus `[MISSING]`, `[CONFLICTING]`, atau `[INVALID/INSUFFICIENT]` **wajib diklarifikasi di Fase 1** sebelum coding. Objek 3D diterjemahkan sebagai **pseudo-2.5D berbasis vektor 2D**.)_

| Kategori                        | Kebutuhan Aktual Proyek                        | Sumber Referensi (ID Skill / File User) | Status & Tindakan Validasi                                        |
| ------------------------------- | ---------------------------------------------- | --------------------------------------- | ----------------------------------------------------------------- |
| **Karakter & Ekspresi**         | `<mis. 1 tokoh dewasa, 3 ekspresi>`            | `<VIS-STAGE-POSE / file user>`          | `<[VERIFIED] / [INFERRED] / [MISSING]>`                           |
| **Gerak & Gestur**              | `<mis. jalan, menunjuk, lompat>`               | `<VIS-STAGE-POSE>`                      | `<[VERIFIED]>`                                                    |
| **Lokasi & Gaya**               | `<mis. halaman rumah siang, flat 70-20-10>`    | `<VIS-STAGE-ANAT, VIS-SHARED-SCALE>`    | `<[VERIFIED] / [INFERRED]>`                                       |
| **Aset / Prop / Objek 3D→2.5D** | `<mis. kipas berdiri, furnitur, produk, logo>` | `<file user / belum tersedia>`          | `<validasi kelengkapan sudut & bagian; eskalasi jika bermasalah>` |

### 1C. Pemilihan Teknologi & Profil Output (_Tech Selection Gate_)

_(Wajib diisi mengacu pada `references/tech-selection-matrix.md`. Prinsip **Right-Sizing**: jangan memakai Three.js bila SVG/CSS cukup, dan jangan memakai GSAP bila CSS/WAAPI cukup. Untuk 3D nyata, muat `references/webgl-three-standards.md`.)_

- **Engine / Stack Terpilih:** `<HTML/CSS/WAAPI (0-dep) | SVG + GSAP 3.12.5 | Canvas 2D (0-dep) | WebGL2 / GLSL | Three.js r160+ | React + Engine>`
- **Alasan Penolakan Stack Lebih Berat:** `<mis. tidak memakai Three.js karena cukup pseudo-2.5D vektor; atau tidak memakai GSAP karena hanya kinetic typography WAAPI>`
- **Profil Output:** `<Single-File Standalone index.html | Modular Project (Vite/ES Modules)>`
- **Target FPS & Rasio:** `<60 fps | 30 fps>` · `<16:9 (1920×1080) | 9:16 (1080×1920)>`
- **Daftar Dependensi & Versi Resmi:** `<0 dependensi (offline 100%) | GSAP 3.12.5 (SRI) | Three.js r16x (pinned)>`
- **Seed Determinisme & Aksesibilitas:** `seed = <1337>` (`createRng(seed)`), dukungan `prefers-reduced-motion` (dinonaktifkan otomatis saat `?clean=1`), dan `dispose()` pembersihan memori/GPU.

### 1D. Retention Architecture, Judul Hook, & Strategi Banyak Panggung _(Wajib untuk Video Edukasi/YouTube ≥ 60 dtk; Opsional ≤ 30 dtk)_

- **Judul Hook (Paradoks + "Kamu" + Janji Eskalasi):** `<mis. "Kenapa [Subjek] Makin [Ekstrem] Saat Kamu [Aksi Berkelanjutan]">`
- **Cold Open (0–15 dtk pertama):** `<langsung masuk ke premis/ketegangan visual tanpa intro channel>`
- **Sudut Pandang & Taruhan ("Kamu"):** `<dampak langsung ke tubuh/posisi manusia di setiap tahap agar ketegangan terjaga>`
- **Rantai Open Loop (Jawaban Memicu Pertanyaan Baru — Bukan Daftar Fakta):**
  - _Loop Utama:_ `<pertanyaan/janji judul yang ditanam di awal → dilunasi di klimaks (70–85% durasi)>`
  - _Rantai Mini-Loop:_ `<Masalah A → Jawaban A → memunculkan Pertanyaan B → Jawaban B → ...>`
- **Escalation Axis (Sumbu Progresi):** `<satu sumbu yang terus naik/ekstrem: kedalaman meter-demi-meter | waktu | suhu | tekanan | risiko>`
- **Klimaks (70–85% Durasi) & Penutup Cepat:** `<fakta/efek paling ekstrem sebelum penutup ringkas + pancingan komentar>`
- **Mode Babak (_Multi-Chapter_ vs _Single-File_):** `<Single-File (≤ 90 dtk) | Multi-Chapter: ch01..chNN (±60–90 dtk/bab, jumlah panggung fleksibel sesuai narasi) + shared-assets.js>`

---

## 2. Target Pacing VO

Patokan Bahasa Indonesia: **2,2–2,5 kata/detik** + jeda antar babak **0,8–1,2 detik**.
Rumus universal untuk durasi bebas (`T` detik, `N` babak/adegan): **`Total Kata ≈ (T − (N − 1) × 1,0) × 2,35`** _(contoh: 30 dtk ≈ 55–65 kata · 60 dtk ≈ 115–135 kata · 90 dtk ≈ 175–200 kata · 120 dtk ≈ 240–275 kata — lihat tabel tunggal di `references/explainer-core.md` §2)_.

- **Estimasi total kata:** `___` kata
- **Jumlah paragraf / babak:** `___` paragraf

---

## 3. Beat Sheet / Storyboard

| Detik        | Bab / Panggung        | Paragraf VO _(angka ditulis kata)_ | Beat Visual & Aksi Utama                             | Ukuran Shot & Gerak Kamera          | Transisi                    | SFX Cue (`SFX`)                         |
| ------------ | --------------------- | ---------------------------------- | ---------------------------------------------------- | ----------------------------------- | --------------------------- | --------------------------------------- |
| `0.0 – 8.0`  | `<ch01 · P1 / #side>` | `<kalimat VO paragraf 1>`          | `<aksi bertahap / ≥12 benda bergerak + BG/MG/FG / aliran D(t)>` | `<CU → MCU / zoom 1.6→1.15 / CAMK>` | `<cut / slide 96px / whip>` | `<drone 0.0s · whoosh 0.2s · pop 2.4s>` |
| `8.0 – 16.0` | `<...>`               | `<...>`                            | `<...>`                                              | `<...>`                             | `<...>`                     | `<riser / hit / sonar / click>`         |

**Checklist Cepat Beat Sheet:**

- [ ] Total kata sesuai target durasi (`~2,3 kata/dtk`)
- [ ] Tidak ada pergantian adegan yang tidak perlu (beberapa beat boleh berada di panggung/view yang sama)
- [ ] Tidak ada adegan yang hanya berisi 1 gambar diam + 1 kalimat, atau tokoh berdiri di depan papan grafik statis (_Action-over-Chart_)

---

## 4. Character Bible / Asset Manifest

### A. Jika Cartoon Stage — Character Bible

| ID (`who`) | Skala Rig (`baseScale ≈ 0.60` = `1 H`) | Arah & Sudut      | Palet (Baju / Celana / Rambut) | Ciri Siluet & Detail Pakaian            | Prop per Panggung | Sumber Kepala & Ref                |
| ---------- | -------------------------------------- | ----------------- | ------------------------------ | --------------------------------------- | ----------------- | ---------------------------------- |
| `<nama>`   | `0.60` _(1.00 H)_                      | `facing: 1 · 3/4` | `<#hex / #hex / #hex>`         | `<mis. kerah, kacamata, tas selempang>` | `<P1: ponsel>`    | `<vektor / Data URI · [INFERRED]>` |

### B. Jika Continuous Action — Subject Visual Anchor & Daftar Sudut Pandang

- **Subject Anchor:** Bodi `#______`, Aksen `#______`, Siluet `<deskripsi>`, Arah gerak `kiri → kanan`.
- **Urutan Sudut Pandang:** `<contoh: #side → #cabin → #map → #side>` _(tidak ada 3 berurutan sama)_.

### C. Environment, Prop, Object Identity Lock, & State Tracker _(Wajib Jika Ada Objek Referensi / Prop Berulang / Berubah Kondisi)_

| ID Aset / Prop & Status Ref       | Muncul di Adegan | Komponen Identitas Wajib & Perspektif Pseudo-2.5D _(Tak Boleh Hilang)_               | Skala (`1 H = 342 px`) & Palet        | Mekanika Gerak, Pivot, & Kondisi (_State_)                                 | Adaptasi Gaya Tema                                              |
| --------------------------------- | ---------------- | ------------------------------------------------------------------------------------ | ------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `<mis. kipas-ruang · [VERIFIED]>` | `P1, P2`         | `<hub pusat, 4 bilah berkurva, kisi bulat, rumah motor belakang 2.5D, tiang & alas>` | `0.72 H (246 px) · #223B4E / #7AD7C6` | `<spin() bilah di hub + aliran udara kiri→kanan; P1: mati → P2: berputar>` | `<Flat 2-tone vektor searah cahaya, tanpa render 3D realistis>` |
