# Reference Index & Protokol Pengambilan Selektif (v2.2.0)

Peta *Just-in-Time Retrieval* agar AI Agent hanya memuat **maksimal 4 berkas tambahan per fase** (tidak perlu dimuat di Langkah 0 — cukup baca `SKILL.md` dulu).

---

## 1. Guardrail Anti-Copy & Referensi Eksternal

- **Substitusi Total:** Buang 100% subjek, nama tokoh, teks, dan palet mentah dari `examples/` maupun `references/visuals/` — ekstrak hanya prinsip struktural ke `production-brief.md`.
- **Status Referensi Eksternal:** Tandai sumber di *Reference Coverage & Traceability* sebagai **`[VERIFIED]`** (berkas/spec telah dibaca), **`[INFERRED]`** (diturunkan wajar dari teks user/standar skill), **`[TEMPORARY]`** (placeholder menunggu konfirmasi), atau **`[MISSING]`** (aset resmi brand/logo/maskot tidak tersedia → wajib eskalasi di Langkah 2, jangan mengarang).
- **Hierarki Prioritas Konflik (tertinggi → terendah):**
  1. **Instruksi Eksplisit User & Aset yang Disetujui User** *(bila bertabrakan dengan `F-01..F-12`, peringatkan risikonya dalam 1 kalimat + tawarkan 1 alternatif patuh-gaya, lalu ikuti keputusan akhir user; tidak meniadakan Hard Stop Gate proyek baru kecuali bypass eksplisit)*.
  2. **Hukum Teknis Inti** (determinisme 100% berbasis `tl.time()`, font efektif `≥ 30 px` pasca-`.safe`, single-file `file://`).
  3. **Aturan Gaya & Pencegahan `F-01..F-12`** (`references/anti-ppt.md`, `references/explainer-core.md`, panduan gaya, & diagram SVG).
  4. **Production Brief yang Disetujui** *(atau `index.html` sebelumnya saat Mode Revisi)*.
  5. **Interpretasi Generatif Agent**.

---

## 2. Tabel Indeks Ringkas (4 Kolom)

