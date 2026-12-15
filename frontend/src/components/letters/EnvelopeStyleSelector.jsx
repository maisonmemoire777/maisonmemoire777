import { ENVELOPE_STYLES } from '../../constants/letters';
import { getEnvelopeArt } from '../../constants/envelopeArt';
import Envelope from './Envelope';
import WaxSealSelector from './WaxSealSelector';

function EnvelopeThumb({ style, active, onClick }) {
  const art = getEnvelopeArt(style.value);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 transition-all duration-200 ${
        active
          ? 'border-[#C5A059] bg-[#C5A059]/10 shadow-sm'
          : 'border-[#E6D8BD] bg-[#FDF8EE]/70 hover:border-[#C9B392] hover:bg-[#F7F0E2]'
      }`}
    >
      <span className="relative flex h-12 w-full items-center justify-center overflow-hidden rounded-[3px] bg-[#F7F0E2]">
        {art ? (
          <img
            src={art.src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="max-h-full max-w-full select-none object-contain"
          />
        ) : (
          <span
            className="relative block h-9 w-full"
            style={{ background: style.body, border: `1px solid ${style.edge}` }}
          >
            <span
              className="absolute left-0 right-0 top-0 h-1/2"
              style={{ background: style.flap, clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
            />
          </span>
        )}
      </span>
      <span className="font-['Poppins'] text-[10px] text-[#6F4E37]">{style.label}</span>
    </button>
  );
}

/**
 * Envelope style and wax seal, with a live preview so the collection view is
 * never a surprise.
 */
function EnvelopeStyleSelector({ letter, onStyleChange, onSealChange }) {
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2.5 font-['Poppins'] text-[9px] uppercase tracking-[0.28em] text-[#A68B6C]">
          Envelope
        </p>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {ENVELOPE_STYLES.map((style) => (
            <EnvelopeThumb
              key={style.value}
              style={style}
              active={letter.envelopeStyle === style.value}
              onClick={() => onStyleChange(style.value)}
            />
          ))}
        </div>
      </div>

      <WaxSealSelector value={letter.waxSealColor} onChange={onSealChange} />

      <div className="rounded-xl border border-[#E6D8BD] bg-[#F7F0E2]/70 p-3">
        <p className="mb-2 text-center font-['Poppins'] text-[9px] uppercase tracking-[0.28em] text-[#A68B6C]">
          On your desk
        </p>
        <Envelope letter={letter} className="pointer-events-none" />
      </div>
    </div>
  );
}

export default EnvelopeStyleSelector;
