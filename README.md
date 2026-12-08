<div align="center">

<img src="icon.svg" width="96" alt="Ikon Explainer Motion">

# Explainer Motion

**Agent skill modular untuk membuat video explainer motion graphic di browser — bergerak seperti video, bukan slide.**<br>
Berfokus pada tiga gaya explainer deterministik dalam satu berkas HTML mandiri: **Cartoon Stage**, **Continuous Action**, dan **Cartoon Collage**.

[![Version](https://img.shields.io/badge/version-2.2.0-2f6fd6?style=flat-square)](#struktur-agent-skill)
[![License: MIT](https://img.shields.io/badge/license-MIT-3fa34d?style=flat-square)](LICENSE)
[![Agent Skills](https://img.shields.io/badge/format-Agent%20Skills-1c2a4a?style=flat-square)](#cara-menggunakan-agent-skill)

</div>

---

## Tiga Gaya Explainer

<table>
<tr>
<td width="33.3%" valign="top">
<img src="references/visuals/stage-anatomy.svg" alt="Anatomi Cartoon Stage"><br>
<b>Cartoon Stage</b> (Kartun Panggung)<br>
<sub>Satu panggung vektor hidup per adegan (≥10 benda bergerak), rig sendi aditif <code>J()</code>, kamera zoom logaritmik 1,08–1,95×, nol caption, palet flat cerah.</sub>
</td>
<td width="33.3%" valign="top">
<img src="references/visuals/continuous-viewpoints-continuity.svg" alt="Continuous Action 7 Viewpoints"><br>
<b>Continuous Action</b> (Aksi Kontinu)<br>
<sub>Satu subjek dari awal sampai akhir, dunia parallax mengalir <code>D(t)</code>, angka di <code>#deepObjs</code>, 7 sudut pandang full-frame via <code>whip()</code> (nol dashboard inset).</sub>
</td>
<td width="33.3%" valign="top">
<img src="references/visuals/collage-spatial-blueprints.svg" alt="Cartoon Collage Spatial World Map"><br>
<b>Cartoon Collage</b> (Kartun Kolase)<br>
<sub>Kertas krem dinamis <code>sizeWorld()</code>, akresi 3–5 elemen, wrapper <code>.cut</code> vs <code>.cut-body</code> drop-shadow, pill warna, dan koreografi kamera <code>CU/into → look → home → (+0,1s) say → into</code>.</sub>
</td>
</tr>
</table>

Setiap hasil kerja yang dibuat agen adalah satu berkas HTML mandiri: klik dua kali di browser untuk memutar tanpa server lokal (autoplay + loop tanpa player di layar; **membutuhkan koneksi internet saat pertama dibuka** untuk GSAP 3.12.5 ber-SRI & Google Fonts pada Collage/Action, dengan font sistem cadangan dan pesan galat ramah saat offline). Mendukung preset rasio native `DEFAULT_RATIO` (`16:9`/`9:16`), dan tambahkan `?debug=1` untuk membuka **QC HUD bawaan** (scrub deterministik, strip verifikasi VO `BEATS`, indikator zoom/view, overlay safe area 9:16, dan tombol **Audit**).

## Cara Menggunakan Agent Skill

Proyek ini adalah **Agent Skill murni** (bukan aplikasi web dan tidak membutuhkan server lokal) dengan **4 folder inti fungsional** (`references/`, `examples/`, `templates/`, `assets/`). Arahkan AI coding agent untuk memulai dari `SKILL.md`:

1. **Langkah 0 (Intake — konteks ramping):** Cukup baca **`SKILL.md`** saja (Decision Tree & Langkah Nol sudah tertanam di sana).
2. **Fase 1 — Pra-Produksi & Naskah (Proyek Baru, Wajib ACC User sebelum coding):** Muat `references/explainer-core.md` + `templates/production-brief.md` + 1 panduan gaya (+ opsional `references/asset-consistency.md` / `references/reference-index.md`, tetap **≤ 4 berkas tambahan/fase**) untuk menyusun `production-brief.md` (*Brief Ringkas* tersedia untuk video `≤ 30 dtk`) dan `vo-script.md`, lalu **berhenti menunggu persetujuan user** sebelum membuat `index.html`. *(Untuk **Mode Revisi / Upgrade** pada `index.html` yang sudah ada, Fase 1 dilewati — langsung sunting & jalankan Audit QC Dua Lapis.)*
3. **Fase 2 — Bangun `index.html` (Pasca-ACC):** Muat starter resmi & **1–2 diagram SVG yang paling relevan** (≤ 4 berkas tambahan per fase sesuai resep `references/reference-index.md` §3):
   - **Cartoon Stage** → `references/cartoon-stage.md` + 1–2 diagram relevan di `references/visuals/stage-*.svg` + `assets/starter-cartoon-stage.html`
   - **Continuous Action** → `references/continuous-action.md` + `references/visuals/continuous-viewpoints-continuity.svg` + `assets/starter-continuous-action.html`
   - **Cartoon Collage** → `references/cartoon-collage.md` + `references/visuals/collage-spatial-blueprints.svg` + `assets/starter-cartoon-collage.html`
4. **Audit Dua Lapis Sebelum Serah (atau Revisi):** `references/anti-ppt.md` (sumber tunggal **`F-01..F-12`**) + `templates/qc-audit-scorecard.md` + `examples/good-vs-bad.md` / `examples/before-after.md`.

> **Catatan Preview & Workspace Sementara:** File `index.html` dan `package.json` di root hanya berfungsi sebagai alat visualisasi/validasi lokal di lingkungan preview dan **bukan** bagian inti saat paket diekspor sebagai Agent Skill mandiri.

## Struktur Agent Skill

```text
SKILL.md                                   Router utama, Decision Tree, Langkah Nol, Alur 2 Fase & Mode Revisi (v2.2.0)
references/                                [BACA] Pengetahuan, aturan, indeks, & diagram visual SVG
  reference-index.md                       Peta retrieval bertahap (≤4 berkas/fase) + guardrail anti-copy
  explainer-core.md                        Alur 2 Fase, VO Pacing & Durasi Bebas, Skala 1 H, Tipografi Efektif 9:16, Interoperabilitas
  anti-ppt.md                              Sumber tunggal 12 pola kegagalan (F-01..F-12) -> perbaikan + cek ?debug=1
  asset-consistency.md                     Character/Subject Bible & Style Lock Prompt Presets
  cartoon-stage.md                         Panduan & QC khusus Cartoon Stage (termasuk sit/stand/lean)
  continuous-action.md                     Panduan & QC khusus Continuous Action
  cartoon-collage.md                       Panduan & QC khusus Cartoon Collage
  visuals/                                 Single source of truth visual (11 SVG beranotasi, terbaca teks & visual)
    shared-camera-composition.svg          Shot grammar (WS/MS/MCU/CU), Lead Room, Reframing & Safe Area 9:16
    shared-scale-perspective.svg           Tangga skala semi-realistis 1 H, 4 camera angles & cakrawala, 2.5D & parallax
    shared-color-lighting-motion.svg       Color Script 70-20-10, Light Direction Anchor, & kurva gerak GSAP anti-robot
    shared-good-vs-bad.svg                 Split-screen perbandingan Baik vs Buruk (F-01..F-12)
    stage-anatomy.svg                      Anatomi panggung Cartoon Stage, 3 bidang kedalaman, >=10 benda bergerak
    stage-poses-expressions.svg            Hierarki rig aditif J(), 6 pose siluet, 6 ekspresi wajah
    stage-character-details.svg            Anatomi 9 gestur tangan Bezier (carry vs grip), puppet rig ~5 kepala, 4 sudut, rambut
    stage-environments-architecture.svg    Arsitektur eksterior 2.5D sejati, interior 3-bidang Window-Depth, pohon 2-tone
    stage-interactions-props.svg           Pose duduk/tidur (sit/stand), 5 pola prop handSlot, & interaksi 2 karakter
    continuous-viewpoints-continuity.svg   Lapisan #side/#deepObjs, kurva VK, pita 9:16, & katalog 7 sudut pandang
    collage-spatial-blueprints.svg         Spatial World Map 16:9 & 9:16, akresi 3–5, timing say(), .cut/.cut-body
examples/                                  [PELAJARI] Pembelajaran kontrastif & studi kasus ujung-ke-ujung (flat)
  good-vs-bad.md                           Katalog 12 pola kegagalan F-01..F-12 & ambang kualitas
  before-after.md                          3 studi transformasi perbaikan nyata draf lemah -> matang
  case-cartoon-stage.md                    Studi kasus lengkap Input -> Brief -> Beat -> Hard Stop Gate -> Code Map -> QC
  case-continuous-action.md                Studi kasus lengkap Input -> Brief -> Beat -> Hard Stop Gate -> Code Map -> QC
  case-cartoon-collage.md                  Studi kasus lengkap Input -> Brief -> Beat -> Hard Stop Gate -> Code Map -> QC
templates/                                 [ISI] Kerangka kerja terstruktur siap pakai
  production-brief.md                      Style Brief + Pacing VO + Beat Sheet + Character/Asset Manifest
  qc-audit-scorecard.md                    Kartu skor validasi 2 lapis (?debug=1 + F-01..F-12 + Audit Font Efektif & 9:16)
assets/                                    [PAKAI] Starter HTML v2.2 dengan SRI GSAP, guard offline, font efektif, & QC Audit
  starter-cartoon-stage.html               Starter Cartoon Stage (termasuk sit/stand/lean)
  starter-continuous-action.html           Starter Continuous Action
  starter-cartoon-collage.html             Starter Cartoon Collage
```

## Lisensi

[MIT](LICENSE). Proyek ini sebagian merupakan *fork* dan pengembangan lanjutan dari `bang-motion` karya **Bang Tutorial** (lisensi MIT).