| ID | Gaya · Tahap | Pemicu Tugas & Kode Dicegah | Berkas |
|---|---|---|---|
| `DOC-CORE` | Semua · Fase 1, 2 | Pacing VO & durasi bebas, skala `1 H`, 9:16 & font efektif pasca-`.safe`, penyerahan (`F-11`, `F-12`) | `references/explainer-core.md` |
| `DOC-ANTIPPT` | Semua · QC / Revisi | **Sumber tunggal `F-01..F-12`**, perbaikan wajib, & pemeriksaan `?debug=1` | `references/anti-ppt.md` |
| `DOC-CONSIST` | Semua · Langkah 3 | ≥1 tokoh, cutout generate, atau subjek lintas-view (`F-08`) | `references/asset-consistency.md` |
| `DOC-STAGE` | Stage · Fase 1, 2 | 7 hukum Stage, `J()` aditif, `sit/stand/lean`, zoom `1,08–1,95×` (`F-02`, `F-03`, `F-04`, `F-06`) | `references/cartoon-stage.md` |
| `DOC-CONT` | Action · Fase 1, 2 | 7 prinsip, 7 viewpoints, `VK → D(t)`, `whip()`, `#deepObjs`, anti-`visibility` leak (`F-07`, `F-08`) | `references/continuous-action.md` |
| `DOC-COLL` | Collage · Fase 1, 2 | Akresi 3–5, `CU/into → look → home → (+0,1s) say → into`, `sizeWorld()`, `.cut/.cut-body` (`F-03`, `F-09`, `F-10`, `F-11`) | `references/cartoon-collage.md` |
| `VIS-SHARED-CAM` | Semua · Fase 1, 2 | Shot grammar (`WS/MS/MCU/CU`), Lead Room, reframing & safe-area `9:16` (`F-11`) | `references/visuals/shared-camera-composition.svg` |
| `VIS-SHARED-SCALE` | Semua · Fase 1, 2 | Tangga skala `1 H`, 4 camera angles + horizon, 2,5D, rasio parallax (`F-12`) | `references/visuals/shared-scale-perspective.svg` |
| `VIS-SHARED-LIGHT` | Semua · Fase 1, 2 | Color Script 70–20–10, Light Direction Anchor, 2-tone split, kurva gerak GSAP (`F-05`, `F-12`) | `references/visuals/shared-color-lighting-motion.svg` |
| `VIS-SHARED-GVB` | Semua · QC | Kontras visual Baik vs Buruk lintas gaya (`F-01..F-12`) | `references/visuals/shared-good-vs-bad.svg` |
| `VIS-STAGE-ANAT` | Stage · Fase 2 | 3 bidang kedalaman flat, ground `y=0`, `ch.sdJ`, ≥10 gerak (`F-03`, `F-04`, `F-06`) | `references/visuals/stage-anatomy.svg` |
| `VIS-STAGE-POSE` | Stage · Fase 1, 2 | Hierarki `J()`, batas sudut anatomis, 6 siluet + anticipation, 6 ekspresi (`F-06`) | `references/visuals/stage-poses-expressions.svg` |
| `VIS-STAGE-CHAR` | Stage · Fase 1, 2 | 9 gestur tangan Bezier (`carry` vs `grip`), puppet rig ~5 kepala, 4 sudut, rambut | `references/visuals/stage-character-details.svg` |
| `VIS-STAGE-ENV` | Stage · Fase 2 | Arsitektur gable 2,5D, panel rata di atap, interior Window-Depth, pohon 2-tone (`F-12`) | `references/visuals/stage-environments-architecture.svg` |
| `VIS-STAGE-INT` | Stage · Fase 2 | Pose duduk `sit()`/`stand()`, tidur, 5 pola `handSlot`, dialog eye-line 2 tokoh (`F-06`, `F-08`) | `references/visuals/stage-interactions-props.svg` |
| `VIS-CONT-VIEW` | Action · Fase 1, 2 | Z-order `#deepObjs`, kurva `VK > 0`, pita 9:16, 3 Subject Anchors, 7 viewpoints (`F-07`, `F-08`) | `references/visuals/continuous-viewpoints-continuity.svg` |
| `VIS-COLL-MAP` | Collage · Fase 1, 2 | Grid zig-zag 16:9/9:16, akresi 3–5, jeda `+0,1s` pasca-`home()`, `.cut/.cut-body` (`F-09`, `F-10`, `F-11`) | `references/visuals/collage-spatial-blueprints.svg` |
| `EX-GVB` | Semua · QC | Rubrik kontrastif lengkap `F-01..F-12` & ambang kualitas | `examples/good-vs-bad.md` |
| `EX-BA` | Semua · QC / Revisi | 3 studi transformasi perbaikan nyata (*Before → After*) | `examples/before-after.md` |
| `EX-STAGE` · `EX-CONT` · `EX-COLL` | Per Gaya · Fase 1 | Studi kasus ujung-ke-ujung (*Input → Brief → Beat → Gate → Code Map → QC*) | `examples/case-cartoon-stage.md` · `examples/case-continuous-action.md` · `examples/case-cartoon-collage.md` |
| `TPL-BRIEF` | Semua · Fase 1 | Template `production-brief.md` + `vo-script.md` (termasuk opsi Brief Ringkas `≤ 30 dtk`) | `templates/production-brief.md` |
| `TPL-QC` | Semua · QC / Revisi | Kartu skor validasi 2 lapis (`?debug=1` + `F-01..F-12`) | `templates/qc-audit-scorecard.md` |

---

## 3. Resep Pemuatan Bertahap (*≤ 4 Berkas Tambahan per Fase*)

- **Cartoon Stage:**
  - *Fase 1:* `DOC-CORE` + `DOC-STAGE` + `TPL-BRIEF` + (`EX-STAGE` atau `DOC-CONSIST`)
  - *Fase 2 (Bangun):* `assets/starter-cartoon-stage.html` + `VIS-STAGE-ANAT` + 1 SVG kondisional (`VIS-STAGE-ENV` / `VIS-STAGE-POSE` / `VIS-STAGE-CHAR` / `VIS-STAGE-INT`) + (`VIS-SHARED-CAM` atau `VIS-SHARED-SCALE`)
  - *Audit / Revisi:* `DOC-ANTIPPT` + `TPL-QC` + (`EX-GVB` atau `EX-BA`)
- **Continuous Action:**
  - *Fase 1:* `DOC-CORE` + `DOC-CONT` + `TPL-BRIEF` + (`VIS-CONT-VIEW` atau `DOC-CONSIST`)
  - *Fase 2 (Bangun):* `assets/starter-continuous-action.html` + `VIS-CONT-VIEW` + `VIS-SHARED-CAM` + `EX-CONT`
  - *Audit / Revisi:* `DOC-ANTIPPT` + `TPL-QC` + (`EX-GVB` atau `EX-BA`)
- **Cartoon Collage:**
  - *Fase 1:* `DOC-CORE` + `DOC-COLL` + `TPL-BRIEF` + (`VIS-COLL-MAP` atau `DOC-CONSIST`)
  - *Fase 2 (Bangun):* `assets/starter-cartoon-collage.html` + `VIS-COLL-MAP` + `VIS-SHARED-CAM` + `EX-COLL`
  - *Audit / Revisi:* `DOC-ANTIPPT` + `TPL-QC` + (`EX-GVB` atau `EX-BA`)
