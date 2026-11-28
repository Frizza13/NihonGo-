import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import kanaJson from '@/data/seed/kana.json';
import type { KanaSeed } from '@/data/seed/schema';
import { STROKE_MANIFEST } from '@/data/strokes/manifest';
import { KANA_MNEMONIC_VISUALS } from '@/data/mnemonics/kanaMnemonics';
import {
  HIRAGANA_DASAR_ROWS,
  KATAKANA_DASAR_ROWS,
} from '@/lib/japanese/gojuuon';

describe('gojuuon grid, mnemonics, and 208 kana stroke coverage', () => {
  const kanaList = kanaJson as KanaSeed[];

  it('maps Gojuuon dasar rows accurately with true empty slots at yi, ye, wi, wu, we', () => {
    const hiraYa = HIRAGANA_DASAR_ROWS.find((r) => r.rowKey === 'ya');
    const hiraWa = HIRAGANA_DASAR_ROWS.find((r) => r.rowKey === 'wa');
    expect(hiraYa?.cells).toEqual(['や', null, 'ゆ', null, 'よ']);
    expect(hiraWa?.cells).toEqual(['わ', null, null, null, 'を']);

    const kataYa = KATAKANA_DASAR_ROWS.find((r) => r.rowKey === 'ya');
    const kataWa = KATAKANA_DASAR_ROWS.find((r) => r.rowKey === 'wa');
    expect(kataYa?.cells).toEqual(['ヤ', null, 'ユ', null, 'ヨ']);
    expect(kataWa?.cells).toEqual(['ワ', null, null, null, 'ヲ']);
  });

  it('ensures all 208 kana have valid stroke JSON files and non-empty romaji', () => {
    expect(kanaList).toHaveLength(208);

    const missingManifest: string[] = [];
    const missingFiles: string[] = [];

    for (const k of kanaList) {
      expect(k.romaji.trim().length).toBeGreaterThan(0);
      const entry = STROKE_MANIFEST[k.karakter];
      if (!entry || entry.strokesCount < 1) {
        missingManifest.push(k.karakter);
        continue;
      }
      const fp = path.resolve(process.cwd(), 'src/data/strokes', `${entry.fileKey}.json`);
      if (!fs.existsSync(fp)) {
        missingFiles.push(k.karakter);
      }
    }

    expect(missingManifest).toEqual([]);
    expect(missingFiles).toEqual([]);
  });

  it('provides original visual mnemonic SVG definitions for all 46+46 basic kana', () => {
    const basicKana = kanaList.filter((k) => k.grup === 'dasar');
    expect(basicKana).toHaveLength(92);

    const missingMnemonics = basicKana
      .filter((k) => !KANA_MNEMONIC_VISUALS[k.karakter])
      .map((k) => k.karakter);

    expect(missingMnemonics).toEqual([]);
  });
});
