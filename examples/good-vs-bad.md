# Good vs Bad — Katalog 10 Pola Kegagalan Visual (`F-01` s.d. `F-10`)

Sumber tunggal definisi kode ada di **`references/anti-ppt.md`**. Ringkasan visual dalam Markdown tersedia di **`references/visuals-digest.md`** (`VIS-SHARED-GVB` dan `VIS-SHARED-SCALE` untuk kalibrasi proporsi & sudut kamera).  
Gunakan dokumen ini sebagai **rubrik diskriminatif** pada Langkah 2 (_review Beat Sheet_) dan Langkah 5 (_self-audit_ sebelum penyerahan / saat revisi) untuk membedakan hasil yang **kuat** dari hasil yang **lemah secara visual** meski tanpa error JavaScript.

---

## Ringkasan 10 Pola Kegagalan Kritis (_Failure Modes_)

| Kode     | Nama Pola Kegagalan                                                                        | Gaya Terdampak    | Tingkat Bahaya              |
| -------- | ------------------------------------------------------------------------------------------ | ----------------- | --------------------------- |
| **F-01** | _Slide Section Cross-Fade_ (`<section>` fade-in/out)                                       | Semua gaya        | **KRITIS — Wajib Rombak**   |
| **F-02** | _Text Overload / Caption Leak_ (3+ tingkat teks / caption di Stage)                        | Semua gaya        | **KRITIS — Wajib Perbaiki** |
| **F-03** | _Sparse Scene / Slideshow_ (`< 10` benda bergerak / tokoh diam di samping papan grafik)    | Cartoon Stage     | **KRITIS — Wajib Rombak**   |
| **F-04** | _Miniature Zoom Violation_ (zoom `< 1,08` di peta raksasa)                                 | Cartoon Stage     | **KRITIS — Wajib Perbaiki** |
| **F-05** | _Ken Burns / Static World_ (hanya zoom/pan `1.0 → 1.05`)                                   | Semua gaya        | **KRITIS — Wajib Rombak**   |
| **F-06** | _Floating / Detached Rig_ (kaki melayang / sendi lepas)                                    | Cartoon Stage     | **KRITIS — Wajib Perbaiki** |
| **F-07** | _Dashboard Inset Violation_ (mini-map / gauge mengambang)                                  | Continuous Action | **KRITIS — Wajib Rombak**   |
| **F-08** | _Continuity Break / Frozen World_ (arah berbalik / `v = 0` saat baca)                      | Action · Stage    | **TINGGI — Wajib Perbaiki** |
| **F-09** | _Micro-Text / 9:16 Edge Crop_ (teks efektif `< 30 px` pasca-`.safe` / terpotong UI `9:16`) | Semua gaya        | **TINGGI — Wajib Perbaiki** |
| **F-10** | _Broken Scale / Flat Horizon_ (proporsi mainan & panggung 2D datar)                        | Stage · Action    | **TINGGI — Wajib Perbaiki** |

---

## Bedah Kontrastif per Kelompok Pola Kegagalan

### F-01 s.d. F-05 — _Anti-Slide, Kepadatan Aksi, & Dinamika Kamera_

- **Contoh BURUK (Tolak):**
  - **F-01:** Menggunakan `<section>` yang diganti via `autoAlpha`/`opacity` tiap 6 detik.
  - **F-02:** Latar polos dengan judul + subjudul + 3 bullet + badge, atau menaruh subtitle/caption overlay di bawah layar Cartoon Stage.
  - **F-03:** Di Cartoon Stage hanya ada 3–4 objek bergerak atau tokoh berdiri diam di depan papan grafik statis.
  - **F-04:** Membangun peta raksasa 20.000 px dan men-zoom `< 1,08` di Cartoon Stage sehingga rumah/tokoh tampak miniatur.
  - **F-05:** Seluruh adegan hanya berupa gambar diam yang di-scale pelan `1.0 → 1.05` (Ken Burns) tanpa aksi dunia nyata.
