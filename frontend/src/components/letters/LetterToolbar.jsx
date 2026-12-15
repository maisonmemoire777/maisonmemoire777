import { motion } from 'framer-motion';
import LetterSearch from './LetterSearch';
import LetterFilters from './LetterFilters';

/** Search, filters and sort for the desk — never more than one quiet band. */
function LetterToolbar({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  sortBy,
  onSortChange,
  counts,
  resultCount,
  totalCount,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6"
    >
      <div className="flex flex-col gap-4 rounded-3xl border border-[#E6D8BD]/70 bg-[#FDF8EE]/55 px-5 py-4 backdrop-blur-[2px]">
        <LetterSearch
          value={query}
          onChange={onQueryChange}
          resultCount={resultCount}
          totalCount={totalCount}
        />
        <div className="h-px bg-[#E6D8BD]/70" />
        <LetterFilters
          value={filter}
          onChange={onFilterChange}
          counts={counts}
          sortBy={sortBy}
          onSortChange={onSortChange}
        />
      </div>
    </motion.div>
  );
}

export default LetterToolbar;
