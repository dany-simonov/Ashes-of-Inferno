import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function loadEnv() {
  const envPath = path.join(rootDir, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const key = a.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith('--')) {
      args[key] = 'true';
    } else {
      args[key] = next;
      i++;
    }
  }
  return args;
}

const MODELS = {
  'flux-2-dev': {
    id: '@cf/black-forest-labs/flux-2-dev',
    mode: 'multipart',
    defaultSteps: 25,
  },
  'flux-2-klein-9b': {
    id: '@cf/black-forest-labs/flux-2-klein-9b',
    mode: 'multipart',
    defaultSteps: 4,
  },
  'flux-2-klein-4b': {
    id: '@cf/black-forest-labs/flux-2-klein-4b',
    mode: 'multipart',
    defaultSteps: 4,
  },
  'flux-1-schnell': {
    id: '@cf/black-forest-labs/flux-1-schnell',
    mode: 'json',
    defaultSteps: 8,
  },
  'lucid-origin': {
    id: '@cf/leonardo/lucid-origin',
    mode: 'json',
    defaultSteps: 25,
  },
  'phoenix-1.0': {
    id: '@cf/leonardo/phoenix-1.0',
    mode: 'json',
    defaultSteps: 25,
  },
};

loadEnv();
const args = parseArgs(process.argv.slice(2));
const accountId = process.env.CF_ACCOUNT_ID;
const apiToken = process.env.CF_API_TOKEN;

if (!accountId || !apiToken) {
  console.error('Ошибка: нужны CF_ACCOUNT_ID и CF_API_TOKEN в .env');
  process.exit(1);
}

const modelKey = args.model || 'flux-2-klein-9b';
const model = MODELS[modelKey];
if (!model) {
  console.error(`Неизвестная модель: ${modelKey}. Доступны: ${Object.keys(MODELS).join(', ')}`);
  process.exit(1);
}

const prompt = args.prompt;
const outFile = args.out;
if (!prompt || !outFile) {
  console.error('Использование: node scripts/generate-art.mjs --model flux-2-dev --prompt "..." --out path.jpg [--width 1280] [--height 720] [--steps 25] [--seed 42] [--ref path.jpg] [--optimize place|portrait]');
  process.exit(1);
}

const width = Number(args.width || 1280);
const height = Number(args.height || 720);
const steps = Number(args.steps || model.defaultSteps);
const url = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model.id}`;

async function run() {
  let res;
  if (model.mode === 'multipart') {
    const form = new FormData();
    form.append('prompt', prompt);
    form.append('width', String(width));
    form.append('height', String(height));
    form.append('steps', String(steps));
    if (args.seed !== undefined) form.append('seed', String(args.seed));
    if (args.ref) {
      const refBuf = fs.readFileSync(args.ref);
      const mime = args.ref.endsWith('.png') ? 'image/png' : 'image/jpeg';
      form.append('input_image_0', new Blob([refBuf], { type: mime }), path.basename(args.ref));
    }
    res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiToken}` },
      body: form,
    });
  } else {
    const payload = { prompt, width, height, steps };
    if (args.seed !== undefined) payload.seed = Number(args.seed);
    res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  }

  const contentType = res.headers.get('content-type') || '';
  if (!res.ok) {
    const txt = await res.text();
    console.error(`HTTP ${res.status} (${model.id}): ${txt}`);
    process.exit(1);
  }

  let imgBuffer;
  if (contentType.includes('application/json')) {
    const json = await res.json();
    const b64 = json?.result?.image;
    if (!b64) {
      console.error('Ответ без result.image:', JSON.stringify(json).slice(0, 600));
      process.exit(1);
    }
    imgBuffer = Buffer.from(b64, 'base64');
  } else {
    imgBuffer = Buffer.from(await res.arrayBuffer());
  }

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  if (args.optimize === 'place' || args.optimize === 'portrait') {
    const tmpFile = `${outFile}.raw.tmp`;
    fs.writeFileSync(tmpFile, imgBuffer);
    const scale = args.optimize === 'place' ? 'scale=1280:-2' : 'scale=640:-2';
    const ff = spawnSync('ffmpeg', ['-y', '-i', tmpFile, '-vf', scale, '-q:v', '4', outFile], {
      stdio: 'inherit',
    });
    fs.rmSync(tmpFile, { force: true });
    if (ff.status !== 0) process.exit(ff.status || 1);
  } else {
    fs.writeFileSync(outFile, imgBuffer);
  }

  console.log(`OK [${modelKey}] -> ${outFile} (${(fs.statSync(outFile).size / 1024).toFixed(1)} KB)`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
