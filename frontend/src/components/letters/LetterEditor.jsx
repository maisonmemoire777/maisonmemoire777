import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Heart, Save, Send, Trash2, X } from 'lucide-react';
import LetterPaper from './LetterPaper';
import LetterPreview from './LetterPreview';
import LetterFormatToolbar from './LetterFormatToolbar';
import DeleteLetterModal from './DeleteLetterModal';
import { LETTER_COPY, LETTER_MOODS } from '../../constants/letters';
import {
  getFontClassName,
  getFontColorHex,
  getFontFamily,
  getFontSizePx,
  getLineSpacingMultiple,
} from '../../constants/typography';
import { toDateInputValue } from '../../utils/letterDate';
import { createEmptyLetter } from '../../utils/letterModel';
import { sanitizeLetterHtml } from '../../utils/letterContent';

const COPY = LETTER_COPY.editor;

function Field({ value, onChange, placeholder, className = '', style }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className={`w-full bg-transparent outline-none placeholder:text-[#B9A88F] ${className}`}
      style={style}
    />
  );
}

function MoodRow({ value, onChange }) {
  return (
    <div>
      <p className="mb-2 font-['Poppins'] text-[9px] uppercase tracking-[0.3em] text-[#A68B6C]">
        Mood
      </p>
      <div className="flex flex-wrap gap-1.5">
        {LETTER_MOODS.map((mood) => (
          <button
            key={mood.value}
            type="button"
            onClick={() => onChange(mood.value)}
            className={`rounded-full border px-2.5 py-1 font-['Poppins'] text-[11px] transition-all duration-200 ${
              value === mood.value
                ? 'border-[#C5A059] bg-[#C5A059]/12 text-[#5D4037]'
                : 'border-[#E6D8BD] bg-[#FDF8EE]/60 text-[#8A7561] hover:border-[#C9B392]'
            }`}
          >
            <span className="mr-1">{mood.emoji}</span>
            {mood.value}
          </button>
        ))}
      </div>
    </div>
  );
}

function TagRow({ tags, onChange }) {
  const [draft, setDraft] = useState('');

  const add = () => {
    const value = draft.trim().toLowerCase();
    if (value && !tags.includes(value)) onChange([...tags, value]);
    setDraft('');
  };

  return (
    <div>
      <p className="mb-2 font-['Poppins'] text-[9px] uppercase tracking-[0.3em] text-[#A68B6C]">
        Keepsakes
      </p>
      <div className="mb-2 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => onChange(tags.filter((item) => item !== tag))}
            className="group flex items-center gap-1 rounded-full bg-[#C5A059]/12 px-2.5 py-0.5 font-['Poppins'] text-[11px] text-[#6F4E37]"
            title="Remove"
          >
            #{tag}
            <X size={10} className="opacity-40 group-hover:opacity-90" />
          </button>
        ))}
      </div>
      <input
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ',') {
            event.preventDefault();
            add();
          }
        }}
        onBlur={add}
        placeholder="rain, memory, someday…"
        className="w-full rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/70 px-3 py-1.5 font-['Poppins'] text-xs text-[#5D4037] outline-none placeholder:text-[#B9A88F] focus:border-[#C5A059]"
      />
    </div>
  );
}

/**
 * Writing a letter on paper. The sheet on the left *is* the preview — same
 * component the reader renders — so nothing changes between writing and
 * opening.
 */
