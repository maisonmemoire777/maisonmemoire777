import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, PenLine } from 'lucide-react';
import useLetters, { useCurrentUser } from '../../hooks/useLetters';
import EnvelopeGrid from '../../components/letters/EnvelopeGrid';
import EnvelopeAnimation from '../../components/letters/EnvelopeAnimation';
import LetterReader from '../../components/letters/LetterReader';
import LetterToolbar from '../../components/letters/LetterToolbar';
import DeleteLetterModal from '../../components/letters/DeleteLetterModal';
import DeskSurface from '../../components/letters/DeskSurface';
import { LETTER_COPY } from '../../constants/letters';

function LettersPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const user = useCurrentUser();
  const {
    filteredLetters,
    visibleLetters,
    isLoading,
    query,
    setQuery,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    counts,
    updateLetter,
    deleteLetter,
    toggleFavorite,
    getLetterById,
  } = useLetters();

  const [openingId, setOpeningId] = useState(null);
  const [closingId, setClosingId] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  const letter = id ? getLetterById(id) : null;

  const handleOpen = (target) => {
    setOpeningId(target.id);
    navigate(`/letters/${target.id}`);
  };

  const handleBack = () => {
    if (letter) {
      setClosingId(letter.id);
      return;
    }
    navigate('/letters');
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    const target = pendingDelete;
    setPendingDelete(null);
    await deleteLetter(target.id);
    navigate('/letters');
  };

  const showReader = Boolean(letter) && openingId !== letter?.id && closingId !== letter?.id;
  const emptyState =
    visibleLetters.length === 0 ? {} : LETTER_COPY.noResults;

  return (
    <div className="relative min-h-screen bg-[#F8F3EA]">
      <DeskSurface />

      {showReader && letter ? (
        <LetterReader
          key={letter.id}
          letter={letter}
          canModify={user.canModify}
          canDelete={user.canDelete}
          onBack={handleBack}
          onEdit={(target) => navigate(`/write-letter/${target.id}`)}
          onToggleFavorite={(target) => toggleFavorite(target.id)}
          onVisibilityChange={(target, visibility) => updateLetter(target.id, { visibility })}
          onRequestDelete={setPendingDelete}
        />
      ) : (
        <>
          <header className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 pt-8 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="group flex items-center gap-2 font-['Poppins'] text-[11px] uppercase tracking-[0.24em] text-[#A68B6C] transition-colors hover:text-[#5D4037]"
              >
                <ArrowLeft
                  size={13}
                  className="transition-transform group-hover:-translate-x-1"
                />
                Dashboard
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate('/write-letter')}
              className="flex items-center gap-2 rounded-full bg-[#5D4037] px-6 py-2.5 font-['Poppins'] text-xs uppercase tracking-[0.18em] text-[#FBF6EC] shadow-[0_14px_34px_rgba(93,64,55,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6F4E37]"
            >
              <PenLine size={14} />
              Write a Letter
            </button>
          </header>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="relative z-10 mx-auto w-full max-w-2xl px-4 pt-10 text-center sm:px-6"
          >
            <p className="font-['Poppins'] text-[10px] uppercase tracking-[0.36em] text-[#A68B6C]">
              The memory box
            </p>
            <h1 className="mt-3 font-['Playfair_Display'] text-4xl tracking-tight text-[#4A342A] sm:text-5xl">
              Letters
            </h1>
            <p className="mx-auto mt-4 max-w-lg font-['Cormorant_Garamond'] text-lg italic leading-relaxed text-[#6F4E37]/80">
              Every envelope here holds something that was written to be kept.
              Pick one up whenever you are ready.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <span className="h-px w-16 bg-[#C5A059]/40" />
              <span className="text-[#C5A059]/70">❦</span>
              <span className="h-px w-16 bg-[#C5A059]/40" />
            </div>
          </motion.section>

          <div className="relative z-10 mt-4">
            <LetterToolbar
              query={query}
              onQueryChange={setQuery}
              filter={filter}
              onFilterChange={setFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
              counts={counts}
              resultCount={filteredLetters.length}
              totalCount={visibleLetters.length}
            />
          </div>

          <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6">
            <EnvelopeGrid
              letters={filteredLetters}
              isLoading={isLoading}
              onOpen={handleOpen}
              onRequestDelete={user.canDelete ? setPendingDelete : undefined}
              onWriteFirst={
                visibleLetters.length === 0 ? () => navigate('/write-letter') : undefined
              }
              emptyState={emptyState}
            />
          </main>
        </>
      )}

      <AnimatePresence>
        {openingId && letter && (
          <EnvelopeAnimation
            key={`open-${openingId}`}
            letter={letter}
            mode="open"
            onOpened={() => setOpeningId(null)}
            onClosed={() => setOpeningId(null)}
          />
        )}
        {closingId && letter && (
          <EnvelopeAnimation
            key={`close-${closingId}`}
            letter={letter}
            mode="close"
            onOpened={() => setClosingId(null)}
            onClosed={() => {
              setClosingId(null);
              navigate('/letters');
            }}
          />
        )}
      </AnimatePresence>

      <DeleteLetterModal
        isOpen={Boolean(pendingDelete)}
        letterTitle={pendingDelete?.title}
        onKeep={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

export default LettersPage;
