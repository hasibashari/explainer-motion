# Cartoon Stage — Panduan Lengkap (Kartun Panggung)

Starter resmi: **`assets/starter-cartoon-stage.html`** · Panduan visual (Markdown): **`references/visuals-digest.md`** (`VIS-STAGE-ANAT`, `VIS-STAGE-POSE`, `VIS-STAGE-CHAR`, `VIS-STAGE-ENV`, `VIS-STAGE-INT`) · Studi kasus: **`examples/case-cartoon-stage.md`**.
Cocok untuk explainer edukasi sains/sosial berkarakter, cerita proses & dampak, dan penjelasan visual tanpa caption.

**Definisi:** Setiap adegan adalah _panggung_ vektor tersendiri seukuran frame (`1920×1080` + overscan), hidup penuh (**≥12 benda bergerak** di **3 lapis lingkungan BG + MG + FG**), dengan kamera masing-masing. Kamera hanya bergerak **di dalam** panggung (`zoom 1,08–1,95`, tidak pernah wide). Antar panggung memakai **cut** langsung atau **geser 96 px horizontal / 72 px vertikal** dengan blur ≤ 10 px. VO membawa narasi; gambar membawa makna; **nol caption**.

---

## 7 Hukum Cartoon Stage

### Hukum 1 — Satu Panggung per Adegan, Kamera Tidak Pernah Wide

- Rentang zoom wajib: **`1,08` sampai `1,95`**. Tidak ada satu pun frame di bawah `1,08`.
- Karakter di close-up mengisi ~55–65% tinggi frame; di framing paling lebar tetap ~35%.
- **Larangan miniatur:** Jangan pernah membangun satu peta raksasa (mis. 20.000 px) yang dijelajahi kamera pada zoom `0,3–0,7` sehingga rumah tampak sebesar ibu jari dan separuh layar kosong. Pecah dunia menjadi panggung-panggung seukuran frame.
- **Pola kamera per panggung:** `tahan 0,45–0,7 dtk → satu gerak bermakna per beat VO → tahan`.
- **Zoom logaritmik wajib:** `cam()` di starter men-tween `lz = Math.log(z)` lalu menerapkan `Math.exp(lz)` agar laju pembesaran terasa rata secara optik.

### Hukum 2 — Kontinu di Dalam Panggung, Cut/Geser di Antaranya

- Pergantian kalimat VO ≠ wajib ganti panggung. Selama hubungan ruang/sebab-akibatnya masih membantu penonton, tetap di panggung yang sama dan ubah **aksinya** (dinding terangkat membuka mesin, lampu menyala berurutan, jarum naik, tanaman tumbuh).
- Pindah panggung mengikuti perubahan lokasi, skala, atau konsep narasi di `vo-script.md` (tidak dibatasi jumlah tetap per menit; rujuk `references/explainer-core.md` §2). Saat satu file memuat banyak panggung, gunakan helper **`addStage(sc, dur, { trans, beats, sfx })`** agar _timeline cursor_, `BEATS`, dan `SFX` tersusun relatif secara otomatis. Untuk video panjang **> 90 detik** (mis. 5–10 menit), gunakan **Mode _Multi-Chapter_** (`ch01-*.html`..`chNN-*.html`, ±60–90 detik per bab + `shared-assets.js`) agar ukuran file tetap ringan dan kepadatan `≥ 12` gerak (`F-03`) tidak merosot di babak akhir.
- Transisi geser (`slide()`) dipakai hanya pada perpindahan lokasi nyata (~25–35% pergantian), sisanya **cut langsung**:
  - Keluar `0,28 dtk`, offset `-d` (`power2.in`), blur `0 → 10 px`.
  - Cut di tengah.
  - Masuk `0,42 dtk`, offset `+d → 0` (`power3.out`), blur `10 → 0 px`.
  - `d = 96 px` horizontal atau `72 px` vertikal, tanpa scale bump dan tanpa garis sapuan.

### Hukum 3 — Tiap Panggung ≥ 12 Benda Bergerak & Wajib 3 Lapis Lingkungan Hidup (BG + MG + FG)

Bukan hiasan kosong — setiap panggung wajib penuh kehidupan di ketiga bidang kedalaman agar tidak pernah terasa sepi:

