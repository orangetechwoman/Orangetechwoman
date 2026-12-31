// Makes the small, fast copies of the site's CSS and JS that visitors download: assets/m/<name>.<fingerprint>.css|js. Run after changing a file in assets/: node _build/min.mjs && node _build/build.mjs
// The fingerprint changes whenever the file does, so browsers can keep each copy for a year (netlify.toml). build.mjs links a copy only while it matches its source; otherwise it links the source itself.
// Needs esbuild (NODE_PATH=/home/claude/node_modules). The copies are committed, so Netlify doesn't need it. Copies from the last few versions stay for people who still have an old page open.
import { createRequire } from 'node:module'; import { createHash } from 'node:crypto'; import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync } from 'node:fs'; import { join, dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
const req = createRequire(process.env.NODE_PATH ? process.env.NODE_PATH.split(':')[0] + '/x.js' : import.meta.url), es = req('esbuild'), A = join(dirname(fileURLToPath(import.meta.url)), '../assets'), M = join(A, 'm'), LIST = join(dirname(fileURLToPath(import.meta.url)), 'min.json'), KEEP = 4;
const sha = (s) => createHash('sha256').update(s).digest('hex'), old = existsSync(LIST) ? JSON.parse(readFileSync(LIST)) : { files: {}, past: [] }, files = {}; mkdirSync(M, { recursive: true });
const names = readdirSync(A).filter((f) => /\.(css|js)$/.test(f) && !f.startsWith('three-')), src = Object.fromEntries(names.map((f) => [f, readFileSync(join(A, f), 'utf8')]));
const uses = (f) => (f.endsWith('.js') ? [...src[f].matchAll(/import\(\s*['"]\.\/([\w-]+\.js)['"]\s*\)/g)].map((m) => m[1]) : []);
const done = (f) => {
  if (files[f]) return files[f].out; let t = src[f]; const kids = uses(f); kids.forEach(done);
  if (f.endsWith('.css')) t = t.replace(/url\((?!['"]?(?:data:|https?:|\/|#))(['"]?)/g, 'url($1../');
  else { kids.forEach((k) => { t = t.replaceAll(`./${k}`, `./${files[k].out}`); }); t = t.replace(/(["'])\.\/(three-[\w-]+\.js)\1/g, '$1../$2$1').replaceAll('import.meta.url', "new URL('../', import.meta.url)"); }
  const code = es.transformSync(t, { loader: f.endsWith('.css') ? 'css' : 'js', minify: true, legalComments: 'none', target: f.endsWith('.css') ? undefined : 'es2020', charset: 'utf8' }).code, out = f.replace(/\.(css|js)$/, `.${sha(code).slice(0, 8)}.$1`);
  writeFileSync(join(M, out), code); files[f] = { out, src: sha([f, ...kids].map((k) => src[k]).join('\0')), kids }; return out;
};
names.forEach(done); const now = Object.values(files).map((x) => x.out), past = [now, ...old.past.filter((x) => x.join() !== now.join())].slice(0, KEEP), live = new Set(past.flat());
readdirSync(M).forEach((f) => { if (!live.has(f)) rmSync(join(M, f)); });
writeFileSync(LIST, JSON.stringify({ files, past }, null, 1)); console.log(names.map((f) => `${f} ${(src[f].length / 1024).toFixed(0)}->${(readFileSync(join(M, files[f].out)).length / 1024).toFixed(0)}`).join('  '));
