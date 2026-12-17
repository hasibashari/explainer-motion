# Before & After — Studi Transformasi Perbaikan Draf Lemah → Matang

Gunakan panduan ini pada **Langkah 5 (QC & Perbaikan)** dan **Langkah 6 (Revisi User)** ketika hasil awal terasa kaku, terlalu mirip slide, terlalu ramai, atau gagal melewati audit `?debug=1`. Fokus pada **perbaikan struktural**, bukan sekadar mengganti warna atau mempercepat durasi.

---

## Transformasi 1 — Cartoon Stage: Dari "Slide Berkarakter" ke Panggung Hidup

### Skenario & Keluhan Awal (_Before_)

Topik: _Cara kerja kompos dapur menjadi pupuk tanaman._  
Draf awal memiliki gejala:

- 3 `<section>` berganti via fade-out/fade-in tiap 8 detik.
- Ada teks judul besar di atas layar (_"Tahap 1: Sampah Organik"_) dan caption 2 baris di bawah.
- 1 tokoh berdiri di tengah layar kosong bersama 1 tempat sampah diam (hanya 2 benda bergerak: tangan tokoh + 1 daun jatuh).
- Kamera diam di `zoom = 1.0` sehingga tokoh tampak kecil dan layar terasa kosong (**Gagal F-01, F-02, F-03, F-04, & F-06**).

### 5 Perubahan Struktural yang Dilakukan

1. **Hapus 100% caption & judul overlay → ubah menjadi teks diegetik:** Pindahkan kata `"KOMPOS"` ke plat logam di badan tong komposter (`font-size: 38px`).
2. **Pecah menjadi 2 panggung padat (bukan 3 section fade):** Panggung 1 (Dapur & Halaman Belakang) pindah lewat `slide('x', 96)` ke Panggung 2 (Penampang Dalam Tong Kompos & Kebun).
3. **Naikkan aktivitas panggung ke 11 benda bergerak bermakna:** Tambahkan uap hangat naik (`drift()`), kipas ventilasi berputar (`spin()`), cacing/mikroba bergerak di sepanjang jalur tanah (`flowAlong()`), daun pohon & jemuran bergoyang (`sway()`), awan melintas, jarum termometer tong naik ke `60°C`, serta kecambah tumbuh bertahap.
4. **Kunci blocking, rig `J()`, & _Visual Craft_ (`Color Script 70–20–10`):** Pindahkan tokoh ke sepertiga kiri (`x = 680`, `facing: 1`, `pose: '3/4'`, `handR: 'grip'`), pasang potongan kulit buah di `ch.RhandSlot`, tambahkan bayangan kontak `ch.sdJ`, _anticipation_ 0,14 dtk sebelum melempar ke tong, serta kunci 70% latar ke palet analogus lembut + _Light Direction Anchor_ searah (_2-tone split shading_ pada tong, pohon, & irisan tanah berfaset).
5. **Terapkan zoom logaritmik bermakna:** Mulai `MCU (1.58)` pada tokoh & tong, lalu tarik halus ke `MS (1.16)` ketika penampang tanah terbuka memperlihatkan akar tanaman menyerap nutrisi.

### Hasil (_After_)

- `0` teks overlay, `11` benda bergerak yang seluruhnya menjelaskan proses biologis, `zoom` minimum `1.16` (lolos Audit `?debug=1`), fokus mata langsung terkunci ke subjek lewat _Color Script 70–20–10_ & pose _Silhouette-First_, dan narasi terbaca bahkan saat suara dimatikan.

---

## Transformasi 2 — Continuous Action: Dari "Dashboard Inset" ke Aliran Full-Frame

### Skenario & Keluhan Awal (_Before_)

Topik: _Bagaimana kereta cepat menghubungkan dua kota dalam 45 menit._  
Draf awal memiliki gejala:

- Seluruh durasi 30 detik bertahan di tampilan samping `#side`.
- Pojok kanan atas ditempeli kartu putih mini-map, pojok kanan bawah ditempeli widget speedometer, dan pojok kiri atas berisi 3 tingkat teks (_eyebrow + angka + paragraf_) (**Gagal F-02 & F-07**).
- Saat angka `350 km/jam` dibaca, kecepatan kereta disetel ke `0` selama 3 detik agar teks mudah dibaca (**Gagal F-08**).

### 5 Perubahan Struktural yang Dilakukan

1. **Bongkar seluruh kartu inset & widget overlay:** Hapus kartu mini-map dan speedometer mengambang dari `#side`.
2. **Pecah fakta ke 3 sudut pandang full-frame via `whip()`:**
   - `0–10 dtk` **`#side`**: Fokus sensasi melesat + angka raksasa `"350"` hidup di `#deepObjs` **di belakang** kereta.
   - `10–19 dtk` **`#cabin`**: Full-frame ruang masinis, jarum speedometer menyapu sesuai `vAt(t)`, marka melesat di kaca depan, odometer digital `tabular-nums`.
   - `19–30 dtk` **`#map`**: Full-frame simulasi peta kiri→kanan, path tergambar via `stroke-dasharray`, penanda oranye melaju mengikuti tangen, zoom `2.3× → 1.0×` lalu `"45 MENIT"` muncul setelah zoom selesai.
3. **Jaga dunia tetap mengalir saat baca:** Ubah profil `VK` dari `0` menjadi melambat terkontrol `950 → 420 px/dtk` (~44%) ketika angka `350` melintas di `#deepObjs`.
4. **Ringkas teks ke maksimum 2 tingkat:** Hapus eyebrow dan paragraf; cukup angka besar + 1 satuan/label singkat.
5. **Kunci _Color Script_ & _4-Plane Atmospheric Attenuation_ via `paletteAt(t)`:** Geser rona langit dari pagi cerah (`#side`) ke kontras biru-oranye berenergi tinggi (`#cabin`) lalu ke hijau-krem bersih (`#map`), sambil menjaga pegunungan jauh _2-tone_ tanpa detail dan arah pantulan kaca diagonal tetap seragam antara `#side` dan kaca depan `#cabin`.

### Hasil (_After_)

- Nol dashboard inset, 3 instrumen full-frame berganti dinamis lewat `whip()`, kedalaman parallax 4 lapis & pantulan kaca konsisten lintas-view, scrub maju-mundur bersih tanpa view bertumpuk, dan dunia terus hidup dari detik `0.0` hingga `30.0`.
