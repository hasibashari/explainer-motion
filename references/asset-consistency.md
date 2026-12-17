# Asset & Character Consistency — Character Bible & Style Lock Prompt Presets

Dokumen ini memastikan seluruh karakter dan subjek dalam satu video terlihat berasal dari **satu dunia visual yang konsisten** — baik saat digambar murni SVG vektor inline maupun saat menggunakan aset gambar generate.

> **Default Tanpa Tool Gambar & Aturan Single-File (`file://`):** Jika lingkungan agen tidak memiliki tool image-generation atau user menginginkan nol dependensi eksternal, bangun **100% memakai SVG vektor inline** (sebagaimana dicontohkan di kedua starter resmi `assets/starter-*.html`). Jika memakai gambar raster (`HEADS`), sematkan langsung sebagai **Base64 Data URI** (`data:image/png;base64,...`) agar deliverable tetap berupa **satu berkas `index.html` mandiri** yang berjalan via `file://`.

---

## 1. Cartoon Stage — Character Bible & Multi-Character Registry

Saat proyek menggunakan **≥ 1 karakter**, kunci spesifikasi identitas setiap tokoh di `templates/production-brief.md` sebelum menulis kode atau men-generate kepala:

| Field        | Fungsi                                                                                                                                                          | Contoh                                                     |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `who`        | ID unik tokoh (dipakai juga untuk offset kedip unik)                                                                                                            | `raka`, `sari`                                             |
| `scale`      | Skala rig berbasis jangkar tunggal `1 H = 342 px` (`baseScale: 0.60`, rig unscaled `~570 px`; remaja `0.90 × baseScale ≈ 0.54`; anak `0.68 × baseScale ≈ 0.41`) | `0.60` _(1.00 H)_                                          |
| `facing`     | Arah hadap default (`1` kanan, `-1` kiri) sesuai _180° rule_                                                                                                    | `1`                                                        |
| `palette`    | Warna kulit, rambut, baju/jaket (`outfit`: `jacket`/`shirt`/`tee`), celana, sepatu                                                                              | `outfit: 'jacket', shirt: #237C80, pants: #1E3A5F`         |
| `hairStyle`  | Arketipe rambut berlapis (`short`, `bob`, `bun`, `curly`, `hijab`, `cap` — lihat `VIS-STAGE-CHAR`)                                                              | `short` / `hijab`                                          |
| `silhouette` | 1 ciri siluet pembeda (kacamata, topi, hijab polos, celemek, tas)                                                                                               | `kacamata bundar tipis`                                    |
| `props`      | Daftar prop yang ditempel di `RhandSlot` / `LhandSlot` (diapit `handBack → handSlot → handFront`)                                                               | `P1: ponsel belakang (carry), P3: layar HP/cangkir (grip)` |

**Aturan Konsistensi Multi-Tokoh & Batas Perubahan Desain:**

- Jangan memberi warna baju identik pada dua tokoh yang tampil di panggung yang sama.
- Gunakan nama `who` dengan panjang berbeda atau offset kedip eksplisit agar dua tokoh tidak berkedip di milidetik yang sama.
- **Perubahan yang diperbolehkan antar-adegan:** pose turnaround (`3/4`, `front`, `side`, `back`), arah hadap (`facing`), ekspresi (`netral`, `senang`, `kaget`, `berpikir`, `khawatir`, `yakin`), 9 gestur tangan (`relaxed`, `open`, `point`, `grip`, `carry`, `pinch`, `fist`, `thumbs`, `present`), prop di `RhandSlot`/`LhandSlot`, dan kostum kontekstual terbatas (mis. memakai jas lab atau helm keselamatan).
- **Perubahan yang dilarang tanpa izin user:** mengubah proporsi `1 H` relatif antar-tokoh, warna kulit, bentuk/warna rambut, ciri siluet identitas utama, atau mengganti palet identitas secara acak antar-panggung.

### Style Lock Prompt — Kepala Karakter Cartoon Stage _(Opsional · Anti-Campur)_

> **Aturan Anti-Campur Gaya Kepala (`Ref-05`):** Dalam satu video, pilih **satu** sistem saja — **100% kepala vektor `character()`** (mata ber-kilau + sklera kaget + hidung + 2-tone) **ATAU** **100% kepala raster `HEADS`** (minimalis titik mata polos). **Dilarang mencampur** karakter ber-`HEADS` dengan karakter berkepala vektor pada panggung yang sama.

