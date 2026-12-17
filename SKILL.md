---
name: explainer-motion
description: Build deterministic code-based animated explainer videos and motion graphics in HTML/CSS/WAAPI, Inline SVG + GSAP pseudo-2.5D, Canvas 2D procedural, and modular WebGL2/GLSL/Three.js (16:9 & 9:16). Use when the user asks to create or fix an "explainer video", "motion graphic", "kinetic typography", "animated explainer", "procedural canvas animation", "cartoon stage", "continuous action", "video penjelasan", "kartun edukasi", "tipografi kinetik", or web animations that feel like static PowerPoint slides.
license: MIT
metadata:
  version: '3.1.0'
---

# Explainer Motion — Multi-Engine Code-Based Video Skill (v3.1.0)

> **[WAJIB — PROTOKOL 2 FASE / HARD STOP GATE]**
>
> 1. **Proyek Baru — Wajib 2 Fase (Minimal 2 Giliran Chat):**
>    - **FASE 1 (Giliran 1 — Pra-Produksi, Tech Selection Gate, & Naskah):** Kunci 3 keputusan via Langkah Nol (lewati yang sudah disebut), pilih teknologi paling tepat & ringan (`references/tech-selection-matrix.md`), validasi referensi visual (`§1B`), lalu susun & tampilkan **`production-brief.md`** (_Style Brief + Tech Justification + Beat Sheet + Asset/Identity Manifest_) dan **`vo-script.md`** _(untuk video pendek `≤ 30 dtk`, boleh memakai versi **Brief Ringkas**)_. **BERHENTI & AKHIRI GILIRAN DI SINI** menunggu ACC/revisi user.
>    - **LARANGAN KERAS FASE 1:** **DILARANG** menyalin starter, membuat `index.html`, atau menulis kode animasi sebelum user menyetujui Fase 1 (_"oke" / "lanjut" / "setuju"_) — meskipun gaya, rasio, durasi, dan topik sudah lengkap di prompt pertama. Pengecualian proyek baru hanya bila user menulis _bypass_ eksplisit (mis. _"langsung buat `index.html` tanpa tahap brief"_).
>    - **FASE 2 (Pasca-ACC — Produksi & 3 Audit Independen):** Salin starter resmi (atau bangun struktur modular bila WebGL/Three.js/React), jalankan **3 Audit Independen** (_Code_, _Visual_, _Integration/Regression_) dengan status verifikasi jujur, lalu serahkan output + `vo-script.md` final.
> 2. **Mode Revisi / Upgrade `index.html` yang Sudah Ada (TANPA Hard Stop Gate):**
>    - Jika user meminta perbaikan bug, upgrade motion/timing/warna/UI, atau adaptasi rasio pada proyek yang sudah ada, **lewati Fase 1**: langsung sunting kode (perbarui `vo-script.md` bila durasi/narasi berubah), lalu **wajib** jalankan **3 Audit Independen + Uji Regresi** (`templates/qc-audit-scorecard.md` + `examples/before-after.md`).
>    - _Kembali ke Fase 1_ hanya jika revisi mengubah gaya/engine utama, topik, atau struktur cerita secara total.

Dokumen ini adalah **router utama** dan **satu-satunya berkas wajib di giliran awal** (pemuatan bertahap untuk menjaga konteks ramping):

