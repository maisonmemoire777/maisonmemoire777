import { useCallback, useEffect, useMemo, useState } from 'react';
import letterService from '../services/letterService';
import useCurrentUser from './useCurrentUser';
import { formatLongDate, formatShortDate, letterTimestamp } from '../utils/letterDate';
import { toPlainText } from '../utils/letterContent';

export { useCurrentUser };

function matchesQuery(letter, query) {
  if (!query) return true;
  const needle = query.trim().toLowerCase();
  if (!needle) return true;

  const haystack = [
    letter.title,
    letter.recipient,
    toPlainText(letter.content),
    formatLongDate(letter.letterDate),
    formatShortDate(letter.letterDate),
    letter.letterDate,
    letter.mood,
    ...(letter.tags || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return haystack.includes(needle);
}

function matchesFilter(letter, filter) {
  switch (filter) {
    case 'favorites':
      return letter.isFavorite;
    case 'drafts':
      return letter.isDraft;
    case 'partner':
      return letter.visibility === 'partner';
    case 'private':
      return letter.visibility === 'onlyMe';
    case 'all':
    default:
      return true;
  }
}

function sortLetters(letters, sortBy) {
  const sorted = [...letters];
  switch (sortBy) {
    case 'oldest':
      sorted.sort((a, b) => letterTimestamp(a) - letterTimestamp(b));
      break;
    case 'alphabetical':
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'favorites':
      sorted.sort(
        (a, b) =>
          Number(b.isFavorite) - Number(a.isFavorite) ||
          letterTimestamp(b) - letterTimestamp(a),
      );
      break;
    case 'newest':
    default:
      sorted.sort((a, b) => letterTimestamp(b) - letterTimestamp(a));
      break;
  }
  return sorted;
}

export function useLetters() {
  const [letters, setLetters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const user = useCurrentUser();

  useEffect(() => {
    let active = true;
    letterService
      .list()
      .then((data) => {
        if (!active) return;
        setLetters(data);
        setIsLoading(false);
      })
      .catch((error) => {
        if (!active) return;
        console.error('Failed to load letters', error);
        setLetters([]);
        setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const visibleLetters = useMemo(() => {
    if (user.isOwner) return letters;
    return letters.filter((letter) => letter.visibility !== 'onlyMe');
  }, [letters, user.isOwner]);

  const filteredLetters = useMemo(
    () => sortLetters(visibleLetters.filter((letter) => matchesFilter(letter, filter)).filter((letter) => matchesQuery(letter, query)), sortBy),
    [visibleLetters, filter, query, sortBy],
  );

  const counts = useMemo(
    () => ({
      all: visibleLetters.length,
      favorites: visibleLetters.filter((letter) => letter.isFavorite).length,
      drafts: visibleLetters.filter((letter) => letter.isDraft).length,
      partner: visibleLetters.filter((letter) => letter.visibility === 'partner').length,
      private: visibleLetters.filter((letter) => letter.visibility === 'onlyMe').length,
    }),
    [visibleLetters],
  );

  const createLetter = useCallback(async (data) => {
    const letter = await letterService.create(data);
    setLetters((current) => [letter, ...current]);
    return letter;
  }, []);

  const updateLetter = useCallback(async (id, data) => {
    const updated = await letterService.update(id, data);
    if (updated) {
      setLetters((current) => current.map((letter) => (letter.id === id ? updated : letter)));
    }
    return updated;
  }, []);

  const deleteLetter = useCallback(async (id) => {
    await letterService.remove(id);
    setLetters((current) => current.filter((letter) => letter.id !== id));
  }, []);

  const toggleFavorite = useCallback(
    (id) => {
      const letter = letters.find((item) => item.id === id);
      if (!letter) return Promise.resolve(null);
      return updateLetter(id, { isFavorite: !letter.isFavorite });
    },
    [letters, updateLetter],
  );

  const getLetterById = useCallback(
    (id) => letters.find((letter) => letter.id === id) || null,
    [letters],
  );

  return {
    letters,
    visibleLetters,
    filteredLetters,
    isLoading,
    query,
    setQuery,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    counts,
    createLetter,
    updateLetter,
    deleteLetter,
    toggleFavorite,
    getLetterById,
  };
}

export default useLetters;