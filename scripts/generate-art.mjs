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
  // --- Cloudflare Workers AI ---
  'flux-2-dev': {
    provider: 'cloudflare',
    id: '@cf/black-forest-labs/flux-2-dev',
    mode: 'multipart',
    defaultSteps: 25,
  },
  'flux-2-klein-9b': {
    provider: 'cloudflare',
    id: '@cf/black-forest-labs/flux-2-klein-9b',
    mode: 'multipart',
    defaultSteps: 4,
  },
  'flux-2-klein-4b': {
    provider: 'cloudflare',
    id: '@cf/black-forest-labs/flux-2-klein-4b',
    mode: 'multipart',
    defaultSteps: 4,
  },
  'flux-1-schnell': {
    provider: 'cloudflare',
    id: '@cf/black-forest-labs/flux-1-schnell',
    mode: 'json',
    defaultSteps: 8,
  },
  'lucid-origin': {
    provider: 'cloudflare',
    id: '@cf/leonardo/lucid-origin',
    mode: 'json',
    defaultSteps: 25,
  },
  'phoenix-1.0': {
    provider: 'cloudflare',
    id: '@cf/leonardo/phoenix-1.0',
    mode: 'json',
    defaultSteps: 25,
  },
  // --- NVIDIA NIM ---
  'nv-flux-3-klein': {
    provider: 'nvidia',
    id: 'black-forest-labs/flux-3-image-klein',
    defaultSteps: 4,
    defaultCfg: 0,
  },
  'nv-flux-2-klein-4b': {
    provider: 'nvidia',
    id: 'black-forest-labs/flux.2-klein-4b',
    defaultSteps: 4,
    defaultCfg: 0,
  },
  // --- AI Horde (async community queue) ---
  'horde-zavy': {
    provider: 'horde',
    id: 'ZavyChromaXL',
    defaultSteps: 28,
    defaultCfg: 5.5,
  },
  'horde-juggernaut': {
    provider: 'horde',
    id: 'Juggernaut XL',
    defaultSteps: 28,
    defaultCfg: 5.5,
  },
  'horde-albedo': {
    provider: 'horde',
    id: 'AlbedoBase XL 3.1',
    defaultSteps: 28,
    defaultCfg: 5.5,
  },
  'horde-icbinp-xl': {
    provider: 'horde',
    id: 'ICBINP XL',
    defaultSteps: 28,
    defaultCfg: 5.5,
  },
  'horde-analog': {
    provider: 'horde',
    id: 'Analog Madness',
    defaultSteps: 28,
    defaultCfg: 6.5,
  },
  'horde-flux-schnell': {
    provider: 'horde',
    id: 'Flux.1-Schnell fp8 (Compact)',
    defaultSteps: 4,
    defaultCfg: 1.0,
  },
  'horde-qwen-image': {
    provider: 'horde',
    id: 'Qwen-Image_fp8',
    defaultSteps: 25,
    defaultCfg: 4.0,
  },
};

loadEnv();
const args = parseArgs(process.argv.slice(2));
const modelKey = args.model || 'flux-2-klein-9b';
const model = MODELS[modelKey];
if (!model) {
  console.error(`Неизвестная модель: ${modelKey}. Доступны: ${Object.keys(MODELS).join(', ')}`);
  process.exit(1);
}

const prompt = args.prompt;
const outFile = args.out;
if (!prompt || !outFile) {
  console.error('Использование: node scripts/generate-art.mjs --model nv-flux-3-klein|nv-flux-2-klein-4b|flux-2-klein-9b --prompt "..." --out path.jpg [--width 1280] [--height 720] [--steps 4] [--cfg 0] [--seed 42] [--ref path.jpg] [--optimize place|portrait]');
  process.exit(1);
}

const width = Number(args.width || 1280);
const height = Number(args.height || 720);
const steps = Number(args.steps || model.defaultSteps);

