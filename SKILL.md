---
name: explainer-motion
description: Membangun video explainer animasi di browser (16:9 atau 9:16) memakai HTML + CSS + GSAP / Canvas / WebGL dalam tiga gaya utama: aksi kontinu (vektor mengalir, satu subjek yang tidak pernah berhenti, sudut pandang berganti), kartun panggung (satu panggung per adegan, tokoh bersendi/lentur yang beraksi, nol caption), dan peta satelit (bola dunia ↔ peta datar, wilayah menyala, jalur & muatan berjalan, pin berkartu). Hasil berupa satu file `index.html` yang bergerak seperti video sungguhan — bukan slide presentasi.
license: MIT
---

# Explainer Motion — explainer animasi web yang bukan PPT

**v1.53.1 · by [Bang Tutorial](https://youtube.com/bangtutorial) · MIT.** Riwayat perubahan di `CHANGELOG.md`; ringkasan proyek di `README.md`.

Repo ini difokuskan pada **tiga gaya explainer**:

1. **Aksi kontinu** (`assets/starter-explainer.html`)
2. **Kartun panggung** (`assets/starter-explainer-panggung*.html`)
3. **Peta satelit** (`assets/starter-explainer-peta.html`)

Patuhi panduan di bawah dan dokumen di `references/` sebelum menulis kode.

## Prasyarat — hanya browser

Deliverable (`index.html`) hanya butuh browser modern + internet untuk CDN (GSAP, font). Jangan pernah membuat deliverable yang butuh `npm install` untuk ditonton.

- Verifikasi visual lewat `?debug=1` (panel scrub).
- Untuk ekspor MP4 manual tanpa script tambahan: rekam layar (OBS / rekam tab browser).

## Player — tidak ada, autoplay, loop, aksesibilitas

Default deliverable: **tanpa panel/player apa pun di layar**, langsung memutar saat dibuka, dan mengulang dari awal saat selesai lewat **pengecekan ticker eksplisit** (`if (tl.time() >= DUR) start()`, **bukan** `onComplete` saja — karena tween `repeat:-1` membuat `onComplete` GSAP tidak pernah terpicu). Bila ada suara, audio ikut diulang dan disinkronkan halus (hard-seek hanya bila selisih `> 0,3 dtk`). Kontrol tersembunyi: `R` ulang, `Space` jeda. Panel scrub/jam hanya muncul dengan `?debug=1` (alat review, diberi `aria-label`), dan `?clean=1` menahan autoplay untuk perekaman. Jika ada suara yang diblokir browser, tahan di frame 0 dan mulai pada klik pertama — tanpa teks "ketuk untuk mulai".

**Reduced motion:** wajib hormati `prefers-reduced-motion: reduce` (hentikan autoplay / kurangi gerak ambient ke frame tenang; pengguna tetap bisa memutar manual lewat `Space` atau `?debug=1`).

## Larangan struktural — uji PPT yang bisa diperiksa mekanis

Sebelum menyerahkan, cek kode:

1. **Jangan membuat slide deck `<section>` yang di-fade.** Adegan harus berganti karena dunia/kamera bergerak (aksi kontinu & peta satelit). Pengecualian yang sah: **kartun panggung** (`references/kartun-panggung.md`) memakai cut/geser 96 px antar panggung — boleh, karena tiap panggung hidup penuh (≥10 benda beraksi), bukan gambar diam yang di-fade.
2. **Benang merah visual harus bertahan:** satu subjek yang tidak pernah berhenti di dunia mengalir (aksi kontinu), satu peta satelit kontinu (peta satelit), atau panggung-panggung hidup dengan gaya konsisten (kartun panggung).
3. **Batas tingkat teks per adegan:** maksimum dua tingkat (mis. satu kalimat besar + satu label dunia). Di kartun panggung, default **nol caption** (hanya label diegetik jika perlu).
4. **Miniatur adalah slide.** Di kartun panggung, kamera zoom ≥ 1,08 agar karakter mengisi porsi layar yang kuat; jangan membangun satu peta raksasa yang diperkecil menjadi miniatur (`references/kartun-panggung.md` Hukum 1).
5. **Selalu mulai dari starter gayanya**, bukan dari nol:
   - **Aksi kontinu** → `assets/starter-explainer.html`
   - **Kartun panggung (bawaan bila ada tokoh)** → `assets/starter-explainer-panggung-lentur.html` (Canvas 2D, tokoh badan penuh, tangan lima jari, aksi berlapis; baca `references/kartun-lentur.md`)
   - **Kartun panggung (tokoh raster bersendi + daftar shot / DoF)** → `assets/starter-explainer-panggung-raster.html`
   - **Kartun panggung (SVG/GSAP)** → `assets/starter-explainer-panggung.html`
   - **Peta satelit** → `assets/starter-explainer-peta.html`

## Tiga gaya yang didukung

| Gaya                | Rasanya                                                                                                                 | Cocok untuk                                                                      | Panduan                                                         | Starter                                                                        |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| **Aksi kontinu**    | dunia mengalir, satu subjek yang tidak pernah berhenti, angka di dalam dunia, sudut pandang berganti                    | kecepatan, rute, transportasi, olahraga, proses                                  | `references/explainer.md`                                       | `assets/starter-explainer.html`                                                |
| **Kartun panggung** | flat cerah, satu panggung per adegan, tokoh beraksi, mesin/air/tanaman hidup, tanpa caption                             | edukasi sains/sosial berkarakter, proses & dampak, cerita                        | `references/kartun-panggung.md` + `references/kartun-lentur.md` | `assets/starter-explainer-panggung-lentur.html` (atau varian `-raster`, polos) |
| **Peta satelit**    | satu peta satelit yang disusuri kamera, bola dunia ↔ peta datar, wilayah menyala, jalur + muatan berjalan, pin berkartu | geografi, perdagangan/komoditas, rute, sejarah penjelajahan, perbandingan negara | `references/peta-satelit.md`                                    | `assets/starter-explainer-peta.html`                                           |

## Pemilihan teknologi

Jangan menambahkan pustaka yang tidak dibutuhkan:

| Kebutuhan                                                 | Teknologi utama                         | Catatan                                                                                        |
| --------------------------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Transisi UI ringan, hover, fade/geser sederhana           | **CSS Transitions / Keyframes**         | Nol dependency, compositor-friendly (`transform`, `opacity`)                                   |
| Timeline kompleks terkoordinasi, stagger, sinkron beat/VO | **GSAP**                                | Pisahkan grup penempatan & grup animasi pada SVG; hindari `gsap.set()` di dalam loop `rAF`     |
| Tokoh lentur, banyak partikel/deformasi, nol CDN          | **Canvas 2D + `requestAnimationFrame`** | Dipakai `starter-explainer-panggung-lentur.html` (bebas dependency, cepat offline)             |
| Grafik vektor, rute, diagram, path morph/draw             | **SVG**                                 | `stroke-dasharray`/`dashoffset` atau `getPointAtLength`; tulis `transform` langsung pada sendi |
| Peta dunia ↔ datar, shader, 3D, lighting kamera           | **WebGL2 / Three.js**                   | Tangani `webglcontextlost`, skala `devicePixelRatio` (maks 2), sediakan `dispose()`            |

## Standar kualitas animasi (ringkas)

Sebelum dan sesudah membangun, pastikan:

- **Prinsip gerak:** tentukan profil **timing & easing** (ancang-ancang sebelum aksi besar, burst cepat lalu pulih halus, follow-through/overlap pada bagian sekunder). Kartu data/teks memakai drift halus (`≤ 5 px`, tanpa rotasi) agar tetap terbaca — jangan disamakan dengan idle karakter.
- **Konsistensi visual:** arah cahaya & bayangan selaras dengan sumber cahaya di panggung; skala & proporsi tokoh lolos cek angka (`cekProporsi()` / `?proporsi=1`); **minimum ukuran teks `≥ 30 px`** pada kanvas `1080` px (atau setara setelah safe-scale).
- **Performa & lifecycle:** di dalam loop 60 fps (`render()`), pakai atribut `transform` langsung (hindari `gsap.set()`), hindari animasi `backdrop-filter`, gunakan overscan `64 px` pada lapis yang di-blur, dan sediakan `destroy()` pada `window.OPENER` untuk melepas listener/`rAF`/WebGL.
- **Keterandalan browser:** gunakan `height: 100dvh` (fallback `100%`), uji di rasio target, dan beri peringatan konsol/UI bila aset eksternal gagal dimuat.

## Alur kerja (wajib berfase — jangan langsung menulis kode)

**Jangan langsung membuat kode atau `index.html` di giliran pertama.** Jalankan berurutan per fase dan **tunggu konfirmasi user** sebelum lanjut ke fase berikutnya:

1. **Fase 1 — Konfirmasi Pilihan (stop & tanya user):**
   Tampilkan hanya hal yang belum dipilih user:
   - **Gaya**: aksi kontinu / kartun panggung / peta satelit
   - **Varian kartun panggung** _(wajib ditanyakan bila user memilih `kartun panggung` / `cartoon stage` tanpa menyebut varian)_:
     - **A. Lentur (Canvas 2D)** → `assets/starter-explainer-panggung-lentur.html` (tokoh badan penuh lentur, pegas, tangan lima jari, nol CDN)
     - **B. Raster / Shot & DoF (SVG)** → `assets/starter-explainer-panggung-raster.html` (tokoh raster bersendi / fallback vektor, daftar shot `wide`→`ECU`, _depth of field_, kartu angka, `whip`/`wipe`)
     - **C. SVG / GSAP Klasik** → `assets/starter-explainer-panggung.html` (vektor SVG + timeline GSAP, cocok bila perlu ekspor After Effects/JSX)
   - **Rasio**: `16:9` (default) / `9:16` / `1:1`
   - **Durasi**: `30` / `60` (default) / `90` dtk
   - **Suara**: **tanpa suara (default — naskah VO tetap wajib ditulis)** / VO dikirim user nanti / musik saja

   > Berhenti di Fase 1 dan tunggu jawaban user.

2. **Fase 2 — Konsep & Naskah VO (stop & minta persetujuan):**
   - Baca panduan gaya yang dipilih (`references/explainer.md`, `references/kartun-panggung.md`, `references/kartun-lentur.md`, atau `references/peta-satelit.md`).
   - Susun pembagian adegan/panggung beserta **naskah VO** sesuai durasi target (**tetap wajib ditulis meskipun mode tanpa suara**).
   - Minta persetujuan/revisi user sebelum lanjut.

3. **Fase 3 — Motion Spec (stop & minta persetujuan):**
   - Susun Motion Spec singkat sebelum menulis kode: palet & arah cahaya, hierarki teks (`≥ 30 px`, atau nol caption untuk kartun panggung), rencana kamera/shot, kurva easing & beat timing per adegan, transisi, serta teknologi yang benar-benar diperlukan.
   - Minta persetujuan user sebelum masuk ke fase pembuatan kode.

4. **Fase 4 (terakhir) — Pembuatan `index.html`, Validasi & Penyerahan:**
   - Salin dan bangun dari starter gayanya. Ganti seluruh isi demo (tokoh, warna, benda, panggung, data peta) agar sesuai naskah user.
   - Validasi kualitas di browser dengan `?debug=1` (dan `?proporsi=1` bila bertokoh): cek detik kunci (awal, tengah, transisi, akhir), uji wrap-around loop, cek tidak ada teks `< 30 px`, cek `prefers-reduced-motion`, dan cek konsol bebas error/simbol tak terdefinisi.
   - Serahkan `index.html` + naskah VO langsung di dalam pesan penutup (dan simpan sebagai `vo-script.md` bila diminta). Jika user mengirim rekaman VO, sinkronkan ulang timing ke audio tersebut.

## Peta berkas

| Berkas                                          | Isi                                                                                    |
| ----------------------------------------------- | -------------------------------------------------------------------------------------- |
| `references/explainer.md`                       | Panduan umum explainer, default rasio/durasi, aksi kontinu, sinkron VO                 |
| `references/kartun-panggung.md`                 | Hukum 1–8 kartun panggung (satu panggung per adegan, kamera, gerak hidup, rig sendi)   |
| `references/kartun-lentur.md`                   | Mesin tokoh lentur Canvas 2D: proporsi, aksi, tangan lima jari, kamera, tokoh gambar   |
| `references/peta-satelit.md`                    | Explainer peta satelit WebGL: bola dunia ↔ peta datar, wilayah menyala, jalur & muatan |
| `assets/starter-explainer.html`                 | Starter aksi kontinu (vektor mengalir)                                                 |
| `assets/starter-explainer-panggung-lentur.html` | Starter bawaan kartun panggung bertokoh (Canvas 2D)                                    |
| `assets/starter-explainer-panggung-raster.html` | Starter kartun panggung bersendi + daftar shot (fallback vektor inline)                |
| `assets/starter-explainer-panggung.html`        | Starter kartun panggung SVG/GSAP                                                       |
| `assets/starter-explainer-peta.html`            | Starter peta satelit (WebGL)                                                           |
