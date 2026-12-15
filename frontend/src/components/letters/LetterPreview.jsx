import LetterSheet from './LetterSheet';

/** A read-only look at the letter exactly as the reader will show it. */
function LetterPreview({ letter, className = '' }) {
  if (!letter) return null;
  return <LetterSheet letter={letter} className={className} showDecor={false} />;
}

export default LetterPreview;