- **BG aktif (≥ 2 gerak):** awan mengalir (`drift()`), siluet pepohonan jauh bergoyang (`sway()`), atau cahaya atmosfer.
- **MG kaya konteks:** arsitektur/interior penuh (bukan tembok polos), prop di `handSlot`/meja, ditambah mekanika proses: kipas berputar (`spin()`), jarum meter bergoyang, lampu status berkedip deterministik, tetes/aliran pipa (`flowAlong()`), asap/uap naik (`drift()`), jemuran/daun bergoyang (`sway()`), hewan kecil berjalan, tanaman tumbuh/layu, atau retakan menjalar (`stroke-dashoffset`).
- **FG framing (≥ 1–2 elemen):** siluet daun, cabang, tiang, atau kabel tipis di tepi layar untuk kedalaman kamera.
- **Aturan partikel (`drift()`):** Satu tween gerak + satu tween opacity berkeyframe (`[0, peak, peak, 0]`), keduanya `repeat: -1` dan `immediateRender: false`. Jangan memasang dua tween opacity tak-hingga terpisah pada elemen yang sama.

### Hukum 4 — Rig Sendi Hierarkis Modern (~5 Kepala), 6 Ekspresi Kanonik, & Prinsip Animasi

Hierarki lokal `character()` (proporsi modern ~5 tinggi kepala, telapak sepatu tepat di `y = 0`, tinggi unscaled `~570 px` → `scale: 0.60 ≈ 1 H`):

```text
place (penempatan x, ground, scale — JANGAN di-tween GSAP langsung)
└── root (J: posisi gerak x/y, facing sx: 1 | -1, squash/stretch sy; pelvis jembatan membulat)
    ├── R/L thigh  (tx: ±20, ty: -274, rounded caps) → shin (0, 124 + cuff) → foot (0, 126, sol tepat y = 0)
    └── torso      (tx: 0, ty: -270, layering jacket/shirt/tee)
        ├── Rarm   (tx: 44, ty: -140, di belakang badan) → fore (0, 92) → hand (0, 86) → RhandSlot
        ├── Larm   (tx: -44, ty: -140, di depan badan)   → fore (0, 92) → hand (0, 86) → LhandSlot
        └── head   (tx: 0, ty: -172) → browL/browR (J), eyes (J + highlight + 3 mode), mouths (6 bentuk)
```

- **4 Sudut Turnaround (`pose`), Pakaian Berlapis (`outfit`), Gaya Rambut (`hairStyle`), & Arah Hadap (`facing`):** Pilih `pose: '3/4'` _(default organik dengan rahang tirus asimetris)_, `'front'`, `'side'`, atau `'back'` _(tampak belakang penuh)_; pilih `outfit: 'jacket' | 'shirt' | 'tee'` _(default `'jacket'` berlapis kaus dalam + saku + lipatan kain)_; pilih `hairStyle: 'short' | 'bob' | 'bun' | 'curly' | 'hijab' | 'cap'` yang dibangun berlapis (`backHair` → kepala/telinga berlipatan dalam → `frontHair` ber-tuft organik & _highlight_ aman di dalam mahkota); serta `facing: 1` (kanan) atau `-1` (kiri).
- **9 Gestur Tangan Siluet Bezier Tunggal & Z-Order 3 Lapis (`setHand` / `handSlot`):** Rujuk `references/visuals-digest.md` (`VIS-STAGE-CHAR`). Semua pose tangan digambar sebagai **satu siluet `<path>` Bezier organik menyatu + garis lipatan tipis** (hindari susunan `<rect>` kaku) dengan sumbu **`+Y` = ujung jari** dan **`+X` = sisi ibu jari**. Gunakan `setHand(ch, 'R'|'L', 'relaxed'|'open'|'point'|'grip'|'carry'|'pinch'|'fist'|'thumbs'|'present', t)` _(default `'relaxed'` saat berdiri/berjalan)_. Aturan orientasi anatomis memegang HP/prop:
  - Gunakan **`carry`** (punggung tangan di `handFront` menghadap kamera dengan 4 jari melingkari tepi bawah dan ibu jari menjepit tepi atas, sisi belakang HP bermodul kamera di `handSlot` berorientasi **miring-horizontal ~+14°**) saat **lengan menggantung santai di samping pinggul** agar genggaman tampak wajar dan pergelangan tidak terputar 180°.
  - Gunakan **`grip`** (telapak di `handBack`, layar HP/gelas di `handSlot`, 4 ruas jari + ibu jari di `handFront`) khusus saat **siku ditekuk/diangkat ke depan dada** untuk melihat atau menunjukkan layar HP maupun memegang gelas.
