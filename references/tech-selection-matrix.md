# Technology Selection Matrix & Engineering Right-Sizing (v3.0.0)

Dokumen ini adalah panduan **Pemilihan Teknologi (*Tech Selection Gate*)** dan **Prosedur Penanganan Error** pada Fase 1. Prinsip utamanya: **pilih lapisan teknologi paling ringan yang memenuhi syarat visual, gerak, dan performa brief — bukan memaksakan GSAP, React, atau Three.js untuk setiap proyek.**

---

## 1. Matriks Pemilihan Teknologi (*Right-Sizing Matrix*)

Urutan evaluasi selalu bergerak dari **atas ke bawah** (paling ringan → paling berat). Berhenti segera pada baris pertama yang memenuhi seluruh kebutuhan visual dan gerak proyek:

| Tier | Kebutuhan Kreatif & Visual | Teknologi Utama | Mesin Animasi | Starter / Profil Output | Kapan **JANGAN** Dipakai |
|---|---|---|---|---|---|
| **Tier 1 · CSS / WAAPI** | Tipografi kinetik, title card, UI motion, transisi mikro, tata letak responsif sederhana | HTML + CSS (`transform`, `opacity`, `clip-path`) | Native CSS / Web Animations API (`Element.animate`) | `assets/starter-css-motion.html` *(Single-File, 0 dependensi)* | Jangan pakai jika butuh rig karakter bertulang, banyak elemen tersinkron `> 8` jalur kompleks, atau grafis prosedural. |
| **Tier 2 · SVG + GSAP** *(2A: Cartoon Stage · 2B: Continuous Action)* | Video explainer berkarakter (`2A`), aksi/rute kontinu (`2B`), diagram mekanisme, & **aset referensi 3D bergaya Pseudo-2.5D berbasis vektor 2D** | Inline SVG + CSS | **GSAP 3.12.5 Timeline** *(rig `J()`, `VK → D(t)`, `whip()`, scrub presisi)* | `assets/starter-cartoon-stage.html` (`2A`) · `assets/starter-continuous-action.html` (`2B`) *(Single-File)* | Jangan pakai Three.js untuk kedalaman pseudo-2.5D. Jangan pakai SVG bila node aktif `> 1.500` atau butuh ribuan partikel (pindah ke Tier 3). |
| **Tier 3 · Canvas 2D** | Partikel 2D banyak (`200–10.000`), trail cair, gelombang/audio visualizer, pola generatif & simulasi 2D | HTML5 Canvas 2D | Pure JS deterministic `render(t)` + `createRng(seed)` | `assets/starter-canvas-procedural.html` *(Single-File / Modular, 0 dependensi)* | Jangan pakai GSAP untuk menganimasikan ribuan partikel individual per frame. Jangan pakai Canvas jika fokus utama adalah teks UI responsif atau rig karakter vektor. |
| **Tier 4 · WebGL2 / GLSL** | Shader layar penuh, distorsi optis, fluida, noise prosedural kompleks, efek post-processing GPU | Raw WebGL2 + GLSL (`.vert` / `.frag`) | Uniform `u_time` deterministik (`seek(t)`) | **Modular Project** *(lihat `references/webgl-three-standards.md`)* | Jangan menarik seluruh Three.js jika hanya butuh 1 quad fragment shader. |
| **Tier 5 · Three.js (+ GLSL)** | Adegan 3D nyata: **kamera orbit 360°**, model `.glb/.gltf`, pencahayaan & bayangan 3D sejati, atau partikel GPU skala besar | Three.js (`WebGLRenderer`, `InstancedMesh`) | Pure deterministic `update(t)` *(GSAP opsional hanya untuk orkestrasi beat kamera)* | **Modular Project** *(lihat `references/webgl-three-standards.md`)* | **Dilarang keras** dipakai untuk objek datar, UI 2D, atau aset referensi 3D yang hanya membutuhkan perspektif optis **pseudo-2.5D vektor 2D**. |
| **Tier 6 · React (Komposisi UI)** | Visual berbasis state data kompleks, template komposisi multi-kartu dinamis, atau pengalaman web interaktif penuh | React + modul rendering (SVG / Canvas / Three.js) | `ref`-driven `seek(t)` terpisah dari React state *(hindari `setState` 60fps)* | **Modular Project** (`src/scenes`, `src/timeline`, `src/assets`) | Jangan pakai React untuk video explainer linear mandiri yang cukup memakai vanilla JS + HTML. |

