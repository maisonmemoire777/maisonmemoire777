import { memo, useMemo } from 'react';
import LetterPaper from './LetterPaper';
import WaxSeal from './WaxSeal';
import Divider from '../ui/Divider';
import {
  getFontClassName,
  getFontColorHex,
  getFontFamily,
  getFontSizePx,
  getLineSpacingMultiple,
} from '../../constants/typography';
import { formatLongDate } from '../../utils/letterDate';
import { sanitizeLetterHtml } from '../../utils/letterContent';

/**
 * The rendered letter itself — shared by the reader and the writer's preview
 * so what you write is exactly what you later open.
 */
function LetterSheet({ letter, className = '', showDecor = true, compact = false }) {
  const html = useMemo(() => sanitizeLetterHtml(letter?.content), [letter?.content]);

  const bodyStyle = {
    fontSize: `${getFontSizePx(letter?.fontSize)}px`,
    lineHeight: getLineSpacingMultiple(letter?.lineSpacing),
    color: getFontColorHex(letter?.fontColor),
    textAlign: letter?.alignment || 'left',
  };

  const accent = letter?.paperStyle === 'rosePaper' ? '#B8868F' : letter?.paperStyle === 'softBeige' ? '#7A8F6A' : '#C5A059';

  return (
    <LetterPaper
      paperStyle={letter?.paperStyle}
      className={`mx-auto w-full max-w-[680px] ${className}`}
    >
      <article className={`px-6 py-10 sm:px-10 sm:py-12 ${compact ? '' : 'md:px-14 md:py-16'}`}>
        <header className="text-center">
          {letter?.recipient ? (
            <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.34em] text-[#A68B6C]">
              To {letter.recipient}
            </p>
          ) : null}

          <h1 className="mx-auto mt-3 max-w-xl font-['Playfair_Display'] text-2xl leading-tight tracking-tight text-[#4A342A] sm:text-[30px]">
            {letter?.title || 'Untitled'}
          </h1>

          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-10" style={{ background: `${accent}55` }} />
            <time
              className="font-['Cormorant_Garamond'] text-sm italic tracking-wide text-[#8A7561]"
              dateTime={letter?.letterDate}
            >
              {formatLongDate(letter?.letterDate)}
            </time>
            <span className="h-px w-10" style={{ background: `${accent}55` }} />
          </div>
        </header>

        <Divider className="my-8" />

        {html ? (
          <div
            className={`letter-content whitespace-pre-line ${getFontClassName(letter?.fontFamily)}`}
            style={{ ...bodyStyle, fontFamily: getFontFamily(letter?.fontFamily) }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <p
            className={`italic ${getFontClassName(letter?.fontFamily)}`}
            style={{ ...bodyStyle, opacity: 0.45 }}
          >
            This page is still waiting for your words.
          </p>
        )}

        {letter?.signature ? (
          <footer className="mt-12 text-right">
            <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.3em] text-[#A68B6C]">
              With love
            </p>
            <p className="mt-2 font-['Dancing_Script'] text-3xl text-[#4A342A]">
              {letter.signature}
            </p>
          </footer>
        ) : null}

        {showDecor && (
          <div className="mt-14 flex items-center justify-center gap-4">
            <span className="h-px w-14" style={{ background: `${accent}40` }} />
            <WaxSeal
              color={letter?.waxSealColor}
              size={44}
              monogram={(letter?.title || 'Until We Meet')[0]}
              rotate={-4}
            />
            <span className="h-px w-14" style={{ background: `${accent}40` }} />
          </div>
        )}
      </article>
    </LetterPaper>
  );
}

export default memo(LetterSheet);
