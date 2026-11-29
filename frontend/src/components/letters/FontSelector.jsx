import { FONT_FAMILIES } from '../../constants/typography';

function FontSelector({ value, onChange, label = 'Hand' }) {
  return (
    <div>
      <p className="mb-2.5 font-['Poppins'] text-[9px] uppercase tracking-[0.28em] text-[#A68B6C]">
        {label}
      </p>
      <div className="grid grid-cols-2 gap-1.5">
        {FONT_FAMILIES.map((font) => {
          const active = font.value === value;
          return (
            <button
              key={font.value}
              type="button"
              onClick={() => onChange(font.value)}
              title={font.hint}
              className={`rounded-xl border px-3 py-2 text-left transition-all duration-200 ${
                active
                  ? 'border-[#C5A059] bg-[#C5A059]/10 shadow-sm'
                  : 'border-[#E6D8BD] bg-[#FDF8EE]/70 hover:border-[#C9B392] hover:bg-[#F7F0E2]'
              }`}
            >
              <span className={`block text-[15px] leading-tight text-[#4A342A] ${font.className}`}>
                {font.label}
              </span>
              <span className="mt-0.5 block font-['Poppins'] text-[10px] text-[#A68B6C]">
                {font.hint}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default FontSelector;
