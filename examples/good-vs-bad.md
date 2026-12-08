# Good vs Bad — Katalog 12 Pola Kegagalan Visual (`F-01` s.d. `F-12`)

Sumber tunggal definisi kode ada di **`references/anti-ppt.md`**. Pasangan visual ringkas tersedia di **`references/visuals/shared-good-vs-bad.svg`** dan kalibrasi proporsi & sudut kamera di **`references/visuals/shared-scale-perspective.svg`**.  
Gunakan dokumen ini sebagai **rubrik diskriminatif** pada Langkah 2 (*review Beat Sheet*) dan Langkah 5 (*self-audit* sebelum penyerahan / saat revisi) untuk membedakan hasil yang **kuat** dari hasil yang **lemah secara visual** meski tanpa error JavaScript.

---

## Ringkasan 12 Pola Kegagalan Kritis (*Failure Modes*)

| Kode | Nama Pola Kegagalan | Gaya Terdampak | Tingkat Bahaya |
|---|---|---|---|
| **F-01** | *Slide Section Cross-Fade* (`<section>` fade-in/out) | Semua gaya | **KRITIS — Wajib Rombak** |
| **F-02** | *Text Overload / Caption Leak* (3+ tingkat teks / caption di Stage) | Semua gaya | **KRITIS — Wajib Perbaiki** |
| **F-03** | *Sparse Scene / Slideshow* (1 gambar + 1 kalimat / `< 10` gerak) | Stage · Collage | **KRITIS — Wajib Rombak** |
| **F-04** | *Miniature Zoom Violation* (zoom `< 1,08` di peta raksasa) | Cartoon Stage | **KRITIS — Wajib Perbaiki** |
| **F-05** | *Ken Burns / Static World* (hanya zoom/pan `1.0 → 1.05`) | Semua gaya | **KRITIS — Wajib Rombak** |
| **F-06** | *Floating / Detached Rig* (kaki melayang / sendi lepas) | Cartoon Stage | **KRITIS — Wajib Perbaiki** |
| **F-07** | *Dashboard Inset Violation* (mini-map / gauge mengambang) | Continuous Action | **KRITIS — Wajib Rombak** |
| **F-08** | *Continuity Break / Frozen World* (arah berbalik / `v = 0` saat baca) | Action · Stage | **TINGGI — Wajib Perbaiki** |
| **F-09** | *Flat Collage / Lost Shadow* (tanpa `.cut-body` / cutout beku) | Cartoon Collage | **KRITIS — Wajib Perbaiki** |
| **F-10** | *Camera-Text Timing Clash* (`say()` sebelum `home()` selesai) | Cartoon Collage | **TINGGI — Wajib Perbaiki** |
| **F-11** | *Micro-Text / Spatial Leak / 9:16 Crop* (teks efektif `< 30 px` pasca-`.safe` / bocor) | Semua gaya | **TINGGI — Wajib Perbaiki** |
| **F-12** | *Broken Scale / Flat Horizon* (proporsi mainan & panggung 2D datar) | Stage · Action | **TINGGI — Wajib Perbaiki** |

---

## Bedah Kontrastif per Kelompok Pola Kegagalan

### F-01 s.d. F-05 — *Anti-Slide, Kepadatan Aksi, & Dinamika Kamera*
- **Contoh BURUK (Tolak):**
  - **F-01:** Menggunakan `<section>` yang diganti via `autoAlpha`/`opacity` tiap 6 detik.
  - **F-02:** Latar polos dengan judul + subjudul + 3 bullet + badge, atau menaruh subtitle/caption overlay di bawah layar Cartoon Stage.
  - **F-03:** Di Cartoon Collage hanya menaruh `1 cutout + 1 kalimat` lalu pindah area; di Cartoon Stage hanya ada 3–4 objek bergerak atau tokoh berdiri di depan papan grafik statis.
  - **F-04:** Membangun peta raksasa 20.000 px dan men-zoom `< 1,08` di Cartoon Stage sehingga rumah/tokoh tampak miniatur.
  - **F-05:** Seluruh adegan hanya berupa gambar diam yang di-scale pelan `1.0 → 1.05` (Ken Burns) tanpa aksi dunia nyata.
- **Contoh BENAR (Terima):**
  - **Cartoon Stage:** Panggung penuh 3 bidang kedalaman (BG/MG/FG), zoom logaritmik `1,08–1,95×`, ≥10 benda bergerak bermakna (asap, kipas, aliran pipa, jarum, daun, awan), **nol caption**, teks hanya diegetik.
  - **Cartoon Collage:** Akresi **3–5 elemen bertahap** mengikuti frasa VO, transisi `into/settle` di atas dunia kertas yang sama.
  - **Batas Ambang (*Acceptable vs Weak*):** Menaruh 10 lingkaran dekoratif berkedip acak tetap *lemah*; setiap dari ≥10 gerak harus punya peran naratif/atmosfer.
