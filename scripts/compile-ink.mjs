import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Compiler, CompilerOptions } from 'inkjs/full';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const storyDir = path.join(rootDir, 'story');
const entryFile = path.join(storyDir, 'main.ink');
const outDir = path.join(rootDir, 'src', 'story');
const outFile = path.join(outDir, 'compiled.json');

const fileHandler = {
  ResolveInkFilename: (filename) => {
    const clean = filename.replace(/\\/g, '/');
    return path.resolve(storyDir, clean);
  },
  LoadInkFileContents: (filename) => {
    const resolved = path.isAbsolute(filename)
      ? filename
      : path.resolve(storyDir, filename);
    return fs.readFileSync(resolved, 'utf8').replace(/^\uFEFF/, '');
  },
};

const errors = [];
const warnings = [];

const source = fs.readFileSync(entryFile, 'utf8').replace(/^\uFEFF/, '');
const options = new CompilerOptions(
  'main.ink',
  [],
  false,
  (message, errorType) => {
    if (errorType === 2) {
      errors.push(message);
    } else if (errorType === 1) {
      warnings.push(message);
    }
  },
  fileHandler
);

const compiler = new Compiler(source, options);
const compiledStory = compiler.Compile();

if (warnings.length > 0) {
  console.warn('[Ink] Предупреждения:');
  for (const w of warnings) console.warn('  •', w);
}

if (errors.length > 0 || !compiledStory) {
  console.error('[Ink] Ошибки компиляции:');
  for (const e of errors) console.error('  ✗', e);
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
const json = compiledStory.ToJson();
fs.writeFileSync(outFile, json, 'utf8');
console.log(`[Ink] Успешно скомпилировано: ${path.relative(rootDir, outFile)} (${(Buffer.byteLength(json, 'utf8') / 1024).toFixed(1)} KB)`);
