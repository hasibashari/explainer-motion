---
name: explainer-motion
description: Membangun video animasi & explainer motion graphic berbasis kode yang deterministik (HTML/CSS/WAAPI, Inline SVG + GSAP pseudo-2.5D, Canvas 2D prosedural, hingga WebGL/GLSL/Three.js modular, 16:9/9:16). Gunakan saat user meminta "explainer video", "motion graphic", "animated explainer", "video penjelasan", "kartun edukasi", "cartoon stage", "continuous action", "tipografi kinetik", "procedural motion", atau memperbaiki animasi web yang terasa seperti slide PPT.
license: MIT
metadata:
  version: "3.0.0"
---

# Explainer Motion — Multi-Engine Code-Based Video Skill (v3.0.0)

> **[WAJIB — PROTOKOL 2 FASE / HARD STOP GATE]**
> 1. **Proyek Baru — Wajib 2 Fase (Minimal 2 Giliran Chat):**
>    - **FASE 1 (Giliran 1 — Pra-Produksi, Tech Selection Gate, & Naskah):** Kunci 3 keputusan via Langkah Nol (lewati yang sudah disebut), pilih teknologi paling tepat & ringan (`references/tech-selection-matrix.md`), validasi referensi visual (`§1B`), lalu susun & tampilkan **`production-brief.md`** (*Style Brief + Tech Justification + Beat Sheet + Asset/Identity Manifest*) dan **`vo-script.md`** *(untuk video pendek `≤ 30 dtk`, boleh memakai versi **Brief Ringkas**)*. **BERHENTI & AKHIRI GILIRAN DI SINI** menunggu ACC/revisi user.
>    - **LARANGAN KERAS FASE 1:** **DILARANG** menyalin starter, membuat `index.html`, atau menulis kode animasi sebelum user menyetujui Fase 1 (*"oke" / "lanjut" / "setuju"*) — meskipun gaya, rasio, durasi, dan topik sudah lengkap di prompt pertama. Pengecualian proyek baru hanya bila user menulis *bypass* eksplisit (mis. *"langsung buat `index.html` tanpa tahap brief"*).
>    - **FASE 2 (Pasca-ACC — Produksi & 3 Audit Independen):** Salin starter resmi (atau bangun struktur modular bila WebGL/Three.js/React), jalankan **3 Audit Independen** (*Code*, *Visual*, *Integration/Regression*) dengan status verifikasi jujur, lalu serahkan output + `vo-script.md` final.
> 2. **Mode Revisi / Upgrade `index.html` yang Sudah Ada (TANPA Hard Stop Gate):**
>    - Jika user meminta perbaikan bug, upgrade motion/timing/warna/UI, atau adaptasi rasio pada proyek yang sudah ada, **lewati Fase 1**: langsung sunting kode (perbarui `vo-script.md` bila durasi/narasi berubah), lalu **wajib** jalankan **3 Audit Independen + Uji Regresi** (`templates/qc-audit-scorecard.md` + `examples/before-after.md`).
>    - *Kembali ke Fase 1* hanya jika revisi mengubah gaya/engine utama, topik, atau struktur cerita secara total.

Dokumen ini adalah **router utama** dan **satu-satunya berkas wajib di giliran awal** (pemuatan bertahap untuk menjaga konteks ramping):
- **Langkah 0 (Intake):** Cukup baca **`SKILL.md` ini**.
- **Fase 1 (Pra-Produksi):** Muat `references/explainer-core.md` + `templates/production-brief.md` + `references/tech-selection-matrix.md` *(atau panduan gaya SVG)* + opsional `references/asset-consistency.md` / `references/reference-index.md` (**≤ 4 berkas tambahan/fase**).
- **Fase 2 (Bangun Output):** Muat starter resmi di `assets/` (atau `references/webgl-three-standards.md` untuk WebGL/Three.js) + 1–2 diagram SVG paling relevan (**maks. 5 berkas** untuk adegan SVG hibrida kompleks).
- **Fase 2 (3 Audit Independen / Revisi):** Muat `references/anti-ppt.md` (sumber tunggal `F-01..F-10`) + `templates/qc-audit-scorecard.md` (+ `examples/good-vs-bad.md` / `examples/before-after.md` bila perlu).

