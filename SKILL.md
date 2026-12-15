---
name: explainer-motion
description: Build deterministic code-based animated explainer videos and motion graphics in HTML/CSS/WAAPI, Inline SVG + GSAP pseudo-2.5D, Canvas 2D procedural, and modular WebGL2/GLSL/Three.js (16:9 & 9:16). Use when the user asks to create or fix an "explainer video", "motion graphic", "kinetic typography", "animated explainer", "procedural canvas animation", "cartoon stage", "continuous action", "video penjelasan", "kartun edukasi", "tipografi kinetik", or web animations that feel like static PowerPoint slides.
license: MIT
metadata:
  version: "3.0.0"
---

# Explainer Motion — Multi-Engine Code-Based Video Skill (v3.0.0)

> **[ALUR 2 FASE]**
> - **Proyek Baru (Fase 1 → ACC → Fase 2):**
>   1. **Fase 1 (Pra-Produksi):** Kunci Gaya/Tier, Rasio, & Durasi via Langkah Nol → susun **`production-brief.md`** & **`vo-script.md`** → **BERHENTI & MINTA ACC USER** sebelum menyalin starter atau menulis kode (kecuali user meminta *bypass* eksplisit).
>   2. **Fase 2 (Produksi):** Salin starter resmi di `assets/` (atau bangun `src/` untuk Tier 4–6), terapkan `references/visuals-digest.md`, verifikasi hasil terhadap `references/anti-ppt.md` (`F-01..F-10`) & `?debug=1` (`runAudit()`), lalu serahkan output + `vo-script.md` final.
> - **Mode Revisi / Upgrade Kode Eksisting:** Lewati Fase 1; langsung sunting kode, cek `F-01..F-10` & uji regresi (`examples/before-after.md`), lalu serahkan hasilnya.

## 1. Decision Tree & *Right-Sizing* (Tier 1–6)

Pilih **Tier paling ringan** yang memenuhi kebutuhan cerita (`references/tech-selection-matrix.md`). Jangan memakai Three.js bila CSS/SVG/Canvas cukup, dan jangan memasang GSAP bila CSS/WAAPI cukup.

| Tier & Jalur | Sinyal Topik & Kapan Dipilih | Referensi Pendamping | Starter / Output |
|---|---|---|---|
| **Tier 1 · CSS / WAAPI** *(0 Dep)* | Tipografi kinetik, *title card*, UI cards, transisi geometris bersih | `references/tech-selection-matrix.md` · `references/visuals-digest.md` | `assets/starter-css-motion.html` |
| **Tier 2A · Cartoon Stage** *(SVG+GSAP)* | Tokoh/manusia, sebab-akibat, edukasi, pseudo-2.5D vektor, nol caption | `references/cartoon-stage.md` · `references/visuals-digest.md` | `assets/starter-cartoon-stage.html` |
| **Tier 2B · Continuous Action** *(SVG+GSAP)* | Kecepatan, rute, jarak, transportasi, alur proses kontinu (1 subjek nonstop) | `references/continuous-action.md` · `references/visuals-digest.md` | `assets/starter-continuous-action.html` |
| **Tier 3 · Canvas 2D** *(0 Dep)* | Partikel banyak (`200–10.000`), gelombang data, trail cair, grafis generatif 2D | `references/tech-selection-matrix.md` · `references/visuals-digest.md` | `assets/starter-canvas-procedural.html` |
| **Tier 4–5 · WebGL2 / Three.js** *(Modular)* | Shader kustom GPU, kamera 3D 360°, model `.glb`, partikel GPU | `references/webgl-three-standards.md` · `references/visuals-digest.md` | Proyek Modular (`src/`) |
| **Tier 6 · React + Engine** *(Modular)* | State UI data kompleks / aplikasi interaktif penuh bersama mesin animasi | `references/tech-selection-matrix.md` · `references/visuals-digest.md` | Proyek Modular (`src/`) |

