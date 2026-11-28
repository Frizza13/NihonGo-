import { Fragment } from 'react';
import type { PassageSegment } from '@/types/prototype';
import { speakJapanese } from '@/lib/audio/speech';
import { useAppStore } from '@/stores/useAppStore';

interface FuriganaPassageProps {
  segments: PassageSegment[];
  showFurigana: boolean;
  className?: string;
}

export function FuriganaPassage({
  segments,
  showFurigana,
  className = '',
}: FuriganaPassageProps) {
  const openKanjiPopover = useAppStore((s) => s.openKanjiPopover);
  const showToast = useAppStore((s) => s.showToast);

  const handleKanjiClick = (kanjiKey: string) => {
    openKanjiPopover(kanjiKey);
    speakJapanese(kanjiKey, 0.9);
    showToast(`🔊 Detail Kanji ${kanjiKey}`);
  };

  return (
    <div
      className={`jp-passage font-bold font-jp text-sumi ${showFurigana ? '' : 'hide-furigana'} ${className}`}
    >
      {segments.map((seg, idx) => {
        const content = seg.furigana ? (
          <ruby>
            {seg.text}
            <rp>(</rp>
            <rt>{seg.furigana}</rt>
            <rp>)</rp>
          </ruby>
        ) : (
          seg.text
        );

        return (
          <Fragment key={`${seg.text}-${idx}`}>
            {seg.kanjiKey ? (
              <button
                type="button"
                onClick={() => handleKanjiClick(seg.kanjiKey!)}
                className="kanji-token font-jp font-bold text-inherit bg-transparent border-x-0 border-t-0 leading-inherit"
                aria-label={`Lihat arti kanji ${seg.text}`}
              >
                {content}
              </button>
            ) : (
              <span>{content}</span>
            )}
            {seg.breakAfter ? <br /> : null}
          </Fragment>
        );
      })}
    </div>
  );
}
