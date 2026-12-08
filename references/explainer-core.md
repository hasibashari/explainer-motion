# Explainer Core — Aturan Bersama, Pacing VO, Skala `1 H`, 9:16, & Interoperabilitas

Dokumen ini dimuat pada **Fase 1 (Pra-Produksi)** dan berisi seluruh aturan lintas gaya untuk **Cartoon Stage**, **Continuous Action**, dan **Cartoon Collage**. *(Decision Tree pemilihan gaya, Langkah Nol, dan aturan Hard Stop Gate / Mode Revisi berada langsung di `SKILL.md`.)*

---

## 1. Alur Kerja Ujung-ke-Ujung (Proyek Baru vs Mode Revisi)

```text
═══════════════════ FASE 1: PRA-PRODUKSI & NASKAH (PROYEK BARU) ═══════════════════
[Langkah 0: Kunci 3 Keputusan di SKILL.md]
  (Gaya + Rasio + Durasi bebas — lewati yang sudah disebut user)
               │
               ▼
[Langkah 1–3: Susun Paket Pra-Produksi di Workspace User]
  • production-brief.md (Style Brief · Pacing VO · Beat Sheet · Character/Asset Bible)
    *(Video ≤ 30 dtk boleh memakai format Brief Ringkas)*
  • vo-script.md        (Draf naskah narasi VO lengkap, 1 paragraf = 1 adegan/babak)
               │
               ▼
╔═══════════════════════════════════════════════════════════════════════════════╗
║  [HARD STOP GATE — WAJIB BERHENTI & AKHIRI GILIRAN UNTUK PROYEK BARU]         ║
║  Sajikan Brief, Beat Sheet, Character Bible, & Naskah VO untuk di-ACC user.   ║
║  DILARANG menulis index.html sebelum user menyetujui (kecuali bypass eksplisit║
║  atau MODE REVISI pada index.html yang sudah ada).                            ║
╚═══════════════════════════════════════════════════════════════════════════════╝
               │  (User ACC — atau masuk langsung bila Mode Revisi)
               ▼
════════════════════ FASE 2: PRODUKSI & QC (GILIRAN 2+) ════════════════════════
[Langkah 4: Salin Starter assets/starter-*.html (atau sunting index.html lama)]
  Terapkan prinsip (ANTI-COPY), sesuaikan Brief & Beat Sheet
               │
               ▼
[Langkah 5: Audit Dua Lapis — references/anti-ppt.md + templates/qc-audit-scorecard.md]
  Lapis 1: ?debug=1 Audit & Scrub  |  Lapis 2: Cek F-01..F-12 (examples/good-vs-bad.md)
               │
        ┌──────┴──────┐
     [GAGAL]       [LOLOS]
        │             │
        ▼             ▼
  Terapkan resep   [Langkah 6: Penyerahan]
  examples/        index.html standalone + vo-script.md final
  before-after.md  (ringkasan Beat Sheet ber-timestamp di pesan penutup)
        │             │
        └─► ulangi    └─► Siap rekam layar (?clean=1) &
            Langkah 5     sinkronisasi audio manual di video editor
```

---

## 2. Rumus Pacing VO, Durasi Bebas, & *Complexity Budget* (Tabel Tunggal)

Durasi video **bersifat bebas** sesuai kebutuhan proyek (tidak terbatas pada 30/60/90 detik). Gunakan patokan kecepatan tutur alami Bahasa Indonesia **2,2–2,5 kata/detik** (±135–150 kata/menit) ditambah **jeda antar adegan/babak `0,8–1,2 detik`**:

```text
Total Kata VO Ideal ≈ (Durasi_dtk − (Jumlah_Adegan − 1) × 1,0) × 2,35   (rentang 2,2–2,5 kata/dtk)
```

