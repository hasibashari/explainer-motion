# Explainer Core — Aturan Bersama, Pacing VO, Skala `1 H`, 9:16, & Interoperabilitas

Dokumen ini dimuat pada **Fase 1 (Pra-Produksi)** dan berisi seluruh aturan lintas gaya untuk **Cartoon Stage** dan **Continuous Action**. _(Decision Tree pemilihan gaya, Langkah Nol, dan aturan Hard Stop Gate / Mode Revisi berada langsung di `SKILL.md`.)_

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
  Lapis 1: ?debug=1 Audit & Scrub  |  Lapis 2: Cek F-01..F-10 (examples/good-vs-bad.md)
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
            Langkah 5     rekam visual bersih (?clean=1) tanpa audio
```

---

## 2. Rumus Pacing VO, Durasi Bebas, & _Complexity Budget_ (Tabel Tunggal)

Durasi video **bersifat bebas** sesuai kebutuhan proyek (tidak terbatas pada 30/60/90 detik). Gunakan patokan kecepatan tutur alami Bahasa Indonesia **2,2–2,5 kata/detik** (±135–150 kata/menit) ditambah **jeda antar adegan/babak `0,8–1,2 detik`**:

```text
Total Kata VO Ideal ≈ (Durasi_dtk − (Jumlah_Adegan − 1) × 1,0) × 2,35   (rentang 2,2–2,5 kata/dtk)
```

| Contoh Durasi                                    | Total Kata VO Ideal                                 | Jumlah Adegan / Panggung                                     | Catatan Ritme & Complexity Budget                                                                                                                                                                                                         |
| ------------------------------------------------ | --------------------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **30 detik**                                     | 55 – 65 kata                                        | Fleksibel sesuai narasi _(umumnya 3–5 adegan)_               | 1 hook kuat + poin inti + 1 penutup _(boleh Brief Ringkas)_                                                                                                                                                                               |
| **50 – 60 detik**                                | 100 – 135 kata                                      | Fleksibel sesuai narasi _(tanpa batas maksimal 5 panggung)_  | Ganti panggung tiap kali lokasi/konsep narasi berubah, atau beri beat visual baru di dalam panggung yang sama                                                                                                                             |
| **90 detik**                                     | 175 – 200 kata                                      | Fleksibel sesuai narasi _(gunakan `addStage()` bila banyak)_ | Susun dalam alur besar (Hook → Mekanisme → Dampak/Penutup)                                                                                                                                                                                |
| **> 90 detik** _(mis. 5–10 menit / 300–600 dtk)_ | Ikuti rumus di atas _(mis. 300 dtk ≈ 660–700 kata)_ | Fleksibel mengikuti narasi per bab                           | **Wajib rekomendasikan Mode _Multi-Chapter_** (`ch01-*.html`..`chNN-*.html`, ±60–90 dtk per file bab + `shared-assets.js`) agar file tidak membengkak, babak akhir tidak mengalami degradasi detail `F-03`, dan browser tetap mulus 60fps |

**Aturan Pacing, Mode _Multi-Chapter_, & Anti-Degradasi:**

- **Scene Mengikuti Narasi (Tanpa Batas Kaku):** Pergantian adegan/panggung ditentukan **sepenuhnya oleh perubahan konteks, lokasi, atau sudut pandang di narasi (`vo-script.md`)** — jangan membatasi jumlah panggung secara kaku (mis. 1 menit boleh 6, 8, atau 10+ panggung bila narasi memang berpindah konteks, atau tetap di 1 panggung dengan 2–3 kalimat VO jika ruang/aksinya masih kontinu).
- **Mode _Multi-Chapter_ (Standar Video Panjang > 90 dtk, mis. 5–10 Menit):** Pecah proyek menjadi beberapa bab mandiri berdurasi **±60–90 detik per file** (`ch01-hook.html`, `ch02-eskalasi.html`, dst.) — jumlah panggung di tiap bab bebas mengikuti narasi bab tersebut. Seluruh bab berbagi satu `production-brief.md`, satu `vo-script.md`, dan opsional `shared-assets.js` (palet `C`, _Character Bible_, helper prop). Tiap bab direkam via `?clean=1` (visual murni tanpa audio) lalu disambung di video editor.
- **Relative Timeline Cursor (`addStage()` untuk Banyak Panggung dalam 1 File):** Saat satu file memiliki banyak panggung sesuai kebutuhan narasi di _Cartoon Stage_, pakai helper `addStage(sc, dur, { trans, beats })` agar `t0` dan `BEATS` otomatis bergeser relatif tanpa hitung ulang manual.
- Jika materi terlalu padat untuk durasi target, **ringkas materinya**, jangan mempercepat tempo bicara.
- **Reuse Helper Modular (terutama video `≥ 60 detik`):** Bangun helper lingkungan/prop/tokoh reusable (`drawRoom()`, `drawDesk()`, `character()`) di atas timeline lalu panggil ulang lintas panggung dengan variasi sudut kamera (`WS ↔ MCU ↔ CU`) dan pencahayaan — menghemat ±40% baris kode sambil tetap menjaga kepadatan aksi di babak akhir.
- **Isi Array `BEATS` untuk Verifikasi VO:** Selalu isi `const BEATS = [{ t, label, vo }, ...]` agar di mode `?debug=1` sinkronisasi VO terverifikasi _(100% tersembunyi di mode normal & `?clean=1`)_.

### Formula Judul Hook & Narasi Retensi Tinggi (Untuk `vo-script.md`)

1. **Formula Judul (Paradoks + "Kamu" + Eskalasi):** Gunakan pola `Kenapa [Subjek] Makin [Sifat Ekstrem] Saat Kamu [Aksi Berkelanjutan]` — menggabungkan kontradiksi (*curiosity gap*), taruhan pribadi (*"Kamu"*), dan janji progresi (`Makin ... Makin ...`).
2. **Cold Open Tanpa Intro (0–15 dtk):** Langsung validasi premis judul dan tanam *Open Loop Utama*; hindari salam pembuka atau pengantar panjang.
3. **Satu Sumbu Eskalasi (*Escalation Axis*):** Hindari pola daftar poin datar (*"Pertama..., Kedua..."*). Jalankan cerita di atas satu sumbu yang terus naik/turun (kedalaman, tekanan, kecepatan, waktu, atau risiko) sehingga tiap perpindahan panggung berarti levelnya meningkat.
4. **Rantai *Open Loop* + Dampak ke "Kamu":** Setiap jawaban dari satu fakta harus langsung memunculkan pertanyaan baru (*Masalah A → Jawaban A → Pertanyaan B*), sambil selalu mengaitkan dampaknya ke tubuh/nasib manusia ("kamu").
5. **Klimaks di 70–85% Durasi:** Simpan fakta/efek paling ekstrem untuk klimaks menjelang akhir, lalu tutup cepat begitu janji judul lunas terjawab.

---

## 3. Bahasa Kamera, Ukuran Shot, Camera Angle, Skala `1 H`, & Perspektif

> **Referensi Visual (Markdown):** Lihat **`references/visuals-digest.md`** (`VIS-SHARED-CAM` untuk framing & 9:16, dan `VIS-SHARED-SCALE` untuk tangga skala `1 H`, 4 _camera angles_, garis cakrawala, & kedalaman perspektif).

### A. Ukuran Shot (_Shot Grammar_)

Gunakan notasi ukuran shot standar saat menyusun `templates/production-brief.md` agar gerak kamera terukur:

| Kode    | Ukuran Shot     | Penggunaan Ideal                                                                              |
| ------- | --------------- | --------------------------------------------------------------------------------------------- |
| **WS**  | Wide Shot       | Memperkenalkan konteks panggung / seluruh rute peta _(di Cartoon Stage tetap zoom ≥ 1,08)_    |
| **MS**  | Medium Shot     | Aksi tokoh + objek interaksi dalam satu framing                                               |
| **MCU** | Medium Close-Up | Fokus ke reaksi tokoh atau pasangan 2 elemen utama                                            |
| **CU**  | Close-Up        | Detail objek penting, jarum speedometer, ekspresi wajah, atau aset pertama saat adegan dibuka |

### B. Sistem Skala Semi-Realistis Berbasis `1 H` Kanonik (`1 H = 342 px` = 1,7 m)

Jangan menebak tinggi objek secara acak. Kunci seluruh proporsi objek di satu adegan terhadap satuan tunggal **`1 H = 342 px`** (Stage `baseScale: 0.60`, rig unscaled `~570 px`, kaki di `y = 0`) agar pintu tidak lebih pendek dari kepala tokoh, kursi sinkron dengan `sit()`, dan mobil tidak tampak seperti mainan (`F-10`):

| Objek                               | Rasio Tinggi (`H`)                | Rasio Panjang / Lebar   | Acuan Piksel Kanonik (`1 H = 342 px`, Stage `baseScale: 0.60`)                |
| ----------------------------------- | --------------------------------- | ----------------------- | ----------------------------------------------------------------------------- |
| **Anak-anak**                       | `0,68 H`                          | —                       | `~233 px` _(Stage `scale ≈ 0.41`)_                                            |
| **Manusia Dewasa (Jangkar)**        | **`1,00 H`**                      | bahu `~0,28 H`          | **`342 px`** _(Stage `scale: 0.60`; saat zoom 1,15–1,68× tetap 36–56% layar)_ |
| **Dudukan Kursi / Bangku**          | `0,27 H`                          | lebar `~0,30 H`         | `~92 px` _(wajib sinkron `sit(seatY: 107)` agar kaki menapak `y = 0`)_        |
| **Meja Kerja / Makan**              | `0,44 H`                          | lebar `0,75–1,20 H`     | `~150 px` _(sejajar siku tokoh saat duduk)_                                   |
| **Sandaran Kursi / Pagar Rendah**   | `0,50 – 0,60 H`                   | —                       | `171 – 205 px` _(tinggi total kursi termasuk sandaran)_                       |
| **Sepeda / Motor**                  | `0,65 H`                          | panjang `1,20 H`        | `222 × 410 px`                                                                |
| **Mobil Sedan**                     | `0,87 H`                          | panjang `2,52 – 2,60 H` | `298 × 862 – 889 px` _(atap sejajar dada/bahu tokoh)_                         |
| **SUV / Van Kurir**                 | `1,15 H`                          | panjang `2,85 H`        | `393 × 975 px` _(sedikit lebih tinggi dari tokoh)_                            |
| **Pintu Rumah Standar**             | `1,16 – 1,24 H`                   | lebar `0,52 – 0,55 H`   | `396 – 424 × 176 – 188 px` _(kepala tokoh aman masuk)_                        |
| **Bus / Truk Box**                  | `1,82 H`                          | panjang `5,20 H`        | `622 × 1778 px`                                                               |
| **Rumah 1 Lantai (Dinding + Atap)** | `1,58 – 1,95 H` + `0,55 – 0,88 H` | lebar `4,0–5,5 H`       | dinding `540 – 667 px` + atap `188 – 300 px`                                  |
| **Tiang Lampu / Pohon Dewasa**      | `2,65 – 3,50 H`                   | —                       | `906 – 1197 px` _(boleh dipotong tepi atas frame)_                            |

- **Aturan _Architectural Cropping & Tilt_:** Untuk objek raksasa (gedung bertingkat, truk besar, jembatan, menara), **jangan mengecilkan objek agar muat utuh di samping tokoh**. Gunakan **Low-Angle** dan biarkan puncaknya terpotong tepi atas frame atau lakukan _tilt_ vertikal `cam()` dari manusia ke puncak bangunan.

### C. Empat Camera Angle & Garis Cakrawala (_Horizon Line_)

| Camera Angle                 | Posisi Cakrawala (`y` di 1080 px)        | Efek Visual & Kapan Dipakai                                                                                                            |
| ---------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Eye-Level** _(default)_    | `y ≈ 520 – 600 px` _(sejajar mata)_      | Skala jujur dan akrab; semua tokoh yang berdiri sejajar punya mata di ketinggian garis cakrawala sama.                                 |
| **Low-Angle** _(mendongak)_  | `y ≈ 780 – 900 px` _(sepertiga bawah)_   | Langit dominan, bangunan/mesin menjulang tinggi; dipakai untuk menegaskan **skala masif, kecepatan, atau wibawa**.                     |
| **High-Angle / Bird's-Eye**  | `y ≈ 180 – 300 px` _(atau 90° top-down)_ | Jalan, halaman, dan peta sistem meluas; dipakai untuk **rute, kemacetan, ekosistem, atau denah ruang**.                                |
| **Foreground Framing (OTS)** | Mengikuti Eye / Low-Angle                | Elemen dekat lensa (dahan, siluet bahu, tiang, bingkai) skala `1,5–2,2×` warna gelap di tepi frame → **ilusi kedalaman optis instan**. |

**Aturan Kontinuitas Spasial & Perspektif Pseudo-2.5D Berbasis Vektor 2D:**

- **180-Degree Rule (Arah Layar):** Bila subjek bergerak atau melaju dari kiri ke kanan di adegan 1, pertahankan arah kiri → kanan pada adegan berikutnya kecuali ada pemicu visual jelas (berbalik arah).
- **Lead Room / Looking Room:** Beri ruang kosong lebih lebar di depan arah hadap atau arah gerak tokoh/kendaraan — jangan menempelkan hidung subjek ke tepi frame.
- **Pendekatan Pseudo-2.5D Vektor 2D (Untuk Referensi / Aset 3D):** Untuk menampilkan kedalaman objek, furnitur, mesin, atau bangunan dari referensi 3D, gunakan **perspektif visual 2D** yang meniru cara mata menangkap sudut dan volume — **bukan** pemodelan mesh 3D nyata atau render 3D realistis/PBR. Ciptakan ilusi kedalaman lewat: (1) bidang depan + bidang samping/atas teredup (`sh(hex, 0.84–0.88)`), (2) ketebalan nyata pada kusen/meja/lisplang/casing, (3) _foreshortening_ sudut pandang dan jalan/lantai trapesium menuju horizon, serta (4) _atmospheric attenuation_ (makin jauh ke BG, saturasi turun mendekati warna langit).
- **Perubahan Ukuran Shot vs Napas Kamera:** Saat babak tanpa aksi objek besar, lakukan perubahan ukuran shot/sudut nyata (`WS ↔ MCU ↔ CU` atau `Eye ↔ Low`) mengikuti ketukan narasi — osilasi napas beberapa persen saja tidak cukup (`F-05`).

### D. _Color Script_ (70–20–10), _Vector Lighting_, _Wind Anchor_, & _Asset Craft_ Lintas-Gaya

Prinsip art direction ini adaptif lintas variasi vektor (_flat cartoon_, _editorial stylized_, maupun _pseudo-2.5D vector_):

- **Color Script 70–20–10 (_Background Hue Restraint_):** Kunci **~70%** luas environment pada satu keluarga warna analogus/monokrom lembut ber-kontras rendah, **~20%** pada struktur pendukung/arsitektur, dan cadangkan **~10%** warna kontras atau suhu berlawanan (_warm vs cool_) khusus untuk **subjek utama dan titik aksi**.
- **Light Direction Anchor & _Vector Lighting_:** Tetapkan **satu arah sumber cahaya konsisten** per adegan (mis. kiri-atas → kanan-bawah) untuk sisi gelap pseudo-2.5D (`sh(hex, 0.84–0.88)`), bayangan jatuh, _rim highlight_, dan _volumetric light beam_.
- **Wind & Physics Direction Anchor:** Jika panggung memiliki elemen udara/alam (awan, pohon, daun FG, asap, tirai, hembusan kipas), tetapkan **satu vektor angin seragam** (mis. kiri → kanan) agar arah ayunan foliage, hanyut asap (`drift` x+y), dan gerak awan tidak saling bertabrakan.
- **_2-Tone Split Shading_, _Micro-Geometry_, & Aturan Outline per Gaya:** Berikan minimal **2 nilai warna** pada daun, batu, furnitur, wajah/leher, dan kendaraan, plus **3–6 aksen _micro-geometry_ bersih** (pantulan kaca diagonal seragam, garis mortar/paving parsial, lipatan/kerah baju) tanpa tekstur grain raster. Untuk _outline_: **Cartoon Stage** bersifat _lineless flat_ (garis tipis hanya untuk lipatan internal atau bingkai diegetik), sedangkan **Continuous Action** diperbolehkan memakai _technical vector stroke_ terkalibrasi (`4–6 px`, warna `SUBJECT.ink`) pada subjek & kendaraan.
- **_Silhouette-First_ & _Action-over-Chart_:** Pose kunci tokoh dan siluet objek referensi harus terbaca dalam ≤ 0,5 detik. Wujudkan penjelasan data/sebab-akibat lewat **aksi fisik & mekanisme lingkungan**, bukan tokoh berdiri di samping papan grafik statis.

---

## 4. Keterbacaan di Ponsel & Format `9:16`

Ukuran huruf **EFEKTIF minimum** pada kanvas referensi sisi pendek `1080 px` (`1920×1080` maupun `1080×1920`) — **sudah memperhitungkan CSS `transform: scale(...)` / SVG `scale(...)` leluhur termasuk `.safe` (`scale(.78)`)**:

| Jenis Teks                               | Minimum Efektif (16:9 / Tanpa `.safe`) | Minimum Pra-Scale di Dalam `.safe { scale(.78) }` |
| ---------------------------------------- | -------------------------------------- | ------------------------------------------------- |
| Judul / angka utama                      | ≥ 100 px                               | ≥ 128 px                                          |
| Anotasi tulisan tangan                   | ≥ 48 px                                | ≥ 62 px                                           |
| Body copy / keterangan                   | ≥ 44 px                                | ≥ 56 px                                           |
| Label nama / tahun / plat diegetik Stage | ≥ 34 px                                | **≥ 44 px** _(44 × 0,78 = 34,3 px)_               |
| Kredit / sumber / minimum keras          | **≥ 30 px** _(opacity ≥ 0,6)_          | **≥ 39 px** _(39 × 0,78 = 30,4 px)_               |

**Aturan keras (`F-09`):** Tidak ada satu pun teks yang tampil **efektif** di bawah `30 px` (`34 px` untuk diegetik Cartoon Stage). `runAudit()` di kedua starter otomatis mengalikan ukuran font dengan seluruh faktor skala leluhur (termasuk `.safe`) sehingga lolos palsu tidak terjadi. Bila kalimat tidak muat, pecah atau ringkas — jangan memperkecil font.

**Penyesuaian `9:16` (`1080×1920`) — Preset Native v2.2:**

- Ubah baris `const DEFAULT_RATIO = '9:16';` di atas starter untuk mengalihkan dimensi kanvas (`W = 1080`, `H = 1920`, `#stage`, `CX/CY`, `viewBox`, dan audit safe-area 9:16; dapat diuji cepat via `?ratio=9:16&debug=1`). Geometri panggung, latar penuh `H = 1920`, dan koordinat elemen tetap wajib disusun ulang secara vertikal sesuai panduan gaya.
- Hormati **3 zona bahaya UI vertikal (asimetris)** sesuai `references/visuals-digest.md` (`VIS-SHARED-CAM`): margin atas `±190 px` (`9.9%`), margin bawah `±230 px` (`12.1%`), dan **strip ikon UI kanan (`±160 px` / `16%`)**. Uji dengan tombol **Safe** dan **Audit** di `?debug=1`.
- **Reframing Vertikal (Jangan Crop Paksa):** Susun aksi & prop secara **atas-bawah**, bukan memotong paksa komposisi kiri-kanan 16:9. Bungkus **konten fokus saja** (bukan latar belakang atau `#world`) dalam `.safe { transform: scale(.78); transform-origin: 50% 45%; }` — dan pastikan font di dalam `.safe` mengikuti kolom pra-scale tabel di atas (`≥ 39 px` / `≥ 44 px`).
- Skalakan `#stage` ke jendela dengan `position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%) scale(s)` — bukan CSS Grid `place-items: center`.

