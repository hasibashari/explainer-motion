# QC Audit Scorecard — 3 Audit Independen & Verifikasi Jujur (v3.1)

Gunakan kartu skor ini **sebelum menyerahkan output** (`index.html` single-file atau proyek modular) kepada pengguna — baik pada proyek baru maupun **Mode Revisi / Upgrade**. Sebuah output hanya layak diserahkan bila **Audit 1 (Code Correctness)**, **Audit 2 (Visual Correctness & `F-01..F-10` + `Ref-01..Ref-05`)**, dan **Audit 3 (Integration, Regression, & Kejujuran Status Verifikasi)** seluruhnya terisi akurat. Jika ada kegagalan visual, rujuk resep perbaikan di `examples/before-after.md`.

> **Hukum Kejujuran Verifikasi (_Zero-Fabrication Telemetry_):** Dilarang keras menandai `VERIFIED_IN_BROWSER` atau mengklaim ekspor video selesai bila agent **tidak** benar-benar mengeksekusi browser nyata / encoder. Pada lingkungan tanpa browser runner otomatis, selesaikan seluruh audit statis (`VERIFIED_STATIC`), tandai `MANUAL_BROWSER_CHECK_REQUIRED`, dan berikan panduan uji singkat `?debug=1` untuk pengguna.

---

## Informasi Proyek

- **Topik:** `[isi topik]`
- **Jalur / Engine Terpilih:** `[ ] Cartoon Stage (SVG+GSAP)` · `[ ] Continuous Action (SVG+GSAP)` · `[ ] CSS / WAAPI Motion (0-dep)` · `[ ] Canvas 2D Procedural (0-dep)` · `[ ] WebGL2 / GLSL / Three.js (Modular)`
- **Profil Output:** `[ ] Single-File Standalone` · `[ ] Modular Project`
- **Rasio & Durasi:** `[16:9 / 9:16]` · `[__ detik]` · **Total Kata VO:** `[__ kata]` _(patokan 2,2–2,5 kata/dtk)_
- **Status Gerbang Fase 1:** `[ ] Proyek Baru: ACC user` · `[ ] Proyek Baru: Bypass eksplisit` · `[ ] Mode Revisi / Upgrade`

---

## Audit 1 — Code Correctness Audit (Statis, Arsitektur, & Lifecycle)

| #   | Pemeriksaan Teknis                               | Kriteria Lolos                                                                                                                                                                                                                           | Status      | Catatan / Perbaikan |
| --- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | ------------------- |
| 1   | **Right-Sizing & Versi Library**                 | Stack sesuai `references/tech-selection-matrix.md` (tidak overkill); versi library & API resmi terverifikasi (`GSAP 3.12.5` ber-SRI + guard offline, `Three.js r160+` tanpa API deprecated, atau 0-dep offline murni)                    | `[ ] LOLOS` |                     |
| 2   | **Validasi Sintaks & Kompilasi**                 | Seluruh blok `<script>` inline lolos parser (`vm.Script` / TypeScript / kompilasi GLSL `gl.getShaderParameter`) tanpa galat                                                                                                              | `[ ] LOLOS` |                     |
| 3   | **Determinisme 100%**                            | Nol `Date.now()`, `performance.now()`, atau `Math.random()` di jalur render/timeline; keacakan memakai PRNG ber-seed `createRng(seed)` dan `seek(t)` selalu menghasilkan frame identik                                                   | `[ ] LOLOS` |                     |
| 4   | **Lifecycle: `resize()`, `dispose()`, & Memori** | Resize kanvas/renderer aman (DPR clamp `≤ 2` pada Canvas/WebGL); `window.OPENER.dispose()` melepas listener, ticker/rAF, serta geometry/material/texture/shader GPU tanpa leak                                                           | `[ ] LOLOS` |                     |
| 5   | **Aksesibilitas (`prefers-reduced-motion`)**     | Gerak berlebih/blur/kamera diredam saat `prefers-reduced-motion: reduce`, dan otomatis nonaktif ketika mode rekam `?clean=1`                                                                                                             | `[ ] LOLOS` |                     |
| 6   | **Paritas Runtime, SFX, & Mode Putar**           | `DEFAULT_RATIO`, `window.OPENER` (`seek`, `play`, `pause`, `audit`, `audio`, `dispose`), `BEATS`, `SFX` (URL _open-source_ CC0), `?debug=1` (termasuk tombol toggle `Audio`), dan `?clean=1` utuh; `?clean=1` senyap bersih tanpa player | `[ ] LOLOS` |                     |

---

## Audit 2 — Visual Correctness Audit (`F-01..F-10` & `Ref-01..Ref-05`)

### A. 10 Pola Kegagalan Kanonik (`references/anti-ppt.md`)

