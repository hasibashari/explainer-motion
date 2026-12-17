# Visuals Semantic Digest — Ringkasan 10 Diagram `VIS-*` (v3.1.0)

> **Hemat Token & Anti-Copy Bias:** Berkas ini adalah **sumber tunggal referensi visual dalam format Markdown (`.md`)** untuk AI Coding Agent tanpa koordinat `<path>` maupun kode hex dekoratif yang boros token. **Seluruh angka, rasio, batas sendi, dan aturan spasial diringkas terstruktur di sini.**

---

## 1. Diagram Lintas Gaya (`VIS-SHARED-*`)

- **`VIS-SHARED-SCALE` (Skala `1 H = 342 px`, Sudut Kamera, & Pseudo-2.5D):**
  - Jangkar tunggal: dewasa `1.00 H` (`scale 0.60`, rig unscaled `~570 px`, telapak di `y=0`), anak `0.68 H`, dudukan kursi `0.27 H` (`~92 px`), meja `0.44 H` (`~150 px`), sandaran kursi `0.50 H`, pintu `1.16–1.24 H`, sedan `0.87 H × 2.52 H`, gedung besar pakai _Architectural Cropping_ + _Low-Angle Tilt_.
  - 4 sudut kamera: _Eye-Level_ (horizon sejajar mata), _Low-Angle_ (horizon rendah, megah), _High-Angle_ (horizon tinggi, peta/skala), _Top-Down_ (rute/aliran).
  - Aset 3D di 2D = **pseudo-2.5D berbasis vektor 2D** (bidang depan + sisi teredup `sh(hex, 0.84–0.88)` + ketebalan + _foreshortening_ + oklusi lapis), bukan mesh/PBR 3D.
- **`VIS-SHARED-CAM` (Shot Grammar, Lead Room, & Safe Area `9:16`):**
  - Shot: `WS` (orientasi ruang), `MS` (aksi badan), `MCU` (interaksi & ekspresi), `CU` (reaksi & prop fokus). Sisakan _Lead Room_ di arah pandang/gerak subjek.
  - Mode `9:16` (`1080×1920`): **susun ulang vertikal** (aksi di atas, tokoh/fokus di bawah; jangan crop paksa 16:9). Bebaskan zona UI: atas `9.9%`, bawah `12.1%`, strip kanan `16%`. Latar penuh tanpa tepi hitam; ukuran teks efektif pasca-`.safe` (`scale(.78)`) wajib `≥ 30 px` (`≥ 34 px` diegetik Stage).
- **`VIS-SHARED-LIGHT` (Color Script 70–20–10, Cahaya, & Kurva Gerak):**
  - Rasio figur-latar: **70%** environment analogus berkontras rendah, **20%** arsitektur/pendukung + bidang sisi `sh()`, **10%** subjek utama/titik aksi berkontras tinggi (turunkan palet dari topik/brand user, jangan salin warna contoh).
  - _Light Direction Anchor_ tunggal (default kiri-atas → kanan-bawah): _2-tone split shading_, bayangan jatuh, dan pantulan kaca searah di seluruh panggung.
  - Kurva anti-robot: **Anticipation** (`power2.in`) → **Action/Overshoot** (`back.out` / `elastic.out`) → **Settle** (`power2.out`) dengan _follow-through_ bertahap antar sendi.
- **`VIS-SHARED-GVB` (Kontras Baik vs Buruk `F-01..F-10`):**
  - Rangkuman visual 10 kegagalan kanonik (sumber definisi tunggal di `references/anti-ppt.md`): anti-`<section>` fade, anti-caption Stage, `≥ 12` benda bergerak/panggung + 3 lapis lingkungan BG/MG/FG, zoom `1.08–1.95×`, anti-Ken Burns, kaki napak `y=0` + `sdJ`, nol dashboard inset di Action, `VK > 0`, font efektif `≥ 30/34 px`, & proporsi `1 H`.

---

## 2. Diagram Cartoon Stage (`VIS-STAGE-*`)

- **`VIS-STAGE-ANAT` (Anatomi Panggung & 3 Bidang Kedalaman):**
  - 3 bidang flat bersih tanpa tekstur/grain: **BG** (langit/jauh), **MG** (arsitektur/subjek di garis tanah `y=0` dengan bayangan kaki `ch.sdJ`), **FG** (framing tipis di tepi).
  - Wajib `≥ 12` elemen bergerak bermakna **per panggung** di 3 lapis lingkungan (BG + MG + FG), kamera zoom logaritmik `1.08×–1.95×`, teks 100% diegetik (`≥ 34 px` efektif), transisi `cut()` / `slide(96/72 px, blur ≤ 10 px)`.
