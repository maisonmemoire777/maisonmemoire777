import { WAX_SEAL_COLORS } from '../../constants/letters';
import WaxSeal from './WaxSeal';

function WaxSealSelector({ value, onChange }) {
  return (
    <div>
      <p className="mb-2.5 font-['Poppins'] text-[9px] uppercase tracking-[0.28em] text-[#A68B6C]">
        Wax seal
      </p>
      <div className="flex flex-wrap items-center gap-3">
        {WAX_SEAL_COLORS.map((color) => {
          const active = color.value === value;
          return (
            <button
              key={color.value}
              type="button"
              onClick={() => onChange(color.value)}
              title={color.label}
              aria-label={color.label}
              className={`rounded-full p-0.5 transition-all duration-200 ${
                active ? 'ring-2 ring-[#C5A059] ring-offset-2 ring-offset-[#FDF8EE]' : 'opacity-80 hover:opacity-100'
              }`}
            >
              <WaxSeal color={color.value} size={28} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default WaxSealSelector;
