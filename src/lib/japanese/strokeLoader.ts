import { STROKE_MANIFEST } from '@/data/strokes/manifest';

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

const memoryCache = new Map<string, CharacterStrokeData>();

export function hasStrokeData(char: string): boolean {
  return Boolean(STROKE_MANIFEST[char]);
}

export async function loadStrokeData(char: string): Promise<CharacterStrokeData | null> {
  const cached = memoryCache.get(char);
  if (cached) return cached;

  const entry = STROKE_MANIFEST[char];
  if (!entry) return null;

  try {
    const mod = (await import(`../../data/strokes/${entry.fileKey}.json`)) as {
      default: CharacterStrokeData;
    };
    const data = mod.default ?? (mod as unknown as CharacterStrokeData);
    memoryCache.set(char, data);
    return data;
  } catch {
    return null;
  }
}
