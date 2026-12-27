// 生成离线回退数据（file:// 直接打开时供 notes.js / note.js 使用）。
// 部署到 GitHub / Cloudflare 后，页面优先实时读取 notes/index.json 与各笔记目录下的文件。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const notesDir = path.join(root, 'notes');
const manifestPath = path.join(notesDir, 'index.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const notes = {};
for (const entry of manifest.notes || []) {
  const dir = path.join(notesDir, entry.slug);
  const out = { intro: null, md: null };
  const introPath = path.join(dir, 'intro.json');
  if (fs.existsSync(introPath)) {
    try { out.intro = JSON.parse(fs.readFileSync(introPath, 'utf8')); } catch { out.intro = null; }
  }
  const mdPath = path.join(dir, 'note.md');
  if (fs.existsSync(mdPath)) {
    try { out.md = fs.readFileSync(mdPath, 'utf8'); } catch { out.md = null; }
  }
  notes[entry.slug] = out;
}

const payload = { manifest, notes };
const json = JSON.stringify(payload).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const target = path.join(root, 'assets', 'js', 'data-fallback.js');
fs.writeFileSync(target, '/* 由 scripts/build_fallback.mjs 生成，供本地 file:// 预览回退使用 */\nwindow.PS_FALLBACK = ' + json + ';\n', 'utf8');
console.log('fallback written:', target, (fs.statSync(target).size / 1024).toFixed(1) + ' KB');
