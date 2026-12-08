<div align="center">

<img src="icon.svg" width="96" alt="Ikon Explainer Motion">

# Explainer Motion

**Agent skill multi-engine untuk produksi video animasi & motion graphic berbasis kode — bergerak seperti video, bukan slide.**<br>
Mencakup dua gaya explainer SVG utama (**Cartoon Stage** & **Continuous Action**), dua starter **0-dependensi offline** (**CSS / WAAPI Motion** & **Canvas 2D Procedural**), serta standar modular **WebGL2 / GLSL / Three.js**.

[![Version](https://img.shields.io/badge/version-3.0.0-2f6fd6?style=flat-square)](#struktur-agent-skill)
[![License: MIT](https://img.shields.io/badge/license-MIT-3fa34d?style=flat-square)](LICENSE)
[![Agent Skills](https://img.shields.io/badge/format-Agent%20Skills-1c2a4a?style=flat-square)](#cara-menggunakan-agent-skill)

</div>

---

## Arsitektur Multi-Engine & Right-Sizing (v3.0)

Agen **tidak** memaksa satu teknologi untuk semua proyek. Melalui **Tech Selection Gate** (`references/tech-selection-matrix.md`), agen memilih engine paling ringan yang mampu memenuhi kebutuhan kreatif:

<table>
<tr>
<td width="50%" valign="top">
<img src="references/visuals/stage-anatomy.svg" alt="Anatomi Cartoon Stage"><br>
<b>Tier 2A · Cartoon Stage</b> (SVG + GSAP · Single-File)<br>
<sub>Satu panggung vektor hidup per adegan (≥10 benda bergerak), rig sendi aditif <code>J()</code>, perspektif pseudo-2.5D vektor, kamera zoom logaritmik 1,08–1,95×, nol caption.</sub>
</td>
<td width="50%" valign="top">
<img src="references/visuals/continuous-viewpoints-continuity.svg" alt="Continuous Action 7 Viewpoints"><br>
<b>Tier 2B · Continuous Action</b> (SVG + GSAP · Single-File)<br>
<sub>Satu subjek dari awal sampai akhir, dunia parallax mengalir <code>D(t)</code>, angka di <code>#deepObjs</code>, 7 sudut pandang full-frame via <code>whip()</code> (nol dashboard inset).</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<b>Tier 1 · CSS / WAAPI Motion</b> (0-Dependensi · Offline 100%)<br>
<sub>Untuk kinetic typography, UI product walkthrough, lower-third, dan graphic transition cepat. Memakai Web Animations API deterministik (<code>currentTime = t * 1000</code>), compositor-only, nol CDN.</sub>
</td>
<td width="50%" valign="top">
<b>Tier 3 · Canvas 2D Procedural</b> (0-Dependensi · Offline 100%)<br>
<sub>Untuk partikel masif, visualisasi gelombang/data generatif, dan efek prosedural deterministik ber-seed <code>createRng(seed)</code> dengan DPR clamp & nol alokasi per-frame.</sub>
</td>
</tr>
</table>

> **Tier 4–6 · WebGL2 / GLSL / Three.js / React (Modular Project):** Khusus brief yang secara eksplisit meminta shader GPU kustom (Tier 4), kamera 3D 360° / model `.glb` / partikel GPU (Tier 5, panduan: `references/webgl-three-standards.md`), atau komposisi UI berbasis state data kompleks (Tier 6). Untuk aset 3D di dalam ilustrasi/explainer 2D, tetap gunakan **pseudo-2.5D berbasis vektor 2D** (Tier 2A).

Seluruh 4 starter HTML (`Tier 1–3`) memiliki **paritas runtime v3.0**: deterministik 100% (`createRng(seed)`, nol `Date.now`/`performance.now`/`Math.random`), preset rasio `DEFAULT_RATIO` (`16:9`/`9:16`), dukungan `prefers-reduced-motion`, pembersihan `dispose()`, mode rekam `?clean=1`, dan **QC HUD `?debug=1`** (scrub, strip `BEATS`, overlay safe area `9:16`, dan tombol **Audit**).

## Cara Menggunakan Agent Skill

Proyek ini adalah **Agent Skill murni** dengan folder inti fungsional (`references/`, `examples/`, `templates/`, `assets/`, `scripts/`). Arahkan AI coding agent untuk memulai dari `SKILL.md`:

1. **Langkah 0 (Intake — konteks ramping):** Baca **`SKILL.md`** (Decision Tree Tier 1–6, Tech Selection Gate, dan 4 Hukum Inti tertanam di sana).
2. **Fase 1 — Pra-Produksi, Validasi Referensi, & Tech Selection Gate (Wajib ACC User):** Muat ketat **≤ 4 berkas tambahan** (`references/explainer-core.md` + `templates/production-brief.md` + 1 panduan Tier terpilih + maks. 1 berkas kondisional) untuk menyusun `production-brief.md` (termasuk §1B Validasi Referensi & §1C Tech Selection Gate) dan `vo-script.md`, lalu **berhenti menunggu ACC user** sebelum coding. *(Untuk **Mode Revisi / Upgrade** pada kode yang sudah ada, Fase 1 dilewati.)*
3. **Fase 2 — Bangun Output (Pasca-ACC · Hemat Token & Anti-Copy Bias):** Salin starter resmi yang tepat + muat **`references/visuals-digest.md`** (ringkasan semantik 10 diagram tanpa koordinat/hex mentah — hemat >95% token; berkas `references/visuals/*.svg` dipakai untuk galeri manusia & inspeksi vision on-demand):
   - **Tier 1 · CSS / WAAPI Motion** → `assets/starter-css-motion.html` + `references/visuals-digest.md`
   - **Tier 2A · Cartoon Stage** → `assets/starter-cartoon-stage.html` + `references/visuals-digest.md`
   - **Tier 2B · Continuous Action** → `assets/starter-continuous-action.html` + `references/visuals-digest.md`
   - **Tier 3 · Canvas 2D Procedural** → `assets/starter-canvas-procedural.html` + `references/visuals-digest.md`
   - **Tier 4–6 · WebGL2 / GLSL / Three.js / React** → `references/webgl-three-standards.md` + `references/visuals-digest.md`
4. **3 Audit Independen & Kejujuran Verifikasi:** Jalankan `references/anti-ppt.md` (`F-01..F-10`) + `templates/qc-audit-scorecard.md` (Code Correctness, Visual Correctness + `Ref-01..Ref-05`, dan Integration/Regression). Agen wajib melaporkan status verifikasi secara jujur (`VERIFIED_STATIC` + `MANUAL_BROWSER_CHECK_REQUIRED` bila tanpa browser runner otomatis; dilarang mengklaim uji browser/ekspor yang tidak dijalankan).

> **Catatan Preview & Workspace Sementara:** File `index.html` dan `package.json` di root hanya berfungsi sebagai alat visualisasi/validasi lokal di lingkungan preview dan **bukan** bagian inti saat paket diekspor sebagai Agent Skill mandiri.

## Struktur Agent Skill

```text
SKILL.md                                   Router utama v3.0.0, Multi-Engine Decision Tree, Tech Gate, 3 Audit & Kejujuran Verifikasi
references/                                [BACA] Pengetahuan, standar multi-engine, indeks, & diagram visual SVG
  reference-index.md                       Peta retrieval bertahap (≤4 berkas/fase) + validasi referensi §1B
  explainer-core.md                        Alur 2 Fase, VO Pacing, Skala 1 H, Pseudo-2.5D, Standar Rekayasa §7 & Interoperabilitas
  tech-selection-matrix.md                 Matriks Right-Sizing (CSS/WAAPI -> SVG+GSAP -> Canvas 2D -> WebGL/Three.js -> React)
  webgl-three-standards.md                 Standar produksi deterministik WebGL2, GLSL, & Three.js r160+ (dispose, PBR, anti-NaN)
  anti-ppt.md                              Sumber tunggal 10 pola kegagalan (F-01..F-10) -> perbaikan + cek ?debug=1
  asset-consistency.md                     Character/Subject Bible, Object Identity Lock, Pseudo-2.5D, & Style Lock Presets
  cartoon-stage.md                         Panduan & QC khusus Cartoon Stage (termasuk sit/stand/lean)
  continuous-action.md                     Panduan & QC khusus Continuous Action
  visuals-digest.md                        Ringkasan semantik 10 diagram VIS-* bebas hex/koordinat (default Fase 2 AI agent)
  visuals/                                 Galeri visual manusia & referensi vision on-demand (10 SVG beranotasi v3.0)
    shared-camera-composition.svg          Shot grammar (WS/MS/MCU/CU), Lead Room, Reframing & Safe Area 9:16
    shared-scale-perspective.svg           Tangga skala semi-realistis 1 H, 4 camera angles & cakrawala, 2.5D & parallax
    shared-color-lighting-motion.svg       Color Script 70-20-10, Light Direction Anchor, & kurva gerak GSAP anti-robot
    shared-good-vs-bad.svg                 Split-screen perbandingan Baik vs Buruk (F-01..F-10)
    stage-anatomy.svg                      Anatomi panggung Cartoon Stage, 3 bidang kedalaman, >=10 benda bergerak
    stage-poses-expressions.svg            Hierarki rig aditif J(), 6 pose siluet, 6 ekspresi wajah
    stage-character-details.svg            Anatomi 9 gestur tangan Bezier (carry vs grip), puppet rig ~5 kepala, 4 sudut, rambut
    stage-environments-architecture.svg    Arsitektur eksterior 2.5D sejati, interior 3-bidang Window-Depth, pohon 2-tone
    stage-interactions-props.svg           Pose duduk/tidur (sit/stand), 5 pola prop handSlot, & interaksi 2 karakter
    continuous-viewpoints-continuity.svg   Lapisan #side/#deepObjs, kurva VK, pita 9:16, & katalog 7 sudut pandang
examples/                                  [PELAJARI] Pembelajaran kontrastif & studi kasus ujung-ke-ujung (flat)
  good-vs-bad.md                           Katalog 10 pola kegagalan F-01..F-10 & ambang kualitas
  before-after.md                          2 studi transformasi perbaikan nyata draf lemah -> matang
  case-cartoon-stage.md                    Studi kasus lengkap Input -> Brief -> Beat -> Hard Stop Gate -> Code Map -> QC
  case-continuous-action.md                Studi kasus lengkap Input -> Brief -> Beat -> Hard Stop Gate -> Code Map -> QC
templates/                                 [ISI] Kerangka kerja terstruktur siap pakai
  production-brief.md                      Style Brief + §1B Validasi Ref + §1C Tech Selection Gate + Beat Sheet + Manifest
  qc-audit-scorecard.md                    Kartu skor 3 Audit Independen (Code, Visual F-01..F-10 + Ref-01..Ref-05, & Kejujuran Status)
assets/                                    [PAKAI] 4 Starter HTML v3.0 deterministik (createRng, dispose, reduced-motion, QC HUD)
  starter-css-motion.html                  Tier 1 · Starter CSS / WAAPI Motion (0-dependensi, offline 100%, kinetic typography & UI)
  starter-cartoon-stage.html               Tier 2A · Starter Cartoon Stage (SVG + GSAP 3.12.5 SRI + sit/stand/lean + audit F-03 per-panggung)
  starter-continuous-action.html           Tier 2B · Starter Continuous Action (SVG + GSAP 3.12.5 SRI + parallax D(t))
  starter-canvas-procedural.html           Tier 3 · Starter Canvas 2D Procedural (0-dependensi, offline 100%, partikel/gelombang ber-seed)
scripts/                                   [VALIDASI] Helper validasi statis lintas berkas & pencegahan kebocoran dispose()
  validate-skill.mjs                       Validator CI lokal (`npm run build` / `npm run lint`)
```

## Lisensi

[MIT](LICENSE). Proyek ini sebagian merupakan *fork* dan pengembangan lanjutan dari `bang-motion` karya **Bang Tutorial** (lisensi MIT).
