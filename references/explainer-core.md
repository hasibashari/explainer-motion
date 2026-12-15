# Explainer Core — Pacing VO, Skala `1 H`, Kamera, `9:16`, & Kontrak Runtime

Dokumen ini berisi aturan lintas gaya untuk **Cartoon Stage** dan **Continuous Action** *(alur kerja 2 Fase dan Decision Tree Tier 1–6 ada di `SKILL.md`)*.

---

## 1. Rumus Pacing VO & *Complexity Budget*

Gunakan patokan kecepatan tutur alami Bahasa Indonesia **2,2–2,5 kata/detik** ditambah **jeda antar adegan `0,8–1,2 detik`**:

```text
Total Kata VO Ideal ≈ (Durasi_dtk − (Jumlah_Adegan − 1) × 1,0) × 2,35
```

| Contoh Durasi | Total Kata VO Ideal | Jumlah Adegan Lazim | Catatan Ritme & Modularitas |
|---|---|---|---|
| **30 detik** | 55 – 65 kata | 3 – 4 adegan | 1 hook kuat + 1–2 poin inti + 1 penutup *(boleh Brief Ringkas)* |
| **50 – 60 detik** | 100 – 135 kata | 5 – 6 adegan | 1–2 beat visual di dalam panggung/area yang sama |
| **90 detik** | 175 – 200 kata | 6 – 8 adegan | 3 gerak besar (Hook → Mekanisme → Dampak/Penutup) |
| **> 90 detik** | Ikuti rumus di atas | ~1 adegan tiap 12–20 dtk | Wajib pakai helper modular (`drawRoom()`, `character()`) agar detail babak akhir tidak turun |

- **Pergantian adegan** ditentukan oleh perubahan konteks/lokasi/sudut pandang, bukan membagi waktu rata.
- Jika materi terlalu padat, **ringkas materinya**, jangan mempercepat tempo bicara.
- Selalu isi `const BEATS = [{ t, label, vo }, ...]` agar `?debug=1` memverifikasi sinkronisasi VO dan visual.

---

## 2. Bahasa Kamera, Ukuran Shot, Skala `1 H`, & Perspektif

> **Ringkasan Spasial:** Lihat `references/visuals-digest.md` (`VIS-SHARED-CAM` dan `VIS-SHARED-SCALE`).

### A. Ukuran Shot (*Shot Grammar*)
| Kode | Ukuran Shot | Penggunaan Ideal |
|---|---|---|
| **WS** | Wide Shot | Konteks panggung / seluruh rute peta *(di Cartoon Stage tetap zoom ≥ 1,08)* |
| **MS** | Medium Shot | Aksi tokoh + objek interaksi dalam satu framing |
| **MCU** | Medium Close-Up | Fokus reaksi tokoh atau pasangan 2 elemen utama |
| **CU** | Close-Up | Detail objek penting, speedometer, ekspresi wajah, atau aset pembuka |

### B. Sistem Skala Kanonik `1 H = 342 px` (= 1,7 m)
Kunci seluruh proporsi objek terhadap **`1 H = 342 px`** (Stage `baseScale: 0.60`, rig `~570 px`, kaki di `y = 0`):

| Objek | Rasio Tinggi (`H`) | Rasio Panjang / Lebar | Acuan Piksel Kanonik |
|---|---|---|---|
| **Anak-anak** | `0,68 H` | — | `~233 px` *(Stage `scale ≈ 0.41`)* |
| **Manusia Dewasa (Jangkar)** | **`1,00 H`** | bahu `~0,28 H` | **`342 px`** *(Stage `scale: 0.60`)* |
| **Dudukan Kursi / Bangku** | `0,27 H` | lebar `~0,30 H` | `~92 px` *(sinkron `sit(seatY: 107)`)* |
| **Meja Kerja / Makan** | `0,44 H` | lebar `0,75–1,20 H` | `~150 px` *(sejajar siku saat duduk)* |
| **Sandaran Kursi / Pagar Rendah** | `0,50 – 0,60 H` | — | `171 – 205 px` |
| **Sepeda / Motor** | `0,65 H` | panjang `1,20 H` | `222 × 410 px` |
| **Mobil Sedan** | `0,87 H` | panjang `2,52 – 2,60 H` | `298 × 862 – 889 px` *(atap sejajar dada/bahu)* |
| **SUV / Van Kurir** | `1,15 H` | panjang `2,85 H` | `393 × 975 px` |
| **Pintu Rumah Standar** | `1,16 – 1,24 H` | lebar `0,52 – 0,55 H` | `396 – 424 × 176 – 188 px` |
| **Bus / Truk Box** | `1,82 H` | panjang `5,20 H` | `622 × 1778 px` |
| **Rumah 1 Lantai (Dinding + Atap)** | `1,58 – 1,95 H` + `0,55 – 0,88 H` | lebar `4,0–5,5 H` | dinding `540 – 667 px` + atap `188 – 300 px` |
| **Tiang Lampu / Pohon Dewasa** | `2,65 – 3,50 H` | — | `906 – 1197 px` *(boleh terpotong tepi atas frame)* |

