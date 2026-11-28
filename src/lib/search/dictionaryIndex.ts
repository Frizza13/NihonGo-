import MiniSearch from 'minisearch';
import type { GrammarSeed, KanjiSeed, VocabSeed } from '@/data/seed/schema';
import { isMostlyAscii, normalizeKana, romajiToHiragana } from '@/lib/japanese/romajiToKana';

export interface IndexedDoc {
  id: string;
  kind: 'kanji' | 'vocab' | 'grammar';
  title: string;
  reading: string;
  readingNormalized: string;
  romaji: string;
  meaningId: string;
  levelCode: string;
  meta: string;
  route: string;
}

export interface SearchResultsGrouped {
  kanji: IndexedDoc[];
  vocab: IndexedDoc[];
  grammar: IndexedDoc[];
}

class LazyDictionaryIndex {
  private miniSearch: MiniSearch<IndexedDoc> | null = null;
  private signature = '';
  private docsById = new Map<string, IndexedDoc>();

  private build(vocabList: VocabSeed[], kanjiList: KanjiSeed[], grammarList: GrammarSeed[]) {
    const sig = `${vocabList.length}:${kanjiList.length}:${grammarList.length}`;
    if (this.miniSearch && this.signature === sig) return;

    const docs: IndexedDoc[] = [];

    for (const k of kanjiList) {
      const readings = [...k.onyomi, ...k.kunyomi.map((ku) => ku.replace('.', ''))];
      const joinedReading = readings.join(' ');
      docs.push({
        id: `kanji:${k.karakter}`,
        kind: 'kanji',
        title: k.karakter,
        reading: joinedReading,
        readingNormalized: normalizeKana(joinedReading),
        romaji: '',
        meaningId: k.arti_id,
        levelCode: k.level_code,
        meta: `${k.jumlah_coretan} coretan • ${k.level_code}`,
        route: `/kanji/${encodeURIComponent(k.karakter)}`,
      });
    }

    for (const v of vocabList) {
      docs.push({
        id: `vocab:${v.kata}:${v.kana_reading}`,
        kind: 'vocab',
        title: v.kata,
        reading: v.kana_reading,
        readingNormalized: normalizeKana(v.kana_reading),
        romaji: v.romaji,
        meaningId: v.arti_id,
        levelCode: v.level_code,
        meta: `${v.jenis_kata} • ${v.tema} • ${v.level_code}`,
        route: `/kotoba/${encodeURIComponent(v.kata)}`,
      });
    }

    for (const g of grammarList) {
      docs.push({
        id: `grammar:${g.judul}`,
        kind: 'grammar',
        title: g.judul,
        reading: g.pola,
        readingNormalized: normalizeKana(g.pola),
        romaji: '',
        meaningId: g.penjelasan,
        levelCode: g.level_code,
        meta: `${g.pola} • ${g.level_code}`,
        route: `/bunpou/${encodeURIComponent(g.judul)}`,
      });
    }

    const ms = new MiniSearch<IndexedDoc>({
      fields: ['title', 'reading', 'readingNormalized', 'romaji', 'meaningId'],
      storeFields: ['id', 'kind', 'title', 'reading', 'romaji', 'meaningId', 'levelCode', 'meta', 'route'],
      searchOptions: {
        prefix: true,
        fuzzy: 0.2,
        boost: { title: 3, meaningId: 2, readingNormalized: 2, romaji: 2 },
      },
    });

    ms.addAll(docs);
    this.docsById = new Map(docs.map((d) => [d.id, d]));
    this.miniSearch = ms;
    this.signature = sig;
  }

  search(
    rawQuery: string,
    vocabList: VocabSeed[],
    kanjiList: KanjiSeed[],
    grammarList: GrammarSeed[],
  ): SearchResultsGrouped {
    const q = rawQuery.trim();
    if (!q) return { kanji: [], vocab: [], grammar: [] };

    this.build(vocabList, kanjiList, grammarList);
    if (!this.miniSearch) return { kanji: [], vocab: [], grammar: [] };

    const queries = [q, normalizeKana(q)];
    if (isMostlyAscii(q)) {
      const converted = romajiToHiragana(q);
      if (converted && !queries.includes(converted)) {
        queries.push(converted);
      }
    }

    const seenIds = new Set<string>();
    const combinedDocs: IndexedDoc[] = [];

    // Exact/substring priority match first (crucial for single kanji & exact kana matches)
    const normalizedQ = normalizeKana(q.toLowerCase());
    const convertedRomaji = isMostlyAscii(q) ? romajiToHiragana(q) : '';

    for (const doc of this.docsById.values()) {
      const matchDirect =
        doc.title.toLowerCase().includes(q.toLowerCase()) ||
        doc.readingNormalized.includes(normalizedQ) ||
        doc.romaji.toLowerCase().includes(q.toLowerCase()) ||
        doc.meaningId.toLowerCase().includes(q.toLowerCase()) ||
        (convertedRomaji && doc.readingNormalized.includes(convertedRomaji));

      if (matchDirect && !seenIds.has(doc.id)) {
        seenIds.add(doc.id);
        combinedDocs.push(doc);
      }
    }

    // MiniSearch fuzzy/prefix expansion
    for (const term of queries) {
      const hits = this.miniSearch.search(term);
      for (const hit of hits) {
        if (!seenIds.has(hit.id)) {
          const doc = this.docsById.get(hit.id);
          if (doc) {
            seenIds.add(doc.id);
            combinedDocs.push(doc);
          }
        }
      }
    }

    return {
      kanji: combinedDocs.filter((d) => d.kind === 'kanji').slice(0, 12),
      vocab: combinedDocs.filter((d) => d.kind === 'vocab').slice(0, 15),
      grammar: combinedDocs.filter((d) => d.kind === 'grammar').slice(0, 10),
    };
  }
}

export const dictionarySearchIndex = new LazyDictionaryIndex();
