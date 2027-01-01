import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Compiler, CompilerOptions } from 'inkjs/full';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const BOOKS = [
  {
    id: 'ashes-of-inferno',
    storyDir: path.join(rootDir, 'story'),
    entry: 'main.ink',
    outFile: path.join(rootDir, 'src', 'story', 'compiled.json'),
  },
  {
    id: 'seventh-octave',
    storyDir: path.join(rootDir, 'story', 'books', 'seventh-octave'),
    entry: 'main.ink',
    outFile: path.join(rootDir, 'src', 'story', 'books', 'seventh_octave', 'compiled.json'),
  },
  {
    id: 'first-descent',
    storyDir: path.join(rootDir, 'story', 'books', 'first-descent'),
    entry: 'main.ink',
    outFile: path.join(rootDir, 'src', 'story', 'books', 'first_descent', 'compiled.json'),
  },
  {
    id: 'mezh-navi',
    storyDir: path.join(rootDir, 'story', 'books', 'mezh-navi'),
    entry: 'main.ink',
    outFile: path.join(rootDir, 'src', 'story', 'books', 'mezh_navi', 'compiled.json'),
  },
  {
    id: 'right-to-sign',
    storyDir: path.join(rootDir, 'story', 'books', 'right-to-sign'),
    entry: 'main.ink',
    outFile: path.join(rootDir, 'src', 'story', 'books', 'right_to_sign', 'compiled.json'),
  },
];

function compileBook(book) {
  const entryPath = path.join(book.storyDir, book.entry);
  if (!fs.existsSync(entryPath)) {
    console.warn(`[Ink] Пропущено (${book.id}): нет файла ${path.relative(rootDir, entryPath)}`);
    return;
  }

  const fileHandler = {
    ResolveInkFilename: (filename) => {
      const clean = filename.replace(/\\/g, '/');
      return path.resolve(book.storyDir, clean);
    },
    LoadInkFileContents: (filename) => {
      const resolved = path.isAbsolute(filename)
        ? filename
        : path.resolve(book.storyDir, filename);
      return fs.readFileSync(resolved, 'utf8').replace(/^\uFEFF/, '');
    },
  };

  const errors = [];
  const warnings = [];

  const source = fs.readFileSync(entryPath, 'utf8').replace(/^\uFEFF/, '');
  const options = new CompilerOptions(
    book.entry,
    [],
    false,
    (message, errorType) => {
      if (errorType === 2) errors.push(message);
      else if (errorType === 1) warnings.push(message);
    },
    fileHandler
  );

  const compiler = new Compiler(source, options);
  const compiledStory = compiler.Compile();

  if (warnings.length > 0) {
    console.warn(`[Ink:${book.id}] Предупреждения:`);
    for (const w of warnings) console.warn('  •', w);
  }

  if (errors.length > 0 || !compiledStory) {
    console.error(`[Ink:${book.id}] Ошибки компиляции:`);
    for (const e of errors) console.error('  ✗', e);
    process.exit(1);
  }

  fs.mkdirSync(path.dirname(book.outFile), { recursive: true });
  const json = compiledStory.ToJson();
  fs.writeFileSync(book.outFile, json, 'utf8');
  console.log(
    `[Ink:${book.id}] Успешно скомпилировано: ${path.relative(rootDir, book.outFile)} (${(Buffer.byteLength(json, 'utf8') / 1024).toFixed(1)} KB)`
  );
}

for (const book of BOOKS) {
  compileBook(book);
}