- **Langkah 0 (Intake):** Cukup baca **`SKILL.md` ini** (tabel _Tech Selection Gate_ Tier 1–6 sudah tertanam di bawah).
- **Fase 1 (Pra-Produksi — ketat `≤ 4 berkas tambahan`):** Muat `references/explainer-core.md` + `templates/production-brief.md` + **1 berkas jalur utama** (`references/cartoon-stage.md` / `references/continuous-action.md` / `references/tech-selection-matrix.md`) + **maks. 1 berkas kondisional** (`references/asset-consistency.md` jika ada multi-tokoh/referensi eksternal, atau `references/webgl-three-standards.md` untuk Tier 4–5). _(Tidak perlu memuat `reference-index.md` bila resep di sini sudah cukup.)_
- **Fase 2 (Bangun Output — Hemat Token & Anti-Copy Bias):** Muat starter resmi di `assets/` (atau `references/webgl-three-standards.md` untuk Tier 4–5) + **`references/visuals-digest.md`** _(ringkasan semantik 10 panduan visual `VIS-_` dalam format Markdown tanpa koordinat/hex mentah — hemat >95% token & cegah Copy Bias)\*.
- **Fase 2 (3 Audit Independen / Revisi):** Muat `references/anti-ppt.md` (sumber tunggal `F-01..F-10`) + `templates/qc-audit-scorecard.md` (+ `examples/good-vs-bad.md` / `examples/before-after.md` bila perlu).

## 1. Decision Tree & _Tech Selection Gate_ (Right-Sizing Multi-Engine · Tier 1–6)

Pilih **Tier teknologi paling ringan** yang memenuhi kebutuhan brief (`references/tech-selection-matrix.md`). **Jangan memakai Three.js bila CSS/SVG/Canvas cukup, dan jangan memasang GSAP untuk transisi sederhana yang cukup dengan CSS/WAAPI:**

| Tier & Jalur                                        | Sinyal Topik & Kapan Dipilih                                                                                                                            | Referensi Default Agent _(Teks · Anti-Copy)_                                                                   | Starter / Output                                        |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| **Tier 1 · CSS / WAAPI Motion** _(0 Dependensi)_    | **Tipografi kinetik, title card, UI cards, atau transisi geometris bersih** tanpa rig karakter & tanpa GSAP                                             | `references/tech-selection-matrix.md` · `references/visuals-digest.md` _(galeri: `VIS-SHARED-CAM`)_            | `assets/starter-css-motion.html` _(Single-File)_        |
| **Tier 2A · Cartoon Stage** _(SVG + GSAP)_          | Ada **tokoh/manusia**, cerita sebab-akibat, edukasi, **aset pseudo-2.5D vektor**, **nol caption**, palet flat cerah                                     | `references/cartoon-stage.md` · `references/visuals-digest.md` _(galeri: `VIS-STAGE-_`, `VIS-SHARED-_`)_       | `assets/starter-cartoon-stage.html` _(Single-File)_     |
| **Tier 2B · Continuous Action** _(SVG + GSAP)_      | **Kecepatan, rute, jarak, transportasi, olahraga, atau alur proses kontinu** (1 subjek nonstop, 100% vektor + ganti sudut & peta)                       | `references/continuous-action.md` · `references/visuals-digest.md` _(galeri: `VIS-CONT-VIEW`)_                 | `assets/starter-continuous-action.html` _(Single-File)_ |
| **Tier 3 · Canvas 2D Procedural** _(0 Dependensi)_  | **Partikel banyak (`200–10.000`), gelombang data, trail cair, atau grafis generatif 2D** deterministik                                                  | `references/tech-selection-matrix.md` · `references/visuals-digest.md` _(galeri: `VIS-SHARED-LIGHT`)_          | `assets/starter-canvas-procedural.html` _(Single-File)_ |
| **Tier 4–5 · WebGL2 / GLSL / Three.js** _(Modular)_ | _Hanya_ jika brief eksplisit butuh **shader kustom GPU (Tier 4), kamera 3D 360°, model `.glb`, atau partikel GPU (Tier 5)** _(bukan untuk pseudo-2.5D)_ | `references/tech-selection-matrix.md` · `references/webgl-three-standards.md` · `references/visuals-digest.md` | Proyek Modular (`src/`)                                 |
| **Tier 6 · React + Engine** _(Modular)_             | _Hanya_ jika butuh **komposisi state UI data kompleks / aplikasi interaktif penuh** bersama mesin SVG/Canvas/Three.js                                   | `references/tech-selection-matrix.md` · `references/visuals-digest.md`                                         | Proyek Modular (`src/`)                                 |