- **Cek di `?debug=1`:** Klik **Audit** (cek nol `<section>`, nol HTML overlay di Stage, zoom `≥ 1.08`, kepadatan animasi) & scrub ke titik tengah tiap adegan.

---

### F-06 — *Floating / Detached Rig* (Kaki Melayang & Sendi Lepas · Stage)
- **Contoh BURUK (Tolak):**
  - Tokoh ditaruh di tengah layar tanpa garis tanah atau tanpa elips bayangan kontak (`ch.sdJ`).
  - Leher tampak terpisah dari torso atau lengan terlepas dari bahu saat berputar karena `gsap.to(el, { rotation: ..., transformOrigin: '...' })` langsung pada `<g>` SVG.
  - Animasi `idle()` menimpa rotasi `point()`/`wave()` sehingga tangan tersentak balik ke `0°`.
- **Contoh BENAR (Terima):**
  - Telapak kaki menyentuh `y = 0` di dalam grup `place`, dengan bayangan `ch.sdJ` persis di bawah kaki yang ikut bergeser saat `walk()` dan mengecil saat `jump()`.
  - Seluruh sendi memakai proxy **`J()` aditif** (`r + rIdle`, `x + xIdle`) dengan rentang sudut wajar (`references/visuals/stage-poses-expressions.svg`).
- **Cek di `?debug=1`:** Scrub tepat di puncak gerakan `point()`, `wave()`, dan `walk()`; klik **Audit** (cek `ch.sdJ`).

---

### F-07 — *Dashboard Inset Violation* (Kartu Mini-Map / Gauge Mengambang · Action)
- **Contoh BURUK (Tolak):**
  - Pada sudut pandang `#side` Continuous Action, menempelkan kartu mini-map mengambang di pojok kanan atas, widget speedometer di pojok kanan bawah, serta teks angka + subjudul di pojok kiri atas secara bersamaan.
  - Membelah layar menjadi panel perbandingan kiri-kanan statis.
- **Contoh BENAR (Terima):**
  - Setiap sudut pandang/instrumen mengisi **100% layar penuh** dan berganti mulus lewat `whip()` (`#side → #cabin → #map → Profil → Balapan Peta`).
  - Pada `#side`, angka besar hidup di lapisan **`#deepObjs`** (di belakang subjek) sehingga subjek melintas di depannya dan menyapunya keluar.
- **Cek di `?debug=1`:** Pantau indikator `view` aktif sepanjang timeline; pastikan minimal 3 view berbeda pada video ≥45 dtk dan nol kartu inset di atas `#side`.

---

### F-08 — *Continuity Break / Frozen World* (Arah Berbalik & Dunia Beku)
- **Contoh BURUK (Tolak):**
  - 3+ adegan berturut-turut bertahan di sudut pandang yang sama.
  - Di `#side`, kendaraan melaju dari kiri → kanan, tetapi di `#map` garis rute bergerak dari kanan → kiri, atau di Panggung 2 tokoh muncul bergerak berlawanan tanpa alasan naratif.
  - Subjek berubah warna bodi atau kehilangan siluet khasnya saat pindah view.
  - Dunia berhenti total (`vAt(t) = 0`) saat angka sedang dibaca.
- **Contoh BENAR (Terima):**
  - Arah layar konsisten **kiri → kanan** (180-degree rule) lintas adegan & peta; 3 *Subject Anchor* (warna bodi + garis `--accent`, siluet khas, ikon peta) identik di seluruh view.
  - Saat angka dibaca, kecepatan diturunkan ke ~35–45% agar dunia tetap mengalir halus.
- **Cek di `?debug=1`:** Klik **Audit** (`vAt(t) > 0`), scrub bolak-balik di setiap `whip()` / `slide()`, dan verifikasi arah pandang & identitas subjek.

---

### F-09 & F-10 — *Flat Collage / Lost Shadow & Camera-Text Timing Clash* (Collage)
- **Contoh BURUK (Tolak):**
  - **F-09:** Memasang `filter: drop-shadow(...)` pada node `.cut` yang sama dengan `blurTween()` → bayangan kertas hilang permanen begitu `fly()` selesai; atau cutout diam beku / bergerak serempak seperti robot; atau masih ada kotak putih latar di cutout.
  - **F-10:** Memulai `say()` / `label()` ketika kamera `home()` masih bergerak mundur (`z !== 1.0`) → teks berebut fokus dan tampak terpotong.
- **Contoh BENAR (Terima):**
  - **F-09:** `.cut` khusus posisi/transform/motion-blur; **`.cut-body`** di dalamnya memegang `filter: drop-shadow(...)`. Tiap cutout punya ayunan hidup `±22–28 px` dengan durasi/fase berbeda.
  - **F-10:** Ikuti urutan kanonik `CU/into → look → home → (+0,1s) say → into`; `say()`, `draw()`, dan `label()` selalu mulai minimal **`+0,1 dtk` setelah `home()` selesai (`z = 1.0`)**.
