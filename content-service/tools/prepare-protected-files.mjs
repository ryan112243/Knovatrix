import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { mkdir, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const service = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.dirname(service);
const stage = path.join(service, '.migration');
const extensions = new Set(['.pdf', '.docx', '.odt', '.pptx', '.xlsx']);
const files = [];
async function hashFile(file) {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  return hash.digest('hex');
}
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) { await walk(full); continue; }
    if (!entry.isFile() || !extensions.has(path.extname(entry.name).toLowerCase())) continue;
    const relative = path.relative(root, full).split(path.sep).join('/');
    const size = (await stat(full)).size;
    const category = /詳解|解答|答案|solution/i.test(relative) ? '詳解' :
      /重點|公式表|筆記|notes/i.test(relative) ? '學習重點' :
      /試題|題目|考古|exam|question/i.test(relative) ? '題目' : '其他';
    files.push({ path: relative, size, sha256: await hashFile(full), category,
      approved: false, uploadable: size > 0 && size <= 20 * 1024 * 1024 });
  }
}
await walk(path.join(root, 'files'));
files.sort((a, b) => a.path.localeCompare(b.path, 'zh-Hant'));
await mkdir(stage, { recursive: true });
const output = path.join(stage, 'file-plan.json');
// Preserve any existing review decisions.
await writeFile(output, JSON.stringify({ files }, null, 2), { flag: 'wx' });
console.log('Prepared ' + files.length + ' files for review. All are unapproved. No files uploaded.');
