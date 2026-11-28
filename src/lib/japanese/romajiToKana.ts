const DIGRAPH_MAP: Record<string, string> = {
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
  sha: 'しゃ', shu: 'しゅ', sho: 'しょ', sya: 'しゃ', syu: 'しゅ', syo: 'しょ',
  cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ', tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ',
  nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
  hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ',
  mya: 'みゃ', myu: 'みゅ', myo: 'みょ',
  rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
  gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
  ja: 'じゃ', ju: 'じゅ', jo: 'じょ', jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ', zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ',
  bya: 'びゃ', byu: 'びゅ', byo: 'びょ',
  pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
  shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ',
  dji: 'ぢ', dzu: 'づ',
};

const BASIC_MAP: Record<string, string> = {
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
  sa: 'さ', si: 'し', su: 'す', se: 'せ', so: 'そ',
  ta: 'た', ti: 'ち', tu: 'つ', te: 'て', to: 'と',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
  ha: 'は', hi: 'ひ', hu: 'ふ', he: 'へ', ho: 'ほ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
  ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
  wa: 'わ', wo: 'を',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  za: 'ざ', ji: 'じ', zi: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
  pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
};

const VOWEL_MAP: Record<string, string> = {
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
};

/**
 * Converts Katakana characters into Hiragana and normalizes spaces for unified Japanese search.
 */
export function normalizeKana(input: string): string {
  let out = '';
  for (const ch of input) {
    const code = ch.codePointAt(0) ?? 0;
    // Katakana range U+30A1..U+30F6 -> Hiragana U+3041..U+3096
    if (code >= 0x30a1 && code <= 0x30f6) {
      out += String.fromCodePoint(code - 0x60);
    } else {
      out += ch;
    }
  }
  return out;
}

/**
 * Converts ASCII romaji strings (including sokuon, n, and ou/uu long vowels) into Hiragana.
 * Non-ASCII characters are preserved cleanly.
 */
export function romajiToHiragana(input: string): string {
  const s = input.toLowerCase().trim();
  if (!s) return '';

  let out = '';
  let i = 0;

  while (i < s.length) {
    const ch = s[i];
    if (!/[a-z]/.test(ch)) {
      if (ch === '-') {
        out += 'ー';
      } else {
        out += ch;
      }
      i += 1;
      continue;
    }

    // Double consonant (sokuon っ), except nn
    if (
      i + 1 < s.length &&
      ch === s[i + 1] &&
      ch !== 'n' &&
      !'aeiou'.includes(ch)
    ) {
      out += 'っ';
      i += 1;
      continue;
    }

    // Syllabic 'n' (e.g. 'nn', or 'n' before non-vowel non-y, or 'n' at end of word)
    if (ch === 'n') {
      const next = s[i + 1];
      if (!next || (!'aeiouy'.includes(next) && next !== "'")) {
        out += 'ん';
        i += 1;
        continue;
      }
      if (next === "'" || next === 'n') {
        out += 'ん';
        i += next === "'" ? 2 : 2;
        continue;
      }
    }

    // Check 3-letter digraphs
    const tri = s.slice(i, i + 3);
    if (tri.length === 3 && DIGRAPH_MAP[tri]) {
      out += DIGRAPH_MAP[tri];
      i += 3;
      continue;
    }

    // Check 2-letter syllables
    const bi = s.slice(i, i + 2);
    if (bi.length === 2 && (DIGRAPH_MAP[bi] || BASIC_MAP[bi])) {
      out += DIGRAPH_MAP[bi] ?? BASIC_MAP[bi];
      i += 2;
      continue;
    }

    // Check single vowel
    if (VOWEL_MAP[ch]) {
      out += VOWEL_MAP[ch];
      i += 1;
      continue;
    }

    // Unrecognized consonant fallback (keep char)
    out += ch;
    i += 1;
  }

  return out;
}

export function isMostlyAscii(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed) return false;
  return /^[\x20-\x7E]+$/.test(trimmed);
}
