import { describe, expect, it } from 'vitest';
import { normalizeKana, romajiToHiragana } from '@/lib/japanese/romajiToKana';

describe('romajiToKana & normalizeKana', () => {
  it('converts basic romaji, digraphs, sokuon, and syllabic n accurately', () => {
    expect(romajiToHiragana('yama')).toBe('やま');
    expect(romajiToHiragana('taberu')).toBe('たべる');
    expect(romajiToHiragana('nihon')).toBe('にほん');
    expect(romajiToHiragana('kantan')).toBe('かんたん');
    expect(romajiToHiragana('gakkou')).toBe('がっこう');
    expect(romajiToHiragana('kitte')).toBe('きって');
    expect(romajiToHiragana('shashin')).toBe('しゃしん');
    expect(romajiToHiragana('chotto')).toBe('ちょっと');
  });

  it('normalizes Katakana to Hiragana for unified kana search', () => {
    expect(normalizeKana('ヤマ')).toBe('やま');
    expect(normalizeKana('ニホンゴ')).toBe('にほんご');
    expect(normalizeKana('バス')).toBe('ばす');
  });
});