| Contoh Durasi | Total Kata VO Ideal | Jumlah Adegan / Babak Lazim | Catatan Ritme & Complexity Budget |
|---|---|---|---|
| **30 detik** | 55 – 65 kata | 3 – 4 adegan | 1 hook kuat + 1–2 poin inti + 1 penutup *(boleh Brief Ringkas)* |
| **50 – 60 detik** | 100 – 135 kata | 5 – 6 adegan | Beri 1–2 beat visual di dalam panggung/area yang sama |
| **90 detik** | 175 – 200 kata | 6 – 8 adegan | Susun dalam 3 gerak besar (Hook → Mekanisme → Dampak/Penutup) |
| **> 90 detik** *(mis. 120–240 dtk)* | Ikuti rumus di atas *(mis. 240 dtk ≈ 520–560 kata)* | ~1 adegan tiap 12–20 dtk *(mis. 240 dtk ≈ 10–14 adegan)* | **Saran (bukan larangan):** pertimbangkan memecah per bab ~60–90 dtk *atau* wajib terapkan helper modular agar babak akhir tidak mengalami degradasi detail |

**Aturan Pacing & Anti-Degradasi:**
- **Pergantian adegan ditentukan oleh perubahan konteks/lokasi/sudut pandang**, bukan membagi durasi rata per beberapa detik. Satu panggung atau area kolase boleh menampung 2–3 kalimat VO selama aksi visualnya terus berkembang.
- Jika materi terlalu padat untuk durasi target, **ringkas materinya**, jangan mempercepat tempo bicara.
- **Reuse Helper Modular (terutama video `≥ 60 detik`):** Bangun helper lingkungan/prop/tokoh reusable (`drawRoom()`, `drawDesk()`, `character()`) di atas timeline lalu panggil ulang lintas panggung dengan variasi sudut kamera (`WS ↔ MCU ↔ CU`) dan pencahayaan — menghemat ±40% baris kode sambil tetap menjaga kepadatan aksi di babak akhir.
- **Isi Array `BEATS` untuk Verifikasi VO:** Selalu isi `const BEATS = [{ t, label, vo }, ...]` agar di mode `?debug=1` kecocokan `vo-script.md` dengan visual terverifikasi di tiap detik *(100% tersembunyi di mode normal & `?clean=1`)*.

---

## 3. Bahasa Kamera, Ukuran Shot, Camera Angle, Skala `1 H`, & Perspektif

> **Referensi Visual Beranotasi:** Lihat **`references/visuals/shared-camera-composition.svg`** (framing & 9:16) dan **`references/visuals/shared-scale-perspective.svg`** (tangga skala `1 H`, 4 *camera angles*, garis cakrawala, & kedalaman perspektif).

### A. Ukuran Shot (*Shot Grammar*)
Gunakan notasi ukuran shot standar saat menyusun `templates/production-brief.md` agar gerak kamera terukur:

| Kode | Ukuran Shot | Penggunaan Ideal |
|---|---|---|
| **WS** | Wide Shot | Memperkenalkan konteks panggung / seluruh rute peta *(di Cartoon Stage tetap zoom ≥ 1,08)* |
| **MS** | Medium Shot | Aksi tokoh + objek interaksi dalam satu framing |
| **MCU** | Medium Close-Up | Fokus ke reaksi tokoh atau pasangan 2 elemen utama |
| **CU** | Close-Up | Detail objek penting, jarum speedometer, ekspresi wajah, atau aset pertama saat adegan dibuka |

*Urutan kanonik kamera Cartoon Collage:* **`CU (Area 1) / into → settle (Area 2+) → look → home → (+0,1s) say → unsay → into`**.

### B. Sistem Skala Semi-Realistis Berbasis `1 H` (Manusia Dewasa = 1,7 m)
Jangan menebak tinggi objek secara acak. Kunci seluruh proporsi objek di satu adegan terhadap satuan **1 H (tinggi dewasa ≈ 1,7 m)** agar pintu tidak lebih pendek dari kepala tokoh dan mobil tidak tampak seperti mainan (`F-12`):

