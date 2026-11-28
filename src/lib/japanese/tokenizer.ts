import type { KanjiSeed, ReadingTokenSeed, VocabSeed } from '@/data/seed/schema';

export interface InteractiveToken {
  teks: string;
  baca?: string | null;
  ref_type?: 'kanji' | 'vocab' | 'grammar' | null;
  ref_id?: string | null;
  break_after?: boolean;
}

function isKanjiChar(ch: string): boolean {
  const cp = ch.codePointAt(0) ?? 0;
  return (cp >= 0x4e00 && cp <= 0x9faf) || (cp >= 0x3400 && cp <= 0x4dbf);
}

/**
 * Converts seed reading tokens into InteractiveToken[].
 */
export function fromReadingTokens(tokens: ReadingTokenSeed[]): InteractiveToken[] {
  return tokens.map((t) => ({
    teks: t.teks,
    baca: t.baca ?? null,
    ref_type: t.ref_type ?? null,
    ref_id: t.ref_id ?? null,
    break_after: t.break_after,
  }));
}

/**
 * Fallback longest-match tokenizer for Japanese sentences that don't yet carry pre-split tokens.
 * Matches longest known vocab entries first (with kanji or multi-char kata), then single kanji entries.
 */
export function tokenizeJapaneseText(
  text: string,
  vocabList: VocabSeed[],
  kanjiList: KanjiSeed[],
): InteractiveToken[] {
  if (!text) return [];

  const vocabMap = new Map<string, VocabSeed>();
  let maxVocabLen = 1;
  for (const v of vocabList) {
    // Only index words containing at least one kanji or >= 2 chars to avoid splitting particles noisily
    if ([...v.kata].some(isKanjiChar) || [...v.kata].length >= 2) {
      if (!vocabMap.has(v.kata)) {
        vocabMap.set(v.kata, v);
        const len = [...v.kata].length;
        if (len > maxVocabLen) maxVocabLen = len;
      }
    }
  }

  const kanjiMap = new Map<string, KanjiSeed>();
  for (const k of kanjiList) {
    kanjiMap.set(k.karakter, k);
  }

  const chars = [...text];
  const result: InteractiveToken[] = [];
  let plainBuffer = '';
  let idx = 0;

  const flushPlain = () => {
    if (plainBuffer) {
      result.push({ teks: plainBuffer });
      plainBuffer = '';
    }
  };

  while (idx < chars.length) {
    if (chars[idx] === '\n') {
      flushPlain();
      if (result.length > 0) {
        result[result.length - 1] = { ...result[result.length - 1], break_after: true };
      }
      idx += 1;
      continue;
    }

    // Try longest vocab match at current position
    let matchedVocab: VocabSeed | null = null;
    let matchedLen = 0;
    const upper = Math.min(maxVocabLen, chars.length - idx);

    for (let len = upper; len >= 2; len -= 1) {
      const slice = chars.slice(idx, idx + len).join('');
      const found = vocabMap.get(slice);
      if (found) {
        matchedVocab = found;
        matchedLen = len;
        break;
      }
    }

    if (matchedVocab) {
      flushPlain();
      const firstChar = chars[idx];
      // If single-kanji vocab or compound word, link vocab entry
      result.push({
        teks: matchedVocab.kata,
        baca:
          matchedVocab.kata !== matchedVocab.kana_reading
            ? matchedVocab.kana_reading
            : null,
        ref_type: 'vocab',
        ref_id: matchedVocab.kata,
      });
      void firstChar;
      idx += matchedLen;
      continue;
    }

    const ch = chars[idx];
    const kanjiEntry = kanjiMap.get(ch);
    if (kanjiEntry) {
      flushPlain();
      const baca =
        kanjiEntry.kunyomi[0]?.replace('.', '') ||
        kanjiEntry.onyomi[0] ||
        null;
      result.push({
        teks: ch,
        baca,
        ref_type: 'kanji',
        ref_id: ch,
      });
      idx += 1;
      continue;
    }

    if (isKanjiChar(ch)) {
      // Unknown kanji: still clickable so popover shows calm "Belum ada di kamus"
      flushPlain();
      result.push({
        teks: ch,
        ref_type: 'kanji',
        ref_id: ch,
      });
      idx += 1;
      continue;
    }

    plainBuffer += ch;
    idx += 1;
  }

  flushPlain();
  return result;
}