async function callCloudflare() {
  const accountId = process.env.CF_ACCOUNT_ID;
  const apiToken = process.env.CF_API_TOKEN;
  if (!accountId || !apiToken) {
    console.error('Ошибка: нужны CF_ACCOUNT_ID и CF_API_TOKEN в .env');
    process.exit(1);
  }
  const url = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model.id}`;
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

  if (contentType.includes('application/json')) {
    const json = await res.json();
    const b64 = json?.result?.image;
    if (!b64) {
      console.error('Ответ без result.image:', JSON.stringify(json).slice(0, 600));
      process.exit(1);
    }
    return Buffer.from(b64, 'base64');
  }
  return Buffer.from(await res.arrayBuffer());
}

async function callNvidia() {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    console.error('Ошибка: нужен NVIDIA_API_KEY в .env');
    process.exit(1);
  }
  const url = `https://ai.api.nvidia.com/v1/genai/${model.id}`;
  const payload = {
    prompt: model.id.includes('flux.2-klein-4b') ? prompt.slice(0, 800) : prompt,
    width,
    height,
    steps,
  };
  if (model.defaultCfg > 0 && args.cfg !== undefined) {
    payload.cfg_scale = Number(args.cfg);
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const txt = await res.text();
    console.error(`HTTP ${res.status} (${model.id}): ${txt}`);
    process.exit(1);
  }

  const json = await res.json();
  const artifact = json?.artifacts?.[0];
  if (artifact?.finishReason === 'CONTENT_FILTERED') {
    console.error(`NVIDIA [${model.id}] вернул CONTENT_FILTERED (проверь лимиты/соглашение модели или попробуй Cloudflare Workers AI)`);
    process.exit(1);
  }
  const b64 = artifact?.base64 || json?.image;
  if (!b64) {
    console.error('Ответ NVIDIA без artifacts[0].base64:', JSON.stringify(json).slice(0, 600));
    process.exit(1);
  }
  return Buffer.from(b64, 'base64');
}

async function callHorde() {
  const apiKey = process.env.AI_HORDE_API_KEY;
  if (!apiKey) {
    console.error('Ошибка: нужен AI_HORDE_API_KEY в .env');
    process.exit(1);
  }
  const headers = {
    apikey: apiKey,
    'Content-Type': 'application/json',
    'Client-Agent': 'StoryVault:2.5:local',
  };
  // AI Horde requires width/height multiples of 64
  const hw = Math.round(width / 64) * 64;
  const hh = Math.round(height / 64) * 64;
  const payload = {
    prompt,
    params: {
      sampler_name: model.id.includes('Flux') ? 'k_euler' : 'k_dpmpp_2m',
      cfg_scale: Number(args.cfg ?? model.defaultCfg),
      width: hw,
      height: hh,
      steps,
      karras: !model.id.includes('Flux'),
      n: 1,
    },
    nsfw: false,
    censor_nsfw: true,
    trusted_workers: false,
    slow_workers: true,
    r2: true,
    models: [args['horde-model'] || model.id],
  };
  if (args.seed !== undefined) payload.params.seed = String(args.seed);

  const submitRes = await fetch('https://aihorde.net/api/v2/generate/async', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  if (!submitRes.ok) {
    console.error(`HTTP ${submitRes.status} (AI Horde submit): ${await submitRes.text()}`);
    process.exit(1);
  }
  const { id, kudos } = await submitRes.json();
  console.log(`AI Horde job ${id} queued (${payload.models[0]}, ${hw}x${hh}, steps=${steps}, est kudos=${kudos})`);

  const maxWaitMs = Number(args.timeout || 240) * 1000;
  const started = Date.now();
  while (Date.now() - started < maxWaitMs) {
    await new Promise((r) => setTimeout(r, 4000));
    const chkRes = await fetch(`https://aihorde.net/api/v2/generate/check/${id}`, { headers });
    if (!chkRes.ok) continue;
    const chk = await chkRes.json();
    if (chk.faulted) {
      console.error(`AI Horde job ${id} faulted.`);
      process.exit(1);
    }
    if (chk.done) {
      const stRes = await fetch(`https://aihorde.net/api/v2/generate/status/${id}`, { headers });
      const st = await stRes.json();
      const gen = st?.generations?.[0];
      if (!gen?.img) {
        console.error('AI Horde вернул done без img:', JSON.stringify(st).slice(0, 400));
        process.exit(1);
      }
      if (gen.img.startsWith('http')) {
        const imgRes = await fetch(gen.img);
        return Buffer.from(await imgRes.arrayBuffer());
      }
      return Buffer.from(gen.img, 'base64');
    }
    console.log(`  ...queue_pos=${chk.queue_position ?? '?'} wait=${chk.wait_time ?? '?'}s processing=${chk.processing ?? 0}`);
  }
  console.error(`AI Horde job ${id} timed out after ${maxWaitMs / 1000}s`);
  process.exit(1);
}

async function run() {
  const imgBuffer =
    model.provider === 'nvidia'
      ? await callNvidia()
      : model.provider === 'horde'
        ? await callHorde()
        : await callCloudflare();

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

  console.log(`OK [${model.provider}/${modelKey}] -> ${outFile} (${(fs.statSync(outFile).size / 1024).toFixed(1)} KB)`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
