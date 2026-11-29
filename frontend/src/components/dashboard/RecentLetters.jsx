import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import sampleLetters from "../../data/sampleLetters";
import LetterCard from "../letters/LetterCard";

function RecentLetters() {
  const navigate = useNavigate();

  const latestFour = useMemo(
    () =>
      [...sampleLetters]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 4),
    [],
  );

  return (
    <section className="col-span-1 md:col-span-2 lg:col-span-3">
      <header className="mb-6 flex items-center gap-3">
        <span className="text-lg text-[#6f4e37]">🌸</span>
        <h2 className="font-['Cormorant_Garamond'] text-2xl font-light text-[#5d4037]">
          Recent Letters
        </h2>
        <span className="text-[#C9B29C] opacity-30">· · ·</span>
      </header>

      <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {latestFour.map((letter, index) => (
          <LetterCard
            key={letter.id}
            letter={letter}
            index={index}
            onClick={() => navigate(`/letters/${letter.id}`)}
          />
        ))}
      </div>
    </section>
  );
}

export default RecentLetters;