| Kode     | Pola Kegagalan yang Dicek                      | Kriteria Lolos                                                                                                                                                                                                                                        | Status            |
| -------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| **F-01** | _Slide Section Cross-Fade_                     | Tidak ada `<section>` yang diganti via `autoAlpha`/`opacity`; transisi memakai `cut`/`slide`, `whip`, atau koreografi kontinu                                                                                                                         | `[ ] LOLOS`       |
| **F-02** | _Text Overload / Caption Leak_                 | Maksimum 2 tingkat teks per layar; khusus Cartoon Stage **nol caption** (hanya teks diegetik)                                                                                                                                                         | `[ ] LOLOS`       |
| **F-03** | _Sparse Scene / Slideshow_ _(Stage)_           | Cartoon Stage memiliki **≥ 12 benda bergerak** bermakna + **3 lapis lingkungan hidup (BG aktif + MG kaya konteks + FG framing)** per panggung (_Action-over-Chart_)                                                         | `[ ] LOLOS / N/A` |
| **F-04** | _Miniature Zoom Violation_ _(Stage)_           | Rentang zoom logaritmik seluruh panggung `1,08× – 1,95×` (nol frame miniatur `< 1,08`)                                                                                                                                                                | `[ ] LOLOS / N/A` |
| **F-05** | _Ken Burns / Static World_                     | Bukan sekadar zoom/pan halus `1.0 → 1.05`; ada aksi dunia nyata atau perubahan visual bermakna tiap detik                                                                                                                                             | `[ ] LOLOS`       |
| **F-06** | _Floating / Detached Rig_ _(Stage)_            | Telapak kaki menyentuh `y=0`, `ch.sdJ` ikut gerak, semua sendi pakai `J()` aditif (nol `transformOrigin` GSAP)                                                                                                                                        | `[ ] LOLOS / N/A` |
| **F-07** | _Dashboard Inset Violation_ _(Action)_         | Nol kartu mini-map/gauge mengambang atau panel split kiri-kanan di atas `#side`; tiap sudut pandang 100% full-frame via `whip()`; angka di `#deepObjs`                                                                                                | `[ ] LOLOS / N/A` |
| **F-08** | _Continuity Break / Frozen World_              | Tidak ada 3+ sudut sama berurutan; arah gerak konsisten kiri→kanan; 3 _Subject Anchor_ terjaga; kecepatan tidak pernah `0` saat baca (~35–45%)                                                                                                        | `[ ] LOLOS / N/A` |
| **F-09** | _Micro-Text / 9:16 Edge Crop_                  | Teks efektif pasca-`.safe` `≥ 30 px` (`≥ 34 px` diegetik Stage); latar penuh tanpa tepi hitam; bebas zona UI `9:16` (atas `9.9%`, bawah `12.1%`, kanan `16%`)                                                                                         | `[ ] LOLOS`       |
| **F-10** | _Broken Scale / Flat Horizon_ _(Stage/Action)_ | Proporsi mengikuti jangkar tunggal `1 H = 342 px` (dudukan kursi `0,27 H`, meja `0,44 H`, pintu `1,16–1,24 H`, mobil `~0,87 H`, _Architectural Cropping_); sudut kamera, cakrawala, _Color Script 70–20–10_, & arah cahaya/_2-tone shading_ konsisten | `[ ] LOLOS / N/A` |

### B. Validasi Referensi Visual, Pseudo-2.5D, & Fisika Objek (`Ref-01..Ref-05`)

| Kode       | Pemeriksaan Referensi & Objek         | Kriteria Lolos                                                                                                                                                                                                                                    | Status      |
| ---------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| **Ref-01** | _Validasi Referensi Pra-Pakai_        | Seluruh referensi eksternal telah diverifikasi di §1B; nol status `[MISSING]` / `[CONFLICTING]` / `[INVALID/INSUFFICIENT]` yang lolos ke produksi tanpa klarifikasi user                                                                          | `[ ] LOLOS` |
| **Ref-02** | _Identitas Inti Objek Utuh_           | Setiap objek (kipas, pohon, furnitur, bangunan, properti) mempertahankan siluet & anatomi fungsional aslinya (terbaca `≤ 0,5 dtk`), bukan simbol primitif polos                                                                                   | `[ ] LOLOS` |
| **Ref-03** | _Pseudo-2.5D Berbasis Vektor 2D_      | Untuk ilustrasi/explainer 2D, referensi objek 3D diterjemahkan lewat perspektif visual 2D (`sh()`, ketebalan tepi, _foreshortening_, oklusi lapis) — **bukan** render 3D realistis/PBR (kecuali jalur 3D WebGL/Three.js dipilih eksplisit di §1C) | `[ ] LOLOS` |
| **Ref-04** | _Fisika, Cahaya, & Angin Konsisten_   | Sisi gelap, bayangan jatuh, & pantulan kaca searah _Light Direction Anchor_; awan, daun/cabang ber-fase, asap (`drift` x+y), & hembusan kipas searah _Wind/Airflow Anchor_; pivot putar/engsel akurat                                             | `[ ] LOLOS` |
| **Ref-05** | _Konsistensi LOD & Gaya Lintas-Objek_ | Kepadatan detail setara antarobjek di bidang kedalaman sama; tidak mencampur kepala vektor `character()` dengan kepala raster `HEADS` dalam satu video                                                                                            | `[ ] LOLOS` |

