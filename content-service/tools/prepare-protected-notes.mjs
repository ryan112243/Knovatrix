import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const service = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.dirname(service);
const stage = path.join(service, '.migration');
const sha = value => createHash('sha256').update(value).digest('hex');
const sources = {
  'curriculum-data.js': [
    'elementaryMathNotes', 'elementaryScienceNotes', 'elementaryExhibitionNotes',
    'juniorMathNotes', 'juniorBiologyNotes', 'juniorPhysicsChemistryNotes',
    'juniorEarthScienceNotes', 'seniorGiftedMathAdvancedNotes',
    'seniorGiftedScienceAdvancedNotes', 'seniorGeneralNotes',
    'juniorGiftedMathNotes', 'juniorGiftedScienceNotes',
  ],
  'science-class-lab-notes.js': ['juniorGiftedLabNotes'],
};
const groups = [
  ['elementary-gifted', '數學', 'elementaryMathNotes'],
  ['elementary-gifted', '自然科學', 'elementaryScienceNotes'],
  ['elementary-gifted', '小學科展與生活探究', 'elementaryExhibitionNotes'],
  ['junior', '數學', 'juniorMathNotes'],
  ['junior', '生物', 'juniorBiologyNotes'],
  ['junior', '理化', 'juniorPhysicsChemistryNotes'],
  ['junior', '地球科學', 'juniorEarthScienceNotes'],
  ['junior-gifted', '資優數學主題', 'juniorGiftedMathNotes'],
  ['junior-gifted', '資優自然主題', 'juniorGiftedScienceNotes'],
  ['junior-gifted', '科學班實驗實作', 'juniorGiftedLabNotes'],
  ['senior-gifted', '高中數學競賽高階理論', 'seniorGiftedMathAdvancedNotes'],
  ['senior-gifted', '高中自然科學高階特訓', 'seniorGiftedScienceAdvancedNotes'],
];
const original = {};
const context = vm.createContext({ window: {} });
for (const file of Object.keys(sources)) {
  original[file] = await readFile(path.join(root, file), 'utf8');
  vm.runInContext(original[file], context, { filename: file, timeout: 5000 });
}
const window = context.window;
const entries = {};
const payloads = new Map();
function add(level, subject, topic, notes) {
  if (!Array.isArray(notes) || !notes.every(item => typeof item === 'string')) {
    throw new Error('Unexpected note format: ' + [level, subject, topic].join(' / '));
  }
  const payload = JSON.stringify(notes);
  const hash = sha(payload);
  payloads.set(hash, payload);
  entries[JSON.stringify([level, subject, topic])] = hash;
}
for (const [level, subject, name] of groups) {
  if (!window[name]) throw new Error('Missing notes: ' + name);
  for (const [topic, notes] of Object.entries(window[name])) add(level, subject, topic, notes);
}
for (const [subject, topics] of Object.entries(window.seniorGeneralNotes || {})) {
  for (const [topic, notes] of Object.entries(topics)) add('senior', subject, topic, notes);
}
if (!Object.keys(entries).length) throw new Error('No notes found');

function emptyShape(value) {
  if (Array.isArray(value)) return null;
  if (!value || typeof value !== 'object') throw new Error('Unexpected note structure');
  return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, emptyShape(child)]));
}
function stripAssignment(source, name) {
  const start = new RegExp('^window\\.' + name + '\\s*=\\s*', 'm');
  const match = start.exec(source);
  if (!match || start.test(source.slice(match.index + match[0].length))) {
    throw new Error('Missing or duplicate assignment: ' + name);
  }
  const valueStart = match.index + match[0].length;
  let end;
  if (source[valueStart] === '{') {
    const closing = /^};[ \t]*\r?$/m.exec(source.slice(valueStart));
    if (!closing) throw new Error('Missing closing line: ' + name);
    end = valueStart + closing.index + closing[0].length;
  } else {
    const newline = source.indexOf('\n', valueStart);
    if (newline < 0) throw new Error('Missing line ending: ' + name);
    end = newline;
  }
  return source.slice(0, match.index) + 'window.' + name + ' = ' +
    JSON.stringify(emptyShape(window[name])) + ';' + source.slice(end);
}
const sanitized = {};
for (const [file, names] of Object.entries(sources)) {
  let source = original[file];
  for (const name of names) source = stripAssignment(source, name);
  sanitized[file] = source;
}
// Check the public output still runs and retains the same topic keys.
const check = vm.createContext({ window: {} });
for (const [file, source] of Object.entries(sanitized)) {
  vm.runInContext(source, check, { filename: file, timeout: 5000 });
}
for (const names of Object.values(sources)) for (const name of names) {
  if (JSON.stringify(check.window[name]) !== JSON.stringify(emptyShape(window[name]))) {
    throw new Error('Public stub shape mismatch: ' + name);
  }
}
await mkdir(path.join(stage, 'notes'), { recursive: true });
await mkdir(path.join(stage, 'public'), { recursive: true });
for (const [hash, payload] of payloads) await writeFile(path.join(stage, 'notes', hash + '.json'), payload);
for (const [file, source] of Object.entries(sanitized)) await writeFile(path.join(stage, 'public', file), source);
await writeFile(path.join(stage, 'plan.json'), JSON.stringify({
  sourceHashes: Object.fromEntries(Object.entries(original).map(([file, source]) => [file, sha(source)])),
  entries,
  hashes: [...payloads.keys()],
}, null, 2));
console.log('Prepared ' + Object.keys(entries).length + ' topic entries, ' + payloads.size +
  ' unique payloads in the ignored .migration directory. No upload or source replacement performed.');
