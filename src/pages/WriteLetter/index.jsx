import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import useLetters from '../../hooks/useLetters';
import letterService from '../../services/letterService';
import LetterEditor from '../../components/letters/LetterEditor';
import DeskSurface from '../../components/letters/DeskSurface';
import { LETTER_COPY } from '../../constants/letters';
import { createEmptyLetter } from '../../utils/letterModel';

const COPY = LETTER_COPY.editor;

/** The writing desk. Saves, drafts and publishing all happen here. */
function WriteLetterPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { createLetter, updateLetter, deleteLetter, getLetterById } = useLetters();

  const letter = id ? getLetterById(id) : null;

  // Reserve the envelope artwork a new letter will get, so the envelope
  // preview on the desk panel is the picture the letter will actually land on.
  const [reservedSlot, setReservedSlot] = useState(0);
  useEffect(() => {
    if (letter) return undefined;
    let active = true;
    letterService.peekNextSlot().then((slot) => {
      if (active) setReservedSlot(slot);
    });
    return () => {
      active = false;
    };
  }, [letter]);

  const draft = useMemo(
    () => letter || createEmptyLetter({ artSlot: reservedSlot }),
    [letter, reservedSlot],
  );

  const persist = async (data, isDraft) => {
    const payload = { ...data, isDraft };
    if (letter) {
      await updateLetter(letter.id, payload);
      navigate('/letters');
      return;
    }
    const created = await createLetter(payload);
    navigate(`/letters/${created.id}`);
  };

  const handleDelete = async () => {
    if (!letter) return;
    await deleteLetter(letter.id);
    navigate('/letters');
  };

  return (
    <div className="relative min-h-screen bg-[#F8F3EA]">
      <DeskSurface />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 pt-8 sm:px-6">
        <button
          type="button"
          onClick={() => navigate(letter ? `/letters/${letter.id}` : '/letters')}
          className="group flex items-center gap-2 font-['Poppins'] text-[11px] uppercase tracking-[0.24em] text-[#A68B6C] transition-colors hover:text-[#5D4037]"
        >
          <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-1" />
          {letter ? 'Back to the letter' : 'Back to the box'}
        </button>

        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-['Playfair_Display'] text-lg tracking-tight text-[#4A342A]"
        >
          {letter ? COPY.editTitle : COPY.newTitle}
        </motion.h1>

        <span className="hidden w-[150px] sm:block" />
      </header>

      <LetterEditor
        letter={draft}
        onSaveDraft={(data) => persist(data, true)}
        onSave={(data) => persist(data, false)}
        onCancel={() => navigate(letter ? `/letters/${letter.id}` : '/letters')}
        onDelete={letter ? handleDelete : undefined}
      />
    </div>
  );
}

export default WriteLetterPage;