---

## 2. Dua Profil Output: *Single-File Standalone* vs *Modular Project*

| Profil Output | Kapan Dipakai | Struktur Berkas |
|---|---|---|
| **Single-File Standalone** *(Default untuk Tier 1–3)* | Explainer 2D/pseudo-2.5D, tipografi kinetik, Canvas 2D ringan, deliverable siap buka langsung via `file://` | Satu berkas `index.html` terbagi menjadi blok rapi: `[CONFIG]`, `[ENGINE]`, `[ASSETS]`, `[SCENES]`, `[TIMELINE]`, `[RUNTIME & QC HUD]` |
| **Modular Project** *(Wajib untuk Tier 4–6 atau proyek kompleks)* | WebGL/GLSL, Three.js, React, atau proyek multi-adegan panjang dengan banyak shader/aset | `src/config/`, `src/core/` (`VirtualClock`, `createRng`, `dispose`), `src/assets/`, `src/shaders/` (`.vert`/`.frag`), `src/scenes/` (`init`, `update(t)`, `resize`, `dispose`), `src/timeline/` |

---

## 3. Aturan Verifikasi Versi Pustaka & Anti-Dependensi Berlebih

1. **Justifikasi Wajib di Fase 1:** Setiap library eksternal yang dipasang wajib dicatat alasannya di `templates/production-brief.md` §1C. Jika tidak ada kebutuhan teknis yang membenarkannya, **hapus dependensi tersebut**.
2. **Cek Versi & API Resmi Sebelum Coding:**
   - **GSAP (`3.12.5+`):** Gunakan `gsap.timeline()`, `gsap.to()`, `gsap.fromTo()`, `gsap.context()`. **Dilarang** memakai API usang v2 (`TweenMax`, `TimelineMax`, `Power2.easeOut`).
   - **Three.js (`r160+`):** Gunakan `renderer.outputColorSpace = THREE.SRGBColorSpace` dan `THREE.ColorManagement.enabled = true`. **Dilarang** memakai properti usang (`THREE.sRGBEncoding`, `Geometry` lama, atau `OrbitControls` tanpa `dispose()`).
   - **CSS / WAAPI:** Animasikan hanya properti ramah compositor (`transform`, `opacity`, `clip-path`). Hindari animasi `width`, `height`, `top`, `left`, atau `box-shadow` setiap frame.

---

## 4. Prosedur Penanganan Konflik & Error Teknis

| Situasi / Error | Tindakan Wajib Agent |
|---|---|
| **Konflik Persyaratan User** *(mis. "3D realistis 100.000 partikel dalam satu file HTML tanpa library")* | Hentikan asumsi di Fase 1; jelaskan konflik dalam 1–2 kalimat lalu tawarkan pilihan realistis (mis. **Pseudo-2.5D vektor ringan** vs **Modular Three.js/InstancedMesh**). |
| **Referensi Tidak Valid / Bertentangan** | Tandai `[CONFLICTING]` atau `[INVALID/INSUFFICIENT]` di `production-brief.md` §1B; minta klarifikasi sebelum coding. |
| **Bug Sintaks / Determinisme / Shader** | Isolasi akar penyebab (jangan menambal dengan `try/catch` bisu), perbaiki tanpa merusak adegan lain, lalu jalankan **Uji Regresi** pada checklist yang sebelumnya lolos (`templates/qc-audit-scorecard.md` Audit 3). |
| **Keterbatasan Verifikasi Lingkungan** *(tanpa browser runner / tanpa FFmpeg)* | Jalankan Audit Statis penuh dan tandai laporan dengan jujur sebagai **`VERIFIED_STATIC`** + **`MANUAL_BROWSER_CHECK_REQUIRED`**. **Dilarang keras** mengklaim kode sudah diuji di browser nyata atau video MP4 sudah dirender/diekspor bila proses tersebut tidak benar-benar dieksekusi. |