_(Topik hibrida: pilih **satu** Tier utama sesuai sudut pandang cerita. Lihat Matriks Tier 1–6 di `references/tech-selection-matrix.md` & Interoperabilitas di `references/explainer-core.md`.)_

### Langkah Nol: Kunci 3 Keputusan dalam Satu Pertanyaan

Jika user belum menyebutkannya, ajukan **SATU pertanyaan ringkas** (lewati yang sudah disebut):

1. **Gaya / Jalur Teknologi** _(selalu sertakan 1 rekomendasi paling ringan + alasan singkat dari tabel di atas)_.
2. **Rasio:** `16:9` _(default — layar/YouTube)_ · `9:16` _(Reels/TikTok/Shorts)_.
3. **Durasi:** bebas sesuai kebutuhan (contoh umum: `15 dtk`, `30 dtk`, `60 dtk` _default_, `90 dtk`, atau durasi khusus mengikuti rumus `2,2–2,5 kata/dtk`).

_Tidak perlu ditanyakan:_ audio (mode `?clean=1` senyap murni; `const SFX` memuat URL/CDN audio _open-source_ CC0 via `HTMLAudioElement`, dapat diuji di `?debug=1` lewat tombol `Audio: Mati/Aktif`), caption (nol subtitle bawah di Stage), dan player (autoplay + loop tanpa kontrol; `?clean=1` tahan frame 0; `?debug=1` QC HUD). Jumlah panggung/adegan fleksibel mengikuti alur narasi (`vo-script.md`); untuk video panjang `> 90 dtk` (mis. 5–10 menit), rekomendasikan **Mode _Multi-Chapter_** (`ch01-*.html`..`chNN-*.html`, ±60–90 dtk per file bab + `shared-assets.js`) agar ukuran file & performa tetap ringan.

## 2. Protokol Validasi Referensi Visual, Pseudo-2.5D, Identity Lock, & Anti-Copy

Jangan memuat seluruh folder `references/` atau `examples/` sekaligus, **dilarang menjiplak** subjek/teks/warna contoh internal, dan **dilarang menerapkan referensi eksternal user secara mentah tanpa validasi & adaptasi tema**:

1. **Pendekatan Pseudo-2.5D Berbasis Vektor 2D (Untuk Referensi / Aset 3D):**
   - Skill ini menghasilkan **animasi vektor 2D & pseudo-2.5D (SVG + GSAP)** — **bukan** pemodelan mesh 3D sesungguhnya maupun render 3D realistis/PBR.
   - Saat mengolah referensi objek/lingkungan 3D, wujudkan efek kedalaman semata-mata melalui **perspektif visual 2D** yang meniru cara mata melihat volume dan sudut objek: bidang depan + sisi samping/atas teredup (`sh(hex, 0.84–0.88)`), ketebalan dinding/tepi, penyempitan sudut (_foreshortening_), oklusi 4 lapis, dan bayangan jatuh searah _Light Direction Anchor_.
   - Jika user meminta render 3D realistis/PBR atau tekstur fotorealistis di luar kapasitas vektor, nyatakan batasan ini secara jujur di Langkah Nol dan tawarkan adaptasi **pseudo-2.5D vektor** yang tetap setia pada identitas objek.
2. **Pre-Use Reference Validation Gate (Wajib Sebelum Fase 2):**
   - Audit seluruh referensi visual/spesifikasi eksternal user di `production-brief.md` §1B memakai 6 status (`[VERIFIED]`, `[INFERRED]`, `[TEMPORARY]`, `[MISSING]`, `[CONFLICTING]`, `[INVALID/INSUFFICIENT]` — rincian di `references/reference-index.md` §1B).
   - **Wajib berhenti & meminta klarifikasi atau referensi pengganti di Fase 1** jika referensi: (a) tidak relevan dengan konteks proyek, (b) buram/terpotong pada bagian fungsional utama, (c) saling bertentangan antar-acuan untuk objek yang sama, atau (d) tidak mencukupi sudut pandang/mekanika geraknya.
