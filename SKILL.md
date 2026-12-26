---
name: explainer-motion
description: Membangun video explainer animasi di browser (16:9 atau 9:16) memakai HTML + CSS + GSAP / Canvas / WebGL dalam tiga gaya utama: kartun kolase (kertas krem, cutout ilustrasi, pill warna, tulisan tangan), kartun panggung (satu panggung per adegan, tokoh bersendi/lentur yang beraksi, nol caption), dan peta satelit (bola dunia ↔ peta datar, wilayah menyala, jalur & muatan berjalan, pin berkartu). Hasil berupa satu file `index.html` yang bergerak seperti video sungguhan — bukan slide presentasi.
license: MIT
metadata:
  author: Bang Tutorial
  author_url: https://youtube.com/bangtutorial
  version: '1.53.1'
  updated: '2026-11-05'
---

# Explainer Motion — explainer animasi web yang bukan PPT

**v1.53.1 · by [Bang Tutorial](https://youtube.com/bangtutorial) · MIT.** Riwayat perubahan di `CHANGELOG.md`; ringkasan proyek di `README.md`.

Repo ini difokuskan pada **tiga gaya explainer**:
1. **Kartun kolase** (`assets/starter-explainer-kartun.html`)
2. **Kartun panggung** (`assets/starter-explainer-panggung*.html` + `assets/contoh-tokoh/`)
3. **Peta satelit** (`assets/starter-explainer-peta.html`)

Patuhi panduan di bawah dan dokumen di `references/` sebelum menulis kode.

## Prasyarat — hanya browser

Deliverable (`index.html`) hanya butuh browser modern + internet untuk CDN (GSAP, font). Jangan pernah membuat deliverable yang butuh `npm install` untuk ditonton.

- Verifikasi visual lewat `?debug=1` (panel scrub).
- Untuk ekspor MP4 manual tanpa script tambahan: rekam layar (OBS / rekam tab browser).

## Player — tidak ada, autoplay, loop

Default deliverable: **tanpa panel/player apa pun di layar**, langsung memutar saat dibuka, dan mengulang dari awal saat selesai (`onComplete → play(0)`; bila ada suara, audio ikut diulang). Kontrol tersembunyi: `R` ulang, `Space` jeda. Panel scrub/jam hanya muncul dengan `?debug=1` (alat review), dan `?clean=1` menahan autoplay untuk perekaman. Jika ada suara yang diblokir browser, tahan di frame 0 dan mulai pada klik pertama — tanpa teks "ketuk untuk mulai".

## Larangan struktural — uji PPT yang bisa diperiksa mekanis

Sebelum menyerahkan, cek kode:

1. **Jangan membuat slide deck `<section>` yang di-fade.** Adegan harus berganti karena dunia/kamera bergerak (kartun kolase & peta satelit). Pengecualian yang sah: **kartun panggung** (`references/kartun-panggung.md`) memakai cut/geser 96 px antar panggung — boleh, karena tiap panggung hidup penuh (≥10 benda beraksi), bukan gambar diam yang di-fade.
2. **Benang merah visual harus bertahan:** satu dunia kolase/kertas yang disusuri kamera (kartun kolase), satu peta satelit kontinu (peta satelit), atau panggung-panggung hidup dengan gaya konsisten (kartun panggung).
3. **Batas tingkat teks per adegan:** maksimum dua tingkat (mis. satu kalimat besar + satu label dunia). Di kartun panggung, default **nol caption** (hanya label diegetik jika perlu).
4. **Miniatur adalah slide.** Di kartun panggung, kamera zoom ≥ 1,08 agar karakter mengisi porsi layar yang kuat; jangan membangun satu peta raksasa yang diperkecil menjadi miniatur (`references/kartun-panggung.md` Hukum 1).
5. **Selalu mulai dari starter gayanya**, bukan dari nol:
   - **Kartun kolase** → `assets/starter-explainer-kartun.html`
   - **Kartun panggung (bawaan bila ada tokoh)** → `assets/starter-explainer-panggung-lentur.html` (Canvas 2D, tokoh badan penuh, tangan lima jari, aksi berlapis; baca `references/kartun-lentur.md`)
   - **Kartun panggung (tokoh dari generator gambar, sambungan lentur)** → `assets/starter-explainer-panggung-lentur-gambar.html`
   - **Kartun panggung (tokoh raster bersendi + daftar shot / DoF)** → `assets/starter-explainer-panggung-raster.html`
   - **Kartun panggung (SVG/GSAP)** → `assets/starter-explainer-panggung.html`
   - **Peta satelit** → `assets/starter-explainer-peta.html`

## Tiga gaya yang didukung

| Gaya | Rasanya | Cocok untuk | Panduan | Starter |
|---|---|---|---|---|
| **Kartun kolase** | kertas krem, cutout ilustrasi flat, pill warna, tulisan tangan | edukasi sains/anak, topik ringan | `references/explainer.md` | `assets/starter-explainer-kartun.html` |
| **Kartun panggung** | flat cerah, satu panggung per adegan, tokoh beraksi, mesin/air/tanaman hidup, tanpa caption | edukasi sains/sosial berkarakter, proses & dampak, cerita | `references/kartun-panggung.md` + `references/kartun-lentur.md` | `assets/starter-explainer-panggung-lentur.html` (atau varian `-lentur-gambar`, `-raster`, polos) |
| **Peta satelit** | satu peta satelit yang disusuri kamera, bola dunia ↔ peta datar, wilayah menyala, jalur + muatan berjalan, pin berkartu | geografi, perdagangan/komoditas, rute, sejarah penjelajahan, perbandingan negara | `references/peta-satelit.md` | `assets/starter-explainer-peta.html` |

## Alur kerja

1. **Pastikan 4 hal di awal** (lewati yang sudah disebut user):
   - **Gaya**: kartun kolase / kartun panggung / peta satelit
   - **Rasio**: `16:9` (default) / `9:16` / `1:1`
   - **Durasi**: `30` / `60` (default) / `90` dtk
   - **Suara**: tanpa suara (default, naskah VO tetap ditulis) / VO dikirim user nanti / musik saja
2. **Baca panduan gaya yang dipilih** (`references/explainer.md`, `references/kartun-panggung.md`, `references/kartun-lentur.md`, atau `references/peta-satelit.md`).
3. **Salin dan bangun dari starter gayanya.** Ganti seluruh isi demo (tokoh, warna, benda, panggung, data peta) agar sesuai naskah user.
4. **Cek visual** di browser dengan `?debug=1` pada detik-detik kunci (awal, tengah tiap adegan, transisi, akhir).
5. **Serahkan `index.html` + naskah VO** langsung di dalam pesan penutup (dan simpan sebagai `vo-script.md` bila diminta). Jika user mengirim rekaman VO, sinkronkan ulang timing ke audio tersebut.

## Peta berkas

| Berkas | Isi |
|---|---|
| `references/explainer.md` | Panduan umum explainer, default rasio/durasi, kartun kolase, sinkron VO |
| `references/kartun-panggung.md` | Hukum 1–8 kartun panggung (satu panggung per adegan, kamera, gerak hidup, rig sendi) |
| `references/kartun-lentur.md` | Mesin tokoh lentur Canvas 2D: proporsi, aksi, tangan lima jari, kamera, tokoh gambar |
| `references/peta-satelit.md` | Explainer peta satelit WebGL: bola dunia ↔ peta datar, wilayah menyala, jalur & muatan |
| `assets/starter-explainer-kartun.html` | Starter kartun kolase |
| `assets/starter-explainer-panggung-lentur.html` | Starter bawaan kartun panggung bertokoh (Canvas 2D) |
| `assets/starter-explainer-panggung-lentur-gambar.html` | Starter kartun panggung lentur dengan tokoh raster |
| `assets/starter-explainer-panggung-raster.html` | Starter kartun panggung raster bersendi + daftar shot |
| `assets/starter-explainer-panggung.html` | Starter kartun panggung SVG/GSAP |
| `assets/starter-explainer-peta.html` | Starter peta satelit (WebGL) |
| `assets/contoh-tokoh/` | Contoh potongan tokoh (`lentur/` dan `you/`) untuk starter tokoh gambar/raster |
| `docs/gallery/` | Preview gambar untuk ketiga gaya (`11-cartoon-collage.jpg`, `06-cartoon-stage.jpg`, `13-satellite-map.jpg`) |
