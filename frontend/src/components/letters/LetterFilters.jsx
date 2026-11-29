import { LETTER_FILTERS, SORT_OPTIONS } from '../../constants/letters';

/** Filter pills and one quiet sort control. Nothing more. */
function LetterFilters({ value, onChange, counts = {}, sortBy, onSortChange }) {
  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="-mx-1 flex flex-wrap gap-1.5">
        {LETTER_FILTERS.map((filter) => {
          const active = filter.value === value;
          const count = counts[filter.value];
          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => onChange(filter.value)}
              className={`rounded-full border px-3.5 py-1.5 font-['Poppins'] text-[11px] tracking-wide transition-all duration-200 ${
                active
                  ? 'border-[#C5A059] bg-[#C5A059]/12 text-[#5D4037] shadow-sm'
                  : 'border-[#E6D8BD] bg-[#FDF8EE]/60 text-[#8A7561] hover:border-[#C9B392] hover:text-[#6F4E37]'
              }`}
            >
              {filter.label}
              {typeof count === 'number' ? (
                <span className="ml-1.5 opacity-50">{count}</span>
              ) : null}
            </button>
          );
        })}
      </div>

      <label className="flex shrink-0 items-center gap-2">
        <span className="font-['Poppins'] text-[10px] uppercase tracking-[0.24em] text-[#A68B6C]">
          Sort
        </span>
        <select
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
          className="cursor-pointer rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/70 px-3 py-1.5 font-['Poppins'] text-[11px] text-[#6F4E37] outline-none transition-colors hover:border-[#C9B392] focus:border-[#C5A059]"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export default LetterFilters;