- **Contoh BENAR (Terima):**
  - **Cartoon Stage:** Panggung penuh 3 bidang kedalaman hidup (BG aktif + MG kaya konteks + FG framing), zoom logaritmik `1,08–1,95×`, ≥12 benda bergerak bermakna (asap, kipas, aliran pipa, jarum, daun, awan), **nol caption**, teks hanya diegetik.
  - **Continuous Action:** Dunia parallax mengalir kontinu `D(t)` dengan pergantian sudut pandang full-frame via `whip()`.
  - **Batas Ambang (_Acceptable vs Weak_):** Menaruh 10 lingkaran dekoratif berkedip acak tetap _lemah_; setiap dari ≥10 gerak harus punya peran naratif/atmosfer.
- **Cek di `?debug=1`:** Klik **Audit** (cek nol `<section>`, nol HTML overlay di Stage, zoom `≥ 1.08`, kepadatan animasi) & scrub ke titik tengah tiap adegan.

---

### F-06 — _Floating / Detached Rig_ (Kaki Melayang & Sendi Lepas · Stage)

- **Contoh BURUK (Tolak):**
  - Tokoh ditaruh di tengah layar tanpa garis tanah atau tanpa elips bayangan kontak (`ch.sdJ`).
  - Leher tampak terpisah dari torso atau lengan terlepas dari bahu saat berputar karena `gsap.to(el, { rotation: ..., transformOrigin: '...' })` langsung pada `<g>` SVG.
  - Animasi `idle()` menimpa rotasi `point()`/`wave()` sehingga tangan tersentak balik ke `0°`.
- **Contoh BENAR (Terima):**
  - Telapak kaki menyentuh `y = 0` di dalam grup `place`, dengan bayangan `ch.sdJ` persis di bawah kaki yang ikut bergeser saat `walk()` dan mengecil saat `jump()`.
  - Seluruh sendi memakai proxy **`J()` aditif** (`r + rIdle`, `x + xIdle`) dengan rentang sudut wajar (`references/visuals-digest.md` `VIS-STAGE-POSE`).
- **Cek di `?debug=1`:** Scrub tepat di puncak gerakan `point()`, `wave()`, dan `walk()`; klik **Audit** (cek `ch.sdJ`).

---

### F-07 — _Dashboard Inset Violation_ (Kartu Mini-Map / Gauge Mengambang · Action)

- **Contoh BURUK (Tolak):**
  - Pada sudut pandang `#side` Continuous Action, menempelkan kartu mini-map mengambang di pojok kanan atas, widget speedometer di pojok kanan bawah, serta teks angka + subjudul di pojok kiri atas secara bersamaan.
  - Membelah layar menjadi panel perbandingan kiri-kanan statis.
- **Contoh BENAR (Terima):**
  - Setiap sudut pandang/instrumen mengisi **100% layar penuh** dan berganti mulus lewat `whip()` (`#side → #cabin → #map → Profil → Balapan Peta`).
  - Pada `#side`, angka besar hidup di lapisan **`#deepObjs`** (di belakang subjek) sehingga subjek melintas di depannya dan menyapunya keluar.
- **Cek di `?debug=1`:** Pantau indikator `view` aktif sepanjang timeline; pastikan minimal 3 view berbeda pada video ≥45 dtk dan nol kartu inset di atas `#side`.

---

### F-08 — _Continuity Break / Frozen World_ (Arah Berbalik & Dunia Beku)

- **Contoh BURUK (Tolak):**
  - 3+ adegan berturut-turut bertahan di sudut pandang yang sama.
  - Di `#side`, kendaraan melaju dari kiri → kanan, tetapi di `#map` garis rute bergerak dari kanan → kiri, atau di Panggung 2 tokoh muncul bergerak berlawanan tanpa alasan naratif.
  - Subjek berubah warna bodi atau kehilangan siluet khasnya saat pindah view.
  - Dunia berhenti total (`vAt(t) = 0`) saat angka sedang dibaca.
- **Contoh BENAR (Terima):**
  - Arah layar konsisten **kiri → kanan** (180-degree rule) lintas adegan & peta; 3 _Subject Anchor_ (warna bodi + garis `--accent`, siluet khas, ikon peta) identik di seluruh view.
  - Saat angka dibaca, kecepatan diturunkan ke ~35–45% agar dunia tetap mengalir halus.
