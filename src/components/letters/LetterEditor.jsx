import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Eye, Heart, Loader2, Save, Send, Trash2, X, AlertCircle } from 'lucide-react';
import letterService from '../../services/letterService';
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
const AUTOSAVE_INTERVAL_MS = 30000;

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

function AutosaveIndicator({ state }) {
  return (
    <AnimatePresence>
      {state !== 'idle' && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.96 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed right-5 top-5 z-40 flex items-center gap-2 rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/95 px-4 py-2 shadow-[0_8px_24px_rgba(107,79,59,0.18)] backdrop-blur-md"
        >
          {state === 'saving' && (
            <>
              <Loader2 size={13} className="animate-spin text-[#A68B6C]" />
              <span className="font-['Poppins'] text-[10px] uppercase tracking-[0.22em] text-[#A68B6C]">
                Saving
              </span>
            </>
          )}
          {state === 'saved' && (
            <>
              <Check size={13} strokeWidth={2.6} className="text-[#7A8F6A]" />
              <span className="font-['Poppins'] text-[10px] uppercase tracking-[0.22em] text-[#7A8F6A]">
                Saved
              </span>
            </>
          )}
          {state === 'error' && (
            <>
              <AlertCircle size={13} className="text-[#8B3A3A]" />
              <span className="font-['Poppins'] text-[10px] uppercase tracking-[0.22em] text-[#8B3A3A]">
                Not saved
              </span>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Writing a letter on paper. The sheet on the left *is* the preview — same
 * component the reader renders — so nothing changes between writing and
 * opening.
 *
 * Existing letters are autosaved every 30 seconds. New (uncreated) letters
 * rely on "Save Draft" or "Save Letter" — autosave is skipped because there is
 * nothing in storage to update yet, and navigating on autosave would be
 * jarring.
 */
function LetterEditor({ letter, onSave, onCancel, onSaveDraft, onDelete }) {
  const [draft, setDraft] = useState(() => letter || createEmptyLetter());
  const [showDesk, setShowDesk] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewContent, setPreviewContent] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [activeFormats, setActiveFormats] = useState({});
  const [autosaveState, setAutosaveState] = useState('idle');
  const editorRef = useRef(null);
  const bodyRef = useRef(null);
  const draftRef = useRef(draft);
  const lastAutosaveRef = useRef(null);

  useEffect(() => {
    draftRef.current = draft;
  }, [draft]);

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
    (isDraft) => ({
      ...draftRef.current,
      content: bodyRef.current?.innerHTML ?? draftRef.current.content,
      isDraft,
    }),
    [],
  );

  const snapshot = useCallback(() => {
    const html = bodyRef.current?.innerHTML ?? draftRef.current.content;
    const d = draftRef.current;
    return JSON.stringify({
      title: d.title,
      recipient: d.recipient,
      content: html,
      signature: d.signature,
      mood: d.mood,
      tags: d.tags,
    });
  }, []);

  const handleSaveDraft = useCallback(() => {
    lastAutosaveRef.current = snapshot();
    onSaveDraft?.(buildPayload(true));
  }, [buildPayload, onSaveDraft, snapshot]);

  const handleSaveClose = useCallback(() => {
    lastAutosaveRef.current = snapshot();
    onSave(buildPayload(draftRef.current.isDraft));
  }, [buildPayload, onSave, snapshot]);

  const handlePublish = useCallback(() => {
    lastAutosaveRef.current = snapshot();
    onSave(buildPayload(false));
  }, [buildPayload, onSave, snapshot]);

  const handleOpenPreview = useCallback(() => {
    setPreviewContent(bodyRef.current?.innerHTML ?? draftRef.current.content);
    setShowPreview(true);
  }, []);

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

  // Autosave for existing letters — never navigates, never creates.
  useEffect(() => {
    const letterId = draftRef.current?.id;
    if (!letterId) return undefined;

    const interval = setInterval(async () => {
      const current = snapshot();
      if (current === lastAutosaveRef.current) return;

      const d = draftRef.current;
      const html = bodyRef.current?.innerHTML ?? d.content;
      const textContent = String(html).replace(/<[^>]*>/g, '').trim();
      if (!d.title.trim() && !textContent) return;

      try {
        setAutosaveState('saving');
        const updated = await letterService.update(letterId, buildPayload(d.isDraft));
        if (!updated) {
          setAutosaveState('idle');
          return;
        }
        lastAutosaveRef.current = current;
        setAutosaveState('saved');
        setTimeout(() => setAutosaveState('idle'), 2000);
      } catch (error) {
        console.warn('Autosave failed', error);
        setAutosaveState('error');
        setTimeout(() => setAutosaveState('idle'), 3000);
      }
    }, AUTOSAVE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [buildPayload, snapshot]);

  const bodyStyle = {
    fontSize: `${getFontSizePx(draft.fontSize)}px`,
    lineHeight: getLineSpacingMultiple(draft.lineSpacing),
    color: getFontColorHex(draft.fontColor),
    textAlign: draft.alignment,
    fontFamily: `"${getFontFamily(draft.fontFamily)}"`,
  };

  return (
    <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
      <AutosaveIndicator state={autosaveState} />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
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

              {/* Time Capsule — leave blank for immediate access */}
              <div className="mt-5">
                <p className="mb-2 font-['Poppins'] text-[9px] uppercase tracking-[0.3em] text-[#A68B6C]">
                  Lock until
                </p>
                <input
                  type="date"
                  value={draft.unlockAt || ''}
                  onChange={(event) => update('unlockAt', event.target.value || null)}
                  min={new Date().toISOString().slice(0, 10)}
                  className="w-full rounded-full border border-[#E6D8BD] bg-[#FDF8EE]/70 px-3 py-1.5 font-['Poppins'] text-xs text-[#5D4037] outline-none focus:border-[#C5A059]"
                />
                <p className="mt-1.5 font-['Poppins'] text-[10px] italic leading-snug text-[#A68B6C]">
                  {draft.unlockAt
                    ? 'The letter stays sealed until this day.'
                    : 'Leave empty for immediate access.'}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>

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