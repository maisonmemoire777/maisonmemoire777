import { Search, X } from 'lucide-react';

/** Search reaches titles, recipients, the letter body and the date. */
function LetterSearch({ value, onChange, resultCount, totalCount }) {
  return (
    <div className="flex w-full items-center gap-3 sm:w-auto">
      <div className="relative flex-1 sm:w-72">
        <Search
          size={15}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#A68B6C]"
        />
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search your letters…"
          aria-label="Search letters"
          className="w-full rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/80 py-2.5 pl-11 pr-10 font-['Poppins'] text-sm text-[#5D4037] outline-none transition-colors placeholder:text-[#B9A88F] focus:border-[#C5A059]"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#A68B6C] transition-colors hover:text-[#5D4037]"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <span className="hidden shrink-0 font-['Poppins'] text-xs tracking-wide text-[#A68B6C] sm:block">
        {resultCount === totalCount
          ? `${totalCount} letter${totalCount === 1 ? '' : 's'} in your box`
          : `${resultCount} of ${totalCount}`}
      </span>
    </div>
  );
}

export default LetterSearch;
