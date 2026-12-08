---
name: explainer-motion
description: Membangun video explainer motion graphic deterministik satu berkas HTML (SVG + GSAP, 16:9/9:16) dalam gaya Cartoon Stage, Continuous Action, atau Cartoon Collage. Gunakan saat user meminta "explainer video", "motion graphic", "animated explainer", "video penjelasan", "kartun edukasi", "cartoon stage", "continuous action", "cartoon collage", atau memperbaiki animasi web yang terasa seperti slide PPT.
license: MIT
metadata:
  version: "2.2.0"
---

# Explainer Motion — Agent Skill Explainer Motion Graphic (v2.2.0)

> **[WAJIB — PROTOKOL 2 FASE / HARD STOP GATE]**
> 1. **Proyek Baru — Wajib 2 Fase (Minimal 2 Giliran Chat):**
>    - **FASE 1 (Giliran 1 — Pra-Produksi & Naskah):** Kunci 3 keputusan via Langkah Nol (lewati yang sudah disebut), lalu susun & tampilkan **`production-brief.md`** (*Style Brief + Beat Sheet + Character/Asset Manifest*) dan **`vo-script.md`** *(untuk video pendek `≤ 30 dtk`, boleh memakai versi **Brief Ringkas** 5 baris + tabel Beat Sheet ringkas + draf VO)*. **BERHENTI & AKHIRI GILIRAN DI SINI** menunggu ACC/revisi user.
>    - **LARANGAN KERAS FASE 1:** **DILARANG** menyalin starter, membuat `index.html`, atau menulis kode animasi sebelum user menyetujui Fase 1 (*"oke" / "lanjut" / "setuju"*) — meskipun gaya, rasio, durasi, dan topik sudah lengkap di prompt pertama. Pengecualian proyek baru hanya bila user menulis *bypass* eksplisit (mis. *"langsung buat `index.html` tanpa tahap brief"*).
>    - **FASE 2 (Pasca-ACC — Produksi & QC):** Salin starter resmi, bangun `index.html`, jalankan Audit QC Dua Lapis, lalu serahkan `index.html` + `vo-script.md` final.
> 2. **Mode Revisi / Upgrade `index.html` yang Sudah Ada (TANPA Hard Stop Gate):**
>    - Jika user meminta perbaikan bug, upgrade motion/timing/warna/UI, atau adaptasi rasio pada `index.html` yang sudah ada, **lewati Fase 1**: langsung sunting `index.html` (perbarui `vo-script.md` bila durasi/narasi berubah), lalu **wajib** jalankan **Audit QC Dua Lapis** (`templates/qc-audit-scorecard.md` + `examples/before-after.md`).
>    - *Kembali ke Fase 1* hanya jika revisi mengubah gaya utama, topik, atau struktur cerita secara total.

Dokumen ini adalah **router utama** dan **satu-satunya berkas wajib di giliran awal** (pemuatan bertahap untuk menjaga konteks ramping):
- **Langkah 0 (Intake):** Cukup baca **`SKILL.md` ini**.
- **Fase 1 (Pra-Produksi):** Muat `references/explainer-core.md` + `templates/production-brief.md` + 1 panduan gaya (`references/cartoon-stage.md` / `continuous-action.md` / `cartoon-collage.md`) + opsional `references/reference-index.md` / `references/asset-consistency.md` (**≤ 4 berkas tambahan/fase**).
- **Fase 2 (Bangun `index.html`):** Muat starter resmi di `assets/` + 1–2 diagram SVG paling relevan.
- **Fase 2 (Audit QC / Revisi):** Muat `references/anti-ppt.md` (sumber tunggal `F-01..F-12`) + `templates/qc-audit-scorecard.md` (+ `examples/good-vs-bad.md` / `examples/before-after.md` bila perlu).

## 1. Decision Tree & Peta Routing 3 Gaya

| Gaya | Sinyal Topik & Kapan Dipilih | Referensi & Diagram Visual | Starter Resmi |
|---|---|---|---|
| **Cartoon Stage** | Ada **tokoh/manusia**, cerita sebab-akibat, edukasi anak/umum, **nol caption**, palet flat cerah | `references/cartoon-stage.md` · `references/visuals/stage-anatomy.svg` · `references/visuals/stage-poses-expressions.svg` *(kondisional: `references/visuals/stage-character-details.svg`, `references/visuals/stage-environments-architecture.svg`, `references/visuals/stage-interactions-props.svg`)* | `assets/starter-cartoon-stage.html` |
| **Continuous Action** | **Kecepatan, rute, jarak, transportasi, olahraga, atau alur proses kontinu** (1 subjek nonstop, 100% vektor + ganti sudut & peta) | `references/continuous-action.md` · `references/visuals/continuous-viewpoints-continuity.svg` | `assets/starter-continuous-action.html` |
| **Cartoon Collage** | **Konsep sains, perbandingan ide, sejarah, topik populer** bergaya kertas krem + cutout + pill kata (`CU/into → look → home → (+0,1s) say → into`) | `references/cartoon-collage.md` · `references/visuals/collage-spatial-blueprints.svg` | `assets/starter-cartoon-collage.html` |

