import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, AlignJustify } from 'lucide-react';
import FontSelector from './FontSelector';
import ColorSelector from './ColorSelector';
import PaperStyleSelector from './PaperStyleSelector';
import EnvelopeStyleSelector from './EnvelopeStyleSelector';
import {
  FONT_SIZES,
  LINE_SPACINGS,
  TEXT_ALIGNMENTS,
} from '../../constants/typography';

const ALIGN_ICONS = {
  left: AlignLeft,
  center: AlignCenter,
  right: AlignRight,
  justify: AlignJustify,
};

function Section({ title, children, className = '' }) {
  return (
    <section className={`space-y-2.5 ${className}`}>
      <h3 className="font-['Poppins'] text-[9px] uppercase tracking-[0.3em] text-[#A68B6C]">
        {title}
      </h3>
      {children}
    </section>
  );
}

function Chip({ active, onClick, children, title }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`min-w-9 rounded-full border px-3 py-1.5 font-['Poppins'] text-[11px] transition-all duration-200 ${
        active
          ? 'border-[#C5A059] bg-[#C5A059]/12 text-[#5D4037] shadow-sm'
          : 'border-[#E6D8BD] bg-[#FDF8EE]/70 text-[#8A7561] hover:border-[#C9B392] hover:text-[#6F4E37]'
      }`}
    >
      {children}
    </button>
  );
}

function TextButton({ active, onClick, label, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
        active
          ? 'border-[#C5A059] bg-[#C5A059]/15 text-[#5D4037]'
          : 'border-[#E6D8BD] bg-[#FDF8EE]/70 text-[#8A7561] hover:border-[#C9B392] hover:text-[#6F4E37]'
      }`}
    >
      {children}
    </button>
  );
}

/**
 * The whole writing desk: pen, ink, rhythm, paper and envelope. Deliberately
 * short — a few deliberate choices instead of a toolbar of everything.
 */
function LetterFormatToolbar({
  letter,
  onChange,
  onFormat,
  activeFormats = {},
}) {
  return (
    <div className="space-y-7">
      <Section title="Emphasis">
        <div className="flex flex-wrap items-center gap-2">
          <TextButton
            label="Bold"
            active={activeFormats.bold}
            onClick={() => onFormat('bold')}
          >
            <Bold size={15} strokeWidth={2} />
          </TextButton>
          <TextButton
            label="Italic"
            active={activeFormats.italic}
            onClick={() => onFormat('italic')}
          >
            <Italic size={15} strokeWidth={2} />
          </TextButton>
          <TextButton
            label="Underline"
            active={activeFormats.underline}
            onClick={() => onFormat('underline')}
          >
            <Underline size={15} strokeWidth={2} />
          </TextButton>
        </div>
      </Section>

      <Section title="Size">
        <div className="flex flex-wrap gap-2">
          {FONT_SIZES.map((size) => (
            <Chip
              key={size.value}
              active={letter.fontSize === size.value}
              onClick={() => onChange('fontSize', size.value)}
              title={`${size.label} · ${size.px}px`}
            >
              {size.label}
            </Chip>
          ))}
        </div>
      </Section>

      <Section title="Rhythm">
        <div className="flex flex-wrap items-center gap-2">
          {TEXT_ALIGNMENTS.map((alignment) => {
            const Icon = ALIGN_ICONS[alignment.value];
            return (
              <TextButton
                key={alignment.value}
                label={alignment.label}
                active={letter.alignment === alignment.value}
                onClick={() => onChange('alignment', alignment.value)}
              >
                <Icon size={15} strokeWidth={1.8} />
              </TextButton>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {LINE_SPACINGS.map((spacing) => (
            <Chip
              key={spacing.value}
              active={letter.lineSpacing === spacing.value}
              onClick={() => onChange('lineSpacing', spacing.value)}
            >
              {spacing.label}
            </Chip>
          ))}
        </div>
      </Section>

      <FontSelector value={letter.fontFamily} onChange={(value) => onChange('fontFamily', value)} />

      <ColorSelector value={letter.fontColor} onChange={(value) => onChange('fontColor', value)} />

      <PaperStyleSelector
        value={letter.paperStyle}
        onChange={(value) => onChange('paperStyle', value)}
      />

      <EnvelopeStyleSelector
        letter={letter}
        onStyleChange={(value) => onChange('envelopeStyle', value)}
        onSealChange={(value) => onChange('waxSealColor', value)}
      />
    </div>
  );
}

export default LetterFormatToolbar;
