// Check deployable pages and configured media, without installing dependencies.
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../site/', import.meta.url));
const errors = [];
async function exists(path, context) {
  try {
    if (!(await stat(path)).isFile()) errors.push(`${context}: not a file: ${path}`);
  } catch { errors.push(`${context}: missing ${path}`); }
}
async function walk(folder) {
  const files = [];
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const path = resolve(folder, entry.name);
    if (entry.isDirectory()) files.push(...await walk(path));
    else files.push(path);
  }
  return files;
}
const pages = (await walk(root)).filter(path => path.endsWith('.html'));
for (const path of pages) {
  const html = await readFile(path, 'utf8');
  if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) errors.push(`${path}: expected one h1`);
  if (!html.includes('name="description"')) errors.push(`${path}: missing description`);
  for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|#)/.test(value)) continue;
    if (value.startsWith('/')) errors.push(`${path}: root path breaks CSUB subfolder hosting: ${value}`);
    const target = resolve(dirname(path), decodeURIComponent(value.split(/[?#]/)[0]));
    if (!target.startsWith(resolve(root) + sep)) errors.push(`${path}: link outside site: ${value}`);
    else await exists(target, path);
  }
}
const context = { window: {} };
vm.runInNewContext(await readFile(resolve(root, 'assets/js/project-media.js'), 'utf8'), context);
let mediaCount = 0;
for (const [id, items] of Object.entries(context.window.portfolioMedia)) {
  for (const item of items) {
    if (!['image', 'video'].includes(item.type)) errors.push(`${id}: unsupported media type`);
    if (item.type === 'image' && !item.alt) errors.push(`${id}: image needs alternative text`);
    for (const source of [item.src, item.poster, ...(item.tracks || []).map(track => track.src)].filter(Boolean)) {
      if (!source.startsWith('assets/') || source.includes('..')) errors.push(`${id}: invalid media path ${source}`);
      else await exists(resolve(root, source), id);
    }
    mediaCount++;
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Checked ${pages.length} pages, all local references, and ${mediaCount} gallery entries. No missing files or root-relative paths.`);