3. **Object Identity Lock vs Adaptasi Tema (Pemisahan Wajib):**
   - Bedah setiap objek utama dari referensi menjadi dua lapis terpisah di `production-brief.md` §4C:
     - **Identitas Inti (TIDAK BOLEH HILANG):** siluet primer, komponen fungsional wajib, proporsi relatif terhadap `1 H` (`342 px`), dan sumbu/mekanika gerak fisik.
     - **Lapisan Gaya (DIADAPTASI KE TEMA PROYEK):** palet _Color Script 70–20–10_, penyederhanaan bentuk vektor, _2-tone split shading_ searah cahaya, dan _micro-geometry_ sesuai gaya terpilih.
   - **Dilarang** menghapus bagian pengenal objek demi tema (mis. kipas wajib mempertahankan _hub_, bilah berkurva/meruncing, dan sangkar/rangka pelindung — bukan tanda `+` atau kotak silang polos).
4. **Select, Hemat Token, & Anti-Copy Internal:** Buang 100% subjek, nama tokoh, teks, dan palet mentah dari `examples/` maupun contoh referensi; ekstrak hanya prinsip struktural. Pada Fase 2, prioritaskan **`references/visuals-digest.md`** (bebas kode hex & koordinat `<path>`). Muat **maksimal 4 berkas tambahan per fase** sesuai `references/reference-index.md`.
5. **Apply & Verify:** Terapkan pada topik asli user dan audit terhadap **`F-01` s.d. `F-10`** (`references/anti-ppt.md`) serta **`Ref-01` s.d. `Ref-05`** (`templates/qc-audit-scorecard.md`).

## 3. Empat Hukum Inti & Prasyarat Runtime

1. **Ini Video, Bukan Slide (`references/anti-ppt.md`):** Patuhi seluruh 10 pola anti-kegagalan **`F-01..F-10`** — nol `<section>` fade (`F-01`), maks. 2 tingkat teks & nol caption di Stage (`F-02`), ≥12 benda bergerak + 3 lapis lingkungan BG/MG/FG di setiap panggung Stage (`F-03`), dan ukuran teks **efektif** minimum `30 px` (`34 px` diegetik Stage) pada kanvas `1080 px` **setelah skala `.safe`** (`≥ 39 px` / `≥ 44 px` pra-scale di dalam `.safe`, `F-09`).
2. **Deterministik 100% & Seeded PRNG:** Nol `Date.now()`, `performance.now()`, atau `Math.random()` di jalur render. Gunakan `createRng(seed)` untuk variasi prosedural. Semua gerak adalah fungsi murni dari waktu virtual `t`. Scrub lewat `window.OPENER.seek(t)` wajib akurat maju maupun mundur.
3. **Lifecycle, Reduced Motion, & Profil Output:**
   - **Single-File Standalone (Default Tier 1–3):** Satu berkas `index.html` via `file://` tanpa server lokal. Starter Tier 1 (CSS/WAAPI) dan Tier 3 (Canvas 2D) **0 dependensi engine visual** (audio `SFX` opsional memuat aset _open-source_ CC0 dari CDN saat diaktifkan). Starter Tier 2A/2B (Cartoon Stage & Continuous Action) memuat GSAP `3.12.5` (SRI `integrity`) dari CDN saat pertama dibuka (tersedia pesan ramah bila offline).
   - **Modular Project (Tier 4–6 WebGL2/GLSL/Three.js/React):** Struktur `src/` modular dengan `dispose()` GPU penuh & cek versi API resmi (`references/webgl-three-standards.md`).
   - Seluruh starter wajib mendukung `DEFAULT_RATIO` (`16:9`/`9:16`), `BEATS`, `SFX` + `audio` (muat file audio eksternal _open-source_ CC0 via `HTMLAudioElement`), `prefers-reduced-motion` _(nonaktif saat `?clean=1`)_, `dispose()`, pintasan `R`/`Space`, `?debug=1` (termasuk tombol toggle `Audio: Mati/Aktif`), dan `?clean=1`.
