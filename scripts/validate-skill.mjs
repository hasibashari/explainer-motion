import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const ver = pkg.version;
const minor = 'v' + ver.split('.').slice(0, 2).join('.');

const core = [
  'SKILL.md',
  'README.md',
  'LICENSE',
  'icon.svg',
  'references/reference-index.md',
  'references/visuals-digest.md',
  'references/explainer-core.md',
  'references/tech-selection-matrix.md',
  'references/webgl-three-standards.md',
  'references/anti-ppt.md',
  'templates/production-brief.md',
  'templates/qc-audit-scorecard.md',
  'examples/good-vs-bad.md',
  'examples/before-after.md',
  'assets/starter-cartoon-stage.html',
  'assets/starter-continuous-action.html',
  'assets/starter-css-motion.html',
  'assets/starter-canvas-procedural.html',
  'scripts/validate-skill.mjs',
];

for (const f of core) {
  if (!fs.existsSync(f)) throw new Error(`Berkas inti skill hilang: ${f}`);
}

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fp = path.posix.join(dir, entry.name);
    return entry.isDirectory() ? walk(fp) : [fp];
  });

const discovered = [
  ...new Set([
    ...core,
    ...['references', 'examples', 'templates', 'assets', 'scripts'].flatMap(walk),
  ]),
].filter((f) => /\.(md|svg|html|mjs)$|^LICENSE$/.test(f));

const svgFiles = discovered.filter((x) => x.endsWith('.svg'));
const htmlFiles = [...discovered.filter((x) => x.endsWith('.html')), 'index.html'];
const mdFiles = discovered.filter((x) => x.endsWith('.md'));

