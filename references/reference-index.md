# Reference Index & Protokol Pengambilan Selektif (v3.1.0)

Peta _Just-in-Time Retrieval_ agar AI Agent hanya memuat **maksimal 4 berkas tambahan per fase** _(maks. 5 pada Fase 2 adegan hibrida kompleks)_ — tidak perlu dimuat di Langkah 0, cukup baca `SKILL.md` dulu.

---

## 1. Guardrail Anti-Copy, Pseudo-2.5D, & Validasi Referensi Eksternal

### 1A. Substitusi Total & Pendekatan Pseudo-2.5D Berbasis Vektor 2D

- **Substitusi Total:** Buang 100% subjek, nama tokoh, teks, dan palet mentah dari `examples/` maupun contoh referensi — ekstrak hanya prinsip struktural ke `production-brief.md`.
- **Terjemahan Aset 3D → Pseudo-2.5D Vektor 2D:** Referensi objek/lingkungan 3D **tidak dimodelkan sebagai mesh 3D atau render 3D realistis**, melainkan diterjemahkan menjadi proyeksi **pseudo-2.5D berbasis vektor 2D** yang meniru persepsi mata terhadap kedalaman, ketebalan tepi, sudut pandang (_foreshortening_), bidang sisi teredup (`sh(hex, 0.84–0.88)`), dan bayangan jatuh searah cahaya sambil menjaga **100% identitas fungsional objek**.

### 1B. Validasi Pra-Pakai, Status Referensi Eksternal, & Hierarki Konflik

Audit setiap referensi visual/spesifikasi eksternal user **sebelum dipakai di Fase 2** dan catat di `templates/production-brief.md` §1B:

| Status                       | Definisi                                                                                                                      | Tindakan Wajib Agent                                                                                                                   |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **`[VERIFIED]`**             | Referensi jelas, utuh, relevan, konsisten sudut & strukturnya                                                                 | Ekstrak _Object Identity Lock_ (komponen wajib + proporsi `1 H` + mekanika), lalu adaptasi ke gaya & tema proyek (pseudo-2.5D vektor). |
| **`[INFERRED]`**             | Objek generik tanpa referensi khusus user (mis. pohon/kursi standar)                                                          | Boleh dibangun mengikuti skala `1 H = 342 px`, anatomi fungsional akurat, _Color Script 70–20–10_, & _Light/Wind Anchor_.              |
| **`[TEMPORARY]`**            | Placeholder sementara menunggu aset final user                                                                                | Tandai eksplisit di Brief; minta konfirmasi sebelum finalisasi.                                                                        |
| **`[MISSING]`**              | Aset wajib identitas (brand/logo/maskot/produk spesifik) tidak tersedia                                                       | **Wajib eskalasi di Fase 1.** Dilarang mengarang desain resmi.                                                                         |
| **`[CONFLICTING]`**          | Dua atau lebih referensi saling bertentangan (bentuk, proporsi, fitur, atau gaya)                                             | **Wajib berhenti berasumsi di Fase 1**, sebutkan titik konflik secara spesifik, dan minta user memilih satu acuan utama.               |
| **`[INVALID/INSUFFICIENT]`** | Referensi tidak relevan dengan konteks proyek, buram/terpotong di bagian fungsional, cacat struktur, atau sudut tidak memadai | **Tolak penerapan mentah.** Laporkan kekurangannya di Fase 1 dan minta referensi pengganti atau izin rekonstruksi terstruktur.         |

