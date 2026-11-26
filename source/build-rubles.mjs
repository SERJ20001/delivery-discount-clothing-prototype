import { buildEntry } from './build-entry.mjs';
import { readFile, writeFile, copyFile, readdir, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'rubles');
await copyFile(path.join(root, 'source/discount-model.js'), path.join(output, 'discount-model.js'));
const entryScreen = await buildEntry(root, output);
const versions = {};
let html = await readFile(path.join(root, 'source/rubles.template.html'), 'utf8');
html = html.replace('{{ENTRY_SCREEN}}', entryScreen);
for (const file of ['entry-screen.css', 'entry-screen.js', 'style.css', 'discount-model.js', 'catalog.js', 'motion.js', 'app.js']) {
  versions[file] = createHash('sha256').update(await readFile(path.join(output, file))).digest('hex').slice(0, 12);
  html = html.replace(`"${file}"`, `"${file}?v=${versions[file]}"`);
}
await writeFile(path.join(output, 'index.html'), html);
await writeFile(path.join(output, 'build.json'), JSON.stringify({ versions, revision: createHash('sha256').update(html).digest('hex') }, null, 2) + '\n');
const bundledAssets = {};
const mime = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
for (const relative of await readdir(path.join(output, 'assets'), { recursive: true })) {
  if (!mime[path.extname(relative)]) continue;
  const bytes = await readFile(path.join(output, 'assets', relative));
  bundledAssets[`assets/${relative.split(path.sep).join("/")}`] = `data:${mime[path.extname(relative)]};base64,${bytes.toString('base64')}`;
}
let standalone = await readFile(path.join(root, 'source/rubles.template.html'), 'utf8');
standalone = standalone.replace('{{ENTRY_SCREEN}}', entryScreen);
standalone = standalone.replace('<link rel="stylesheet" href="entry-screen.css">', `<style>${await readFile(path.join(output, 'entry-screen.css'), 'utf8')}</style>`);
standalone = standalone.replace('<link rel="stylesheet" href="style.css">', `<style>${await readFile(path.join(output, 'style.css'), 'utf8')}</style>`);
let runtime = await readFile(path.join(output, 'app.js'), 'utf8');
runtime = runtime.replace('const asset = name => `assets/current/${name}`;', "const asset = name => bundledAssets[`assets/current/${name}`];");
runtime = runtime.replaceAll("'assets/checkbox-inactive.svg'", JSON.stringify(bundledAssets['assets/checkbox-inactive.svg']));
runtime = runtime.replace('`url("assets/avito-sans-text-${name}.woff2")`', '`url("${bundledAssets[`assets/avito-sans-text-${name}.woff2`]}")`');
const scripts = [await readFile(path.join(output, 'entry-screen.js'), 'utf8'), await readFile(path.join(output, 'discount-model.js'), 'utf8'), await readFile(path.join(output, 'catalog.js'), 'utf8'), await readFile(path.join(output, 'motion.js'), 'utf8'), `const bundledAssets = ${JSON.stringify(bundledAssets)};\n${runtime}`];
standalone = standalone.replace(/<script src="[^"]+" defer><\/script>\n/g, '');
standalone = standalone.replace(/src="(assets\/[^"]+)"/g, (_, file) => `src="${bundledAssets[file]}"`);
standalone = standalone.replace(/url\((['"]?)(?:\.\/)?(assets\/[^)'"]+)\1\)/g, (_, quote, file) => `url("${bundledAssets[file]}")`);
standalone = standalone.replace('</body>', `<script>${scripts.join('\n')}</script>\n</body>`);
await mkdir(path.join(root, 'exports'), { recursive: true });
await writeFile(path.join(root, 'exports/delivery-discount-rubles.html'), standalone);
console.log(JSON.stringify(versions));