- **Cek di `?debug=1`:** Klik **Audit** (cek `.cut-body` utuh dan `z === 1.00` di setiap titik mulai `say()`).

---

### F-11 — *Micro-Text / Spatial Leak / 9:16 Edge Crop* (Ukuran Font Efektif & Ruang)
- **Contoh BURUK (Tolak):**
  - Menyetel `font-size: 30px` pada elemen di dalam `.safe { transform: scale(.78); }` → ukuran tampil efektifnya jatuh menjadi `~23,4 px` (tetapi lolos pemeriksaan `getComputedStyle().fontSize` mentah!).
  - Jarak antar area Cartoon Collage terlalu sempit (`dx < 2200`) sehingga pinggiran cutout area berikutnya bocor masuk ke sudut layar saat `home()`.
  - Lupa memanggil `sizeWorld(...)` sehingga muncul tepi hitam pekat di pinggir kertas saat kamera bergerak `into()`.
  - Pada rasio `9:16`, kepala tokoh atau teks menempel di zona UI atas (`±190 px`), bawah (`±230 px`), atau strip ikon UI kanan (`±160 px`).
- **Contoh BENAR (Terima):**
  - Semua teks memiliki ukuran **efektif pasca-transform** `≥ 30 px` (`≥ 34 px` diegetik Stage). Di dalam `.safe { scale(.78) }`, gunakan `font-size` pra-scale **`≥ 39 px`** (atau **`≥ 44 px`** untuk teks diegetik Stage).
  - Cartoon Collage memakai grid zig-zag `dx = 2600 px, dy = 1700 px` (`16:9`) / `dx = 2200 px, dy = 2600 px` (`9:16`) + `sizeWorld(minX, minY, maxX, maxY)` (margin otomatis `±1600 px`).
  - Format `9:16` membungkus **konten fokus saja** (bukan latar belakang atau `#world`) dalam `.safe` atau menyusun koordinat vertikal langsung di area aman, dengan latar penuh 100%.
- **Cek di `?debug=1`:** Klik **Audit** (otomatis mengukur `effectiveFontPx()`, batas `.paper`, dan bbox zona UI `9:16`), aktifkan overlay **Safe**, dan scrub seluruh transisi `into()`.

---

### F-12 — *Broken Scale / Flat Horizon* (Proporsi Mainan & Panggung Datar)
- **Contoh BURUK (Tolak):**
  - Tinggi tokoh dewasa lebih tinggi daripada pintu rumah di belakangnya, atau mobil sedan di sebelah tokoh hanya setinggi lutut seperti mobil mainan.
  - Gedung bertingkat, gardu listrik, atau pohon besar diperkecil paksa agar seluruh atapnya muat di dalam bingkai `1080 px`.
  - Semua bangunan digambar sebagai persegi datar 2D tanpa sisi kedalaman, tanah hanya berupa garis horizontal datar, serta tidak ada variasi sudut kamera (*Eye-Level* datar di seluruh panggung).
  - Di **Continuous Action**, semua lapisan parallax bergerak dengan rasio kecepatan hampir sama sehingga jarak jauh-dekat terasa menempel datar.
- **Contoh BENAR (Terima):**
  - Mengunci jangkar **`1 H`** (dewasa `≈ 330–345 px`, `baseScale: 0.58–0.64`, default `0.60`): pintu standar `1,24 H` (`~400–420 px`), mobil sedan `0,87 H × 2,55 H` (atap sejajar dada–bahu tokoh), bus/truk `1,85 H`, dan bangunan 1 lantai `1,95–2,6 H`.
  - Objek raksasa (gedung bertingkat, menara, gardu) menerapkan ***Architectural Cropping*** + ***Low-Angle*** + ***Vertical Tilt*** kamera ke atas — tanpa pernah menurunkan zoom di bawah `1,08×`.
  - Bangunan menampilkan sisi kedalaman **2.5D** lebih gelap (`sh(hex, 0.85)`), bidang jalan/halaman trapesium mengarah ke garis cakrawala, atmosfer BG lebih pudar, dan bingkai FG gelap di tepi bawah/sudut.
  - Di **Continuous Action**, rasio kecepatan `strip()` berjenjang wajar mengikuti jarak nyata (`0.06 → 0.16 → 0.36 → 0.64 → 0.95–1.00 → 1.40–1.55`). *(Catatan: Cartoon Collage dikecualikan untuk skala metaforis/editorial yang disengaja, selama hierarki ukuran utama vs pendukung tetap jernih.)*
- **Cek di `?debug=1`:** Scrub ke shot terlebar tiap panggung/view dan bandingkan tinggi tokoh terhadap pintu, kendaraan, dan bangunan menggunakan **`references/visuals/shared-scale-perspective.svg`**.