- **`VIS-STAGE-POSE` (Rig Aditif `J()`, Batas Sendi, & 6 Ekspresi):**
  - Formula kanal aditif anti-bentrok: `translate(tx + x + xIdle, ty + y + yIdle) rotate(r + rIdle) scale(sx, sy)`. `idle()` hanya menyentuh `*Idle`; aksi hanya menyentuh `x/y/r`.
  - Batas sudut anatomis aman: kepala `±22°`, badan `-16°..+18°`, bahu `-155°..+45°`, siku `fore.r` `0°..-130°` (satu arah tekuk). Balik arah via `root.sx = 1 | -1`.
  - 4 sudut badan: `'3/4'` (default), `'front'`, `'side'`, `'back'`. 6 ekspresi sinkron alis+mata+mulut: `netral`, `senang`, `kaget`, `berpikir`, `khawatir`, `yakin`.
- **`VIS-STAGE-CHAR` (9 Gestur Tangan 3-Lapis, Proporsi Rig, & Rambut):**
  - Tangan 3 lapis: `handBack` → `handSlot` (tempat prop) → `handFront` (jari/ibu jari menjepit di depan prop). 9 gestur Bezier organik: `relaxed`, `open`, `point`, `grip`, `carry`, `pinch`, `fist`, `thumbs`, `present` (`carry` untuk baki/buku/HP menengadah, `grip` untuk gagang/botol/ponsel tegak).
  - Rig proporsi modern `~5` tinggi kepala, 6 arketipe rambut (`short`, `bob`, `bun`, `curly`, `hijab`, `cap`). Jangan campur kepala vektor dengan kepala raster `HEADS` dalam 1 video.
- **`VIS-STAGE-ENV` (Arsitektur Pseudo-2.5D, Interior, & Alam):**
  - Eksterior gable 2.5D sejati: sisi samping bangunan & ketebalan atap seragam, panel/jendela sejajar bidang atap/dinding (tidak miring/penyok).
  - Interior _Window-Depth_ 3 lapis: jendela berlatar luar + sorot cahaya (_light beam_) searah cahaya utama + furnitur berpatokan `1 H` (kursi `0.27 H`, meja `0.44 H`).
  - Pohon & flora organik 3 lapis (batang/cabang + tajuk dasar + sorot 2-tone) bergoyang searah _Wind Anchor_ dengan beda fase antar cabang.
- **`VIS-STAGE-INT` (Duduk/Tidur, Prop `handSlot`, & Interaksi 2 Tokoh):**
  - Pakai helper `sit()` / `stand()` / `lean()` agar paha & lutut menempel di bidang dudukan (`0.27 H`) tanpa kaki patah/tembus lantai.
  - Pasang prop di dalam `handSlot` agar ikut gerak lengan otomatis; pada dialog 2 tokoh jaga _eye-line_ sejajar & aturan 180°.

---

## 3. Diagram Continuous Action (`VIS-CONT-VIEW`)

- **Lapisan `#side` & Z-Order:** Subjek melaju konstan **kiri → kanan**; dunia parallax (`strips` + `sLines` + `objs`) mengalir **kanan → kiri** oleh integrator jarak murni `D(t)`. Angka/fakta besar hidup di lapisan dunia `#deepObjs` (tersembunyi di belakang subjek saat lewat).
- **7 Sudut Pandang Full-Frame via `whip()`:** `#side`, `#cabin`, `#map`, plus variasi sudut full-frame (depan/atas/detail mekanik/belakang) — **dilarang** menumpuk kartu mini-map/gauge dashboard di atas `#side`, tidak boleh 3 sudut sama berturut-turut, dan gunakan `removeAttribute('visibility')` (bukan `visibility="visible"`) agar anak `.view` tidak bocor.
- **Kurva Kecepatan `VK > 0`:** Kecepatan dunia boleh melambat (`~35–45%`) saat momen baca fakta, tetapi **tidak pernah `≤ 0`** (dunia dilarang beku). Pertahankan 3 _Subject Visual Anchors_ (siluet, bodi, aksen) lintas seluruh sudut pandang.