## 1. Decision Tree & *Tech Selection Gate* (Right-Sizing Multi-Engine)

Pilih **teknologi paling ringan** yang memenuhi kebutuhan brief (`references/tech-selection-matrix.md`). **Jangan memakai Three.js bila CSS/SVG/Canvas cukup, dan jangan memasang GSAP untuk transisi sederhana yang cukup dengan CSS/WAAPI:**

| Jalur / Gaya | Sinyal Topik & Kapan Dipilih | Referensi & Diagram Visual | Starter Resmi |
|---|---|---|---|
| **Cartoon Stage** *(SVG + GSAP)* | Ada **tokoh/manusia**, cerita sebab-akibat, edukasi, **aset pseudo-2.5D vektor**, **nol caption**, palet flat cerah | `references/cartoon-stage.md` · `references/visuals/stage-anatomy.svg` · `references/visuals/stage-poses-expressions.svg` *(kondisional: `stage-character-details.svg`, `stage-environments-architecture.svg`, `stage-interactions-props.svg`)* | `assets/starter-cartoon-stage.html` |
| **Continuous Action** *(SVG + GSAP)* | **Kecepatan, rute, jarak, transportasi, olahraga, atau alur proses kontinu** (1 subjek nonstop, 100% vektor + ganti sudut & peta) | `references/continuous-action.md` · `references/visuals/continuous-viewpoints-continuity.svg` | `assets/starter-continuous-action.html` |
| **CSS / WAAPI Motion** *(0 Dependensi)* | **Tipografi kinetik, title card, UI cards, atau transisi geometris bersih** tanpa rig karakter & tanpa GSAP | `references/tech-selection-matrix.md` · `references/visuals/shared-camera-composition.svg` | `assets/starter-css-motion.html` |
| **Canvas 2D Procedural** *(0 Dependensi)* | **Partikel banyak (`200–10.000`), gelombang data, trail cair, atau grafis generatif 2D** deterministik | `references/tech-selection-matrix.md` · `references/visuals/shared-color-lighting-motion.svg` | `assets/starter-canvas-procedural.html` |
| **WebGL / GLSL / Three.js / React** *(Modular)* | *Hanya* jika brief eksplisit butuh **kamera 3D 360°, model `.glb`, shader kustom GPU, atau state UI kompleks** *(bukan untuk pseudo-2.5D)* | `references/tech-selection-matrix.md` · `references/webgl-three-standards.md` | Proyek Modular (`src/`) |

*(Topik hibrida: pilih **satu** jalur utama sesuai sudut pandang cerita. Lihat Matriks Pemilihan di `references/tech-selection-matrix.md` & Interoperabilitas di `references/explainer-core.md`.)*

### Langkah Nol: Kunci 3 Keputusan dalam Satu Pertanyaan
Jika user belum menyebutkannya, ajukan **SATU pertanyaan ringkas** (lewati yang sudah disebut):
1. **Gaya / Jalur Teknologi** *(selalu sertakan 1 rekomendasi paling ringan + alasan singkat dari tabel di atas)*.
2. **Rasio:** `16:9` *(default — layar/YouTube)* · `9:16` *(Reels/TikTok/Shorts)*.
3. **Durasi:** bebas sesuai kebutuhan (contoh umum: `15 dtk`, `30 dtk`, `60 dtk` *default*, `90 dtk`, atau durasi khusus mengikuti rumus `2,2–2,5 kata/dtk`).

*Tidak perlu ditanyakan:* audio (output visual murni, `vo-script.md` disiapkan untuk sinkronisasi manual di video editor), caption (nol subtitle bawah di Stage), dan player (autoplay + loop tanpa kontrol; `?clean=1` tahan frame 0; `?debug=1` QC HUD).

## 2. Protokol Validasi Referensi Visual, Pseudo-2.5D, Identity Lock, & Anti-Copy

Jangan memuat seluruh folder `references/` atau `examples/` sekaligus, **dilarang menjiplak** subjek/teks/warna contoh internal, dan **dilarang menerapkan referensi eksternal user secara mentah tanpa validasi & adaptasi tema**:

1. **Pendekatan Pseudo-2.5D Berbasis Vektor 2D (Untuk Referensi / Aset 3D):**
   - Skill ini menghasilkan **animasi vektor 2D & pseudo-2.5D (SVG + GSAP)** — **bukan** pemodelan mesh 3D sesungguhnya maupun render 3D realistis/PBR.
   - Saat mengolah referensi objek/lingkungan 3D, wujudkan efek kedalaman semata-mata melalui **perspektif visual 2D** yang meniru cara mata melihat volume dan sudut objek: bidang depan + sisi samping/atas teredup (`sh(hex, 0.84–0.88)`), ketebalan dinding/tepi, penyempitan sudut (*foreshortening*), oklusi 4 lapis, dan bayangan jatuh searah *Light Direction Anchor*.
   - Jika user meminta render 3D realistis/PBR atau tekstur fotorealistis di luar kapasitas vektor, nyatakan batasan ini secara jujur di Langkah Nol dan tawarkan adaptasi **pseudo-2.5D vektor** yang tetap setia pada identitas objek.
2. **Pre-Use Reference Validation Gate (Wajib Sebelum Fase 2):**
   - Audit seluruh referensi visual/spesifikasi eksternal user di `production-brief.md` §1B memakai 6 status (`[VERIFIED]`, `[INFERRED]`, `[TEMPORARY]`, `[MISSING]`, `[CONFLICTING]`, `[INVALID/INSUFFICIENT]` — rincian di `references/reference-index.md` §1B).
   - **Wajib berhenti & meminta klarifikasi atau referensi pengganti di Fase 1** jika referensi: (a) tidak relevan dengan konteks proyek, (b) buram/terpotong pada bagian fungsional utama, (c) saling bertentangan antar-acuan untuk objek yang sama, atau (d) tidak mencukupi sudut pandang/mekanika geraknya.
3. **Object Identity Lock vs Adaptasi Tema (Pemisahan Wajib):**
   - Bedah setiap objek utama dari referensi menjadi dua lapis terpisah di `production-brief.md` §4C:
     - **Identitas Inti (TIDAK BOLEH HILANG):** siluet primer, komponen fungsional wajib, proporsi relatif terhadap `1 H` (`342 px`), dan sumbu/mekanika gerak fisik.
     - **Lapisan Gaya (DIADAPTASI KE TEMA PROYEK):** palet *Color Script 70–20–10*, penyederhanaan bentuk vektor, *2-tone split shading* searah cahaya, dan *micro-geometry* sesuai gaya terpilih.
   - **Dilarang** menghapus bagian pengenal objek demi tema (mis. kipas wajib mempertahankan *hub*, bilah berkurva/meruncing, dan sangkar/rangka pelindung — bukan tanda `+` atau kotak silang polos).
4. **Select & Anti-Copy Internal:** Buang 100% subjek, nama tokoh, teks, dan palet mentah dari `examples/` maupun `references/visuals/`; ekstrak hanya prinsip struktural. Muat **maksimal 4 berkas tambahan per fase** memakai resep di `references/reference-index.md` *(khusus Fase 2 adegan kompleks yang menggabungkan arsitektur + interaksi prop + karakter, diizinkan hingga **5 berkas** agar SVG skala/pencahayaan tidak terlewat)*.
5. **Apply & Verify:** Terapkan pada topik asli user dan audit terhadap **`F-01` s.d. `F-10`** (`references/anti-ppt.md`) serta **`Ref-01` s.d. `Ref-05`** (`templates/qc-audit-scorecard.md`).

## 3. Empat Hukum Inti & Prasyarat Runtime