function LetterEditor({ letter, onSave, onCancel, onSaveDraft, onDelete }) {
  const [draft, setDraft] = useState(() => letter || createEmptyLetter());
  const [showDesk, setShowDesk] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewContent, setPreviewContent] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [activeFormats, setActiveFormats] = useState({});
  const editorRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.innerHTML = sanitizeLetterHtml(draft.content);
    }
    // Only seed the surface once per letter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft.id]);

  const update = useCallback((key, value) => {
    setDraft((current) => ({ ...current, [key]: value }));
  }, []);

  // Raw markup is kept while typing; it is sanitised on the way out.
  const setContent = useCallback((html) => {
    setDraft((current) => ({ ...current, content: html }));
  }, []);

  const runFormat = useCallback(
    (command) => {
      editorRef.current?.focus();
      document.execCommand(command);
      if (bodyRef.current) setContent(bodyRef.current.innerHTML);
      setActiveFormats({
        bold: document.queryCommandState('bold'),
        italic: document.queryCommandState('italic'),
        underline: document.queryCommandState('underline'),
      });
    },
    [setContent],
  );

  const syncFormats = useCallback(() => {
    setActiveFormats({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
    });
  }, []);

  const buildPayload = useCallback(
    (isDraft) => ({ ...draft, content: bodyRef.current?.innerHTML ?? draft.content, isDraft }),
    [draft],
  );

  const handleSaveDraft = useCallback(() => {
    onSaveDraft?.(buildPayload(true));
  }, [buildPayload, onSaveDraft]);

  const handleSaveClose = useCallback(() => {
    onSave(buildPayload(true));
  }, [buildPayload, onSave]);

  const handlePublish = useCallback(() => {
    onSave(buildPayload(false));
  }, [buildPayload, onSave]);

  const handleOpenPreview = useCallback(() => {
    setPreviewContent(bodyRef.current?.innerHTML ?? draft.content);
    setShowPreview(true);
  }, [draft.content]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        event.preventDefault();
        handleSaveDraft();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSaveDraft]);

  const bodyStyle = {
    fontSize: `${getFontSizePx(draft.fontSize)}px`,
    lineHeight: getLineSpacingMultiple(draft.lineSpacing),
    color: getFontColorHex(draft.fontColor),
    textAlign: draft.alignment,
    fontFamily: `"${getFontFamily(draft.fontFamily)}"`,
  };

  return (
    <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* ---------------- the paper ---------------- */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <LetterPaper paperStyle={draft.paperStyle} className="w-full">
              <div className="px-5 py-8 sm:px-9 sm:py-11">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Field
                    value={draft.recipient}
                    onChange={(value) => update('recipient', value)}
                    placeholder="To …"
                    className="font-['Poppins'] text-[10px] uppercase tracking-[0.3em] text-[#A68B6C]"
                  />
                  <input
                    type="date"
                    value={toDateInputValue(draft.letterDate)}
                    onChange={(event) => update('letterDate', event.target.value)}
                    className="rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/60 px-3 py-1 font-['Poppins'] text-[11px] text-[#6F4E37] outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div className="mt-6 flex items-center justify-center gap-3">
                  <span className="h-px w-10 bg-[#C5A059]/50" />
                  <span className="text-[#C5A059]/60">✦</span>
                  <span className="h-px w-10 bg-[#C5A059]/50" />
                </div>

                <Field
                  value={draft.title}
                  onChange={(value) => update('title', value)}
                  placeholder="Name this letter…"
                  className="mt-6 text-center font-['Playfair_Display'] text-2xl leading-tight tracking-tight text-[#4A342A] sm:text-[28px]"
                />

                <div className="letter-content mt-8 min-h-[46vh] outline-none" style={bodyStyle}>
                  <div
                    ref={bodyRef}
                    contentEditable
                    suppressContentEditableWarning
                    spellCheck
                    data-placeholder="Start writing. Nobody is reading over your shoulder…"
                    onInput={(event) => setContent(event.target.innerHTML)}
                    onKeyUp={syncFormats}
                    onMouseUp={syncFormats}
                    className={`min-h-[40vh] ${getFontClassName(draft.fontFamily)} empty:before:content-[attr(data-placeholder)] empty:before:text-[#B9A88F]`}
                  />
                </div>

                <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-[#E6D8BD] pt-6">
                  <Field
                    value={draft.signature}
                    onChange={(value) => update('signature', value)}
                    placeholder="Signed…"
                    className="font-['Dancing_Script'] text-2xl text-[#4A342A]"
                  />
                  <button
                    type="button"
                    onClick={() => update('isFavorite', !draft.isFavorite)}
                    className={`flex items-center gap-1.5 font-['Poppins'] text-[11px] uppercase tracking-[0.22em] transition-colors ${
                      draft.isFavorite ? 'text-[#8B3A3A]' : 'text-[#A68B6C] hover:text-[#8B3A3A]'
                    }`}
                  >
                    <Heart size={14} fill={draft.isFavorite ? 'currentColor' : 'none'} />
                    {draft.isFavorite ? 'Kept' : 'Keep it'}
                  </button>
                </div>
              </div>
            </LetterPaper>
          </motion.div>

          <p className="mt-4 text-center font-['Poppins'] text-[11px] text-[#A68B6C]">
            This sheet is exactly how your letter will look when it is opened.
          </p>
        </div>

        {/* ---------------- the desk ---------------- */}
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-3xl border border-[#E6D8BD] bg-[#FDF8EE]/85 p-5 shadow-[0_22px_60px_rgba(107,79,59,0.14)] backdrop-blur-sm">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-['Playfair_Display'] text-lg text-[#4A342A]">The desk</h2>
              <button
                type="button"
                onClick={() => setShowDesk((value) => !value)}
                className="font-['Poppins'] text-[10px] uppercase tracking-[0.2em] text-[#A68B6C] lg:hidden"
              >
                {showDesk ? 'Hide' : 'Open'}
              </button>
            </div>

            <div className={`${showDesk ? 'block' : 'hidden'} lg:block`}>
              <LetterFormatToolbar
                letter={draft}
                onChange={update}
                onFormat={runFormat}
                activeFormats={activeFormats}
              />

              <div className="my-7 h-px bg-[#E6D8BD]" />

              <MoodRow value={draft.mood} onChange={(value) => update('mood', value)} />
              <div className="mt-5">
                <TagRow tags={draft.tags} onChange={(value) => update('tags', value)} />
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* ---------------- actions ---------------- */}
      <div className="sticky bottom-4 z-30 mt-8">
        <div className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/94 p-1.5 shadow-[0_20px_50px_rgba(107,79,59,0.24)] backdrop-blur-md">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full px-4 py-2 font-['Poppins'] text-xs uppercase tracking-[0.18em] text-[#8A7561] transition-colors hover:text-[#5D4037]"
          >
            Close
          </button>
          {onDelete && (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="flex items-center gap-1.5 rounded-full px-4 py-2 font-['Poppins'] text-xs uppercase tracking-[0.18em] text-[#8B3A3A] transition-colors hover:bg-[#8B3A3A]/8"
            >
              <Trash2 size={13} />
              Delete
            </button>
          )}
          <button
            type="button"
            onClick={handleOpenPreview}
            className="flex items-center gap-1.5 rounded-full px-4 py-2 font-['Poppins'] text-xs uppercase tracking-[0.18em] text-[#8A7561] transition-colors hover:text-[#5D4037]"
          >
            <Eye size={13} />
            Preview
          </button>
          <button
            type="button"
            onClick={handleSaveDraft}
            className="flex items-center gap-1.5 rounded-full border border-[#C9B392] px-4 py-2 font-['Poppins'] text-xs uppercase tracking-[0.18em] text-[#6F4E37] transition-colors hover:bg-[#6F4E37]/6"
          >
            <Save size={13} />
            Save Draft
          </button>
          <button
            type="button"
            onClick={handleSaveClose}
            className="flex items-center gap-1.5 rounded-full border border-[#6F4E37] px-4 py-2 font-['Poppins'] text-xs uppercase tracking-[0.18em] text-[#5D4037] transition-colors hover:bg-[#6F4E37] hover:text-[#FBF6EC]"
          >
            Save &amp; Close
          </button>
          <button
            type="button"
            onClick={handlePublish}
            className="flex items-center gap-1.5 rounded-full bg-[#5D4037] px-5 py-2 font-['Poppins'] text-xs uppercase tracking-[0.18em] text-[#FBF6EC] shadow-md transition-colors hover:bg-[#6F4E37]"
          >
            <Send size={13} />
            Save Letter
          </button>
        </div>
      </div>

      <span className="sr-only">{letter ? COPY.editTitle : COPY.newTitle}</span>

      <DeleteLetterModal
        isOpen={confirmDelete}
        letterTitle={letter?.title}
        onKeep={() => setConfirmDelete(false)}
        onConfirm={() => {
          setConfirmDelete(false);
          onDelete();
        }}
      />

      <AnimatePresence>
        {showPreview && (
          <motion.div
            className="fixed inset-0 z-[60] overflow-y-auto bg-[#F3EADB] px-4 py-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setShowPreview(false)}
              className="fixed right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/90 text-[#6F4E37] shadow-lg transition-transform hover:scale-105"
            >
              <X size={16} />
            </button>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <LetterPreview letter={{ ...draft, content: previewContent }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default LetterEditor;