4. **Kejujuran Verifikasi (_Zero-Fabrication Telemetry_):** **Dilarang keras** mengklaim kode sudah dijalankan di browser nyata, lolos inspeksi screenshot, atau sudah dirender/diekspor ke MP4 bila proses tersebut tidak benar-benar dijalankan. Jika tanpa browser runner/FFmpeg, jalankan Audit Statis penuh dan nyatakan status jujur **`VERIFIED_STATIC`** + **`MANUAL_BROWSER_CHECK_REQUIRED`**.

## 4. Larangan Struktural (Gagal 1 Poin → Rombak)

Seluruh definisi rinci kode `F-01..F-10` bersumber tunggal di **`references/anti-ppt.md`**:

1. Melanggar hukum anti-slide & kepadatan aksi: `<section>` cross-fade (`F-01`), teks berlebih/caption di Stage (`F-02`), adegan sepi `< 10` benda bergerak di Stage (`F-03`), zoom miniatur `< 1,08` di Stage (`F-04`), atau hanya Ken Burns (`F-05`).
2. Melanggar integritas gaya: sendi lepas/kaki melayang (`F-06`), dashboard inset di Continuous Action (`F-07`), atau arah berbalik/dunia beku `v=0` (`F-08`).
3. Melanggar keterbacaan, ruang, & proporsi: teks efektif `< 30 px` pasca-`.safe` / crop zona UI `9:16` (`F-09`), atau proporsi melanggar skala `1 H = 342 px` / panggung datar (`F-10`).
4. Melanggar _Right-Sizing_ (memakai Three.js untuk pseudo-2.5D/UI 2D atau memasang library tanpa justifikasi) atau membangun dari nol tanpa starter resmi saat jalur single-file dipilih.
5. Melewati **Hard Stop Gate Fase 1** pada proyek baru tanpa perintah _bypass_ eksplisit (tidak berlaku untuk mode revisi kode eksisting).

## 5. Alur Kerja Produksi (2 Fase · 6 Langkah)

### FASE 1 — Pra-Produksi, Tech Selection Gate, & Persetujuan _(Proyek Baru · Giliran 1 — DILARANG menulis kode produksi)_

1. **Langkah Nol:** Kunci Gaya/Jalur Teknologi, Rasio, dan Durasi dalam 1 pertanyaan (lewati yang sudah disebut; jika lengkap, langsung ke Langkah 2–3 dan tetap berhenti di gerbang ACC).
2. **Pra-Produksi (`references/explainer-core.md` + `templates/production-brief.md` + 1 panduan Tier terpilih):** Susun **`production-brief.md`** (_Style Brief_, _Tech Selection Gate §1C_, _Reference Coverage & Validation §1B_, _Pacing VO_, _Beat Sheet_, _Character/Object Identity Manifest_) dan **`vo-script.md`** di workspace user _(tetap `≤ 4` berkas tambahan; muat `references/asset-consistency.md` hanya bila ada multi-tokoh atau referensi objek eksternal)_.
3. **Konsistensi Aset & `[HARD STOP GATE]`:** Kunci _Character/Subject Bible_ & _Object Identity Lock_. **Tampilkan ringkasan Brief, Justifikasi Tier Teknologi, Naskah VO, & Beat Sheet kepada user, lalu BERHENTI & AKHIRI GILIRAN.**

### FASE 2 — Produksi, 3 Audit Independen, & Penyerahan _(Pasca-ACC · atau Langsung untuk Mode Revisi)_