*(Topik hibrida: pilih **satu** gaya utama sesuai sudut pandang cerita — dampak pengguna → Stage; kecepatan/rute → Action; komponen/konsep → Collage. Lihat Matriks Interoperabilitas di `references/explainer-core.md`.)*

### Langkah Nol: Kunci 3 Keputusan dalam Satu Pertanyaan
Jika user belum menyebutkannya, ajukan **SATU pertanyaan ringkas** (lewati yang sudah disebut):
1. **Gaya** *(selalu sertakan 1 rekomendasi + alasan singkat dari tabel di atas)*.
2. **Rasio:** `16:9` *(default — layar/YouTube)* · `9:16` *(Reels/TikTok/Shorts)*.
3. **Durasi:** bebas sesuai kebutuhan (contoh umum: `30 dtk`, `60 dtk` *default*, `90 dtk`, atau durasi khusus seperti `45`/`120`/`240 dtk` mengikuti rumus `2,2–2,5 kata/dtk`).

*Tidak perlu ditanyakan:* audio (output visual murni, `vo-script.md` disiapkan untuk sinkronisasi manual di video editor), caption (nol subtitle bawah), dan player (autoplay + loop tanpa kontrol; `?clean=1` tahan frame 0; `?debug=1` QC HUD).

## 2. Protokol Reference Selection & Anti-Copy

Jangan memuat seluruh folder `references/` atau `examples/` sekaligus dan **dilarang menjiplak** subjek, teks, atau warna dari contoh:
1. **Identify:** Kenali gaya, rasio, risiko utama, dan klasifikasikan referensi eksternal user (`[VERIFIED]` / `[INFERRED]` / `[TEMPORARY]` / `[MISSING]` — aturan konflik di `references/reference-index.md` §1B).
2. **Select:** Muat **maksimal 4 berkas tambahan per fase** memakai resep di `references/reference-index.md`.
3. **Abstract:** Buang 100% konten contoh; ekstrak hanya prinsip struktural (geometri, z-order, timing, kontras) ke `production-brief.md`.
4. **Apply & Verify:** Terapkan pada topik asli user dan audit terhadap **`F-01` s.d. `F-12`** (`references/anti-ppt.md` + `templates/qc-audit-scorecard.md`).

## 3. Tiga Hukum Inti & Prasyarat Runtime

1. **Ini Video, Bukan Slide (`references/anti-ppt.md`):** Patuhi seluruh 12 pola anti-kegagalan **`F-01..F-12`** — nol `<section>` fade (`F-01`), maks. 2 tingkat teks & nol caption di Stage (`F-02`), akresi 3–5 elemen / ≥10 gerak (`F-03`), dan ukuran teks **efektif** minimum `30 px` (`34 px` diegetik Stage) pada kanvas `1080 px` **setelah skala `.safe`** (`≥ 39 px` / `≥ 44 px` pra-scale di dalam `.safe`, `F-11`).
2. **Deterministik 100%:** Nol `Date.now()`, `performance.now()`, atau `Math.random()` di jalur render. Semua gerak adalah fungsi murni dari `tl.time()`. Scrub lewat `window.OPENER.seek(t)` wajib akurat maju maupun mundur.
3. **Satu Berkas `index.html`, Tanpa Server:** CSS & JS ditulis inline agar langsung jalan saat dibuka via `file://` tanpa `npm install` dan tanpa server lokal. **Catatan koneksi:** GSAP `3.12.5` (dengan SRI `integrity`) dan Google Fonts *(khusus Collage & Action)* dimuat dari CDN, sehingga **membutuhkan koneksi internet saat pertama dibuka** (tersedia font cadangan sistem & pesan galat ramah bila GSAP gagal dimuat offline). Default 100% SVG inline; aset raster opsional wajib disematkan sebagai Data URI. Mendukung `DEFAULT_RATIO` (`16:9`/`9:16`), array `BEATS` *(khusus HUD `?debug=1`)*, pintasan `R`/`Space`, `?debug=1`, dan `?clean=1`.

## 4. Larangan Struktural (Gagal 1 Poin → Rombak)

