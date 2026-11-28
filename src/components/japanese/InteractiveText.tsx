import { Fragment, useMemo } from 'react';
import { useModulesData } from '@/hooks/useCurriculumData';
import { speakJapanese } from '@/lib/audio/speech';
import { tokenizeJapaneseText, type InteractiveToken } from '@/lib/japanese/tokenizer';
import { useAppStore } from '@/stores/useAppStore';

interface InteractiveTextProps {
  tokens?: InteractiveToken[];
  text?: string;
  showFurigana?: boolean;
  className?: string;
  disableClick?: boolean;
}

export function InteractiveText({
  tokens,
  text,
  showFurigana,
  className = '',
  disableClick = false,
}: InteractiveTextProps) {
  const globalFurigana = useAppStore((s) => s.showFurigana);
  const openPopover = useAppStore((s) => s.openPopover);
  const { bundle } = useModulesData();

  const effectiveFurigana = showFurigana ?? globalFurigana;

  const resolvedTokens = useMemo<InteractiveToken[]>(() => {
    if (tokens && tokens.length > 0) return tokens;
    if (!text) return [];
    return tokenizeJapaneseText(text, bundle.vocab, bundle.kanji);
  }, [tokens, text, bundle.vocab, bundle.kanji]);

  const handleTokenActivate = (
    tok: InteractiveToken,
    triggerEl: HTMLElement | null,
  ) => {
    if (disableClick) return;
    const type: 'kanji' | 'vocab' = tok.ref_type === 'vocab' ? 'vocab' : 'kanji';
    const id = tok.ref_id || tok.teks;
    openPopover({ type, id, fallbackText: tok.teks }, triggerEl);
    speakJapanese(tok.baca || tok.teks, 0.9);
  };

  return (
    <span
      className={`jp-passage font-bold font-jp text-sumi ${
        effectiveFurigana ? '' : 'hide-furigana'
      } ${className}`}
    >
      {resolvedTokens.map((tok, idx) => {
        const inner = tok.baca ? (
          <ruby>
            {tok.teks}
            <rp>(</rp>
            <rt>{tok.baca}</rt>
            <rp>)</rp>
          </ruby>
        ) : (
          tok.teks
        );

        const isInteractive = !disableClick && (tok.ref_type === 'kanji' || tok.ref_type === 'vocab');

        return (
          <Fragment key={`${tok.teks}-${idx}`}>
            {isInteractive ? (
              <button
                type="button"
                onClick={(e) => handleTokenActivate(tok, e.currentTarget)}
                className="kanji-token font-jp font-bold text-inherit bg-transparent border-x-0 border-t-0 leading-inherit"
                aria-label={`Lihat arti ${tok.teks}`}
              >
                {inner}
              </button>
            ) : (
              <span>{inner}</span>
            )}
            {tok.break_after ? <br /> : null}
          </Fragment>
        );
      })}
    </span>
  );
}