| Objek | Rasio Tinggi (`H`) | Rasio Panjang / Lebar | Acuan Piksel (`1 H ≈ 330–345 px`, Stage `baseScale: 0.60`, rig unscaled `~570 px`, kaki di `y = 0`) |
|---|---|---|---|
| **Anak-anak** | `0,68 H` | — | `~225–235 px` *(Stage `scale ≈ 0.41`)* |
| **Manusia Dewasa (Jangkar)** | **`1,00 H`** | bahu `~0,28 H` | **`~330–345 px`** *(Stage `scale: 0.60`; saat zoom 1,15–1,68× tetap 36–56% layar)* |
| **Meja / Kursi / Pagar** | `0,45 – 0,60 H` | — | `145 – 192 px` |
| **Sepeda / Motor** | `0,65 H` | panjang `1,20 H` | `208 × 385 px` |
| **Mobil Sedan** | `0,87 H` | panjang `2,60 H` | `278 × 832 px` *(atap sejajar dada/bahu tokoh)* |
| **SUV / Van Kurir** | `1,15 H` | panjang `2,85 H` | `368 × 912 px` *(sedikit lebih tinggi dari tokoh)* |
| **Pintu Rumah Standar** | `1,24 H` | lebar `0,55 H` | `396 × 176 px` *(kepala tokoh aman masuk)* |
| **Bus / Truk Box** | `1,82 H` | panjang `5,20 H` | `582 × 1664 px` |
| **Rumah 1 Lantai (Dinding + Atap)** | `1,95 H + 0,88 H` | lebar `4,0–5,5 H` | dinding `624 px` + atap `280 px` |
| **Tiang Lampu / Pohon Dewasa** | `2,65 – 3,50 H` | — | `850 – 1120 px` *(boleh dipotong tepi atas frame)* |

- **Aturan *Architectural Cropping & Tilt*:** Untuk objek raksasa (gedung bertingkat, truk besar, jembatan, menara), **jangan mengecilkan objek agar muat utuh di samping tokoh**. Gunakan **Low-Angle** dan biarkan puncaknya terpotong tepi atas frame atau lakukan *tilt* vertikal `cam()` dari manusia ke puncak bangunan.
- **Pengecualian Cartoon Collage:** Kolase boleh memakai skala editorial/metaforis antar-cutout terpisah, tetapi tetap wajib menjaga proporsi `1 H` **di dalam satu ilustrasi gabungan atau adegan perbandingan**, serta menerapkan kedalaman kertas Z-plane (`.ghost` → `.cut-body` → `.note`/`.stamp`).

### C. Empat Camera Angle & Garis Cakrawala (*Horizon Line*)

| Camera Angle | Posisi Cakrawala (`y` di 1080 px) | Efek Visual & Kapan Dipakai |
|---|---|---|
| **Eye-Level** *(default)* | `y ≈ 520 – 600 px` *(sejajar mata)* | Skala jujur dan akrab; semua tokoh yang berdiri sejajar punya mata di ketinggian garis cakrawala sama. |
| **Low-Angle** *(mendongak)* | `y ≈ 780 – 900 px` *(sepertiga bawah)* | Langit dominan, bangunan/mesin menjulang tinggi; dipakai untuk menegaskan **skala masif, kecepatan, atau wibawa**. |
| **High-Angle / Bird's-Eye** | `y ≈ 180 – 300 px` *(atau 90° top-down)* | Jalan, halaman, dan peta sistem meluas; dipakai untuk **rute, kemacetan, ekosistem, atau denah ruang**. |
| **Foreground Framing (OTS)** | Mengikuti Eye / Low-Angle | Elemen dekat lensa (dahan, siluet bahu, tiang, bingkai) skala `1,5–2,2×` warna gelap di tepi frame → **ilusi kedalaman 3D instan**. |

