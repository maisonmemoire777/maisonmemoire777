import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { getEnvelopeStyle } from '../../constants/letters';
import { artAspect, artImageStyle, envelopeArtFor } from '../../constants/envelopeArt';
import { formatShortDate } from '../../utils/letterDate';
import { envelopeLook } from '../../utils/envelopeLook';
import WaxSeal from './WaxSeal';

const TRIANGLE = 'polygon(0 0, 100% 0, 50% 100%)';

function Stamp({ look, tint, title, date }) {
  const right = look.stampCorner === 'right';

  return (
    <div
      className="absolute top-[7%] z-[6] flex flex-col items-center gap-1"
      style={{ [right ? 'right' : 'left']: '7%' }}
    >
      <div
        className="flex h-10 w-9 items-center justify-center overflow-hidden rounded-[2px] border border-[#8A7A63]/35"
        style={{ background: 'rgba(253,248,238,0.86)', boxShadow: '0 1px 2px rgba(74,52,42,0.2)' }}
      >
        <span
          className="font-['Playfair_Display'] text-[13px] leading-none"
          style={{ color: tint, opacity: 0.85 }}
        >
          {(title || 'U')[0].toUpperCase()}
        </span>
        <span
          className="absolute inset-0"
          style={{
            backgroundImage:
              'repeating-linear-gradient(115deg, rgba(0,0,0,0.05) 0 1px, transparent 1px 4px)',
          }}
        />
      </div>
      <span
        className="font-['Dancing_Script'] text-[9px] leading-none tracking-wide"
        style={{ color: '#6F4E37', opacity: 0.8 }}
      >
        {date || 'forever'}
      </span>
    </div>
  );
}

function DraftChip() {
  return (
    <span
      className="absolute top-[9%] z-10 rounded-full bg-[#8B3A3A] px-2.5 py-[3px] font-['Poppins'] text-[8px] uppercase tracking-[0.2em] text-white/90 shadow-sm"
    >
      Draft
    </span>
  );
}

/**
 * The letter's name on a small paper tag rather than printed straight onto the
 * envelope. Artwork carries its own address block and decoration, so writing on
 * top of it left the title unreadable — the tag has its own surface and reads
 * against anything underneath.
 */
function LetterTag({ letter, tilt }) {
  return (
    <div
      className="pointer-events-none absolute z-[10] max-w-[86%] rounded-[2px] border border-[#DCC7A2] px-3 py-2 text-left"
      style={{
        left: '7%',
        bottom: '-3%',
        background: 'linear-gradient(160deg, #FDF9F0 0%, #F7F0E1 100%)',
        boxShadow: '0 6px 16px rgba(107,79,59,0.28), 0 1px 2px rgba(74,52,42,0.2)',
        transform: `rotate(${tilt}deg)`,
      }}
    >
      {letter?.recipient && (
        <p className="truncate font-['Dancing_Script'] text-[clamp(9px,1.3vw,12px)] leading-tight text-[#6F4E37]/85">
          To {letter.recipient}
        </p>
      )}
      <p className="line-clamp-2 font-['Cormorant_Garamond'] text-[clamp(12px,1.9vw,17px)] font-semibold leading-tight tracking-tight text-[#4A342A]">
        {letter?.title || 'Untitled'}
      </p>
      <p className="mt-0.5 font-['Dancing_Script'] text-[clamp(8px,1.1vw,11px)] tracking-wider text-[#A68B6C]">
        {formatShortDate(letter?.letterDate)}
      </p>
    </div>
  );
}

/**
 * A single physical envelope.
 *
 * When the letter's style has artwork, the picture *is* the envelope: its
 * transparent margins are cropped away and the top region of that very same
 * image is clipped into the flap, so the artwork hinges open rather than being
 * swapped for a different drawing. Styles without artwork fall back to the CSS
 * paper treatment.
 *
 * `openFraction` (0 → 1) drives the flap, so one component renders the desk,
 * the opening animation and the editor preview.
 */
