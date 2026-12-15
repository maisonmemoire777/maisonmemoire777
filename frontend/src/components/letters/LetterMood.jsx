const MOOD_EMOJIS = {
  Happy: '🌸',
  Missing: '🌧',
  Calm: '🌙',
  Hopeful: '☀',
  Peaceful: '🌿',
  Love: '❤️',
  Dreaming: '⭐',
};

const MOOD_COLORS = {
  Happy: '#d4a5a5',
  Missing: '#a68b6c',
  Calm: '#9caf88',
  Hopeful: '#c5a059',
  Peaceful: '#7a8f6a',
  Love: '#b8868f',
  Dreaming: '#c5a059',
};

function LetterMood({ mood, selectable = false, onSelect, size = 'sm' }) {
  const emoji = MOOD_EMOJIS[mood] || '💌';
  const color = MOOD_COLORS[mood] || '#6f4e37';

  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : size === 'md' ? 'text-sm px-3 py-1' : 'text-base px-4 py-1.5';

  const baseClasses = `inline-flex items-center gap-1.5 rounded-full border font-['Poppins'] ${sizeClasses}`;

  if (selectable) {
    return (
      <button
        type="button"
        onClick={() => onSelect(mood)}
        className={`${baseClasses} cursor-pointer transition-all duration-200 hover:scale-105`}
        style={{ borderColor: color, color, backgroundColor: `${color}15` }}
      >
        <span>{emoji}</span>
        <span>{mood}</span>
      </button>
    );
  }

  return (
    <span
      className={`${baseClasses}`}
      style={{ borderColor: color, color, backgroundColor: `${color}15` }}
    >
      <span>{emoji}</span>
      <span>{mood}</span>
    </span>
  );
}

export { MOOD_EMOJIS, MOOD_COLORS };
export default LetterMood;
