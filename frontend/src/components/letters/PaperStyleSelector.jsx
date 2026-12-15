import { PAPER_STYLES } from '../../constants/letters';

function PaperStyleSelector({ value, onChange }) {
  return (
    <div>
      <p className="mb-2.5 font-['Poppins'] text-[9px] uppercase tracking-[0.28em] text-[#A68B6C]">
        Paper
      </p>
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
        {PAPER_STYLES.map((style) => {
          const active = style.value === value;
          return (
            <button
              key={style.value}
              type="button"
              onClick={() => onChange(style.value)}
              className={`group flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 transition-all duration-200 ${
                active
                  ? 'border-[#C5A059] bg-[#C5A059]/10 shadow-sm'
                  : 'border-[#E6D8BD] bg-[#FDF8EE]/70 hover:border-[#C9B392] hover:bg-[#F7F0E2]'
              }`}
            >
              <span
                className="relative block h-11 w-full overflow-hidden rounded-[3px] border"
                style={{ background: style.background, borderColor: style.border }}
              >
                <span
                  className="absolute inset-0"
                  style={{ backgroundImage: style.edgeGlow }}
                />
              </span>
              <span className="font-['Poppins'] text-[10px] text-[#6F4E37]">{style.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default PaperStyleSelector;