- ***Architectural Cropping & Tilt*:** Jangan mengecilkan gedung/menara menjadi rumah boneka; gunakan **Low-Angle** + *tilt* vertikal `cam()`.

### C. Empat Camera Angle & Garis Cakrawala
| Camera Angle | Posisi Cakrawala (`y` di 1080 px) | Efek Visual & Kapan Dipakai |
|---|---|---|
| **Eye-Level** *(default)* | `y ≈ 520 – 600 px` | Skala jujur; semua tokoh berdiri sejajar punya mata di garis cakrawala sama. |
| **Low-Angle** *(mendongak)* | `y ≈ 780 – 900 px` | Menegaskan **skala masif, kecepatan, atau wibawa**. |
| **High-Angle / Bird's-Eye** | `y ≈ 180 – 300 px` *(atau 90°)* | Dipakai untuk **rute, kemacetan, ekosistem, atau denah ruang**. |
| **Foreground Framing (OTS)** | Mengikuti Eye / Low-Angle | Elemen dekat lensa skala `1,5–2,2×` warna gelap di tepi frame → ilusi kedalaman optis. |

### D. *Color Script* 70–20–10, Pseudo-2.5D, & Kontinuitas
- **180-Degree Rule & Lead Room:** Pertahankan arah gerak kiri → kanan antar adegan dan sisakan ruang pandang di depan subjek.
- **Pseudo-2.5D Vektor 2D:** Bidang depan + sisi samping/atas teredup (`sh(hex, 0.84–0.88)`), ketebalan kusen/meja, *foreshortening* trapesium menuju horizon, dan *atmospheric attenuation* ke BG.
- **Color Script 70–20–10:** ~70% latar analogus kontras rendah, ~20% struktur pendukung, ~10% subjek & titik aksi kontras tinggi.
- **Light & Wind Anchor:** Kunci 1 arah cahaya per adegan dan 1 vektor angin seragam untuk foliage/asap/awan.
- **2-Tone Split & Outline:** Minimal 2 nilai warna per objek + 3–6 *micro-geometry* bersih tanpa tekstur grain. **Cartoon Stage** = *lineless flat*; **Continuous Action** = boleh *technical stroke* `4–6 px`.

---

## 3. Keterbacaan & Format `9:16` (`1080×1920`)

Ukuran huruf **EFEKTIF minimum** pada sisi pendek `1080 px` *(sudah memperhitungkan CSS/SVG `scale()` leluhur termasuk `.safe { scale(.78) }`)*:

| Jenis Teks | Minimum Efektif (16:9 / Tanpa `.safe`) | Minimum Pra-Scale di Dalam `.safe { scale(.78) }` |
|---|---|---|
| Judul / angka utama | ≥ 100 px | ≥ 128 px |
| Anotasi tulisan tangan | ≥ 48 px | ≥ 62 px |
| Body copy / keterangan | ≥ 44 px | ≥ 56 px |
| Label nama / plat diegetik Stage | ≥ 34 px | **≥ 44 px** |
| Minimum keras (`F-09`) | **≥ 30 px** *(opacity ≥ 0,6)* | **≥ 39 px** |

- Ubah `const DEFAULT_RATIO = '9:16';` di atas starter *(atau uji via `?ratio=9:16&debug=1`)*.
- Hormati **3 zona bahaya UI `9:16`** (`VIS-SHARED-CAM`): margin atas `±190 px` (`9.9%`), margin bawah `±230 px` (`12.1%`), dan strip ikon kanan `±160 px` (`16%`).
- **Reframing Vertikal:** Susun aksi **atas-bawah**; bungkus konten fokus saja dalam `.safe` (bukan latar `#world`), dan skalakan `#stage` via `position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%) scale(s)`.

---

## 4. Kontrak Runtime Seragam (v3.0)

Keempat starter memakai kontrak seragam:
- `window.OPENER = { W, H, RATIO, DURATION, BEATS, ready, seek(t), play, pause, audit(), dispose() }`
- `createRng(seed)` (mulberry32 — dilarang `Math.random()`), `prefers-reduced-motion` *(nonaktif saat `?clean=1`)*, pintasan `R`/`Space`, dan `?debug=1` QC HUD.
- **Opsi Ekspor MP4 60fps:** Panggil `window.OPENER.seek(frame / 60)` dari `frame = 0` hingga `Math.ceil(OPENER.DURATION * 60)` via Playwright/Puppeteer lalu gabungkan dengan `ffmpeg`.
