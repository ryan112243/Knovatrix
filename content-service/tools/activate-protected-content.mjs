import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const service = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.dirname(service);
const stage = path.join(service, '.migration');
const kinds = process.argv.slice(2);
if (!kinds.length || kinds.some(x => !['--notes', '--files'].includes(x))) {
  throw new Error('Specify --notes and/or --files to replace local public assets.');
}
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const idPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const manifestPath = path.join(root, 'protected-content-manifest.js');
const context = vm.createContext({ window: {} });
vm.runInContext(await readFile(manifestPath, 'utf8'), context, { timeout: 5000 });
const manifest = JSON.parse(JSON.stringify(context.window.KnovatrixProtectedContent));
const changes = new Map();
for (const kind of new Set(kinds)) {
  const name = kind.slice(2);
  const mapping = JSON.parse(await readFile(path.join(stage, name + '-manifest.json'), 'utf8'));
  if (!Object.keys(mapping).length || !Object.values(mapping).every(id => idPattern.test(id))) {
    throw new Error('Invalid or empty verified manifest: ' + name);
  }
  if (name === 'notes') {
    const plan = JSON.parse(await readFile(path.join(stage, 'plan.json'), 'utf8'));
    if (Object.keys(mapping).length !== Object.keys(plan.entries).length ||
        !Object.keys(plan.entries).every(key => Object.hasOwn(mapping, key))) throw new Error('Incomplete notes manifest');
    for (const [file, expected] of Object.entries(plan.sourceHashes)) {
      if (!['curriculum-data.js', 'science-class-lab-notes.js'].includes(file)) throw new Error('Unexpected source file');
      if (sha(await readFile(path.join(root, file))) !== expected) throw new Error('Source changed: ' + file);
      changes.set(file, await readFile(path.join(stage, 'public', file)));
    }
  } else {
    const plan = JSON.parse(await readFile(path.join(stage, 'file-plan.json'), 'utf8'));
    const approved = plan.files.filter(file => file.approved === true);
    if (approved.length !== Object.keys(mapping).length) throw new Error('File approvals changed');
    for (const file of approved) {
      if (!Object.hasOwn(mapping, file.path) || !file.path.startsWith('files/') || file.path.includes('..')) {
        throw new Error('Unexpected file path');
      }
      if (sha(await readFile(path.join(root, file.path))) !== file.sha256) throw new Error('File changed: ' + file.path);
    }
    // Add the access handler to static archive pages with matching file links.
    const pages = ['catalog.html', 'science-class-exams.html'];
    async function collect(directory) {
      for (const entry of await readdir(path.join(root, directory), { withFileTypes: true })) {
        const relative = directory + '/' + entry.name;
        if (entry.isDirectory()) await collect(relative);
        else if (entry.isFile() && entry.name.endsWith('.html')) pages.push(relative);
      }
    }
    for (const directory of ['exam-archives', 'science-class-exams']) {
      try { await collect(directory); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    }
    for (const page of pages) {
      let html;
      try { html = await readFile(path.join(root, page), 'utf8'); }
      catch (error) { if (error.code === 'ENOENT') continue; throw error; }
      if (html.includes('protected-content.js')) continue;
      const base = new URL(page, 'https://ryan112243.github.io/Knovatrix/');
      const matches = [...html.matchAll(/\bhref\s*=\s*(["'])(.*?)\1/gi)].some(match => {
        try {
          const url = new URL(match[2].replace(/&amp;/g, '&'), base);
          if (url.origin !== base.origin || !url.pathname.startsWith('/Knovatrix/')) return false;
          return Object.hasOwn(mapping, decodeURIComponent(url.pathname.slice('/Knovatrix/'.length)));
        } catch { return false; }
      });
      if (!matches) continue;
      if (!/<\/head>/i.test(html) || !/<\/body>/i.test(html)) throw new Error('Incomplete HTML: ' + page);
      const prefix = path.posix.relative(path.posix.dirname(page), '.') || '.';
      html = html.replace(/<\/head>/i, '  <link rel="stylesheet" href="' + prefix + '/protected-content.css">\n</head>');
      const scripts = ['content-service-link.js', 'protected-content-manifest.js', 'protected-content.js']
        .map(file => '<script src="' + prefix + '/' + file + '"></script>').join('\n');
      html = html.replace(/<\/body>/i, scripts + '\n</body>');
      changes.set(page, html);
    }
  }
  manifest[name] = mapping;
}
const backup = path.join(stage, 'backups', new Date().toISOString().replace(/[:.]/g, '-'));
await mkdir(backup, { recursive: true });
for (const file of [...changes.keys(), 'protected-content-manifest.js']) {
  await mkdir(path.dirname(path.join(backup, file)), { recursive: true });
  await copyFile(path.join(root, file), path.join(backup, file), constants.COPYFILE_EXCL);
}
for (const [file, contents] of changes) await writeFile(path.join(root, file), contents);
await writeFile(manifestPath, '// Public identifiers only.\nwindow.KnovatrixProtectedContent = ' +
  JSON.stringify(manifest) + ';\n');
console.log('Local public assets updated. Originals backed up to ' + backup +
  '. Review and test before publishing. Existing file copies and Git history remain public.');