**Aturan Kontinuitas Spasial & Perspektif:**
- **180-Degree Rule (Arah Layar):** Bila subjek bergerak atau melaju dari kiri ke kanan di adegan 1, pertahankan arah kiri → kanan pada adegan berikutnya kecuali ada pemicu visual jelas (berbalik arah).
- **Lead Room / Looking Room:** Beri ruang kosong lebih lebar di depan arah hadap atau arah gerak tokoh/kendaraan — jangan menempelkan hidung subjek ke tepi frame.
- **Kedalaman Atmosfer & 2,5D:** Makin jauh ke belakang (BG), turunkan saturasi & tarik warnanya ke warna langit; tampilkan sisi samping teredup (`sh(hex, 0.85)`) dan jalan/lantai berperspektif trapesium menuju cakrawala.
- **Perubahan Ukuran Shot vs Napas Kamera:** Saat babak tanpa aksi objek besar, lakukan perubahan ukuran shot/sudut nyata (`WS ↔ MCU ↔ CU` atau `Eye ↔ Low`) mengikuti ketukan narasi — osilasi napas beberapa persen saja tidak cukup (`F-05`).

### D. *Color Script* (70–20–10), *Vector Lighting*, & *Asset Craft* Lintas-Gaya
Prinsip art direction ini adaptif lintas variasi estetika (*ultra-flat*, *cel-shaded editorial*, maupun *2,5D stylized cartoon*):
- **Color Script 70–20–10 (*Background Hue Restraint*):** Kunci **~70%** luas environment pada satu keluarga warna analogus/monokrom lembut ber-kontras rendah, **~20%** pada struktur pendukung/arsitektur, dan cadangkan **~10%** warna kontras atau suhu berlawanan (*warm vs cool*) khusus untuk **subjek utama dan titik aksi**.
- **Light Direction Anchor & *Vector Lighting*:** Tetapkan **satu arah sumber cahaya konsisten** per adegan (mis. kiri-atas → kanan-bawah) untuk sisi gelap 2,5D (`sh(hex, 0.84–0.88)`), bayangan jatuh, *rim highlight*, dan *volumetric light beam*.
- ***2-Tone Split Shading* & *Micro-Geometry*:** Berikan minimal **2 nilai warna** pada daun, batu, furnitur, wajah/leher, dan kendaraan, plus **3–6 aksen *micro-geometry* bersih** (pantulan kaca diagonal seragam, garis mortar/paving parsial, lipatan/kerah baju) tanpa outline hitam tebal dan tanpa tekstur grain raster (kecuali kertas kolase).
- ***Silhouette-First* & *Action-over-Chart*:** Pose kunci tokoh harus terbaca dari siluetnya dalam ≤ 0,5 detik. Wujudkan penjelasan data/sebab-akibat lewat **aksi fisik & mekanisme lingkungan**, bukan tokoh berdiri di samping papan grafik statis.

---

## 4. Keterbacaan di Ponsel & Format `9:16`

Ukuran huruf **EFEKTIF minimum** pada kanvas referensi sisi pendek `1080 px` (`1920×1080` maupun `1080×1920`) — **sudah memperhitungkan CSS `transform: scale(...)` / SVG `scale(...)` leluhur termasuk `.safe` (`scale(.78)`)**:

| Jenis Teks | Minimum Efektif (16:9 / Tanpa `.safe`) | Minimum Pra-Scale di Dalam `.safe { scale(.78) }` |
|---|---|---|
| Judul / angka utama | ≥ 100 px | ≥ 128 px |
| Anotasi tulisan tangan | ≥ 48 px | ≥ 62 px |
| Body copy / keterangan | ≥ 44 px | ≥ 56 px |
| Label nama / tahun / plat diegetik Stage | ≥ 34 px | **≥ 44 px** *(44 × 0,78 = 34,3 px)* |
| Kredit / sumber / minimum keras | **≥ 30 px** *(opacity ≥ 0,6)* | **≥ 39 px** *(39 × 0,78 = 30,4 px)* |

**Aturan keras (`F-11`):** Tidak ada satu pun teks yang tampil **efektif** di bawah `30 px` (`34 px` untuk diegetik Cartoon Stage). `runAudit()` di ketiga starter otomatis mengalikan ukuran font dengan seluruh faktor skala leluhur (termasuk `.safe`) sehingga lolos palsu tidak terjadi. Bila kalimat tidak muat, pecah atau ringkas — jangan memperkecil font.

