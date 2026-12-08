# WebGL, GLSL, & Three.js Production Standards (v3.0.0)

Dokumen ini **hanya dimuat** bila proyek lolos *Tech Selection Gate* (`references/tech-selection-matrix.md`) dan benar-benar membutuhkan **geometri 3D nyata (kamera 360° / `.glb` / pencahayaan 3D)**, **shader GLSL kustom**, atau **partikel GPU skala besar**.

> **Batas Keras Pseudo-2.5D vs 3D Nyata:** Jika proyek hanya membutuhkan efek kedalaman optis pada ilustrasi, kipas, furnitur, pohon, atau bangunan bergaya explainer, **JANGAN gunakan dokumen ini** — gunakan pendekatan **pseudo-2.5D berbasis vektor 2D** di `references/explainer-core.md` dan `assets/starter-cartoon-stage.html`.

---

## 1. Kontrak Deterministik & *Seeded PRNG*

Seluruh simulasi 3D/shader wajib 100% deterministik dan dapat di-*seek* maju-mundur secara identik lewat `window.OPENER.seek(t)`:

1. **Nol Wall-Clock & Nol `Math.random()`:** Dilarang menggunakan `THREE.Clock().getDelta()`, `Date.now()`, `performance.now()`, atau `Math.random()` di jalur render/update.
2. **Parameter Waktu Tunggal `update(t)`:** Semua rotasi objek, posisi kamera, animasi keyframe, dan uniform shader `u_time` wajib diturunkan langsung dari parameter waktu `t` (detik).
3. **Seeded PRNG Wajib:** Gunakan generator acak deterministik (*mulberry32*) untuk sebaran partikel, posisi bintang, variasi ukuran, dan noise:
   ```js
   function createRng(seed = 1337) {
     let a = seed >>> 0;
     return () => {
       a = (a + 0x6D2B79F5) >>> 0;
       let t = Math.imul(a ^ (a >>> 15), 1 | a);
       t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
       return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
     };
   }
   ```

---

## 2. Standar Three.js (`r160+`) & Optimasi GPU

- **Color Management Modern:**
  ```js
  THREE.ColorManagement.enabled = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  ```
- **DPR Clamping:** Kunci pixel ratio aman: `renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))` pada mode interaktif (dan `1` pada resolusi kanvas target saat mode `?clean=1` rekam).
- **Instancing Wajib untuk Objek Berulang:** Untuk `> 20` objek dengan geometri/material sama (partikel, pepohonan, kubus grid), wajib gunakan `THREE.InstancedMesh` agar *draw call* tetap rendah.
- **Pre-Compile Shader Sebelum `ready = true`:** Panggil `renderer.compile(scene, camera)` saat inisialisasi agar tidak terjadi *stutter* kompilasi shader di tengah animasi.
- **Modular Scene Contract:** Setiap adegan diekspor sebagai modul dengan 4 metode wajib: `init(ctx)`, `update(t)`, `resize(w, h)`, dan `dispose()`.

---

## 3. Standar Shader GLSL (WebGL2 / Raw Shader)

- Pisahkan kode shader ke berkas/konstanta terstruktur (`vertexShader`, `fragmentShader`) dan selalu deklarasikan presisi eksplisit (`precision highp float;`).
- **Validasi Kompilasi Wajib (Raw WebGL):** Selalu periksa `gl.getShaderParameter(shader, gl.COMPILE_STATUS)` dan `gl.getProgramParameter(program, gl.LINK_STATUS)` — cetak `gl.getShaderInfoLog()` bila gagal; jangan biarkan layar hitam diam-diam.
- **Anti-`NaN` & Anti-Division-by-Zero:** Lindungi pembagian/akar di GLSL memakai `max(val, 1e-5)` dan `clamp(...)` agar tidak memunculkan piksel rusak (*NaN artifacts*).
- **Uniform Standar:** Gunakan nama uniform konsisten: `u_time` (detik deterministik), `u_resolution` (`vec2`), `u_seed` (`float`), dan `u_reducedMotion` (`float` `0.0` atau `1.0`).

---

## 4. Lifecycle, Memory Cleanup (`dispose()`), & Context Loss

Kebocoran memori GPU adalah kegagalan serius pada produksi WebGL/Three.js. Wajib terapkan pola pembersihan penuh pada `window.OPENER.dispose()`:

1. Lepas seluruh *event listener* (`resize`, `keydown`, `webglcontextlost`, `webglcontextrestored`) dan hentikan `cancelAnimationFrame` / ticker GSAP.
2. Telusuri seluruh *scene graph* (`scene.traverse(...)`) dan panggil `.dispose()` pada:
   - Setiap `BufferGeometry`
   - Setiap `Material` (termasuk array material)
   - Setiap `Texture` (`map`, `normalMap`, `roughnessMap`, `emissiveMap`, `envMap`)
   - Setiap `WebGLRenderTarget` & `EffectComposer` pass
3. Panggil `renderer.dispose()`.
4. **Tangani `webglcontextlost`:**
   ```js
   canvas.addEventListener('webglcontextlost', (e) => {
     e.preventDefault();
     // Hentikan loop render & tampilkan pesan pemulihan ramah
   });
   ```
5. **Fallback & Reduced Motion:** Jika browser tidak mendukung WebGL/WebGL2, tampilkan pesan ramah (bukan layar kosong). Pada mode web interaktif dengan `prefers-reduced-motion: reduce` (non-`?clean=1`), kurangi kecepatan orbit kamera/partikel atau tampilkan *keyframe* stabil.