### Langkah Nol (Jika Belum Disebut User)
Ajukan **1 pertanyaan ringkas** (lewati yang sudah disebut):
1. **Gaya / Tier** *(sertakan 1 rekomendasi paling ringan + alasan singkat)*.
2. **Rasio:** `16:9` *(default)* · `9:16` *(Reels/TikTok/Shorts)*.
3. **Durasi:** bebas sesuai kebutuhan (`15` / `30` / `60` dtk *default*, rumus `2,2–2,5 kata/dtk`).

## 2. Empat Hukum Inti & Standar Produksi

1. **Ini Video, Bukan Slide (`references/anti-ppt.md`):** Patuhi **`F-01..F-10`** — nol `<section>` fade (`F-01`), maks. 2 tingkat teks & nol caption di Stage (`F-02`), ≥10 benda bergerak di Stage (`F-03`), zoom Stage ≥ `1,08` (`F-04`), teks efektif ≥ `30 px` (`34 px` diegetik Stage) pasca-skala `.safe` & aman dari zona UI `9:16` (`F-09`), serta skala `1 H = 342 px` & pseudo-2.5D (`F-10`).
2. **Deterministik 100%:** Nol `Date.now()`, `performance.now()`, atau `Math.random()` di jalur render. Gunakan `createRng(seed)`. Semua gerak adalah fungsi murni dari waktu virtual `t`; scrub via `window.OPENER.seek(t)` wajib akurat maju-mundur.
3. **Lifecycle, Profil Output, & Anti-Copy:**
   - **Single-File (Tier 1–3):** Standalone `index.html` via `file://`. Tier 1 & 3 **0 dependensi**; Tier 2A/2B pakai GSAP `3.12.5` (SRI `integrity`). Semua starter mendukung `DEFAULT_RATIO`, `BEATS`, `prefers-reduced-motion` *(nonaktif saat `?clean=1`)*, `dispose()`, pintasan `R`/`Space`, `?debug=1`, dan `?clean=1`.
   - **Modular (Tier 4–6):** Struktur `src/` modular dengan `dispose()` GPU penuh (`references/webgl-three-standards.md`).
   - **Object Identity Lock & Anti-Copy:** Pertahankan siluet, komponen fungsional, dan sumbu gerak objek referensi (diadaptasi ke palet *Color Script 70–20–10* + *2-tone shading* pseudo-2.5D). Buang 100% subjek/teks/hex contoh internal; gunakan `references/visuals-digest.md` alih-alih menyalin demo.
4. **Kejujuran Verifikasi:** Dilarang mengklaim lolos uji browser atau ekspor MP4 bila tidak benar-benar dijalankan. Tanpa browser runner/FFmpeg, jalankan cek statis dan nyatakan jujur **`VERIFIED_STATIC`** + **`MANUAL_BROWSER_CHECK_REQUIRED`**.

## 3. Peta Berkas & Pemuatan Selektif

Muat seperlunya per fase (maks. **3–4 berkas**):
- **Fase 1:** `references/explainer-core.md` + `templates/production-brief.md` + panduan Tier (`references/cartoon-stage.md` / `continuous-action.md` / `tech-selection-matrix.md` / `webgl-three-standards.md`) + *(opsional `references/asset-consistency.md` jika multi-tokoh/referensi objek kompleks)*.
- **Fase 2 & Verifikasi:** Starter resmi di `assets/` + `references/visuals-digest.md` + `references/anti-ppt.md` (+ `examples/before-after.md` saat revisi).
- **Checklist Penyerahan:**
  - [ ] Tier paling ringan & dimulai dari starter resmi `assets/` (atau `src/` modular Tier 4–6)
  - [ ] Fase 1 lolos ACC user (`production-brief.md` + `vo-script.md` ~`2,2–2,5 kata/dtk`)
  - [ ] Deterministik (`createRng`, `dispose`, `prefers-reduced-motion`, nol `Date.now`/`Math.random`), bebas **`F-01..F-10`**, `BEATS` & VO sinkron
  - [ ] Mode normal tanpa player (autoplay + loop), `?clean=1` tahan frame 0, `?debug=1` aktif, status verifikasi jujur
