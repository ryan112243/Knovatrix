import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const service = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const practice = path.join(path.dirname(service), 'practice-site');
const stage = path.join(service, '.migration', 'practice');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const sourceFiles = ['app.js', 'index.html', 'data/questions.json'];
const original = Object.fromEntries(await Promise.all(sourceFiles.map(async file =>
  [file, await readFile(path.join(practice, file))])));
const questions = JSON.parse(original['data/questions.json'].toString('utf8'));
if (!Array.isArray(questions) || !questions.length) throw new Error('Invalid question bank');

function replaceOnce(source, before, after) {
  const index = source.indexOf(before);
  if (index < 0 || source.indexOf(before, index + before.length) >= 0) {
    throw new Error('Expected one app anchor: ' + before.slice(0, 70));
  }
  return source.slice(0, index) + after + source.slice(index + before.length);
}
const groups = new Map();
const ids = new Set();
const images = new Set();
for (const question of questions) {
  if (typeof question.id !== 'string' || ids.has(question.id)) throw new Error('Duplicate or invalid question ID');
  ids.add(question.id);
  const key = JSON.stringify([question.level, question.subject]);
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(question);
  if (question.image) {
    if (!/^(?:assets\/cap\/\d{3}\/q\d{2,3}|assets\/exam\/(?:cap|gsat|ast)\/\d{2,3}\/[a-z0-9-]+)\.(png|jpe?g|webp)$/i.test(question.image)) {
      throw new Error('Unexpected image path');
    }
    images.add(question.image);
  }
}
await mkdir(path.join(stage, 'chunks'), { recursive: true });
await mkdir(path.join(stage, 'public', 'data'), { recursive: true });
const index = [];
const chunks = [];
async function writeChunk(batch) {
  const bytes = JSON.stringify(batch);
  const hash = sha(bytes);
  chunks.push({ hash, file: 'chunks/' + hash + '.json', size: Buffer.byteLength(bytes) });
  for (const q of batch) {
    const options = Array.isArray(q.options) ? q.options.filter(x => String(x ?? '').trim()) : [];
    index.push({
      id: q.id, level: q.level, subject: q.subject, deck: q.deck, skill: q.skill,
      source: q.source, collection: q.collection, type: options.length >= 4 ? 'mcq' : 'short',
      _protectedChunk: hash,
    });
  }
  await writeFile(path.join(stage, 'chunks', hash + '.json'), bytes);
}
for (const group of groups.values()) {
  let batch = [], size = 2;
  for (const question of group) {
    const bytes = Buffer.byteLength(JSON.stringify(question)) + 1;
    if (bytes > 4 * 1024 * 1024) throw new Error('Question exceeds chunk size');
    if (batch.length && size + bytes > 4 * 1024 * 1024) {
      await writeChunk(batch); batch = []; size = 2;
    }
    batch.push(question); size += bytes;
  }
  if (batch.length) await writeChunk(batch);
}
const imagePlan = [];
for (const image of images) {
  const bytes = await readFile(path.join(practice, image));
  if (!bytes.length || bytes.length > 20 * 1024 * 1024) throw new Error('Image exceeds upload limit: ' + image);
  imagePlan.push({ path: image, hash: sha(bytes), size: bytes.length });
}

let app = original['app.js'].toString('utf8');
app = replaceOnce(app, 'type: options.length >= 4 ? "mcq" : "short"',
  'type: question.type || (options.length >= 4 ? "mcq" : "short")');
const sessionHooks = [
  'async function hydrateQuestions(questions) {',
  '  const full = await window.KnovatrixPracticeAccess.getQuestions(questions);',
  '  const byId = new Map(full.map(q => [q.id, normalizeQuestion(q)]));',
  '  state.questions = state.questions.map(q => byId.get(q.id) || q);',
  '  return questions.map(q => byId.get(q.id) || q);',
  '}',
  'async function beginSession(questions, label) {',
  '  const selected = shuffle(questions).slice(0, Math.min(state.setup.size, questions.length));',
  '  if (!selected.length) return;',
  '  try { beginLoadedSession(await hydrateQuestions(selected), label); }',
  '  catch (error) { if (!error.cancelled) window.alert(error.message); }',
  '}',
  'function protectedSessionPrompt(renderAgain) {',
  '  mount(globalNav() + \'<section class="empty-state large"><b>繼續受保護的練習</b><p>輸入閱覽碼以載入作答內容。</p><button class="button" id="resume-protected">載入練習</button></section>\');',
  '  root.querySelector("#resume-protected").onclick = async () => {',
  '    try { state.session = await hydrateQuestions(state.session); renderAgain(); }',
  '    catch (error) { if (!error.cancelled) window.alert(error.message); }',
  '  };',
  '}',
  'function beginLoadedSession(questions, label) {',
].join('\n');
app = replaceOnce(app, 'function beginSession(questions, label) {', sessionHooks);
for (const name of ['renderQuiz', 'renderResult']) {
  app = replaceOnce(app, 'function ' + name + '() {',
    'function ' + name + '() {\n  if (state.session.some(q => q._protectedChunk)) return protectedSessionPrompt(' + name + ');');
}
app = replaceOnce(app, 'root.innerHTML = html;',
  'root.innerHTML = html;\n  window.KnovatrixPracticeAccess?.hydrateImages(root);');
const imageHook = [
  'const questionImage = question => {',
  '  if (question.image && window.KnovatrixPracticeAccess?.hasImage(question.image)) {',
  '    return \'<figure class="question-image"><img data-protected-image="\' + esc(question.image) + \'" alt="題目附圖" loading="lazy"></figure>\';',
  '  }',
].join('\n');
app = replaceOnce(app, 'const questionImage = question => {', imageHook);
app = app.replaceAll('formatMath(question.prompt)}</b></div><button class="text-button" data-remove-wrong',
  'formatMath(question.prompt || "受保護題目")}</b></div><button class="text-button" data-remove-wrong');
app = app.replaceAll('question.deck} ' + '$' + '{question.prompt}', 'question.deck} ' + '$' + '{question.prompt || ""}');
app = replaceOnce(app, 'fetch("data/questions.json?v=practice-20260814-1", { cache: "no-store" })',
  'fetch("data/questions.json?v=protected-1", { cache: "no-store" })');
let html = original['index.html'].toString('utf8');
html = replaceOnce(html, '<script defer src="app.js?v=practice-20260814-1"></script>',
  '<script defer src="protected-practice-manifest.js"></script>\n  <script defer src="protected-practice.js"></script>\n  <script defer src="app.js?v=protected-1"></script>');
html = replaceOnce(html, '</head>', '  <link rel="stylesheet" href="protected-practice.css">\n</head>');
await writeFile(path.join(stage, 'public', 'app.js'), app);
await writeFile(path.join(stage, 'public', 'index.html'), html);
await writeFile(path.join(stage, 'public', 'data', 'questions.json'), JSON.stringify(index));
await writeFile(path.join(stage, 'plan.json'), JSON.stringify({
  sourceHashes: Object.fromEntries(Object.entries(original).map(([file, bytes]) => [file, sha(bytes)])),
  chunks, images: imagePlan,
}, null, 2));
console.log('Prepared ' + index.length + ' public index entries, ' + chunks.length +
  ' private chunks and ' + imagePlan.length + ' private images. No uploads or source changes.');