- **6 Ekspresi Wajah Kanonik (`face(ch, e, at)`):** Sinkron 1:1 dengan `references/visuals-digest.md` (`VIS-STAGE-POSE`) (menggerakkan alis, mode mata berkilau pupil, dan mulut termasuk senyum lebar bergigi putih + lidah lembut): `'netral'`, `'senang'`, `'kaget'`, `'berpikir'`, `'khawatir'` _(alias `'cemas'`)_, dan `'yakin'`.
- **Prinsip Animasi Wajib:**
  - _Anticipation & Squash/Stretch:_ `point()` memberi ancang-ancang berlawanan `0,14 dtk`; `jump()` menekuk lutut + squash di `y = 0` (`0,14 dtk`, tanpa kaki menembus tanah) lalu melayang dengan lengan terangkat dan bayangan mengecil; `walk()` menyinkronkan jumlah/amplitudo langkah terhadap `dx` dan mengayunkan kedua lengan berlawanan.
  - _Body Mechanics Tambahan (`bend`, `turn`, `sit`, `stand`, `lean`):_ Gunakan `bend(ch, at, deg, dur)` saat membungkuk, `turn(ch, at, dir)` untuk berbalik arah, **`sit(ch, at, dur)` / `stand(ch, at, dur)`** untuk duduk di kursi/meja (menekuk paha `-82°` & betis `+82°` tanpa mematahkan sendi — rujuk `references/visuals-digest.md` `VIS-STAGE-INT`), serta `lean(ch, at, deg)` saat dialog/menyimak. Beri _follow-through_ kepala atau lengan `0,06–0,12 dtk` setelah torso berhenti agar gerak tidak kaku.
  - _Interaksi Tokoh & Objek:_ Jaga jarak jangkauan lengan efektif sekitar `0,45–0,55 H` dari pusat tokoh ke objek interaksi (atau pasang prop langsung di `RhandSlot`/`LhandSlot`). Untuk dialog 2 tokoh, sejajarkan garis pandang (_eye-line matching_) dan hadapkan berlawanan (`facing: 1` vs `-1`).
  - _Secondary Action:_ Bayangan kaki (`ch.sdJ`) ikut bergeser saat `walk()` dan mengecil saat `jump()`; kepala mengikuti arah pandang tangan.
  - _Idle hidup:_ Badan `±1,1°`, kepala `±1,7°`, lengan `±1,5°`, kedip tiap ~3,5 dtk selama `0,13 dtk` (offset unik per tokoh agar tidak serempak).

### Hukum 5 — Transform Manual Aditif (`J()`); GSAP Tidak Boleh Menyentuh Sendi

Dua jebakan fatal SVG:

1. `transformOrigin` GSAP pada `<g>` SVG bergeser saat bounding box anak berubah → bahu, leher, atau baling-baling tampak lepas.
2. Tween `x`/`y` GSAP pada grup ber-`translate(...)` menimpa posisi penempatan awalnya.

**Solusi di starter v2.2 (`J()` aditif):**
Setiap sendi memiliki kanal aksi (`x, y, r`) dan kanal idle (`xIdle, yIdle, rIdle`) yang dijumlahkan:

```js
translate(j.tx + j.x + j.xIdle, j.ty + j.y + j.yIdle) rotate(j.r + j.rIdle) scale(j.sx, j.sy)
```

Akibatnya `idle()` (menganimasikan `rIdle`/`yIdle`) **tidak pernah bentrok** dengan `rot()`, `point()`, `wave()`, `walk()`, `bend()`, `turn()`, `sit()`, `stand()`, atau `lean()` (yang menganimasikan `r`/`x`/`y`/`sx`). Selalu inisialisasi kamera panggung memakai `setCam(sc, at, x, y, z)` di dalam timeline `tl` agar scrub mundur-maju tetap 100% deterministik.

### Hukum 6 — Nol Caption, Teks Hanya Diegetik