1. **Ini Video, Bukan Slide (`references/anti-ppt.md`):** Patuhi seluruh 10 pola anti-kegagalan **`F-01..F-10`** — nol `<section>` fade (`F-01`), maks. 2 tingkat teks & nol caption di Stage (`F-02`), ≥10 benda bergerak di Stage (`F-03`), dan ukuran teks **efektif** minimum `30 px` (`34 px` diegetik Stage) pada kanvas `1080 px` **setelah skala `.safe`** (`≥ 39 px` / `≥ 44 px` pra-scale di dalam `.safe`, `F-09`).
2. **Deterministik 100% & Seeded PRNG:** Nol `Date.now()`, `performance.now()`, atau `Math.random()` di jalur render. Gunakan `createRng(seed)` untuk variasi prosedural. Semua gerak adalah fungsi murni dari waktu virtual `t`. Scrub lewat `window.OPENER.seek(t)` wajib akurat maju maupun mundur.
3. **Lifecycle, Reduced Motion, & Profil Output:**
   - **Single-File Standalone (Default Jalur 1–3):** Satu berkas `index.html` via `file://` tanpa server lokal. Starter CSS/WAAPI dan Canvas 2D **0 dependensi (100% offline)**. Starter Cartoon Stage & Continuous Action memuat GSAP `3.12.5` (SRI `integrity`) dari CDN saat pertama dibuka (tersedia pesan ramah bila offline).
   - **Modular Project (Jalur 4–6 WebGL/Three.js/React):** Struktur `src/` modular dengan `dispose()` GPU penuh & cek versi API resmi (`references/webgl-three-standards.md`).
   - Seluruh starter wajib mendukung `DEFAULT_RATIO` (`16:9`/`9:16`), `BEATS`, `prefers-reduced-motion` *(nonaktif saat `?clean=1`)*, `dispose()`, pintasan `R`/`Space`, `?debug=1`, dan `?clean=1`.
4. **Kejujuran Verifikasi (*Zero-Fabrication Telemetry*):** **Dilarang keras** mengklaim kode sudah dijalankan di browser nyata, lolos inspeksi screenshot, atau sudah dirender/diekspor ke MP4 bila proses tersebut tidak benar-benar dijalankan. Jika tanpa browser runner/FFmpeg, jalankan Audit Statis penuh dan nyatakan status jujur **`VERIFIED_STATIC`** + **`MANUAL_BROWSER_CHECK_REQUIRED`**.

## 4. Larangan Struktural (Gagal 1 Poin → Rombak)

Seluruh definisi rinci kode `F-01..F-10` bersumber tunggal di **`references/anti-ppt.md`**:
1. Melanggar hukum anti-slide & kepadatan aksi: `<section>` cross-fade (`F-01`), teks berlebih/caption di Stage (`F-02`), adegan sepi `< 10` benda bergerak di Stage (`F-03`), zoom miniatur `< 1,08` di Stage (`F-04`), atau hanya Ken Burns (`F-05`).
2. Melanggar integritas gaya: sendi lepas/kaki melayang (`F-06`), dashboard inset di Continuous Action (`F-07`), atau arah berbalik/dunia beku `v=0` (`F-08`).
3. Melanggar keterbacaan, ruang, & proporsi: teks efektif `< 30 px` pasca-`.safe` / crop zona UI `9:16` (`F-09`), atau proporsi melanggar skala `1 H = 342 px` / panggung datar (`F-10`).
4. Melanggar *Right-Sizing* (memakai Three.js untuk pseudo-2.5D/UI 2D atau memasang library tanpa justifikasi) atau membangun dari nol tanpa starter resmi saat jalur single-file dipilih.
5. Melewati **Hard Stop Gate Fase 1** pada proyek baru tanpa perintah *bypass* eksplisit (tidak berlaku untuk mode revisi kode eksisting).

## 5. Alur Kerja Produksi (2 Fase · 6 Langkah)

### FASE 1 — Pra-Produksi, Tech Selection Gate, & Persetujuan *(Proyek Baru · Giliran 1 — DILARANG menulis kode produksi)*
1. **Langkah Nol:** Kunci Gaya/Jalur Teknologi, Rasio, dan Durasi dalam 1 pertanyaan (lewati yang sudah disebut; jika lengkap, langsung ke Langkah 2–3 dan tetap berhenti di gerbang ACC).
2. **Pra-Produksi (`references/explainer-core.md` + `references/tech-selection-matrix.md` + `templates/production-brief.md`):** Susun **`production-brief.md`** (*Style Brief*, *Tech Selection Justification*, *Reference Coverage & Validation §1B*, *Pacing VO*, *Beat Sheet*, *Character/Object Identity Manifest*) dan **`vo-script.md`** di workspace user.
3. **Konsistensi Aset & `[HARD STOP GATE]`:** Kunci *Character/Subject Bible* & *Object Identity Lock* (`references/asset-consistency.md`). **Tampilkan ringkasan Brief, Justifikasi Teknologi, Naskah VO, & Beat Sheet kepada user, lalu BERHENTI & AKHIRI GILIRAN.**