---

## 5. Penyerahan Visual, Naskah Narasi, & Opsi Render 60fps

- **Fokus visual murni siap rekam (Tanpa Audio):** `index.html` **tidak memiliki audio sama sekali** (100% visual murni tanpa suara/player agar rekaman layar bersih). Buka `?clean=1` untuk menahan frame `0.00` secara bersih, lalu tekan `R` atau `Space`. **Catatan:** starter Tier 1 & 3 100% offline; Tier 2A/2B butuh koneksi internet saat pertama dibuka untuk memuat GSAP CDN _(dan Google Fonts pada Action)_.
- **Opsi Ekspor MP4 60fps Tanpa Frame-Drop (Opsional):** Panggil `window.OPENER.seek(frame / 60)` dari `frame = 0` hingga `Math.ceil(OPENER.DURATION * 60)` via Playwright/Puppeteer lalu gabungkan dengan `ffmpeg`.
- **Penyerahan wajib:** Serahkan satu berkas `index.html`, perbarui `vo-script.md` bila ada penyesuaian durasi/timing, dan sertakan **naskah VO final** beserta **ringkasan timestamp/Beat Sheet** langsung di pesan penutup.

---

## 6. Matriks Interoperabilitas Lintas Gaya & Engine

| Kombinasi                                    | Status                  | Panduan Eksekusi                                                                                                                                                                                                                              |
| -------------------------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Continuous Action + Sisipan Peta/Diagram** | **Direkomendasikan**    | Bawaan rig Continuous Action; gunakan `whip()` antar `<div class="view">` dengan palet vektor seragam.                                                                                                                                        |
| **Cartoon Stage + 1 Panggung Peta/Aliran**   | **Boleh (Kontekstual)** | Boleh memakai 1 panggung peta/penampang aliran di dalam rig Cartoon Stage, **wajib tetap memakai palet flat cerah tanpa tekstur**.                                                                                                            |
| **Canvas 2D / CSS-WAAPI Standalone**         | **Direkomendasikan**    | Pilih saat brief berupa tipografi kinetik atau partikel/grafis prosedural 2D tanpa butuh rig karakter GSAP (`references/tech-selection-matrix.md`).                                                                                           |
| **Kontrak Runtime Seragam (v3.0)**           | **Wajib**               | Keempat starter memakai kontrak seragam: `window.OPENER = { W, H, RATIO, DURATION, BEATS, ready, seek(t), play, pause, audit(), dispose() }`, `createRng(seed)`, `prefers-reduced-motion`, pintasan `R`/`Space`, dan panel `?debug=1` QC HUD. |

