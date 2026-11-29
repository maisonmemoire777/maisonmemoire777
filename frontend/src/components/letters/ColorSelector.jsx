import { Check } from 'lucide-react';
import { FONT_COLORS, getFontColorHex } from '../../constants/typography';

/**
 * A curated vintage palette, with a quiet escape hatch for a custom ink colour.
 */
function ColorSelector({ value, onChange, label = 'Ink' }) {
  return (
    <div>
      <div className="mb-2.5 flex items-baseline justify-between">
        <p className="font-['Poppins'] text-[9px] uppercase tracking-[0.28em] text-[#A68B6C]">
          {label}
        </p>
        <label className="flex cursor-pointer items-center gap-1.5 font-['Poppins'] text-[10px] text-[#A68B6C] transition-colors hover:text-[#6F4E37]">
          Custom
          <span
            className="h-4 w-4 rounded-full border border-[#E6D8BD]"
            style={{ background: getFontColorHex(value) }}
          />
          <input
            type="color"
            value={getFontColorHex(value)}
            onChange={(event) => onChange(event.target.value)}
            className="h-0 w-0 opacity-0"
            aria-label="Custom ink colour"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {FONT_COLORS.map((color) => {
          const active = color.value === value;
          return (
            <button
              key={color.value}
              type="button"
              onClick={() => onChange(color.value)}
              title={color.label}
              aria-label={color.label}
              className={`relative h-9 w-9 rounded-full border transition-all duration-200 ${
                active
                  ? 'scale-110 border-[#C5A059] shadow-[0_4px_12px_rgba(107,79,59,0.28)]'
                  : 'border-transparent hover:scale-105'
              }`}
              style={{ backgroundColor: color.hex }}
            >
              {active && (
                <Check
                  size={14}
                  className="absolute inset-0 m-auto text-white/90"
                  strokeWidth={3}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ColorSelector;
