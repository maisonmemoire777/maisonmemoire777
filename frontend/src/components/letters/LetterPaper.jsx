import { getPaperStyle } from '../../constants/letters';

/**
 * A sheet of paper. `paperStyle` picks one of the curated vintage stocks from
 * constants/letters.js; `paper` still accepts a texture image.
 */
function LetterPaper({
  children,
  className = '',
  paperStyle = 'classicCream',
  paper = null,
  shadow = true,
  texture = true,
}) {
  const stock = getPaperStyle(paperStyle);

  const background = paper
    ? `url("${paper}") center / cover no-repeat, ${stock.background}`
    : stock.background;

  return (
    <div
      className={`relative overflow-hidden rounded-[3px] border ${className}`}
      style={{
        background,
        borderColor: stock.border,
        boxShadow: shadow
          ? '0 30px 70px rgba(107,79,59,0.18), 0 6px 16px rgba(107,79,59,0.10)'
          : undefined,
      }}
    >
      <span
        className="pointer-events-none absolute inset-0 z-0"
        style={{ backgroundImage: stock.edgeGlow }}
      />
      {texture && <span className="paper-grain absolute inset-0 z-0" />}
      <span
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(115deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 28%, rgba(107,79,59,0.05) 100%)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default LetterPaper;
