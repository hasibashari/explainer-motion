# QC Audit Scorecard — Validasi Dua Lapis (Langkah 5 & Mode Revisi)

Gunakan kartu skor ini **sebelum menyerahkan `index.html`** kepada pengguna (baik pada proyek baru maupun **Mode Revisi / Upgrade**). Sebuah output hanya layak diserahkan bila **Lapis 1 (Teknis `?debug=1`)** DAN **Lapis 2 (Kualitatif & Anti-Kegagalan `F-01..F-12` — sumber tunggal `references/anti-ppt.md`)** seluruhnya berstatus **LOLOS**. Jika ada 1 poin gagal, rujuk resep perbaikan di `examples/before-after.md`.

---

## Informasi Proyek
- **Topik:** `[isi topik]`
- **Gaya Terpilih:** `[ ] Cartoon Stage` · `[ ] Continuous Action` · `[ ] Cartoon Collage`
- **Rasio & Durasi:** `[16:9 / 9:16]` · `[__ detik]` · **Total Kata VO:** `[__ kata]` *(patokan 2,2–2,5 kata/dtk)*
- **Status Gerbang Fase 1:** `[ ] Proyek Baru: ACC user` · `[ ] Proyek Baru: Bypass eksplisit` · `[ ] Mode Revisi / Upgrade (tanpa Fase 1)`

---

## Lapis 1 — Audit Teknis Deterministik (`?debug=1` QC HUD)

| # | Pemeriksaan Teknis | Cara Uji | Status | Catatan / Perbaikan |
|---|---|---|---|---|
| 1 | **Starter Resmi & Standalone** | Dibangun dari `assets/starter-*.html`, satu file `index.html`, jalan langsung via `file://` tanpa server/player *(butuh internet saat pertama dibuka untuk GSAP 3.12.5 ber-SRI & Google Fonts Collage/Action; guard offline aktif)* | `[ ] LOLOS` | |
| 2 | **Tombol Audit (`window.OPENER.audit()`)** | Buka `?debug=1` → klik **Audit** → nol error & nol warning merah | `[ ] LOLOS` | |
| 3 | **Determinisme 100%** | Nol `Date.now()`, `performance.now()`, atau `Math.random()` di jalur render; scrub maju-mundur di tiap transisi persis sama | `[ ] LOLOS` | |
| 4 | **Keterbacaan Efektif & Safe Area 9:16** | Semua teks berukuran **efektif** `≥ 30 px` (`≥ 34 px` diegetik Cartoon Stage) **setelah transform `.safe`** (`≥ 39 px` / `≥ 44 px` pra-scale di dalam `.safe { scale(.78) }`); jika `9:16`, aktifkan overlay **Safe** & klik **Audit** (cek `effectiveFontPx()` + bbox atas `9.9%`, bawah `12.1%`, & strip UI kanan `16%`) | `[ ] LOLOS` | |
| 5 | **Mode Putar & Rekam (`?clean=1`)** | Mode normal tanpa player & tanpa strip `BEATS`, autoplay + loop; `?clean=1` menahan bersih di frame 0 dan tombol `R`/`Space` memutar/menjeda dengan akurat | `[ ] LOLOS` | |
| 6 | **Sinkronisasi Fase 1 (`vo-script.md` & `BEATS`)** | Total durasi `DUR`, timestamp adegan, dan array `BEATS` (HUD `?debug=1`) di `index.html` 100% sinkron dengan `production-brief.md` dan `vo-script.md` yang telah disetujui | `[ ] LOLOS` | |

**Fallback Audit Statis *(Wajib jika lingkungan agent tidak memiliki browser runner)*:**
- [ ] Sintaks seluruh blok `<script>` inline lolos validasi parser (`node -e` / `vm.Script`) tanpa galat
- [ ] Nol pemakaian `Date.now()`, `performance.now()`, maupun `Math.random()` di jalur render/timeline
- [ ] Konstanta `W`/`H` & `#stage` konsisten dengan rasio; seluruh teks berukuran **efektif** `≥ 30 px` (`≥ 34 px` diegetik Stage) pasca-`.safe` (`≥ 39 px` / `≥ 44 px` pra-scale di dalam `.safe`, `F-11`); nol `<section>` slide (`F-01`)
- [ ] Sesuai gaya: seluruh `cam()`/`setCam()` Stage `≥ 1.08` (`F-04`); nol `visibility="visible"` pada anak `.view` Action & `VK` tidak `<= 0` (`F-08`); setiap `say()` Collage dijadwalkan `≥ +0,1 dtk` setelah `home()` selesai (`F-10`) & setiap `.cut` membungkus `.cut-body` (`F-09`)

---

## Lapis 2 — Audit Kualitatif & 12 Pola Kegagalan Kanonik (`references/anti-ppt.md`)