// 1. Validasi integritas seluruh SVG
for (const f of svgFiles) {
  const s = fs.readFileSync(f, 'utf8').trim();
  if (!s.startsWith('<svg') || !s.endsWith('</svg>')) {
    throw new Error(`SVG tidak valid: ${f}`);
  }
  const gOpen = (s.match(/<g[\s>]/g) || []).length;
  const gClose = (s.match(/<\/g>/g) || []).length;
  if (gOpen !== gClose) {
    throw new Error(`Tag <g> tidak seimbang di ${f}: ${gOpen} vs ${gClose}`);
  }
  if (f.startsWith('references/visuals/') && /(?<!DEFAULT_)RATIO=['"]9:16['"]/.test(s)) {
    throw new Error(`Token RATIO usang (harus DEFAULT_RATIO) di: ${f}`);
  }
  if (f.startsWith('references/visuals/')) {
    const staleVer = s.match(/\bv[12]\.\d+(?:\.\d+)?\b/);
    if (staleVer) {
      throw new Error(`Label versi usang (${staleVer[0]}, seharusnya ${minor}) di: ${f}`);
    }
  }
}

// 2. Validasi seluruh berkas HTML & paritas runtime 4 starter + pencegahan kebocoran dispose()
const gsapStarters = new Set([
  'assets/starter-cartoon-stage.html',
  'assets/starter-continuous-action.html',
]);

for (const f of htmlFiles) {
  const html = fs.readFileSync(f, 'utf8');
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
    new vm.Script(m[1], { filename: f });
    if (f.startsWith('assets/') && /\b(Date\.now|performance\.now|Math\.random)\b/.test(m[1])) {
      throw new Error(`API non-deterministik ditemukan di starter: ${f}`);
    }
  }

  if (f.startsWith('assets/')) {
    if (html.includes('beatEl.innerHTML')) {
      throw new Error(`Gunakan textContent (bukan beatEl.innerHTML) di: ${f}`);
    }

    const reqTokens = [
      'window.OPENER',
      'function runAudit()',
      'function effectiveFontPx(',
      "querySelector('section')",
      'DEFAULT_RATIO',
      'const BEATS=',
      'function createRng(',
      'function dispose()',
      'prefers-reduced-motion',
      "removeEventListener('pointerup'",
    ];

    if (gsapStarters.has(f)) {
      reqTokens.push(
        'tl.time()>=DUR',
        'integrity="sha512-',
        "typeof gsap==='undefined'",
        'gsap.ticker.remove(dbgTicker)',
        'position:fixed;inset:0;width:100vw;height:100vh'
      );
    }

    for (const tok of reqTokens) {
      if (!html.includes(tok)) {
        throw new Error(`Paritas runtime starter hilang (${tok}) di: ${f}`);
      }
    }

    // Cegah kebocoran listener anonim pada window/ticker
    if (/addEventListener\(\s*['"]pointerup['"]\s*,\s*(?:\(\)|function\b)/.test(html)) {
      throw new Error(`Kebocoran listener anonim pointerup terdeteksi di: ${f}`);
    }
    if (gsapStarters.has(f) && /gsap\.ticker\.add\(\s*(?:\(\)|function\b)/.test(html)) {
      throw new Error(`Kebocoran ticker GSAP anonim terdeteksi di: ${f}`);
    }
  }
}

const stageHtml = fs.readFileSync('assets/starter-cartoon-stage.html', 'utf8');
if (!stageHtml.includes('function sit(')) {
  throw new Error('Helper sit() hilang dari starter-cartoon-stage.html');
}
if (!stageHtml.includes('perScene.forEach(')) {
  throw new Error('Audit F-03 per-panggung hilang dari starter-cartoon-stage.html');
}

const contHtml = fs.readFileSync('assets/starter-continuous-action.html', 'utf8');
if (!contHtml.includes("w.getAttribute('transform')||''")) {
  throw new Error('Guard atribut transform kosong pada wheels hilang di starter-continuous-action.html');
}

// 3. Validasi tautan lintas-berkas
for (const f of [...mdFiles, ...htmlFiles]) {
  const txt = fs.readFileSync(f, 'utf8');
  if (txt.includes('docs/gallery') || txt.includes('sample-beat-sheets.md')) {
    throw new Error(`Tautan usang ditemukan di: ${f}`);
  }
  if (/(?<!references\/)visuals\/[a-zA-Z0-9_*-]+\.svg/.test(txt)) {
    throw new Error(`Jalur visuals/*.svg tanpa awalan references/ di: ${f}`);
  }
  for (const m of txt.matchAll(/(?:references|examples|templates|assets|scripts)\/[a-zA-Z0-9_.\/-]+\.(?:md|svg|html|mjs)/g)) {
    if (!m[0].includes('*') && !fs.existsSync(m[0])) {
      throw new Error(`Referensi berkas rusak (${m[0]}) di: ${f}`);
    }
  }
}

// 4. Validasi sinkronisasi versi lintas berkas
const verChecks = [
  ['SKILL.md', `version: "${ver}"`],
  ['SKILL.md', `v${ver}`],
  ['README.md', `version-${ver}`],
  ['references/reference-index.md', `v${ver}`],
  ['references/visuals-digest.md', `v${ver}`],
  ...discovered.filter((f) => f.startsWith('assets/starter-')).map((f) => [f, `v${ver}`]),
];
for (const [f, tok] of verChecks) {
  if (!fs.readFileSync(f, 'utf8').includes(tok)) {
    throw new Error(`Versi tidak sinkron (${tok} tidak ditemukan) di: ${f}`);
  }
}

const digestTxt = fs.readFileSync('references/visuals-digest.md', 'utf8');
if (/#[0-9a-fA-F]{3,6}\b/.test(digestTxt)) {
  throw new Error('references/visuals-digest.md tidak boleh mengandung kode warna #hex (pencegahan Copy Bias)');
}

// 5. Validasi sinkronisasi kode F-01..F-10 & ambang spesifikasi
const antiTxt = fs.readFileSync('references/anti-ppt.md', 'utf8');
const rawCodes = [...antiTxt.matchAll(/\|\s*\*\*(F-\d{2})\*\*\s*\|/g)].map((m) => m[1]);
if (!rawCodes.length) throw new Error('Kode F-xx tidak ditemukan di references/anti-ppt.md');
if (new Set(rawCodes).size !== rawCodes.length) {
  throw new Error(`Kode F-xx duplikat di references/anti-ppt.md: ${rawCodes.join(',')}`);
}

const canon = [...new Set(rawCodes)].sort();
const canonSet = new Set(canon);
const canonStr = canon.join(',');

for (const f of ['SKILL.md', 'examples/good-vs-bad.md', 'templates/qc-audit-scorecard.md']) {
  const found = [...new Set(fs.readFileSync(f, 'utf8').match(/F-\d{2}/g) || [])].sort().join(',');
  if (found !== canonStr) {
    throw new Error(`Kode F-xx di ${f} (${found}) tidak cocok dengan anti-ppt.md (${canonStr})`);
  }
}
for (const f of [...mdFiles, ...htmlFiles, ...svgFiles]) {
  for (const c of new Set(fs.readFileSync(f, 'utf8').match(/F-\d{2}/g) || [])) {
    if (!canonSet.has(c)) throw new Error(`Kode F-xx tidak dikenal (${c}) di: ${f}`);
  }
}

if (!fs.readFileSync('SKILL.md', 'utf8').includes('HARD STOP GATE')) {
  throw new Error('Penanda HARD STOP GATE hilang dari SKILL.md');
}

const qcTxt = fs.readFileSync('templates/qc-audit-scorecard.md', 'utf8');
if (!qcTxt.includes('`> 20`')) {
  throw new Error('Ambang InstancedMesh di templates/qc-audit-scorecard.md harus sinkron (`> 20`) dengan webgl-three-standards.md');
}

const briefTxt = fs.readFileSync('templates/production-brief.md', 'utf8');
if (!briefTxt.includes('2,35')) {
  throw new Error('Rumus pacing VO di templates/production-brief.md harus sinkron (`2,35`) dengan explainer-core.md');
}

console.log(
  `Agent Skill Explainer Motion v${ver} tervalidasi (${discovered.length} berkas, ${svgFiles.length} SVG, ${canon.length} kode F-xx sinkron, 4 starter paritas ${minor}, cek anti-leak dispose(), & referensi 100% lolos).`
);