Jika menggunakan kepala raster (`HEADS`), generate seluruh tokoh memakai **Style Lock Prefix identik** ini (ganti hanya blok `[IDENTITY]`):

```text
[STYLE LOCK]
ONE isolated front-facing 2D educational cartoon HEAD, centered with generous transparent margin on all sides. Very minimal flat vector-cutout style: broad softly rounded head shape, simple small ears, hair as ONE clean solid silhouette (no individual strands, no specular highlights), eyes ONLY TWO SMALL SOLID BLACK DOTS (no sclera, no iris, no highlights, no eyelids), two tiny clean eyebrow strokes, nose omitted, mouth a tiny curved smile line. Strictly flat solid fills (~3-4 colors total), zero gradients, zero outlines, zero shading, zero paper texture.

[IDENTITY]
<usia/gender, warna kulit, model & warna rambut, aksesoris polos seperti kacamata bundar atau hijab polos satu warna>

[NEGATIVE CONSTRAINTS]
No neck below jaw, no shoulders, no body, no background, no drop shadow, no text, no watermark, no 3D render, no anime eyes, no realistic skin shading.
```

Untuk ekspresi (`netral`, `senang`, `kaget`, `berpikir`, `khawatir`, `yakin`) dan kedip: pertahankan posisi kanvas dan bounding box identik, lalu daftarkan langsung sebagai **Base64 Data URI** pada objek `HEADS[who]` di starter tanpa folder eksternal `karakter/`:

```js
HEADS.raka = {
  bbox: [220, 140, 804, 860],
  src: {
    netral: 'data:image/png;base64,...',
    'netral-kedip': 'data:image/png;base64,...',
    senang: 'data:image/png;base64,...',
    'senang-kedip': 'data:image/png;base64,...',
    kaget: 'data:image/png;base64,...',
  },
};
```

Untuk jalur paling ringan dan deterministik, gunakan kepala vektor bawaan `character()` yang sudah mendukung 6 ekspresi kanonik (alis + mata + mulut) dan kedip otomatis tanpa aset eksternal.

---

## 2. Continuous Action — Subject Visual Anchor

Karena Continuous Action idealnya 100% SVG vektor prosedural, konsistensi dijaga melalui **Token Subjek Terpusat**:

- Definisikan satu objek konfigurasi `SUBJECT` di bagian atas JS (mis. `bodyColor`, `stripeColor`, `windowColor`, `noseShape`) yang dipakai ulang di **seluruh sudut pandang**:
  - **Tampak Samping (`#side`):** bodi utama + garis aksen + roda/kaki.
  - **Kabin (`#cabin`):** warna dashboard & jarum memakai `var(--accent)` yang sama.
  - **Peta (`#map`):** penanda rute memakai warna `var(--accent)` + ikon siluet mini subjek.
  - **Tampak Depan / Interior:** garis aksen & warna bodi tetap identik dengan tampak samping.
- **Jangan mengubah arah hadap tanpa pemicu:** Jika di `#side` subjek melaju ke kanan, maka arah dominan rute di `#map` dan orientasi di profil ketinggian juga bergerak ke kanan.

---

## 3. Environment, Props, & Object State Continuity

Untuk mencegah prop atau elemen lingkungan berubah warna, skala, atau kondisi secara tidak sengaja antar-panggung/view:

- **Prop Berulang & Interaksi (`handSlot` / Dunia):** Catat ID, skala relatif terhadap `1 H`, palet, orientasi, dan daftar _state_ (mis. `sakelar: off → on`, `pintu: tertutup → terbuka`, `dinding: utuh → terangkat`, `gelas: penuh → kosong`) di tabel **§4C** `templates/production-brief.md` bila prop muncul pada ≥ 2 adegan atau berubah kondisi.
- **Kontinuitas Lokasi:** Jika dua panggung menggambarkan lokasi yang sama dari jarak/sudut berbeda (mis. WS → CU), kunci warna dinding/lantai, _Light Direction Anchor_, arah pantulan kaca diagonal, serta posisi relatif furnitur utama agar penonton tidak merasa berpindah ruangan.
- **Aturan Pembuatan Prop Tanpa Referensi Eksplisit (`[INFERRED]`):** Prop generik (pohon, meja, kursi, rambu, tiang, kendaraan umum) boleh dibangun langsung tanpa meminta gambar user, selama mematuhi: (1) tangga skala tunggal `1 H = 342 px` (`explainer-core.md` §3B), (2) _Color Script 70–20–10_, (3) _2-tone split shading_ searah cahaya + perspektif pseudo-2.5D, dan (4) tanpa mengubah desainnya di adegan berikutnya tanpa alasan naratif.