### C. Cek Spesifik Stack / Gaya (Centang Hanya yang Dipilih)

- **Cartoon Stage:**
  - [ ] _Color Script 70–20–10_, _Light Direction Anchor_, _Wind Anchor_, & _2-tone split shading_ konsisten; pose kunci lolos uji _Silhouette-First_
  - [ ] Palet _lineless flat_ bersih tanpa tekstur kertas/grain; `idle()` aktif tanpa bentrok dengan aksi lengan/kepala
- **Continuous Action:**
  - [ ] Pemisahan kedalaman _Color Script_ antar lapis parallax, _technical vector stroke_ seragam (`4–6 px`), & arah cahaya/pantulan kaca konsisten lintas sudut pandang
  - [ ] Tidak ada `setAttribute('visibility', 'visible')` pada anak `.view` (pakai `removeAttribute`); angka berubah memakai `font-variant-numeric: tabular-nums`
- **CSS / WAAPI Motion (0-Dep):**
  - [ ] Hanya menganimasikan properti compositor-friendly (`transform`, `opacity`, `clip-path`); nol layout thrashing (`top`/`left`/`width`/`height`)
  - [ ] Semua animasi WAAPI disinkronkan via `currentTime = t * 1000` sehingga scrub deterministik 100%
- **Canvas 2D Procedural (0-Dep):**
  - [ ] Nol alokasi objek/array besar di dalam fungsi `drawScene(ctx, t)`; DPR clamp `≤ 2`; partikel/gelombang pure-function dari waktu `t` + `createRng(seed)`
- **WebGL2 / GLSL / Three.js (Modular — `references/webgl-three-standards.md`):**
  - [ ] `SRGBColorSpace` + tone mapping konsisten; `InstancedMesh` untuk repetisi `> 20`; `renderer.compile()` sebelum frame 0; handler `webglcontextlost`; anti-`NaN` di GLSL

---

## Audit 3 — Integration, Regression, & Status Verifikasi Jujur

### A. Integrasi & Regresi

- [ ] **Sinkronisasi Fase 1 & SFX:** Total durasi `DUR`, timestamp adegan, array `BEATS`, dan array `SFX` 100% sinkron dengan `production-brief.md` dan `vo-script.md`
- [ ] **Anti-Degradasi Banyak Panggung:** Panggung akhir tetap memenuhi `≥ 12` benda bergerak + 3 lapis lingkungan BG/MG/FG (`F-03`); proyek `> 90` dtk telah memakai Mode _Multi-Chapter_ (±60–90 dtk/bab), dan panggung banyak dalam 1 file memakai `addStage()` terisolasi
- [ ] **Uji Regresi Pasca-Revisi:** Setiap perbaikan bug diverifikasi ulang tidak memecah determinisme `seek(t)`, transisi, atau rasio `9:16`
- [ ] **Panduan Uji Manual Browser User:** Cantumkan instruksi membuka `?debug=1` → klik **Audit** & toggle **Audio** (untuk menguji sinkronisasi SFX CC0 eksternal), uji toggle **Safe** (jika `9:16`), scrub di titik transisi, dan uji `?clean=1` sebelum rekam

### B. Status Verifikasi Jujur (Wajib Pilih Sesuai Fakta Eksekusi)

- [ ] **`VERIFIED_STATIC`** — Validasi sintaks (`vm.Script`/compiler), paritas runtime, determinisme, dan audit kode selesai tanpa galat.
- [ ] **`MANUAL_BROWSER_CHECK_REQUIRED`** — Lingkungan agent tidak menjalankan browser nyata; verifikasi render visual & tombol **Audit** di `?debug=1` diserahkan ke browser user.
- [ ] **`VERIFIED_IN_BROWSER`** — _(Hanya boleh dicentang jika agent benar-benar membuka dan memeriksa render di browser nyata + `window.OPENER.audit()` nol warning.)_
- [ ] **`EXPORT_NOT_RUN`** — Pipeline ekspor video/FFmpeg tidak dijalankan pada sesi ini; output berupa kode siap putar/rekam di browser (`?clean=1`).

---

## Keputusan Final

- [ ] **SIAP DISERAHKAN:** Kirim output kode siap putar + naskah VO lengkap & ringkasan Beat Sheet ber-timestamp + status verifikasi jujur di pesan penutup.
- [ ] **PERLU REVISI:** Catat kode kegagalan (`F-__` / `Ref-__` / Audit 1), terapkan perbaikan struktural, lalu ulangi audit & uji regresi.
