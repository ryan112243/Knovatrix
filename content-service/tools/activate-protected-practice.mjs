import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const service = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const practice = path.join(path.dirname(service), 'practice-site');
const stage = path.join(service, '.migration', 'practice');
const args = process.argv.slice(2);
if (!args.includes('--activate') || args.some(x => !['--activate', '--move-images-to-backup'].includes(x))) {
  throw new Error('Specify --activate to replace local practice assets. Optional --move-images-to-backup removes public image copies.');
}
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const plan = JSON.parse(await readFile(path.join(stage, 'plan.json'), 'utf8'));
const manifest = JSON.parse(await readFile(path.join(service, '.migration', 'practice-manifest.json'), 'utf8'));
const validId = id => typeof id === 'string' &&
  /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(id);
for (const chunk of plan.chunks) if (!validId(manifest.chunks?.[chunk.hash])) throw new Error('Incomplete chunk manifest');
for (const image of plan.images) if (!validId(manifest.images?.[image.path])) throw new Error('Incomplete image manifest');
for (const [file, hash] of Object.entries(plan.sourceHashes)) {
  if (!['app.js', 'index.html', 'data/questions.json'].includes(file) ||
      sha(await readFile(path.join(practice, file))) !== hash) throw new Error('Source changed: ' + file);
}
for (const image of plan.images) {
  if (!/^assets\/[a-zA-Z0-9/.-]+$/.test(image.path) || image.path.includes('..') ||
      sha(await readFile(path.join(practice, image.path))) !== image.hash) throw new Error('Image changed: ' + image.path);
}
const backup = path.join(service, '.migration', 'backups', 'practice-' + new Date().toISOString().replace(/[:.]/g, '-'));
await mkdir(backup, { recursive: true });
const replaced = ['app.js', 'index.html', 'data/questions.json',
  'protected-practice.js', 'protected-practice.css', 'protected-practice-manifest.js'];
for (const file of replaced) {
  const destination = path.join(backup, file);
  await mkdir(path.dirname(destination), { recursive: true });
  try { await copyFile(path.join(practice, file), destination, constants.COPYFILE_EXCL); }
  catch (error) { if (error.code !== 'ENOENT' || ['app.js', 'index.html', 'data/questions.json'].includes(file)) throw error; }
}
for (const file of ['app.js', 'index.html', 'data/questions.json']) {
  await writeFile(path.join(practice, file), await readFile(path.join(stage, 'public', file)));
}
for (const file of ['protected-practice.js', 'protected-practice.css']) {
  await copyFile(path.join(service, 'practice', file), path.join(practice, file));
}
await writeFile(path.join(practice, 'protected-practice-manifest.js'),
  '// Public identifiers only.\nwindow.KnovatrixPracticeManifest = ' + JSON.stringify(manifest) + ';\n');
if (args.includes('--move-images-to-backup')) {
  for (const image of plan.images) {
    const destination = path.join(backup, image.path);
    await mkdir(path.dirname(destination), { recursive: true });
    await rename(path.join(practice, image.path), destination);
  }
}
console.log('Local practice assets activated. Backup: ' + backup +
  '. Review other image references and Git history before publishing.');