---

## 4. Object Identity Lock, Pseudo-2.5D Vektor, Mekanika Fisika, & Konsistensi LOD

### A. Pendekatan Pseudo-2.5D Berbasis Vektor 2D (Untuk Referensi / Aset 3D)

Untuk setiap referensi objek/aset 3D (kipas, furnitur, pohon, bangunan, mesin, properti), **gunakan pendekatan pseudo-2.5D berbasis vektor 2D — bukan pemodelan 3D nyata maupun render 3D realistis**:

- Efek kedalaman adalah **perspektif visual optis** yang meniru cara mata melihat ketebalan, sudut, dan volume objek: bidang depan + bidang samping/atas teredup (`sh(hex, 0.84–0.88)`), ketebalan bingkai/casing, penyempitan perspektif (_foreshortening_), dan bayangan jatuh searah _Light Direction Anchor_.
- **Pisahkan Identitas Inti vs Gaya Tema:** Pertahankan 100% siluet primer, susunan bagian fungsional, proporsi antarbagian, dan sumbu gerak fisik dari referensi; hanya adaptasikan warna, tingkat simplifikasi bentuk, _2-tone shading_, dan _micro-geometry_ ke tema proyek.

### B. Anatomi & Mekanika Wajib Objek Non-Karakter

1. **Kipas Angin / Turbin / Objek Rotasi:** Wajib memiliki **hub pusat**, minimal **3–5 bilah berkurva/meruncing** (_tapered blades_ — **dilarang** 2 garis `+` atau 4 `<rect>` silang polos), dan rangka/kisi pelindung bila berupa kipas ruang/standing fan. Putaran wajib berpusat tepat pada _hub_ via `spin(j, at, period, {dir})` dengan aliran udara/partikel **searah sumbu hembusan kipas**.
2. **Pepohonan & Dedaunan:** Wajib memiliki pangkal batang menapak tanah + bayangan jatuh searah cahaya, batang menirus 2-tone, cabang penyangga, dan tajuk asimetris berlapis (**dilarang** 3 lingkaran primitif polos). Gerak angin wajib hierarkis dan searah vektor angin: batang bawah nyaris kaku (`≤ 0,8°`), cabang/tajuk utama melentur sedang, lapis daun terluar berayun lebih lebar dengan jeda fase (_phase lag_).
3. **Furnitur & Bangunan Pseudo-2.5D:** Beri ketebalan nyata pada daun meja, kaki, kusen, dan lisplang + sisi samping teredup `sh(hex, 0.85)`. Pisahkan jelas **tinggi dudukan kursi (`0,27 H ≈ 92 px`)**, **tinggi total kursi dengan sandaran (`0,50 H ≈ 171 px`)**, dan **tinggi meja (`0,44 H ≈ 150 px`)**.
4. **Objek Mekanik Berengsel / Gir:** Pintu/penutup berputar dari tepi engsel (_pivot edge_) dengan penyempitan lebar perspektif; dua gir yang bertaut wajib memakai `dir` berlawanan (`1` vs `-1`) dengan kecepatan sebanding rasio gigi.

### C. Wind Direction Anchor & Konsistensi _Level of Detail_ (LOD)

- **Wind Direction Anchor:** Tetapkan satu arah angin konsisten per panggung (mis. `kiri → kanan`). Gerak awan, bias ayunan pohon dan daun FG kiri–kanan (`sway` dengan `from`/`to` searah angin), serta hanyut asap/uap (`drift` dengan `x` searah angin) wajib saling selaras — kecuali ada sumber aliran udara lokal seperti hembusan kipas.
- **Keseimbangan LOD:** Objek pada bidang kedalaman yang sama (_Hero_, _Midground_, _Background_) wajib memiliki kepadatan detail setara (jangan memadukan prop super-detail di sebelah objek utama yang terlalu primitif).