Tidak ada subtitle atau kalimat overlay di layar. Teks hanya muncul sebagai bagian alami dari dunia: papan nama gedung, plat mesin, label tabung `"O2"`, layar ponsel, atau rambu. Jika penonton butuh teks penjelasan untuk paham, perkuat aksi visual di panggungnya.

### Hukum 7 — Palet Terarah Flat Tanpa Tekstur (_70–20–10_ & _2-Tone Split_)

Gunakan flat fill bersih tanpa grain, tanpa tekstur kertas, tanpa vignette berat, dan tanpa outline tebal. Kedalaman & fokus dibangun lewat:

- **Color Script 70–20–10:** Kunci ~70% luas latar pada keluarga warna analogus berkontras rendah agar tokoh dan titik aksi (~10% warna kontras/suhu berlawanan) langsung menonjol tanpa bantuan outline.
- **3 Bidang Kedalaman (FG / MG / BG):** Langit & siluet jauh pucat tanpa detail di belakang (BG), tokoh & bangunan aktif tajam di tengah (MG), elemen _edge anchor_ gelap-lembut di tepi depan (FG).
- **Arah Cahaya Konsisten (_Light Direction Anchor_) & _2-Tone Split Shading_:** Tetapkan 1 arah cahaya per panggung untuk menyelaraskan elips kontak di tanah (`opacity: 0,13–0,16`), bayangan dagu di leher, sisi gelap 2,5D (`sh(hex, 0.84–0.90)`), serta _volumetric light beam_ (poligon cahaya diagonal semi-transparan dari jendela/lampu) bila adegan interior atau sore.

---

## Staging, Blocking, Environment Craft, & Perspektif 2,5D

_(Rujuk **`references/visuals-digest.md`** `VIS-SHARED-SCALE` untuk tangga proporsi/sudut kamera dan `VIS-STAGE-ENV` untuk blueprint eksterior 2.5D, interior Window-Depth, & pohon 2-tone.)_

- **Baseline Skala Semi-Realistis (`1 H ≈ 330–345 px`):** Gunakan `baseScale: 0,58 – 0,64` (default `0,60`) pada `character()` untuk panggung rumah/jalan (`1920×1080`) agar **pintu rumah (`1,16–1,24 H ≈ 396–420 px`) lebih tinggi dari tokoh**, **mobil sedan (`0,87 H ≈ 280–295 px`) sejajar dada/bahu**, **meja kerja (`0,44 H`) & kursi (`0,27 H`)** proporsional saat duduk, dan dinding rumah tetap kokoh sambil menjaga tokoh 36–56% tinggi frame saat `zoom 1,15–1,68×`.
- **Resep Environment Adaptif (pilih sesuai jenis lokasi — jangan memakai satu templat latar datar untuk semua topik):**
  - _Interior (Window Depth + Edge Anchors):_ Gunakan bukaan jendela yang memperlihatkan siluet luar berkontras rendah, kunci tepi kiri/kanan frame dengan properti parsial (pot tanaman, ujung meja, rak), dan tambahkan _light beam_ jendela diagonal bila relevan dengan suasana.
  - _Eksterior (S-Curve & Progressive Rhythm):_ Gunakan jalan/sungai berkelok (_S-curve_) atau bidang trapesium perspektif ke garis cakrawala, disertai pengulangan properti (pohon, tiang lampu, bangku) yang mengecil bertahap.
  - _Penampang Sains/Geologi (Faceted Cross-Section):_ Bangun irisan lapisan tanah, es, atau air dengan potongan berfaset, garis patahan, dan sisi samping 2,5D — bukan balok persegi polos.
