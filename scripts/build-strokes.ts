import fs from 'node:fs';
import path from 'node:path';
import type { KanaSeed, KanjiSeed } from '../src/data/seed/schema';

interface RawKanjiVGStroke {
  id: string;
  start: { x: number; y: number };
}

export interface CompactStroke {
  order: number;
  d: string;
  start: { x: number; y: number };
}

export interface CharacterStrokeData {
  char: string;
  viewBox: string;
  strokes: CompactStroke[];
  source: 'kanjivg';
}

const KVG_DIR = path.resolve(process.cwd(), 'node_modules/@madcat/kanjivg/dist/main');
const OUT_DIR = path.resolve(process.cwd(), 'src/data/strokes');

function toHexCode(ch: string): string {
  const cp = ch.codePointAt(0);
  if (cp === undefined) throw new Error(`Invalid character: ${ch}`);
  return cp.toString(16).padStart(5, '0');
}

function toFileKey(ch: string): string {
  return [...ch].map((c) => toHexCode(c)).join('-');
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Scales & translates a KanjiVG SVG path string within the 109x109 coordinate space.
 * Supports M, m, L, l, H, h, V, v, C, c, S, s, Q, q, Z, z commands used by KanjiVG.
 */
function transformSvgPath(d: string, scale: number, tx: number, ty: number): string {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?/g);
  if (!tokens) return d;

  const out: string[] = [];
  let i = 0;
  let cmd = '';

  const readNum = () => parseFloat(tokens[i++]);

  while (i < tokens.length) {
    const tok = tokens[i];
    if (/^[a-zA-Z]$/.test(tok)) {
      cmd = tok;
      i += 1;
      if (cmd === 'z' || cmd === 'Z') {
        out.push(cmd);
        continue;
      }
      out.push(cmd);
    } else {
      // Implicit repeated command after first coordinate tuple
      if (cmd === 'M') cmd = 'L';
      else if (cmd === 'm') cmd = 'l';
    }

    switch (cmd) {
      case 'M':
      case 'L': {
        const x = readNum() * scale + tx;
        const y = readNum() * scale + ty;
        out.push(`${round2(x)},${round2(y)}`);
        break;
      }
      case 'm':
      case 'l': {
        const dx = readNum() * scale;
        const dy = readNum() * scale;
        out.push(`${round2(dx)},${round2(dy)}`);
        break;
      }
      case 'H': {
        const x = readNum() * scale + tx;
        out.push(`${round2(x)}`);
        break;
      }
      case 'h': {
        const dx = readNum() * scale;
        out.push(`${round2(dx)}`);
        break;
      }
      case 'V': {
        const y = readNum() * scale + ty;
        out.push(`${round2(y)}`);
        break;
      }
      case 'v': {
        const dy = readNum() * scale;
        out.push(`${round2(dy)}`);
        break;
      }
      case 'C': {
        const vals = [
          readNum() * scale + tx,
          readNum() * scale + ty,
          readNum() * scale + tx,
          readNum() * scale + ty,
          readNum() * scale + tx,
          readNum() * scale + ty,
        ];
        out.push(vals.map(round2).join(','));
        break;
      }
      case 'c': {
        const vals = [
          readNum() * scale,
          readNum() * scale,
          readNum() * scale,
          readNum() * scale,
          readNum() * scale,
          readNum() * scale,
        ];
        out.push(vals.map(round2).join(','));
        break;
      }
      case 'S':
      case 'Q': {
        const vals = [
          readNum() * scale + tx,
          readNum() * scale + ty,
          readNum() * scale + tx,
          readNum() * scale + ty,
        ];
        out.push(vals.map(round2).join(','));
        break;
      }
      case 's':
      case 'q': {
        const vals = [
          readNum() * scale,
          readNum() * scale,
          readNum() * scale,
          readNum() * scale,
        ];
        out.push(vals.map(round2).join(','));
        break;
      }
      default: {
        // Fallback: pass token through safely
        out.push(String(readNum()));
      }
    }
  }

  return out.join(' ');
}