---

## 7. Standar Rekayasa Kode, Seeded PRNG, Lifecycle, & Kejujuran Verifikasi (v3.0)

1. **Seeded PRNG (`createRng(seed)`):** Untuk variasi acak prosedural (posisi partikel, kecepatan jatuh, ukuran bintang), **wajib** memakai `createRng(seed)` (mulberry32) yang tersedia di seluruh starter v3.0 — **dilarang** memakai `Math.random()`.
2. **Lifecycle & Pembersihan Memori (`dispose()`):** Setiap deliverable wajib menyediakan fungsi `window.OPENER.dispose()` untuk melepas _event listener_ (`resize`, `keydown`), menghentikan `requestAnimationFrame` / ticker GSAP, membatalkan animasi WAAPI, atau membersihkan geometri/material/tekstur GPU (`references/webgl-three-standards.md`).
3. **Dukungan `prefers-reduced-motion`:** Pada mode web interaktif normal (bukan `?clean=1`), deteksi `matchMedia('(prefers-reduced-motion: reduce)').matches` untuk menurunkan amplitudo osilasi/guncangan kamera; saat `?clean=1` (mode rekam), putar timeline penuh secara deterministik.
4. **Profil Output (_Single-File_ vs _Modular_):** Gunakan satu berkas `index.html` mandiri (`file://`) untuk jalur CSS/WAAPI, SVG+GSAP, dan Canvas 2D ringan; gunakan struktur proyek modular (`src/config`, `src/core`, `src/assets`, `src/shaders`, `src/scenes`, `src/timeline`) saat membangun proyek WebGL/GLSL, Three.js, atau React.
5. **Kejujuran Status Verifikasi (Tanpa Browser Runner / FFmpeg Otomatis):** Bila lingkungan eksekusi tidak menjalankan browser headless atau FFmpeg secara nyata, agent wajib menjalankan **Audit Statis penuh** dan melaporkan status secara jujur sebagai **`VERIFIED_STATIC`** + **`MANUAL_BROWSER_CHECK_REQUIRED`** (serta menyerahkan panduan cek manual via `?debug=1` & rekam via `?clean=1`). **Dilarang keras** mengklaim video sudah dirender atau lolos uji browser nyata bila tidak benar-benar dieksekusi.