| Kode | Pola Kegagalan yang Dicek | Kriteria Lolos | Status |
|---|---|---|---|
| **F-01** | *Slide Section Cross-Fade* | Tidak ada `<section>` yang diganti via `autoAlpha`/`opacity`; transisi memakai `cut`/`slide`, `whip`, atau `into/settle` | `[ ] LOLOS` |
| **F-02** | *Text Overload / Caption Leak* | Maksimum 2 tingkat teks per layar; khusus Cartoon Stage **nol caption** (hanya teks diegetik) | `[ ] LOLOS` |
| **F-03** | *Sparse Scene / Slideshow* | Cartoon Collage akresi **3–5 elemen/area** (bukan 1 gambar + 1 kalimat); Cartoon Stage **≥ 10 benda bergerak** bermakna per panggung | `[ ] LOLOS / N/A` |
| **F-04** | *Miniature Zoom Violation* *(Stage)* | Rentang zoom logaritmik seluruh panggung `1,08× – 1,95×` (nol frame miniatur `< 1,08`) | `[ ] LOLOS / N/A` |
| **F-05** | *Ken Burns / Static World* | Bukan sekadar zoom/pan halus `1.0 → 1.05`; ada aksi dunia nyata berlangsung tiap detik | `[ ] LOLOS` |
| **F-06** | *Floating / Detached Rig* *(Stage)* | Telapak kaki menyentuh `y=0`, `ch.sdJ` ikut gerak, semua sendi pakai `J()` aditif (nol `transformOrigin` GSAP) | `[ ] LOLOS / N/A` |
| **F-07** | *Dashboard Inset Violation* *(Action)* | Nol kartu mini-map/gauge mengambang atau panel split kiri-kanan di atas `#side`; tiap sudut pandang 100% full-frame via `whip()`; angka di `#deepObjs` | `[ ] LOLOS / N/A` |
| **F-08** | *Continuity Break / Frozen World* | Tidak ada 3+ sudut sama berurutan; arah gerak konsisten kiri→kanan; 3 *Subject Anchor* terjaga; kecepatan tidak pernah `0` saat baca (~35–45%) | `[ ] LOLOS / N/A` |
| **F-09** | *Flat Collage / Lost Shadow* *(Collage)* | Setiap `.cut` (motion blur) memisahkan `.cut-body` (drop-shadow utuh pasca-`fly()`); cutout bergoyang hidup dengan fase berbeda | `[ ] LOLOS / N/A` |
| **F-10** | *Camera-Text Timing Clash* *(Collage)* | Setiap `say()`, `draw()`, dan `label()` dimulai minimal `+0,1 dtk` **setelah** `home()` selesai (`z = 1.00`) | `[ ] LOLOS / N/A` |
| **F-11** | *Micro-Text / Spatial Leak / 9:16 Crop* | Teks efektif pasca-`.safe` `≥ 30 px` (`≥ 34 px` diegetik Stage); jarak area cukup (nol bocor); `sizeWorld()` menutup penuh (nol tepi hitam); bebas zona UI `9:16` | `[ ] LOLOS` |
| **F-12** | *Broken Scale / Flat Horizon* *(Stage/Action)* | Proporsi mengikuti jangkar `1 H` (pintu `≥ 1,2 H`, mobil `~0,87 H`, *Architectural Cropping*); sudut kamera, cakrawala, *Color Script 70–20–10*, & arah cahaya/*2-tone shading* konsisten | `[ ] LOLOS / N/A` |

---

## Lapis 3 — Cek Spesifik Gaya (Centang Hanya Gaya yang Dipilih)

- **Jika Cartoon Stage:**
  - [ ] *Color Script 70–20–10*, *Light Direction Anchor*, & *2-tone split shading* konsisten; pose kunci lolos uji *Silhouette-First*
  - [ ] Palet flat bersih tanpa tekstur kertas/grain; `idle()` aktif tanpa bentrok dengan aksi lengan/kepala
- **Jika Continuous Action:**
  - [ ] Pemisahan kedalaman *Color Script* antar lapis parallax & arah cahaya/pantulan kaca konsisten lintas sudut pandang
  - [ ] Tidak ada pemakaian `setAttribute('visibility', 'visible')` pada anak view (pakai `removeAttribute`); angka berubah memakai `font-variant-numeric: tabular-nums`
- **Jika Cartoon Collage:**
  - [ ] Koreografi kamera mengikuti urutan kanonik `CU/into → look → home → (+0,1s) say → into`
  - [ ] Teks hantu `.ghost` terbaca jelas (`opacity 0,18–0,25`) dan variasi anotasi SVG terjaga

---

## Keputusan Final
- [ ] **SIAP DISERAHKAN:** Kirim `index.html` (visual murni siap rekam) + tuliskan naskah VO lengkap & ringkasan Beat Sheet ber-timestamp langsung di pesan penutup & simpan `vo-script.md`.
- [ ] **PERLU REVISI:** Catat kode kegagalan (`F-__`), terapkan perbaikan struktural dari `examples/before-after.md`, lalu ulangi audit.
