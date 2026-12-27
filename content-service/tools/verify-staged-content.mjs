import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const service = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.dirname(service);
const stage = path.join(service, '.migration');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const readJson = async file => JSON.parse(await readFile(file, 'utf8'));
const notes = await readJson(path.join(stage, 'plan.json'));
for (const hash of notes.hashes) {
  const bytes = await readFile(path.join(stage, 'notes', hash + '.json'));
  const value = JSON.parse(bytes);
  if (sha(bytes) !== hash || !Array.isArray(value) || !value.every(x => typeof x === 'string')) {
    throw new Error('Invalid note payload: ' + hash);
  }
}
for (const hash of Object.values(notes.entries)) {
  if (!notes.hashes.includes(hash)) throw new Error('Missing note payload');
}
const practice = path.join(root, 'practice-site');
const practiceStage = path.join(stage, 'practice');
const plan = await readJson(path.join(practiceStage, 'plan.json'));
const original = await readJson(path.join(practice, 'data', 'questions.json'));
const originalById = new Map(original.map(q => [q.id, JSON.stringify(q)]));
const index = await readJson(path.join(practiceStage, 'public', 'data', 'questions.json'));
const indexById = new Map(index.map(q => [q.id, q]));
let count = 0;
for (const chunk of plan.chunks) {
  const bytes = await readFile(path.join(practiceStage, chunk.file));
  if (sha(bytes) !== chunk.hash) throw new Error('Chunk checksum mismatch');
  for (const question of JSON.parse(bytes)) {
    const entry = indexById.get(question.id);
    if (!entry || entry._protectedChunk !== chunk.hash ||
        JSON.stringify(question) !== originalById.get(question.id)) throw new Error('Question mismatch');
    for (const field of ['prompt', 'options', 'answer', 'explanation', 'image']) {
      if (Object.hasOwn(entry, field)) throw new Error('Private field in public index: ' + field);
    }
    count++;
  }
}
if (count !== original.length || index.length !== original.length || indexById.size !== original.length) {
  throw new Error('Question count mismatch');
}
for (const image of plan.images) {
  if (sha(await readFile(path.join(practice, image.path))) !== image.hash) throw new Error('Image checksum mismatch');
}
new vm.Script(await readFile(path.join(practiceStage, 'public', 'app.js'), 'utf8'));
for (const file of ['curriculum-data.js', 'science-class-lab-notes.js']) {
  new vm.Script(await readFile(path.join(stage, 'public', file), 'utf8'));
}
console.log('Verified ' + notes.hashes.length + ' note payloads, ' + count +
  ' questions and ' + plan.images.length + ' images. Public index contains no question bodies or answers.');
