import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const service = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.dirname(service);
const stage = path.join(service, '.migration');
const args = process.argv.slice(2);
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const safePath = file => typeof file === 'string' && file.startsWith('files/') &&
  !file.includes('\\') && !file.split('/').some(part => !part || part === '.' || part === '..');
async function exists(file) {
  try { await readFile(file); return true; }
  catch (error) { if (error.code === 'ENOENT') return false; throw error; }
}
if (args[0] === '--restore') {
  const name = args[1];
  if (!name || !/^files-[0-9T-Z-]+$/.test(name) || args.length !== 2) throw new Error('Invalid backup name');
  const backup = path.join(stage, 'backups', name);
  const journal = JSON.parse(await readFile(path.join(backup, 'journal.json'), 'utf8'));
  for (const file of journal) {
    if (!safePath(file.path)) throw new Error('Invalid journal path');
    const stored = path.join(backup, file.path);
    if (!await exists(stored)) continue;
    if (await exists(path.join(root, file.path))) throw new Error('Restore would overwrite: ' + file.path);
    if (sha(await readFile(stored)) !== file.sha256) throw new Error('Backup checksum mismatch');
  }
  for (const file of journal) {
    const stored = path.join(backup, file.path);
    if (!await exists(stored)) continue;
    await mkdir(path.dirname(path.join(root, file.path)), { recursive: true });
    await rename(stored, path.join(root, file.path));
  }
  console.log('Restored available files from ' + name);
  process.exit(0);
}
if (args.some(arg => arg !== '--move-to-backup') || args.length > 1) throw new Error('Unknown option');
const plan = JSON.parse(await readFile(path.join(stage, 'file-plan.json'), 'utf8'));
const context = vm.createContext({ window: {} });
vm.runInContext(await readFile(path.join(root, 'protected-content-manifest.js'), 'utf8'), context, { timeout: 5000 });
const mapping = context.window.KnovatrixProtectedContent.files;
const files = plan.files.filter(file => file.approved === true);
if (!files.length) throw new Error('No approved files');
for (const file of files) {
  if (!safePath(file.path) || !/^[a-f0-9-]{36}$/.test(mapping?.[file.path] || '')) {
    throw new Error('File is not in the activated manifest: ' + file.path);
  }
  if (sha(await readFile(path.join(root, file.path))) !== file.sha256) throw new Error('File changed: ' + file.path);
}
if (!args.includes('--move-to-backup')) {
  console.log('Verified ' + files.length + ' local files. No files moved. Review links before using --move-to-backup.');
  process.exit(0);
}
const name = 'files-' + new Date().toISOString().replace(/[:.]/g, '-');
const backup = path.join(stage, 'backups', name);
await mkdir(backup, { recursive: true });
await writeFile(path.join(backup, 'journal.json'), JSON.stringify(files.map(({ path, sha256 }) => ({ path, sha256 })), null, 2));
for (const file of files) {
  const destination = path.join(backup, file.path);
  await mkdir(path.dirname(destination), { recursive: true });
  await rename(path.join(root, file.path), destination);
}
console.log('Moved ' + files.length + ' local files to backup ' + name + '. No Git changes were pushed.');