4. **Scaffold & Bangun:** Salin starter resmi dari `assets/` sesuai Tier terpilih (atau bangun modul `src/` untuk Tier 4–6), lalu muat **[visuals-digest.md](./references/visuals-digest.md)** sebagai panduan spasial & karakter dalam format Markdown.
5. **3 Audit Independen (`references/anti-ppt.md` + `templates/qc-audit-scorecard.md`):**
   - _Audit 1 — Code Correctness:_ Sintaks (`vm.Script`/TS/GLSL), nol `Date.now`/`performance.now`/`Math.random`, versi API valid, `createRng()`, `dispose()`, `prefers-reduced-motion`, & kepatuhan _Tech Selection Matrix_.
   - _Audit 2 — Visual Correctness:_ Cek **`F-01..F-10`** (`references/anti-ppt.md` & `examples/good-vs-bad.md`) + **`Ref-01..Ref-05`** (validasi referensi, identitas objek, pseudo-2.5D, skala `1 H = 342 px`, _Light/Wind Anchor_, LOD). Jika tersedia browser runner jalankan `?debug=1` Audit; jika tidak, tandai jujur **`MANUAL_BROWSER_CHECK_REQUIRED`**.
   - _Audit 3 — Integration & Regression:_ Sinkronisasi `BEATS`/`vo-script.md`/durasi, uji regresi pasca-perbaikan (`examples/before-after.md`), dan verifikasi tidak ada fitur sebelumnya yang rusak.
6. **Penyerahan:** Serahkan deliverable di folder proyek user (jangan menimpa `/index.html` preview milik repo skill) + `vo-script.md` final, ringkasan Beat Sheet, & status verifikasi jujur di pesan penutup.

## 6. Checklist QC Inti

- [ ] Jalur teknologi lolos _Tech Selection Gate_ (paling ringan sesuai kebutuhan; nol dependensi tidak perlu) & dimulai dari starter tepat di `assets/` (atau arsitektur modular bila WebGL/Three.js/React)
- [ ] Proyek baru lolos ACC Fase 1 (`production-brief.md` + `vo-script.md`); total kata VO sesuai rumus pacing `2,2–2,5 kata/dtk`
- [ ] Lolos **3 Audit Independen**: _Code Correctness_ (`createRng`, `dispose`, `prefers-reduced-motion`, nol `Date.now`/`Math.random`), _Visual Correctness_ (**`F-01..F-10`** & **`Ref-01..Ref-05`**), dan _Integration & Regression_
- [ ] Status verifikasi dinyatakan secara jujur (`VERIFIED_STATIC` / `MANUAL_BROWSER_CHECK_REQUIRED` bila tanpa browser runner/FFmpeg; nol klaim ekspor/uji palsu)
- [ ] Tanpa player di mode normal; autoplay + loop; `?clean=1` menahan bersih di frame 0; `?debug=1` QC HUD aktif
- [ ] Deliverable siap pakai + `vo-script.md` final & ringkasan timestamp di pesan penutup

## 7. Peta Folder Inti

- `references/`: [tech-selection-matrix.md](./references/tech-selection-matrix.md), [webgl-three-standards.md](./references/webgl-three-standards.md), [anti-ppt.md](./references/anti-ppt.md), [explainer-core.md](./references/explainer-core.md), [asset-consistency.md](./references/asset-consistency.md), [reference-index.md](./references/reference-index.md), [visuals-digest.md](./references/visuals-digest.md), [cartoon-stage.md](./references/cartoon-stage.md), [continuous-action.md](./references/continuous-action.md)
- `examples/`: [good-vs-bad.md](./examples/good-vs-bad.md), [before-after.md](./examples/before-after.md), [case-cartoon-stage.md](./examples/case-cartoon-stage.md), [case-continuous-action.md](./examples/case-continuous-action.md)
- `templates/`: [production-brief.md](./templates/production-brief.md), [qc-audit-scorecard.md](./templates/qc-audit-scorecard.md)
- `assets/`: [starter-css-motion.html](./assets/starter-css-motion.html), [starter-cartoon-stage.html](./assets/starter-cartoon-stage.html), [starter-continuous-action.html](./assets/starter-continuous-action.html), [starter-canvas-procedural.html](./assets/starter-canvas-procedural.html)