**Penyesuaian `9:16` (`1080×1920`) — Preset Native v2.2:**
- Ubah baris `const DEFAULT_RATIO = '9:16';` di atas starter untuk mengalihkan dimensi kanvas (`W = 1080`, `H = 1920`, `#stage`, `CX/CY`, `viewBox`, dan audit safe-area 9:16; dapat diuji cepat via `?ratio=9:16&debug=1`). Geometri panggung, latar penuh `H = 1920`, dan koordinat elemen tetap wajib disusun ulang secara vertikal sesuai panduan gaya.
- Hormati **3 zona bahaya UI vertikal (asimetris)** sesuai `references/visuals/shared-camera-composition.svg`: margin atas `±190 px` (`9.9%`), margin bawah `±230 px` (`12.1%`), dan **strip ikon UI kanan (`±160 px` / `16%`)**. Uji dengan tombol **Safe** dan **Audit** di `?debug=1`.
- **Reframing Vertikal (Jangan Crop Paksa):** Susun aksi & prop secara **atas-bawah**, bukan memotong paksa komposisi kiri-kanan 16:9. Bungkus **konten fokus saja** (bukan latar belakang atau `#world`) dalam `.safe { transform: scale(.78); transform-origin: 50% 45%; }` — dan pastikan font di dalam `.safe` mengikuti kolom pra-scale tabel di atas (`≥ 39 px` / `≥ 44 px`).
- Skalakan `#stage` ke jendela dengan `position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%) scale(s)` — bukan CSS Grid `place-items: center`.

---

## 5. Penyerahan Visual, Naskah Narasi, & Opsi Render 60fps

- **Fokus visual murni siap rekam:** `index.html` tidak memutar audio (musik, VO, maupun SFX disinkronkan secara manual di video editor). Buka dengan `?clean=1` untuk menahan frame `0.00` secara bersih, lalu tekan `R` atau `Space`. **Catatan:** butuh koneksi internet saat pertama dibuka untuk memuat GSAP CDN *(dan Google Fonts pada Collage/Action)*.
- **Opsi Ekspor MP4 60fps Tanpa Frame-Drop (Opsional):** Panggil `window.OPENER.seek(frame / 60)` dari `frame = 0` hingga `Math.ceil(OPENER.DURATION * 60)` via Playwright/Puppeteer lalu gabungkan dengan `ffmpeg`.
- **Penyerahan wajib:** Serahkan satu berkas `index.html`, perbarui `vo-script.md` bila ada penyesuaian durasi/timing, dan sertakan **naskah VO final** beserta **ringkasan timestamp/Beat Sheet** langsung di pesan penutup.

---

## 6. Matriks Interoperabilitas Lintas Gaya

| Kombinasi | Status | Panduan Eksekusi |
|---|---|---|
| **Continuous Action + Sisipan Peta/Diagram** | **Direkomendasikan** | Bawaan rig Continuous Action; gunakan `whip()` antar `<div class="view">` dengan palet vektor seragam. |
| **Cartoon Stage + 1 Panggung Peta/Aliran** | **Boleh (Kontekstual)** | Boleh memakai 1 panggung peta/penampang aliran di dalam rig Cartoon Stage, **wajib tetap memakai palet flat cerah tanpa tekstur**. |
| **Cartoon Stage + Cartoon Collage** | **Hindari Pencampuran Acak** | Estetika bertolak belakang (vektor flat tanpa caption vs kertas krem bertekstur + pill kalimat). Hanya boleh jika ada alasan naratif eksplisit (mis. tokoh membuka buku kliping). |
| **Kontrak Runtime Seragam (v2.2)** | **Wajib** | Ketiga starter memakai kontrak identik: `window.OPENER = { W, H, RATIO, DURATION, BEATS, tl, ready, seek(t), play, audit() }`, pintasan `R`/`Space`, dan panel `?debug=1` QC HUD. |