function readSingleKanjiVg(ch: string): CompactStroke[] | null {
  const hex = toHexCode(ch);
  const svgPath = path.join(KVG_DIR, `${hex}.svg`);
  const jsonPath = path.join(KVG_DIR, `${hex}.json`);

  if (!fs.existsSync(svgPath) || !fs.existsSync(jsonPath)) {
    return null;
  }

  const svgText = fs.readFileSync(svgPath, 'utf-8');
  const rawStarts = JSON.parse(fs.readFileSync(jsonPath, 'utf-8')) as RawKanjiVGStroke[];

  const dMatches = [...svgText.matchAll(/<path[^>]*\bd="([^"]+)"[^>]*\/?>/g)].map((m) => m[1]);
  if (dMatches.length === 0) return null;

  return dMatches.map((d, idx) => ({
    order: idx + 1,
    d,
    start: rawStarts[idx]?.start ?? { x: 54.5, y: 54.5 },
  }));
}

function buildCharData(char: string): CharacterStrokeData | null {
  const parts = [...char];
  if (parts.length === 1) {
    const strokes = readSingleKanjiVg(parts[0]);
    if (!strokes) return null;
    return {
      char,
      viewBox: '0 0 109 109',
      strokes,
      source: 'kanjivg',
    };
  }

  if (parts.length === 2) {
    const left = readSingleKanjiVg(parts[0]);
    const right = readSingleKanjiVg(parts[1]);
    if (!left || !right) return null;

    // Compose yoon digraph cleanly inside 109x109
    const combined: CompactStroke[] = [];
    let order = 1;

    for (const s of left) {
      combined.push({
        order: order++,
        d: transformSvgPath(s.d, 0.64, 0, 18),
        start: {
          x: round2(s.start.x * 0.64),
          y: round2(s.start.y * 0.64 + 18),
        },
      });
    }

    for (const s of right) {
      combined.push({
        order: order++,
        d: transformSvgPath(s.d, 0.62, 42, 18),
        start: {
          x: round2(s.start.x * 0.62 + 42),
          y: round2(s.start.y * 0.62 + 18),
        },
      });
    }

    return {
      char,
      viewBox: '0 0 109 109',
      strokes: combined,
      source: 'kanjivg',
    };
  }

  return null;
}

function main() {
  if (!fs.existsSync(KVG_DIR)) {
    throw new Error(`Direktori KanjiVG tidak ditemukan di ${KVG_DIR}. Jalankan npm install.`);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const kanaList = JSON.parse(
    fs.readFileSync(path.resolve(process.cwd(), 'src/data/seed/kana.json'), 'utf-8'),
  ) as KanaSeed[];
  const kanjiList = JSON.parse(
    fs.readFileSync(path.resolve(process.cwd(), 'src/data/seed/kanji.n5.json'), 'utf-8'),
  ) as KanjiSeed[];

  const uniqueChars = new Set<string>([
    ...kanaList.map((k) => k.karakter),
    ...kanjiList.map((k) => k.karakter),
  ]);

  const manifest: Record<string, { fileKey: string; strokesCount: number }> = {};
  const missing: string[] = [];

  for (const ch of uniqueChars) {
    const data = buildCharData(ch);
    if (!data) {
      missing.push(ch);
      continue;
    }
    const fileKey = toFileKey(ch);
    const outPath = path.join(OUT_DIR, `${fileKey}.json`);
    fs.writeFileSync(outPath, JSON.stringify(data), 'utf-8');
    manifest[ch] = {
      fileKey,
      strokesCount: data.strokes.length,
    };
  }

  const manifestTs = `// Auto-generated by scripts/build-strokes.ts (KanjiVG CC BY-SA 3.0)
export interface StrokeManifestEntry {
  fileKey: string;
  strokesCount: number;
}

export const STROKE_MANIFEST: Record<string, StrokeManifestEntry> = ${JSON.stringify(
    manifest,
    null,
    2,
  )};
`;
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.ts'), manifestTs, 'utf-8');

  console.log(
    `[build:strokes] Generated ${Object.keys(manifest).length} stroke JSON files in src/data/strokes/. Missing: ${missing.length}`,
  );
  if (missing.length > 0) {
    console.warn('[build:strokes] Missing characters:', missing);
  }
}

main();