- **Hierarki Prioritas Konflik (tertinggi → terendah):**
  1. **Instruksi Eksplisit User & Aset yang Disetujui User** _(bila bertabrakan dengan `F-01..F-10` atau batas vektor pseudo-2.5D, peringatkan risikonya dalam 1 kalimat + tawarkan 1 alternatif patuh-gaya, lalu ikuti keputusan akhir user; tidak meniadakan Hard Stop Gate proyek baru kecuali bypass eksplisit)_.
  2. **Hukum Teknis Inti** (determinisme 100% berbasis `tl.time()`, font efektif `≥ 30 px` pasca-`.safe`, single-file `file://`).
  3. **Aturan Gaya, Identitas Objek, & Pencegahan `F-01..F-10` / `Ref-01..Ref-05`** (`references/anti-ppt.md`, `references/explainer-core.md`, `references/asset-consistency.md`, `references/visuals-digest.md`, & panduan gaya).
  4. **Production Brief yang Disetujui** _(atau `index.html` sebelumnya saat Mode Revisi)_.
  5. **Interpretasi Generatif Agent**.

---

## 2. Tabel Indeks Ringkas (4 Kolom)

| ID                     | Jalur · Tahap                    | Pemicu Tugas & Kode Dicegah                                                                                                               | Berkas                                                                  |
| ---------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `DOC-TECH`             | Semua · Fase 1                   | _Tech Selection Matrix_ (_right-sizing_ CSS/SVG/Canvas/WebGL/Three.js/React), cek versi API, & penanganan error                           | `references/tech-selection-matrix.md`                                   |
| `DOC-WEBGL`            | WebGL/3D · Fase 1, 2             | Standar WebGL2/GLSL/Three.js (`r160+`), `InstancedMesh`, `dispose()` GPU, `webglcontextlost`, & _seeded PRNG_                             | `references/webgl-three-standards.md`                                   |
| `DOC-CORE`             | Semua · Fase 1, 2                | Pacing VO & durasi bebas, skala tunggal `1 H = 342 px`, pseudo-2.5D, 9:16, `createRng`/`dispose`/`reduced-motion` (`F-09`, `F-10`)        | `references/explainer-core.md`                                          |
| `DOC-ANTIPPT`          | Semua · QC / Revisi              | **Sumber tunggal `F-01..F-10`**, perbaikan wajib, & pemeriksaan `?debug=1`                                                                | `references/anti-ppt.md`                                                |
| `DOC-CONSIST`          | Semua · Langkah 3                | ≥1 tokoh, _Object Identity Lock_, mekanika kipas/pohon/furnitur, _Wind Anchor_, & LOD (`F-08`, `Ref-01..Ref-05`)                          | `references/asset-consistency.md`                                       |
| `DOC-VDIGEST`          | Semua · Fase 2 _(Default Agent)_ | Ringkasan semantik 10 panduan visual `VIS-*` dalam Markdown tanpa hex/koordinat `<path>` (`VIS-SHARED-*`, `VIS-STAGE-*`, `VIS-CONT-VIEW`) | `references/visuals-digest.md`                                          |
| `DOC-STAGE`            | Stage · Fase 1, 2                | 7 hukum Stage, `J()` aditif, `sit/stand/lean`, zoom `1,08–1,95×` (`F-02`, `F-03`, `F-04`, `F-06`)                                         | `references/cartoon-stage.md`                                           |
| `DOC-CONT`             | Action · Fase 1, 2               | 7 prinsip, 7 viewpoints, `VK → D(t)`, `whip()`, `#deepObjs`, anti-`visibility` leak (`F-07`, `F-08`)                                      | `references/continuous-action.md`                                       |
| `EX-GVB`               | Semua · QC                       | Rubrik kontrastif lengkap `F-01..F-10` & ambang kualitas                                                                                  | `examples/good-vs-bad.md`                                               |
| `EX-BA`                | Semua · QC / Revisi              | 2 studi transformasi perbaikan nyata (_Before → After_)                                                                                   | `examples/before-after.md`                                              |
| `EX-STAGE` · `EX-CONT` | Per Gaya · Fase 1                | Studi kasus ujung-ke-ujung (_Input → Brief → Beat → Gate → Code Map → QC_)                                                                | `examples/case-cartoon-stage.md` · `examples/case-continuous-action.md` |
| `TPL-BRIEF`            | Semua · Fase 1                   | Template `production-brief.md` + `vo-script.md` (termasuk opsi Brief Ringkas `≤ 30 dtk`)                                                  | `templates/production-brief.md`                                         |
| `TPL-QC`               | Semua · QC / Revisi              | Kartu skor **3 Audit Independen** (`Code`, `Visual F-01..F-10 + Ref-01..Ref-05`, & `Kejujuran Status Verifikasi`)                         | `templates/qc-audit-scorecard.md`                                       |