- **Asset Craft (_Micro-Geometry_ & Anti-Primitif):** Ganti pohon 3-lingkaran dan kotak polos dengan tajuk asimetris bertingkat _2-tone_ + 3–6 aksen _micro-geometry_ bersih (garis pantulan kaca diagonal seragam, garis bata/paving parsial, lekuk kanopi). Pada karakter, pastikan sambungan bahu–pakaian menyatu (lengan baju, kerah, bayangan leher) dan utamakan keterbacaan siluet (_Silhouette-First_) serta sudut hadap yang wajar (`front` / `3/4` / `side` / `back`).
- **Architectural Cropping & Low-Angle:** Untuk gedung bertingkat, menara, atau gardu besar, jangan mengecilkan bangunannya menjadi rumah boneka — gunakan **Low-Angle** (cakrawala rendah `y ≈ 780–880`) + _tilt_ kamera vertikal `cam()` untuk menonjolkan skala masifnya.
- **Rule of Thirds & Lead Room:** Posisikan tokoh di sepertiga kiri (`x ≈ 580–760`) saat menghadap kanan ke objek interaksi di kanan (`x ≈ 1150–1450`), atau sebaliknya.
- **180-Degree Rule:** Jika tokoh berjalan ke kanan untuk memasuki gedung di Panggung 1, munculkan ia masuk dari kiri bergerak ke kanan di Panggung 2.
- **Proporsi Panggung Penampang Tanah:** Gunakan skala karakter `0,58 – 0,62` dan tinggi lapisan tanah `≤ 420 px` agar tokoh + permukaan + penampang bawah tanah sama-sama proporsional pada `zoom ≥ 1,08`.
- **Adaptasi `9:16` (`1080×1920`) — Preset Native v2.2:** Set `const DEFAULT_RATIO = '9:16';` di atas starter. Jangan memasang `.safe` langsung pada `sc.g` karena akan mengecilkan langit/tanah. Biarkan lapis BG (`skyOf`, `hillsOf`, `groundOf`, diperpanjang mengisi tinggi `1920 px` + overscan) tetap penuh `100%`, lalu susun objek & tokoh secara **vertikal (atas-bawah)** di area aman (`x: 110..860`, `ground y ≈ 1380–1480`, hindari margin atas `190 px`, bawah `230 px`, & strip UI kanan `160 px`) atau bungkus khusus grup konten MG dalam `<g class="safe">` _(bila teks diegetik berada di dalam `.safe { scale(.78) }`, gunakan `font-size` pra-scale `≥ 44 px` agar ukuran efektifnya tetap `≥ 34 px`, `F-09`)_. Rentang zoom tetap `1,08–1,65×`.
- **Kepala Karakter:** Lihat `references/asset-consistency.md` untuk _Character Bible_ dan format `HEADS[who].src` (Base64 Data URI) bila memakai kepala raster, atau gunakan kepala vektor bawaan `character()`.

---

## Checklist QC Khusus Cartoon Stage

- [ ] Jalankan `?debug=1` → klik **Audit**: nol peringatan `zoom < 1.08`, kepadatan animasi `≥ 12` + 3 lapis lingkungan BG/MG/FG, dan (jika `9:16`) nol teks masuk zona UI
- [ ] Scrub mundur-maju melewati setiap `cut()` dan `slide()` — kamera, `display` panggung, dan strip `BEATS` (`?debug=1`) kembali persis sama
- [ ] Tiap panggung memiliki **≥ 12 elemen bergerak** yang bermakna (bukan dekorasi acak dan bukan tokoh berdiri di depan papan grafik statis)
- [ ] Proporsi semi-realistis `1 H` konsisten (`F-10` lolos): pintu `> tinggi tokoh`, atap mobil sedan sejajar dada/bahu, sudut kamera & garis cakrawala selaras, ada volume 2,5D + 3 bidang kedalaman (BG/MG/FG)
- [ ] _Color Script 70–20–10_, _Light Direction Anchor_, & _2-tone split shading_ konsisten (latar analogus terkendali, sisi gelap/bayangan searah, aset tidak berupa primitif 1-warna datar)
- [ ] Semua rotasi sendi memakai `J()` (`rot`, `sway`, `spin`, `point`, `wave`, `walk`, `jump`, `bend`, `turn`, `sit`, `stand`, `lean`) — nol `transformOrigin`/`rotation` GSAP langsung pada sendi; pose kunci terbaca dari siluetnya (_Silhouette-First_, `F-06` lolos)
- [ ] `idle()` aktif pada tokoh tanpa bentrok dengan aksi lengan/kepala
- [ ] Nol caption/kalimat overlay (`F-02`); teks hanya diegetik dengan ukuran **efektif** `≥ 34 px` (`≥ 44 px` pra-scale bila di dalam `.safe`, `F-09`)
- [ ] Palet flat bersih tanpa tekstur kertas/grain; semua tokoh memiliki bayangan kaki (`ch.sdJ`) yang ikut bergerak
