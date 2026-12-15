function LetterDate({ date, className = '' }) {
  return (
    <time
      className={`font-['Dancing_Script'] text-[#a68b6c] text-sm tracking-wider ${className}`}
      dateTime={date}
    >
      {date}
    </time>
  );
}

export default LetterDate;
