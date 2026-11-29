function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-10">
      <h1
        className="
          text-7xl
          font-black
          tracking-tight
          text-[#4A3428]
          font-['Playfair_Display']
        "
      >
        {title}
      </h1>

      {subtitle && (
        <p
          className="
            mt-4
            text-xl
            italic
            tracking-wide
            text-[#8A6B58]
          "
        >
          {subtitle}
        </p>
      )}

      <div className="flex items-center justify-center mt-6 mb-8">
        <div className="h-px w-24 bg-[#C9B29C]" />
        <span className="mx-4 text-[#A67C52]">
          ♡
        </span>
        <div className="h-px w-24 bg-[#C9B29C]" />
      </div>
    </div>
  );
}

export default SectionTitle;
