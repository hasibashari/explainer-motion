# Anti-PPT — Sumber Tunggal Pola Kegagalan (`F-01..F-10`) & Hukum Desain

Dokumen ini adalah **satu-satunya sumber kebenaran (*single source of truth*)** untuk definisi kode kegagalan **`F-01` s.d. `F-10`**. Semua dokumen lain (`SKILL.md`, `examples/good-vs-bad.md`, `templates/qc-audit-scorecard.md`, dan `runAudit()` di starter) merujuk ke kode kanonik ini.

## Kenapa Animasi Web Sering Jatuh ke Pola Slide

Model terbiasa menyusun informasi seperti dokumen: judul → sub-judul → daftar poin → kotak pendukung. Struktur itu bagus untuk slide, tetapi mematikan ritme video. Dalam explainer motion graphic, **dunia dan aksi visual** adalah pembawa cerita utama; teks (bila dipakai) hanya menjadi penegas.

> **Referensi Visual & Contoh:** Lihat **`references/visuals/shared-good-vs-bad.svg`**, **`references/visuals/shared-scale-perspective.svg`**, **`examples/good-vs-bad.md`**, dan **`examples/before-after.md`**.

## Tabel Kanonik 10 Pola Kegagalan (`F-01..F-10`) → Perbaikan → Cek `?debug=1`

| Kode | Nama Pola | Gejala Gagal (Terasa PPT / Rusak) | Gaya | Perbaikan Wajib | Cara Cek di `?debug=1` |
|---|---|---|---|---|---|
| **F-01** | *Slide Section Cross-Fade* | `<section class="scene">` dinyalakan-dimatikan bergantian dengan `autoAlpha`/`opacity` | Semua | Dunia mengalir + `whip()` (**Continuous Action**), atau panggung hidup penuh + `cut/slide` (**Cartoon Stage**) | Klik **Audit** (cek nol `<section>`) & scrub melewati tiap transisi |
| **F-02** | *Text Overload / Caption Leak* | 3+ tingkat teks (eyebrow + judul + paragraf + badge) atau menaruh caption/subtitle overlay di Cartoon Stage | Semua | Maksimum 2 tingkat teks (angka/kalimat utama + label dunia); khusus **Cartoon Stage**, **nol caption** (hanya teks diegetik) | Hitung tingkat teks per layar; klik **Audit** (cek nol HTML overlay di Stage) |
| **F-03** | *Sparse Scene / Slideshow* | `< 10` benda bergerak per panggung atau tokoh diam berdiri di samping papan grafik statis | Stage | **Cartoon Stage**: ≥10 benda bergerak bermakna per panggung (*Action-over-Chart*) | Cek jumlah elemen aktif per panggung & klik **Audit** |
| **F-04** | *Miniature Zoom Violation* | Peta raksasa dengan kamera zoom `< 1,08` sehingga rumah/tokoh tampak miniatur & separuh layar kosong | Stage | Pecah menjadi panggung seukuran frame; kunci zoom logaritmik selalu `1,08–1,95×` | Pantau indikator `zoom` & klik **Audit** (merah bila `< 1,08`) |
| **F-05** | *Ken Burns / Static World* | Hanya zoom/pan halus (`scale 1.0 → 1.05`) di semua adegan tanpa aksi dunia nyata | Semua | Parallax `D(t)`, pergantian instrumen `whip()`, atau aksi sendi + *anticipation* + mekanisme panggung | Scrub beberapa detik acak; pastikan aksi dunia nyata berlangsung tiap detik |
| **F-06** | *Floating / Detached Rig* | `transformOrigin`/`rotation` GSAP langsung pada sendi SVG (bahu/leher lepas) atau kaki melayang tanpa bayangan | Stage | Pakai proxy `J()` aditif (`r + rIdle`) + kaki menapak `y = 0` + bayangan `ch.sdJ` sinkron | Scrub di tengah `point()`/`wave()`/`walk()` & klik **Audit** (cek `ch.sdJ`) |
| **F-07** | *Dashboard Inset Violation* | Mini-map inset, gauge mengambang, atau layar dibelah panel kiri-kanan statis di atas `#side` | Action | Setiap sudut pandang 100% full-frame via `whip()`; perbandingan lewat balapan peta; angka besar di `#deepObjs` | Pastikan nol kartu inset di atas `#side` & nol layout split-card |
| **F-08** | *Continuity Break / Frozen World* | 3+ adegan berturut-turut di sudut sama, arah gerak berbalik (melanggar 180° rule), identitas subjek berubah, atau kecepatan `v = 0` saat baca | Action · Stage | Ganti sudut pandang, jaga arah kiri→kanan & 3 *Subject Anchor*, perlambat dunia ke ~35–45% saat baca (jangan `0`) | Cek label `view`, `vAt(t) > 0` via **Audit**, & scrub bolak-balik di transisi |
| **F-09** | *Micro-Text / 9:16 Edge Crop* | Teks efektif `< 30 px` (`< 34 px` diegetik Stage) setelah skala `.safe`, atau elemen/teks terpotong zona UI `9:16` | Semua | Jaga ukuran teks **efektif** pasca-transform `≥ 30 px` (di dalam `.safe { scale(.78) }` wajib pra-scale `≥ 39 px`, diegetik Stage `≥ 44 px`); susun vertikal di area aman `9:16` | Klik **Audit** (ukur font efektif + bbox 9:16) & aktifkan overlay **Safe** |
| **F-10** | *Broken Scale / Flat Horizon* | Proporsi tidak masuk akal (pintu < tokoh, mobil seperti mainan, gedung diperkecil) atau panggung 2D datar tanpa sudut kamera/cakrawala | Stage · Action | Kunci jangkar skala `1 H` (`explainer-core.md` §3B), pilih 1 dari 4 *camera angle* & cakrawala, beri sisi 2,5D + *Architectural Cropping* + bingkai FG | Scrub ke shot lebar — cek pintu `≥ 1,2 H`, mobil `~0,87 H`, horizon & BG/MG/FG |

## 5 Prinsip Inti yang Selalu Berlaku

1. **Satu dunia yang terhubung.** Baik lewat pahlawan yang terus melaju melintasi dunia maupun rangkaian panggung karakter — penonton selalu punya jangkar visual.
2. **Hierarki atensi bertahap.** Jangan memunculkan semua elemen sekaligus; munculkan berurutan mengikuti ketukan frasa atau sebab-akibat aksi.
3. **Kamera adalah pemersatu.** Saat kamera bergerak, seluruh dunia ikut bergerak — jangan hanya men-zoom teks sementara latar diam.
4. **Ritme masuk-keluar asimetris + anticipation.** Masuk tegas terkontrol (`power4.out` / `back.out`), keluar cepat (`power2.in`); beri ancang-ancang kecil sebelum aksi besar.
5. **Teks ringkas dan kontras.** Jika klaim butuh lebih dari satu kalimat pendek, ubah sebagiannya menjadi aksi visual, angka di dunia, atau peta/diagram.