- **Cek di `?debug=1`:** Klik **Audit** (`vAt(t) > 0`), scrub bolak-balik di setiap `whip()` / `slide()`, dan verifikasi arah pandang & identitas subjek.

---

### F-09 — _Micro-Text / 9:16 Edge Crop_ (Ukuran Font Efektif & Ruang)

- **Contoh BURUK (Tolak):**
  - Menyetel `font-size: 30px` pada elemen di dalam `.safe { transform: scale(.78); }` → ukuran tampil efektifnya jatuh menjadi `~23,4 px` (tetapi lolos pemeriksaan `getComputedStyle().fontSize` mentah!).
  - Pada rasio `9:16`, kepala tokoh, panel, atau teks menempel di zona UI atas (`±190 px`), bawah (`±230 px`), atau strip ikon UI kanan (`±160 px`), atau latar belakang tidak mengisi penuh `H = 1920` sehingga muncul tepi hitam.
- **Contoh BENAR (Terima):**
  - Semua teks memiliki ukuran **efektif pasca-transform** `≥ 30 px` (`≥ 34 px` diegetik Stage). Di dalam `.safe { scale(.78) }`, gunakan `font-size` pra-scale **`≥ 39 px`** (atau **`≥ 44 px`** untuk teks diegetik Stage).
  - Format `9:16` membungkus **konten fokus saja** (bukan latar belakang atau `#world`) dalam `.safe` atau menyusun koordinat vertikal langsung di area aman, dengan latar penuh 100%.
- **Cek di `?debug=1`:** Klik **Audit** (otomatis mengukur `effectiveFontPx()` dan bbox zona UI `9:16`), aktifkan overlay **Safe**, dan scrub seluruh adegan.

---

### F-10 — _Broken Scale / Flat Horizon_ (Proporsi Mainan & Panggung Datar)

- **Contoh BURUK (Tolak):**
  - Tinggi tokoh dewasa lebih tinggi daripada pintu rumah di belakangnya, atau mobil sedan di sebelah tokoh hanya setinggi lutut seperti mobil mainan.
  - Gedung bertingkat, gardu listrik, atau pohon besar diperkecil paksa agar seluruh atapnya muat di dalam bingkai `1080 px`.
  - Semua bangunan digambar sebagai persegi datar 2D tanpa sisi kedalaman, tanah hanya berupa garis horizontal datar, serta tidak ada variasi sudut kamera (_Eye-Level_ datar di seluruh panggung).
  - Di **Continuous Action**, semua lapisan parallax bergerak dengan rasio kecepatan hampir sama sehingga jarak jauh-dekat terasa menempel datar.
- **Contoh BENAR (Terima):**
  - Mengunci jangkar **`1 H`** (dewasa `≈ 330–345 px`, `baseScale: 0.58–0.64`, default `0.60`): pintu standar `1,24 H` (`~400–420 px`), mobil sedan `0,87 H × 2,55 H` (atap sejajar dada–bahu tokoh), bus/truk `1,85 H`, dan bangunan 1 lantai `1,95–2,6 H`.
  - Objek raksasa (gedung bertingkat, menara, gardu) menerapkan **_Architectural Cropping_** + **_Low-Angle_** + **_Vertical Tilt_** kamera ke atas — tanpa pernah menurunkan zoom di bawah `1,08×`.
  - Bangunan menampilkan sisi kedalaman **2.5D** lebih gelap (`sh(hex, 0.85)`), bidang jalan/halaman trapesium mengarah ke garis cakrawala, atmosfer BG lebih pudar, dan bingkai FG gelap di tepi bawah/sudut.
  - Di **Continuous Action**, rasio kecepatan `strip()` berjenjang wajar mengikuti jarak nyata (`0.06 → 0.16 → 0.36 → 0.64 → 0.95–1.00 → 1.40–1.55`).
- **Cek di `?debug=1`:** Scrub ke shot terlebar tiap panggung/view dan bandingkan tinggi tokoh terhadap pintu, kendaraan, dan bangunan menggunakan **`references/visuals-digest.md`** (`VIS-SHARED-SCALE`).