Seluruh definisi rinci kode `F-01..F-12` bersumber tunggal di **`references/anti-ppt.md`**:
1. Melanggar hukum anti-slide & kepadatan aksi: `<section>` cross-fade (`F-01`), teks berlebih/caption di Stage (`F-02`), adegan sepi / 1 gambar + 1 kalimat (`F-03`), zoom miniatur `< 1,08` di Stage (`F-04`), atau hanya Ken Burns (`F-05`).
2. Melanggar integritas gaya: sendi lepas/kaki melayang (`F-06`), dashboard inset di Continuous Action (`F-07`), arah berbalik/dunia beku `v=0` (`F-08`), drop-shadow hilang tanpa `.cut-body` (`F-09`), atau `say()` mulai sebelum `home()` selesai (`F-10`).
3. Melanggar keterbacaan, ruang, & proporsi: teks efektif `< 30 px` pasca-`.safe` / area bocor / tepi hitam / crop `9:16` (`F-11`), atau proporsi melanggar skala `1 H` / panggung datar (`F-12`).
4. Membangun dari nol — selalu salin dari starter resmi di `assets/` sesuai gaya yang dipilih.
5. Melewati **Hard Stop Gate Fase 1** pada proyek baru tanpa perintah *bypass* eksplisit (tidak berlaku untuk mode revisi `index.html` yang sudah ada).

## 5. Alur Kerja Produksi (2 Fase · 6 Langkah)

### FASE 1 — Pra-Produksi, Naskah Narasi, & Persetujuan *(Proyek Baru · Giliran 1 — DILARANG menulis `index.html`)*
1. **Langkah Nol:** Kunci Gaya, Rasio, dan Durasi dalam 1 pertanyaan (lewati yang sudah disebut; jika lengkap, langsung ke Langkah 2–3 dan tetap berhenti di gerbang ACC).
2. **Pra-Produksi (`references/explainer-core.md` + `templates/production-brief.md`):** Susun **`production-brief.md`** (*Style Brief 70–20–10*, *Reference Coverage*, *Pacing VO*, *Beat Sheet* ber-timestamp, *Character/Asset Manifest* — atau **Brief Ringkas** untuk video `≤ 30 dtk`) dan **`vo-script.md`** di workspace user.
3. **Konsistensi Aset & `[HARD STOP GATE]`:** Bila memakai ≥1 tokoh/aset lintas-view, kunci *Character/Subject Bible* (`references/asset-consistency.md`). **Tampilkan ringkasan Brief, Naskah VO, & Beat Sheet kepada user, lalu BERHENTI & AKHIRI GILIRAN.**

### FASE 2 — Produksi `index.html`, Audit QC, & Penyerahan *(Pasca-ACC · atau Langsung untuk Mode Revisi)*
4. **Scaffold & Bangun:** Salin starter resmi dari `assets/` ke folder output proyek user sebagai `index.html` (atau buka `index.html` yang sudah ada saat revisi), lalu muat 1–2 diagram SVG paling relevan (`≤ 4` berkas/fase).
5. **Verifikasi Mandiri Dua Lapis (`references/anti-ppt.md` + `templates/qc-audit-scorecard.md`):**
   - *Lapis 1 (Teknis):* Buka `?debug=1`, jalankan **Audit** (`window.OPENER.audit()`), aktifkan **Safe** bila `9:16`, dan scrub semua transisi. Tanpa browser runner, jalankan audit statis wajib (`vm.Script`, nol `Date.now`/`Math.random`, font efektif pasca-`.safe`, aturan gaya).
   - *Lapis 2 (Kualitatif):* Cek **`F-01..F-12`** (`references/anti-ppt.md` & `examples/good-vs-bad.md`). Bila gagal atau saat revisi, terapkan perbaikan struktural dari `examples/before-after.md`.
6. **Penyerahan:** Serahkan satu `index.html` di folder proyek user (jangan menimpa `/index.html` preview milik repo skill) + `vo-script.md` final & ringkasan Beat Sheet ber-timestamp di pesan penutup.

## 6. Checklist QC Inti

- [ ] Gaya resmi dimulai dari starter tepat di `assets/` (atau `index.html` eksisting pada mode revisi)
- [ ] Proyek baru lolos ACC Fase 1 (`production-brief.md` + `vo-script.md`); total kata VO sesuai rumus pacing `2,2–2,5 kata/dtk`
- [ ] Lolos seluruh **`F-01` s.d. `F-12`** (`references/anti-ppt.md` & `templates/qc-audit-scorecard.md`)
- [ ] Nol `Date.now()` / `Math.random()`; `?debug=1` **Audit** (termasuk ukuran font efektif pasca-`.safe`) lolos tanpa peringatan & scrub maju-mundur akurat
- [ ] Tanpa player di mode normal; autoplay + loop; `?clean=1` menahan bersih di frame 0
- [ ] Deliverable berupa satu `index.html` visual murni + `vo-script.md` final & ringkasan timestamp di pesan penutup

## 7. Peta Folder Inti

`references/` (aturan, `anti-ppt.md`, `explainer-core.md`, `reference-index.md`, 3 panduan gaya, & 11 diagram SVG di `references/visuals/`) · `examples/` (`good-vs-bad.md`, `before-after.md`, 3 studi kasus `case-*.md`) · `templates/` (`production-brief.md`, `qc-audit-scorecard.md`) · `assets/` (3 starter HTML `starter-*.html`). Rincian pemuatan selektif ada di `references/reference-index.md`.