function Envelope({
  letter,
  rotation = 0,
  openFraction = 0,
  showSeal = true,
  onOpen,
  className = '',
}) {
  const palette = getEnvelopeStyle(letter?.envelopeStyle);
  const look = useMemo(() => envelopeLook(letter), [letter]);
  const art = useMemo(() => envelopeArtFor(letter), [letter]);

  const open = Math.min(Math.max(openFraction, 0), 1);
  const isOpen = open > 0.02;

  const apex = art ? Math.min(Math.max(art.flapApex, 0.3), 0.85) : 0.59;
  const tint = art ? art.tint : palette.postmark;
  const bodyImage = art ? artImageStyle(art) : null;
  const flapImage = art ? artImageStyle(art, 1 / apex) : null;

  return (
    <div className={`relative w-full ${className}`} style={{ perspective: '1400px' }}>
      {/* soft shadow cast on the desk */}
      <div
        className="absolute inset-x-[6%] bottom-[-4%] top-[6%]"
        style={{
          filter: `blur(${look.shadowBlur * 0.3}px)`,
          boxShadow: art
            ? `0 ${look.shadowBlur * 1.1}px ${look.shadowBlur * 1.8}px rgba(107,79,59,${look.shadowOpacity * 0.85})`
            : `0 ${look.shadowBlur}px ${look.shadowBlur * 1.6}px rgba(107,79,59,${look.shadowOpacity})`,
          transform: 'translateY(10px)',
          borderRadius: art ? '46% / 12%' : 5,
        }}
      />

      <motion.div
        className="relative w-full"
        style={{
          aspectRatio: art ? artAspect(art) : '1.52 / 1',
          transformStyle: 'preserve-3d',
          rotate: rotation,
        }}
        whileHover={
          onOpen
            ? {
                y: -12,
                scale: 1.04,
                rotate: look.hoverTilt,
                rotateX: 8,
                rotateY: -8,
                z: 18,
              }
            : undefined
        }
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      >
        {/* ---- body ---- */}
        <div
          className={`absolute inset-0 ${art ? '' : 'overflow-hidden rounded-[5px] border'}`}
          style={{
            background: art ? 'transparent' : palette.body,
            borderColor: palette.edge,
            filter: art ? `drop-shadow(0 10px 22px rgba(107,79,59,${look.shadowOpacity * 0.7}))` : undefined,
            boxShadow: art
              ? isOpen
                ? '0 26px 60px rgba(107,79,59,0.28)'
                : undefined
              : isOpen
                ? '0 30px 70px rgba(107,79,59,0.34), 0 8px 20px rgba(107,79,59,0.18)'
                : '0 16px 34px rgba(107,79,59,0.20), 0 3px 8px rgba(107,79,59,0.12)',
            transition: 'box-shadow 400ms ease',
          }}
        >
          {art ? (
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={art.src}
                alt=""
                aria-hidden="true"
                draggable="false"
                decoding="async"
                className="absolute max-w-none select-none"
                style={bodyImage}
              />
            </div>
          ) : (
            <>
              <div
                className="paper-grain absolute inset-0"
                style={{ background: look.shade, mixBlendMode: 'multiply' }}
              />
              {palette.decoration === 'border' && (
                <span
                  className="absolute inset-[6%] rounded-[3px] border"
                  style={{ borderColor: palette.crease }}
                />
              )}

              {/* front pocket: a V rising from the bottom corners */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: `polygon(0 100%, 100% 100%, 50% ${(apex - 0.04) * 100}%)`,
                  background: palette.crease,
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  clipPath: `polygon(0.5% 100%, 99.5% 100%, 50% ${(apex - 0.024) * 100}%)`,
                  background: `linear-gradient(180deg, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0) 42%, rgba(107,79,59,0.05) 100%), ${palette.body}`,
                }}
              />

              {look.hasFloral && (
                <>
                  <span
                    className="absolute font-['Playfair_Display'] text-[26px] leading-none"
                    style={{ color: palette.postmark, opacity: 0.16, top: '8%', left: '6%' }}
                  >
                    {look.floralMotif}
                  </span>
                  <span
                    className="absolute font-['Playfair_Display'] text-[18px] leading-none"
                    style={{ color: palette.postmark, opacity: 0.13, bottom: '6%', right: '7%' }}
                  >
                    {look.floralMotif}
                  </span>
                </>
              )}
            </>
          )}
        </div>

        {/* ---- the letter's name, on its own paper tag ---- */}
        <LetterTag letter={letter} tilt={look.rotation * 0.6} />

        <Stamp
          look={look}
          tint={tint}
          title={letter?.title}
          date={formatShortDate(letter?.letterDate)}
        />
        {letter?.isDraft && <DraftChip />}

        {letter?.isFavorite && (
          <span
            className="absolute z-[6] flex items-center gap-1 font-['Poppins'] text-[9px] text-[#8B3A3A]"
            style={{
              top: '52%',
              [look.stampCorner === 'right' ? 'left' : 'right']: '8%',
            }}
          >
            <Heart size={11} fill="currentColor" strokeWidth={0} />
          </span>
        )}

        {/* ---- flap: the artwork's own top region, hinged in 3D ---- */}
        <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
          <motion.div
            className="absolute left-0 right-0 top-0"
            style={{
              height: `${apex * 100}%`,
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden',
            }}
            animate={{ rotateX: -open * 178 }}
            transition={{ duration: 0.85, ease: [0.22, 0.68, 0.24, 1] }}
          >
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: TRIANGLE }}>
              {art ? (
                <img
                  src={art.src}
                  alt=""
                  aria-hidden="true"
                  draggable="false"
                  decoding="async"
                  className="absolute max-w-none select-none"
                  style={flapImage}
                />
              ) : (
                <div className="absolute inset-0" style={{ background: palette.flap }} />
              )}

              {/* light across the flap, and the shadow it throws on itself */}
              <span
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.08) 55%, rgba(74,52,42,0.18) 100%)',
                }}
              />
              <span
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, transparent 62%, rgba(74,52,42,0.16) 100%)',
                  filter: 'drop-shadow(0 5px 8px rgba(74,52,42,0.22))',
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* ---- wax seal ---- */}
        <motion.div
          className="absolute left-1/2 z-[8] -translate-x-1/2 -translate-y-1/2"
          style={{ top: `${Math.min(apex, 0.74) * 88}%` }}
          animate={{
            opacity: showSeal ? 1 - open * 1.6 : 0,
            scale: 1 - open * 0.35,
            rotate: look.sealRotation + open * 26,
          }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <WaxSeal
            color={letter?.waxSealColor}
            size={46}
            monogram={(letter?.title || 'Until We Meet')[0]}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default memo(Envelope);