### FASE 2 — Produksi, 3 Audit Independen, & Penyerahan *(Pasca-ACC · atau Langsung untuk Mode Revisi)*
4. **Scaffold & Bangun:** Salin starter resmi dari `assets/` sesuai jalur terpilih (atau bangun modul `src/` untuk WebGL/Three.js/React), lalu muat 1–2 diagram SVG paling relevan (`≤ 4–5` berkas/fase).
5. **3 Audit Independen (`references/anti-ppt.md` + `templates/qc-audit-scorecard.md`):**
   - *Audit 1 — Code Correctness:* Sintaks (`vm.Script`/TS/GLSL), nol `Date.now`/`performance.now`/`Math.random`, versi API valid, `createRng()`, `dispose()`, `prefers-reduced-motion`, & kepatuhan *Tech Selection Matrix*.
   - *Audit 2 — Visual Correctness:* Cek **`F-01..F-10`** (`references/anti-ppt.md` & `examples/good-vs-bad.md`) + **`Ref-01..Ref-05`** (validasi referensi, identitas objek, pseudo-2.5D, skala `1 H = 342 px`, *Light/Wind Anchor*, LOD). Jika tersedia browser runner jalankan `?debug=1` Audit; jika tidak, tandai jujur **`MANUAL_BROWSER_CHECK_REQUIRED`**.
   - *Audit 3 — Integration & Regression:* Sinkronisasi `BEATS`/`vo-script.md`/durasi, uji regresi pasca-perbaikan (`examples/before-after.md`), dan verifikasi tidak ada fitur sebelumnya yang rusak.
6. **Penyerahan:** Serahkan deliverable di folder proyek user (jangan menimpa `/index.html` preview milik repo skill) + `vo-script.md` final, ringkasan Beat Sheet, & status verifikasi jujur di pesan penutup.

## 6. Checklist QC Inti

- [ ] Jalur teknologi lolos *Tech Selection Gate* (paling ringan sesuai kebutuhan; nol dependensi tidak perlu) & dimulai dari starter tepat di `assets/` (atau arsitektur modular bila WebGL/Three.js/React)
- [ ] Proyek baru lolos ACC Fase 1 (`production-brief.md` + `vo-script.md`); total kata VO sesuai rumus pacing `2,2–2,5 kata/dtk`
- [ ] Lolos **3 Audit Independen**: *Code Correctness* (`createRng`, `dispose`, `prefers-reduced-motion`, nol `Date.now`/`Math.random`), *Visual Correctness* (**`F-01..F-10`** & **`Ref-01..Ref-05`**), dan *Integration & Regression*
- [ ] Status verifikasi dinyatakan secara jujur (`VERIFIED_STATIC` / `MANUAL_BROWSER_CHECK_REQUIRED` bila tanpa browser runner/FFmpeg; nol klaim ekspor/uji palsu)
- [ ] Tanpa player di mode normal; autoplay + loop; `?clean=1` menahan bersih di frame 0; `?debug=1` QC HUD aktif
- [ ] Deliverable siap pakai + `vo-script.md` final & ringkasan timestamp di pesan penutup

## 7. Peta Folder Inti

`references/` (`tech-selection-matrix.md`, `webgl-three-standards.md`, `anti-ppt.md`, `explainer-core.md`, `asset-consistency.md`, `reference-index.md`, 2 panduan gaya SVG, & 10 diagram SVG di `references/visuals/`) · `examples/` (`good-vs-bad.md`, `before-after.md`, 2 studi kasus `case-*.md`) · `templates/` (`production-brief.md`, `qc-audit-scorecard.md`) · `assets/` (4 starter HTML: `starter-cartoon-stage.html`, `starter-continuous-action.html`, `starter-css-motion.html`, `starter-canvas-procedural.html`). Rincian pemuatan selektif ada di `references/reference-index.md`.
