import { useQuery } from '@tanstack/react-query';
import {
  buildKanaPreviewItems,
  buildKanjiDictionary,
  buildLearningModules,
  fetchCurriculumBundle,
  getSeedCurriculumBundle,
} from '@/services/content/contentService';

export function useCurriculumQuery() {
  return useQuery({
    queryKey: ['curriculum-bundle'],
    queryFn: fetchCurriculumBundle,
    initialData: getSeedCurriculumBundle,
    staleTime: 1000 * 60 * 30,
  });
}

export function useModulesData() {
  const query = useCurriculumQuery();
  const modules = buildLearningModules(query.data);
  const kanjiDictionary = buildKanjiDictionary(query.data.kanji);
  const kanaPreview = buildKanaPreviewItems(query.data);

  return {
    ...query,
    modules,
    kanjiDictionary,
    kanaPreview,
    bundle: query.data,
  };
}