---

## 3. Resep Pemuatan Bertahap (_Ketat ≤ 4 Berkas Tambahan/Fase · Anti-Copy Bias_)

> **Catatan Anggaran Konteks & Anti-Copy Bias:**
>
> 1. `SKILL.md` sudah memuat ringkasan _Tech Selection Gate_ Tier 1–6 — pada Fase 1 Tier 2A/2B agent tidak perlu memuat `DOC-TECH` maupun indeks ini kecuali ada konflik teknologi.
> 2. Pada **Fase 2**, agent **wajib menggunakan `DOC-VDIGEST` (`references/visuals-digest.md`)** sebagai sumber tunggal referensi visual dalam format Markdown (hemat >95% token & bebas koordinat `<path>`).

- **Tier 1 · CSS / WAAPI Motion (0 Dependensi · Single-File):**
  - _Fase 1 (3 berkas):_ `DOC-TECH` + `DOC-CORE` + `TPL-BRIEF`
  - _Fase 2 (Bangun · 2 berkas):_ `assets/starter-css-motion.html` + `DOC-VDIGEST`
  - _3 Audit / Revisi:_ `DOC-ANTIPPT` + `TPL-QC`
- **Tier 2A · Cartoon Stage (SVG + GSAP · Single-File):**
  - _Fase 1 (3–4 berkas):_ `DOC-CORE` + `DOC-STAGE` + `TPL-BRIEF` + _(opsional `DOC-CONSIST` bila ada multi-tokoh atau referensi eksternal)_
  - _Fase 2 (Bangun · 2–3 berkas):_ `assets/starter-cartoon-stage.html` + `DOC-VDIGEST` + _(opsional `EX-STAGE`)_
  - _3 Audit / Revisi:_ `DOC-ANTIPPT` + `TPL-QC` + (`EX-GVB` atau `EX-BA`)
- **Tier 2B · Continuous Action (SVG + GSAP · Single-File):**
  - _Fase 1 (3–4 berkas):_ `DOC-CORE` + `DOC-CONT` + `TPL-BRIEF` + _(opsional `DOC-CONSIST`)_
  - _Fase 2 (Bangun · 2–3 berkas):_ `assets/starter-continuous-action.html` + `DOC-VDIGEST` + _(opsional `EX-CONT`)_
  - _3 Audit / Revisi:_ `DOC-ANTIPPT` + `TPL-QC` + (`EX-GVB` atau `EX-BA`)
- **Tier 3 · Canvas 2D Procedural (0 Dependensi · Single-File):**
  - _Fase 1 (3 berkas):_ `DOC-TECH` + `DOC-CORE` + `TPL-BRIEF`
  - _Fase 2 (Bangun · 2 berkas):_ `assets/starter-canvas-procedural.html` + `DOC-VDIGEST`
  - _3 Audit / Revisi:_ `DOC-ANTIPPT` + `TPL-QC`
- **Tier 4–6 · WebGL2 / GLSL / Three.js / React (Modular Project):**
  - _Fase 1 (4 berkas):_ `DOC-TECH` + `DOC-WEBGL` + `DOC-CORE` + `TPL-BRIEF`
  - _Fase 2 (Bangun · 3 berkas):_ `DOC-WEBGL` + `DOC-CONSIST` + `DOC-VDIGEST`
  - _3 Audit / Revisi:_ `DOC-ANTIPPT` + `TPL-QC`
